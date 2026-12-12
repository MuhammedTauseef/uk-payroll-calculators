/**
 * Attachment of earnings maths — three regimes that share one
 * name, rules checked 12 December 2026 against GOV.UK "Make
 * debt deductions from an employee's pay", Schedule 4 to the
 * Council Tax (Administration and Enforcement) Regulations
 * 1992 (England tables; Wales tables for orders made on or
 * after 1 April 2022), and DWP/council Direct Earnings
 * Attachment (DEA) employer guidance.
 *
 *  1. Council tax attachment (CTAEO): a fixed percentage of
 *     net pay from a statutory table — England and Wales use
 *     different thresholds. The percentage applies to the
 *     WHOLE net pay in the band, not the slice above the
 *     threshold (except the top band: 17% of the first chunk
 *     plus 50% of the rest), which creates cliff edges.
 *  2. Court attachment (AEO): no percentage table. The order
 *     sets a normal deduction rate (NDR) and a protected
 *     earnings rate (PER). Priority orders (maintenance,
 *     fines) carry shortfalls forward; non-priority (CCJ and
 *     other civil debt) shortfalls do not.
 *  3. Direct Earnings Attachment (DEA): its own 0–20%
 *     percentage table for benefit overpayments, with total
 *     deductions leaving at least 60% of net earnings.
 *
 * Net earnings = pay after Income Tax, National Insurance and
 * pension/superannuation contributions, counting only
 * attachable elements. The employer may deduct £1 per order
 * per deduction for admin, on top of the amount remitted;
 * no £1 where no deduction was made.
 *
 * Scotland (earnings arrestment) and Northern Ireland use
 * separate systems and are deliberately not modelled.
 */

export type OrderRegime = "council-tax" | "court" | "dea";
export type CouncilCountry = "england" | "wales";
export type PayFrequency =
  | "daily"
  | "weekly"
  | "fortnightly"
  | "four-weekly"
  | "monthly";

export const FREQUENCY_LABELS: Record<PayFrequency, string> = {
  daily: "day",
  weekly: "week",
  fortnightly: "fortnight",
  "four-weekly": "four weeks",
  monthly: "month",
};

function round2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, Number.isFinite(n) ? n : 0));
}

/**
 * One percentage-table band: net pay up to and including
 * `upTo` is charged `rate`% of the whole amount. The final
 * band has upTo = Infinity and, for council tax, a top-band
 * rule instead of a flat rate.
 */
export interface DeductionBand {
  upTo: number;
  rate: number;
}

export type TablePeriod = "daily" | "weekly" | "monthly";

/** Council tax tables: rates 0/3/5/7/12/17%, then top band. */
export const COUNCIL_TABLES: Record<
  CouncilCountry,
  Record<TablePeriod, DeductionBand[]>
> = {
  england: {
    monthly: [
      { upTo: 300, rate: 0 },
      { upTo: 550, rate: 3 },
      { upTo: 740, rate: 5 },
      { upTo: 900, rate: 7 },
      { upTo: 1420, rate: 12 },
      { upTo: 2020, rate: 17 },
      { upTo: Infinity, rate: 17 },
    ],
    weekly: [
      { upTo: 75, rate: 0 },
      { upTo: 135, rate: 3 },
      { upTo: 185, rate: 5 },
      { upTo: 225, rate: 7 },
      { upTo: 355, rate: 12 },
      { upTo: 505, rate: 17 },
      { upTo: Infinity, rate: 17 },
    ],
    daily: [
      { upTo: 11, rate: 0 },
      { upTo: 20, rate: 3 },
      { upTo: 27, rate: 5 },
      { upTo: 33, rate: 7 },
      { upTo: 52, rate: 12 },
      { upTo: 72, rate: 17 },
      { upTo: Infinity, rate: 17 },
    ],
  },
  wales: {
    monthly: [
      { upTo: 430, rate: 0 },
      { upTo: 780, rate: 3 },
      { upTo: 1050, rate: 5 },
      { upTo: 1280, rate: 7 },
      { upTo: 2010, rate: 12 },
      { upTo: 2860, rate: 17 },
      { upTo: Infinity, rate: 17 },
    ],
    weekly: [
      { upTo: 105, rate: 0 },
      { upTo: 190, rate: 3 },
      { upTo: 260, rate: 5 },
      { upTo: 320, rate: 7 },
      { upTo: 505, rate: 12 },
      { upTo: 715, rate: 17 },
      { upTo: Infinity, rate: 17 },
    ],
    daily: [
      { upTo: 16, rate: 0 },
      { upTo: 28, rate: 3 },
      { upTo: 38, rate: 5 },
      { upTo: 47, rate: 7 },
      { upTo: 74, rate: 12 },
      { upTo: 102, rate: 17 },
      { upTo: Infinity, rate: 17 },
    ],
  },
};

