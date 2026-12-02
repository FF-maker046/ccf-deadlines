import type { PeriodicRule, TimezoneMode, Venue } from '../types/venue';

export type ResolvedDeadlineStatus = 'upcoming' | 'rolling' | 'tbd' | 'closed';

export interface ResolvedDeadline {
  status: ResolvedDeadlineStatus;
  targetDate: Date | null;
  abstractDate: Date | null;
  isBeforeAbstract: boolean;
  cycleLabel: string;
}

export interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalMs: number;
  urgency: 'urgent' | 'soon' | 'normal';
}

function pad2(value: number): string {
  return String(value).padStart(2, '0');
}

function buildIsoDate(
  year: number,
  month: number,
  day: number,
  time: string,
  tzOffset: string,
): Date {
  const [hourStr = '23', minuteStr = '59'] = time.split(':');
  const iso = `${year}-${pad2(month)}-${pad2(day)}T${pad2(Number(hourStr))}:${pad2(Number(minuteStr))}:59${tzOffset}`;
  return new Date(iso);
}

function resolveNextPeriodicDate(rule: PeriodicRule, now: Date): { date: Date; cycleLabel: string } {
  const nowMs = now.getTime();
  const baseYear = now.getUTCFullYear();
  const baseMonth = now.getUTCMonth() + 1;

  if (rule.kind === 'monthly') {
    for (let offset = -1; offset <= 14; offset += 1) {
      const totalMonths = baseYear * 12 + (baseMonth - 1) + offset;
      const year = Math.floor(totalMonths / 12);
      const month = (totalMonths % 12) + 1;
      const candidate = buildIsoDate(year, month, rule.day, rule.time, rule.tzOffset);
      if (candidate.getTime() > nowMs) {
        return {
          date: candidate,
          cycleLabel: `${year}年${month}月周期`,
        };
      }
    }
  }

  if (rule.kind === 'quarterly') {
    const sortedMonths = [...rule.months].sort((a, b) => a - b);
    for (let yearOffset = -1; yearOffset <= 2; yearOffset += 1) {
      const year = baseYear + yearOffset;
      for (const month of sortedMonths) {
        const candidate = buildIsoDate(year, month, rule.day, rule.time, rule.tzOffset);
        if (candidate.getTime() > nowMs) {
          return {
            date: candidate,
            cycleLabel: `${year}年${month}月周期`,
          };
        }
      }
    }
  }

  return {
    date: new Date(nowMs + 30 * 24 * 3600 * 1000),
    cycleLabel: rule.label,
  };
}

export function resolveVenueDeadline(venue: Venue, now: Date): ResolvedDeadline {
  if (venue.deadlineMode === 'periodic' && venue.periodicRule) {
    const next = resolveNextPeriodicDate(venue.periodicRule, now);
    return {
      status: 'upcoming',
      targetDate: next.date,
      abstractDate: null,
      isBeforeAbstract: false,
      cycleLabel: `${venue.periodicRule.label} · ${next.cycleLabel}`,
    };
  }

  if (venue.deadlineMode === 'confirmed' && venue.paperDeadline) {
    const paperDate = new Date(venue.paperDeadline);
    const abstractDate = venue.abstractDeadline ? new Date(venue.abstractDeadline) : null;
    const nowMs = now.getTime();

    if (!Number.isNaN(paperDate.getTime()) && paperDate.getTime() > nowMs) {
      const isBeforeAbstract = Boolean(
        abstractDate && !Number.isNaN(abstractDate.getTime()) && abstractDate.getTime() > nowMs,
      );
      return {
        status: 'upcoming',
        targetDate: paperDate,
        abstractDate: abstractDate && !Number.isNaN(abstractDate.getTime()) ? abstractDate : null,
        isBeforeAbstract,
        cycleLabel: venue.cycleNote ?? venue.edition ?? '官方已公布',
      };
    }

    return {
      status: 'closed',
      targetDate: !Number.isNaN(paperDate.getTime()) ? paperDate : null,
      abstractDate: abstractDate && !Number.isNaN(abstractDate.getTime()) ? abstractDate : null,
      isBeforeAbstract: false,
      cycleLabel: '本轮已截稿',
    };
  }

  if (venue.deadlineMode === 'rolling') {
    return {
      status: 'rolling',
      targetDate: null,
      abstractDate: null,
      isBeforeAbstract: false,
      cycleLabel: '常年滚动投稿',
    };
  }

  return {
    status: 'tbd',
    targetDate: null,
    abstractDate: null,
    isBeforeAbstract: false,
    cycleLabel: venue.typicalMonth ?? '待官方公布',
  };
}

export function getCountdownParts(targetDate: Date, now: Date): CountdownParts {
  const diff = Math.max(0, targetDate.getTime() - now.getTime());
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  let urgency: CountdownParts['urgency'] = 'normal';
  if (days < 7) {
    urgency = 'urgent';
  } else if (days < 30) {
    urgency = 'soon';
  }

  return {
    days,
    hours,
    minutes,
    seconds,
    totalMs: diff,
    urgency,
  };
}

export function formatDateInTz(date: Date, mode: TimezoneMode): string {
  if (mode === 'aoe') {
    const aoeDate = new Date(date.getTime() - 12 * 3600 * 1000);
    const y = aoeDate.getUTCFullYear();
    const m = pad2(aoeDate.getUTCMonth() + 1);
    const d = pad2(aoeDate.getUTCDate());
    const hh = pad2(aoeDate.getUTCHours());
    const mm = pad2(aoeDate.getUTCMinutes());
    return `${y}-${m}-${d} ${hh}:${mm} AoE`;
  }

  const formatter = new Intl.DateTimeFormat('zh-CN', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
  return `${formatter.format(date).replace(/\//g, '-')} (本地)`;
}
