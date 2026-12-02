import {
  BookOpen,
  Building2,
  Calendar,
  CalendarPlus,
  Clock,
  ExternalLink,
  FileText,
  MapPin,
  ShieldCheck,
  Star,
  Timer,
} from 'lucide-react';
import { CATEGORY_MAP } from '../data/categories';
import type { TimezoneMode, Venue } from '../types/venue';
import { formatDateInTz, type ResolvedDeadline } from '../utils/deadline';
import { downloadDeadlineIcs } from '../utils/ics';
import CountdownBadge from './CountdownBadge';

interface VenueCardProps {
  venue: Venue;
  resolved: ResolvedDeadline;
  now: Date;
  timezoneMode: TimezoneMode;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onOpenModal: (venue: Venue) => void;
}

export default function VenueCard({
  venue,
  resolved,
  now,
  timezoneMode,
  isFavorite,
  onToggleFavorite,
  onOpenModal,
}: VenueCardProps) {
  const categoryMeta = CATEGORY_MAP[venue.category];
  const isJournal = venue.type === 'journal';
  const canExportIcs = Boolean(resolved.targetDate && resolved.status === 'upcoming');

  return (
    <article className="group flex h-full flex-col rounded-2xl border border-slate-200/90 bg-white p-4 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md sm:p-5 dark:border-slate-800 dark:bg-slate-900/90 dark:hover:border-slate-700">
      <div className="flex items-start justify-between gap-2">
        <div className="flex min-w-0 flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center rounded-md bg-slate-900 px-2 py-0.5 text-[11px] font-bold tracking-wide text-sky-300 dark:bg-sky-500/15 dark:text-sky-300 dark:ring-1 dark:ring-inset dark:ring-sky-400/30">
            CCF-A
          </span>
          <span
            className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-medium ${
              isJournal
                ? 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800/70 dark:bg-emerald-950/50 dark:text-emerald-300'
                : 'border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-800/70 dark:bg-blue-950/50 dark:text-blue-300'
            }`}
          >
            {isJournal ? '顶刊' : '顶会'}
          </span>
          <span
            className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-medium ${categoryMeta.badgeClass}`}
          >
            {categoryMeta.shortName}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onToggleFavorite(venue.id)}
          aria-pressed={isFavorite}
          aria-label={isFavorite ? `取消收藏 ${venue.shortName}` : `收藏 ${venue.shortName}`}
          title={isFavorite ? '取消收藏' : '加入收藏'}
          className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border transition-colors ${
            isFavorite
              ? 'border-amber-300 bg-amber-50 text-amber-500 dark:border-amber-700/80 dark:bg-amber-950/50 dark:text-amber-400'
              : 'border-slate-200/80 bg-white text-slate-400 hover:border-slate-300 hover:bg-slate-50 hover:text-amber-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-500 dark:hover:border-slate-700 dark:hover:bg-slate-800 dark:hover:text-amber-400'
          }`}
        >
          <Star className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} />
        </button>
      </div>

      <div className="mt-3 space-y-1.5">
        <div className="flex flex-wrap items-baseline gap-2">
          <h2 className="text-lg font-bold tracking-tight text-slate-900 sm:text-xl dark:text-slate-50">
            {venue.shortName}
          </h2>
          {venue.edition && (
            <span className="inline-flex items-center rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600 tabular-nums dark:bg-slate-800 dark:text-slate-300">
              {venue.edition}
            </span>
          )}
        </div>

        <p className="text-xs leading-relaxed font-medium break-words text-slate-600 sm:text-[13px] dark:text-slate-300">
          {venue.fullName}
        </p>

        {venue.zhName && (
          <p className="text-xs text-slate-500 dark:text-slate-400">{venue.zhName}</p>
        )}

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-0.5 text-xs text-slate-500 dark:text-slate-400">
          <span className="inline-flex min-w-0 items-center gap-1">
            <Building2 className="h-3.5 w-3.5 shrink-0 text-slate-400 dark:text-slate-500" />
            <span className="truncate">{venue.publisher}</span>
          </span>
          {venue.venueDate && (
            <span className="inline-flex items-center gap-1 tabular-nums">
              <Calendar className="h-3.5 w-3.5 shrink-0 text-slate-400 dark:text-slate-500" />
              <span>{venue.venueDate}</span>
            </span>
          )}
          {venue.location && (
            <span className="inline-flex min-w-0 items-center gap-1">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400 dark:text-slate-500" />
              <span className="truncate">{venue.location}</span>
            </span>
          )}
        </div>
      </div>

      <div className="mt-3.5 space-y-2">
        <CountdownBadge
          resolved={resolved}
          now={now}
          timezoneMode={timezoneMode}
          compact
        />

        <div className="flex flex-col gap-1 rounded-xl border border-slate-100 bg-slate-50/70 px-3 py-2 text-xs dark:border-slate-800/80 dark:bg-slate-950/50">
          {resolved.targetDate && (
            <div className="flex flex-wrap items-center justify-between gap-1 text-slate-700 dark:text-slate-200">
              <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                <Clock className="h-3.5 w-3.5 shrink-0" />
                <span>截稿时刻</span>
              </span>
              <span className="font-mono text-[11px] font-semibold tabular-nums sm:text-xs">
                {formatDateInTz(resolved.targetDate, timezoneMode)}
              </span>
            </div>
          )}
          <div className="flex flex-wrap items-center justify-between gap-1 text-slate-500 dark:text-slate-400">
            <span>周期说明</span>
            <span className="text-right font-medium text-slate-700 dark:text-slate-300">
              {resolved.cycleLabel}
            </span>
          </div>
        </div>
      </div>

      <dl className="mt-3 grid grid-cols-1 gap-1.5 rounded-xl bg-slate-50/90 px-3 py-2.5 text-xs dark:bg-slate-800/50">
        <div className="flex items-start gap-2">
          <dt className="inline-flex shrink-0 items-center gap-1 text-slate-500 dark:text-slate-400">
            <ShieldCheck className="h-3.5 w-3.5 text-slate-400 dark:text-slate-500" />
            <span>审稿：</span>
          </dt>
          <dd className="min-w-0 break-words font-medium text-slate-700 dark:text-slate-200">
            {venue.submission.reviewModel}
          </dd>
        </div>
        <div className="flex items-start gap-2">
          <dt className="inline-flex shrink-0 items-center gap-1 text-slate-500 dark:text-slate-400">
            <FileText className="h-3.5 w-3.5 text-slate-400 dark:text-slate-500" />
            <span>模板：</span>
          </dt>
          <dd className="min-w-0 break-words font-medium text-slate-700 dark:text-slate-200">
            {venue.submission.template}
          </dd>
        </div>
        <div className="flex items-start gap-2">
          <dt className="inline-flex shrink-0 items-center gap-1 text-slate-500 dark:text-slate-400">
            <Timer className="h-3.5 w-3.5 text-slate-400 dark:text-slate-500" />
            <span>周期：</span>
          </dt>
          <dd className="min-w-0 break-words font-medium text-slate-700 dark:text-slate-200">
            {venue.submission.turnaround}
          </dd>
        </div>
      </dl>

      <div className="mt-auto flex flex-wrap items-center gap-2 pt-4">
        <button
          type="button"
          onClick={() => onOpenModal(venue)}
          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-slate-900 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
        >
          <BookOpen className="h-3.5 w-3.5" />
          <span>投稿指南</span>
        </button>

        {canExportIcs && resolved.targetDate && (
          <button
            type="button"
            onClick={() =>
              downloadDeadlineIcs(venue, resolved.targetDate as Date, resolved.cycleLabel)
            }
            title="导出 .ics 日历提醒（含提前 7 天与 1 天提醒）"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200/90 bg-white px-2.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800"
          >
            <CalendarPlus className="h-3.5 w-3.5" />
            <span>导出 .ics</span>
          </button>
        )}

        <a
          href={venue.submission.portalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-1 rounded-xl border border-slate-200/90 bg-slate-50 px-2.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800"
        >
          <span>投稿入口</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    </article>
  );
}