/**
 * DEA standard-rate table: 0/3/5/7/11/15/20%. Bands here run
 * from the threshold itself (monthly £430.00 is already 3%),
 * so each band's upTo sits a penny below the next threshold.
 */
export const DEA_TABLES: Record<TablePeriod, DeductionBand[]> = {
  monthly: [
    { upTo: 429.99, rate: 0 },
    { upTo: 689.99, rate: 3 },
    { upTo: 949.99, rate: 5 },
    { upTo: 1159.99, rate: 7 },
    { upTo: 1614.99, rate: 11 },
    { upTo: 2239.99, rate: 15 },
    { upTo: Infinity, rate: 20 },
  ],
  weekly: [
    { upTo: 99.99, rate: 0 },
    { upTo: 159.99, rate: 3 },
    { upTo: 219.99, rate: 5 },
    { upTo: 269.99, rate: 7 },
    { upTo: 374.99, rate: 11 },
    { upTo: 519.99, rate: 15 },
    { upTo: Infinity, rate: 20 },
  ],
  daily: [
    { upTo: 14.99, rate: 0 },
    { upTo: 22.99, rate: 3 },
    { upTo: 31.99, rate: 5 },
    { upTo: 38.99, rate: 7 },
    { upTo: 53.99, rate: 11 },
    { upTo: 74.99, rate: 15 },
    { upTo: Infinity, rate: 20 },
  ],
};

export interface TableDeduction {
  deduction: number;
  /** Band rate applied, % (17 with top-band rule above the top threshold). */
  rate: number;
  /** True when the council-tax top-band rule (17% + 50%) applied. */
  topBand: boolean;
  /** Lower edge of the band the pay fell in (previous upTo), £. */
  bandFloor: number;
}

/**
 * Apply a percentage table to one period's net pay.
 * `topBandRule` is the council-tax rule above the last finite
 * threshold: 17% of that threshold plus 50% of the remainder.
 */
export function tableDeduction(
  netPay: number,
  bands: DeductionBand[],
  topBandRule: boolean,
): TableDeduction {
  const pay = Math.max(0, netPay);
  let floor = 0;
  for (const band of bands) {
    if (pay <= band.upTo) {
      if (topBandRule && band.upTo === Infinity) {
        return {
          deduction: round2(floor * 0.17 + (pay - floor) * 0.5),
          rate: 17,
          topBand: true,
          bandFloor: floor,
        };
      }
      return {
        deduction: round2((pay * band.rate) / 100),
        rate: band.rate,
        topBand: false,
        bandFloor: floor,
      };
    }
    floor = band.upTo;
  }
  return { deduction: 0, rate: 0, topBand: false, bandFloor: 0 };
}

/**
 * Fortnightly and four-weekly pay is converted to a weekly
 * figure, the weekly table applied, and the result multiplied
 * back — the method in the DEA employer guidance, applied the
 * same way for council tax.
 */
function periodTable(
  regime: OrderRegime,
  country: CouncilCountry,
  frequency: PayFrequency,
): { bands: DeductionBand[]; divisor: number; topBandRule: boolean } {
  const period: TablePeriod =
    frequency === "monthly"
      ? "monthly"
      : frequency === "daily"
        ? "daily"
        : "weekly";
  const divisor =
    frequency === "fortnightly" ? 2 : frequency === "four-weekly" ? 4 : 1;
  if (regime === "dea") {
    return { bands: DEA_TABLES[period], divisor, topBandRule: false };
  }
  return {
    bands: COUNCIL_TABLES[country][period],
    divisor,
    topBandRule: true,
  };
}

