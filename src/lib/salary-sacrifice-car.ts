import { calculateTakeHome, incomeTaxFor } from "./takehome.ts";
import { employerNiFor } from "./salary-sacrifice.ts";

/**
 * Salary sacrifice car maths — UK, 2026/27.
 *
 * Verified against GOV.UK/HMRC on 10 December 2026:
 * - Income Tax (England, Wales, NI) and employee NI bands come from
 *   src/lib/takehome.ts (2026/27). Scotland has different income tax
 *   bands and is not modelled.
 * - Company car BiK appropriate percentages: EV (0g/km) 3% in
 *   2025/26, 4% in 2026/27, 5% in 2027/28, 7% in 2028/29, 9% in
 *   2029/30, 10% announced for 2030/31. Plug-in hybrids (1–50g/km)
 *   are banded by electric range until 2027/28, then a flat 18% in
 *   2028/29 and 19% in 2029/30. Petrol bands rise 1 point per 5g/km
 *   to a 37% cap (38%/39%/40% from 2028/29). Diesel supplement +4%
 *   unless RDE2-compliant, capped at the year's maximum.
 *   Sources: GOV.UK "CO2 emissions tables of rates"; Budget 2026
 *   Annex A; HMRC Booklet 480 Appendix 2.
 * - Optional remuneration (OpRA): for cars over 75g/km CO2 the
 *   taxable amount is the higher of salary given up and the normal
 *   BiK cash equivalent. For cars at 75g/km or less OpRA does not
 *   apply — tax is on the BiK cash equivalent only.
 *   Sources: GOV.UK "Salary sacrifice for employers"; HMRC Booklet
 *   480 Appendix 12.
 * - Sacrifice must not reduce cash earnings below National Minimum
 *   Wage. NLW (21+) £12.71/hr from 1 April 2026; £13.21 announced
 *   from 1 April 2027.
 * - Employer NI 15% above £5,000 secondary threshold; Class 1A NI
 *   on the benefit 15%.
 */

export const EV_BIK_BY_YEAR: { taxYear: string; percent: number }[] = [
  { taxYear: "2025/26", percent: 3 },
  { taxYear: "2026/27", percent: 4 },
  { taxYear: "2027/28", percent: 5 },
  { taxYear: "2028/29", percent: 7 },
  { taxYear: "2029/30", percent: 9 },
  { taxYear: "2030/31 (announced)", percent: 10 },
];

export interface SalarySacrificeCarInput {
  grossSalary: number;
  monthlySacrifice: number;
  p11dValue: number;
  bikPercent: number;
  co2: number;
  personalLeaseMonthly: number;
  hoursPerWeek: number;
}

export interface SalarySacrificeCarResult {
  reducedSalary: number;
  annualSacrifice: number;
  incomeTaxSaved: number;
  employeeNiSaved: number;
  bikCashEquivalent: number;
  taxableBenefit: number;
  opraApplies: boolean;
  bikTaxAnnual: number;
  takeHomeGivenUpAnnual: number;
  netCostMonthly: number;
  netCostAnnual: number;
  savingVsNetPayMonthly: number;
  savingVsPersonalLeaseMonthly: number;
  breakEvenPersonalLeaseMonthly: number;
  employerNiSaved: number;
  class1aAnnual: number;
  nmwFloorAnnual: number;
  belowNmwFloor: boolean;
  beforeNetMonthly: number;
  afterNetMonthlyBeforeBikTax: number;
}

function round2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

export function calculateSalarySacrificeCar(
  input: SalarySacrificeCarInput,
): SalarySacrificeCarResult {
  const gross = Math.max(0, input.grossSalary || 0);
  const annualSacrifice = Math.min(
    gross,
    Math.max(0, (input.monthlySacrifice || 0) * 12),
  );
  const reduced = gross - annualSacrifice;
  const before = calculateTakeHome({ annualSalary: gross });
  const after = calculateTakeHome({ annualSalary: reduced });

  const bikCashEquivalent =
    Math.max(0, input.p11dValue || 0) *
    (Math.max(0, input.bikPercent || 0) / 100);
  const opraApplies = (input.co2 || 0) > 75;
  const taxableBenefit = opraApplies
    ? Math.max(annualSacrifice, bikCashEquivalent)
    : bikCashEquivalent;

  // BiK tax: extra income tax from adding the taxable benefit on top
  // of the reduced salary (captures band edges and PA taper).
  const bikTaxAnnual = Math.max(
    0,
    incomeTaxFor(reduced + taxableBenefit) - incomeTaxFor(reduced),
  );

  const takeHomeGivenUpAnnual = before.netAnnual - after.netAnnual;
  const netCostAnnual = takeHomeGivenUpAnnual + bikTaxAnnual;
  const netCostMonthly = netCostAnnual / 12;
  const personalLease = Math.max(0, input.personalLeaseMonthly || 0);
  const nmwFloorAnnual = 12.71 * Math.max(0, input.hoursPerWeek || 0) * 52;

  return {
    reducedSalary: round2(reduced),
    annualSacrifice: round2(annualSacrifice),
    incomeTaxSaved: round2(before.incomeTax - after.incomeTax),
    employeeNiSaved: round2(
      before.employeeNationalInsurance - after.employeeNationalInsurance,
    ),
    bikCashEquivalent: round2(bikCashEquivalent),
    taxableBenefit: round2(taxableBenefit),
    opraApplies,
    bikTaxAnnual: round2(bikTaxAnnual),
    takeHomeGivenUpAnnual: round2(takeHomeGivenUpAnnual),
    netCostMonthly: round2(netCostMonthly),
    netCostAnnual: round2(netCostAnnual),
    savingVsNetPayMonthly: round2(annualSacrifice / 12 - netCostMonthly),
    savingVsPersonalLeaseMonthly: round2(personalLease - netCostMonthly),
    breakEvenPersonalLeaseMonthly: round2(netCostMonthly),
    employerNiSaved: round2(employerNiFor(gross) - employerNiFor(reduced)),
    class1aAnnual: round2(taxableBenefit * 0.15),
    nmwFloorAnnual: round2(nmwFloorAnnual),
    belowNmwFloor: reduced < nmwFloorAnnual,
    beforeNetMonthly: before.netMonthly,
    afterNetMonthlyBeforeBikTax: after.netMonthly,
  };
}

/** Personal loan monthly payment (amortising, APR as annual rate). */
export function loanMonthlyPayment(
  principal: number,
  aprPercent: number,
  months: number,
): number {
  const p = Math.max(0, principal || 0);
  const n = Math.max(1, Math.round(months || 1));
  const r = Math.max(0, aprPercent || 0) / 100 / 12;
  if (r === 0) return round2(p / n);
  return round2((p * r) / (1 - Math.pow(1 + r, -n)));
}
