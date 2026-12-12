/**
 * Automatic enrolment maths — UK 2026/27 (tax year 6 April 2026
 * to 5 April 2027).
 *
 * Thresholds checked 12 December 2026 against The Pensions
 * Regulator automatic enrolment earnings thresholds 2026–2027,
 * GOV.UK workplace pensions guidance and MoneyHelper. All three
 * thresholds are unchanged from 2025/26:
 * - earnings trigger £10,000 a year (£833 a month, £192 a week,
 *   £768 four-weekly) — earn over this, aged 22 to State Pension
 *   age, and the employer must enrol you;
 * - lower level of qualifying earnings £6,240 a year
 *   (£520 a month, £120 a week);
 * - upper level £50,270 a year (£4,189 a month, £967 a week).
 *
 * Minimum total contribution 8% of qualifying earnings, at
 * least 3% from the employer, 5% from the employee including
 * tax relief (4% from pay + 1% relief at basic rate under
 * relief at source). Certification alternatives, pensionable
 * pay from the first pound: Set 1 basic pay 9% total / 4%
 * employer; Set 2 basic pay 8% / 3% where pensionable pay is at
 * least 85% of total pay across the workforce; Set 3 total pay
 * 7% / 3%.
 */

export type AgeBand =
  | "under-22" // 16–21
  | "22-to-spa" // 22 to State Pension age
  | "spa-to-74" // State Pension age to 74
  | "75-plus";

export type ContributionBasis =
  | "qualifying" // statutory qualifying earnings band
  | "set1" // certification Set 1: basic pay
  | "set2" // certification Set 2: basic pay, 85% test
  | "set3"; // certification Set 3: total pay

export type ReliefMethod =
  | "relief-at-source"
  | "net-pay"
  | "salary-sacrifice";

export type Eligibility =
  | "eligible" // must be enrolled automatically
  | "non-eligible" // can opt in, employer must contribute
  | "entitled" // can join, employer need not contribute
  | "outside"; // 75 or over: no automatic enrolment rights

export const EARNINGS_TRIGGER = 10000;
export const QUALIFYING_LOWER = 6240;
export const QUALIFYING_UPPER = 50270;

export const PERIOD_THRESHOLDS = {
  year: { lower: 6240, trigger: 10000, upper: 50270 },
  month: { lower: 520, trigger: 833, upper: 4189 },
  week: { lower: 120, trigger: 192, upper: 967 },
  fourWeekly: { lower: 480, trigger: 768, upper: 3868 },
} as const;

export const BASIS_DETAILS: Record<
  ContributionBasis,
  {
    label: string;
    pensionablePay: string;
    minTotalPercent: number;
    minEmployerPercent: number;
  }
> = {
  qualifying: {
    label: "Qualifying earnings",
    pensionablePay: "Pay between £6,240 and £50,270",
    minTotalPercent: 8,
    minEmployerPercent: 3,
  },
  set1: {
    label: "Certification Set 1 — basic pay",
    pensionablePay: "Basic pay from the first £1",
    minTotalPercent: 9,
    minEmployerPercent: 4,
  },
  set2: {
    label: "Certification Set 2 — basic pay (85% test)",
    pensionablePay: "Basic pay from the first £1, at least 85% of total pay",
    minTotalPercent: 8,
    minEmployerPercent: 3,
  },
  set3: {
    label: "Certification Set 3 — total pay",
    pensionablePay: "All earnings from the first £1",
    minTotalPercent: 7,
    minEmployerPercent: 3,
  },
};

function round2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, Number.isFinite(n) ? n : 0));
}

/** Qualifying earnings: the slice of pay between £6,240 and £50,270. */
export function qualifyingEarnings(grossAnnual: number): number {
  return round2(
    Math.max(
      0,
      Math.min(Math.max(0, grossAnnual), QUALIFYING_UPPER) - QUALIFYING_LOWER,
    ),
  );
}

/**
 * Which automatic enrolment category a worker falls into, on
 * annualised pay with one employer. Assessment in practice runs
 * per pay reference period against that period's trigger.
 */
