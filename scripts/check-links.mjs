import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const VENUES_PATH = path.resolve(__dirname, '../src/data/venues.json');

const CONCURRENCY = 8;
const TIMEOUT_MS = 12_000;
const USER_AGENT =
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';

const BOT_BLOCKED_STATUSES = new Set([401, 403, 406, 429, 503]);

async function requestUrl(url, method) {
  const response = await fetch(url, {
    method,
    redirect: 'follow',
    signal: AbortSignal.timeout(TIMEOUT_MS),
    headers: {
      'User-Agent': USER_AGENT,
      Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
      'Accept-Language': 'en-US,en;q=0.9,zh-CN;q=0.8',
    },
  });
  // 及时释放 body 连接，避免长连接占满
  try {
    await response.body?.cancel();
  } catch {
    // ignore
  }
  return { status: response.status, finalUrl: response.url };
}

async function probeUrl(url) {
  let headStatus = null;
  try {
    const res = await requestUrl(url, 'HEAD');
    headStatus = res.status;
    if (res.status >= 200 && res.status < 400) {
      return { category: 'OK', status: res.status, method: 'HEAD', finalUrl: res.finalUrl };
    }
    if (![400, 403, 405, 501].includes(res.status)) {
      if (BOT_BLOCKED_STATUSES.has(res.status)) {
        return { category: 'BOT_BLOCKED', status: res.status, method: 'HEAD', finalUrl: res.finalUrl };
      }
      // 对 404 也用 GET 复核一次，防止极少数站点对 HEAD 返回伪 404
      if (res.status !== 404) {
        return { category: 'DEAD', status: res.status, method: 'HEAD', reason: `HTTP ${res.status}` };
      }
    }
  } catch {
    // HEAD 超时或被服务器重置时回退 GET 复测
  }

  try {
    const res = await requestUrl(url, 'GET');
    if (res.status >= 200 && res.status < 400) {
      return { category: 'OK', status: res.status, method: 'GET', finalUrl: res.finalUrl };
    }
    if (BOT_BLOCKED_STATUSES.has(res.status)) {
      return { category: 'BOT_BLOCKED', status: res.status, method: 'GET', finalUrl: res.finalUrl };
    }
    return {
      category: 'DEAD',
      status: res.status,
      method: 'GET',
      reason: `HTTP ${res.status}${headStatus ? ` (HEAD=${headStatus})` : ''}`,
    };
  } catch (err) {
    const cause = err?.cause;
    const code = cause?.code ?? err?.code ?? err?.name ?? 'UNKNOWN';
    const msg = cause?.message ?? err?.message ?? String(err);
    return {
      category: 'DEAD',
      status: 0,
      method: 'GET',
      reason: `${code}: ${msg}`,
    };
  }
}

async function runPool(items, concurrency, worker) {
  const results = new Array(items.length);
  let cursor = 0;

  async function next() {
    while (cursor < items.length) {
      const idx = cursor;
      cursor += 1;
      results[idx] = await worker(items[idx], idx);
    }
  }

  const runners = Array.from({ length: Math.min(concurrency, items.length) }, () => next());
  await Promise.all(runners);
  return results;
}

async function main() {
  const venues = JSON.parse(fs.readFileSync(VENUES_PATH, 'utf-8'));
  const urlRefs = new Map();

  for (const v of venues) {
    const entries = [
      ['homepage', v.homepage],
      ['submission.portalUrl', v.submission?.portalUrl],
      ['submission.guidelinesUrl', v.submission?.guidelinesUrl],
    ];
    for (const [field, url] of entries) {
      if (typeof url !== 'string' || !url.trim()) continue;
      const trimmed = url.trim();
      if (!urlRefs.has(trimmed)) {
        urlRefs.set(trimmed, []);
      }
      urlRefs.get(trimmed).push(`${v.id}.${field}`);
    }
  }

  const uniqueUrls = [...urlRefs.keys()];
  console.log(`🔎 开始巡检 ${uniqueUrls.length} 条去重外链（并发 ${CONCURRENCY}，超时 ${TIMEOUT_MS / 1000}s）...`);

  const results = await runPool(uniqueUrls, CONCURRENCY, async (url) => {
    const outcome = await probeUrl(url);
    return { url, refs: urlRefs.get(url), ...outcome };
  });

  const ok = results.filter((r) => r.category === 'OK');
  const blocked = results.filter((r) => r.category === 'BOT_BLOCKED');
  const dead = results.filter((r) => r.category === 'DEAD');

  console.log(
    `\n📊 外链巡检汇总：总计 ${uniqueUrls.length} 条 | OK ${ok.length} | BOT_BLOCKED ${blocked.length} | DEAD ${dead.length}`,
  );

  if (blocked.length > 0) {
    console.log(`\n🛡️ BOT_BLOCKED (${blocked.length} 条，反爬保护或登录门禁，非死链):`);
    for (const item of blocked) {
      console.log(`  - [${item.status}] ${item.url}  (${item.refs.join(', ')})`);
    }
  }

  if (dead.length > 0) {
    console.log(`\n❌ DEAD (${dead.length} 条，需人工核查修复):`);
    for (const item of dead) {
      console.log(`  - [${item.reason}] ${item.url}  (${item.refs.join(', ')})`);
    }
    process.exitCode = 1;
  } else {
    console.log('\n✅ 未发现明确死链（DEAD = 0）。');
  }
}

main().catch((err) => {
  console.error('❌ 外链巡检执行异常:', err);
  process.exit(1);
});
