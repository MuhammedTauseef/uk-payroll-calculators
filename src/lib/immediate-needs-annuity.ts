/**
 * Immediate needs annuity (care fees annuity) estimator maths.
 *
 * IMPORTANT — these are ESTIMATES, not quotes, and the page says so
 * in plain words. An immediate needs annuity is individually
 * underwritten: the insurer medically assesses the person who needs
 * care and prices the plan on their health and life expectancy, so
 * no two real quotes match and a calculator can only show the shape
 * of the answer from published example prices. What this calculator
 * does is apply a transparent, published-here price table — the
 * lump sum a provider's published examples ask for £20,000 a year
 * of income — so a visitor can check every figure.
 *
 * RATE BASIS — checked 9 December 2026. Published example prices
 * for an immediate needs annuity paying £20,000 a year, from
 * MoneyWeek, "What is a care fees annuity and how much does it
 * cost?", 19 February 2026, using example figures produced by an
 * annuity provider in April 2025:
 *
 *   Age    Level income    Income rising 5% a year
 *   75     £99,202         £115,942
 *   80     £92,984         £106,979
 *   85     £81,762         £91,928
 *   90     £66,576         £72,817
 *
 * The multiples below are those lump sums divided by £20,000 —
 * the lump sum needed for each £1 a year of starting income:
 *
 *   Age    Level    Rising 5%
 *   75     4.9601   5.7971
 *   80     4.6492   5.3490 (5.34895)
 *   85     4.0881   4.5964
 *   90     3.3288   3.6409 (3.64085)
 *
 * The same MoneyWeek guide gives the market's own rule of thumb:
 * the lump sum is roughly three to four times the yearly income
 * the plan pays. The anchors sit inside that range at the older
 * ages and just above it at 75, which is the expected shape — the
 * younger the buyer, the longer the insurer expects to pay.
 *
 * What the table deliberately does NOT do:
 *   - No health adjustment. The published examples are one
 *     provider's illustration for the health profile it assumed.
 *     Real underwriting usually makes the plan CHEAPER for a
 *     person in poor health (the insurer expects to pay for a
 *     shorter time) — a personal quote can be well below these
 *     estimates, and is occasionally above them.
 *   - No RPI-linked escalation. Plans can rise with inflation
 *     instead of a fixed 5%, but no published example table was
 *     available to anchor it, so it is not modelled rather than
 *     invented. The page says so.
 *   - No capital protection. The option that returns part of the
 *     lump sum on early death is priced per person and is not
 *     modelled.
 *
 * The projection over a chosen number of years grows care fees at
 * 5% a year in both escalation cases — fees rising is a fact of
 * the care market, not a feature of the plan — and grows the
 * annuity income at 0% (level) or 5% (rising) to match the plan
 * chosen. The self-funding comparison divides the lump sum by the
 * yearly shortfall and ignores interest and investment growth on
 * money not yet spent; the page states that simplification.
 *
 * Rates labelled: illustrative, provider example prices,
 * April 2025 (published by MoneyWeek, February 2026). Care annuity
 * prices move with annuity rates and the buyer's health, so this
 * table is re-checked against published examples when they drift.
 */

export type InaEscalation = "level" | "rising5";

/** The yearly income the published examples price, £. */
export const INA_EXAMPLE_INCOME = 20000;

/**
 * Anchor ages and the lump sum the published provider examples ask
 * for INA_EXAMPLE_INCOME a year of starting income.
 */
export const INA_RATE_ANCHORS: readonly {
  age: number;
  level: number;
  rising5: number;
}[] = [
  { age: 75, level: 99202, rising5: 115942 },
  { age: 80, level: 92984, rising5: 106979 },
  { age: 85, level: 81762, rising5: 91928 },
  { age: 90, level: 66576, rising5: 72817 },
];

/** Assumed yearly rise in care fees used by the projection, %. */
export const INA_FEE_INFLATION_PERCENT = 5;

export interface InaInput {
  /** Age of the person who needs care, at purchase. Anchored 75–90. */
  age: number;
  /** Lump sum available to buy the plan, £. */
  lumpSum: number;
  /** Care fees per month, £. */
  monthlyCareCost: number;
  /** Other income per month (pensions, benefits), £. */
  monthlyOtherIncome: number;
  escalation: InaEscalation;
  /** Years of care to project over. */
  years: number;
}

