import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as yaml from 'js-yaml';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const VENUES_PATH = path.resolve(__dirname, '../src/data/venues.json');
const SYNC_META_PATH = path.resolve(__dirname, '../src/data/sync-meta.json');
const SOURCE_NAME = 'ccfddl/ccf-deadlines';
const SOURCE_URL = 'https://ccfddl.com/conference/allconf.yml';
const FETCH_TIMEOUT_MS = 20_000;

/**
 * 本地 47 个 CCF-A 会议 ID 到 ccfddl 上游 dblp 键的精确映射表
 */
const ID_TO_DBLP = {
  // AI
  ijcai: 'ijcai',
  icml: 'icml',
  iccv: 'iccv',
  acl: 'acl',
  neurips: 'nips',
  aaai: 'aaai',
  cvpr: 'cvpr',
  // SC
  asplos: 'asplos',
  isca: 'isca',
  micro: 'micro',
  hpca: 'hpca',
  'sc-conf': 'sc',
  fast: 'fast',
  // NW
  sigcomm: 'sigcomm',
  nsdi: 'nsdi',
  infocom: 'infocom',
  mobicom: 'mobicom',
  // DS
  sp: 'sp',
  'usenix-sec': 'uss',
  ccs: 'ccs',
  crypto: 'crypto',
  eurocrypt: 'eurocrypt',
  // SE
  icse: 'icse',
  fse: 'sigsoft',
  ase: 'kbse',
  pldi: 'pldi',
  oopsla: 'oopsla',
  sosp: 'sosp',
  // DB
  pvldb: 'vldb',
  sigmod: 'sigmod',
  sigkdd: 'kdd',
  sigir: 'sigir',
  icde: 'icde',
  // CT
  stoc: 'stoc',
  focs: 'focs',
  soda: 'soda',
  cav: 'cav',
  // CG
  siggraph: 'siggraph',
  acmmm: 'mm',
  'ieee-vr': 'vr',
  'ieee-vis': 'visualization',
  // HI
  chi: 'chi',
  ubicomp: 'huc',
  cscw: 'cscw',
  // MX
  www: 'www',
  rtss: 'rtss',
  wine: 'wine',
};

function pad2(n) {
  return String(n).padStart(2, '0');
}

function parseTimezone(rawTz) {
  if (!rawTz || typeof rawTz !== 'string') {
    return { offset: '-12:00', label: 'AoE' };
  }
  const tz = rawTz.trim();
  const upper = tz.toUpperCase();

  if (upper === 'AOE' || upper === 'UTC-12' || upper === 'UTC-12:00') {
    return { offset: '-12:00', label: 'AoE' };
  }
  if (upper === 'UTC' || upper === 'UTC+0' || upper === 'UTC-0' || upper === 'UTC+00:00' || upper === 'GMT') {
    return { offset: '+00:00', label: 'UTC' };
  }
  if (upper === 'PT' || upper === 'PST') {
    return { offset: '-08:00', label: 'PT' };
  }
  if (upper === 'PDT') {
    return { offset: '-07:00', label: 'PDT' };
  }
  if (upper === 'EST') {
    return { offset: '-05:00', label: 'EST' };
  }
  if (upper === 'EDT') {
    return { offset: '-04:00', label: 'EDT' };
  }

  const utcMatch = upper.match(/^UTC([+-])(\d{1,2})(?::?(\d{2}))?$/);
  if (utcMatch) {
    const sign = utcMatch[1];
    const hours = Number(utcMatch[2]);
    const mins = utcMatch[3] ? Number(utcMatch[3]) : 0;
    if (hours <= 14 && mins < 60) {
      if (hours === 0 && mins === 0) {
        return { offset: '+00:00', label: 'UTC' };
      }
      if (sign === '-' && hours === 12 && mins === 0) {
        return { offset: '-12:00', label: 'AoE' };
      }
      const offset = `${sign}${pad2(hours)}:${pad2(mins)}`;
      const label = mins > 0 ? `UTC${sign}${hours}:${pad2(mins)}` : `UTC${sign}${hours}`;
      return { offset, label };
    }
  }

  return { offset: '-12:00', label: 'AoE' };
}

