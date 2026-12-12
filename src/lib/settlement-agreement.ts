/**
 * Settlement agreement maths — UK, 2026/27 rules checked
 * 12 December 2026 against GOV.UK termination-payments guidance,
 * the HMRC PENP rules and Acas settlement guidance.
 *
 * A settlement payment is a bundle, and each part is taxed by
 * what it actually is:
 *  - Qualifying termination payments (statutory redundancy,
 *    enhanced redundancy, ex-gratia compensation, non-cash
 *    benefits) share one combined £30,000 exemption: no income
 *    tax and no employee National Insurance inside it. Above
 *    £30,000 the excess is taxed at the employee's marginal
 *    income-tax rate, still with no employee NI; the employer
 *    pays Class 1A NI at 15% on the excess. That employer charge
 *    is never deducted from the employee's payment.
 *  - Earnings elements (PILON/PENP notice pay, holiday pay,
 *    unpaid wages, bonus, restrictive-covenant payments) are
 *    taxed as earnings in full, with employee NI, however the
 *    agreement labels them.
 *  - Employer pension contributions (within annual allowance)
 *    and legal fees paid direct to the employee's solicitor are
 *    separate: not taxed as earnings, and they do not use the
 *    £30,000 exemption.
 *
 * PENP (post-employment notice pay): where notice is not fully
 * worked and not paid separately, a slice of the severance equal
 * to basic pay for the unworked notice period is taxed as
 * earnings. This library estimates that slice as weekly basic
 * pay × unworked notice weeks, capped at the relevant
 * termination award excluding statutory redundancy. The full
 * statutory formula (BP × D ÷ P − T) is the employer payroll's
 * job; the figure here is labelled an estimate wherever shown.
 *
 * Income tax uses the incremental method — tax(other income +
 * taxable settlement elements) − tax(other income) — at
 * 2026/27 England, Wales and Northern Ireland rates. Scotland
 * has different bands, so a Scottish result is flagged as an
 * estimate on those rates. Employee NI is an annualised
 * estimate (8% between £12,570 and £50,270, 2% above); real NI
 * is calculated per pay period.
 *
 * This is an estimate from the figures entered. It is general
 * information, not legal or tax advice: a settlement agreement
 * only binds after independent advice on the actual documents.
 */

export type SettlementNation = "gb" | "scotland" | "northern-ireland";

export type NoticeHandling =
  | "worked" // notice worked in full: salary continues, no PENP
  | "garden-leave" // on garden leave: salary continues, no PENP
  | "pilon" // paid in lieu of notice, separately: earnings
  | "not-paid"; // notice not worked and not paid separately: PENP slice

export type SettlementMode = "itemised" | "lump-sum";

export type PaymentTiming = "before-p45" | "after-p45";

/** Weekly-pay cap for statutory redundancy from 6 April 2026. */
export const REDUNDANCY_WEEKLY_CAP: Record<SettlementNation, number> = {
  gb: 751,
  scotland: 751,
  "northern-ireland": 783,
};

/** Combined exemption for qualifying termination payments. */
export const TERMINATION_EXEMPTION = 30000;

/** Employer Class 1A NI rate on the excess over £30,000. */
export const EMPLOYER_CLASS_1A_RATE = 0.15;

function round2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, Number.isFinite(n) ? n : 0));
}

function money(n: number): number {
  return Math.max(0, Number.isFinite(n) ? n : 0);
}

/**
 * Statutory redundancy weeks, counting back from the leaving
 * date: 0.5 week per full year aged under 22, 1 week per year
 * aged 22–40, 1.5 weeks per year aged 41 or over, at most 20
 * years. The age used for each counted year is the age at the
 * start of that year of service (age on leaving − years back
 * − 1), so a 45-year-old with 8 years gets 4 years at the
 * 41-plus rate and 4 at the 22–40 rate — not 8 years at the
 * top rate. Exact birthdays and service dates can move a year
 * across a band edge; this is the standard approximation when
 * only age and complete years are known.
 */
