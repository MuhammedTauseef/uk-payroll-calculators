/**
 * Stamp Duty Land Tax (SDLT) — residential property in England and
 * Northern Ireland.
 *
 * Rates: GOV.UK, "Stamp Duty Land Tax: Residential property rates"
 * and the SDLT overview page, fetched and verified on
 * 29 November 2026:
 *   https://www.gov.uk/stamp-duty-land-tax/residential-property-rates
 *   https://www.gov.uk/stamp-duty-land-tax
 *
 * Standard residential rates (the property will be the buyer's only
 * residential property):
 *   0% up to £125,000 · 2% £125,001–£250,000 · 5% £250,001–£925,000
 *   10% £925,001–£1,500,000 · 12% above £1,500,000.
 * GOV.UK's own worked example (£295,000 → £4,750) is reproduced in
 * scripts/verify-sdlt.ts.
 *
 * First-time buyers' relief (every buyer a first-time buyer):
 *   0% up to £300,000 · 5% on £300,001–£500,000.
 *   Above £500,000 the relief is lost entirely and the standard
 *   rates apply to the whole price.
 * GOV.UK's own worked example (£500,000 → £10,000) is also in the
 * verification script.
 *
 * Surcharges, each added to EVERY band rate (GOV.UK: "5% on top of
 * these rates" / "a 2% surcharge ... you'll also have to pay any
 * other rates of SDLT that apply"):
 *   +5 percentage points when the purchase leaves the buyer owning
 *   more than one residential property (the higher rates for
 *   additional properties), and +2 points for a buyer who is not UK
 *   resident for SDLT purposes (fewer than 183 days in the UK in the
 *   12 months before the purchase).
 *
 * Scope: freehold and lease-premium purchases of a single
 * residential property. Leasehold rent (net present value),
 * non-residential and mixed-use rates, shared ownership, linked
 * transactions and company purchases follow different rules and are
 * NOT modelled — the page says so. Scotland pays Land and Buildings
 * Transaction Tax and Wales pays Land Transaction Tax instead.
 */

export const SDLT_RATES_LABEL =
  "Stamp Duty Land Tax residential rates — GOV.UK";
export const SDLT_SOURCE_URL =
  "https://www.gov.uk/stamp-duty-land-tax/residential-property-rates";
export const SDLT_LAST_VERIFIED = "29 November 2026";

export interface SdltBand {
  /** Top of the band, £ (the band runs from the previous top + £1). */
  upTo: number;
  /** Rate charged on the slice of the price inside this band. */
  rate: number;
}

export const SDLT_STANDARD_BANDS: SdltBand[] = [
  { upTo: 125_000, rate: 0 },
  { upTo: 250_000, rate: 0.02 },
  { upTo: 925_000, rate: 0.05 },
  { upTo: 1_500_000, rate: 0.1 },
  { upTo: Infinity, rate: 0.12 },
];

/** First-time buyers' relief bands — relief is lost above £500,000. */
export const SDLT_FTB_BANDS: SdltBand[] = [
  { upTo: 300_000, rate: 0 },
  { upTo: 500_000, rate: 0.05 },
];

export const SDLT_FTB_MAX_PRICE = 500_000;
export const SDLT_ADDITIONAL_SURCHARGE = 0.05;
export const SDLT_NON_RESIDENT_SURCHARGE = 0.02;

export type SdltBuyerType =
  | "standard"
  | "first-time-buyer"
  | "additional-property";

export interface SdltInput {
  /** Purchase price (the consideration), £. */
  price: number;
  buyerType: SdltBuyerType;
  /** Buyer is not UK resident for SDLT purposes (+2% surcharge). */
  nonResident?: boolean;
}

export interface SdltSlice {
  /** Bottom of the slice, £ (the first slice starts at £0). */
  from: number;
  /** Top of the slice actually used, £. */
  to: number;
  /** Amount of the price inside this slice, £. */
  amount: number;
  /** Total rate applied to this slice, including surcharges. */
  rate: number;
  /** Tax on this slice, £. */
  tax: number;
}

export interface SdltResult {
  price: number;
  buyerType: SdltBuyerType;
  /**
   * True when first-time buyers' relief was selected but the price
   * is over £500,000, so the standard rates were used instead.
   */
  ftbReliefLost: boolean;
  /** Surcharge added to every band rate, as a fraction (0, 0.02, 0.05 or 0.07). */
  surchargeRate: number;
  slices: SdltSlice[];
  totalTax: number;
  /** Total tax as a percentage of the price. */
  effectiveRatePercent: number;
}

function round2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

export function calculateSdlt(input: SdltInput): SdltResult {
  const price = Math.max(0, input.price || 0);
  const ftbReliefLost =
    input.buyerType === "first-time-buyer" && price > SDLT_FTB_MAX_PRICE;
  const bands =
    input.buyerType === "first-time-buyer" && !ftbReliefLost
      ? SDLT_FTB_BANDS
      : SDLT_STANDARD_BANDS;

  const surchargeRate =
    (input.buyerType === "additional-property"
      ? SDLT_ADDITIONAL_SURCHARGE
      : 0) + (input.nonResident ? SDLT_NON_RESIDENT_SURCHARGE : 0);

  const slices: SdltSlice[] = [];
  let lower = 0;
  for (const band of bands) {
    if (price <= lower) break;
    const to = Math.min(price, band.upTo);
    const amount = to - lower;
    if (amount > 0) {
      const rate = band.rate + surchargeRate;
      slices.push({
        from: lower,
        to,
        amount,
        rate,
        tax: round2(amount * rate),
      });
    }
    lower = band.upTo;
  }

  const totalTax = round2(slices.reduce((sum, s) => sum + s.tax, 0));
  return {
    price,
    buyerType: input.buyerType,
    ftbReliefLost,
    surchargeRate,
    slices,
    totalTax,
    effectiveRatePercent: price > 0 ? round2((totalTax / price) * 100) : 0,
  };
}
