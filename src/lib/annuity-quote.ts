/**
 * Annuity quote estimator maths — built entirely from one published
 * source: Hargreaves Lansdown's best-buy annuity table of
 * 26 November 2026 (https://www.hl.co.uk/retirement/annuities/best-buy-rates).
 *
 * IMPORTANT — these are ESTIMATES, not quotes, and the page says so
 * in plain words. A real quote depends on the provider's live
 * pricing, your health and postcode, and the options chosen. What
 * this engine does is apply the published table transparently, so a
 * visitor can see the shape of the answer — and the table itself is
 * printed on the page, which most annuity calculators do not do.
 *
 * THE TABLE (annual income per £100,000 purchase, paid monthly in
 * advance, average postcode; joint life assumes a spouse three
 * years younger):
 *
 *   Single life, level, no guarantee:        55: 7,050 · 60: 7,407 ·
 *     65: 8,177 · 70: 8,918 · 75: 10,209 · smoker at 65: 8,753
 *   Single life, level, 5-year guarantee:    7,029 · 7,384 · 8,113 ·
 *     8,805 · 9,950 · smoker 8,696
 *   Single life, RPI-linked, 5-yr guarantee: 4,504 · 4,921 · 5,632 ·
 *     6,467 · 7,712 · smoker 6,263
 *   Single life, 3% escalation, 5-yr guar.:  4,951 · 5,332 · 6,087 ·
 *     6,860 · 8,087 · smoker 6,723
 *   Joint life 50%, level, no guarantee:     6,688 · 7,073 · 7,617 ·
 *     8,247 · 9,144 · smoker 8,054
 *   Joint life 50%, 3% escalation, no guar.: 4,589 · 5,010 · 5,574 ·
 *     6,258 · 7,276 · smoker 6,048
 *
 * HOW OPTIONS ARE PRICED
 *  - Any cell of the table is used exactly as published, and ages
 *    between the published points (55–75) are interpolated in a
 *    straight line — the same treatment the drawdown calculator
 *    gives the same table. Outside 55–75 the nearest published
 *    slope is extended, capped at 50 and 85.
 *  - Options that form a published row are priced by that row.
 *    Options that combine rows (joint life with RPI escalation,
 *    say) are priced by chaining the table's own differentials at
 *    that age: the joint-life factor is the joint row divided by
 *    the single row, the escalation factor is the escalating row
 *    divided by the level row on the same guarantee basis, and the
 *    guarantee factor is the guaranteed row divided by the
 *    unguaranteed row. Chained this way, every published cell is
 *    reproduced exactly (the verify script pins this down).
 *  - Three options have NO published cell, and each is derived from
 *    the table's own differentials and LABELLED an estimate
 *    wherever it is used:
 *      · 66% and 100% joint life — no provider publishes them in
 *        the table. Derived by scaling the percentage cost of the
 *        published 50% joint-life step at the same age by
 *        survivor/50 (100% doubles it; 66% applies 1.32x it).
 *      · 10-year guarantee — only the 5-year cost is published.
 *        Derived by doubling the 5-year guarantee's percentage
 *        cost at the same age.
 *      · Smoker / enhanced uplift — published only at age 65.
 *        The age-65 uplift for the nearest matching annuity type
 *        is applied at other ages.
 *  - A partner who is not exactly three years younger (the table's
 *    basis) is allowed for by shifting the lookup along the
 *    table's own age slope by half the difference in the age gap —
 *    an estimate, labelled as such.
 *
 * Tax-free cash is taken BEFORE the rest is annuitised (the usual
 * order): up to 25% of the pot, capped by the £268,275 Lump Sum
 * Allowance across all pensions. Only the remainder buys income.
 *
 * After-tax figures reuse the shared 2026/27 income tax helpers in
 * pension-drawdown.ts (incomeTaxForRegion) — the annuity income is
 * taxed as a slice stacked on top of the State Pension and any
 * other income, exactly as a provider's PAYE deduction would bite.
 */