function parseDeadlineValue(raw, tzOffset) {
  if (raw == null) return null;

  let iso = null;
  if (raw instanceof Date) {
    if (Number.isNaN(raw.getTime())) return null;
    const y = raw.getUTCFullYear();
    const m = pad2(raw.getUTCMonth() + 1);
    const d = pad2(raw.getUTCDate());
    const hh = pad2(raw.getUTCHours());
    const mm = pad2(raw.getUTCMinutes());
    const ss = pad2(raw.getUTCSeconds());
    iso = `${y}-${m}-${d}T${hh}:${mm}:${ss}${tzOffset}`;
  } else if (typeof raw === 'string') {
    const trimmed = raw.trim();
    if (!trimmed || trimmed.toUpperCase() === 'TBD') return null;

    const match = trimmed.match(
      /^(\d{4})-(\d{1,2})-(\d{1,2})(?:[T\s](\d{1,2}):(\d{1,2})(?::(\d{1,2}))?)?/,
    );
    if (!match) return null;

    const y = match[1];
    const m = pad2(Number(match[2]));
    const d = pad2(Number(match[3]));
    let hh = '23';
    let mm = '59';
    let ss = '59';

    if (match[4] !== undefined && match[5] !== undefined) {
      hh = pad2(Number(match[4]));
      mm = pad2(Number(match[5]));
      if (match[6] !== undefined) {
        ss = pad2(Number(match[6]));
      } else {
        ss = hh === '23' && mm === '59' ? '59' : '00';
      }
    }

    iso = `${y}-${m}-${d}T${hh}:${mm}:${ss}${tzOffset}`;
  } else {
    return null;
  }

  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  return { iso, date };
}

const NON_MAIN_TRACK_PATTERN =
  /\b(industry|workshops?|posters?|demos?|demonstrations?|tutorials?|doctoral|artifacts?|shadow\s+pc|student\s+research|journal[\s-]first|vision\s+track|position\s+papers?|short\s+papers?|seip|nier|src\s+track|tool\s+track|tool\s+demo|datasets?\s+and\s+benchmarks?)\b/i;

function isNonMainTrack(comment) {
  if (!comment || typeof comment !== 'string') return false;
  return NON_MAIN_TRACK_PATTERN.test(comment);
}

function selectPreferredTimelineItems(timeline) {
  const validItems = (Array.isArray(timeline) ? timeline : []).filter(
    (item) => item && typeof item === 'object',
  );
  const mainItems = validItems.filter((item) => !isNonMainTrack(item.comment));
  return mainItems.length > 0 ? mainItems : validItems;
}

function isNonEmptyText(val) {
  if (val == null) return false;
  const s = String(val).trim();
  return s.length > 0 && s.toUpperCase() !== 'TBD';
}

function getEffectiveStatus(venue, now) {
  if (venue.deadlineMode === 'periodic') return 'upcoming';
  if (venue.deadlineMode === 'rolling') return 'rolling';
  if (venue.deadlineMode === 'tbd') return 'tbd';
  if (venue.deadlineMode === 'confirmed' && venue.paperDeadline) {
    const d = new Date(venue.paperDeadline);
    if (!Number.isNaN(d.getTime()) && d.getTime() > now.getTime()) return 'upcoming';
    return 'closed';
  }
  return 'tbd';
}

function countStatuses(venues, now) {
  const counts = { upcoming: 0, rolling: 0, tbd: 0, closed: 0 };
  for (const v of venues) {
    counts[getEffectiveStatus(v, now)] += 1;
  }
  return counts;
}

