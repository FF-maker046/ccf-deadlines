import { ArrowUpDown, ChevronDown, RotateCcw, Search, SlidersHorizontal, X } from 'lucide-react';
import { CCF_CATEGORIES } from '../data/categories';
import type { CcfCategory, VenueType } from '../types/venue';
import type { ResolvedDeadlineStatus } from '../utils/deadline';
import type { UrgencyFilter } from './StatsBar';

export type SortOption = 'deadline' | 'name';

interface FilterBarProps {
  query: string;
  onQueryChange: (value: string) => void;
  venueType: 'all' | VenueType;
  onVenueTypeChange: (value: 'all' | VenueType) => void;
  category: 'all' | CcfCategory;
  onCategoryChange: (value: 'all' | CcfCategory) => void;
  statusFilter: 'all' | ResolvedDeadlineStatus;
  onStatusFilterChange: (value: 'all' | ResolvedDeadlineStatus) => void;
  urgencyFilter: UrgencyFilter;
  onClearUrgencyFilter: () => void;
  sortBy: SortOption;
  onSortByChange: (value: SortOption) => void;
  categoryCounts: Record<CcfCategory, number>;
  allCategoryCount: number;
  filteredCount: number;
  hasActiveFilters: boolean;
  onResetFilters: () => void;
}

const TYPE_OPTIONS: Array<{ value: 'all' | VenueType; label: string }> = [
  { value: 'all', label: '全部' },
  { value: 'conference', label: '顶会' },
  { value: 'journal', label: '顶刊' },
];

