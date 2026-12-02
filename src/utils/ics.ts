import type { Venue } from '../types/venue';

function formatIcsUtc(date: Date): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  return (
    `${date.getUTCFullYear()}` +
    `${pad(date.getUTCMonth() + 1)}` +
    `${pad(date.getUTCDate())}T` +
    `${pad(date.getUTCHours())}` +
    `${pad(date.getUTCMinutes())}` +
    `${pad(date.getUTCSeconds())}Z`
  );
}

function escapeIcsText(text: string): string {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/\n/g, '\\n')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,');
}

export function downloadDeadlineIcs(venue: Venue, targetDate: Date, cycleLabel: string): void {
  const nowUtc = formatIcsUtc(new Date());
  const startUtc = formatIcsUtc(targetDate);
  const endUtc = formatIcsUtc(new Date(targetDate.getTime() + 30 * 60 * 1000));
  const title = `[CCF-A] ${venue.shortName}${venue.edition ? ` ${venue.edition}` : ''} 截稿`;
  const description = [
    `${venue.fullName} (${venue.type === 'journal' ? 'CCF-A 期刊' : 'CCF-A 会议'})`,
    `轮次说明: ${cycleLabel}`,
    `投稿系统: ${venue.submission.portalName} (${venue.submission.portalUrl})`,
    `作者指南: ${venue.submission.guidelinesUrl}`,
    `注意事项: ${venue.submission.notes}`,
  ].join('\n');

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//CCF-A Deadlines//CN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${venue.id}-${targetDate.getTime()}@ccf-deadlines`,
    `DTSTAMP:${nowUtc}`,
    `DTSTART:${startUtc}`,
    `DTEND:${endUtc}`,
    `SUMMARY:${escapeIcsText(title)}`,
    `DESCRIPTION:${escapeIcsText(description)}`,
    `URL:${venue.submission.portalUrl}`,
    'BEGIN:VALARM',
    'TRIGGER:-P7D',
    'ACTION:DISPLAY',
    `DESCRIPTION:${escapeIcsText(`${venue.shortName} 距离截稿还有 7 天`)}`,
    'END:VALARM',
    'BEGIN:VALARM',
    'TRIGGER:-P1D',
    'ACTION:DISPLAY',
    `DESCRIPTION:${escapeIcsText(`${venue.shortName} 明天截稿，请及时提交`)}`,
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `${venue.id}-deadline.ics`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}
