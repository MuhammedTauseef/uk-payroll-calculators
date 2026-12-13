/**
 * Paid twice in one month: PAYE spike and next-pay normalisation
 * (2026/27, England, Wales and Northern Ireland bands, tax code
 * 1257L unless BR or D0 is chosen, National Insurance category A).
 *
 * Income Tax on a cumulative code is tax due to date minus tax
 * already paid. Free pay for code 1257 is £1,048.26 a month under
 * the HMRC tax table routine and the basic-rate band builds up at
 * £37,700 / 12 a month. National Insurance and student loan
 * repayments are per pay period, so combining two wages into one
 * period uses those thresholds once instead of twice.
 */

export type TaxBasis = "cumulative" | "month1";
export type TaxCodeKind = "1257L" | "BR" | "D0";
export type NextPay = "empty-then-normal" | "normal-next" | "no-more-pay";
export type LoanPlan = "none" | "plan1" | "plan2" | "plan4" | "plan5" | "postgraduate";

export const LOAN_THRESHOLDS: Record<Exclude<LoanPlan, "none">, number> = {
  plan1: 26900,
  plan2: 29385,
  plan4: 33795,
  plan5: 25000,
  postgraduate: 21000,
};

const round2 = (n: number) => Math.round(n * 100) / 100;
const MONTHLY_FREE_PAY = 1048.26;
const MONTHLY_BASIC_BAND = 37700 / 12;
const MONTHLY_ADDITIONAL_BAND = 112570 / 12;

/** Cumulative tax due to date on taxable pay to date in a tax month. */
export function cumulativeTaxDue(taxablePayToDate: number, taxMonth: number, code: TaxCodeKind): number {
  if (code === "BR") return round2(Math.max(0, taxablePayToDate) * 0.2);
  if (code === "D0") return round2(Math.max(0, taxablePayToDate) * 0.4);
  const freePay = MONTHLY_FREE_PAY * taxMonth;
  const taxable = Math.floor(Math.max(0, taxablePayToDate - freePay));
  const basicBand = MONTHLY_BASIC_BAND * taxMonth;
  const additionalBand = MONTHLY_ADDITIONAL_BAND * taxMonth;
  const basic = Math.min(taxable, basicBand);
  const higher = Math.min(Math.max(0, taxable - basicBand), additionalBand - basicBand);
  const additional = Math.max(0, taxable - additionalBand);
  return round2(basic * 0.2 + higher * 0.4 + additional * 0.45);
}

/** Employee National Insurance for one monthly period, category A. */
export function monthlyNi(pay: number): number {
  const main = Math.max(0, Math.min(pay, 4189) - 1048) * 0.08;
  const upper = Math.max(0, pay - 4189) * 0.02;
  return round2(main + upper);
}

/** Student loan deduction for one monthly period, rounded down. */
export function monthlyLoan(pay: number, plan: LoanPlan): number {
  if (plan === "none") return 0;
  const rate = plan === "postgraduate" ? 0.06 : 0.09;
  return Math.floor(Math.max(0, pay - LOAN_THRESHOLDS[plan] / 12) * rate);
}

export interface PaidTwiceInput {
  normalMonthlyGross: number;
  secondAmount: number;
  taxMonth: number;
  basis: TaxBasis;
  code: TaxCodeKind;
  pensionPercent: number;
  pensionType: "none" | "net-pay" | "salary-sacrifice";
  loanPlan: LoanPlan;
  nextPay: NextPay;
}

export interface PaidTwiceResult {
  doubleGross: number;
  taxBefore: number;
  normalMonthTax: number;
  doubleMonthTax: number;
  spike: number;
  nextTax: number | null;
  nextLabel: string;
  niCombined: number;
  niSeparate: number;
  niDifference: number;
  loanCombined: number;
  loanSeparate: number;
  loanExtra: number;
}

