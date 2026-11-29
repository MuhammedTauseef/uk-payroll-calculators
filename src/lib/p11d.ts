import {
  taxOnSlice,
  type TaxNation,
} from "./income-tax-bands.ts";

/**
 * P11D and P11D(b) maths — 2026/27.
 *
 * Car percentages: HMRC's "Company car benefit: the appropriate
 * percentage (480: Appendix 2)" table for 2026 to 2027, cross-checked
 * against the GOV.UK Budget 2026 Overview of Tax Legislation and
 * Rates, Annex A (fetched 29 November 2026). Petrol and hybrid cars:
 * 0 g/km is 4%; 1–50 g/km depends on the electric range; from
 * 51 g/km the percentage rises 1 point per 5 g/km band to the 37%
 * cap at 155 g/km. A diesel car that does not meet the RDE2 standard
 * adds 4 points, capped at 37% in total.
 *
 * Flat charges for 2026/27 (GOV.UK, "Van benefit charge and fuel
 * benefit charges for cars and vans for tax year 2026 to 2027", and
 * the Van Benefit and Car and Van Fuel Benefit Order 2025):
 * van benefit £4,170, van fuel benefit £798, car fuel benefit
 * multiplier £29,200. A zero-emission van has a nil benefit charge.
 *
 * Class 1A National Insurance on the P11D(b) is 15% for 2026/27
 * (GOV.UK, "Rates and thresholds for employers 2026 to 2027").
 */

export const CLASS_1A_RATE_2026_27 = 0.15;
export const VAN_BENEFIT_2026_27 = 4170;
export const VAN_FUEL_BENEFIT_2026_27 = 798;
export const CAR_FUEL_MULTIPLIER_2026_27 = 29200;

export interface CarBand {
  /** Highest CO2 (g/km) in the band; null for the open-ended top band. */
  upTo: number | null;
  percent: number;
}

/** 2026/27 percentages for cars over 50 g/km (petrol/hybrid scale). */
export const CAR_BANDS_OVER_50: CarBand[] = [
  { upTo: 54, percent: 17 },
  { upTo: 59, percent: 18 },
  { upTo: 64, percent: 19 },
  { upTo: 69, percent: 20 },
  { upTo: 74, percent: 21 },
  { upTo: 79, percent: 21 },
  { upTo: 84, percent: 22 },
  { upTo: 89, percent: 23 },
  { upTo: 94, percent: 24 },
  { upTo: 99, percent: 25 },
  { upTo: 104, percent: 26 },
  { upTo: 109, percent: 27 },
  { upTo: 114, percent: 28 },
  { upTo: 119, percent: 29 },
  { upTo: 124, percent: 30 },
  { upTo: 129, percent: 31 },
  { upTo: 134, percent: 32 },
  { upTo: 139, percent: 33 },
  { upTo: 144, percent: 34 },
  { upTo: 149, percent: 35 },
  { upTo: 154, percent: 36 },
  { upTo: null, percent: 37 },
];

/**
 * The 2026/27 appropriate percentage for a company car.
 * electricRangeMiles only matters at 1–50 g/km; pass null there and
 * the lowest-range figure (16%) is used. dieselSupplement applies
 * the +4% for a diesel car that does not meet RDE2, capped at 37%.
 */
export function carAppropriatePercent(
  co2: number,
  electricRangeMiles: number | null,
  dieselSupplement: boolean,
): number {
  let percent: number;
  if (co2 <= 0) {
    percent = 4;
  } else if (co2 <= 50) {
    const range = electricRangeMiles ?? 0;
    if (range >= 130) percent = 4;
    else if (range >= 70) percent = 7;
    else if (range >= 40) percent = 10;
    else if (range >= 30) percent = 14;
    else percent = 16;
  } else {
    percent =
      CAR_BANDS_OVER_50.find((b) => b.upTo === null || co2 <= b.upTo)
        ?.percent ?? 37;
  }
  if (dieselSupplement) percent = Math.min(37, percent + 4);
  return percent;
}

export type P11dBenefitKind =
  | "car"
  | "carFuel"
  | "van"
  | "medical"
  | "loan"
  | "other";

