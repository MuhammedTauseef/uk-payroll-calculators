/**
 * UK pension drawdown calculator maths — 2026/27 rules.
 *
 * Model:
 *  - Two ways of taking tax-free cash, chosen by the user:
 *      "pcls"  — flexi-access drawdown: a tax-free lump sum at the
 *                start (up to 25% of the pot, capped by the Lump Sum
 *                Allowance of £268,275), then every withdrawal is
 *                fully taxable.
 *      "ufpls" — every withdrawal is 25% tax-free and 75% taxable
 *                until the Lump Sum Allowance is used up.
 *  - Withdrawals are taken at the start of each year. The pot then
 *    grows at the expected return, less the annual charges.
 *  - Income tax is worked out band by band for every year, with the
 *    withdrawal stacked on top of the State Pension and other income:
 *      England, Wales & NI 2026/27 — personal allowance £12,570
 *        (tapered £1 per £2 of income over £100,000), 20% to £50,270,
 *        40% to £125,140, 45% above. Identical in 2025/26 and frozen
 *        until April 2031, so the same bands are held for the whole
 *        projection.
 *      Scotland 2026/27 — same personal allowance and taper, then
 *        19% starter, 20% basic, 21% intermediate, 42% higher, 45%
 *        advanced, 48% top (thresholds per the Scottish Rate
 *        Resolution 2026/27).
 *  - Withdrawals and the State Pension rise with inflation each year
 *    when index-linking is on. Every year row also carries the same
 *    figures in today's money (deflated by that year's inflation
 *    factor), which is the default view.
 *  - The Monte Carlo run repeats the same engine with yearly returns
 *    drawn from a normal distribution around the expected return, so
 *    the "plans that lasted" share is comparable with the headline
 *    projection. It is an illustration of spread, not a probability
 *    about the real world.
 */

export type TaxRegion = "rUK" | "scotland";
export type TaxFreeMode = "pcls" | "ufpls";

export interface DrawdownInput {
  /** Age at the start of the plan. */
  currentAge: number;
  /** Pension pot at the start, £. */
  pot: number;
  /** How tax-free cash is taken: lump sum first, or 25% of each payment. */
  taxFreeMode: TaxFreeMode;
  /** Tax-free lump sum taken immediately in "pcls" mode, £. */
  taxFreeCashNow: number;
  /** Gross withdrawal wanted each year, in today's money, £. */
  annualWithdrawal: number;
  /** Rise withdrawals with inflation each year. */
  indexWithdrawals: boolean;
  /** Expected average investment return, % a year (before charges). */
  growthPercent: number;
  /** Annual charges, % of the pot a year. */
  chargesPercent: number;
  /** Inflation, % a year. */
  inflationPercent: number;
  /** State Pension, £ a year in today's money (0 = none). */
  statePensionAnnual: number;
  /** Age the State Pension starts. */
  statePensionAge: number;
  /** Other taxable income, £ a year in today's money. */
  otherIncomeAnnual: number;
  /** Age the plan must last to. */
  planToAge: number;
  /** Which UK nation's income tax bands apply. */
  taxRegion: TaxRegion;
}

export interface DrawdownYear {
  age: number;
  potStart: number;
  withdrawal: number;
  taxFreePart: number;
  taxablePart: number;
  statePension: number;
  otherIncome: number;
  tax: number;
  potEnd: number;
  /** The same year's figures in today's money (inflation-deflated). */
  withdrawalReal: number;
  taxFreeReal: number;
  taxReal: number;
  potEndReal: number;
  /** Highest income tax rate that year's total income reaches, %. */
  topBandPercent: number;
  /** True when the pot could not pay the full withdrawal this year. */
  shortfall: boolean;
}

export interface DrawdownResult {
  years: DrawdownYear[];
  /** Age at which the pot runs out, or null if it lasts to planToAge. */
  depletionAge: number | null;
  totalWithdrawn: number;
  totalTax: number;
  totalTaxFree: number;
  /** Lifetime totals in today's money. */
  totalWithdrawnReal: number;
  totalTaxReal: number;
  potAtPlanAge: number;
  /** Pot at plan age in today's money. */
  potAtPlanAgeReal: number;
  lastsToPlanAge: boolean;
  /** Taxable part of the first year's withdrawal (£0 if none). */
  firstYearTaxableWithdrawal: number;
}

export const DRAWDOWN_CONSTANTS = {
  lumpSumAllowance: 268275,
  personalAllowance: 12570,
  basicRateLimit: 50270,
  additionalRateThreshold: 125140,
  /** Full new State Pension 2026/27: £241.30 a week × 52. */
  fullNewStatePension: 12547.6,
} as const;

function round2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

function taperedAllowance(totalIncome: number): number {
  let allowance: number = DRAWDOWN_CONSTANTS.personalAllowance;
  if (totalIncome > 100000) {
    allowance = Math.max(0, allowance - (totalIncome - 100000) / 2);
  }
  return allowance;
}

