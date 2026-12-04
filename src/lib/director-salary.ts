import { calculateCorporationTax } from "./corporation-tax.ts";
import { employeeNiFor, personalAllowanceFor } from "./takehome.ts";
import type { StudentLoanPlanId } from "./student-loan.ts";

/**
 * Director salary & dividends — the profit-first calculation,
 * UK 2025/26 and 2026/27.
 *
 * The question this engine answers is the one the Dividend Tax
 * Calculator cannot: not "what is the tax on a salary and
 * dividends I already have?" but "given my company's PROFIT,
 * what salary should I take, and what do I keep?" The whole loop
 * runs for each candidate salary:
 *
 *   company profit
 *   − director's salary (per director × number of directors)
 *   − employer NI on it (15% over the £5,000 Secondary
 *     Threshold, less any Employment Allowance the company can
 *     actually claim)
 *   − employer pension contributions
 *   = taxable profit → Corporation Tax (calculateCorporationTax
 *     — 19% small profits, 25% main rate, Marginal Relief 3/200
 *     between, limits divided by associated companies + 1)
 *   = distributable profit, taken in full as dividends
 *
 * and then the personal side, stacked the way HMRC stacks it —
 * the same order calculateDividendTax in dividend-tax.ts uses,
 * so the two engines agree to the penny on shared cases:
 *   1. One Personal Allowance on the TOTAL income (salary +
 *      other income + dividends), tapered over £100,000.
 *   2. The allowance is set against non-dividend income first;
 *      dividends, the top slice, take what is left.
 *   3. Non-dividend income fills the bands first — at the
 *      England, Wales & NI salary rates, or at Scotland's six
 *      rates when the region is Scotland (dividend tax is not
 *      devolved; the salary under the dividends is).
 *   4. The £500 dividend allowance sits INSIDE the UK bands
 *      (0%, but it uses band room), then dividends are charged
 *      slice by slice at the year's dividend rates.
 *   5. Employee NI on the salary only; the student loan on the
 *      TOTAL income, the Self Assessment basis — which is why
 *      the loan bites on dividends even though PAYE never sees
 *      them.
 *
 * Where OTHER INCOME is entered, the tax it carries on its own
 * is not the director's extraction problem, so the headline
 * "you keep" figure charges the extraction only with the EXTRA
 * tax it causes: the full stack's deductions minus the
 * deductions on the other income alone. With no other income
 * the two are the same figure, and the £50,000-profit case
 * reproduces the Dividend Tax Calculator's optimiser exactly
 * (salary £12,570 keeps £38,861.95 in 2026/27 — the regression
 * case in scripts/verify-director-salary.ts).
 *
 * Year differences (everything else — the £12,570 Personal
 * Allowance and its taper, the £37,700 / £125,140 bands, the
 * £5,000 Secondary Threshold, the £12,570 Primary Threshold,
 * the 15% / 8% / 2% NI rates, the Corporation Tax rates — is
 * the same in both years):
 *   - Dividend rates: 8.75% / 33.75% / 39.35% in 2025/26;
 *     10.75% / 35.75% / 39.35% from 6 April 2026 (GOV.UK "Tax
 *     on dividends"; the rise was legislated in the Autumn
 *     Budget 2025 and is in force).
 *   - Lower Earnings Limit: £6,500 in 2025/26, £6,708 in
 *     2026/27 (GOV.UK National Insurance rates and allowances).
 *   - Student loan thresholds (GOV.UK "Repaying your student
 *     loan", re-read 4 December 2026): Plan 1 £26,065 →
 *     £26,900; Plan 2 £28,470 → £29,385; Plan 4 £32,745 →
 *     £33,795; Postgraduate £21,000 both years; Plan 5 exists
 *     only from April 2026 (£25,000).
 *   - Scottish bands: Scottish Rate Resolution for each year,
 *     held here as taxable-income limits above the Personal
 *     Allowance (the 2026/27 set agrees with SCOTTISH_TAX in
 *     rates.ts).
 *
 * Directors' NI is charged on an annual earnings period; this
 * engine works in annual figures throughout, and any monthly
 * figure on the page is the annual figure divided by 12 for
 * budgeting, not a payroll calculation.
 *
 * Stated assumptions (also stated on the page): a 12-month
 * accounting period aligned to the chosen tax year, all
 * after-tax profit actually paid out as dividends in the same
 * year, the standard Personal Allowance unless tapered, and —
 * in two-director mode — both directors taking the same salary
 * and the same share of dividends, with the same other income
 * and the same student loan position.
 */