export function statutoryRedundancyWeeks(
  ageOnLeaving: number,
  completeYears: number,
): number {
  const years = Math.min(20, Math.floor(clamp(completeYears, 0, 60)));
  let weeks = 0;
  for (let i = 0; i < years; i++) {
    const ageInYear = ageOnLeaving - i - 1;
    if (ageInYear >= 41) weeks += 1.5;
    else if (ageInYear >= 22) weeks += 1;
    else weeks += 0.5;
  }
  return weeks;
}

/**
 * Statutory redundancy pay: weeks × a week's pay capped at
 * £751 in Great Britain (£783 in Northern Ireland) for
 * redundancies on or after 6 April 2026, so the GB maximum is
 * 30 × £751 = £22,530. Needs at least 2 years' service and a
 * genuine redundancy; the caller decides eligibility.
 */
export function statutoryRedundancyPay(
  ageOnLeaving: number,
  completeYears: number,
  weeklyPay: number,
  nation: SettlementNation,
): number {
  if (completeYears < 2) return 0;
  const cappedWeekly = Math.min(money(weeklyPay), REDUNDANCY_WEEKLY_CAP[nation]);
  return round2(
    statutoryRedundancyWeeks(ageOnLeaving, completeYears) * cappedWeekly,
  );
}

/**
 * Statutory minimum notice from the employer: 1 week after
 * 1 month's service, then 1 week per complete year, maximum
 * 12 weeks. Complete years of 0 is treated as at least
 * 1 month's service.
 */
export function statutoryNoticeWeeks(completeYears: number): number {
  return Math.min(12, Math.max(1, Math.floor(clamp(completeYears, 0, 60))));
}

/**
 * Income tax for a total income at 2026/27 England, Wales and
 * Northern Ireland rates: personal allowance £12,570, tapered
 * by £1 for every £2 over £100,000 (nil at £125,140); 20% on
 * the first £37,700 of taxable income, 40% up to £125,140 of
 * taxable income, 45% above.
 */
export function incomeTax202627(totalIncome: number): number {
  const income = money(totalIncome);
  const personalAllowance = Math.max(
    0,
    12570 - Math.max(0, income - 100000) / 2,
  );
  const taxable = Math.max(0, income - personalAllowance);
  const basic = Math.min(taxable, 37700) * 0.2;
  const higher = Math.max(0, Math.min(taxable, 125140) - 37700) * 0.4;
  const additional = Math.max(0, taxable - 125140) * 0.45;
  return round2(basic + higher + additional);
}

/**
 * Employee National Insurance, annualised estimate: 8% between
 * £12,570 and £50,270, 2% above. Real NI is per pay period, so
 * this is labelled an estimate wherever it is shown.
 */
export function employeeNiAnnualised(totalEarnings: number): number {
  const earnings = money(totalEarnings);
  const main =
    Math.max(0, Math.min(earnings, 50270) - 12570) * 0.08;
  const upper = Math.max(0, earnings - 50270) * 0.02;
  return round2(main + upper);
}

/**
 * Tax deducted under an 0T code on a payment made after the
 * P45: no personal allowance, 20% / 40% / 45% from the first
 * pound. This is a cash-flow deduction, not the final bill.
 */
export function taxUnder0T(taxablePayment: number): number {
  const payment = money(taxablePayment);
  const basic = Math.min(payment, 37700) * 0.2;
  const higher = Math.max(0, Math.min(payment, 125140) - 37700) * 0.4;
  const additional = Math.max(0, payment - 125140) * 0.45;
  return round2(basic + higher + additional);
}

