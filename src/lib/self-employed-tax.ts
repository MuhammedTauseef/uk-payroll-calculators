import { INCOME_TAX, SCOTTISH_TAX } from "./rates.ts";
import { personalAllowanceFor } from "./takehome.ts";
import {
  calculateStudentLoan,
  type StudentLoanPlanId,
} from "./student-loan.ts";
import type { TaxNation } from "./income-tax-bands.ts";

/**
 * Self-employed (sole trader) tax for 2026/27 — GOV.UK rules
 * ("Income Tax rates and Personal Allowances", "Self-employed
 * National Insurance rates", read 29 November 2026):
 *
 *   Income Tax: Personal Allowance £12,570 (tapered over £100,000),
 *   then 20% / 40% / 45% in England, Wales and Northern Ireland, or
 *   the Scottish bands for Scottish taxpayers.
 *   Class 4 National Insurance: 6% on profits between £12,570 and
 *   £50,270, 2% above £50,270.
 *   Class 2: nothing to pay — profits of £7,105 or more are
 *   "treated as paid", so the year counts for the State Pension.
 *   Below £7,105 the trader can pay voluntary Class 2 at £3.65 a
 *   week (£189.80 a year) to protect the year.
 *   Trading allowance: £1,000 of trading income tax-free; it can be
 *   used instead of deducting actual expenses.
 *
 * Pension contributions paid into a personal pension (relief at
 * source) work the way Self Assessment works them: they reduce
 * adjusted net income for the Personal Allowance taper and extend
 * the basic-rate band by the gross amount. They do not reduce
 * Class 4.
 *
 * Payments on account: if the bill is £1,000 or more, HMRC asks
 * for two advance payments of half the bill — the first on the
 * same 31 January the bill itself is due. That is why a first year
 * in business can mean paying 150% of a year's tax in one month.
 */

export const TRADING_ALLOWANCE = 1000;
export const CLASS_2_TREATED_AS_PAID_THRESHOLD = 7105;
export const CLASS_2_VOLUNTARY_WEEKLY = 3.65;
export const CLASS_4_LOWER = 12570;
export const CLASS_4_UPPER = 50270;

export interface SelfEmployedInput {
  turnover: number;
  expenses: number;
  /** Use the £1,000 trading allowance instead of expenses. */
  useTradingAllowance: boolean;
  nation: TaxNation;
  /** Gross pension contributions (with tax relief added), £. */
  pensionGross: number;
  studentLoanPlan: StudentLoanPlanId | null;
  hasPostgraduateLoan: boolean;
}

export interface SelfEmployedResult {
  turnover: number;
  deductible: number;
  profit: number;
  personalAllowance: number;
  incomeTax: number;
  class4: number;
  /** Class 2 status in plain words. */
  class2Status: "treated-as-paid" | "voluntary" | "none";
  class2VoluntaryAnnual: number;
  studentLoan: number;
  /** Tax + Class 4 + student loan — the Self Assessment bill. */
  bill: number;
  /** Each payment on account (two per year), £. */
  paymentOnAccountEach: number;
  /** Bill + first payment on account — the first 31 January hit. */
  firstJanuaryTotal: number;
  takeHome: number;
}

function round2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

function taxWithBandExtension(
  profit: number,
  personalAllowance: number,
  pensionGross: number,
  nation: TaxNation,
): number {
  const taxable = Math.max(0, profit - personalAllowance);
  if (nation === "scotland") {
    // Relief at source extends the Scottish basic-rate band; every
    // cumulative limit above the starter band moves by the gross
    // contribution.
    let remaining = taxable;
    let tax = 0;
    let lower = 0;
    SCOTTISH_TAX.bands.forEach((band, i) => {
      if (remaining <= 0) return;
      const limit =
        band.limit === Number.POSITIVE_INFINITY
          ? band.limit
          : band.limit + (i >= 1 ? pensionGross : 0);
      const width = limit - lower;
      const slice = Math.min(remaining, width);
      tax += slice * band.rate;
      remaining -= slice;
      lower = limit;
    });
    return tax;
  }
  const basicWidth = INCOME_TAX.basicRateBand + pensionGross;
  const higherWidth =
    INCOME_TAX.additionalRateThreshold - INCOME_TAX.basicRateBand;
  const basic = Math.min(taxable, basicWidth);
  const higher = Math.min(Math.max(0, taxable - basicWidth), higherWidth);
  const additional = Math.max(0, taxable - basicWidth - higherWidth);
  return (
    basic * INCOME_TAX.basicRate +
    higher * INCOME_TAX.higherRate +
    additional * INCOME_TAX.additionalRate
  );
}

export function calculateSelfEmployedTax(
  input: SelfEmployedInput,
): SelfEmployedResult {
  const turnover = Math.max(0, input.turnover || 0);
  const expenses = Math.max(0, input.expenses || 0);
  const deductible = input.useTradingAllowance
    ? Math.min(TRADING_ALLOWANCE, turnover)
    : Math.min(expenses, turnover);
  const profit = Math.max(0, turnover - deductible);
  const pensionGross = Math.max(0, input.pensionGross || 0);

  const adjustedNetIncome = Math.max(0, profit - pensionGross);
  const pa = personalAllowanceFor(adjustedNetIncome);
  const incomeTax = taxWithBandExtension(
    profit,
    pa,
    pensionGross,
    input.nation,
  );

  const class4 =
    Math.max(0, Math.min(profit, CLASS_4_UPPER) - CLASS_4_LOWER) * 0.06 +
    Math.max(0, profit - CLASS_4_UPPER) * 0.02;

  const class2Status: SelfEmployedResult["class2Status"] =
    profit >= CLASS_2_TREATED_AS_PAID_THRESHOLD
      ? "treated-as-paid"
      : profit > 0
        ? "voluntary"
        : "none";

  const studentLoan = input.studentLoanPlan
    ? calculateStudentLoan({
        annualIncome: profit,
        undergraduatePlan: input.studentLoanPlan,
        hasPostgraduateLoan: input.hasPostgraduateLoan,
      }).totalAnnual
    : 0;

  const bill = incomeTax + class4 + studentLoan;
  const paymentOnAccountEach = bill >= 1000 ? bill / 2 : 0;

  return {
    turnover: round2(turnover),
    deductible: round2(deductible),
    profit: round2(profit),
    personalAllowance: round2(pa),
    incomeTax: round2(incomeTax),
    class4: round2(class4),
    class2Status,
    class2VoluntaryAnnual: round2(CLASS_2_VOLUNTARY_WEEKLY * 52),
    studentLoan: round2(studentLoan),
    bill: round2(bill),
    paymentOnAccountEach: round2(paymentOnAccountEach),
    firstJanuaryTotal: round2(bill + paymentOnAccountEach),
    takeHome: round2(profit - bill),
  };
}
