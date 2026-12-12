/**
 * Salary after tax maths — UK 2026/27 (tax year 6 April 2026 to
 * 5 April 2027), pre-filled at a £30,000 salary.
 *
 * Rates checked 12 December 2026 against GOV.UK / HMRC rates and
 * thresholds for employers 2026 to 2027 and the Scottish
 * Government 2026/27 rates.
 *
 * Personal Allowance £12,570 (frozen; tapers £1 per £2 of
 * adjusted net income above £100,000, gone at £125,140).
 * England, Wales and Northern Ireland: 20% on taxable income to
 * £37,700, 40% to £125,140 of income, 45% above. Scotland:
 * starter 19% £12,571–£16,537, basic 20% £16,538–£29,526,
 * intermediate 21% £29,527–£43,662, higher 42% £43,663–£75,000,
 * advanced 45% £75,001–£125,140, top 48% above.
 * Employee Class 1 National Insurance (category A, UK-wide):
 * 0% to £12,570, 8% £12,570–£50,270, 2% above.
 * Student loans: Plan 1 £26,900, Plan 2 £29,385, Plan 4
 * £33,795, Plan 5 £25,000, all 9% above the threshold;
 * Postgraduate Loan £21,000 at 6%, charged in addition.
 * Auto-enrolment minimum: 8% of qualifying earnings
 * (£6,240–£50,270), at least 3% employer, 5% employee
 * including tax relief.
 *
 * Everything is calculated annually and displayed to the penny.
 * Real payroll charges National Insurance and student loans per
 * pay period, so a single payslip can differ by pence.
 */

export type TaxRegion = "rest-uk" | "scotland";

export type PensionMode =
  | "none"
  | "auto-minimum" // 5% employee / 3% employer of qualifying earnings
  | "custom-full" // custom % of full salary (employee only shown)
  | "custom-qualifying"; // custom % of qualifying earnings

export type ReliefMethod =
  | "relief-at-source"
  | "net-pay"
  | "salary-sacrifice";

export type StudentPlan = "none" | "plan1" | "plan2" | "plan4" | "plan5";

export const PERSONAL_ALLOWANCE = 12570;
export const QUALIFYING_LOWER = 6240;
export const QUALIFYING_UPPER = 50270;

export const STUDENT_LOANS: Record<
  Exclude<StudentPlan, "none">,
  { label: string; threshold: number; rate: number }
> = {
  plan1: { label: "Plan 1", threshold: 26900, rate: 0.09 },
  plan2: { label: "Plan 2", threshold: 29385, rate: 0.09 },
  plan4: { label: "Plan 4 (Scotland)", threshold: 33795, rate: 0.09 },
  plan5: { label: "Plan 5", threshold: 25000, rate: 0.09 },
};

export const POSTGRADUATE_LOAN = { threshold: 21000, rate: 0.06 };

function round2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, Number.isFinite(n) ? n : 0));
}

/** Qualifying earnings: the slice of pay between £6,240 and £50,270. */
export function qualifyingEarnings(grossAnnual: number): number {
  return round2(
    Math.max(0, Math.min(Math.max(0, grossAnnual), QUALIFYING_UPPER) - QUALIFYING_LOWER),
  );
}

export interface TaxCodeResult {
  /** Personal Allowance implied by the code, £ a year. */
  allowance: number;
  /** True when the code is the standard 1257L (or S1257L). */
  standard: boolean;
  /** True when the code could not be read and 1257L was used. */
  unrecognised: boolean;
}

/**
 * Read a tax code as a Personal Allowance override. 1257L (or
 * S1257L in Scotland) is the standard £12,570. BR and 0T give no
 * allowance. A K-code adds taxable income, so its allowance is
 * negative. Anything unrecognised falls back to the standard
 * allowance and is flagged, never silently guessed.
 */
export function parseTaxCode(raw: string): TaxCodeResult {
  const code = (raw || "").trim().toUpperCase().replace(/\s+/g, "");
  if (code === "" || code === "1257L" || code === "S1257L") {
    return { allowance: PERSONAL_ALLOWANCE, standard: true, unrecognised: false };
  }
  if (code === "BR" || code === "SBR" || code === "0T" || code === "S0T") {
    return { allowance: 0, standard: false, unrecognised: false };
  }
  const kMatch = code.match(/^S?K(\d{1,4})$/);
  if (kMatch) {
    return {
      allowance: -Number(kMatch[1]) * 10,
      standard: false,
      unrecognised: false,
    };
  }
  const match = code.match(/^S?(\d{1,4})[LMN]$/);
  if (match) {
    return {
      allowance: Number(match[1]) * 10,
      standard: false,
      unrecognised: false,
    };
  }
  return { allowance: PERSONAL_ALLOWANCE, standard: true, unrecognised: true };
}

