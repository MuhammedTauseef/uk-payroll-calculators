import { INCOME_TAX, SCOTTISH_TAX } from "./rates.ts";
import { incomeTaxFor, personalAllowanceFor } from "./takehome.ts";

/**
 * Income Tax band maths shared by the P11D calculator, the
 * self-employed tax calculator and the income tax bands tool —
 * 2026/27, England/Wales/Northern Ireland and Scotland.
 *
 * England, Wales and Northern Ireland reuse the hub's own engine
 * (incomeTaxFor / personalAllowanceFor in takehome.ts), so a figure
 * here can never disagree with the payslip and take-home tools.
 * Scotland applies the SCOTTISH_TAX bands from rates.ts to taxable
 * income (income after the Personal Allowance, tapered the UK-wide
 * way) — the same model the Scotland salary calculator ships.
 */

export type TaxNation = "england" | "scotland";

export const TAX_NATION_LABELS: Record<TaxNation, string> = {
  england: "England, Wales or Northern Ireland",
  scotland: "Scotland",
};

function round2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

/** Total Scottish Income Tax on an annual income, £ (2026/27). */
export function scotlandIncomeTaxFor(income: number): number {
  const pa = personalAllowanceFor(income);
  let taxable = Math.max(0, income - pa);
  let tax = 0;
  let lower = 0;
  for (const band of SCOTTISH_TAX.bands) {
    if (taxable <= 0) break;
    const width = band.limit - lower;
    const slice = Math.min(taxable, width);
    tax += slice * band.rate;
    taxable -= slice;
    lower = band.limit;
  }
  return tax;
}

/** Total Income Tax on an annual income in the chosen nation, £. */
export function totalIncomeTaxFor(income: number, nation: TaxNation): number {
  return nation === "scotland"
    ? scotlandIncomeTaxFor(income)
    : incomeTaxFor(income);
}

/**
 * Tax on one extra slice of income stacked on top of a base income —
 * how a benefit in kind or a profit increase is really taxed. Using
 * the difference of two full calculations means the Personal
 * Allowance taper is handled on both sides.
 */
export function taxOnSlice(
  baseIncome: number,
  slice: number,
  nation: TaxNation,
): number {
  if (slice <= 0) return 0;
  return round2(
    totalIncomeTaxFor(baseIncome + slice, nation) -
      totalIncomeTaxFor(baseIncome, nation),
  );
}

export interface BandSlice {
  name: string;
  /** Rate as a percentage number, e.g. 20 for 20%. */
  ratePercent: number;
  /** Amount of the income falling in this band, £. */
  amount: number;
  /** Tax charged on that amount, £. */
  tax: number;
  /** Band edges in total-income terms, for display (null = open-ended). */
  fromTotal: number;
  toTotal: number | null;
}

/**
 * Where an income falls, band by band, in total-income terms — the
 * split the income tax bands tool draws. The Personal Allowance is
 * shown as its own 0% slice at its tapered size.
 */
export function bandSplitFor(income: number, nation: TaxNation): BandSlice[] {
  const pa = personalAllowanceFor(income);
  const slices: BandSlice[] = [];
  if (pa > 0) {
    slices.push({
      name: "Personal Allowance",
      ratePercent: 0,
      amount: Math.min(income, pa),
      tax: 0,
      fromTotal: 0,
      toTotal: pa,
    });
  }
  const taxable = Math.max(0, income - pa);
  if (nation === "scotland") {
    let remaining = taxable;
    let lower = 0;
    for (const band of SCOTTISH_TAX.bands) {
      if (remaining <= 0) break;
      const width = band.limit - lower;
      const amount = Math.min(remaining, width);
      slices.push({
        name: `${band.name} rate`,
        ratePercent: band.rate * 100,
        amount: round2(amount),
        tax: round2(amount * band.rate),
        fromTotal: pa + lower,
        toTotal:
          band.limit === Number.POSITIVE_INFINITY ? null : pa + band.limit,
      });
      remaining -= amount;
      lower = band.limit;
    }
  } else {
    const basicWidth = INCOME_TAX.basicRateBand;
    // Taxable-income widths, exactly as incomeTaxFor applies them:
    // the £125,140 additional-rate threshold is a taxable-income
    // figure, so the higher band is 125,140 − 37,700 wide.
    const higherWidth =
      INCOME_TAX.additionalRateThreshold - INCOME_TAX.basicRateBand;
    const rows: { name: string; rate: number; width: number }[] = [
      { name: "Basic rate", rate: INCOME_TAX.basicRate, width: basicWidth },
      { name: "Higher rate", rate: INCOME_TAX.higherRate, width: higherWidth },
      {
        name: "Additional rate",
        rate: INCOME_TAX.additionalRate,
        width: Number.POSITIVE_INFINITY,
      },
    ];
    let remaining = taxable;
    let lower = 0;
    for (const row of rows) {
      if (remaining <= 0) break;
      const amount = Math.min(remaining, row.width);
      slices.push({
        name: row.name,
        ratePercent: row.rate * 100,
        amount: round2(amount),
        tax: round2(amount * row.rate),
        fromTotal: pa + lower,
        toTotal:
          row.width === Number.POSITIVE_INFINITY ? null : pa + lower + row.width,
      });
      remaining -= amount;
      lower += row.width;
    }
  }
  return slices;
}

/** The marginal (next-pound) rate at an income, as a percentage. */
export function marginalRatePercent(
  income: number,
  nation: TaxNation,
): number {
  const extra = taxOnSlice(income, 100, nation);
  return round2(extra);
}
