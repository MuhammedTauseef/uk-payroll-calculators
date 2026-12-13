/**
 * Week 53 / week 54 / week 56 payroll maths (2026/27, England,
 * Wales and Northern Ireland bands, National Insurance category A).
 *
 * Income Tax on the extra payday follows CWG2 section 1.13: the
 * payment is taxed on a one-period basis using the week 1 table
 * for weekly pay, week 2 for fortnightly pay and week 4 for
 * four-weekly pay, unless total free pay to week 52 already covers
 * total pay for the year, in which case no PAYE is deducted.
 * Free pay for code 1257 is £241.92 a week under the HMRC tax
 * table routine. National Insurance and student loan deductions
 * use the normal thresholds for the extra pay period.
 */

export type PayFrequency = "weekly" | "fortnightly" | "four-weekly";
export type LoanPlan = "none" | "plan1" | "plan2" | "plan4" | "plan5" | "postgraduate";
export type CodeKind = "suffix" | "BR" | "D0" | "NT" | "K";

export const LOAN_THRESHOLDS: Record<Exclude<LoanPlan, "none">, number> = {
  plan1: 26900,
  plan2: 29385,
  plan4: 33795,
  plan5: 25000,
  postgraduate: 21000,
};

const round2 = (n: number) => Math.round(n * 100) / 100;

export const FREQUENCY: Record<
  PayFrequency,
  { weeks: number; usualPeriods: number; fpsWeek: number; label: string }
> = {
  weekly: { weeks: 1, usualPeriods: 52, fpsWeek: 53, label: "week 53" },
  fortnightly: { weeks: 2, usualPeriods: 26, fpsWeek: 54, label: "week 54" },
  "four-weekly": { weeks: 4, usualPeriods: 13, fpsWeek: 56, label: "week 56" },
};

/** Weekly free pay for a suffix code number, HMRC table routine. */
export function weeklyFreePay(codeNumber: number): number {
  const annual = Math.max(0, codeNumber) * 10 + 9;
  // Table A routine: code 1257 gives £241.92 a week (£1,048.26 a
  // month), a penny above the plain rounded-up division.
  return Math.ceil((annual / 52) * 100) / 100 + 0.01;
}

/** Tax on one period's taxable pay using one period of bands. */
function periodTax(taxablePay: number, weeks: number): number {
  const taxable = Math.floor(Math.max(0, taxablePay));
  const basicBand = (37700 / 52) * weeks;
  const additionalBand = (112570 / 52) * weeks;
  const basic = Math.min(taxable, basicBand);
  const higher = Math.min(Math.max(0, taxable - basicBand), additionalBand - basicBand);
  const additional = Math.max(0, taxable - additionalBand);
  return round2(basic * 0.2 + higher * 0.4 + additional * 0.45);
}

/** Statutory tax on total annual pay with the code's allowance. */
function annualTax(totalPay: number, codeNumber: number): number {
  const allowance = Math.max(0, codeNumber) * 10;
  const pa =
    totalPay > 100000
      ? Math.max(0, allowance - Math.floor((totalPay - 100000) / 2))
      : allowance;
  const taxable = Math.max(0, totalPay - pa);
  const basic = Math.min(taxable, 37700);
  const higher = Math.min(Math.max(0, taxable - 37700), 125140 - 50270);
  const additional = Math.max(0, taxable - 37700 - (125140 - 50270));
  return round2(basic * 0.2 + higher * 0.4 + additional * 0.45);
}

export interface Week53Input {
  grossPay: number;
  frequency: PayFrequency;
  codeKind: CodeKind;
  codeNumber: number;
  loanPlan: LoanPlan;
  /** Optional: total gross pay for the year including the extra payday. */
  totalPayForYear: number | null;
}

export interface Week53Result {
  fpsWeek: number;
  periodLabel: string;
  grossPay: number;
  freePay: number;
  taxablePay: number;
  incomeTax: number;
  employeeNi: number;
  studentLoan: number;
  takeHome: number;
  employerNi: number;
  employerCost: number;
  totalPayForYear: number;
  taxStillToPay: number | null;
  freePayCoversYear: boolean;
}

