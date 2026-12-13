import { describe, it, expect } from "vitest";
import type { BookingConfig } from "@/lib/booking/config";
import { BOOKING_CONFIG } from "@/lib/booking/config";
import { computeSlots, isBookable, isValidDate, addDays, wallClock } from "@/lib/booking/slots";
import { buildIcs, zonedToUtc } from "@/lib/booking/ics";
import { buildMime } from "../worker/email";

const cfg: BookingConfig = {
  timeZone: "Europe/Berlin",
  durationMinutes: 30,
  bufferMinutes: 15,
  minLeadHours: 12,
  maxDaysAhead: 30,
  weekly: [
    { day: 1, start: "09:00", end: "12:00" }, // Monday
    { day: 3, start: "14:00", end: "15:00" }, // Wednesday
  ],
  blockedDates: ["2026-12-16"], // a Wednesday
  meetingTitle: "Test",
  meetingUrl: "",
};

// Sunday 2026-12-06, 20:00 Berlin (19:00 UTC, winter time)
const SUNDAY_EVENING = new Date("2026-12-06T19:00:00Z");

describe("computeSlots", () => {
  it("generates slots from weekly windows with duration + buffer", () => {
    const slots = computeSlots("2026-12-07", "2026-12-07", new Set(), SUNDAY_EVENING, cfg);
    expect(slots.map((s) => s.startTime)).toEqual(["09:00", "09:45", "10:30", "11:15"]);
    expect(slots[0]).toEqual({ date: "2026-12-07", startTime: "09:00", endTime: "09:30" });
  });

  it("never returns a slot that ends after the window", () => {
    const slots = computeSlots("2026-12-09", "2026-12-09", new Set(), SUNDAY_EVENING, cfg);
    // 14:00–14:30 fits, 14:45–15:15 would not
    expect(slots.map((s) => s.startTime)).toEqual(["14:00"]);
  });

  it("enforces the minimum lead time", () => {
    // Monday 2026-12-07 00:00 Berlin → earliest slot is 12:00, so Monday morning is gone
    const mondayMidnight = new Date("2026-12-06T23:00:00Z");
    const slots = computeSlots("2026-12-07", "2026-12-07", new Set(), mondayMidnight, cfg);
    expect(slots).toEqual([]);
  });

  it("excludes booked slots", () => {
    const booked = new Set(["2026-12-07 09:45"]);
    const slots = computeSlots("2026-12-07", "2026-12-07", booked, SUNDAY_EVENING, cfg);
    expect(slots.map((s) => s.startTime)).toEqual(["09:00", "10:30", "11:15"]);
  });

  it("skips blocked dates and days without windows", () => {
    const slots = computeSlots("2026-12-15", "2026-12-17", new Set(), SUNDAY_EVENING, cfg);
    expect(slots).toEqual([]); // Tue (no window), Wed (blocked), Thu (no window)
  });

  it("does not return past days or days beyond maxDaysAhead", () => {
    const slots = computeSlots("2026-11-01", "2027-03-01", new Set(), SUNDAY_EVENING, cfg);
    const dates = slots.map((s) => s.date);
    expect(dates[0] >= "2026-12-07").toBe(true);
    expect(dates[dates.length - 1] <= addDays("2026-12-06", 30)).toBe(true);
  });

  it("rejects invalid ranges", () => {
    expect(computeSlots("2026-12-10", "2026-12-07", new Set(), SUNDAY_EVENING, cfg)).toEqual([]);
    expect(computeSlots("2026-13-01", "2026-13-02", new Set(), SUNDAY_EVENING, cfg)).toEqual([]);
  });
});

describe("isBookable", () => {
  it("accepts an open slot and rejects booked, off-grid or malformed ones", () => {
    expect(isBookable("2026-12-07", "09:00", new Set(), SUNDAY_EVENING, cfg)).toEqual({
      date: "2026-12-07",
      startTime: "09:00",
      endTime: "09:30",
    });
    expect(isBookable("2026-12-07", "09:00", new Set(["2026-12-07 09:00"]), SUNDAY_EVENING, cfg)).toBeNull();
    expect(isBookable("2026-12-07", "09:15", new Set(), SUNDAY_EVENING, cfg)).toBeNull();
    expect(isBookable("2026-12-07", "9:00", new Set(), SUNDAY_EVENING, cfg)).toBeNull();
    expect(isBookable("not-a-date", "09:00", new Set(), SUNDAY_EVENING, cfg)).toBeNull();
  });
});

