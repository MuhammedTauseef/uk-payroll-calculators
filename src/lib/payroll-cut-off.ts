/**
 * Payroll cut-off date engine.
 *
 * A payroll cut-off is a company rule, not a statutory date: the
 * last day on which timesheets, overtime, expenses and changes can
 * be submitted and still be included in a pay run. What this engine
 * does is apply that rule honestly across a whole schedule of runs
 * — the next 12 pay dates — instead of answering for a single date.
 *
 * THE RULES IT APPLIES
 *  - Pay dates: weekly, fortnightly and four-weekly runs step
 *    forward 7, 14 and 28 days from the first pay date the user
 *    gives. Monthly runs repeat on the same day of the month, and
 *    where that day falls on a weekend or an England & Wales bank
 *    holiday the pay date moves back to the previous working day —
 *    the standard UK practice, because paying late is worse than
 *    paying a day early.
 *  - Pay period: the period a run pays for ends `payLagDays` before
 *    the pay date (pay in arrears). A monthly period is the whole
 *    calendar month that contains the day `payLagDays` before the
 *    pay date — so a payroll paid on the 25th still shows the full
 *    month it covers, and one paid on the 5th for the month just
 *    ended shows that month. Weekly, fortnightly and four-weekly
 *    periods are the 7, 14 or 28 days ending `payLagDays` before
 *    the pay date.
 *  - Cut-off, "days before" rule: counted back from the pay date
 *    in working days (Monday to Friday, excluding England & Wales
 *    bank holidays) or in calendar days, as chosen.
 *  - Cut-off, "fixed day" rule (monthly payrolls): the cut-off is
 *    that day of the month; if it falls on a weekend or bank
 *    holiday it moves back to the previous working day, and if it
 *    would fall on or after the pay date it is taken from the
 *    previous month.
 *  - BACS submission: BACS Direct Credit runs on a three-working-
 *    day cycle — the file is submitted on day one, processed on
 *    day two and the money arrives on day three — so the latest
 *    submission date is three working days before the pay date.
 *
 * Bank holidays are the England & Wales list published on GOV.UK,
 * embedded for 2026–2028. Scotland and Northern Ireland have their
 * own lists; the page says so wherever it matters.
 */

export type PayFrequency = "weekly" | "fortnightly" | "four-weekly" | "monthly";
export type CutOffRule = "days-before" | "fixed-day";
export type CutOffDayCount = "working" | "calendar";

export interface PayrollCutOffInput {
  /** First (or next) pay date, ISO yyyy-mm-dd. */
  firstPayDate: string;
  frequency: PayFrequency;
  cutOffRule: CutOffRule;
  /** Days before the pay date, for the "days-before" rule. */
  cutOffDays: number;
  /** How those days are counted, for the "days-before" rule. */
  dayCount: CutOffDayCount;
  /** Day of the month, for the "fixed-day" rule (monthly only). */
  fixedDay: number;
  /** Days between the end of the pay period and the pay date. */
  payLagDays: number;
  /** How many runs to produce. */
  runs: number;
}

export interface PayRun {
  periodStart: string;
  periodEnd: string;
  cutOffDate: string;
  bacsDate: string;
  payDate: string;
  /** True when a monthly pay date moved back off a weekend or bank holiday. */
  payDateAdjusted: boolean;
  /** True when a fixed-day cut-off moved back off a weekend or bank holiday. */
  cutOffAdjusted: boolean;
  /** Names of bank holidays in the window after the cut-off, up to and including the pay date. */
  bankHolidays: string[];
}

/** England & Wales bank holidays (GOV.UK list), 2026–2028. */
export const ENGLAND_WALES_BANK_HOLIDAYS: Record<string, string> = {
  // 2026
  "2026-01-01": "New Year's Day",
  "2026-04-03": "Good Friday",
  "2026-04-06": "Easter Monday",
  "2026-05-04": "Early May bank holiday",
  "2026-05-25": "Spring bank holiday",
  "2026-08-31": "Summer bank holiday",
  "2026-12-25": "Christmas Day",
  "2026-12-28": "Boxing Day (substitute day)",
  // 2027
  "2027-01-01": "New Year's Day",
  "2027-03-26": "Good Friday",
  "2027-03-29": "Easter Monday",
  "2027-05-03": "Early May bank holiday",
  "2027-05-31": "Spring bank holiday",
  "2027-08-30": "Summer bank holiday",
  "2027-12-27": "Christmas Day (substitute day)",
  "2027-12-28": "Boxing Day (substitute day)",
  // 2028
  "2028-01-03": "New Year's Day (substitute day)",
  "2028-04-14": "Good Friday",
  "2028-04-17": "Easter Monday",
  "2028-05-01": "Early May bank holiday",
  "2028-05-29": "Spring bank holiday",
  "2028-08-28": "Summer bank holiday",
  "2028-12-25": "Christmas Day",
  "2028-12-26": "Boxing Day",
};

const DAY_MS = 24 * 60 * 60 * 1000;

function parseIso(iso: string): Date {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, (m ?? 1) - 1, d ?? 1));
}

function toIso(date: Date): string {
  return date.toISOString().slice(0, 10);
}

function addDays(date: Date, days: number): Date {
  return new Date(date.getTime() + days * DAY_MS);
}

function daysInMonth(year: number, monthIndex: number): number {
  return new Date(Date.UTC(year, monthIndex + 1, 0)).getUTCDate();
}

