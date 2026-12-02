import { ArrowUp, Info } from 'lucide-react';
import syncMeta from '../data/sync-meta.json';

function formatSyncedAt(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  const formatter = new Intl.DateTimeFormat('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
  return formatter.format(date).replace(/\//g, '-');
}

export default function Footer() {
  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const formattedSyncedAt = formatSyncedAt(syncMeta.syncedAt);

  return (
    <footer className="mt-10 border-t border-slate-200/80 bg-white/70 dark:border-slate-800/80 dark:bg-slate-950/70">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-3 py-6 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-slate-400 dark:text-slate-500" />
          <div className="space-y-1">
            <p>
              收录标准参照中国计算机学会《CCF 推荐国际学术会议和期刊目录》（A 类），覆盖 10 大计算机学科领域。
            </p>
            <p>
              会议截稿数据每日自动同步自{' '}
              <a
                href="https://github.com/ccfddl/ccf-deadlines"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-sky-600 underline decoration-sky-500/40 underline-offset-2 transition-colors hover:text-sky-700 dark:text-sky-400 dark:hover:text-sky-300"
              >
                ccfddl/ccf-deadlines
              </a>{' '}
              · 最近更新：
              <span className="font-mono font-medium text-slate-700 tabular-nums dark:text-slate-300">
                {formattedSyncedAt}
              </span>
            </p>
            <p>
              截稿时间、页数与匿名要求均可能随各届委员会调整，最终请以各会议/期刊官方 CFP 与作者指南为准。
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleBackToTop}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-slate-200/90 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-700 dark:hover:bg-slate-800"
        >
          <ArrowUp className="h-3.5 w-3.5" />
          <span>返回顶部</span>
        </button>
      </div>
    </footer>
  );
}