/** 2026/27 income tax (England, Wales & Northern Ireland) on a total income. */
export function incomeTax2026(totalIncome: number): number {
  const income = Math.max(0, totalIncome || 0);
  const allowance = taperedAllowance(income);
  const basicTop = DRAWDOWN_CONSTANTS.basicRateLimit;
  const addTop = DRAWDOWN_CONSTANTS.additionalRateThreshold;
  let tax = 0;
  const basicBand = Math.max(0, Math.min(income, basicTop) - allowance);
  tax += basicBand * 0.2;
  const higherBand = Math.max(0, Math.min(income, addTop) - basicTop);
  tax += higherBand * 0.4;
  const additionalBand = Math.max(0, income - addTop);
  tax += additionalBand * 0.45;
  return round2(tax);
}

/**
 * 2026/27 Scottish income tax on a total income. Band widths above the
 * personal allowance per the Scottish Rate Resolution 2026/27: starter
 * 19% on the first £3,967, basic 20% to £16,956, intermediate 21% to
 * £31,092, higher 42% to £62,430, advanced 45% up to a total income of
 * £125,140, top 48% above that.
 */
export function scottishIncomeTax2026(totalIncome: number): number {
  const income = Math.max(0, totalIncome || 0);
  const allowance = taperedAllowance(income);
  const taxable = Math.max(0, income - allowance);
  const bands: { width: number; rate: number }[] = [
    { width: 3967, rate: 0.19 },
    { width: 16956 - 3967, rate: 0.2 },
    { width: 31092 - 16956, rate: 0.21 },
    { width: 62430 - 31092, rate: 0.42 },
    {
      width: Math.max(0, 125140 - allowance - 62430),
      rate: 0.45,
    },
    { width: Number.POSITIVE_INFINITY, rate: 0.48 },
  ];
  let tax = 0;
  let remaining = taxable;
  for (const band of bands) {
    if (remaining <= 0) break;
    const inBand = Math.min(remaining, band.width);
    tax += inBand * band.rate;
    remaining -= inBand;
  }
  return round2(tax);
}

export function incomeTaxForRegion(totalIncome: number, region: TaxRegion): number {
  return region === "scotland"
    ? scottishIncomeTax2026(totalIncome)
    : incomeTax2026(totalIncome);
}

/** The marginal tax rate on the next £100 of income, as a percentage. */
export function marginalRatePercent(totalIncome: number, region: TaxRegion): number {
  const income = Math.max(0, totalIncome || 0);
  const extra = incomeTaxForRegion(income + 100, region) - incomeTaxForRegion(income, region);
  return Math.round(extra);
}

export interface EfficientWithdrawal {
  /** Gross yearly withdrawal (today's money) that fills the band. */
  grossWithdrawal: number;
  /** Total-income ceiling of the band being filled. */
  bandLimit: number;
  /** True when the calculation assumes the State Pension is being paid. */
  includesStatePension: boolean;
}

/**
 * The "fill the band" withdrawal: the gross yearly withdrawal that
 * takes total income exactly to the top of the basic-rate band
 * (£50,270 in England, Wales & NI) or the top of Scotland's 21%
 * intermediate band (£43,662) — in a year when the State Pension and
 * other income are already being received. Every pound above it is
 * taxed at the next rate up (40%, or 42% in Scotland). In UFPLS mode
 * the withdrawal is grossed up because only 75% of it is taxable
 * (while the Lump Sum Allowance lasts).
 */
export function efficientWithdrawal(input: DrawdownInput): EfficientWithdrawal {
  const bandLimit = input.taxRegion === "scotland" ? 43662 : 50270;
  const statePension = Math.max(0, input.statePensionAnnual || 0);
  const other = Math.max(0, input.otherIncomeAnnual || 0);
  const taxableRoom = Math.max(0, bandLimit - statePension - other);
  const gross =
    input.taxFreeMode === "ufpls" ? taxableRoom / 0.75 : taxableRoom;
  return {
    grossWithdrawal: round2(gross),
    bandLimit,
    includesStatePension: statePension > 0,
  };
}

interface EngineOptions {
  /** Per-year growth rates (decimals); falls back to the flat rate. */
  yearlyReturns?: number[];
}