import {
  incomeTaxForRegion,
  DRAWDOWN_CONSTANTS,
  type TaxRegion,
} from "./pension-drawdown.ts";

export type { TaxRegion };

export const ANNUITY_QUOTE_RATES_DATE = "26 November 2026";
export const ANNUITY_QUOTE_RATES_SOURCE =
  "Hargreaves Lansdown best-buy annuity rates";

export type AnnuityLifeType = "single" | "joint";
export type AnnuityEscalationType = "level" | "esc3" | "rpi";
export type AnnuityGuaranteeYears = 0 | 5 | 10;
export type SurvivorPercent = 50 | 66 | 100;

export const ANNUITY_TABLE_AGES = [55, 60, 65, 70, 75] as const;

export interface AnnuityTableRow {
  key: string;
  label: string;
  /** Income per £100,000 at ages 55, 60, 65, 70, 75. */
  per100k: readonly number[];
  /** The same row's age-65 figure for the table's smoker profile. */
  smokerAt65: number;
}

/** The published table, exactly as printed on the page. */
export const ANNUITY_TABLE: readonly AnnuityTableRow[] = [
  {
    key: "single-level-0",
    label: "Single life, level, no guarantee",
    per100k: [7050, 7407, 8177, 8918, 10209],
    smokerAt65: 8753,
  },
  {
    key: "single-level-5",
    label: "Single life, level, 5-year guarantee",
    per100k: [7029, 7384, 8113, 8805, 9950],
    smokerAt65: 8696,
  },
  {
    key: "single-rpi-5",
    label: "Single life, RPI-linked, 5-year guarantee",
    per100k: [4504, 4921, 5632, 6467, 7712],
    smokerAt65: 6263,
  },
  {
    key: "single-esc3-5",
    label: "Single life, 3% escalation, 5-year guarantee",
    per100k: [4951, 5332, 6087, 6860, 8087],
    smokerAt65: 6723,
  },
  {
    key: "joint50-level-0",
    label: "Joint life 50%, level, no guarantee",
    per100k: [6688, 7073, 7617, 8247, 9144],
    smokerAt65: 8054,
  },
  {
    key: "joint50-esc3-0",
    label: "Joint life 50%, 3% escalation, no guarantee",
    per100k: [4589, 5010, 5574, 6258, 7276],
    smokerAt65: 6048,
  },
];

const ROW = Object.fromEntries(ANNUITY_TABLE.map((r) => [r.key, r])) as Record<
  string,
  AnnuityTableRow
>;

function round2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

/**
 * A row's income per £100,000 at an age: the published figure at a
 * published age, straight-line interpolation between points, and
 * the nearest published slope extended outside 55–75 (age clamped
 * to 50–85) — the same treatment the drawdown calculator applies.
 */
export function tableRateAt(rowKey: string, age: number): number {
  const row = ROW[rowKey];
  const ages = ANNUITY_TABLE_AGES;
  const a = Math.min(85, Math.max(50, age || 65));
  const vals = row.per100k;
  if (a <= ages[0]) {
    const slope = (vals[1] - vals[0]) / (ages[1] - ages[0]);
    return vals[0] + slope * (a - ages[0]);
  }
  if (a >= ages[ages.length - 1]) {
    const slope =
      (vals[vals.length - 1] - vals[vals.length - 2]) /
      (ages[ages.length - 1] - ages[ages.length - 2]);
    return vals[vals.length - 1] + slope * (a - ages[ages.length - 1]);
  }
  for (let i = 0; i < ages.length - 1; i++) {
    if (a >= ages[i] && a <= ages[i + 1]) {
      const t = (a - ages[i]) / (ages[i + 1] - ages[i]);
      return vals[i] + t * (vals[i + 1] - vals[i]);
    }
  }
  return vals[vals.length - 1];
}

