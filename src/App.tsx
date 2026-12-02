import { useCallback, useEffect, useMemo, useState } from 'react';
import { RotateCcw, SearchX } from 'lucide-react';
import FilterBar, { type SortOption } from './components/FilterBar';
import Footer from './components/Footer';
import Header from './components/Header';
import StatsBar, { type UrgencyFilter, type VenueStats } from './components/StatsBar';
import SubmissionModal from './components/SubmissionModal';
import VenueCard from './components/VenueCard';
import { CATEGORY_MAP, CCF_CATEGORIES } from './data/categories';
import { VENUES } from './data/venues';
import type { CcfCategory, TimezoneMode, Venue, VenueType } from './types/venue';
import {
  getCountdownParts,
  resolveVenueDeadline,
  type ResolvedDeadline,
  type ResolvedDeadlineStatus,
} from './utils/deadline';
import {
  loadFavorites,
  loadTheme,
  loadTimezoneMode,
  saveFavorites,
  saveTheme,
  saveTimezoneMode,
} from './utils/storage';

interface ResolvedVenueItem {
  venue: Venue;
  resolved: ResolvedDeadline;
}

const STATUS_PRIORITY: Record<ResolvedDeadlineStatus, number> = {
  upcoming: 0,
  rolling: 1,
  tbd: 2,
  closed: 3,
};

function compareShortName(a: Venue, b: Venue): number {
  return a.shortName.localeCompare(b.shortName, 'en', { sensitivity: 'base' });
}

function matchesSearchQuery(venue: Venue, normalizedQuery: string): boolean {
  if (!normalizedQuery) return true;
  const cat = CATEGORY_MAP[venue.category];
  const haystacks = [
    venue.shortName,
    venue.fullName,
    venue.zhName ?? '',
    venue.publisher,
    venue.edition ?? '',
    venue.location ?? '',
    venue.category,
    cat.name,
    cat.shortName,
    cat.enName,
    venue.submission.portalName,
  ];
  return haystacks.some((field) => field.toLowerCase().includes(normalizedQuery));
}