/** Income Tax bands as [taxable width, rate] pairs, in order. */
const REST_UK_BANDS: [number, number][] = [
  [37700, 0.2],
  [112570 - 37700, 0.4],
  [Infinity, 0.45],
];

const SCOTLAND_BANDS: [number, number][] = [
  [3967, 0.19], // £12,571–£16,537
  [12989, 0.2], // £16,538–£29,526
  [14136, 0.21], // £29,527–£43,662
  [31338, 0.42], // £43,663–£75,000
  [50140, 0.45], // £75,001–£125,140
  [Infinity, 0.48],
];

/** Income Tax on a taxable amount (income above the allowance). */
export function incomeTax(taxable: number, region: TaxRegion): number {
  const bands = region === "scotland" ? SCOTLAND_BANDS : REST_UK_BANDS;
  let remaining = Math.max(0, taxable);
  let tax = 0;
  for (const [width, rate] of bands) {
    const slice = Math.min(remaining, width);
    tax += slice * rate;
    remaining -= slice;
    if (remaining <= 0) break;
  }
  return round2(tax);
}

/** Marginal Income Tax rate on the next £1 at this taxable amount. */
function marginalTaxRate(taxable: number, region: TaxRegion): number {
  const bands = region === "scotland" ? SCOTLAND_BANDS : REST_UK_BANDS;
  let edge = 0;
  for (const [width, rate] of bands) {
    edge += width;
    if (taxable < edge) return rate;
  }
  return bands[bands.length - 1][1];
}

/** Employee Class 1 National Insurance, category A, annualised. */
export function employeeNationalInsurance(pay: number): number {
  const main = clamp(pay - PERSONAL_ALLOWANCE, 0, QUALIFYING_UPPER - PERSONAL_ALLOWANCE);
  const above = Math.max(0, pay - QUALIFYING_UPPER);
  return round2(main * 0.08 + above * 0.02);
}

function marginalNiRate(pay: number): number {
  if (pay < PERSONAL_ALLOWANCE) return 0;
  if (pay < QUALIFYING_UPPER) return 0.08;
  return 0.02;
}

export interface SalaryAfterTaxInput {
  /** Gross salary, £ a year. */
  grossAnnual: number;
  region: TaxRegion;
  /** Tax code as entered, e.g. 1257L, S1257L, BR, 0T, K475. */
  taxCode: string;
  pensionMode: PensionMode;
  /** Custom employee pension %, used by the custom modes. */
  pensionPercent: number;
  reliefMethod: ReliefMethod;
  studentPlan: StudentPlan;
  /** Postgraduate Loan stacks on top of an undergraduate plan. */
  postgraduateLoan: boolean;
  /** Marriage Allowance received: +£1,260 of allowance. */
  marriageAllowance: boolean;
  /** Blind Person's Allowance: £3,250 in 2026/27. */
  blindPersonsAllowance: boolean;
}

export interface SalaryAfterTaxResult {
  grossAnnual: number;
  /** Personal Allowance actually applied, after taper and extras. */
  allowance: number;
  taxCodeUnrecognised: boolean;
  incomeTax: number;
  nationalInsurance: number;
  qualifyingEarnings: number;
  /** Employee pension going into the pot, gross of tax relief. */
  pensionGross: number;
  /** Employer pension (auto-enrolment minimum only; else £0 shown). */
  employerPension: number;
  totalPension: number;
  /** What the employee pension costs from take-home pay. */
  pensionNetCost: number;
  studentLoan: number;
  takeHomeAnnual: number;
  takeHomeMonthly: number;
  takeHomeFourWeekly: number;
  takeHomeWeekly: number;
  takeHomeWorkingDay: number;
  /** Income Tax + NI as a % of gross (16.27% at £30,000 default). */
  effectiveRatePercent: number;
  /** Tax + NI on the next £1, % (28% rest of UK, 29% Scotland). */
  marginalRatePercent: number;
  /** Take-home kept from a £1,000 rise at the marginal rate. */
  keepFromThousandRise: number;
}

