import { Clock, Globe, Moon, Star, Sun } from 'lucide-react';
import type { TimezoneMode } from '../types/venue';
import { formatDateInTz } from '../utils/deadline';

interface HeaderProps {
  now: Date;
  timezoneMode: TimezoneMode;
  onTimezoneModeChange: (mode: TimezoneMode) => void;
  favoriteCount: number;
  onlyFavorites: boolean;
  onToggleOnlyFavorites: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

export default function Header({
  now,
  timezoneMode,
  onTimezoneModeChange,
  favoriteCount,
  onlyFavorites,
  onToggleOnlyFavorites,
  theme,
  onToggleTheme,
}: HeaderProps) {
  const formattedNow = formatDateInTz(now, timezoneMode);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/85 backdrop-blur-md dark:border-slate-800/80 dark:bg-slate-950/85">
      <div className="mx-auto flex max-w-7xl flex-col gap-2.5 px-3 py-3 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="flex min-w-0 items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-900 text-xs font-extrabold tracking-tight text-sky-400 shadow-xs ring-1 ring-slate-900/10 dark:bg-sky-500/15 dark:text-sky-300 dark:ring-sky-400/30">
              CCF-A
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h1 className="truncate text-base font-bold tracking-tight text-slate-900 sm:text-lg dark:text-slate-50">
                  CCF-A 顶刊顶会倒计时
                </h1>
              </div>
              <p className="hidden truncate text-xs text-slate-500 md:block dark:text-slate-400">
                实时追踪计算机学科 CCF-A 类顶级期刊与国际会议截稿周期与官方投稿指南
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 lg:justify-end">
          <div
            className="inline-flex min-w-0 items-center gap-1.5 rounded-xl border border-slate-200/90 bg-slate-50/90 px-2.5 py-1.5 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900/90 dark:text-slate-300"
            title="当前实时参考时间"
          >
            <Clock className="h-3.5 w-3.5 shrink-0 text-sky-600 dark:text-sky-400" />
            <span className="truncate font-mono text-[11px] font-medium tabular-nums sm:text-xs">
              {formattedNow}
            </span>
          </div>

          <div
            role="group"
            aria-label="时区显示切换"
            className="inline-flex items-center rounded-xl border border-slate-200/90 bg-slate-100/80 p-0.5 dark:border-slate-800 dark:bg-slate-900"
          >
            <button
              type="button"
              onClick={() => onTimezoneModeChange('local')}
              aria-pressed={timezoneMode === 'local'}
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                timezoneMode === 'local'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-slate-50'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              本地
            </button>
            <button
              type="button"
              onClick={() => onTimezoneModeChange('aoe')}
              aria-pressed={timezoneMode === 'aoe'}
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                timezoneMode === 'aoe'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-slate-50'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              <Globe className="h-3 w-3" />
              AoE
            </button>
          </div>

          <button
            type="button"
            onClick={onToggleOnlyFavorites}
            aria-pressed={onlyFavorites}
            title={onlyFavorites ? '显示全部收录项目' : '仅查看已收藏项目'}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-medium transition-all ${
              onlyFavorites
                ? 'border-amber-300 bg-amber-50 text-amber-800 shadow-xs dark:border-amber-700/80 dark:bg-amber-950/60 dark:text-amber-200'
                : 'border-slate-200/90 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-700 dark:hover:bg-slate-800/80'
            }`}
          >
            <Star
              className={`h-3.5 w-3.5 ${
                onlyFavorites
                  ? 'fill-amber-500 text-amber-500 dark:fill-amber-400 dark:text-amber-400'
                  : 'text-slate-400 dark:text-slate-500'
              }`}
            />
            <span>收藏</span>
            <span
              className={`inline-flex min-w-5 items-center justify-center rounded-md px-1.5 py-0.5 text-[11px] font-semibold tabular-nums ${
                onlyFavorites
                  ? 'bg-amber-200/80 text-amber-900 dark:bg-amber-900/80 dark:text-amber-200'
                  : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {favoriteCount}
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? '切换到浅色主题' : '切换到深色主题'}
            title={theme === 'dark' ? '切换到浅色主题' : '切换到深色主题'}
            className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200/90 bg-white text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-700 dark:hover:bg-slate-800"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4 text-amber-400" />
            ) : (
              <Moon className="h-4 w-4 text-slate-600" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