export function eligibility(grossAnnual: number, ageBand: AgeBand): Eligibility {
  const pay = Math.max(0, grossAnnual);
  if (ageBand === "75-plus") return "outside";
  if (pay > EARNINGS_TRIGGER) {
    return ageBand === "22-to-spa" ? "eligible" : "non-eligible";
  }
  if (pay > QUALIFYING_LOWER) return "non-eligible";
  return "entitled";
}

export const ELIGIBILITY_LABELS: Record<Eligibility, string> = {
  eligible:
    "Eligible jobholder — your employer must enrol you automatically (postponement of up to 3 months is allowed, with written notice within 6 weeks).",
  "non-eligible":
    "Non-eligible jobholder — you are not enrolled automatically, but you can opt in and your employer must then pay at least the minimum employer contribution.",
  entitled:
    "Entitled worker — you can ask to join a pension scheme and your employer must arrange it, but they do not have to contribute.",
  outside:
    "Aged 75 or over — outside automatic enrolment. You may still be able to join a scheme under its own rules.",
};

export interface AutoEnrolmentInput {
  /** Gross pay, £ a year (annualised by the component). */
  grossAnnual: number;
  ageBand: AgeBand;
  basis: ContributionBasis;
  /** Employee contribution, % of pensionable pay, incl. tax relief. */
  employeePercent: number;
  /** Employer contribution, % of pensionable pay. */
  employerPercent: number;
  reliefMethod: ReliefMethod;
  /**
   * Marginal Income Tax rate, %, for the net-cost display:
   * 0 non-taxpayer, 19/20/21 Scotland starter/basic/intermediate,
   * 20 basic, 40/42 higher, 45 advanced/additional.
   */
  taxRatePercent: number;
  /** Employer mode: staff at this salary, for total employer cost. */
  staffCount: number;
}

export interface CertificationRow {
  basis: ContributionBasis;
  label: string;
  pensionablePay: number;
  minTotalPercent: number;
  minEmployerPercent: number;
  totalAnnual: number;
  employerAnnual: number;
}

export interface AutoEnrolmentResult {
  eligibility: Eligibility;
  qualifyingEarnings: number;
  /** Pay the percentages apply to, under the chosen basis. */
  pensionablePay: number;
  employeeGross: number;
  /** Tax relief element inside the employee contribution. */
  taxRelief: number;
  /** What the employee contribution costs from take-home pay. */
  employeeNetCost: number;
  employerContribution: number;
  totalContribution: number;
  totalMonthly: number;
  employeeNetMonthly: number;
  employerMonthly: number;
  /** Total contribution as a % of full salary (6.34% at £30,000). */
  effectiveTotalPercent: number;
  /** Employer contribution as a % of full salary (2.38% at £30,000). */
  effectiveEmployerPercent: number;
  /** Take-home pay regained by opting out, £ a year. */
  optOutRegainAnnual: number;
  /** Pension given up by opting out, £ a year. */
  optOutGiveUpAnnual: number;
  /** Employee NI saved by salary sacrifice vs relief at source. */
  employeeNiSaving: number;
  /** Employer NI saved by salary sacrifice, at 15%. */
  employerNiSaving: number;
  /** Total employer cost for staffCount staff, £ a year. */
  employerCostAllStaff: number;
  certificationRows: CertificationRow[];
  warnings: string[];
}

function pensionablePayFor(basis: ContributionBasis, gross: number): number {
  return basis === "qualifying" ? qualifyingEarnings(gross) : round2(gross);
}

/** Employee National Insurance marginal rate at this salary. */
function employeeNiRate(gross: number): number {
  if (gross <= 12570) return 0;
  if (gross <= QUALIFYING_UPPER) return 0.08;
  return 0.02;
}