export type DirectorTaxYear = "2025/26" | "2026/27";
export type DirectorRegion = "ruk" | "scotland";

const PERSONAL_ALLOWANCE = 12570;
const BASIC_BAND = 37700;
const ADDITIONAL_THRESHOLD = 125140;
const SECONDARY_THRESHOLD = 5000;
const EMPLOYER_NI_RATE = 0.15;
const EMPLOYMENT_ALLOWANCE = 10500;
const DIVIDEND_ALLOWANCE = 500;

interface ScottishBand {
  name: string;
  rate: number;
  /** Taxable-income limit the band runs to. */
  limit: number;
}

interface YearConfig {
  dividendBasic: number;
  dividendHigher: number;
  dividendAdditional: number;
  lowerEarningsLimit: number;
  loanThresholds: Record<StudentLoanPlanId, number | null>;
  scottishBands: ScottishBand[];
}

const YEAR_CONFIGS: Record<DirectorTaxYear, YearConfig> = {
  "2025/26": {
    dividendBasic: 0.0875,
    dividendHigher: 0.3375,
    dividendAdditional: 0.3935,
    lowerEarningsLimit: 6500,
    loanThresholds: {
      plan1: 26065,
      plan2: 28470,
      plan4: 32745,
      plan5: null, // Plan 5 starts in April 2026
      postgraduate: 21000,
    },
    scottishBands: [
      { name: "Starter", rate: 0.19, limit: 2827 },
      { name: "Basic", rate: 0.2, limit: 14921 },
      { name: "Intermediate", rate: 0.21, limit: 31092 },
      { name: "Higher", rate: 0.42, limit: 62430 },
      { name: "Advanced", rate: 0.45, limit: 125140 },
      { name: "Top", rate: 0.48, limit: Number.POSITIVE_INFINITY },
    ],
  },
  "2026/27": {
    dividendBasic: 0.1075,
    dividendHigher: 0.3575,
    dividendAdditional: 0.3935,
    lowerEarningsLimit: 6708,
    loanThresholds: {
      plan1: 26900,
      plan2: 29385,
      plan4: 33795,
      plan5: 25000,
      postgraduate: 21000,
    },
    scottishBands: [
      { name: "Starter", rate: 0.19, limit: 3967 },
      { name: "Basic", rate: 0.2, limit: 16956 },
      { name: "Intermediate", rate: 0.21, limit: 31092 },
      { name: "Higher", rate: 0.42, limit: 62430 },
      { name: "Advanced", rate: 0.45, limit: 125140 },
      { name: "Top", rate: 0.48, limit: Number.POSITIVE_INFINITY },
    ],
  },
};

export function otherTaxYear(year: DirectorTaxYear): DirectorTaxYear {
  return year === "2026/27" ? "2025/26" : "2026/27";
}

/** The year's Lower Earnings Limit — the State Pension salary floor. */
export function lowerEarningsLimitFor(year: DirectorTaxYear): number {
  return YEAR_CONFIGS[year].lowerEarningsLimit;
}

function round2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

/* ------------------------------------------------------------------ */
/* The personal stack (one director)                                   */
/* ------------------------------------------------------------------ */

export type DirectorBandId =
  | "personal-allowance"
  | "dividend-allowance"
  | "basic"
  | "higher"
  | "additional";

export interface DirectorSlice {
  /** "salary" slices are non-dividend income; "dividend" slices stack on top. */
  kind: "salary" | "dividend";
  band: string;
  amount: number;
  rate: number;
  tax: number;
}

