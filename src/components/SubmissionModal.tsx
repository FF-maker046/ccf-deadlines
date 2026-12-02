import { useEffect } from 'react';
import {
  AlertCircle,
  BookOpen,
  Building2,
  Calendar,
  CalendarPlus,
  Clock,
  ExternalLink,
  FileText,
  Globe,
  Layers,
  ListChecks,
  MapPin,
  Ruler,
  ShieldCheck,
  Star,
  Timer,
  X,
} from 'lucide-react';
import { CATEGORY_MAP } from '../data/categories';
import type { TimezoneMode, Venue } from '../types/venue';
import { formatDateInTz, type ResolvedDeadline } from '../utils/deadline';
import { downloadDeadlineIcs } from '../utils/ics';
import CountdownBadge from './CountdownBadge';

interface SubmissionModalProps {
  venue: Venue | null;
  resolved: ResolvedDeadline | null;
  now: Date;
  timezoneMode: TimezoneMode;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onClose: () => void;
}

export default function SubmissionModal({
  venue,
  resolved,
  now,
  timezoneMode,
  isFavorite,
  onToggleFavorite,
  onClose,
}: SubmissionModalProps) {
  useEffect(() => {
    if (!venue) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [venue, onClose]);

  if (!venue || !resolved) {
    return null;
  }

  const categoryMeta = CATEGORY_MAP[venue.category];
  const isJournal = venue.type === 'journal';
  const specs = [
    { icon: Layers, label: '投稿系统', value: venue.submission.portalName },
    { icon: ShieldCheck, label: '审稿机制', value: venue.submission.reviewModel },
    { icon: FileText, label: '官方模板', value: venue.submission.template },
    { icon: Ruler, label: '页数限制', value: venue.submission.pageLimit },
    { icon: Timer, label: '审稿周期', value: venue.submission.turnaround },
    { icon: Building2, label: '出版 / 主办方', value: venue.publisher },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/60 p-0 backdrop-blur-xs sm:items-center sm:p-4"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="submission-modal-title"
        className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-2xl border border-slate-200/90 bg-white shadow-2xl sm:max-h-[90vh] sm:rounded-2xl dark:border-slate-800 dark:bg-slate-900"
      >
        <div className="flex items-start justify-between gap-3 border-b border-slate-200/80 px-4 py-4 sm:px-6 dark:border-slate-800">
          <div className="min-w-0 space-y-1.5">
            <div className="flex flex-wrap items-center gap-1.5">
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
                {categoryMeta.name}
              </span>
              {venue.edition && (
                <span className="inline-flex items-center rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600 tabular-nums dark:bg-slate-800 dark:text-slate-300">
                  {venue.edition}
                </span>
              )}
            </div>

            <h2
              id="submission-modal-title"
              className="text-lg font-bold tracking-tight break-words text-slate-900 sm:text-xl dark:text-slate-50"
            >
              {venue.shortName} · {venue.fullName}
            </h2>

            {venue.zhName && (
              <p className="text-xs text-slate-500 sm:text-sm dark:text-slate-400">{venue.zhName}</p>
            )}
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={() => onToggleFavorite(venue.id)}
              aria-pressed={isFavorite}
              aria-label={isFavorite ? `取消收藏 ${venue.shortName}` : `收藏 ${venue.shortName}`}
              title={isFavorite ? '取消收藏' : '加入收藏'}
              className={`inline-flex h-9 w-9 items-center justify-center rounded-xl border transition-colors ${
                isFavorite
                  ? 'border-amber-300 bg-amber-50 text-amber-500 dark:border-amber-700/80 dark:bg-amber-950/50 dark:text-amber-400'
                  : 'border-slate-200 bg-white text-slate-400 hover:border-slate-300 hover:bg-slate-50 hover:text-amber-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-amber-400'
              }`}
            >
              <Star className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="关闭投稿指南弹窗"
              title="关闭 (Esc)"
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition-colors hover:border-slate-300 hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto px-4 py-4 sm:px-6 sm:py-5">
          <section aria-label="截稿时间线" className="space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
              <Clock className="h-4 w-4 text-sky-600 dark:text-sky-400" />
              <h3>截稿时间线</h3>
            </div>

            <CountdownBadge resolved={resolved} now={now} timezoneMode={timezoneMode} />

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {resolved.targetDate && (
                <div className="rounded-xl border border-slate-200/80 bg-slate-50/80 p-3 dark:border-slate-800 dark:bg-slate-950/60">
                  <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    全文截稿时间（双时区对照）
                  </div>
                  <div className="mt-1.5 space-y-1 font-mono text-xs font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                    <div>{formatDateInTz(resolved.targetDate, 'local')}</div>
                    <div className="text-slate-600 dark:text-slate-300">
                      {formatDateInTz(resolved.targetDate, 'aoe')}
                    </div>
                  </div>
                </div>
              )}

              {resolved.abstractDate && (
                <div className="rounded-xl border border-amber-200/80 bg-amber-50/50 p-3 dark:border-amber-900/60 dark:bg-amber-950/25">
                  <div className="text-xs font-medium text-amber-800 dark:text-amber-300">
                    摘要截稿时间（双时区对照）
                  </div>
                  <div className="mt-1.5 space-y-1 font-mono text-xs font-semibold text-amber-950 tabular-nums dark:text-amber-100">
                    <div>{formatDateInTz(resolved.abstractDate, 'local')}</div>
                    <div className="text-amber-800/90 dark:text-amber-300/90">
                      {formatDateInTz(resolved.abstractDate, 'aoe')}
                    </div>
                  </div>
                </div>
              )}

              <div className="rounded-xl border border-slate-200/80 bg-slate-50/80 p-3 dark:border-slate-800 dark:bg-slate-950/60">
                <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  当前轮次 / 周期说明
                </div>
                <div className="mt-1 text-xs font-semibold text-slate-800 dark:text-slate-200">
                  {resolved.cycleLabel}
                </div>
                {venue.deadlineTzLabel && (
                  <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                    官方标注时区：{venue.deadlineTzLabel}
                  </div>
                )}
              </div>

              {(venue.venueDate || venue.location) && (
                <div className="rounded-xl border border-slate-200/80 bg-slate-50/80 p-3 dark:border-slate-800 dark:bg-slate-950/60">
                  <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    会议举办时间与地点
                  </div>
                  <div className="mt-1.5 space-y-1 text-xs font-medium text-slate-800 dark:text-slate-200">
                    {venue.venueDate && (
                      <div className="inline-flex items-center gap-1.5 tabular-nums">
                        <Calendar className="h-3.5 w-3.5 text-slate-400" />
                        <span>{venue.venueDate}</span>
                      </div>
                    )}
                    {venue.location && (
                      <div className="flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                        <span>{venue.location}</span>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </section>

          <section aria-label="投稿核心规格" className="space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
              <FileText className="h-4 w-4 text-sky-600 dark:text-sky-400" />
              <h3>投稿核心规格</h3>
            </div>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {specs.map((spec) => {
                const Icon = spec.icon;
                return (
                  <div
                    key={spec.label}
                    className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-slate-800/40"
                  >
                    <div className="inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                      <Icon className="h-3.5 w-3.5 text-slate-400 dark:text-slate-500" />
                      <span>{spec.label}</span>
                    </div>
                    <div className="mt-1 text-xs leading-relaxed font-semibold break-words text-slate-900 dark:text-slate-100">
                      {spec.value}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          <section aria-label="分步投稿指南" className="space-y-3">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
              <ListChecks className="h-4 w-4 text-sky-600 dark:text-sky-400" />
              <h3>分步投稿指南</h3>
            </div>
            <ol className="space-y-2.5">
              {venue.submission.steps.map((step, index) => (
                <li
                  key={`${venue.id}-step-${index}`}
                  className="flex items-start gap-3 rounded-xl border border-slate-200/70 bg-white p-3 dark:border-slate-800 dark:bg-slate-950/50"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-slate-900 font-mono text-xs font-bold text-white tabular-nums dark:bg-sky-500/20 dark:text-sky-300">
                    {index + 1}
                  </span>
                  <p className="pt-0.5 text-xs leading-relaxed text-slate-700 sm:text-sm dark:text-slate-200">
                    {step}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          <section
            aria-label="避坑与注意事项"
            className="rounded-xl border border-amber-200/90 bg-amber-50/80 p-3.5 sm:p-4 dark:border-amber-800/70 dark:bg-amber-950/35"
          >
            <div className="flex items-start gap-2.5">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
              <div className="min-w-0 space-y-1">
                <h3 className="text-xs font-semibold text-amber-900 sm:text-sm dark:text-amber-200">
                  避坑与注意事项
                </h3>
                <p className="text-xs leading-relaxed text-amber-900/90 sm:text-[13px] dark:text-amber-200/90">
                  {venue.submission.notes}
                </p>
              </div>
            </div>
          </section>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/80 bg-slate-50/80 px-4 py-3.5 sm:px-6 dark:border-slate-800 dark:bg-slate-950/80">
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={venue.submission.portalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-sky-500 dark:text-slate-950 dark:hover:bg-sky-400"
            >
              <span>直达投稿系统</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href={venue.submission.guidelinesUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>官方作者指南</span>
            </a>
            <a
              href={venue.homepage}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <Globe className="h-3.5 w-3.5" />
              <span>官方主页</span>
            </a>
          </div>

          {resolved.targetDate && (
            <button
              type="button"
              onClick={() =>
                downloadDeadlineIcs(venue, resolved.targetDate as Date, resolved.cycleLabel)
              }
              className="inline-flex items-center gap-1.5 rounded-xl border border-sky-200 bg-sky-50 px-3 py-2 text-xs font-semibold text-sky-800 transition-colors hover:border-sky-300 hover:bg-sky-100 dark:border-sky-800/80 dark:bg-sky-950/60 dark:text-sky-300 dark:hover:bg-sky-900/60"
            >
              <CalendarPlus className="h-3.5 w-3.5" />
              <span>导出 .ics 提醒</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