/** The published age-65 smoker uplift for the nearest matching row. */
function smokerFactorFor(input: {
  lifeType: AnnuityLifeType;
  escalation: AnnuityEscalationType;
  guaranteeYears: AnnuityGuaranteeYears;
}): number {
  let row: AnnuityTableRow;
  if (input.escalation === "rpi") {
    row = ROW["single-rpi-5"];
  } else if (input.escalation === "esc3") {
    row = input.lifeType === "joint" ? ROW["joint50-esc3-0"] : ROW["single-esc3-5"];
  } else if (input.lifeType === "joint") {
    row = ROW["joint50-level-0"];
  } else if (input.guaranteeYears === 5) {
    row = ROW["single-level-5"];
  } else {
    row = ROW["single-level-0"];
  }
  const at65 = row.per100k[2];
  return row.smokerAt65 / at65;
}

export interface AnnuityQuoteInput {
  /** Total pension pot before any tax-free cash is taken, £. */
  pot: number;
  /** Percentage of the pot taken as tax-free cash first (0–25). */
  taxFreePercent: number;
  /** Age at purchase. */
  age: number;
  lifeType: AnnuityLifeType;
  /** Partner's age (joint life only). */
  partnerAge?: number;
  /** Share of the income that continues to the survivor (joint only). */
  survivorPercent?: SurvivorPercent;
  escalation: AnnuityEscalationType;
  guaranteeYears: AnnuityGuaranteeYears;
  /** Smoker / health (enhanced) indication. */
  enhanced: boolean;
  /** Inflation assumption, % a year — drives RPI growth and the today's-money view. */
  inflationPercent: number;
  /** State Pension, £ a year (0 = none) — stacked under the annuity for tax. */
  statePensionAnnual: number;
  /** Other taxable income, £ a year — stacked under the annuity for tax. */
  otherIncomeAnnual: number;
  /** Which UK nation's income tax bands apply. */
  taxRegion: TaxRegion;
}

export interface AnnuityQuoteResult {
  /** Tax-free cash taken before purchase, £. */
  taxFreeCash: number;
  /** What is left to buy the annuity, £. */
  purchaseAmount: number;
  /** Effective first-year income per £100,000 for the chosen options. */
  ratePer100k: number;
  /** First-year income, £ a year. */
  annualIncome: number;
  /** First-year income, £ a month (annual ÷ 12). */
  monthlyIncome: number;
  /** Tax charged on the annuity income in year one, £ (stacked slice). */
  taxOnAnnuity: number;
  /** First-year income after that tax, £ a year. */
  afterTaxAnnual: number;
  /** After-tax income, £ a month. */
  afterTaxMonthly: number;
  /** Total income received by each birthday, for birthdays after purchase. */
  totalsByAge: { age: number; total: number }[];
  /** Age at which total payments first pass the purchase amount (null = not by 100). */
  breakEvenAge: number | null;
  /** The chosen income in today's money after 20 and 30 years of inflation. */
  incomeTodayMoneyYear20: number;
  incomeTodayMoneyYear30: number;
  /** Buying a year later at today's rates: the rate gain and the year of income given up. */
  delay: {
    incomeAtOlderAge: number;
    gainPerYear: number;
    incomeForgone: number;
  };
  /** Plain-English notes on every derived (not published) figure used. */
  estimateNotes: string[];
}

interface RateBreakdown {
  ratePer100k: number;
  estimateNotes: string[];
}

/**
 * The effective rate per £100,000 for a set of options, priced from
 * the published table as described in the header. `forAge` is the
 * buyer's age; joint lookups are shifted for a partner who is not
 * three years younger (the table's basis).
 */
