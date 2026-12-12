/**
 * Time-difference maths — two cities, durations and shift pay.
 *
 * Places are stored as IANA time-zone names (Europe/London,
 * America/New_York), never as fixed offsets, and every offset is
 * read from the browser's IANA database via Intl for the exact
 * moment in question. That is what makes daylight saving come
 * out right: London is 5 hours ahead of New York most of the
 * year but only 4 hours in the March and late-October windows
 * when one country has changed its clocks and the other has not.
 *
 * Shift elapsed time is real elapsed time between UTC moments,
 * not clock-face subtraction, so a 22:00–06:00 UK night shift is
 * 7 real hours on the spring-forward night and 9 on the
 * fall-back night. Nonexistent local times (01:30 on the spring
 * night) and repeated ones (01:30 on the autumn night) are
 * detected and reported, never silently shifted.
 */

export interface City {
  label: string;
  zone: string;
}

export const CITIES: City[] = [
  { label: "London, UK", zone: "Europe/London" },
  { label: "Dublin, Ireland", zone: "Europe/Dublin" },
  { label: "Paris, France", zone: "Europe/Paris" },
  { label: "Berlin, Germany", zone: "Europe/Berlin" },
  { label: "Madrid, Spain", zone: "Europe/Madrid" },
  { label: "Rome, Italy", zone: "Europe/Rome" },
  { label: "Amsterdam, Netherlands", zone: "Europe/Amsterdam" },
  { label: "Warsaw, Poland", zone: "Europe/Warsaw" },
  { label: "Athens, Greece", zone: "Europe/Athens" },
  { label: "Istanbul, Türkiye", zone: "Europe/Istanbul" },
  { label: "Moscow, Russia", zone: "Europe/Moscow" },
  { label: "New York, USA", zone: "America/New_York" },
  { label: "Toronto, Canada", zone: "America/Toronto" },
  { label: "Chicago, USA", zone: "America/Chicago" },
  { label: "Denver, USA", zone: "America/Denver" },
  { label: "Phoenix, USA (no clock change)", zone: "America/Phoenix" },
  { label: "Los Angeles, USA", zone: "America/Los_Angeles" },
  { label: "Vancouver, Canada", zone: "America/Vancouver" },
  { label: "Anchorage, USA", zone: "America/Anchorage" },
  { label: "Honolulu, USA", zone: "Pacific/Honolulu" },
  { label: "Mexico City, Mexico", zone: "America/Mexico_City" },
  { label: "São Paulo, Brazil", zone: "America/Sao_Paulo" },
  { label: "Reykjavik, Iceland", zone: "Atlantic/Reykjavik" },
  { label: "Lagos, Nigeria", zone: "Africa/Lagos" },
  { label: "Cairo, Egypt", zone: "Africa/Cairo" },
  { label: "Johannesburg, South Africa", zone: "Africa/Johannesburg" },
  { label: "Nairobi, Kenya", zone: "Africa/Nairobi" },
  { label: "Dubai, UAE", zone: "Asia/Dubai" },
  { label: "Karachi, Pakistan", zone: "Asia/Karachi" },
  { label: "Delhi / Mumbai, India", zone: "Asia/Kolkata" },
  { label: "Kathmandu, Nepal", zone: "Asia/Kathmandu" },
  { label: "Dhaka, Bangladesh", zone: "Asia/Dhaka" },
  { label: "Bangkok, Thailand", zone: "Asia/Bangkok" },
  { label: "Singapore", zone: "Asia/Singapore" },
  { label: "Hong Kong", zone: "Asia/Hong_Kong" },
  { label: "Shanghai / Beijing, China", zone: "Asia/Shanghai" },
  { label: "Manila, Philippines", zone: "Asia/Manila" },
  { label: "Tokyo, Japan", zone: "Asia/Tokyo" },
  { label: "Seoul, South Korea", zone: "Asia/Seoul" },
  { label: "Perth, Australia", zone: "Australia/Perth" },
  { label: "Sydney, Australia", zone: "Australia/Sydney" },
  { label: "Auckland, New Zealand", zone: "Pacific/Auckland" },
];

export function cityLabel(zone: string): string {
  return CITIES.find((c) => c.zone === zone)?.label ?? zone;
}

interface WallParts {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
}