export interface DirectorPersonalStack {
  salary: number;
  dividends: number;
  otherIncome: number;
  totalIncome: number;
  personalAllowance: number;
  /** Taxable non-dividend income after the allowance, £. */
  nonDividendTaxable: number;
  /** Income Tax on salary + other income, £. */
  incomeTax: number;
  /** Dividend tax, £. */
  dividendTax: number;
  /** Every slice of both stacks, in stacking order. */
  slices: DirectorSlice[];
  /** Employee NI on the salary, £. */
  employeeNi: number;
  /** Student loan on the TOTAL income (Self Assessment basis), £. */
  studentLoan: number;
  /** Income Tax + dividend tax + employee NI + student loan, £. */
  totalDeductions: number;
  /** Total income over £100,000 — the allowance is tapering. */
  inTaperZone: boolean;
}

type BandId = "basic" | "higher" | "additional";

interface RawSlice {
  band: string;
  amount: number;
  rate: number;
  tax: number;
}

/**
 * Charge `amount` of taxable income starting at stack position
 * `start` at the three UK band rates given — the same slicing
 * dividend-tax.ts performs (basic to £37,700 of taxable income,
 * higher to £125,140, additional above). Unrounded; callers
 * round the totals.
 */
function ukBandSlices(
  start: number,
  amount: number,
  rates: { basic: number; higher: number; additional: number },
): RawSlice[] {
  const edges: { band: BandId; from: number; to: number; rate: number }[] = [
    { band: "basic", from: 0, to: BASIC_BAND, rate: rates.basic },
    {
      band: "higher",
      from: BASIC_BAND,
      to: ADDITIONAL_THRESHOLD,
      rate: rates.higher,
    },
    {
      band: "additional",
      from: ADDITIONAL_THRESHOLD,
      to: Number.POSITIVE_INFINITY,
      rate: rates.additional,
    },
  ];
  const slices: RawSlice[] = [];
  let pos = Math.max(0, start);
  let left = Math.max(0, amount);
  for (const edge of edges) {
    if (left <= 0) break;
    if (pos >= edge.to) continue;
    const take = Math.min(left, edge.to - pos);
    if (take > 0) {
      slices.push({
        band: edge.band,
        amount: take,
        rate: edge.rate,
        tax: take * edge.rate,
      });
      pos += take;
      left -= take;
    }
  }
  return slices;
}

/** Charge taxable income through Scotland's six bands. Unrounded. */
function scottishSlices(
  taxable: number,
  bands: ScottishBand[],
): RawSlice[] {
  const slices: RawSlice[] = [];
  let lower = 0;
  let left = Math.max(0, taxable);
  for (const band of bands) {
    if (left <= 0) break;
    const inBand = Math.min(left, band.limit - lower);
    if (inBand > 0) {
      slices.push({
        band: band.name,
        amount: inBand,
        rate: band.rate,
        tax: inBand * band.rate,
      });
      left -= inBand;
    }
    lower = band.limit;
  }
  return slices;
}

function studentLoanFor(
  cfg: YearConfig,
  totalIncome: number,
  undergraduatePlan: StudentLoanPlanId | null,
  hasPostgraduateLoan: boolean,
): number {
  let loan = 0;
  if (undergraduatePlan && undergraduatePlan !== "postgraduate") {
    const threshold = cfg.loanThresholds[undergraduatePlan];
    if (threshold !== null && threshold !== undefined) {
      loan += Math.max(0, totalIncome - threshold) * 0.09;
    }
  }
  if (hasPostgraduateLoan || undergraduatePlan === "postgraduate") {
    const threshold = cfg.loanThresholds.postgraduate ?? 21000;
    loan += Math.max(0, totalIncome - threshold) * 0.06;
  }
  return loan;
}

export interface DirectorPersonalInput {
  salary: number;
  dividends: number;
  otherIncome: number;
  region: DirectorRegion;
  undergraduatePlan: StudentLoanPlanId | null;
  hasPostgraduateLoan: boolean;
}

