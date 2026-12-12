/**
 * Meeting availability — edit here and redeploy.
 * All times are wall-clock times in Europe/Berlin.
 */

export interface WeeklyWindow {
  /** 0 = Sunday, 1 = Monday … 6 = Saturday */
  day: number;
  /** "HH:MM" */
  start: string;
  /** "HH:MM" — last meeting must end by this time */
  end: string;
}

export interface BookingConfig {
  timeZone: string;
  durationMinutes: number;
  /** Gap after each meeting before the next slot starts */
  bufferMinutes: number;
  /** Earliest bookable slot is now + this many hours */
  minLeadHours: number;
  /** Latest bookable day, counted from today */
  maxDaysAhead: number;
  weekly: WeeklyWindow[];
  /** Days off ("YYYY-MM-DD"): holidays, vacation, fully booked days */
  blockedDates: string[];
  meetingTitle: string;
  /**
   * Fixed video-call link (e.g. personal Google Meet / Zoom room). Shown to the
   * customer after booking and put into both calendar files. Leave empty to
   * send the link personally.
   */
  meetingUrl: string;
}

// TODO(owner): adjust hours, buffer and days off.
export const BOOKING_CONFIG: BookingConfig = {
  timeZone: "Europe/Berlin",
  durationMinutes: 30,
  bufferMinutes: 15,
  minLeadHours: 12,
  maxDaysAhead: 30,
  weekly: [1, 2, 3, 4, 5].flatMap((day) => [
    { day, start: "09:00", end: "12:00" },
    { day, start: "14:00", end: "17:00" },
  ]),
  blockedDates: [
    "2026-12-24",
    "2026-12-25",
    "2026-12-26",
    "2026-12-31",
    "2027-01-01",
    "2027-01-06",
  ],
  meetingTitle: "Kostenloses Erstgespräch — NanaChimi Digital",
  // TODO(owner): set your meeting link.
  meetingUrl: "",
};