export function calculateWeek53(input: Week53Input): Week53Result {
  const freq = FREQUENCY[input.frequency];
  const gross = Math.max(0, input.grossPay);
  const freePay = round2(weeklyFreePay(input.codeNumber) * freq.weeks);

  const steadyTotal = gross * (freq.usualPeriods + 1);
  const totalPayForYear =
    input.totalPayForYear !== null && input.totalPayForYear > 0
      ? input.totalPayForYear
      : round2(steadyTotal);

  // CWG2 free-pay test: on a cumulative suffix code, if total free
  // pay to week 52 already covers total pay for the year including
  // the extra payday, deduct no PAYE from the extra payment.
  const freePayToWeek52 = round2(weeklyFreePay(input.codeNumber) * 52);
  const freePayCoversYear =
    input.codeKind === "suffix" && freePayToWeek52 >= totalPayForYear;

  let incomeTax: number;
  let taxablePay: number;
  if (input.codeKind === "NT" || freePayCoversYear) {
    incomeTax = 0;
    taxablePay = 0;
  } else if (input.codeKind === "BR") {
    taxablePay = Math.floor(gross);
    incomeTax = round2(taxablePay * 0.2);
  } else if (input.codeKind === "D0") {
    taxablePay = Math.floor(gross);
    incomeTax = round2(taxablePay * 0.4);
  } else if (input.codeKind === "K") {
    // K code: extra period pay plus the pay adjustment, capped at
    // 50 percent of pay.
    taxablePay = Math.floor(gross + freePay);
    incomeTax = Math.min(periodTax(gross + freePay, freq.weeks), round2(gross * 0.5));
  } else {
    taxablePay = Math.floor(Math.max(0, gross - freePay));
    incomeTax = periodTax(gross - freePay, freq.weeks);
  }

  const primaryThreshold = 242 * freq.weeks;
  const upperEarningsLimit = 967 * freq.weeks;
  const secondaryThreshold = 96 * freq.weeks;
  const employeeNi = round2(
    Math.max(0, Math.min(gross, upperEarningsLimit) - primaryThreshold) * 0.08 +
      Math.max(0, gross - upperEarningsLimit) * 0.02,
  );
  const employerNi = round2(Math.max(0, gross - secondaryThreshold) * 0.15);

  let studentLoan = 0;
  if (input.loanPlan !== "none") {
    const periodsPerYear = 52 / freq.weeks;
    const threshold = LOAN_THRESHOLDS[input.loanPlan] / periodsPerYear;
    const rate = input.loanPlan === "postgraduate" ? 0.06 : 0.09;
    studentLoan = Math.floor(Math.max(0, gross - threshold) * rate);
  }

  // Estimated tax still to pay: statutory tax on total pay for the
  // year less PAYE deducted across the usual periods (cumulative
  // to week 52 on steady pay) and the extra period. Only meaningful
  // for a suffix code.
  let taxStillToPay: number | null = null;
  if (input.codeKind === "suffix") {
    const usualPay = totalPayForYear - gross;
    const taxableToWeek52 = Math.floor(Math.max(0, usualPay - freePayToWeek52));
    const basic = Math.min(taxableToWeek52, 37700);
    const higher = Math.min(Math.max(0, taxableToWeek52 - 37700), 125140 - 50270);
    const additional = Math.max(0, taxableToWeek52 - 37700 - (125140 - 50270));
    const payeUsual = round2(basic * 0.2 + higher * 0.4 + additional * 0.45);
    taxStillToPay = round2(annualTax(totalPayForYear, input.codeNumber) - payeUsual - incomeTax);
  }

  return {
    fpsWeek: freq.fpsWeek,
    periodLabel: freq.label,
    grossPay: gross,
    freePay,
    taxablePay,
    incomeTax,
    employeeNi,
    studentLoan,
    takeHome: round2(gross - incomeTax - employeeNi - studentLoan),
    employerNi,
    employerCost: round2(gross + employerNi),
    totalPayForYear,
    taxStillToPay,
    freePayCoversYear,
  };
}