export interface AttachmentInput {
  regime: OrderRegime;
  country: CouncilCountry;
  frequency: PayFrequency;
  /** Attachable net earnings for the pay period, £. */
  netPay: number;
  /** Total amount owed, £ (0 = not entered, no timeline). */
  debt: number;
  /** Employer takes the £1 admin charge per deduction. */
  adminFee: boolean;
  /** Second council tax order running at the same time. */
  secondOrder: boolean;
  // Court mode
  /** Normal deduction rate on the order, £ per period. */
  normalDeductionRate: number;
  /** Protected earnings rate on the order, £ per period. */
  protectedEarningsRate: number;
  /** Priority (maintenance/fines) vs non-priority (civil debt). */
  priority: boolean;
  /** Deduction arrears carried in from last payday, £ (priority). */
  arrearsCarriedIn: number;
  /** Protected-earnings shortfall carried in, £ (priority). */
  protectedShortfallIn: number;
  /** Pro-rating: days this pay covers ÷ days in a normal period. */
  proRateDays: number;
  proRateNormalDays: number;
  // DEA mode
  /** Other deductions already coming out, £ (60% floor test). */
  otherDeductions: number;
  /** First payday date, ISO yyyy-mm-dd, or "" for no date. */
  startDate: string;
}

export interface CliffWarning {
  /** Threshold the pay sits just above, £ per period. */
  threshold: number;
  /** Deduction at the threshold itself, £. */
  deductionAtThreshold: number;
  /** Extra deduction caused by crossing the threshold, £. */
  extraDeduction: number;
}

export interface AttachmentResult {
  /** Deduction for the (first) order this payday, £. */
  deduction: number;
  /** Band rate applied, % (percentage regimes; 0 for court). */
  rate: number;
  topBand: boolean;
  /** Second council order deduction, £ (0 if none). */
  secondDeduction: number;
  secondRate: number;
  /** All attachment deductions combined, £. */
  totalDeduction: number;
  /** £1 admin charges this payday, £. */
  adminCharges: number;
  /** What reaches the bank this payday, £. */
  takeHome: number;
  /** Cliff-edge warning, or null. */
  cliff: CliffWarning | null;
  // Court mode
  /** Amount due this payday incl. carried arrears, £. */
  courtDue: number;
  /** Effective protected earnings this payday, £ (pro-rated). */
  courtProtected: number;
  /** Shortfall against the amount due, £. */
  courtShortfall: number;
  /** Arrears carried to next payday, £ (priority only). */
  arrearsCarriedOut: number;
  /** Protected rate next payday incl. carried shortfall, £. */
  protectedNextPayday: number;
  /** True when no deduction was possible (notify CAPS/council). */
  noDeductionPossible: boolean;
  // DEA mode
  /** 60% of net earnings — the protected floor, £. */
  deaProtectedFloor: number;
  /** True when the 60% floor cut the table deduction down. */
  deaFloorApplied: boolean;
  // Payoff timeline (constant pay assumed)
  /** Paydays to clear the debt (0 if no debt/deduction). */
  paydaysToClear: number;
  /** Final, smaller deduction, £. */
  finalDeduction: number;
  /** Total £1 admin charges over the life of the order, £. */
  totalAdminCharges: number;
  /** Estimated clear date, ISO, or "" if not computable. */
  clearDate: string;
}

function addPeriods(iso: string, frequency: PayFrequency, count: number): string {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return "";
  const date = new Date(Date.UTC(y, m - 1, d));
  if (frequency === "monthly") {
    date.setUTCMonth(date.getUTCMonth() + count);
  } else {
    const days =
      frequency === "daily"
        ? 1
        : frequency === "weekly"
          ? 7
          : frequency === "fortnightly"
            ? 14
            : 28;
    date.setUTCDate(date.getUTCDate() + days * count);
  }
  return date.toISOString().slice(0, 10);
}

