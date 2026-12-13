/**
 * 52-week holiday pay reference period (UK).
 *
 * Rules checked 13 December 2026 against GOV.UK "Holiday pay" and
 * "Calculating holiday pay for workers without fixed hours or pay",
 * and Acas "Holiday pay" / irregular-hours guidance:
 * - A week's holiday pay for variable-pay, irregular-hours and
 *   part-year workers is average weekly pay over the previous
 *   52 weeks in which the worker was paid.
 * - Weeks with no pay are skipped and replaced by earlier weeks.
 *   Acas adds weeks on Statutory Sick Pay only, or statutory leave
 *   at reduced pay, are also replaced by an earlier week.
 * - Count back no more than 104 weeks. If fewer than 52 paid weeks
 *   exist in that window (or the worker has been employed for fewer
 *   than 52 complete weeks), average over the paid weeks available.
 * - Normal pay includes commission, regularly paid overtime and
 *   payments linked to professional/personal status.
 */

export interface WeekEntry {
  /** Gross pay for the week, or null for a week to skip. */
  pay: number | null;
  /** Why the week is skipped, when it is. */
  skipReason?: "nil-pay" | "ssp-only" | "statutory-reduced";
}

export interface ReferencePeriodResult {
  /** Paid weeks actually used in the average (max 52). */
  paidWeeksUsed: number;
  /** Weeks skipped inside the lookback window. */
  skippedWeeks: number;
  /** Total weeks looked back (paid + skipped, max 104). */
  lookbackWeeks: number;
  /** Total gross pay across the paid weeks used. */
  totalPay: number;
  /** Average weekly pay — one week of holiday pay. */
  averageWeeklyPay: number;
  /** True when 52 paid weeks were found inside 104 weeks. */
  fullReferencePeriod: boolean;
  /** True when entries beyond 104 weeks were ignored. */
  cappedAt104: boolean;
  /** Highest and lowest paid week used, for a sanity check. */
  highestWeek: number;
  lowestWeek: number;
}

const SKIP_TOKENS: Record<string, WeekEntry["skipReason"]> = {
  ssp: "ssp-only",
  sick: "ssp-only",
  maternity: "statutory-reduced",
  paternity: "statutory-reduced",
  statutory: "statutory-reduced",
  unpaid: "nil-pay",
  nil: "nil-pay",
  none: "nil-pay",
};

/**
 * Parse pasted weekly pay, most recent week first. Accepts one
 * amount per line, comma or space separated, with optional £ and
 * thousands commas inside amounts are not supported (use 1250.50).
 * Enter 0 for a week with no pay, or the word ssp / maternity /
 * statutory for a reduced-pay week that must be replaced.
 */
export function parseWeeklyPay(text: string): WeekEntry[] {
  const entries: WeekEntry[] = [];
  for (const rawLine of text.split(/\r?\n/)) {
    for (const rawToken of rawLine.split(/[;\t]/)) {
      const token = rawToken.trim().toLowerCase().replace(/^£/, "");
      if (!token) continue;
      // A line like "320, 340, 0" — commas separate weeks unless
      // the comma is a thousands separator inside one amount.
      const parts = token.includes(",")
        ? token.split(",").map((p) => p.trim()).filter(Boolean)
        : [token];
      for (const part of parts) {
        const word = part.replace(/[^a-z]/g, "");
        if (word && SKIP_TOKENS[word]) {
          entries.push({ pay: null, skipReason: SKIP_TOKENS[word] });
          continue;
        }
        const value = Number(part.replace(/[^0-9.]/g, ""));
        if (!Number.isFinite(value)) continue;
        if (value <= 0) entries.push({ pay: null, skipReason: "nil-pay" });
        else entries.push({ pay: value });
      }
    }
  }
  return entries;
}

export function calculateReferencePeriod(
  entries: WeekEntry[],
): ReferencePeriodResult {
  const window = entries.slice(0, 104);
  const paid: number[] = [];
  let skipped = 0;
  let lookback = 0;
  for (const entry of window) {
    if (paid.length >= 52) break;
    lookback += 1;
    if (entry.pay === null) skipped += 1;
    else paid.push(entry.pay);
  }
  const totalPay = paid.reduce((sum, v) => sum + v, 0);
  return {
    paidWeeksUsed: paid.length,
    skippedWeeks: skipped,
    lookbackWeeks: lookback,
    totalPay,
    averageWeeklyPay: paid.length ? totalPay / paid.length : 0,
    fullReferencePeriod: paid.length >= 52,
    cappedAt104: entries.length > 104,
    highestWeek: paid.length ? Math.max(...paid) : 0,
    lowestWeek: paid.length ? Math.min(...paid) : 0,
  };
}

/** Holiday pay for a number of weeks (fractions allowed). */
export function holidayPayForWeeks(
  averageWeeklyPay: number,
  weeks: number,
): number {
  return averageWeeklyPay * Math.max(0, weeks);
}

/** Daily rate from a weekly average and days normally worked. */
export function dailyRate(
  averageWeeklyPay: number,
  daysPerWeek: number,
): number {
  return daysPerWeek > 0 ? averageWeeklyPay / daysPerWeek : 0;
}

/**
 * Weekly equivalent of a monthly amount (monthly × 12 ÷ 52).
 * GOV.UK warns monthly pay cannot simply be treated as 12 months
 * of weekly data; this conversion is an approximation helper for
 * building weekly figures, explained on the page.
 */
export function monthlyToWeekly(monthly: number): number {
  return (monthly * 12) / 52;
}

/** Rolled-up holiday pay at 12.07% of pay in a pay period. */
export function rolledUpHolidayPay(payInPeriod: number): number {
  return payInPeriod * 0.1207;
}
