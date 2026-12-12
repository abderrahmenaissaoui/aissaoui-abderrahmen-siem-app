import { TimeAgoPipe } from './time-ago-pipe';

describe('TimeAgoPipe', () => {
  const pipe = new TimeAgoPipe();
  const now = Date.parse('2026-12-12T12:00:00Z');

  it('formats recent times in friendly words', () => {
    expect(pipe.transform('2026-12-12T11:59:40Z', now)).toBe('just now');
    expect(pipe.transform('2026-12-12T11:55:00Z', now)).toBe('5 min ago');
    expect(pipe.transform('2026-12-12T09:00:00Z', now)).toBe('3 h ago');
    expect(pipe.transform('2026-12-11T11:00:00Z', now)).toBe('yesterday');
    expect(pipe.transform('2026-12-09T12:00:00Z', now)).toBe('3 days ago');
  });

  it('falls back to the date for old entries and handles bad input', () => {
    expect(pipe.transform('2026-10-24T10:00:00Z', now)).toBe('2026-10-24');
    expect(pipe.transform(null, now)).toBe('');
    expect(pipe.transform('not a date', now)).toBe('not a date');
  });
});