export interface SettlementInput {
  /** Age on the leaving date. */
  ageOnLeaving: number;
  /** Complete years of continuous service. */
  completeYears: number;
  /** Gross annual salary, £. Weekly pay is salary ÷ 52. */
  annualSalary: number;
  /** Days worked per week, for the holiday daily rate. */
  daysPerWeek: number;
  /** Contractual notice period, weeks. */
  contractualNoticeWeeks: number;
  noticeHandling: NoticeHandling;
  /** Holiday days accrued but untaken at the leaving date. */
  holidayDaysOwed: number;
  /** True only for a genuine redundancy (statutory redundancy). */
  isRedundancy: boolean;
  nation: SettlementNation;
  mode: SettlementMode;
  /**
   * Lump-sum mode: the employer's total cash offer, £. Assumed
   * to be the termination payment itself, excluding salary for
   * notice that is worked or on garden leave and excluding any
   * holiday pay or arrears paid separately through payroll.
   */
  totalOffer: number;
  /** Itemised mode: enhanced redundancy / ex-gratia compensation, £. */
  exGratia: number;
  /** Bonus, commission or wage arrears already earned, £ (earnings). */
  arrears: number;
  /** Restrictive-covenant payment, £ (earnings). */
  covenantPayment: number;
  /** Employer pension contribution in the package, £ (not cash). */
  pensionContribution: number;
  /** Legal-fee contribution paid direct to the solicitor, £ (not cash). */
  legalFeeContribution: number;
  /** Itemised statutory redundancy if known; undefined = calculate. */
  enteredStatutoryRedundancy?: number;
  /** Itemised PILON if known; undefined = notice weeks × weekly pay. */
  enteredPilon?: number;
  /** Itemised holiday pay if known; undefined = days × daily rate. */
  enteredHolidayPay?: number;
  /** Other taxable income already received this tax year, £. */
  otherIncome: number;
  /** Expected further taxable income this tax year, £. */
  expectedFurtherIncome: number;
  paymentTiming: PaymentTiming;
  /** Student loan being repaid — flagged as a warning only. */
  hasStudentLoan: boolean;
}

export interface SettlementResult {
  weeklyPay: number;
  monthlySalary: number;
  redundancyWeeks: number;
  /** Statutory redundancy pay (0 if not redundancy / under 2 years). */
  statutoryRedundancy: number;
  /** Notice weeks that apply: longer of contract and statutory. */
  noticeWeeks: number;
  /** Full notice pay for those weeks (uncapped weekly pay). */
  noticePay: number;
  holidayPay: number;
  /** What is owed without signing: redundancy + notice + holiday + arrears. */
  statutoryFloor: number;
  /**
   * The offer measured against the floor: cash in the package
   * plus notice salary where notice is worked or on garden
   * leave (the floor includes notice either way).
   */
  comparableOffer: number;
  /** Offer minus floor — the true price of waiving claims. */
  offerGap: number;
  offerGapMonths: number;
  comparableOfferMonths: number;
  /** Cash paid to the employee before tax (excludes pension/legal). */
  cashGross: number;
  /** Cash plus pension and legal-fee contributions. */
  totalPackage: number;
  /** Estimated PENP slice taxed as earnings (0 unless notice not paid). */
  penp: number;
  /** Ex-gratia element after any PENP slice is carved out. */
  exGratiaAfterPenp: number;
  /** Statutory redundancy + ex-gratia after PENP. */
  qualifyingTerminationPayment: number;
  /** Part of the qualifying payment inside the £30,000 exemption. */
  taxFreeAmount: number;
  /** Qualifying payment above £30,000: income tax, no employee NI. */
  excessOverExemption: number;
  /** PILON/PENP + holiday + arrears + covenant: tax and NI in full. */
  earningsElements: number;
  /** Earnings elements plus the excess over £30,000. */
  taxableSettlement: number;
  /** Incremental income tax on the taxable settlement elements. */
  incomeTax: number;
  /** Estimated employee NI on the earnings elements only. */
  employeeNi: number;
  /** Cash gross minus estimated tax and NI. */
  netCash: number;
  /** Employer Class 1A NI on the excess — employer cost, not deducted. */
  employerClass1A: number;
  /** Tax that would be deducted under 0T if paid after the P45. */
  taxDeducted0T: number;
  /** Likely over-deduction under 0T, reconciled later (cash-flow). */
  overDeduction0T: number;
  /** Net value of +1 month's salary as ex-gratia at this position. */
  extraMonthExGratiaNet: number;
  /** Net value of +1 month's salary as notice pay at this position. */
  extraMonthNoticeNet: number;
  /** Offer at or below the statutory floor. */
  belowFloor: boolean;
  /** Scottish taxpayer: bands differ, figures are an estimate. */
  scotlandFlag: boolean;
}