describe("date helpers", () => {
  it("validates real calendar dates only", () => {
    expect(isValidDate("2026-02-28")).toBe(true);
    expect(isValidDate("2026-02-30")).toBe(false);
    expect(isValidDate("2026-2-3")).toBe(false);
  });

  it("reads Berlin wall-clock time in winter and summer", () => {
    expect(wallClock(new Date("2026-12-06T19:00:00Z"), "Europe/Berlin")).toEqual({ date: "2026-12-06", minutes: 20 * 60 });
    expect(wallClock(new Date("2026-07-01T22:30:00Z"), "Europe/Berlin")).toEqual({ date: "2026-07-02", minutes: 30 });
  });

  it("converts Berlin wall-clock to UTC across DST", () => {
    expect(zonedToUtc("2026-12-07", "09:00", "Europe/Berlin").toISOString()).toBe("2026-12-07T08:00:00.000Z");
    expect(zonedToUtc("2026-07-06", "09:00", "Europe/Berlin").toISOString()).toBe("2026-07-06T07:00:00.000Z");
    // Day after the spring-forward switch (2027-03-28)
    expect(zonedToUtc("2027-03-29", "09:00", "Europe/Berlin").toISOString()).toBe("2027-03-29T07:00:00.000Z");
  });
});

describe("buildIcs", () => {
  it("produces a valid VEVENT with escaped text and CRLF line endings", () => {
    const ics = buildIcs(
      {
        uid: "abc@nanachimi.digital",
        start: new Date("2026-12-07T08:00:00Z"),
        end: new Date("2026-12-07T08:30:00Z"),
        title: "KI-Check; Müller, GmbH",
        description: "Zeile 1\nZeile 2",
      },
      new Date("2026-12-01T00:00:00Z"),
    );
    expect(ics).toContain("BEGIN:VEVENT\r\n");
    expect(ics).toContain("DTSTART:20261207T080000Z");
    expect(ics).toContain("DTEND:20261207T083000Z");
    expect(ics).toContain("SUMMARY:KI-Check\\; Müller\\, GmbH");
    expect(ics).toContain("DESCRIPTION:Zeile 1\\nZeile 2");
    expect(ics.split("\r\n").every((l) => l.length <= 75)).toBe(true);
  });
});

describe("buildMime", () => {
  it("encodes non-ASCII subjects and attaches the calendar file", () => {
    const raw = buildMime({
      from: { name: "NanaChimi Termine", email: "termine@nanachimi.digital" },
      to: "owner@example.com",
      replyTo: "kunde@example.com",
      subject: "Neuer Termin: Jürgen",
      text: "Hallo",
      ics: { filename: "termin.ics", content: "BEGIN:VCALENDAR" },
      messageIdDomain: "nanachimi.digital",
    });
    expect(raw).toMatch(/^From: NanaChimi Termine <termine@nanachimi\.digital>\r\n/);
    expect(raw).toContain("Subject: =?UTF-8?B?");
    expect(raw).toContain("Reply-To: <kunde@example.com>");
    expect(raw).toContain('Content-Disposition: attachment; filename="termin.ics"');
    expect(raw).toContain("Content-Type: text/calendar");
  });
});

describe("BOOKING_CONFIG", () => {
  it("is internally consistent", () => {
    for (const w of BOOKING_CONFIG.weekly) {
      expect(w.day).toBeGreaterThanOrEqual(0);
      expect(w.day).toBeLessThanOrEqual(6);
      expect(w.start < w.end).toBe(true);
    }
    for (const d of BOOKING_CONFIG.blockedDates) expect(isValidDate(d)).toBe(true);
  });
});