function rateForOptions(input: {
  age: number;
  lifeType: AnnuityLifeType;
  partnerAge?: number;
  survivorPercent?: SurvivorPercent;
  escalation: AnnuityEscalationType;
  guaranteeYears: AnnuityGuaranteeYears;
  enhanced: boolean;
}): RateBreakdown {
  const notes: string[] = [];
  const survivor: SurvivorPercent = input.survivorPercent ?? 50;

  // Joint life: the published basis is a partner three years
  // younger. A different gap shifts the lookup along the table's
  // own age slope by half the gap difference.
  let lookupAge = input.age;
  if (input.lifeType === "joint" && input.partnerAge) {
    const gap = input.age - input.partnerAge;
    if (gap !== 3) {
      lookupAge = input.age + (3 - gap) * 0.5;
      notes.push(
        "Your partner is not three years younger (the published table's basis), so the joint-life rate is shifted along the table's own age slope — an estimate.",
      );
    }
  }
  const a = lookupAge;

  const base = tableRateAt("single-level-0", a);
  const level5 = tableRateAt("single-level-5", a);
  let rate = base;

  // Joint-life factor, measured on the published joint rows: the
  // level row for level and RPI, and the joint 3% row itself for
  // 3% escalation — so every published joint cell is reproduced
  // exactly. The 100% survivor step has no published row and is
  // derived by doubling the 50% step (see header).
  if (input.lifeType === "joint") {
    const jointFactor50 = tableRateAt("joint50-level-0", a) / base;
    if (survivor !== 50) {
      // 66% and 100% have no published row: scale the published
      // 50% step's percentage cost by survivor/50 (100% doubles
      // it, exactly as before; 66% applies 1.32x it).
      rate *= 1 - (survivor / 50) * (1 - jointFactor50);
      notes.push(
        `The ${survivor}% survivor option is priced by scaling the published 50% joint-life step at this age — an estimate, as providers do not publish a ${survivor}% joint-life row in the table.`,
      );
      if (input.escalation === "esc3") {
        rate *= tableRateAt("single-esc3-5", a) / level5;
      } else if (input.escalation === "rpi") {
        rate *= tableRateAt("single-rpi-5", a) / level5;
      }
    } else if (input.escalation === "esc3") {
      rate *= tableRateAt("joint50-esc3-0", a) / base;
    } else {
      rate *= jointFactor50;
      if (input.escalation === "rpi") {
        rate *= tableRateAt("single-rpi-5", a) / level5;
      }
    }
  } else if (input.escalation === "esc3") {
    // Escalation factors are measured on the 5-year-guarantee
    // basis, the only basis where both escalating rows are
    // published, then applied to the single-life rate.
    rate *= tableRateAt("single-esc3-5", a) / level5;
  } else if (input.escalation === "rpi") {
    rate *= tableRateAt("single-rpi-5", a) / level5;
  }

  // Guarantee factor: published for 5 years (the guaranteed level
  // row over the unguaranteed one); 10 years derived from it.
  const guaranteeFactor5 = level5 / base;
  if (input.guaranteeYears === 5) {
    rate *= guaranteeFactor5;
  } else if (input.guaranteeYears === 10) {
    rate *= 1 - 2 * (1 - guaranteeFactor5);
    notes.push(
      "The 10-year guarantee is priced by doubling the published 5-year guarantee's cost at this age — an estimate, as no 10-year figure is published in the table.",
    );
  }

  if (input.enhanced) {
    rate *= smokerFactorFor(input);
    notes.push(
      "The health uplift applies the published table's age-65 smoker uplift for the nearest matching annuity type at every age — an indication only. A real enhanced quote needs your full health details and is often higher.",
    );
  }

  return { ratePer100k: round2(rate), estimateNotes: notes };
}

/** Yearly escalation of the payment itself, as a decimal. */
function paymentGrowth(input: AnnuityQuoteInput): number {
  if (input.escalation === "esc3") return 0.03;
  if (input.escalation === "rpi") return (input.inflationPercent || 0) / 100;
  return 0;
}