export interface InaResult {
  /** Lump sum needed for each £1 a year of starting income. */
  multiple: number;
  /** Estimated starting income a year the lump sum buys, £. */
  annualIncome: number;
  /** Estimated starting income a month, £. */
  monthlyIncome: number;
  /** Care fees a year, £. */
  annualCareCost: number;
  /** Other income a year, £. */
  annualOtherIncome: number;
  /** Monthly shortfall the annuity is usually bought to cover, £ (never below 0). */
  monthlyGap: number;
  /** Yearly shortfall, £. */
  annualGap: number;
  /** Lump sum needed to cover the whole shortfall for life, £. */
  lumpSumNeeded: number;
  /** Extra lump sum needed beyond the one entered, £ (0 when the lump sum covers the gap). */
  extraLumpSumNeeded: number;
  /** Lump sum left over after covering the gap, £ (0 when there is a shortfall). */
  spareLumpSum: number;
  /** Starting income minus the shortfall, per month: positive = covered with room, negative = still to find. */
  monthlySurplus: number;
  /** Total annuity income over the projection years, £ (income grows at the plan's escalation). */
  totalAnnuityOverYears: number;
  /** Total care fees over the projection years, £ (fees grow at INA_FEE_INFLATION_PERCENT). */
  totalFeesOverYears: number;
  /** Total shortfall over the projection years after other income, £. */
  totalGapOverYears: number;
  /** Years the lump sum alone lasts paying the yearly shortfall, ignoring interest (Infinity when there is no shortfall). */
  selfFundingYears: number;
}

function round2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

function positive(n: number | undefined): number {
  if (!n || Number.isNaN(n)) return 0;
  return Math.max(0, n);
}

/**
 * The lump sum needed for each £1 a year of starting income at an
 * age: the anchor value at an anchor age, linearly interpolated
 * between anchors, clamped to the 75 and 90 anchors outside that
 * range.
 */
export function inaMultiplePerPound(
  age: number,
  escalation: InaEscalation,
): number {
  const anchors = INA_RATE_ANCHORS;
  const a = Math.min(
    anchors[anchors.length - 1].age,
    Math.max(anchors[0].age, Math.floor(age) || anchors[0].age),
  );
  const pick = (row: { level: number; rising5: number }) =>
    (escalation === "rising5" ? row.rising5 : row.level) / INA_EXAMPLE_INCOME;
  for (let i = 0; i < anchors.length; i++) {
    if (a === anchors[i].age) return pick(anchors[i]);
    if (a < anchors[i].age) {
      const lo = anchors[i - 1];
      const hi = anchors[i];
      const t = (a - lo.age) / (hi.age - lo.age);
      return pick(lo) + t * (pick(hi) - pick(lo));
    }
  }
  return pick(anchors[anchors.length - 1]);
}

/** The lump sum the published examples ask for a given yearly starting income. */
export function inaLumpSumForIncome(
  annualIncome: number,
  age: number,
  escalation: InaEscalation,
): number {
  return round2(positive(annualIncome) * inaMultiplePerPound(age, escalation));
}

/** The starting yearly income a lump sum buys on the published examples. */
export function inaIncomeForLumpSum(
  lumpSum: number,
  age: number,
  escalation: InaEscalation,
): number {
  return round2(positive(lumpSum) / inaMultiplePerPound(age, escalation));
}

export function calculateImmediateNeedsAnnuity(input: InaInput): InaResult {
  const lumpSum = positive(input.lumpSum);
  const monthlyCareCost = positive(input.monthlyCareCost);
  const monthlyOtherIncome = positive(input.monthlyOtherIncome);
  const years = Math.max(1, Math.floor(input.years) || 1);

  const multiple = inaMultiplePerPound(input.age, input.escalation);
  const annualIncome = round2(lumpSum / multiple);
  const monthlyIncome = round2(annualIncome / 12);

  const annualCareCost = round2(monthlyCareCost * 12);
  const annualOtherIncome = round2(monthlyOtherIncome * 12);
  const monthlyGap = round2(Math.max(0, monthlyCareCost - monthlyOtherIncome));
  const annualGap = round2(monthlyGap * 12);

  const lumpSumNeeded = round2(annualGap * multiple);
  const extraLumpSumNeeded = round2(Math.max(0, lumpSumNeeded - lumpSum));
  const spareLumpSum = round2(Math.max(0, lumpSum - lumpSumNeeded));
  const monthlySurplus = round2(monthlyIncome - monthlyGap);

  // Projection: the annuity income grows at the plan's escalation
  // (0% level, 5% rising); care fees grow at 5% a year either way;
  // other income is held flat, which the page states.
  const incomeGrowth = input.escalation === "rising5" ? 0.05 : 0;
  const feeGrowth = INA_FEE_INFLATION_PERCENT / 100;
  let totalAnnuity = 0;
  let totalFees = 0;
  for (let y = 0; y < years; y++) {
    totalAnnuity += annualIncome * Math.pow(1 + incomeGrowth, y);
    totalFees += annualCareCost * Math.pow(1 + feeGrowth, y);
  }
  const totalGap = Math.max(0, totalFees - annualOtherIncome * years);

  const selfFundingYears =
    annualGap > 0 ? round2(lumpSum / annualGap) : Number.POSITIVE_INFINITY;

  return {
    multiple: round2(multiple * 10000) / 10000,
    annualIncome,
    monthlyIncome,
    annualCareCost,
    annualOtherIncome,
    monthlyGap,
    annualGap,
    lumpSumNeeded,
    extraLumpSumNeeded,
    spareLumpSum,
    monthlySurplus,
    totalAnnuityOverYears: round2(totalAnnuity),
    totalFeesOverYears: round2(totalFees),
    totalGapOverYears: round2(totalGap),
    selfFundingYears,
  };
}