function runEngine(input: DrawdownInput, options: EngineOptions = {}): DrawdownResult {
  const years: DrawdownYear[] = [];
  const inflation = (input.inflationPercent || 0) / 100;
  const flatGrowth = (input.growthPercent || 0) / 100;
  const charges = Math.max(0, (input.chargesPercent || 0) / 100);

  let pot = Math.max(0, input.pot || 0);
  // PCLS mode: the lump sum comes off the pot at the start, capped at
  // 25% of the pot and at the Lump Sum Allowance. In UFPLS mode there
  // is no upfront lump sum — the tax-free part rides on each payment.
  const lumpNow =
    input.taxFreeMode === "pcls"
      ? Math.min(
          Math.max(0, input.taxFreeCashNow || 0),
          pot * 0.25,
          DRAWDOWN_CONSTANTS.lumpSumAllowance,
          pot,
        )
      : 0;
  pot -= lumpNow;
  let taxFreeUsed = lumpNow;

  let totalWithdrawn = 0;
  let totalTax = 0;
  let totalTaxFree = lumpNow;
  let totalWithdrawnReal = 0;
  let totalTaxReal = 0;
  let depletionAge: number | null = null;
  let firstYearTaxableWithdrawal = 0;

  const totalYears = Math.max(0, input.planToAge - input.currentAge);

  for (let i = 0; i < totalYears; i++) {
    const age = input.currentAge + i;
    const inflFactor = Math.pow(1 + inflation, i);
    const wanted = input.indexWithdrawals
      ? (input.annualWithdrawal || 0) * inflFactor
      : input.annualWithdrawal || 0;
    const statePension =
      age >= input.statePensionAge
        ? (input.statePensionAnnual || 0) * inflFactor
        : 0;
    const otherIncome = (input.otherIncomeAnnual || 0) * inflFactor;

    const potStart = pot;
    const withdrawal = Math.min(wanted, pot);
    const shortfall = withdrawal < wanted - 0.005 && wanted > 0;

    let taxFreePart = 0;
    if (input.taxFreeMode === "ufpls") {
      // UFPLS: 25% tax-free until the Lump Sum Allowance runs out.
      const taxFreeRoom = Math.max(0, DRAWDOWN_CONSTANTS.lumpSumAllowance - taxFreeUsed);
      taxFreePart = Math.min(withdrawal * 0.25, taxFreeRoom);
      taxFreeUsed += taxFreePart;
    }
    const taxablePart = withdrawal - taxFreePart;
    if (i === 0) firstYearTaxableWithdrawal = taxablePart;

    const totalIncome = taxablePart + statePension + otherIncome;
    const tax = incomeTaxForRegion(totalIncome, input.taxRegion);
    const topBandPercent = marginalRatePercent(totalIncome, input.taxRegion);

    pot = pot - withdrawal;
    const growth = options.yearlyReturns ? options.yearlyReturns[i] ?? flatGrowth : flatGrowth;
    pot = pot * (1 + growth) * (1 - charges);
    if (pot < 0.005) pot = 0;

    years.push({
      age,
      potStart: round2(potStart),
      withdrawal: round2(withdrawal),
      taxFreePart: round2(taxFreePart),
      taxablePart: round2(taxablePart),
      statePension: round2(statePension),
      otherIncome: round2(otherIncome),
      tax,
      potEnd: round2(pot),
      withdrawalReal: round2(withdrawal / inflFactor),
      taxFreeReal: round2(taxFreePart / inflFactor),
      taxReal: round2(tax / inflFactor),
      potEndReal: round2(pot / inflFactor),
      topBandPercent,
      shortfall,
    });
    totalWithdrawn += withdrawal;
    totalTax += tax;
    totalTaxFree += taxFreePart;
    totalWithdrawnReal += withdrawal / inflFactor;
    totalTaxReal += tax / inflFactor;

    if (pot <= 0 && depletionAge === null) {
      depletionAge = age + 1;
      // Keep looping so later years show the State Pension still arriving.
      if (wanted <= 0) break;
    }
    if (pot <= 0 && statePension <= 0 && otherIncome <= 0 && i > 0 && withdrawal <= 0) break;
  }

  const finalFactor = Math.pow(1 + inflation, Math.max(0, totalYears - 1));
  const lasts = depletionAge === null;
  return {
    years,
    depletionAge,
    totalWithdrawn: round2(totalWithdrawn),
    totalTax: round2(totalTax),
    totalTaxFree: round2(totalTaxFree),
    totalWithdrawnReal: round2(totalWithdrawnReal),
    totalTaxReal: round2(totalTaxReal),
    potAtPlanAge: round2(pot),
    potAtPlanAgeReal: round2(pot / finalFactor),
    lastsToPlanAge: lasts,
    firstYearTaxableWithdrawal: round2(firstYearTaxableWithdrawal),
  };
}

export function calculateDrawdown(input: DrawdownInput): DrawdownResult {
  return runEngine(input);
}

/**
 * The largest annual withdrawal (today's money) that makes the pot
 * last exactly to planToAge, found by bisection on the same engine.
 */
