/**
 * Minimal iCalendar (RFC 5545) builder — used for the owner notification
 * (Worker) and the "Zum Kalender hinzufügen" download (browser).
 */
import { toMinutes } from "./slots";

/** Convert a wall-clock date/time in `timeZone` to the UTC instant. */
export function zonedToUtc(date: string, time: string, timeZone: string): Date {
  const [y, mo, d] = date.split("-").map(Number);
  const mins = toMinutes(time);
  const naive = Date.UTC(y, mo - 1, d, Math.floor(mins / 60), mins % 60);
  // Offset of the zone at a given instant, in minutes.
  const offsetAt = (instant: number) => {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    }).formatToParts(new Date(instant));
    const get = (t: string) => Number(parts.find((p) => p.type === t)?.value);
    const asUtc = Date.UTC(get("year"), get("month") - 1, get("day"), get("hour"), get("minute"));
    return (asUtc - instant) / 60_000;
  };
  let guess = naive - offsetAt(naive) * 60_000;
  guess = naive - offsetAt(guess) * 60_000; // second pass handles DST edges
  return new Date(guess);
}

function formatUtc(d: Date): string {
  return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

function escapeText(s: string): string {
  return s.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
}

function fold(line: string): string {
  const out: string[] = [];
  let rest = line;
  while (rest.length > 74) {
    out.push(rest.slice(0, 74));
    rest = " " + rest.slice(74);
  }
  out.push(rest);
  return out.join("\r\n");
}

export interface IcsEvent {
  uid: string;
  start: Date;
  end: Date;
  title: string;
  description?: string;
  location?: string;
  url?: string;
  organizerEmail?: string;
}

export function buildIcs(ev: IcsEvent, now: Date = new Date()): string {
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//NanaChimi Digital//Termine//DE",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${ev.uid}`,
    `DTSTAMP:${formatUtc(now)}`,
    `DTSTART:${formatUtc(ev.start)}`,
    `DTEND:${formatUtc(ev.end)}`,
    `SUMMARY:${escapeText(ev.title)}`,
    ev.description ? `DESCRIPTION:${escapeText(ev.description)}` : "",
    ev.location ? `LOCATION:${escapeText(ev.location)}` : "",
    ev.url ? `URL:${ev.url}` : "",
    ev.organizerEmail ? `ORGANIZER:mailto:${ev.organizerEmail}` : "",
    "END:VEVENT",
    "END:VCALENDAR",
  ].filter(Boolean);
  return lines.map(fold).join("\r\n") + "\r\n";
}