function wallPartsInZone(date: Date, zone: string): WallParts {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: zone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (type: string) =>
    Number(parts.find((p) => p.type === type)?.value ?? 0);
  return {
    year: get("year"),
    month: get("month"),
    day: get("day"),
    hour: get("hour") % 24,
    minute: get("minute"),
  };
}

function wallAsUtcMs(w: WallParts): number {
  return Date.UTC(w.year, w.month - 1, w.day, w.hour, w.minute);
}

/** Offset from UTC, in minutes, in force in a zone at a moment. */
export function offsetMinutesAt(zone: string, date: Date): number {
  const truncated = Math.floor(date.getTime() / 60000) * 60000;
  return Math.round((wallAsUtcMs(wallPartsInZone(date, zone)) - truncated) / 60000);
}

export function formatOffset(minutes: number): string {
  const sign = minutes < 0 ? "−" : "+";
  const abs = Math.abs(minutes);
  const h = Math.floor(abs / 60);
  const m = abs % 60;
  return m === 0 ? `UTC${sign}${h}` : `UTC${sign}${h}:${String(m).padStart(2, "0")}`;
}

export function zoneAbbreviation(zone: string, date: Date): string {
  // en-GB names London's GMT/BST correctly but calls New York
  // "GMT-4"; en-US names EST/EDT but calls London "GMT+1".
  const parts = new Intl.DateTimeFormat(
    zone === "Europe/London" ? "en-GB" : "en-US",
    {
      timeZone: zone,
      hour: "2-digit",
      timeZoneName: "short",
    },
  ).formatToParts(date);
  return parts.find((p) => p.type === "timeZoneName")?.value ?? "";
}

function parseDateTime(dateStr: string, timeStr: string): WallParts | null {
  const d = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr);
  const t = /^(\d{1,2}):(\d{2})$/.exec(timeStr);
  if (!d || !t) return null;
  const wall: WallParts = {
    year: Number(d[1]),
    month: Number(d[2]),
    day: Number(d[3]),
    hour: Number(t[1]),
    minute: Number(t[2]),
  };
  // Reject impossible dates such as 31 February.
  const check = new Date(wallAsUtcMs(wall));
  if (
    check.getUTCFullYear() !== wall.year ||
    check.getUTCMonth() !== wall.month - 1 ||
    check.getUTCDate() !== wall.day ||
    wall.hour > 23 ||
    wall.minute > 59
  ) {
    return null;
  }
  return wall;
}

export type LocalTimeStatus = "normal" | "nonexistent" | "ambiguous";

export interface ZonedMoment {
  utc: Date;
  status: LocalTimeStatus;
}

/**
 * Turn a wall-clock date/time in a zone into the UTC moment.
 * Candidate offsets sampled around the guess are each tested by
 * formatting back: no candidate that round-trips means the local
 * time does not exist (spring forward); two means it happens
 * twice (fall back), and the earlier occurrence is used.
 */
export function zonedTimeToUtc(
  dateStr: string,
  timeStr: string,
  zone: string,
): ZonedMoment | null {
  const wall = parseDateTime(dateStr, timeStr);
  if (!wall) return null;
  const wallMs = wallAsUtcMs(wall);
  const offsets = new Set<number>();
  for (const shiftHours of [-26, -13, 0, 13, 26]) {
    offsets.add(
      offsetMinutesAt(zone, new Date(wallMs + shiftHours * 3_600_000)),
    );
  }
  const candidates: number[] = [];
  for (const offset of offsets) {
    const utcMs = wallMs - offset * 60000;
    if (wallAsUtcMs(wallPartsInZone(new Date(utcMs), zone)) === wallMs) {
      if (!candidates.includes(utcMs)) candidates.push(utcMs);
    }
  }
  candidates.sort((a, b) => a - b);
  if (candidates.length === 1) {
    return { utc: new Date(candidates[0]), status: "normal" };
  }
  if (candidates.length >= 2) {
    return { utc: new Date(candidates[0]), status: "ambiguous" };
  }
  // Nonexistent: resolve with the post-change offset so the
  // result lands just after the gap, and flag it to the caller.
  const offsetAfter = offsetMinutesAt(zone, new Date(wallMs + 13 * 3_600_000));
  return { utc: new Date(wallMs - offsetAfter * 60000), status: "nonexistent" };
}