export function calculateSettlement(input: SettlementInput): SettlementResult {
  const annualSalary = money(input.annualSalary);
  const weeklyPay = annualSalary / 52;
  const monthlySalary = annualSalary / 12;
  const daysPerWeek = clamp(input.daysPerWeek || 5, 1, 7);

  const redundancyWeeks = input.isRedundancy
    ? statutoryRedundancyWeeks(input.ageOnLeaving, input.completeYears)
    : 0;
  const calculatedRedundancy = input.isRedundancy
    ? statutoryRedundancyPay(
        input.ageOnLeaving,
        input.completeYears,
        weeklyPay,
        input.nation,
      )
    : 0;
  const statutoryRedundancy = round2(
    input.enteredStatutoryRedundancy !== undefined
      ? money(input.enteredStatutoryRedundancy)
      : calculatedRedundancy,
  );

  const noticeWeeks = Math.max(
    clamp(input.contractualNoticeWeeks, 0, 104),
    statutoryNoticeWeeks(input.completeYears),
  );
  const calculatedNoticePay = noticeWeeks * weeklyPay;
  const noticePay = round2(
    input.noticeHandling === "pilon" && input.enteredPilon !== undefined
      ? money(input.enteredPilon)
      : calculatedNoticePay,
  );

  const dailyRate = annualSalary / (52 * daysPerWeek);
  const holidayPay = round2(
    input.enteredHolidayPay !== undefined
      ? money(input.enteredHolidayPay)
      : money(input.holidayDaysOwed) * dailyRate,
  );

  const arrears = round2(money(input.arrears));
  const covenant = round2(money(input.covenantPayment));
  const pension = round2(money(input.pensionContribution));
  const legal = round2(money(input.legalFeeContribution));

  const statutoryFloor = round2(
    statutoryRedundancy + noticePay + holidayPay + arrears,
  );

  // Cash in the package and the ex-gratia element, by mode.
  // Notice salary for worked / garden-leave notice is not part
  // of the termination payment, so it is not in cashGross; it
  // is added back only for the floor comparison, because the
  // floor includes notice however it is handled.
  let cashGross: number;
  let exGratiaGross: number;
  let pilonInPackage = 0;
  let holidayInPackage = 0;
  let arrearsInPackage = 0;
  let covenantInPackage = 0;

  if (input.mode === "lump-sum") {
    cashGross = round2(money(input.totalOffer));
    // The lump sum is treated as redundancy plus compensation;
    // any PENP slice is carved out below. Holiday pay and
    // arrears paid separately through payroll are not in it —
    // if the lump sum includes them, itemised mode is the
    // honest route, and the page says so.
    exGratiaGross = round2(Math.max(0, cashGross - statutoryRedundancy));
  } else {
    exGratiaGross = round2(money(input.exGratia));
    pilonInPackage = input.noticeHandling === "pilon" ? noticePay : 0;
    holidayInPackage = holidayPay;
    arrearsInPackage = arrears;
    covenantInPackage = covenant;
    cashGross = round2(
      statutoryRedundancy +
        exGratiaGross +
        pilonInPackage +
        holidayInPackage +
        arrearsInPackage +
        covenantInPackage,
    );
  }

  // PENP: notice not worked and not paid separately. The slice
  // is basic pay for the unworked notice, capped at the
  // relevant termination award excluding statutory redundancy
  // (here, the ex-gratia element). It never touches statutory
  // redundancy pay itself.
  const penp =
    input.noticeHandling === "not-paid"
      ? round2(Math.min(noticeWeeks * weeklyPay, exGratiaGross))
      : 0;
  const exGratiaAfterPenp = round2(exGratiaGross - penp);

  const qualifyingTerminationPayment = round2(
    statutoryRedundancy + exGratiaAfterPenp,
  );
  const taxFreeAmount = round2(
    Math.min(qualifyingTerminationPayment, TERMINATION_EXEMPTION),
  );
  const excessOverExemption = round2(
    Math.max(0, qualifyingTerminationPayment - TERMINATION_EXEMPTION),
  );

  const earningsElements = round2(
    pilonInPackage + penp + holidayInPackage + arrearsInPackage + covenantInPackage,
  );
  const taxableSettlement = round2(earningsElements + excessOverExemption);

  const otherIncome = money(input.otherIncome) + money(input.expectedFurtherIncome);
  const incomeTax = round2(
    incomeTax202627(otherIncome + taxableSettlement) -
      incomeTax202627(otherIncome),
  );
  const employeeNi = round2(
    employeeNiAnnualised(otherIncome + earningsElements) -
      employeeNiAnnualised(otherIncome),
  );
  const netCash = round2(cashGross - incomeTax - employeeNi);

  const employerClass1A = round2(excessOverExemption * EMPLOYER_CLASS_1A_RATE);

  const taxDeducted0T =
    input.paymentTiming === "after-p45" ? taxUnder0T(taxableSettlement) : 0;
  const overDeduction0T = round2(Math.max(0, taxDeducted0T - incomeTax));

  const noticeSalaryOutsidePackage =
    input.noticeHandling === "worked" || input.noticeHandling === "garden-leave"
      ? noticePay
      : 0;
  const comparableOffer = round2(cashGross + noticeSalaryOutsidePackage);
  const offerGap = round2(comparableOffer - statutoryFloor);

  // Negotiation levers: what one more month of salary is worth
  // net as ex-gratia (tax-free inside any remaining exemption,
  // taxed but NI-free above it) versus as notice pay (taxed
  // with NI in full), at this income position.
  const headroom = Math.max(0, TERMINATION_EXEMPTION - qualifyingTerminationPayment);
  const extraExGratiaTaxable = Math.max(0, monthlySalary - headroom);
  const extraMonthExGratiaNet = round2(
    monthlySalary -
      (incomeTax202627(otherIncome + taxableSettlement + extraExGratiaTaxable) -
        incomeTax202627(otherIncome + taxableSettlement)),
  );
  const extraMonthNoticeNet = round2(
    monthlySalary -
      (incomeTax202627(otherIncome + taxableSettlement + monthlySalary) -
        incomeTax202627(otherIncome + taxableSettlement)) -
      (employeeNiAnnualised(otherIncome + earningsElements + monthlySalary) -
        employeeNiAnnualised(otherIncome + earningsElements)),
  );

  return {
    weeklyPay: round2(weeklyPay),
    monthlySalary: round2(monthlySalary),
    redundancyWeeks,
    statutoryRedundancy,
    noticeWeeks,
    noticePay,
    holidayPay,
    statutoryFloor,
    comparableOffer,
    offerGap,
    offerGapMonths:
      monthlySalary > 0 ? round2(offerGap / monthlySalary) : 0,
    comparableOfferMonths:
      monthlySalary > 0 ? round2(comparableOffer / monthlySalary) : 0,
    cashGross,
    totalPackage: round2(cashGross + pension + legal),
    penp,
    exGratiaAfterPenp,
    qualifyingTerminationPayment,
    taxFreeAmount,
    excessOverExemption,
    earningsElements,
    taxableSettlement,
    incomeTax,
    employeeNi,
    netCash,
    employerClass1A,
    taxDeducted0T,
    overDeduction0T,
    extraMonthExGratiaNet,
    extraMonthNoticeNet,
    belowFloor: offerGap <= 0,
    scotlandFlag: input.nation === "scotland",
  };
}