export default function App() {
  const [now, setNow] = useState<Date>(() => new Date());
  const [favorites, setFavorites] = useState<string[]>(() => loadFavorites());
  const [theme, setTheme] = useState<'light' | 'dark'>(() => loadTheme());
  const [timezoneMode, setTimezoneMode] = useState<TimezoneMode>(() => loadTimezoneMode());

  const [query, setQuery] = useState<string>('');
  const [venueType, setVenueType] = useState<'all' | VenueType>('all');
  const [category, setCategory] = useState<'all' | CcfCategory>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | ResolvedDeadlineStatus>('all');
  const [urgencyFilter, setUrgencyFilter] = useState<UrgencyFilter>('all');
  const [onlyFavorites, setOnlyFavorites] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<SortOption>('deadline');
  const [selectedVenueId, setSelectedVenueId] = useState<string | null>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => {
      window.clearInterval(timer);
    };
  }, []);

  useEffect(() => {
    saveFavorites(favorites);
  }, [favorites]);

  useEffect(() => {
    saveTheme(theme);
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  useEffect(() => {
    saveTimezoneMode(timezoneMode);
  }, [timezoneMode]);

  const favoriteSet = useMemo(() => new Set(favorites), [favorites]);

  const resolvedList = useMemo<ResolvedVenueItem[]>(
    () =>
      VENUES.map((venue) => ({
        venue,
        resolved: resolveVenueDeadline(venue, now),
      })),
    [now],
  );

  const stats = useMemo<VenueStats>(() => {
    let conferences = 0;
    let journals = 0;
    let urgent7Days = 0;
    let soon30Days = 0;
    let rolling = 0;
    let favoriteCount = 0;

    for (const item of resolvedList) {
      if (item.venue.type === 'conference') {
        conferences += 1;
      } else {
        journals += 1;
      }

      if (favoriteSet.has(item.venue.id)) {
        favoriteCount += 1;
      }

      if (item.resolved.status === 'rolling') {
        rolling += 1;
      } else if (item.resolved.status === 'upcoming' && item.resolved.targetDate) {
        const parts = getCountdownParts(item.resolved.targetDate, now);
        if (parts.days < 7) {
          urgent7Days += 1;
        }
        if (parts.days < 30) {
          soon30Days += 1;
        }
      }
    }

    return {
      total: resolvedList.length,
      conferences,
      journals,
      urgent7Days,
      soon30Days,
      rolling,
      favorites: favoriteCount,
    };
  }, [resolvedList, favoriteSet, now]);

  const baseFiltered = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return resolvedList.filter(({ venue, resolved }) => {
      if (onlyFavorites && !favoriteSet.has(venue.id)) return false;
      if (venueType !== 'all' && venue.type !== venueType) return false;
      if (statusFilter !== 'all' && resolved.status !== statusFilter) return false;
      if (urgencyFilter === 'urgent7') {
        if (resolved.status !== 'upcoming' || !resolved.targetDate) return false;
        if (getCountdownParts(resolved.targetDate, now).days >= 7) return false;
      } else if (urgencyFilter === 'soon30') {
        if (resolved.status !== 'upcoming' || !resolved.targetDate) return false;
        if (getCountdownParts(resolved.targetDate, now).days >= 30) return false;
      }
      if (!matchesSearchQuery(venue, normalizedQuery)) return false;
      return true;
    });
  }, [resolvedList, query, onlyFavorites, favoriteSet, venueType, statusFilter, urgencyFilter, now]);

  const categoryCounts = useMemo<Record<CcfCategory, number>>(() => {
    const counts = Object.fromEntries(
      CCF_CATEGORIES.map((item) => [item.code, 0]),
    ) as Record<CcfCategory, number>;

    for (const item of baseFiltered) {
      counts[item.venue.category] += 1;
    }
    return counts;
  }, [baseFiltered]);

  const filteredAndSorted = useMemo(() => {
    const items =
      category === 'all'
        ? [...baseFiltered]
        : baseFiltered.filter((item) => item.venue.category === category);

    if (sortBy === 'name') {
      items.sort((a, b) => compareShortName(a.venue, b.venue));
      return items;
    }

    items.sort((a, b) => {
      const rankDiff = STATUS_PRIORITY[a.resolved.status] - STATUS_PRIORITY[b.resolved.status];
      if (rankDiff !== 0) return rankDiff;

      if (a.resolved.status === 'upcoming' && b.resolved.status === 'upcoming') {
        const aTime = a.resolved.targetDate?.getTime() ?? Number.POSITIVE_INFINITY;
        const bTime = b.resolved.targetDate?.getTime() ?? Number.POSITIVE_INFINITY;
        if (aTime !== bTime) return aTime - bTime;
        return compareShortName(a.venue, b.venue);
      }

      if (a.resolved.status === 'closed' && b.resolved.status === 'closed') {
        const aTime = a.resolved.targetDate?.getTime() ?? 0;
        const bTime = b.resolved.targetDate?.getTime() ?? 0;
        if (aTime !== bTime) return bTime - aTime;
        return compareShortName(a.venue, b.venue);
      }

      return compareShortName(a.venue, b.venue);
    });

    return items;
  }, [baseFiltered, category, sortBy]);

  const selectedEntry = useMemo(
    () => resolvedList.find((item) => item.venue.id === selectedVenueId) ?? null,
    [resolvedList, selectedVenueId],
  );

  const hasActiveFilters = Boolean(
    query.trim() ||
      venueType !== 'all' ||
      category !== 'all' ||
      statusFilter !== 'all' ||
      urgencyFilter !== 'all' ||
      onlyFavorites,
  );

  const handleToggleFavorite = useCallback((id: string) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  }, []);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const handleStatusFilterChange = useCallback((nextStatus: 'all' | ResolvedDeadlineStatus) => {
    setStatusFilter(nextStatus);
    setUrgencyFilter('all');
  }, []);

  const handleSelectAllStats = useCallback(() => {
    setStatusFilter('all');
    setUrgencyFilter('all');
  }, []);

  const handleSelectUrgent7Stats = useCallback(() => {
    setStatusFilter('upcoming');
    setUrgencyFilter('urgent7');
  }, []);

  const handleSelectSoon30Stats = useCallback(() => {
    setStatusFilter('upcoming');
    setUrgencyFilter('soon30');
  }, []);

  const handleSelectRollingStats = useCallback(() => {
    setStatusFilter('rolling');
    setUrgencyFilter('all');
  }, []);

  const handleClearUrgencyFilter = useCallback(() => {
    setUrgencyFilter('all');
  }, []);

  const handleResetFilters = useCallback(() => {
    setQuery('');
    setVenueType('all');
    setCategory('all');
    setStatusFilter('all');
    setUrgencyFilter('all');
    setOnlyFavorites(false);
  }, []);

  const handleOpenModal = useCallback((venue: Venue) => {
    setSelectedVenueId(venue.id);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedVenueId(null);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <Header
        now={now}
        timezoneMode={timezoneMode}
        onTimezoneModeChange={setTimezoneMode}
        favoriteCount={stats.favorites}
        onlyFavorites={onlyFavorites}
        onToggleOnlyFavorites={() => setOnlyFavorites((prev) => !prev)}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />

      <main className="mx-auto w-full max-w-7xl flex-1 space-y-5 px-3 py-5 sm:px-6 sm:py-6 lg:px-8">
        <StatsBar
          stats={stats}
          activeStatus={statusFilter}
          urgencyFilter={urgencyFilter}
          onSelectAll={handleSelectAllStats}
          onSelectUrgent7={handleSelectUrgent7Stats}
          onSelectSoon30={handleSelectSoon30Stats}
          onSelectRolling={handleSelectRollingStats}
        />

        <FilterBar
          query={query}
          onQueryChange={setQuery}
          venueType={venueType}
          onVenueTypeChange={setVenueType}
          category={category}
          onCategoryChange={setCategory}
          statusFilter={statusFilter}
          onStatusFilterChange={handleStatusFilterChange}
          urgencyFilter={urgencyFilter}
          onClearUrgencyFilter={handleClearUrgencyFilter}
          sortBy={sortBy}
          onSortByChange={setSortBy}
          categoryCounts={categoryCounts}
          allCategoryCount={baseFiltered.length}
          filteredCount={filteredAndSorted.length}
          hasActiveFilters={hasActiveFilters}
          onResetFilters={handleResetFilters}
        />

        {filteredAndSorted.length > 0 ? (
          <section
            aria-label="顶刊顶会倒计时卡片列表"
            className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3"
          >
            {filteredAndSorted.map(({ venue, resolved }) => (
              <VenueCard
                key={venue.id}
                venue={venue}
                resolved={resolved}
                now={now}
                timezoneMode={timezoneMode}
                isFavorite={favoriteSet.has(venue.id)}
                onToggleFavorite={handleToggleFavorite}
                onOpenModal={handleOpenModal}
              />
            ))}
          </section>
        ) : (
          <section
            aria-label="无匹配结果"
            className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300/90 bg-white px-6 py-14 text-center dark:border-slate-800 dark:bg-slate-900/70"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400">
              <SearchX className="h-6 w-6" />
            </div>
            <h2 className="mt-4 text-base font-semibold text-slate-900 dark:text-slate-100">
              未找到匹配的顶刊或顶会
            </h2>
            <p className="mt-1.5 max-w-md text-xs leading-relaxed text-slate-500 sm:text-sm dark:text-slate-400">
              {onlyFavorites
                ? '当前已开启“仅看收藏”筛选，或没有符合条件的收藏条目。你可以取消筛选条件或先收藏关注的会议/期刊。'
                : '请尝试更换搜索关键词、切换领域或截稿状态筛选条件。'}
            </p>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-5 inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>重置全部筛选</span>
              </button>
            )}
          </section>
        )}
      </main>

      <Footer />

      <SubmissionModal
        venue={selectedEntry?.venue ?? null}
        resolved={selectedEntry?.resolved ?? null}
        now={now}
        timezoneMode={timezoneMode}
        isFavorite={selectedEntry ? favoriteSet.has(selectedEntry.venue.id) : false}
        onToggleFavorite={handleToggleFavorite}
        onClose={handleCloseModal}
      />
    </div>
  );
}