export function isBankHoliday(iso: string): boolean {
  return iso in ENGLAND_WALES_BANK_HOLIDAYS;
}

export function isWorkingDay(date: Date): boolean {
  const day = date.getUTCDay();
  if (day === 0 || day === 6) return false;
  return !isBankHoliday(toIso(date));
}

/** Move a date back to the previous working day if it is not one itself. */
function rollBackToWorkingDay(date: Date): { date: Date; adjusted: boolean } {
  let d = date;
  let adjusted = false;
  while (!isWorkingDay(d)) {
    d = addDays(d, -1);
    adjusted = true;
  }
  return { date: d, adjusted };
}

/** Count back `n` working days from a date (the date itself is not counted). */
function subtractWorkingDays(date: Date, n: number): Date {
  let d = date;
  let remaining = n;
  while (remaining > 0) {
    d = addDays(d, -1);
    if (isWorkingDay(d)) remaining -= 1;
  }
  return d;
}

function monthlyPayDate(anchorDay: number, anchor: Date, offset: number): Date {
  const year = anchor.getUTCFullYear();
  const month = anchor.getUTCMonth() + offset;
  const y = year + Math.floor(month / 12);
  const m = ((month % 12) + 12) % 12;
  const day = Math.min(anchorDay, daysInMonth(y, m));
  return new Date(Date.UTC(y, m, day));
}

export function calculatePayrollSchedule(input: PayrollCutOffInput): PayRun[] {
  const anchor = parseIso(input.firstPayDate);
  const runs = Math.max(1, Math.min(24, Math.floor(input.runs) || 12));
  const stepDays =
    input.frequency === "weekly"
      ? 7
      : input.frequency === "fortnightly"
        ? 14
        : input.frequency === "four-weekly"
          ? 28
          : 0;
  const anchorDay = anchor.getUTCDate();
  const result: PayRun[] = [];

  for (let i = 0; i < runs; i += 1) {
    // --- Pay date -------------------------------------------------
    let payDate: Date;
    let payDateAdjusted = false;
    if (input.frequency === "monthly") {
      const rolled = rollBackToWorkingDay(monthlyPayDate(anchorDay, anchor, i));
      payDate = rolled.date;
      payDateAdjusted = rolled.adjusted;
    } else {
      payDate = addDays(anchor, i * stepDays);
    }

    // --- Pay period ----------------------------------------------
    const lag = Math.max(0, Math.floor(input.payLagDays) || 0);
    let periodStart: Date;
    let periodEnd: Date;
    if (input.frequency === "monthly") {
      const ref = addDays(payDate, -lag);
      const y = ref.getUTCFullYear();
      const m = ref.getUTCMonth();
      periodStart = new Date(Date.UTC(y, m, 1));
      periodEnd = new Date(Date.UTC(y, m, daysInMonth(y, m)));
    } else {
      periodEnd = addDays(payDate, -lag);
      periodStart = addDays(periodEnd, -(stepDays - 1));
    }

    // --- Cut-off ---------------------------------------------------
    let cutOff: Date;
    let cutOffAdjusted = false;
    if (input.cutOffRule === "fixed-day" && input.frequency === "monthly") {
      const fixed = Math.max(1, Math.min(28, Math.floor(input.fixedDay) || 1));
      let y = payDate.getUTCFullYear();
      let m = payDate.getUTCMonth();
      let candidate = new Date(Date.UTC(y, m, Math.min(fixed, daysInMonth(y, m))));
      if (candidate.getTime() >= payDate.getTime()) {
        m -= 1;
        if (m < 0) {
          m = 11;
          y -= 1;
        }
        candidate = new Date(Date.UTC(y, m, Math.min(fixed, daysInMonth(y, m))));
      }
      const rolled = rollBackToWorkingDay(candidate);
      cutOff = rolled.date;
      cutOffAdjusted = rolled.adjusted;
    } else if (input.dayCount === "calendar") {
      cutOff = addDays(payDate, -Math.max(0, Math.floor(input.cutOffDays) || 0));
    } else {
      cutOff = subtractWorkingDays(
        payDate,
        Math.max(0, Math.floor(input.cutOffDays) || 0),
      );
    }

    // --- BACS submission ------------------------------------------
    const bacsDate = subtractWorkingDays(payDate, 3);

    // --- Bank holidays inside the processing window ----------------
    const bankHolidays: string[] = [];
    let cursor = addDays(cutOff, 1);
    while (cursor.getTime() <= payDate.getTime()) {
      const name = ENGLAND_WALES_BANK_HOLIDAYS[toIso(cursor)];
      if (name) bankHolidays.push(name);
      cursor = addDays(cursor, 1);
    }

    result.push({
      periodStart: toIso(periodStart),
      periodEnd: toIso(periodEnd),
      cutOffDate: toIso(cutOff),
      bacsDate: toIso(bacsDate),
      payDate: toIso(payDate),
      payDateAdjusted,
      cutOffAdjusted,
      bankHolidays,
    });
  }

  return result;
}

const ukDateFormat = new Intl.DateTimeFormat("en-GB", {
  weekday: "long",
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

const ukShortFormat = new Intl.DateTimeFormat("en-GB", {
  weekday: "short",
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

/** "Tuesday 22 December 2026" */
export function formatUkDate(iso: string): string {
  return ukDateFormat.format(parseIso(iso));
}

/** "Tue 22 Dec 2026" */
export function formatUkShortDate(iso: string): string {
  return ukShortFormat.format(parseIso(iso));
}