export function calculatePaidTwice(input: PaidTwiceInput): PaidTwiceResult {
  const normal = Math.max(0, input.normalMonthlyGross);
  const second = Math.max(0, input.secondAmount);
  const month = Math.min(12, Math.max(1, Math.round(input.taxMonth) || 1));
  const pensionRate = input.pensionType === "none" ? 0 : Math.max(0, input.pensionPercent) / 100;
  const taxableFactor = 1 - pensionRate;
  const niFactor = input.pensionType === "salary-sacrifice" ? 1 - pensionRate : 1;

  // Steady pay before the double month is assumed and labelled on
  // the page; year-to-date figures from a real payslip beat it.
  const payBefore = normal * taxableFactor * (month - 1);
  const taxBefore =
    input.basis === "cumulative" && month > 1
      ? cumulativeTaxDue(payBefore, month - 1, input.code)
      : 0;

  let normalMonthTax: number;
  let doubleMonthTax: number;
  if (input.basis === "month1") {
    // Month 1 basis: each period taxed alone as if it were month 1.
    normalMonthTax = cumulativeTaxDue(normal * taxableFactor, 1, input.code);
    doubleMonthTax = cumulativeTaxDue((normal + second) * taxableFactor, 1, input.code);
  } else {
    normalMonthTax = round2(
      cumulativeTaxDue(payBefore + normal * taxableFactor, month, input.code) - taxBefore,
    );
    doubleMonthTax = round2(
      cumulativeTaxDue(payBefore + (normal + second) * taxableFactor, month, input.code) -
        taxBefore,
    );
  }

  let nextTax: number | null = null;
  let nextLabel = "";
  if (input.basis === "month1") {
    nextTax = normalMonthTax;
    nextLabel =
      "On a Month 1 basis there is no cumulative catch-up inside payroll: the next normal payment is taxed on its own, so the double-month excess is not refunded in that payslip.";
  } else if (input.nextPay === "no-more-pay" || month >= 12) {
    nextTax = null;
    nextLabel =
      "With no later payment from this employer in the same tax year, there is no payslip to carry the correction. It waits for a P45 used by a new employer, a revised tax code, or HMRC's P800 check after 5 April.";
  } else if (input.nextPay === "empty-then-normal") {
    const nextMonth = month + 2;
    if (nextMonth > 12) {
      nextTax = null;
      nextLabel =
        "The next normal payment falls in the new tax year, so the correction for this year waits for HMRC's year-end check rather than appearing in a payslip.";
    } else {
      const payToNext = payBefore + (normal + second + normal) * taxableFactor;
      nextTax = round2(cumulativeTaxDue(payToNext, nextMonth, input.code) - taxBefore - doubleMonthTax);
      nextLabel =
        nextTax < 0
          ? "That next payslip carries a refund element: cumulative tax due has fallen below tax already paid, so payroll adds the difference back through the payslip."
          : "That is well below a normal month's tax, because free pay and bands moved forward through the empty month while pay did not.";
    }
  } else {
    const nextMonth = month + 1;
    const payToNext = payBefore + (normal + second + normal) * taxableFactor;
    nextTax = round2(cumulativeTaxDue(payToNext, nextMonth, input.code) - taxBefore - doubleMonthTax);
    nextLabel =
      nextTax < 0
        ? "That next payslip carries a refund element: cumulative tax due has fallen below tax already paid."
        : "Compare it with a normal month: the cumulative system is handing back part of the spike.";
  }

  const niCombined = monthlyNi((normal + second) * niFactor);
  const niSeparate = round2(monthlyNi(normal * niFactor) + monthlyNi(second * niFactor));
  const loanCombined = monthlyLoan((normal + second) * niFactor, input.loanPlan);
  const loanSeparate = monthlyLoan(normal * niFactor, input.loanPlan) + monthlyLoan(second * niFactor, input.loanPlan);

  return {
    doubleGross: round2(normal + second),
    taxBefore,
    normalMonthTax,
    doubleMonthTax,
    spike: round2(doubleMonthTax - normalMonthTax),
    nextTax,
    nextLabel,
    niCombined,
    niSeparate,
    niDifference: round2(niCombined - niSeparate),
    loanCombined,
    loanSeparate,
    loanExtra: loanCombined - loanSeparate,
  };
}