export function calculateSalaryAfterTax(
  input: SalaryAfterTaxInput,
): SalaryAfterTaxResult {
  const gross = Math.max(0, input.grossAnnual || 0);
  const qe = qualifyingEarnings(gross);

  // Employee pension going into the pot, gross of tax relief.
  let pensionGross = 0;
  let employerPension = 0;
  if (input.pensionMode === "auto-minimum") {
    pensionGross = round2(qe * 0.05);
    employerPension = round2(qe * 0.03);
  } else if (input.pensionMode === "custom-full") {
    pensionGross = round2(gross * (clamp(input.pensionPercent, 0, 100) / 100));
  } else if (input.pensionMode === "custom-qualifying") {
    pensionGross = round2(qe * (clamp(input.pensionPercent, 0, 100) / 100));
  }

  // Personal Allowance: tax code first, then extras, then the
  // £100,000 taper on adjusted net income (gross less the gross
  // pension contribution). A non-standard code already reflects
  // HMRC's own adjustments, so the taper is not applied twice.
  const code = parseTaxCode(input.taxCode);
  let allowance = code.allowance;
  if (input.marriageAllowance) allowance += 1260;
  if (input.blindPersonsAllowance) allowance += 3250;
  if (code.standard) {
    const adjustedNet = gross - pensionGross;
    if (adjustedNet > 100000) {
      allowance = Math.max(0, allowance - (adjustedNet - 100000) / 2);
    }
  }

  // Pay that Income Tax and National Insurance are charged on,
  // by relief method. Relief at source leaves both untouched and
  // takes 80% of the gross contribution from taxed pay. Net pay
  // deducts the gross contribution before Income Tax only.
  // Salary sacrifice reduces contractual pay, so both charges —
  // and student loan earnings — fall.
  const sacrificed =
    input.reliefMethod === "salary-sacrifice" ? pensionGross : 0;
  const niPay = Math.max(0, gross - sacrificed);
  const taxBase =
    input.reliefMethod === "net-pay"
      ? Math.max(0, gross - pensionGross)
      : niPay;
  const taxable = Math.max(0, taxBase - allowance);

  const tax = incomeTax(taxable, input.region);
  const ni = employeeNationalInsurance(niPay);

  // Student loans are charged on earnings after any salary
  // sacrifice, in addition to tax and National Insurance.
  let studentLoan = 0;
  if (input.studentPlan !== "none") {
    const plan = STUDENT_LOANS[input.studentPlan];
    studentLoan += Math.max(0, niPay - plan.threshold) * plan.rate;
  }
  if (input.postgraduateLoan) {
    studentLoan +=
      Math.max(0, niPay - POSTGRADUATE_LOAN.threshold) * POSTGRADUATE_LOAN.rate;
  }
  studentLoan = round2(studentLoan);

  // Pension deducted from pay: 80% of gross under relief at
  // source (the provider claims the other 20%), the full gross
  // amount under net pay (relief arrives through lower tax), and
  // nothing extra under salary sacrifice, where niPay is already
  // the reduced contractual salary.
  let pensionFromPay = 0;
  if (pensionGross > 0) {
    if (input.reliefMethod === "relief-at-source") {
      pensionFromPay = round2(pensionGross * 0.8);
    } else if (input.reliefMethod === "net-pay") {
      pensionFromPay = pensionGross;
    }
  }

  const takeHomeAnnual = round2(
    niPay - tax - ni - studentLoan - pensionFromPay,
  );

  // Net cost of the pension: take-home given up against the same
  // salary with no pension at all.
  let pensionNetCost = 0;
  if (pensionGross > 0) {
    const noPension = calculateSalaryAfterTax({
      ...input,
      pensionMode: "none",
    });
    pensionNetCost = round2(noPension.takeHomeAnnual - takeHomeAnnual);
  }

  const marginalRate =
    marginalTaxRate(taxable, input.region) + marginalNiRate(niPay);

  return {
    grossAnnual: round2(gross),
    allowance: round2(allowance),
    taxCodeUnrecognised: code.unrecognised,
    incomeTax: tax,
    nationalInsurance: ni,
    qualifyingEarnings: qe,
    pensionGross,
    employerPension,
    totalPension: round2(pensionGross + employerPension),
    pensionNetCost,
    studentLoan,
    takeHomeAnnual,
    takeHomeMonthly: round2(takeHomeAnnual / 12),
    takeHomeFourWeekly: round2(takeHomeAnnual / 13),
    takeHomeWeekly: round2(takeHomeAnnual / 52),
    takeHomeWorkingDay: round2(takeHomeAnnual / 260),
    effectiveRatePercent:
      gross > 0 ? round2(((tax + ni) / gross) * 100) : 0,
    marginalRatePercent: round2(marginalRate * 100),
    keepFromThousandRise: round2(1000 * (1 - marginalRate)),
  };
}

/** The page default: £30,000, rest of UK, 1257L, nothing optional. */
export const DEFAULT_INPUT: SalaryAfterTaxInput = {
  grossAnnual: 30000,
  region: "rest-uk",
  taxCode: "1257L",
  pensionMode: "none",
  pensionPercent: 5,
  reliefMethod: "relief-at-source",
  studentPlan: "none",
  postgraduateLoan: false,
  marriageAllowance: false,
  blindPersonsAllowance: false,
};