export function calculateAutoEnrolment(
  input: AutoEnrolmentInput,
): AutoEnrolmentResult {
  const gross = Math.max(0, input.grossAnnual || 0);
  const qe = qualifyingEarnings(gross);
  const pensionablePay = pensionablePayFor(input.basis, gross);
  const employeePercent = clamp(input.employeePercent, 0, 100);
  const employerPercent = clamp(input.employerPercent, 0, 100);
  const taxRate = clamp(input.taxRatePercent, 0, 60) / 100;

  const employeeGross = round2(pensionablePay * (employeePercent / 100));
  const employerContribution = round2(
    pensionablePay * (employerPercent / 100),
  );
  const totalContribution = round2(employeeGross + employerContribution);

  // Net cost of the employee contribution by relief method.
  // Relief at source always adds 20% basic-rate relief, even for
  // non-taxpayers; higher-rate taxpayers claim the extra, so the
  // settled cost uses the higher of 20% and their marginal rate.
  // Net pay relieves at the marginal rate through payroll, and
  // gives a non-taxpayer nothing at the point of deduction.
  // Salary sacrifice saves Income Tax and employee NI as well.
  let employeeNetCost: number;
  if (input.reliefMethod === "relief-at-source") {
    employeeNetCost = round2(employeeGross * (1 - Math.max(0.2, taxRate)));
  } else if (input.reliefMethod === "net-pay") {
    employeeNetCost = round2(employeeGross * (1 - taxRate));
  } else {
    employeeNetCost = round2(
      employeeGross * (1 - taxRate - employeeNiRate(gross)),
    );
  }
  const taxRelief = round2(employeeGross - employeeNetCost);

  const employeeNiSaving = round2(employeeGross * employeeNiRate(gross));
  const employerNiSaving =
    gross > 5000 ? round2(employeeGross * 0.15) : 0;

  const basis = BASIS_DETAILS[input.basis];
  const warnings: string[] = [];
  if (employeePercent + employerPercent < basis.minTotalPercent) {
    warnings.push(
      `Total ${employeePercent + employerPercent}% is below the ${basis.minTotalPercent}% minimum for ${basis.label.toLowerCase()}.`,
    );
  }
  if (employerPercent < basis.minEmployerPercent) {
    warnings.push(
      `Employer ${employerPercent}% is below the ${basis.minEmployerPercent}% minimum employer share for ${basis.label.toLowerCase()}.`,
    );
  }
  if (input.reliefMethod === "net-pay" && taxRate === 0) {
    warnings.push(
      "Under net pay a non-taxpayer gets no tax relief through payroll. HMRC pays a top-up after the tax year; relief at source would add it to the pot straight away.",
    );
  }
  if (input.reliefMethod === "salary-sacrifice") {
    warnings.push(
      "Salary sacrifice must not take pay below the National Minimum or Living Wage, and needs a contractual agreement.",
    );
  }

  const certificationRows = (
    Object.keys(BASIS_DETAILS) as ContributionBasis[]
  ).map((key) => {
    const detail = BASIS_DETAILS[key];
    const pay = pensionablePayFor(key, gross);
    return {
      basis: key,
      label: detail.label,
      pensionablePay: pay,
      minTotalPercent: detail.minTotalPercent,
      minEmployerPercent: detail.minEmployerPercent,
      totalAnnual: round2(pay * (detail.minTotalPercent / 100)),
      employerAnnual: round2(pay * (detail.minEmployerPercent / 100)),
    };
  });

  const staff = Math.max(1, Math.round(input.staffCount || 1));

  return {
    eligibility: eligibility(gross, input.ageBand),
    qualifyingEarnings: qe,
    pensionablePay,
    employeeGross,
    taxRelief,
    employeeNetCost,
    employerContribution,
    totalContribution,
    totalMonthly: round2(totalContribution / 12),
    employeeNetMonthly: round2(employeeNetCost / 12),
    employerMonthly: round2(employerContribution / 12),
    effectiveTotalPercent:
      gross > 0 ? round2((totalContribution / gross) * 100) : 0,
    effectiveEmployerPercent:
      gross > 0 ? round2((employerContribution / gross) * 100) : 0,
    optOutRegainAnnual: employeeNetCost,
    optOutGiveUpAnnual: totalContribution,
    employeeNiSaving,
    employerNiSaving,
    employerCostAllStaff: round2(employerContribution * staff),
    certificationRows,
    warnings,
  };
}

/** The page default: £30,000, age 22 to State Pension age, minimum. */
export const DEFAULT_INPUT: AutoEnrolmentInput = {
  grossAnnual: 30000,
  ageBand: "22-to-spa",
  basis: "qualifying",
  employeePercent: 5,
  employerPercent: 3,
  reliefMethod: "relief-at-source",
  taxRatePercent: 20,
  staffCount: 1,
};