function personalStack(
  year: DirectorTaxYear,
  input: DirectorPersonalInput,
): DirectorPersonalStack {
  const cfg = YEAR_CONFIGS[year];
  const salary = Math.max(0, input.salary || 0);
  const other = Math.max(0, input.otherIncome || 0);
  const dividends = Math.max(0, input.dividends || 0);

  const nonDividendIncome = salary + other;
  const totalIncome = nonDividendIncome + dividends;

  // 1–2. One allowance on the total, set against non-dividend
  // income first; dividends take what is left.
  const personalAllowance = personalAllowanceFor(totalIncome);
  const allowanceToNonDividend = Math.min(
    personalAllowance,
    nonDividendIncome,
  );
  const allowanceToDividends = personalAllowance - allowanceToNonDividend;

  // 3. Non-dividend income fills the bands first — Scottish
  // bands on the salary in Scotland, UK bands elsewhere.
  const nonDividendTaxable = nonDividendIncome - allowanceToNonDividend;
  const nonDivRaw =
    input.region === "scotland"
      ? scottishSlices(nonDividendTaxable, cfg.scottishBands)
      : ukBandSlices(0, nonDividendTaxable, {
          basic: 0.2,
          higher: 0.4,
          additional: 0.45,
        });
  const incomeTaxRaw = nonDivRaw.reduce((s, x) => s + x.tax, 0);

  // 4. Dividends stack on top: leftover allowance, then the
  // £500 dividend allowance inside the bands, then band by band
  // at the year's dividend rates (UK bands in Scotland too).
  const slices: DirectorSlice[] = nonDivRaw.map((s) => ({
    kind: "salary" as const,
    band: s.band,
    amount: round2(s.amount),
    rate: s.rate,
    tax: round2(s.tax),
  }));
  if (allowanceToDividends > 0) {
    slices.push({
      kind: "dividend",
      band: "personal-allowance",
      amount: round2(allowanceToDividends),
      rate: 0,
      tax: 0,
    });
  }
  const dividendsInBands = dividends - allowanceToDividends;
  const dividendAllowancePart = Math.min(
    DIVIDEND_ALLOWANCE,
    Math.max(0, dividendsInBands),
  );
  if (dividendAllowancePart > 0) {
    slices.push({
      kind: "dividend",
      band: "dividend-allowance",
      amount: round2(dividendAllowancePart),
      rate: 0,
      tax: 0,
    });
  }
  const rest = Math.max(0, dividendsInBands - dividendAllowancePart);
  const restStart = nonDividendTaxable + dividendAllowancePart;
  const restRaw = ukBandSlices(restStart, rest, {
    basic: cfg.dividendBasic,
    higher: cfg.dividendHigher,
    additional: cfg.dividendAdditional,
  });
  let dividendTaxRaw = 0;
  for (const s of restRaw) {
    dividendTaxRaw += s.tax;
    slices.push({
      kind: "dividend",
      band: s.band,
      amount: round2(s.amount),
      rate: s.rate,
      tax: round2(s.tax),
    });
  }

  // 5. Employee NI on the salary only; the loan on the total.
  const employeeNi = employeeNiFor(salary);
  const studentLoan = studentLoanFor(
    cfg,
    totalIncome,
    input.undergraduatePlan,
    input.hasPostgraduateLoan,
  );

  const incomeTax = round2(incomeTaxRaw);
  const dividendTax = round2(dividendTaxRaw);
  return {
    salary: round2(salary),
    dividends: round2(dividends),
    otherIncome: round2(other),
    totalIncome: round2(totalIncome),
    personalAllowance: round2(personalAllowance),
    nonDividendTaxable: round2(nonDividendTaxable),
    incomeTax,
    dividendTax,
    slices,
    employeeNi: round2(employeeNi),
    studentLoan: round2(studentLoan),
    totalDeductions: round2(
      incomeTax + dividendTax + round2(employeeNi) + round2(studentLoan),
    ),
    inTaperZone: totalIncome > 100000,
  };
}

/* ------------------------------------------------------------------ */
/* One full split (company + personal)                                 */
/* ------------------------------------------------------------------ */

