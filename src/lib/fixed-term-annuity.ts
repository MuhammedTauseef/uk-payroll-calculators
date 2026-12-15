/**
 * Fixed-term annuity estimator maths.
 *
 * IMPORTANT — these are ESTIMATES from a transparent model, not
 * provider quotes, and the page says so in plain words. No UK
 * provider publishes a fixed-term annuity rate table we can anchor
 * to (checked December 2026: MoneyHelper, Standard Life, Legal &
 * General and Age Partnership describe the product but publish no
 * comparison rates), so this calculator does NOT invent one.
 * Instead it models the product the way it is actually priced:
 *
 *   amount used = present value of the guaranteed income over the
 *                 term + present value of the guaranteed maturity
 *                 value at the end of the term
 *
 * solved for the income, at a stated assumed interest rate. The
 * default assumption is 4.5% a year — below the roughly 5.6%
 * 15-year gilt yield recorded in late October 2026 (see
 * src/lib/annuity.ts), because a provider prices in expenses,
 * capital costs and margin, and the income is guaranteed even if
 * the buyer dies during the term on most plans. The visitor can
 * change the assumption between 2% and 6% and watch the income
 * move; that sensitivity is the honest answer to "what rate will
 * I get?" — only a provider quote can say.
 *
 * The lifetime-annuity comparison uses this site's December 2026
 * anchored rate table (src/lib/annuity.ts: Hargreaves Lansdown
 * best-buy examples generated 10 December 2026, corroborated by
 * MoneyHelper data correct at 14 December 2026, £8,176 a year per
 * £100,000 at 65, single life, level).
 *
 * Tax-free cash is taken BEFORE the rest buys the plan (the usual
 * order): up to 25% of the pot can normally be taken tax-free,
 * subject to the £268,275 Lump Sum Allowance. The maturity value
 * is expressed as a percentage of the amount used to buy the
 * plan, which is how the choice is presented by providers: a
 * higher guaranteed maturity value means a lower income, and a
 * 0% maturity value means the highest income and nothing back.
 */

import { annuityBaseRatePer100k } from "@/lib/annuity";

/** Default modelling assumption, % a year. Not a provider rate. */
export const FIXED_TERM_DEFAULT_INTEREST_PERCENT = 4.5;
export const FIXED_TERM_MIN_INTEREST_PERCENT = 2;
export const FIXED_TERM_MAX_INTEREST_PERCENT = 6;
export const FIXED_TERM_MIN_YEARS = 3;
export const FIXED_TERM_MAX_YEARS = 25;

export interface FixedTermAnnuityInput {
  /** Total pension pot before any tax-free cash is taken, £. */
  pot: number;
  /** Percentage of the pot taken as tax-free cash first (usually 25). */
  taxFreePercent: number;
  /** Age at purchase, used only for the lifetime comparison. */
  age: number;
  /** Term in years, 3–25. */
  termYears: number;
  /** Guaranteed maturity value as % of the amount used, 0–100. */
  maturityPercent: number;
  /** Assumed interest rate, % a year — a modelling assumption. */
  interestPercent: number;
}

export interface FixedTermAnnuityResult {
  taxFreeCash: number;
  /** What is left to buy the plan, £. */
  amountUsed: number;
  /** Guaranteed maturity value at the end of the term, £. */
  maturityValue: number;
  /** Estimated guaranteed income a year during the term, £. */
  annualIncome: number;
  monthlyIncome: number;
  /** Total income paid over the whole term, £. */
  totalIncomeOverTerm: number;
  /** Income + maturity value, £ — against the amount used. */
  totalBack: number;
  /** Age when the term ends and the maturity value is paid. */
  ageAtMaturity: number;
  /** Lifetime annuity income the same amount would buy, £ a year. */
  lifetimeAnnualIncome: number;
  /** Lifetime income total over the same term, for comparison. */
  lifetimeTotalOverTerm: number;
}

function round2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

function positive(n: number | undefined): number {
  if (!n || Number.isNaN(n)) return 0;
  return Math.max(0, n);
}

export function calculateFixedTermAnnuity(
  input: FixedTermAnnuityInput,
): FixedTermAnnuityResult {
  const pot = positive(input.pot);
  const taxFreePercent = Math.min(100, Math.max(0, input.taxFreePercent || 0));
  const termYears = Math.min(
    FIXED_TERM_MAX_YEARS,
    Math.max(FIXED_TERM_MIN_YEARS, Math.floor(input.termYears) || 10),
  );
  const maturityPercent = Math.min(
    100,
    Math.max(0, input.maturityPercent || 0),
  );
  const interestPercent = Math.min(
    FIXED_TERM_MAX_INTEREST_PERCENT,
    Math.max(
      FIXED_TERM_MIN_INTEREST_PERCENT,
      input.interestPercent || FIXED_TERM_DEFAULT_INTEREST_PERCENT,
    ),
  );
  const i = interestPercent / 100;

  // Tax-free cash comes off FIRST; only the remainder buys the plan.
  const taxFreeCash = round2((pot * taxFreePercent) / 100);
  const amountUsed = round2(pot - taxFreeCash);
  const maturityValue = round2((amountUsed * maturityPercent) / 100);

  // Solve amountUsed = income × a-angle-term + maturityValue discounted.
  const annuityFactor = (1 - Math.pow(1 + i, -termYears)) / i;
  const maturityPresentValue = maturityValue * Math.pow(1 + i, -termYears);
  const annualIncome = round2(
    Math.max(0, amountUsed - maturityPresentValue) / annuityFactor,
  );

  const lifetimeRatePer100k = annuityBaseRatePer100k(input.age);
  const lifetimeAnnualIncome = round2(
    (amountUsed / 100000) * lifetimeRatePer100k,
  );

  return {
    taxFreeCash,
    amountUsed,
    maturityValue,
    annualIncome,
    monthlyIncome: round2(annualIncome / 12),
    totalIncomeOverTerm: round2(annualIncome * termYears),
    totalBack: round2(annualIncome * termYears + maturityValue),
    ageAtMaturity: Math.floor(input.age || 65) + termYears,
    lifetimeAnnualIncome,
    lifetimeTotalOverTerm: round2(lifetimeAnnualIncome * termYears),
  };
}
