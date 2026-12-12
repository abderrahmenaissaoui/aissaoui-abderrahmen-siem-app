import { Pipe, PipeTransform } from '@angular/core';

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

/** Turns an ISO date into friendly text: "just now", "5 min ago", "3 days ago". Older than 30 days: "2026-10-24". */
@Pipe({
  name: 'timeAgo',
})
export class TimeAgoPipe implements PipeTransform {
  transform(value: string | null | undefined, now: number = Date.now()): string {
    if (!value) {
      return '';
    }
    const time = Date.parse(value);
    if (Number.isNaN(time)) {
      return value;
    }

    const diff = now - time;
    if (diff < 0) {
      return 'in the future';
    }
    if (diff < MINUTE) {
      return 'just now';
    }
    if (diff < HOUR) {
      return `${Math.floor(diff / MINUTE)} min ago`;
    }
    if (diff < DAY) {
      const hours = Math.floor(diff / HOUR);
      return `${hours} h ago`;
    }
    if (diff < 30 * DAY) {
      const days = Math.floor(diff / DAY);
      return days === 1 ? 'yesterday' : `${days} days ago`;
    }
    return new Date(time).toISOString().slice(0, 10);
  }
}