export interface DirectorScenarioInput {
  taxYear: DirectorTaxYear;
  /** Company profit before the directors' pay, £/year. */
  profit: number;
  /** Other personal income, per director, £/year. */
  otherIncome?: number;
  /** True when the company can claim the Employment Allowance. */
  employmentAllowance?: boolean;
  /** 1 or 2 — two directors take the same salary and share. */
  directors?: 1 | 2;
  /** Employer pension contributions, total for the company, £/year. */
  employerPension?: number;
  undergraduatePlan?: StudentLoanPlanId | null;
  hasPostgraduateLoan?: boolean;
  region?: DirectorRegion;
  /** OTHER companies under the same control (this company excluded). */
  associatedCompanies?: number;
}

export interface DirectorSplit {
  /** Salary taken by EACH director, £/year. */
  salaryPerDirector: number;
  /** Salary per director a month (budgeting figure), £. */
  salaryMonthly: number;
  directors: number;
  /** Employer NI before the Employment Allowance, total, £. */
  employerNiGross: number;
  /** Employment Allowance used, £. */
  employmentAllowanceUsed: number;
  /** Employer NI the company actually pays, total, £. */
  employerNi: number;
  /** Employer pension contributions, total, £. */
  employerPension: number;
  /** Profit left for Corporation Tax, £. */
  taxableProfit: number;
  /** Corporation Tax, £. */
  corporationTax: number;
  /** Marginal Relief inside the CT figure, £ (0 outside the band). */
  marginalRelief: number;
  /** "small" | "marginal" | "main" — which CT structure applied. */
  corporationTaxRegime: "small" | "marginal" | "main";
  /** Dividends paid, total, £. */
  dividendsTotal: number;
  /** Dividends per director, £. */
  dividendsPerDirector: number;
  /** One director's full personal stack (both are identical). */
  personal: DirectorPersonalStack;
  /**
   * Personal deductions the extraction itself causes, per
   * director: the full stack's tax, NI and loan minus what the
   * other income alone would have carried. £.
   */
  extractionDeductionsPerDirector: number;
  /** The Income Tax + dividend tax part of the above, per director, £. */
  extractionTaxPerDirector: number;
  /** The student loan part of the above, per director, £. */
  extractionLoanPerDirector: number;
  /** Cash the director(s) keep from the extraction, total, £/year. */
  keep: number;
  /** The same, a month, £. */
  keepMonthly: number;
  /** keep + employer pension — the total value extracted, £/year. */
  totalValue: number;
  /**
   * Every tax and NI charge the extraction causes — employer NI
   * after the Allowance, Corporation Tax and the extraction's
   * personal deductions — as a share of the profit, 0–100.
   */
  effectiveRatePercent: number;
  /** Total tax and NI the extraction causes, £. */
  totalTax: number;
  /**
   * Dividend tax + student loan (total-income basis) across all
   * directors — what Self Assessment collects, £/year and £/month.
   */
  setAsideAnnual: number;
  setAsideMonthly: number;
  /** The chosen salary is below the year's Lower Earnings Limit. */
  belowLel: boolean;
  /** Salary + employer NI + pension fits inside the profit. */
  affordable: boolean;
  /** A director's total income is over £100,000 (taper zone). */
  inTaperZone: boolean;
}