export interface FormattedMoment {
  /** e.g. "2:00 pm" */
  time: string;
  /** e.g. "14:00" */
  time24: string;
  /** e.g. "Thu 15 Jan 2026" */
  date: string;
  /** ISO calendar date in that zone, for day comparison. */
  isoDate: string;
  abbreviation: string;
  offsetMinutes: number;
}

export function formatInZone(date: Date, zone: string): FormattedMoment {
  const w = wallPartsInZone(date, zone);
  const hour12 = w.hour % 12 === 0 ? 12 : w.hour % 12;
  const suffix = w.hour < 12 ? "am" : "pm";
  return {
    time: `${hour12}:${String(w.minute).padStart(2, "0")} ${suffix}`,
    time24: `${String(w.hour).padStart(2, "0")}:${String(w.minute).padStart(2, "0")}`,
    date: new Intl.DateTimeFormat("en-GB", {
      timeZone: zone,
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(date),
    isoDate: `${w.year}-${String(w.month).padStart(2, "0")}-${String(w.day).padStart(2, "0")}`,
    abbreviation: zoneAbbreviation(zone, date),
    offsetMinutes: offsetMinutesAt(zone, date),
  };
}

export interface ConversionResult {
  from: FormattedMoment;
  to: FormattedMoment;
  /** Offset(to) − offset(from) in minutes; positive means "to" is ahead. */
  differenceMinutes: number;
  dayRelation: "same day" | "next day" | "previous day";
  status: LocalTimeStatus;
  summary: string;
}

export function convertTime(
  dateStr: string,
  timeStr: string,
  fromZone: string,
  toZone: string,
): ConversionResult | null {
  const moment = zonedTimeToUtc(dateStr, timeStr, fromZone);
  if (!moment) return null;
  const from = formatInZone(moment.utc, fromZone);
  const to = formatInZone(moment.utc, toZone);
  const dayDiff = Math.round(
    (Date.parse(`${to.isoDate}T00:00:00Z`) -
      Date.parse(`${from.isoDate}T00:00:00Z`)) /
      86_400_000,
  );
  const dayRelation =
    dayDiff > 0 ? "next day" : dayDiff < 0 ? "previous day" : "same day";
  const diff = to.offsetMinutes - from.offsetMinutes;
  const ahead =
    diff === 0
      ? "the clocks agree"
      : diff > 0
        ? `${cityLabel(toZone).split(",")[0]} is ${formatGap(Math.abs(diff))} ahead`
        : `${cityLabel(fromZone).split(",")[0]} is ${formatGap(Math.abs(diff))} ahead`;
  return {
    from,
    to,
    differenceMinutes: diff,
    dayRelation,
    status: moment.status,
    summary: `${from.time} ${cityLabel(fromZone).split(",")[0]} = ${to.time} ${cityLabel(toZone).split(",")[0]}, ${from.date} — ${ahead}${dayRelation === "same day" ? "" : ` (${dayRelation} there)`}`,
  };
}

/** "5h", "5h 30m", "45m" — differences keep their minutes. */
export function formatGap(minutes: number): string {
  const abs = Math.abs(Math.round(minutes));
  const h = Math.floor(abs / 60);
  const m = abs % 60;
  if (h === 0) return `${m}m`;
  return m === 0 ? `${h}h` : `${h}h ${m}m`;
}

export interface DurationResult {
  grossMinutes: number;
  paidMinutes: number;
  crossesMidnight: boolean;
}

/** Clock-time duration; end at or before start means it ends next day. */
export function clockDuration(
  startTime: string,
  endTime: string,
  breakMinutes: number,
  endsNextDay: "auto" | "yes" | "no" = "auto",
): DurationResult | null {
  const parse = (s: string) => {
    const m = /^(\d{1,2}):(\d{2})$/.exec(s);
    if (!m) return null;
    const mins = Number(m[1]) * 60 + Number(m[2]);
    return mins < 24 * 60 ? mins : null;
  };
  const start = parse(startTime);
  const end = parse(endTime);
  if (start === null || end === null) return null;
  const crosses =
    endsNextDay === "yes" || (endsNextDay === "auto" && end <= start);
  const gross = end - start + (crosses ? 24 * 60 : 0);
  const paid = Math.max(0, gross - Math.max(0, breakMinutes || 0));
  return { grossMinutes: gross, paidMinutes: paid, crossesMidnight: crosses };
}

/** "7h 30m" and decimal hours side by side — 7.5, never 7.30. */
export function formatDuration(minutes: number): string {
  const total = Math.round(Math.max(0, minutes));
  return `${Math.floor(total / 60)}h ${String(total % 60).padStart(2, "0")}m`;
}

export function decimalHours(minutes: number): number {
  return Math.max(0, minutes) / 60;
}

export interface ShiftInput {
  startDate: string;
  startTime: string;
  startZone: string;
  endDate: string;
  endTime: string;
  endZone: string;
  breakMinutes: number;
  hourlyRate: number;
  /** Paid hours before overtime starts; 0 disables overtime. */
  overtimeThresholdHours: number;
  /** e.g. 1.5 for time-and-a-half. */
  overtimeMultiplier: number;
}

export interface ShiftResult {
  /** Real elapsed minutes between the two UTC moments. */
  elapsedMinutes: number;
  /** What naive clock-face subtraction would say, same-zone shifts. */
  clockFaceMinutes: number;
  paidMinutes: number;
  paidDecimalHours: number;
  standardHours: number;
  overtimeHours: number;
  grossPay: number;
  startStatus: LocalTimeStatus;
  endStatus: LocalTimeStatus;
  /** True when a clock change made elapsed differ from clock-face. */
  clockChangeNight: boolean;
  startInLondon: FormattedMoment;
  endInLondon: FormattedMoment;
}

function round2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

export function calculateShift(input: ShiftInput): ShiftResult | null {
  const start = zonedTimeToUtc(input.startDate, input.startTime, input.startZone);
  const end = zonedTimeToUtc(input.endDate, input.endTime, input.endZone);
  if (!start || !end) return null;
  const elapsed = Math.round((end.utc.getTime() - start.utc.getTime()) / 60000);
  const startWall = parseDateTime(input.startDate, input.startTime);
  const endWall = parseDateTime(input.endDate, input.endTime);
  const clockFace =
    startWall && endWall
      ? Math.round((wallAsUtcMs(endWall) - wallAsUtcMs(startWall)) / 60000)
      : elapsed;
  const paid = Math.max(0, elapsed - Math.max(0, input.breakMinutes || 0));
  const paidHours = decimalHours(paid);
  const threshold = Math.max(0, input.overtimeThresholdHours || 0);
  const overtimeHours =
    threshold > 0 ? Math.max(0, paidHours - threshold) : 0;
  const standardHours = paidHours - overtimeHours;
  const rate = Math.max(0, input.hourlyRate || 0);
  const multiplier = Math.max(1, input.overtimeMultiplier || 1);
  const gross = round2(
    standardHours * rate + overtimeHours * rate * multiplier,
  );
  return {
    elapsedMinutes: elapsed,
    clockFaceMinutes: clockFace,
    paidMinutes: paid,
    paidDecimalHours: paidHours,
    standardHours,
    overtimeHours,
    grossPay: gross,
    startStatus: start.status,
    endStatus: end.status,
    clockChangeNight:
      input.startZone === input.endZone && elapsed !== clockFace,
    startInLondon: formatInZone(start.utc, "Europe/London"),
    endInLondon: formatInZone(end.utc, "Europe/London"),
  };
}

export interface ClockChange {
  date: string;
  fromOffsetMinutes: number;
  toOffsetMinutes: number;
}

/** Next offset change in a zone within the coming year, if any. */
export function nextClockChange(zone: string, from: Date): ClockChange | null {
  const stepMs = 6 * 3_600_000;
  let prevMs = from.getTime();
  let prevOffset = offsetMinutesAt(zone, new Date(prevMs));
  for (let i = 1; i <= 4 * 370; i++) {
    const ms = from.getTime() + i * stepMs;
    const offset = offsetMinutesAt(zone, new Date(ms));
    if (offset !== prevOffset) {
      // Binary-search the change to the minute.
      let lo = prevMs;
      let hi = ms;
      while (hi - lo > 60000) {
        const mid = lo + Math.floor((hi - lo) / 2);
        if (offsetMinutesAt(zone, new Date(mid)) === prevOffset) lo = mid;
        else hi = mid;
      }
      return {
        date: formatInZone(new Date(hi), zone).date,
        fromOffsetMinutes: prevOffset,
        toOffsetMinutes: offset,
      };
    }
    prevMs = ms;
    prevOffset = offset;
  }
  return null;
}