async function fetchUpstreamConferences() {
  let lastError = null;
  let text = null;

  for (let attempt = 1; attempt <= 2; attempt += 1) {
    try {
      const response = await fetch(SOURCE_URL, {
        signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
        headers: {
          'User-Agent': 'ccf-deadlines-sync/1.0',
          Accept: 'text/yaml, text/plain, */*',
        },
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status} ${response.statusText}`);
      }
      text = await response.text();
      break;
    } catch (err) {
      lastError = err;
      if (attempt < 2) {
        console.warn(`⚠️ 第 ${attempt} 次拉取超时或失败（${err?.message ?? err}），2 秒后重试...`);
        await new Promise((resolve) => setTimeout(resolve, 2000));
      }
    }
  }

  if (text == null) {
    throw new Error(`拉取上游数据失败 (${SOURCE_URL}): ${lastError?.message ?? lastError}`);
  }

  const parsed = yaml.load(text);
  if (!Array.isArray(parsed) || parsed.length === 0) {
    throw new Error('上游 allconf.yml 解析结果不是非空数组');
  }

  const byDblp = new Map();
  for (const entry of parsed) {
    if (!entry || typeof entry.dblp !== 'string') continue;
    const key = entry.dblp.trim().toLowerCase();
    const confs = Array.isArray(entry.confs) ? entry.confs : [];
    if (!byDblp.has(key)) {
      byDblp.set(key, { ...entry, confs: [...confs] });
    } else {
      byDblp.get(key).confs.push(...confs);
    }
  }
  return byDblp;
}

function syncSingleConference(venue, entry, now) {
  const updated = { ...venue };
  const confs = (Array.isArray(entry.confs) ? entry.confs : [])
    .filter((c) => c && c.year != null)
    .sort((a, b) => Number(a.year) - Number(b.year));

  if (confs.length === 0) {
    return updated;
  }

  const latestConf = confs[confs.length - 1];

  // 周期滚动会议（pvldb / sigmod / ubicomp / acl）保留 periodicRule，仅同步最新一届举办时间与地点
  if (venue.deadlineMode === 'periodic') {
    if (isNonEmptyText(latestConf.date)) {
      updated.venueDate = String(latestConf.date).trim();
    }
    if (isNonEmptyText(latestConf.place)) {
      updated.location = String(latestConf.place).trim();
    }
    return updated;
  }

  const nowMs = now.getTime();
  const futureRounds = [];

  for (const conf of confs) {
    const tz = parseTimezone(conf.timezone);
    const timeline = selectPreferredTimelineItems(conf.timeline);
    for (const item of timeline) {
      const paper = parseDeadlineValue(item.deadline, tz.offset);
      if (!paper) continue;
      if (paper.date.getTime() > nowMs) {
        const abstract = parseDeadlineValue(item.abstract_deadline, tz.offset);
        futureRounds.push({
          conf,
          tz,
          paper,
          abstract,
          comment: typeof item.comment === 'string' ? item.comment.trim() : '',
        });
      }
    }
  }

  futureRounds.sort((a, b) => a.paper.date.getTime() - b.paper.date.getTime());

  // 1. 存在未来正式轮次：取最近一轮
  if (futureRounds.length > 0) {
    const next = futureRounds[0];
    updated.deadlineMode = 'confirmed';
    updated.edition = String(next.conf.year);
    updated.paperDeadline = next.paper.iso;
    updated.deadlineTzLabel = next.tz.label;
    if (next.abstract && next.abstract.date.getTime() < next.paper.date.getTime()) {
      updated.abstractDeadline = next.abstract.iso;
    } else {
      delete updated.abstractDeadline;
    }
    if (isNonEmptyText(next.conf.date)) {
      updated.venueDate = String(next.conf.date).trim();
    }
    if (isNonEmptyText(next.conf.place)) {
      updated.location = String(next.conf.place).trim();
    }
    updated.cycleNote = `${next.comment ? `${next.comment} · ` : `${next.conf.year} 届 · `}同步自 ccfddl`;
    return updated;
  }

  // 2. 无未来正式轮次，检查最新一届是否包含 TBD
  const latestTimeline = selectPreferredTimelineItems(latestConf.timeline);
  const hasTbd = latestTimeline.some(
    (item) => typeof item.deadline === 'string' && item.deadline.trim().toUpperCase() === 'TBD',
  );

  if (hasTbd) {
    updated.deadlineMode = 'tbd';
    updated.edition = String(latestConf.year);
    delete updated.paperDeadline;
    delete updated.abstractDeadline;
    delete updated.deadlineTzLabel;
    if (isNonEmptyText(latestConf.date)) {
      updated.venueDate = String(latestConf.date).trim();
    }
    if (isNonEmptyText(latestConf.place)) {
      updated.location = String(latestConf.place).trim();
    }
    if (!updated.typicalMonth) {
      updated.typicalMonth = '待官方公布';
    }
    updated.cycleNote = `${latestConf.year} 届截稿待公布 · 同步自 ccfddl`;
    return updated;
  }

  // 3. 取最新一届（或向前查找最近一届）的最后一个有效截稿轮次（优先主会轨道）
  let lastRound = null;
  for (let i = confs.length - 1; i >= 0; i -= 1) {
    const conf = confs[i];
    const tz = parseTimezone(conf.timezone);
    const timeline = selectPreferredTimelineItems(conf.timeline);
    for (let j = timeline.length - 1; j >= 0; j -= 1) {
      const item = timeline[j];
      const paper = parseDeadlineValue(item.deadline, tz.offset);
      if (paper) {
        const abstract = parseDeadlineValue(item.abstract_deadline, tz.offset);
        lastRound = { conf, tz, paper, abstract };
        break;
      }
    }
    if (lastRound) break;
  }

  if (lastRound) {
    updated.deadlineMode = 'confirmed';
    updated.edition = String(lastRound.conf.year);
    updated.paperDeadline = lastRound.paper.iso;
    updated.deadlineTzLabel = lastRound.tz.label;
    if (lastRound.abstract && lastRound.abstract.date.getTime() < lastRound.paper.date.getTime()) {
      updated.abstractDeadline = lastRound.abstract.iso;
    } else {
      delete updated.abstractDeadline;
    }
    if (isNonEmptyText(lastRound.conf.date)) {
      updated.venueDate = String(lastRound.conf.date).trim();
    }
    if (isNonEmptyText(lastRound.conf.place)) {
      updated.location = String(lastRound.conf.place).trim();
    }
    updated.cycleNote = `${lastRound.conf.year} 届已截稿 · 同步自 ccfddl`;
  }

  return updated;
}

async function main() {
  const now = new Date();
  console.log(`🔄 开始从 ${SOURCE_URL} 同步 CCF-A 会议截稿日期...`);

  const prevVenuesRaw = fs.readFileSync(VENUES_PATH, 'utf-8');
  const prevVenues = JSON.parse(prevVenuesRaw);
  const beforeStatus = countStatuses(prevVenues, now);

  const upstreamMap = await fetchUpstreamConferences();

  let matchedConferences = 0;
  let updatedConferences = 0;
  const unmatchedIds = [];
  const nextVenues = [];

  for (const venue of prevVenues) {
    if (venue.type !== 'conference') {
      nextVenues.push(venue);
      continue;
    }

    const dblpKey = ID_TO_DBLP[venue.id];
    const upstreamEntry = dblpKey ? upstreamMap.get(dblpKey) : undefined;
    if (!upstreamEntry) {
      unmatchedIds.push(venue.id);
      nextVenues.push(venue);
      continue;
    }

    matchedConferences += 1;
    const synced = syncSingleConference(venue, upstreamEntry, now);
    if (JSON.stringify(synced) !== JSON.stringify(venue)) {
      updatedConferences += 1;
    }
    nextVenues.push(synced);
  }

  const nextVenuesRaw = JSON.stringify(nextVenues, null, 2) + '\n';
  const afterStatus = countStatuses(nextVenues, now);
  const venuesChanged = nextVenuesRaw !== prevVenuesRaw;
  const metaExists = fs.existsSync(SYNC_META_PATH);

  if (venuesChanged || !metaExists) {
    if (venuesChanged) {
      fs.writeFileSync(VENUES_PATH, nextVenuesRaw, 'utf-8');
    }
    const meta = {
      syncedAt: now.toISOString(),
      source: SOURCE_NAME,
      sourceUrl: SOURCE_URL,
      matchedConferences,
      updatedConferences,
    };
    fs.writeFileSync(SYNC_META_PATH, JSON.stringify(meta, null, 2) + '\n', 'utf-8');
    console.log(
      `✅ 同步完成并已写入：命中会议 ${matchedConferences} 个，实际变更 ${updatedConferences} 个` +
        (unmatchedIds.length > 0 ? `（上游未收录：${unmatchedIds.join(', ')}）` : '（47 个会议全部命中）'),
    );
  } else {
    console.log(
      `ℹ️ 数据无变更，跳过写入（幂等）：命中会议 ${matchedConferences} 个，变更 0 个` +
        (unmatchedIds.length > 0 ? `（上游未收录：${unmatchedIds.join(', ')}）` : ''),
    );
  }

  console.log(
    `📊 状态分布变化：upcoming ${beforeStatus.upcoming} -> ${afterStatus.upcoming} | rolling ${beforeStatus.rolling} -> ${afterStatus.rolling} | tbd ${beforeStatus.tbd} -> ${afterStatus.tbd} | closed ${beforeStatus.closed} -> ${afterStatus.closed}`,
  );
}

main().catch((err) => {
  console.error('❌ 同步失败:', err?.message ?? err);
  process.exit(1);
});