export function calculateAttachment(input: AttachmentInput): AttachmentResult {
  const netPay = clamp(input.netPay, 0, 10_000_000);
  const debt = clamp(input.debt, 0, 100_000_000);

  let deduction = 0;
  let rate = 0;
  let topBand = false;
  let secondDeduction = 0;
  let secondRate = 0;
  let cliff: CliffWarning | null = null;

  let courtDue = 0;
  let courtProtected = 0;
  let courtShortfall = 0;
  let arrearsCarriedOut = 0;
  let protectedNextPayday = 0;

  let deaProtectedFloor = 0;
  let deaFloorApplied = false;

  if (input.regime === "court") {
    const proRate =
      input.proRateNormalDays > 0 && input.proRateDays > 0
        ? clamp(input.proRateDays / input.proRateNormalDays, 0.01, 10)
        : 1;
    const ndr = clamp(input.normalDeductionRate, 0, 10_000_000) * proRate;
    const per = clamp(input.protectedEarningsRate, 0, 10_000_000) * proRate;
    const arrearsIn = input.priority
      ? clamp(input.arrearsCarriedIn, 0, 10_000_000)
      : 0;
    const shortfallIn = input.priority
      ? clamp(input.protectedShortfallIn, 0, 10_000_000)
      : 0;
    courtDue = round2(ndr + arrearsIn);
    courtProtected = round2(per + shortfallIn);
    const available = Math.max(0, netPay - courtProtected);
    deduction = round2(Math.min(courtDue, available));
    courtShortfall = round2(Math.max(0, courtDue - deduction));
    if (input.priority) {
      arrearsCarriedOut = courtShortfall;
      // Earnings below protected earnings: the protected
      // shortfall itself carries forward, raising next
      // payday's protected rate (GOV.UK worked example).
      const protectedShortfall = Math.max(0, courtProtected - netPay);
      protectedNextPayday = round2(per + protectedShortfall);
    } else {
      arrearsCarriedOut = 0;
      protectedNextPayday = round2(per);
    }
  } else {
    const { bands, divisor, topBandRule } = periodTable(
      input.regime,
      input.country,
      input.frequency,
    );
    const weeklyEquivalent = netPay / divisor;
    const first = tableDeduction(weeklyEquivalent, bands, topBandRule);
    deduction = round2(first.deduction * divisor);
    rate = first.rate;
    topBand = first.topBand;

    if (input.regime === "dea") {
      deaProtectedFloor = round2(netPay * 0.6);
      const other = clamp(input.otherDeductions, 0, 10_000_000);
      const maxAllowed = Math.max(0, netPay - other - deaProtectedFloor);
      if (deduction > maxAllowed) {
        deduction = round2(maxAllowed);
        deaFloorApplied = true;
      }
    }

    if (input.regime === "council-tax" && input.secondOrder) {
      // The second order applies to pay left after the first.
      const remaining = Math.max(0, netPay - deduction);
      const second = tableDeduction(
        remaining / divisor,
        bands,
        topBandRule,
      );
      secondDeduction = round2(second.deduction * divisor);
      secondRate = second.rate;
    }

    // Cliff edge: pay within £25 (per table period) above a
    // threshold, where crossing it jumped the whole-pay rate.
    const aboveFloor = weeklyEquivalent - first.bandFloor;
    if (
      first.bandFloor > 0 &&
      aboveFloor > 0 &&
      aboveFloor <= 25 &&
      !first.topBand
    ) {
      const atThreshold = tableDeduction(first.bandFloor, bands, topBandRule);
      const extra = round2((first.deduction - atThreshold.deduction) * divisor);
      if (extra > 0) {
        cliff = {
          threshold: round2(first.bandFloor * divisor),
          deductionAtThreshold: round2(atThreshold.deduction * divisor),
          extraDeduction: extra,
        };
      }
    }
  }

  // A deduction can never exceed the debt still owed.
  if (debt > 0 && deduction > debt) deduction = round2(debt);

  const ordersDeducting =
    (deduction > 0 ? 1 : 0) + (secondDeduction > 0 ? 1 : 0);
  const adminCharges = input.adminFee ? ordersDeducting * 1 : 0;
  const totalDeduction = round2(deduction + secondDeduction);
  const takeHome = round2(netPay - totalDeduction - adminCharges);

  // Payoff timeline at constant pay. The first order's
  // deduction clears the entered debt; admin is £1 per payday
  // a deduction is made (second order admin excluded — its
  // debt is not the one entered).
  let paydaysToClear = 0;
  let finalDeduction = 0;
  let totalAdminCharges = 0;
  let clearDate = "";
  if (debt > 0 && deduction > 0) {
    paydaysToClear = Math.ceil(debt / deduction);
    finalDeduction = round2(debt - deduction * (paydaysToClear - 1));
    totalAdminCharges = input.adminFee ? paydaysToClear : 0;
    if (input.startDate) {
      clearDate = addPeriods(input.startDate, input.frequency, paydaysToClear - 1);
    }
  }

  return {
    deduction,
    rate,
    topBand,
    secondDeduction,
    secondRate,
    totalDeduction,
    adminCharges,
    takeHome,
    cliff,
    courtDue,
    courtProtected,
    courtShortfall,
    arrearsCarriedOut,
    protectedNextPayday,
    noDeductionPossible: deduction <= 0,
    deaProtectedFloor,
    deaFloorApplied,
    paydaysToClear,
    finalDeduction,
    totalAdminCharges,
    clearDate,
  };
}
