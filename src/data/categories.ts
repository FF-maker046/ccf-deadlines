import type { CcfCategory } from '../types/venue';

export interface CategoryMeta {
  code: CcfCategory;
  name: string;
  shortName: string;
  enName: string;
  badgeClass: string;
}

export const CCF_CATEGORIES: CategoryMeta[] = [
  {
    code: 'AI',
    name: '人工智能',
    shortName: '人工智能',
    enName: 'Artificial Intelligence',
    badgeClass:
      'bg-violet-50 text-violet-700 border-violet-200 dark:bg-violet-950/60 dark:text-violet-300 dark:border-violet-800/70',
  },
  {
    code: 'SC',
    name: '计算机体系结构/并行与分布计算/存储系统',
    shortName: '体系结构',
    enName: 'Architecture / Parallel / Storage',
    badgeClass:
      'bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800/70',
  },
  {
    code: 'NW',
    name: '计算机网络',
    shortName: '计算机网络',
    enName: 'Computer Networks',
    badgeClass:
      'bg-cyan-50 text-cyan-700 border-cyan-200 dark:bg-cyan-950/60 dark:text-cyan-300 dark:border-cyan-800/70',
  },
  {
    code: 'DS',
    name: '网络与信息安全',
    shortName: '信息安全',
    enName: 'Security & Privacy',
    badgeClass:
      'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-950/60 dark:text-rose-300 dark:border-rose-800/70',
  },
  {
    code: 'SE',
    name: '软件工程/系统软件/程序设计语言',
    shortName: '软件工程',
    enName: 'Software Engineering & PL',
    badgeClass:
      'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-800/70',
  },
  {
    code: 'DB',
    name: '数据库/数据挖掘/内容检索',
    shortName: '数据库/挖掘',
    enName: 'Database & Data Mining',
    badgeClass:
      'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-800/70',
  },
  {
    code: 'CT',
    name: '计算机科学理论',
    shortName: '科学理论',
    enName: 'Theory of Computing',
    badgeClass:
      'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-800/70',
  },
  {
    code: 'CG',
    name: '计算机图形学与多媒体',
    shortName: '图形多媒体',
    enName: 'Graphics & Multimedia',
    badgeClass:
      'bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200 dark:bg-fuchsia-950/60 dark:text-fuchsia-300 dark:border-fuchsia-800/70',
  },
  {
    code: 'HI',
    name: '人机交互与普适计算',
    shortName: '人机交互',
    enName: 'HCI & Pervasive Computing',
    badgeClass:
      'bg-teal-50 text-teal-700 border-teal-200 dark:bg-teal-950/60 dark:text-teal-300 dark:border-teal-800/70',
  },
  {
    code: 'MX',
    name: '交叉/综合/新兴',
    shortName: '交叉综合',
    enName: 'Interdisciplinary & Emerging',
    badgeClass:
      'bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-950/60 dark:text-orange-300 dark:border-orange-800/70',
  },
];

export const CATEGORY_MAP: Record<CcfCategory, CategoryMeta> = Object.fromEntries(
  CCF_CATEGORIES.map((item) => [item.code, item]),
) as Record<CcfCategory, CategoryMeta>;
