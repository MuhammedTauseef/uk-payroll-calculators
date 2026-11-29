/**
 * National Minimum Wage / National Living Wage checks — April 2026
 * rates, with the April 2027 rates selectable (both published by
 * GOV.UK on "National Minimum Wage and National Living Wage rates",
 * read 29 November 2026).
 *
 *   April 2026: 21+ £12.71 · 18–20 £10.85 · under 18 £8.00 ·
 *               apprentice £8.00
 *   April 2027: 21+ £13.21 · 18–20 £11.27 · under 18 £8.31 ·
 *               apprentice £8.31
 *
 * Accommodation offset, April 2026: £11.10 a day (£77.70 a week),
 * from GOV.UK's accommodation guidance. It is the only benefit that
 * counts towards minimum wage pay: charging more than the offset
 * pulls countable pay down; providing accommodation free adds the
 * offset to countable pay.
 *
 * The check follows the way HMRC works it out: pay that counts,
 * divided by hours that count. Deductions for things like uniforms
 * and salary sacrifice payments reduce the pay that counts.
 */

export type WagePeriod = "2026" | "2027";
export type AgeBand = "21plus" | "18to20" | "under18" | "apprentice";

export const WAGE_RATES: Record<
  WagePeriod,
  Record<AgeBand, number>
> = {
  "2026": { "21plus": 12.71, "18to20": 10.85, under18: 8.0, apprentice: 8.0 },
  "2027": { "21plus": 13.21, "18to20": 11.27, under18: 8.31, apprentice: 8.31 },
};

export const AGE_BAND_LABELS: Record<AgeBand, string> = {
  "21plus": "21 and over (National Living Wage)",
  "18to20": "18 to 20",
  under18: "Under 18",
  apprentice:
    "Apprentice (under 19, or 19+ in the first year of the apprenticeship)",
};

export const ACCOMMODATION_OFFSET_2026_PER_DAY = 11.1;

export interface MinimumWageInput {
  period: WagePeriod;
  ageBand: AgeBand;
  /** Pay before tax, £ per hour — or worked out from the salary below. */
  hourlyPay: number;
  hoursPerWeek: number;
  /** Deductions that reduce minimum wage pay (uniform, tools…), £/week. */
  deductionsPerWeek: number;
  /** Salary sacrifice taken from pay, £/week. */
  salarySacrificePerWeek: number;
  /** True when the employer provides accommodation. */
  accommodationProvided: boolean;
  /** Days a week the accommodation is provided. */
  accommodationDaysPerWeek: number;
  /** What the employer charges for it, £ per day (0 = free). */
  accommodationChargePerDay: number;
  /** Offset to apply, £ per day (April 2026 figure by default). */
  accommodationOffsetPerDay: number;
  /** How many weeks the underpayment has run for (arrears). */
  weeksUnderpaid: number;
  /** Add the employer's minimum 3% pension on the top-up. */
  includeEmployerPension: boolean;
}

export interface MinimumWageResult {
  legalRate: number;
  grossHourly: number;
  /** Pay that counts for minimum wage, £ per hour. */
  countableHourly: number;
  /** Accommodation effect on countable pay, £ per week (+ or −). */
  accommodationEffectPerWeek: number;
  compliant: boolean;
  shortfallPerHour: number;
  shortfallPerWeek: number;
  /** Shortfall over a full year at the same hours (52 weeks). */
  shortfallPerYear: number;
  /** What is owed for the weeks entered, £. */
  arrears: number;
  /** Employer NIC at 15% on the arrears/top-up (see page note). */
  employerNiOnTopUp: number;
  /** Employer pension at 3% on the arrears/top-up, when included. */
  employerPensionOnTopUp: number;
  /** Total cost to the employer of putting it right. */
  employerTotalTopUpCost: number;
}

function round2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

export function checkMinimumWage(input: MinimumWageInput): MinimumWageResult {
  const legalRate = WAGE_RATES[input.period][input.ageBand];
  const hours = Math.max(0, input.hoursPerWeek || 0);
  const grossHourly = Math.max(0, input.hourlyPay || 0);

  let accommodationEffectPerWeek = 0;
  if (input.accommodationProvided && hours > 0) {
    const days = Math.min(7, Math.max(0, input.accommodationDaysPerWeek || 0));
    const charge = Math.max(0, input.accommodationChargePerDay || 0);
    const offset = Math.max(0, input.accommodationOffsetPerDay || 0);
    // Charging above the offset reduces countable pay by the excess;
    // free accommodation adds the offset to countable pay.
    accommodationEffectPerWeek = (offset - charge) * days;
  }

  const reductionsPerHour =
    hours > 0
      ? (Math.max(0, input.deductionsPerWeek || 0) +
          Math.max(0, input.salarySacrificePerWeek || 0)) /
        hours
      : 0;
  const accommodationPerHour =
    hours > 0 ? accommodationEffectPerWeek / hours : 0;

  const countableHourly = grossHourly - reductionsPerHour + accommodationPerHour;
  const shortfallPerHour = Math.max(0, legalRate - countableHourly);
  const shortfallPerWeek = shortfallPerHour * hours;
  const arrears = shortfallPerWeek * Math.max(0, input.weeksUnderpaid || 0);
  const employerNiOnTopUp = arrears * 0.15;
  const employerPensionOnTopUp = input.includeEmployerPension
    ? arrears * 0.03
    : 0;

  return {
    legalRate,
    grossHourly: round2(grossHourly),
    countableHourly: round2(countableHourly),
    accommodationEffectPerWeek: round2(accommodationEffectPerWeek),
    compliant: shortfallPerHour <= 0,
    shortfallPerHour: round2(shortfallPerHour),
    shortfallPerWeek: round2(shortfallPerWeek),
    shortfallPerYear: round2(shortfallPerWeek * 52),
    arrears: round2(arrears),
    employerNiOnTopUp: round2(employerNiOnTopUp),
    employerPensionOnTopUp: round2(employerPensionOnTopUp),
    employerTotalTopUpCost: round2(
      arrears + employerNiOnTopUp + employerPensionOnTopUp,
    ),
  };
}