/** Total payments received over the first `years` years of the annuity. */
function totalOverYears(
  annualIncome: number,
  growth: number,
  years: number,
): number {
  if (years <= 0) return 0;
  if (growth === 0) return annualIncome * years;
  return annualIncome * ((Math.pow(1 + growth, years) - 1) / growth);
}

export function calculateAnnuityQuote(
  input: AnnuityQuoteInput,
): AnnuityQuoteResult {
  const pot = Math.max(0, input.pot || 0);
  const taxFreePercent = Math.min(25, Math.max(0, input.taxFreePercent || 0));
  const taxFreeCash = round2(
    Math.min(
      (pot * taxFreePercent) / 100,
      DRAWDOWN_CONSTANTS.lumpSumAllowance,
      pot,
    ),
  );
  const purchaseAmount = round2(pot - taxFreeCash);

  const { ratePer100k, estimateNotes } = rateForOptions(input);
  const annualIncome = round2((purchaseAmount / 100000) * ratePer100k);
  const monthlyIncome = round2(annualIncome / 12);

  // After-tax: the annuity taxed as a slice on top of the State
  // Pension and other income, using the shared 2026/27 helpers.
  const baseIncome =
    Math.max(0, input.statePensionAnnual || 0) +
    Math.max(0, input.otherIncomeAnnual || 0);
  const taxOnAnnuity = round2(
    incomeTaxForRegion(baseIncome + annualIncome, input.taxRegion) -
      incomeTaxForRegion(baseIncome, input.taxRegion),
  );
  const afterTaxAnnual = round2(annualIncome - taxOnAnnuity);

  const growth = paymentGrowth(input);
  const totalsByAge = [80, 85, 90, 95]
    .filter((age) => age > input.age)
    .map((age) => ({
      age,
      total: round2(totalOverYears(annualIncome, growth, age - input.age)),
    }));

  // Break-even: the age at which total payments pass the amount
  // used to buy the annuity (payments assumed to arrive evenly
  // through each year, so the crossing point is interpolated).
  let breakEvenAge: number | null = null;
  if (annualIncome > 0 && purchaseAmount > 0) {
    for (let years = 1; years <= 100 - input.age; years++) {
      const before = totalOverYears(annualIncome, growth, years - 1);
      const after = totalOverYears(annualIncome, growth, years);
      if (after >= purchaseAmount) {
        const yearPayment = after - before;
        const fraction =
          yearPayment > 0 ? (purchaseAmount - before) / yearPayment : 0;
        breakEvenAge = Math.round((input.age + years - 1 + fraction) * 10) / 10;
        break;
      }
    }
  }

  const inflation = (input.inflationPercent || 0) / 100;
  const paymentInYear = (yearsAhead: number) =>
    annualIncome * Math.pow(1 + growth, yearsAhead);
  const incomeTodayMoneyYear20 = round2(
    paymentInYear(20) / Math.pow(1 + inflation, 20),
  );
  const incomeTodayMoneyYear30 = round2(
    paymentInYear(30) / Math.pow(1 + inflation, 30),
  );

  // Cost of delay: the same purchase a year older, at today's rates.
  const olderRate = rateForOptions({ ...input, age: input.age + 1 });
  const incomeAtOlderAge = round2(
    (purchaseAmount / 100000) * olderRate.ratePer100k,
  );

  return {
    taxFreeCash,
    purchaseAmount,
    ratePer100k,
    annualIncome,
    monthlyIncome,
    taxOnAnnuity,
    afterTaxAnnual,
    afterTaxMonthly: round2(afterTaxAnnual / 12),
    totalsByAge,
    breakEvenAge,
    incomeTodayMoneyYear20,
    incomeTodayMoneyYear30,
    delay: {
      incomeAtOlderAge,
      gainPerYear: round2(incomeAtOlderAge - annualIncome),
      incomeForgone: annualIncome,
    },
    estimateNotes,
  };
}