export function sustainableWithdrawal(input: DrawdownInput): number {
  let lo = 0;
  let hi = Math.max(input.pot, input.annualWithdrawal * 2, 1000);
  for (let n = 0; n < 60; n++) {
    const mid = (lo + hi) / 2;
    const res = runEngine({ ...input, annualWithdrawal: mid });
    if (res.lastsToPlanAge) {
      lo = mid;
    } else {
      hi = mid;
    }
    if (hi - lo < 10) break;
  }
  return round2(lo);
}

export interface StressTestResult {
  /** A 20% market fall in the first year, then the expected return. */
  fallInYearOne: DrawdownResult;
  /** Returns 2 percentage points lower than expected, every year. */
  lowerReturns: DrawdownResult;
}

/** The two deterministic stress tests shown next to the main result. */
export function stressTestDrawdown(input: DrawdownInput): StressTestResult {
  const totalYears = Math.max(1, input.planToAge - input.currentAge);
  const flatGrowth = (input.growthPercent || 0) / 100;
  const fallReturns: number[] = [];
  for (let i = 0; i < totalYears; i++) {
    fallReturns.push(i === 0 ? -0.2 : flatGrowth);
  }
  return {
    fallInYearOne: runEngine(input, { yearlyReturns: fallReturns }),
    lowerReturns: runEngine({
      ...input,
      growthPercent: (input.growthPercent || 0) - 2,
    }),
  };
}

/**
 * Annuity comparison on the same money. Rates are Hargreaves
 * Lansdown's published best-buy table of 26 November 2026: the yearly
 * income a £100,000 purchase buys, single life, level payments, no
 * guarantee, paid monthly in advance. Ages between the published
 * points are interpolated in a straight line; ages outside 55–75 use
 * the nearest published slope, capped at 85.
 */
export const ANNUITY_RATES_DATE = "26 November 2026";
export const ANNUITY_RATES_PER_100K: { age: number; income: number }[] = [
  { age: 55, income: 7050 },
  { age: 60, income: 7407 },
  { age: 65, income: 8177 },
  { age: 70, income: 8918 },
  { age: 75, income: 10209 },
];

export function annuityIncomeFor(purchaseAmount: number, age: number): number {
  const pts = ANNUITY_RATES_PER_100K;
  const clampedAge = Math.min(85, Math.max(50, age || 65));
  let per100k: number;
  if (clampedAge <= pts[0].age) {
    const slope = (pts[1].income - pts[0].income) / (pts[1].age - pts[0].age);
    per100k = pts[0].income + slope * (clampedAge - pts[0].age);
  } else if (clampedAge >= pts[pts.length - 1].age) {
    const last = pts[pts.length - 1];
    const prev = pts[pts.length - 2];
    const slope = (last.income - prev.income) / (last.age - prev.age);
    per100k = last.income + slope * (clampedAge - last.age);
  } else {
    per100k = pts[pts.length - 1].income;
    for (let i = 0; i < pts.length - 1; i++) {
      if (clampedAge >= pts[i].age && clampedAge <= pts[i + 1].age) {
        const t = (clampedAge - pts[i].age) / (pts[i + 1].age - pts[i].age);
        per100k = pts[i].income + t * (pts[i + 1].income - pts[i].income);
        break;
      }
    }
  }
  return round2(((purchaseAmount || 0) / 100000) * per100k);
}

/** Deterministic PRNG so every visitor sees the same simulation for the same inputs. */
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function normalRandom(rand: () => number): number {
  // Box–Muller.
  let u = 0;
  let v = 0;
  while (u === 0) u = rand();
  while (v === 0) v = rand();
  return Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
}

export interface MonteCarloResult {
  runs: number;
  lastedCount: number;
  lastedPercent: number;
  medianPotAtPlanAge: number;
}

/**
 * Repeat the plan across `runs` simulated market paths: each year's
 * return is drawn from a normal distribution centred on the expected
 * return with the given standard deviation (default 10%).
 */
export function monteCarloDrawdown(
  input: DrawdownInput,
  runs = 500,
  volatilityPercent = 10,
): MonteCarloResult {
  const totalYears = Math.max(1, input.planToAge - input.currentAge);
  const mean = (input.growthPercent || 0) / 100;
  const sd = volatilityPercent / 100;
  const rand = mulberry32(20261119);
  let lasted = 0;
  const endPots: number[] = [];

  for (let r = 0; r < runs; r++) {
    const yearlyReturns: number[] = [];
    for (let i = 0; i < totalYears; i++) {
      yearlyReturns.push(mean + normalRandom(rand) * sd);
    }
    const res = runEngine(input, { yearlyReturns });
    if (res.lastsToPlanAge) lasted++;
    endPots.push(res.potAtPlanAge);
  }
  endPots.sort((a, b) => a - b);
  const median = endPots[Math.floor(endPots.length / 2)] ?? 0;
  return {
    runs,
    lastedCount: lasted,
    lastedPercent: Math.round((lasted / runs) * 1000) / 10,
    medianPotAtPlanAge: round2(median),
  };
}