export interface P11dBenefitInput {
  kind: P11dBenefitKind;
  /** A short label the user gives the benefit, e.g. "Golf, petrol". */
  label: string;
  /** Car: list price including VAT and accessories, £. */
  listPrice?: number;
  /** Car: CO2 emissions, g/km. */
  co2?: number;
  /** Car: electric range in miles (plug-in hybrids at 1–50 g/km). */
  electricRangeMiles?: number | null;
  /** Car: true for a diesel car that does not meet the RDE2 standard. */
  dieselSupplement?: boolean;
  /** Van: true if the van cannot emit CO2 (fully electric) — nil charge. */
  zeroEmissionVan?: boolean;
  /** Medical / other: the cost to the employer, £ (the cash equivalent). */
  cost?: number;
  /** Loan: average balance over the year, £. */
  loanBalance?: number;
  /** Loan: the official rate for the year, % (HMRC publishes it). */
  loanOfficialRatePercent?: number;
  /** Loan: interest the employee actually paid, %. */
  loanRatePaidPercent?: number;
  /** Amount the employee paid towards the benefit ("made good"), £. */
  madeGood: number;
}

export interface P11dBenefitResult {
  kind: P11dBenefitKind;
  label: string;
  /** Cash equivalent before anything the employee made good, £. */
  grossCashEquivalent: number;
  madeGood: number;
  /** Taxable cash equivalent — the P11D figure, £. */
  cashEquivalent: number;
  /** How the figure was worked out, in plain words. */
  basis: string;
}

function round2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

function money(n: number): string {
  return `£${n.toLocaleString("en-GB", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function calculateBenefit(
  input: P11dBenefitInput,
  carPercentForFuel: number | null,
): P11dBenefitResult {
  let gross = 0;
  let basis = "";
  switch (input.kind) {
    case "car": {
      const percent = carAppropriatePercent(
        input.co2 ?? 0,
        input.electricRangeMiles ?? null,
        input.dieselSupplement ?? false,
      );
      gross = ((input.listPrice ?? 0) * percent) / 100;
      basis = `${money(input.listPrice ?? 0)} list price × ${percent}% (2026/27 table, ${input.co2 ?? 0} g/km${input.dieselSupplement ? ", including the 4% diesel supplement" : ""})`;
      break;
    }
    case "carFuel": {
      const percent = carPercentForFuel ?? 0;
      gross = (CAR_FUEL_MULTIPLIER_2026_27 * percent) / 100;
      basis = `${money(CAR_FUEL_MULTIPLIER_2026_27)} fuel multiplier × ${percent}% (the car's percentage)`;
      break;
    }
    case "van": {
      gross = input.zeroEmissionVan ? 0 : VAN_BENEFIT_2026_27;
      basis = input.zeroEmissionVan
        ? "Fully electric van — the 2026/27 van benefit charge is nil"
        : `Flat 2026/27 van benefit charge of ${money(VAN_BENEFIT_2026_27)} (add ${money(VAN_FUEL_BENEFIT_2026_27)} as a separate benefit if the employer pays for private fuel)`;
      break;
    }
    case "medical": {
      gross = input.cost ?? 0;
      basis = "The premium or cost the employer paid";
      break;
    }
    case "loan": {
      const balance = input.loanBalance ?? 0;
      const official = input.loanOfficialRatePercent ?? 0;
      const paid = input.loanRatePaidPercent ?? 0;
      gross = Math.max(0, (balance * (official - paid)) / 100);
      basis = `${money(balance)} average balance × (${official}% official rate − ${paid}% paid)`;
      break;
    }
    default: {
      gross = input.cost ?? 0;
      basis = "The cost to the employer (the cash equivalent you enter)";
    }
  }
  const madeGood = Math.min(Math.max(0, input.madeGood || 0), gross);
  return {
    kind: input.kind,
    label: input.label,
    grossCashEquivalent: round2(gross),
    madeGood: round2(madeGood),
    cashEquivalent: round2(gross - madeGood),
    basis,
  };
}

export interface P11dResult {
  benefits: P11dBenefitResult[];
  /** Total taxable benefits — the figure the P11D(b) is built on, £. */
  totalCashEquivalent: number;
  /** Tax the employee pays on the benefits at their own rates, £. */
  employeeTax: number;
  /** Employer Class 1A at 15% on the total, £ — the P11D(b) bill. */
  employerClass1A: number;
}

export function calculateP11d(
  benefits: P11dBenefitInput[],
  salary: number,
  nation: TaxNation,
): P11dResult {
  // Car fuel takes its percentage from the first car in the list.
  const car = benefits.find((b) => b.kind === "car");
  const carPercent = car
    ? carAppropriatePercent(
        car.co2 ?? 0,
        car.electricRangeMiles ?? null,
        car.dieselSupplement ?? false,
      )
    : null;
  const results = benefits.map((b) => calculateBenefit(b, carPercent));
  const total = round2(results.reduce((s, r) => s + r.cashEquivalent, 0));
  return {
    benefits: results,
    totalCashEquivalent: total,
    employeeTax: taxOnSlice(Math.max(0, salary || 0), total, nation),
    employerClass1A: round2(total * CLASS_1A_RATE_2026_27),
  };
}
