import { BellRing, CheckCircle2, Clock, HelpCircle, RefreshCw } from 'lucide-react';
import type { TimezoneMode } from '../types/venue';
import {
  formatDateInTz,
  getCountdownParts,
  type ResolvedDeadline,
} from '../utils/deadline';

interface CountdownBadgeProps {
  resolved: ResolvedDeadline;
  now: Date;
  timezoneMode: TimezoneMode;
  compact?: boolean;
}

function pad2(value: number): string {
  return String(value).padStart(2, '0');
}

export default function CountdownBadge({
  resolved,
  now,
  timezoneMode,
  compact = false,
}: CountdownBadgeProps) {
  if (resolved.status === 'upcoming' && resolved.targetDate) {
    const parts = getCountdownParts(resolved.targetDate, now);

    const themeMap = {
      urgent: {
        wrapper:
          'border-rose-200/90 bg-rose-50/75 text-rose-900 dark:border-rose-900/70 dark:bg-rose-950/35 dark:text-rose-100',
        label: 'text-rose-700 dark:text-rose-300',
        tile: 'bg-white/95 text-rose-700 ring-1 ring-rose-200/80 dark:bg-slate-900/90 dark:text-rose-300 dark:ring-rose-800/70',
        unit: 'text-rose-600/80 dark:text-rose-400/80',
        tagText: '紧急截稿',
      },
      soon: {
        wrapper:
          'border-amber-200/90 bg-amber-50/75 text-amber-950 dark:border-amber-900/70 dark:bg-amber-950/30 dark:text-amber-100',
        label: 'text-amber-700 dark:text-amber-300',
        tile: 'bg-white/95 text-amber-700 ring-1 ring-amber-200/80 dark:bg-slate-900/90 dark:text-amber-300 dark:ring-amber-800/70',
        unit: 'text-amber-600/80 dark:text-amber-400/80',
        tagText: '即将截稿',
      },
      normal: {
        wrapper:
          'border-sky-200/90 bg-sky-50/70 text-sky-950 dark:border-sky-900/70 dark:bg-sky-950/30 dark:text-sky-100',
        label: 'text-sky-700 dark:text-sky-300',
        tile: 'bg-white/95 text-sky-700 ring-1 ring-sky-200/80 dark:bg-slate-900/90 dark:text-sky-300 dark:ring-sky-800/70',
        unit: 'text-sky-600/80 dark:text-sky-400/80',
        tagText: '截稿倒计时',
      },
    } as const;

    const palette = themeMap[parts.urgency];
    const abstractParts =
      resolved.isBeforeAbstract && resolved.abstractDate
        ? getCountdownParts(resolved.abstractDate, now)
        : null;

    const cells = [
      { value: String(parts.days).padStart(2, '0'), label: '天' },
      { value: pad2(parts.hours), label: '时' },
      { value: pad2(parts.minutes), label: '分' },
      { value: pad2(parts.seconds), label: '秒' },
    ];

    return (
      <div className="space-y-2">
        <div
          className={`rounded-xl border ${palette.wrapper} ${compact ? 'p-2.5 sm:p-3' : 'p-3.5 sm:p-4'}`}
        >
          <div className="mb-2 flex items-center justify-between gap-2">
            <div className={`inline-flex items-center gap-1.5 text-xs font-semibold ${palette.label}`}>
              {parts.urgency === 'urgent' ? (
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-rose-500 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-rose-600 dark:bg-rose-400" />
                </span>
              ) : (
                <Clock className="h-3.5 w-3.5" />
              )}
              <span>{palette.tagText}</span>
            </div>
            <span className={`font-mono text-[11px] font-medium tabular-nums ${palette.unit}`}>
              {parts.days}d {pad2(parts.hours)}:{pad2(parts.minutes)}:{pad2(parts.seconds)}
            </span>
          </div>

          <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
            {cells.map((cell) => (
              <div
                key={cell.label}
                className={`flex flex-col items-center justify-center rounded-lg ${palette.tile} ${
                  compact ? 'px-1.5 py-1.5' : 'px-2 py-2.5'
                }`}
              >
                <span
                  className={`font-mono font-bold leading-none tracking-tight tabular-nums ${
                    compact ? 'text-lg sm:text-xl' : 'text-2xl sm:text-3xl'
                  }`}
                >
                  {cell.value}
                </span>
                <span className={`mt-1 text-[10px] font-medium ${palette.unit}`}>{cell.label}</span>
              </div>
            ))}
          </div>
        </div>

        {resolved.isBeforeAbstract && resolved.abstractDate && abstractParts && (
          <div className="flex items-start gap-2 rounded-xl border border-amber-300/90 bg-amber-50/90 px-3 py-2 text-xs text-amber-900 dark:border-amber-700/70 dark:bg-amber-950/50 dark:text-amber-200">
            <BellRing className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
            <div className="min-w-0 leading-relaxed">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                <span className="font-semibold">摘要截稿前置提醒</span>
                <span className="rounded bg-amber-200/80 px-1.5 py-0.5 font-mono text-[11px] font-semibold text-amber-900 tabular-nums dark:bg-amber-900/80 dark:text-amber-200">
                  {abstractParts.days > 0
                    ? `剩余 ${abstractParts.days} 天 ${abstractParts.hours} 小时`
                    : `剩余 ${abstractParts.hours} 小时 ${abstractParts.minutes} 分`}
                </span>
              </div>
              <div className="mt-0.5 font-mono text-[11px] text-amber-800/90 tabular-nums dark:text-amber-300/90">
                摘要截止：{formatDateInTz(resolved.abstractDate, timezoneMode)}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (resolved.status === 'rolling') {
    return (
      <div
        className={`flex items-center gap-3 rounded-xl border border-emerald-200/90 bg-emerald-50/75 text-emerald-900 dark:border-emerald-900/70 dark:bg-emerald-950/35 dark:text-emerald-100 ${
          compact ? 'px-3 py-3' : 'px-4 py-3.5'
        }`}
      >
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-100 text-emerald-700 dark:bg-emerald-900/60 dark:text-emerald-300">
          <RefreshCw className="h-4 w-4" />
        </div>
        <div className="min-w-0">
          <div className="text-sm font-semibold text-emerald-800 dark:text-emerald-200">
            常年滚动投稿
          </div>
          <p className="mt-0.5 text-xs text-emerald-700/85 dark:text-emerald-300/80">
            不设固定截稿日，全年随时可在线提交稿件
          </p>
        </div>
      </div>
    );
  }

  if (resolved.status === 'tbd') {
    return (
      <div
        className={`flex items-center gap-3 rounded-xl border border-slate-200/90 bg-slate-50/90 text-slate-800 dark:border-slate-800 dark:bg-slate-800/60 dark:text-slate-100 ${
          compact ? 'px-3 py-3' : 'px-4 py-3.5'
        }`}
      >
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-200/80 text-slate-600 dark:bg-slate-700 dark:text-slate-300">
          <HelpCircle className="h-4 w-4" />
        </div>
        <div className="min-w-0">
          <div className="text-sm font-semibold text-slate-800 dark:text-slate-100">待官方公布</div>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
            参考周期：{resolved.cycleLabel}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`flex items-center gap-3 rounded-xl border border-slate-200/90 bg-slate-100/80 text-slate-700 dark:border-slate-800 dark:bg-slate-800/50 dark:text-slate-300 ${
        compact ? 'px-3 py-3' : 'px-4 py-3.5'
      }`}
    >
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-200 text-slate-500 dark:bg-slate-700/80 dark:text-slate-400">
        <CheckCircle2 className="h-4 w-4" />
      </div>
      <div className="min-w-0">
        <div className="text-sm font-semibold text-slate-700 dark:text-slate-200">本轮已截稿</div>
        <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
          本轮征稿已截止，请关注下届官方 CFP 通知
        </p>
      </div>
    </div>
  );
}