export default function FilterBar({
  query,
  onQueryChange,
  venueType,
  onVenueTypeChange,
  category,
  onCategoryChange,
  statusFilter,
  onStatusFilterChange,
  urgencyFilter,
  onClearUrgencyFilter,
  sortBy,
  onSortByChange,
  categoryCounts,
  allCategoryCount,
  filteredCount,
  hasActiveFilters,
  onResetFilters,
}: FilterBarProps) {
  return (
    <section
      aria-label="筛选与排序控制面板"
      className="space-y-3.5 rounded-2xl border border-slate-200/90 bg-white p-3.5 shadow-xs sm:p-4 dark:border-slate-800 dark:bg-slate-900/90"
    >
      <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center">
        <div className="relative min-w-0 flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-slate-500" />
          <input
            type="text"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="搜索简称、全称、中文名、出版社、届次、地点或领域..."
            aria-label="搜索顶刊顶会"
            className="w-full rounded-xl border border-slate-200/90 bg-slate-50/70 py-2 pr-9 pl-9 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-sky-500 focus:bg-white focus:ring-2 focus:ring-sky-500/20 focus:outline-none dark:border-slate-700/80 dark:bg-slate-950/60 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-sky-400 dark:focus:bg-slate-950"
          />
          {query && (
            <button
              type="button"
              onClick={() => onQueryChange('')}
              aria-label="清空搜索关键词"
              title="清空搜索"
              className="absolute top-1/2 right-2.5 inline-flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-slate-200/70 hover:text-slate-700 dark:text-slate-500 dark:hover:bg-slate-800 dark:hover:text-slate-200"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <div
            role="group"
            aria-label="按类型筛选"
            className="grid w-full grid-cols-3 items-center rounded-xl border border-slate-200/90 bg-slate-100/80 p-0.5 sm:inline-flex sm:w-auto dark:border-slate-800 dark:bg-slate-950/80"
          >
            {TYPE_OPTIONS.map((option) => {
              const active = venueType === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => onVenueTypeChange(option.value)}
                  aria-pressed={active}
                  className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-center text-xs font-medium transition-colors ${
                    active
                      ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-800 dark:text-slate-50'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-2 gap-2 sm:flex sm:items-center">
            <div className="relative flex min-w-0 items-center">
              <SlidersHorizontal className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-slate-400 dark:text-slate-500" />
              <select
                aria-label="按截稿状态筛选"
                value={statusFilter}
                onChange={(e) => onStatusFilterChange(e.target.value as 'all' | ResolvedDeadlineStatus)}
                style={{
                  appearance: 'none',
                  WebkitAppearance: 'none',
                  MozAppearance: 'none',
                  backgroundImage: 'none',
                }}
                className="w-full appearance-none! bg-none whitespace-nowrap rounded-xl border border-slate-200/90 bg-white py-2 pr-7 pl-8 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 focus:outline-none sm:w-auto [&::picker-icon]:hidden dark:border-slate-800 dark:bg-slate-950/80 dark:text-slate-200 dark:hover:border-slate-700"
              >
                <option value="all">全部状态</option>
                <option value="upcoming">倒计时中</option>
                <option value="rolling">常年滚动</option>
                <option value="tbd">待公布</option>
                <option value="closed">已截稿</option>
              </select>
              <ChevronDown className="pointer-events-none absolute right-2.5 h-3.5 w-3.5 text-slate-400 dark:text-slate-500" />
            </div>

            <div className="relative flex min-w-0 items-center">
              <ArrowUpDown className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-slate-400 dark:text-slate-500" />
              <select
                aria-label="排序方式"
                value={sortBy}
                onChange={(e) => onSortByChange(e.target.value as SortOption)}
                style={{
                  appearance: 'none',
                  WebkitAppearance: 'none',
                  MozAppearance: 'none',
                  backgroundImage: 'none',
                }}
                className="w-full appearance-none! bg-none whitespace-nowrap rounded-xl border border-slate-200/90 bg-white py-2 pr-7 pl-8 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 focus:outline-none sm:w-auto [&::picker-icon]:hidden dark:border-slate-800 dark:bg-slate-950/80 dark:text-slate-200 dark:hover:border-slate-700"
              >
                <option value="deadline">截稿临近</option>
                <option value="name">简称 A-Z</option>
              </select>
              <ChevronDown className="pointer-events-none absolute right-2.5 h-3.5 w-3.5 text-slate-400 dark:text-slate-500" />
            </div>
          </div>
        </div>
      </div>

      <div
        role="group"
        aria-label="CCF 10 大领域筛选"
        className="flex flex-wrap items-center gap-1.5 sm:gap-2"
      >
        <button
          type="button"
          onClick={() => onCategoryChange('all')}
          aria-pressed={category === 'all'}
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-all ${
            category === 'all'
              ? 'border-slate-900 bg-slate-900 text-white shadow-xs dark:border-sky-500 dark:bg-sky-500 dark:text-slate-950'
              : 'border-slate-200/90 bg-slate-50 text-slate-700 hover:border-slate-300 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:border-slate-700 dark:hover:bg-slate-800'
          }`}
        >
          <span>全部领域</span>
          <span
            className={`rounded-full px-1.5 py-0.5 text-[11px] font-semibold tabular-nums ${
              category === 'all'
                ? 'bg-white/20 text-white dark:bg-slate-950/20 dark:text-slate-950'
                : 'bg-slate-200/80 text-slate-600 dark:bg-slate-700 dark:text-slate-300'
            }`}
          >
            {allCategoryCount}
          </span>
        </button>

        {CCF_CATEGORIES.map((item) => {
          const active = category === item.code;
          const count = categoryCounts[item.code] ?? 0;
          return (
            <button
              key={item.code}
              type="button"
              onClick={() => onCategoryChange(item.code)}
              aria-pressed={active}
              title={`${item.name} (${item.enName})`}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition-all ${
                active
                  ? 'border-slate-900 bg-slate-900 text-white shadow-xs dark:border-sky-500 dark:bg-sky-500 dark:text-slate-950'
                  : 'border-slate-200/90 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-slate-700 dark:hover:bg-slate-800/80'
              }`}
            >
              <span>{item.shortName}</span>
              <span
                className={`rounded-full px-1.5 py-0.5 text-[11px] font-semibold tabular-nums ${
                  active
                    ? 'bg-white/20 text-white dark:bg-slate-950/20 dark:text-slate-950'
                    : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs text-slate-500 dark:border-slate-800/80 dark:text-slate-400">
        <div className="flex flex-wrap items-center gap-2">
          <div>
            共筛选出{' '}
            <strong className="font-semibold text-slate-900 tabular-nums dark:text-slate-100">
              {filteredCount}
            </strong>{' '}
            条记录
          </div>

          {urgencyFilter !== 'all' && (
            <button
              type="button"
              onClick={onClearUrgencyFilter}
              aria-label={urgencyFilter === 'urgent7' ? '移除仅看 7 天内截稿筛选' : '移除仅看 30 天内截稿筛选'}
              className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-medium transition-colors ${
                urgencyFilter === 'urgent7'
                  ? 'border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100 dark:border-rose-800/80 dark:bg-rose-950/60 dark:text-rose-300 dark:hover:bg-rose-950'
                  : 'border-amber-200 bg-amber-50 text-amber-800 hover:bg-amber-100 dark:border-amber-800/80 dark:bg-amber-950/60 dark:text-amber-300 dark:hover:bg-amber-950'
              }`}
            >
              <span>{urgencyFilter === 'urgent7' ? '仅看 7 天内截稿' : '仅看 30 天内截稿'}</span>
              <X className="h-3 w-3" />
            </button>
          )}
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-700"
          >
            <RotateCcw className="h-3 w-3" />
            <span>重置全部筛选</span>
          </button>
        )}
      </div>
    </section>
  );
}