function evaluateSplit(
  input: DirectorScenarioInput,
  salaryPerDirector: number,
): DirectorSplit {
  const cfg = YEAR_CONFIGS[input.taxYear];
  const n = input.directors === 2 ? 2 : 1;
  const profit = Math.max(0, input.profit || 0);
  const pension = Math.max(0, input.employerPension || 0);
  const other = Math.max(0, input.otherIncome || 0);
  const s = Math.max(0, salaryPerDirector || 0);

  const employerNiPer =
    Math.max(0, s - SECONDARY_THRESHOLD) * EMPLOYER_NI_RATE;
  const employerNiGross = employerNiPer * n;
  const eaUsed = input.employmentAllowance
    ? Math.min(employerNiGross, EMPLOYMENT_ALLOWANCE)
    : 0;
  const employerNi = employerNiGross - eaUsed;

  const salaryTotal = s * n;
  const affordable = salaryTotal + employerNi + pension <= profit + 1e-9;
  const taxableProfit = Math.max(
    0,
    profit - salaryTotal - employerNi - pension,
  );
  const ct = calculateCorporationTax({
    profit: taxableProfit,
    associatedCompanies:
      Math.max(0, Math.floor(input.associatedCompanies ?? 0)) + 1,
  });
  const dividendsTotal = Math.max(0, taxableProfit - ct.tax);
  const dividendsPer = dividendsTotal / n;

  const personalInput: DirectorPersonalInput = {
    salary: s,
    dividends: dividendsPer,
    otherIncome: other,
    region: input.region ?? "ruk",
    undergraduatePlan: input.undergraduatePlan ?? null,
    hasPostgraduateLoan: input.hasPostgraduateLoan ?? false,
  };
  const personal = personalStack(input.taxYear, personalInput);
  const otherOnly = personalStack(input.taxYear, {
    ...personalInput,
    salary: 0,
    dividends: 0,
  });
  const extractionDeductions =
    personal.totalDeductions - otherOnly.totalDeductions;
  const extractionTax =
    personal.incomeTax +
    personal.dividendTax -
    (otherOnly.incomeTax + otherOnly.dividendTax);
  const extractionLoan = personal.studentLoan - otherOnly.studentLoan;

  const keepPer = s + dividendsPer - extractionDeductions;
  const keep = keepPer * n;
  const totalTax =
    employerNi + ct.tax + extractionDeductions * n;

  return {
    salaryPerDirector: round2(s),
    salaryMonthly: round2(s / 12),
    directors: n,
    employerNiGross: round2(employerNiGross),
    employmentAllowanceUsed: round2(eaUsed),
    employerNi: round2(employerNi),
    employerPension: round2(pension),
    taxableProfit: round2(taxableProfit),
    corporationTax: ct.tax,
    marginalRelief: ct.marginalRelief,
    corporationTaxRegime: ct.regime,
    dividendsTotal: round2(dividendsTotal),
    dividendsPerDirector: round2(dividendsPer),
    personal,
    extractionDeductionsPerDirector: round2(extractionDeductions),
    extractionTaxPerDirector: round2(extractionTax),
    extractionLoanPerDirector: round2(extractionLoan),
    keep: round2(keep),
    keepMonthly: round2(keep / 12),
    totalValue: round2(keep + pension),
    effectiveRatePercent:
      profit > 0 ? round2((totalTax / profit) * 100) : 0,
    totalTax: round2(totalTax),
    setAsideAnnual: round2(
      (personal.dividendTax + personal.studentLoan) * n,
    ),
    setAsideMonthly: round2(
      ((personal.dividendTax + personal.studentLoan) * n) / 12,
    ),
    belowLel: s < cfg.lowerEarningsLimit,
    affordable,
    inTaperZone: personal.inTaperZone,
  };
}

/* ------------------------------------------------------------------ */
/* The full scenario: chosen split, the search, the table, the delta   */
/* ------------------------------------------------------------------ */

export interface DirectorSalaryResult {
  taxYear: DirectorTaxYear;
  profit: number;
  /** The split in use (the searched best, or the custom salary). */
  chosen: DirectorSplit;
  /** The best split the search found. */
  best: DirectorSplit;
  /** True when `chosen` is the searched best salary. */
  chosenIsBest: boolean;
  /**
   * The comparison table: the named candidate salaries (plus
   * the best and the custom salary when they differ), each
   * evaluated in full, in salary order.
   */
  comparison: DirectorSplit[];
  /** Salary points the search evaluated. */
  evaluatedCount: number;
  /**
   * The CHOSEN split re-run under the other tax year's rules —
   * the year-delta line ("the same split in 2025/26 kept…").
   */
  otherYear: DirectorSplit;
  otherTaxYear: DirectorTaxYear;
  /** otherYear.keep − chosen.keep, £ (positive = the other year kept more). */
  yearDeltaKeep: number;
}

export interface DirectorSalaryInput extends DirectorScenarioInput {
  salaryMode: "auto" | "custom";
  /** The salary to use in custom mode, per director, £/year. */
  customSalary?: number;
}

