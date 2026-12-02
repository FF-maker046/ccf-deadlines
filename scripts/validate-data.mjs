import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const venuesPath = path.resolve(__dirname, '../src/data/venues.json');

const VALID_CATEGORIES = ['AI', 'SC', 'NW', 'DS', 'SE', 'DB', 'CT', 'CG', 'HI', 'MX'];
const VALID_TYPES = ['journal', 'conference'];
const VALID_MODES = ['confirmed', 'periodic', 'rolling', 'tbd'];

const raw = fs.readFileSync(venuesPath, 'utf-8');
const venues = JSON.parse(raw);

if (!Array.isArray(venues) || venues.length === 0) {
  console.error('❌ venues.json 必须是非空数组');
  process.exit(1);
}

const errors = [];
const idSet = new Set();
const categoryStats = Object.fromEntries(
  VALID_CATEGORIES.map((code) => [code, { journal: 0, conference: 0 }]),
);

for (const [index, venue] of venues.entries()) {
  const tag = `[#${index} ${venue?.id ?? 'unknown'}]`;

  if (!venue.id || typeof venue.id !== 'string') {
    errors.push(`${tag} 缺少有效 id`);
  } else if (idSet.has(venue.id)) {
    errors.push(`${tag} id 重复`);
  } else {
    idSet.add(venue.id);
  }

  if (!venue.shortName || !venue.fullName) {
    errors.push(`${tag} 缺少 shortName 或 fullName`);
  }
  if (!VALID_TYPES.includes(venue.type)) {
    errors.push(`${tag} type 非法: ${venue.type}`);
  }
  if (!VALID_CATEGORIES.includes(venue.category)) {
    errors.push(`${tag} category 非法: ${venue.category}`);
  } else if (VALID_TYPES.includes(venue.type)) {
    categoryStats[venue.category][venue.type] += 1;
  }

  if (venue.ccfRank !== 'A') {
    errors.push(`${tag} ccfRank 必须为 'A'`);
  }
  if (!VALID_MODES.includes(venue.deadlineMode)) {
    errors.push(`${tag} deadlineMode 非法: ${venue.deadlineMode}`);
  }

  for (const urlField of [venue.homepage, venue.submission?.portalUrl, venue.submission?.guidelinesUrl]) {
    if (typeof urlField !== 'string' || !urlField.startsWith('https://')) {
      errors.push(`${tag} 存在非 https:// 链接: ${urlField}`);
    }
  }

  if (venue.deadlineMode === 'confirmed') {
    if (!venue.paperDeadline || Number.isNaN(new Date(venue.paperDeadline).getTime())) {
      errors.push(`${tag} confirmed 模式缺少合法 paperDeadline`);
    }
  }

  if (venue.deadlineMode === 'periodic') {
    const rule = venue.periodicRule;
    if (!rule || !['monthly', 'quarterly'].includes(rule.kind)) {
      errors.push(`${tag} periodic 模式缺少合法 periodicRule`);
    }
  }

  if (!venue.submission || !Array.isArray(venue.submission.steps) || venue.submission.steps.length < 3) {
    errors.push(`${tag} submission.steps 至少需要 3 条`);
  }
}

for (const code of VALID_CATEGORIES) {
  const stat = categoryStats[code];
  if (stat.journal === 0 || stat.conference === 0) {
    errors.push(`领域 ${code} 未同时覆盖 CCF-A 期刊和会议 (journal=${stat.journal}, conference=${stat.conference})`);
  }
}

if (errors.length > 0) {
  console.error('❌ 数据校验失败:');
  for (const err of errors) {
    console.error('  -', err);
  }
  process.exit(1);
}

const totalJournals = venues.filter((v) => v.type === 'journal').length;
const totalConfs = venues.filter((v) => v.type === 'conference').length;
console.log(`✅ 数据校验通过：共 ${venues.length} 条 CCF-A 记录（期刊 ${totalJournals} 条，会议 ${totalConfs} 条），10 大类全覆盖。`);
