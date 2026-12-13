/**
 * Salary overpayment repayment maths (2026/27, England, Wales and
 * Northern Ireland bands, National Insurance category A).
 *
 * Headline method: net received = take-home including the
 * overpayment minus take-home without it, worked out at the
 * employee's own marginal rates (the difference method), so an
 * overpayment that crosses a tax or National Insurance band is
 * split across the bands rather than taxed at one flat rate.
 */

export type PensionType = "net-pay" | "salary-sacrifice" | "relief-at-source" | "none";
export type LoanPlan = "none" | "plan1" | "plan2" | "plan4" | "plan5" | "postgraduate";

export const LOAN_THRESHOLDS: Record<Exclude<LoanPlan, "none">, number> = {
  plan1: 26900,
  plan2: 29385,
  plan4: 33795,
  plan5: 25000,
  postgraduate: 21000,
};

const round2 = (n: number) => Math.round(n * 100) / 100;

/** Income Tax on annual taxable pay, 2026/27 rUK bands. */
export function incomeTaxAnnual(taxablePay: number, personalAllowance = 12570): number {
  const pa =
    taxablePay > 100000
      ? Math.max(0, personalAllowance - Math.floor((taxablePay - 100000) / 2))
      : personalAllowance;
  const taxable = Math.max(0, taxablePay - pa);
  const basic = Math.min(taxable, 37700);
  const higher = Math.min(Math.max(0, taxable - 37700), 125140 - 50270);
  const additional = Math.max(0, taxable - 37700 - (125140 - 50270));
  return round2(basic * 0.2 + higher * 0.4 + additional * 0.45);
}

/** Employee Class 1 National Insurance, category A, annualised. */
export function employeeNiAnnual(pay: number): number {
  const main = Math.max(0, Math.min(pay, 50270) - 12570) * 0.08;
  const upper = Math.max(0, pay - 50270) * 0.02;
  return round2(main + upper);
}

export function studentLoanAnnual(pay: number, plan: LoanPlan): number {
  if (plan === "none") return 0;
  const rate = plan === "postgraduate" ? 0.06 : 0.09;
  return round2(Math.max(0, pay - LOAN_THRESHOLDS[plan]) * rate);
}

export interface OverpaymentInput {
  grossOverpaid: number;
  annualSalary: number;
  pensionPercent: number;
  pensionType: PensionType;
  loanPlan: LoanPlan;
  months: number;
  amountDemanded: number | null;
  /** Actual payslip deductions, when known: these override the estimate. */
  actualTax: number | null;
  actualNi: number | null;
  actualPension: number | null;
  actualLoan: number | null;
}

export interface OverpaymentResult {
  grossOverpaid: number;
  pensionTaken: number;
  taxTaken: number;
  niTaken: number;
  loanTaken: number;
  netReceived: number;
  monthlyInstalment: number;
  finalInstalment: number;
  months: number;
  demandedDifference: number | null;
  verdict: string | null;
  payslipBased: boolean;
}

export function calculateOverpayment(input: OverpaymentInput): OverpaymentResult {
  const g = Math.max(0, input.grossOverpaid);
  const salary = Math.max(0, input.annualSalary);
  const pensionRate = input.pensionType === "none" ? 0 : Math.max(0, input.pensionPercent) / 100;

  // Pension taken from the overpaid pay itself.
  const estimatedPension = round2(g * pensionRate);

  // Taxable pay: net-pay and salary-sacrifice pension reduce it,
  // relief at source does not (relief runs through the scheme).
  const taxPensionRate =
    input.pensionType === "net-pay" || input.pensionType === "salary-sacrifice"
      ? pensionRate
      : 0;
  const estimatedTax = round2(
    incomeTaxAnnual((salary + g) * (1 - taxPensionRate)) -
      incomeTaxAnnual(salary * (1 - taxPensionRate)),
  );

  // National Insurance and student loan pay: only salary sacrifice
  // reduces them, because contractual gross pay itself is lower.
  const niRate = input.pensionType === "salary-sacrifice" ? pensionRate : 0;
  const estimatedNi = round2(
    employeeNiAnnual((salary + g) * (1 - niRate)) - employeeNiAnnual(salary * (1 - niRate)),
  );
  const estimatedLoan = round2(
    studentLoanAnnual((salary + g) * (1 - niRate), input.loanPlan) -
      studentLoanAnnual(salary * (1 - niRate), input.loanPlan),
  );

  const payslipBased =
    input.actualTax !== null ||
    input.actualNi !== null ||
    input.actualPension !== null ||
    input.actualLoan !== null;

  const pensionTaken = input.actualPension ?? estimatedPension;
  const taxTaken = input.actualTax ?? estimatedTax;
  const niTaken = input.actualNi ?? estimatedNi;
  const loanTaken = input.actualLoan ?? estimatedLoan;
  const netReceived = round2(g - pensionTaken - taxTaken - niTaken - loanTaken);

  const months = Math.max(1, Math.round(input.months) || 1);
  const monthlyInstalment =
    netReceived > 0 ? Math.ceil((netReceived / months) * 100) / 100 : 0;
  const finalInstalment =
    netReceived > 0
      ? round2(netReceived - monthlyInstalment * (months - 1))
      : 0;

  let demandedDifference: number | null = null;
  let verdict: string | null = null;
  if (input.amountDemanded !== null && input.amountDemanded > 0) {
    demandedDifference = round2(input.amountDemanded - netReceived);
    if (input.amountDemanded > g + 1) {
      verdict =
        "Higher than the gross overpayment: query this in writing before agreeing anything. Nobody can owe back more in cash than the gross amount that was overpaid.";
    } else if (Math.abs(input.amountDemanded - g) <= Math.max(5, g * 0.02) && g - netReceived > 5) {
      verdict =
        "This looks like the gross figure, not the net cash you received. Ask payroll how Income Tax and National Insurance are being corrected, because repaying gross without that correction means paying back money that went to HMRC, not to you.";
    } else if (Math.abs(demandedDifference) <= Math.max(5, netReceived * 0.02)) {
      verdict =
        "This broadly matches the net amount you actually received. Check it against your payslips, then agree instalments you can afford.";
    } else if (demandedDifference > 0) {
      verdict =
        "This is more than the estimated net you received. Ask for the period-by-period breakdown showing gross, tax, National Insurance, pension and student loan for each affected payslip.";
    } else {
      verdict =
        "This is less than the estimated net you received, which can happen where payroll is recovering through reduced gross pay instead. Ask for the breakdown so the method is clear.";
    }
  }

  return {
    grossOverpaid: g,
    pensionTaken,
    taxTaken,
    niTaken,
    loanTaken,
    netReceived,
    monthlyInstalment,
    finalInstalment,
    months,
    demandedDifference,
    verdict,
    payslipBased,
  };
}
