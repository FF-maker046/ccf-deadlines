import { CalendarClock, Flame, Layers, RefreshCw } from 'lucide-react';
import type { ResolvedDeadlineStatus } from '../utils/deadline';

export type UrgencyFilter = 'all' | 'urgent7' | 'soon30';

export interface VenueStats {
  total: number;
  conferences: number;
  journals: number;
  urgent7Days: number;
  soon30Days: number;
  rolling: number;
  favorites: number;
}

interface StatsBarProps {
  stats: VenueStats;
  activeStatus: 'all' | ResolvedDeadlineStatus;
  urgencyFilter: UrgencyFilter;
  onSelectAll: () => void;
  onSelectUrgent7: () => void;
  onSelectSoon30: () => void;
  onSelectRolling: () => void;
}

export default function StatsBar({
  stats,
  activeStatus,
  urgencyFilter,
  onSelectAll,
  onSelectUrgent7,
  onSelectSoon30,
  onSelectRolling,
}: StatsBarProps) {
  const isAllActive = activeStatus === 'all' && urgencyFilter === 'all';
  const isUrgent7Active = urgencyFilter === 'urgent7';
  const isSoon30Active = urgencyFilter === 'soon30';
  const isRollingActive = activeStatus === 'rolling' && urgencyFilter === 'all';

  return (
    <section aria-label="关键统计概览" className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      <button
        type="button"
        onClick={onSelectAll}
        aria-pressed={isAllActive}
        className={`group flex flex-col justify-between rounded-2xl border p-3.5 text-left transition-all sm:p-4 ${
          isAllActive
            ? 'border-slate-900/20 bg-white shadow-sm ring-2 ring-slate-900/10 dark:border-sky-500/40 dark:bg-slate-900 dark:ring-sky-500/20'
            : 'border-slate-200/90 bg-white hover:border-slate-300 hover:shadow-xs dark:border-slate-800 dark:bg-slate-900/90 dark:hover:border-slate-700'
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">收录总数</span>
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-slate-100 text-slate-700 transition-colors group-hover:bg-slate-200/80 dark:bg-slate-800 dark:text-slate-300">
            <Layers className="h-4 w-4" />
          </span>
        </div>
        <div className="mt-2.5">
          <div className="text-2xl font-bold tracking-tight text-slate-900 tabular-nums sm:text-3xl dark:text-slate-50">
            {stats.total}
          </div>
          <p className="mt-1 text-xs text-slate-500 tabular-nums dark:text-slate-400">
            顶会 {stats.conferences} · 顶刊 {stats.journals}
          </p>
        </div>
      </button>

      <button
        type="button"
        onClick={onSelectUrgent7}
        aria-pressed={isUrgent7Active}
        className={`group flex flex-col justify-between rounded-2xl border p-3.5 text-left transition-all sm:p-4 ${
          isUrgent7Active
            ? 'border-rose-300 bg-rose-50/40 shadow-sm ring-2 ring-rose-500/15 dark:border-rose-800/80 dark:bg-rose-950/25 dark:ring-rose-500/20'
            : 'border-rose-200/70 bg-white hover:border-rose-300 hover:shadow-xs dark:border-rose-900/50 dark:bg-slate-900/90 dark:hover:border-rose-800/80'
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-rose-700 dark:text-rose-300">7 天内紧急截稿</span>
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-rose-50 text-rose-600 dark:bg-rose-950/70 dark:text-rose-400">
            <Flame className="h-4 w-4" />
          </span>
        </div>
        <div className="mt-2.5">
          <div className="text-2xl font-bold tracking-tight text-rose-600 tabular-nums sm:text-3xl dark:text-rose-400">
            {stats.urgent7Days}
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">点击仅看 7 天内截稿</p>
        </div>
      </button>

      <button
        type="button"
        onClick={onSelectSoon30}
        aria-pressed={isSoon30Active}
        className={`group flex flex-col justify-between rounded-2xl border p-3.5 text-left transition-all sm:p-4 ${
          isSoon30Active
            ? 'border-amber-300 bg-amber-50/40 shadow-sm ring-2 ring-amber-500/15 dark:border-amber-800/80 dark:bg-amber-950/25 dark:ring-amber-500/20'
            : 'border-amber-200/70 bg-white hover:border-amber-300 hover:shadow-xs dark:border-amber-900/50 dark:bg-slate-900/90 dark:hover:border-amber-800/80'
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-amber-700 dark:text-amber-300">30 天内即将截稿</span>
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-950/70 dark:text-amber-400">
            <CalendarClock className="h-4 w-4" />
          </span>
        </div>
        <div className="mt-2.5">
          <div className="text-2xl font-bold tracking-tight text-amber-600 tabular-nums sm:text-3xl dark:text-amber-400">
            {stats.soon30Days}
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">点击仅看 30 天内截稿</p>
        </div>
      </button>

      <button
        type="button"
        onClick={onSelectRolling}
        aria-pressed={isRollingActive}
        className={`group flex flex-col justify-between rounded-2xl border p-3.5 text-left transition-all sm:p-4 ${
          isRollingActive
            ? 'border-emerald-300 bg-emerald-50/40 shadow-sm ring-2 ring-emerald-500/15 dark:border-emerald-800/80 dark:bg-emerald-950/25 dark:ring-emerald-500/20'
            : 'border-emerald-200/70 bg-white hover:border-emerald-300 hover:shadow-xs dark:border-emerald-900/50 dark:bg-slate-900/90 dark:hover:border-emerald-800/80'
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-emerald-700 dark:text-emerald-300">常年滚动顶刊</span>
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/70 dark:text-emerald-400">
            <RefreshCw className="h-4 w-4" />
          </span>
        </div>
        <div className="mt-2.5">
          <div className="text-2xl font-bold tracking-tight text-emerald-600 tabular-nums sm:text-3xl dark:text-emerald-400">
            {stats.rolling}
          </div>
          <p className="mt-1 text-xs text-slate-500 tabular-nums dark:text-slate-400">
            随时可投 · 已收藏 {stats.favorites} 项
          </p>
        </div>
      </button>
    </section>
  );
}
