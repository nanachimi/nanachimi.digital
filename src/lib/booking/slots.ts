/**
 * Pure slot computation — shared by the Cloudflare Worker (source of truth)
 * and unit tests. No I/O, no globals except the `now` you pass in.
 */
import type { BookingConfig } from "./config";

export interface TimeSlot {
  date: string; // "YYYY-MM-DD"
  startTime: string; // "HH:MM"
  endTime: string; // "HH:MM"
}

export const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
export const TIME_RE = /^([01]\d|2[0-3]):[0-5]\d$/;

export function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

export function fromMinutes(total: number): string {
  const h = Math.floor(total / 60);
  const m = total % 60;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

/** Wall-clock date and minutes-of-day of `instant` in `timeZone`. */
export function wallClock(instant: Date, timeZone: string): { date: string; minutes: number } {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(instant);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "00";
  return {
    date: `${get("year")}-${get("month")}-${get("day")}`,
    minutes: Number(get("hour")) * 60 + Number(get("minute")),
  };
}

/** Add `days` to a "YYYY-MM-DD" string (calendar arithmetic, no time zone). */
export function addDays(date: string, days: number): string {
  const d = new Date(`${date}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

function weekday(date: string): number {
  return new Date(`${date}T00:00:00Z`).getUTCDay();
}

export function isValidDate(date: string): boolean {
  if (!DATE_RE.test(date)) return false;
  const d = new Date(`${date}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === date;
}

/**
 * Available slots between `from` and `to` (inclusive), excluding slots in
 * `booked` (keys "YYYY-MM-DD HH:MM"), blocked dates, slots before
 * now + minLeadHours and days beyond maxDaysAhead.
 */
export function computeSlots(
  from: string,
  to: string,
  booked: ReadonlySet<string>,
  now: Date,
  cfg: BookingConfig,
): TimeSlot[] {
  if (!isValidDate(from) || !isValidDate(to) || from > to) return [];

  const today = wallClock(now, cfg.timeZone).date;
  const earliest = wallClock(new Date(now.getTime() + cfg.minLeadHours * 3_600_000), cfg.timeZone);
  const lastDay = addDays(today, cfg.maxDaysAhead);
  const blocked = new Set(cfg.blockedDates);
  const step = cfg.durationMinutes + cfg.bufferMinutes;

  const start = from < today ? today : from;
  const end = to > lastDay ? lastDay : to;
  const slots: TimeSlot[] = [];

  for (let date = start; date <= end; date = addDays(date, 1)) {
    if (blocked.has(date)) continue;
    const dow = weekday(date);
    const windows = cfg.weekly
      .filter((w) => w.day === dow)
      .sort((a, b) => toMinutes(a.start) - toMinutes(b.start));

    for (const w of windows) {
      const windowEnd = toMinutes(w.end);
      for (let t = toMinutes(w.start); t + cfg.durationMinutes <= windowEnd; t += step) {
        if (date < earliest.date || (date === earliest.date && t < earliest.minutes)) continue;
        const startTime = fromMinutes(t);
        if (booked.has(`${date} ${startTime}`)) continue;
        slots.push({ date, startTime, endTime: fromMinutes(t + cfg.durationMinutes) });
      }
    }
  }
  return slots;
}

/** True if `date`/`startTime` is currently a bookable slot. */
export function isBookable(
  date: string,
  startTime: string,
  booked: ReadonlySet<string>,
  now: Date,
  cfg: BookingConfig,
): TimeSlot | null {
  if (!isValidDate(date) || !TIME_RE.test(startTime)) return null;
  return computeSlots(date, date, booked, now, cfg).find((s) => s.startTime === startTime) ?? null;
}