export function calculateDirectorSalary(
  input: DirectorSalaryInput,
): DirectorSalaryResult {
  const cfg = YEAR_CONFIGS[input.taxYear];
  const profit = Math.max(0, input.profit || 0);
  const pension = Math.max(0, input.employerPension || 0);
  const n = input.directors === 2 ? 2 : 1;

  const affordableCap = (s: number) => {
    const niPer = Math.max(0, s - SECONDARY_THRESHOLD) * EMPLOYER_NI_RATE;
    const gross = niPer * n;
    const ea = input.employmentAllowance
      ? Math.min(gross, EMPLOYMENT_ALLOWANCE)
      : 0;
    return s * n + (gross - ea) + pension <= profit + 1e-9;
  };

  // The search: every £250 from £0 to the basic-band top
  // (£50,270), the three named levels exactly, and the
  // affordability boundary — the same honesty as the dividend
  // page's optimiser, over a wider field.
  const candidates = new Set<number>();
  const cap = Math.min(PERSONAL_ALLOWANCE + BASIC_BAND, profit);
  for (let s = 0; s <= cap; s += 250) candidates.add(s);
  candidates.add(0);
  candidates.add(5000);
  candidates.add(cfg.lowerEarningsLimit);
  candidates.add(PERSONAL_ALLOWANCE);
  if (profit > 0) {
    // Affordability boundary per director: solve
    // n·s + n·max(0, s−5,000)·15% − EA + pension = profit
    // approximately on the over-threshold branch.
    const boundary =
      (profit -
        pension +
        (input.employmentAllowance ? EMPLOYMENT_ALLOWANCE : 0) +
        n * SECONDARY_THRESHOLD * EMPLOYER_NI_RATE) /
      (n * (1 + EMPLOYER_NI_RATE));
    if (boundary > 0 && boundary <= PERSONAL_ALLOWANCE + BASIC_BAND) {
      candidates.add(Math.floor(boundary * 100) / 100);
    }
  }

  const evaluated = [...candidates]
    .filter((s) => s >= 0 && affordableCap(s))
    .map((s) => evaluateSplit(input, s))
    .sort(
      (a, b) =>
        b.keep - a.keep || a.salaryPerDirector - b.salaryPerDirector,
    );
  const best = evaluated[0] ?? evaluateSplit(input, 0);

  const customSalary = Math.max(0, input.customSalary ?? 0);
  const chosen =
    input.salaryMode === "custom"
      ? evaluateSplit(input, customSalary)
      : best;
  const chosenIsBest =
    Math.abs(chosen.salaryPerDirector - best.salaryPerDirector) < 0.005 &&
    Math.abs(chosen.keep - best.keep) < 0.005;

  // The comparison table: the named candidates, the best and
  // the custom salary, deduplicated, in salary order. Rows the
  // profit cannot afford are still evaluated (the company side
  // floors at £0) and flagged by their `affordable` field.
  const rowSalaries = new Set<number>([
    0,
    5000,
    cfg.lowerEarningsLimit,
    PERSONAL_ALLOWANCE,
    PERSONAL_ALLOWANCE + BASIC_BAND,
    best.salaryPerDirector,
  ]);
  if (input.salaryMode === "custom") rowSalaries.add(customSalary);
  const comparison = [...rowSalaries]
    .sort((a, b) => a - b)
    .map((s) => evaluateSplit(input, s));

  const otherYear = evaluateSplit(
    { ...input, taxYear: otherTaxYear(input.taxYear) },
    chosen.salaryPerDirector,
  );

  return {
    taxYear: input.taxYear,
    profit: round2(profit),
    chosen,
    best,
    chosenIsBest,
    comparison,
    evaluatedCount: evaluated.length,
    otherYear,
    otherTaxYear: otherTaxYear(input.taxYear),
    yearDeltaKeep: round2(otherYear.keep - chosen.keep),
  };
}

/** One named split, worked end to end — exported for the page's worked examples and verification. */
export function directorSplitFor(
  input: DirectorScenarioInput,
  salaryPerDirector: number,
): DirectorSplit {
  return evaluateSplit(input, salaryPerDirector);
}
