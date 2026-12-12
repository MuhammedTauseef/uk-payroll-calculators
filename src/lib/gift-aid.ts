/**
 * Gift Aid maths — UK charities and community amateur sports
 * clubs (CASCs), rules checked 12 December 2026 against GOV.UK
 * "Tax relief when you donate to a charity" and HMRC charities
 * guidance on the Gift Aid Small Donations Scheme (GASDS).
 *
 * The charity always reclaims 25p per £1 given — the donation
 * is treated as paid net of 20% basic-rate tax, so £80 given is
 * a £100 gross gift and the £20 tax is reclaimed. That reclaim
 * is based on the UK basic rate, so it is the same for Scottish
 * taxpayers. A donor who pays tax above 20% claims the
 * difference between their rate and 20% on the GROSS gift.
 *
 * Two checks sit alongside the headline figures:
 *  - Tax cover: donations in a tax year must not exceed four
 *    times the Income Tax + Capital Gains Tax paid that year,
 *    equivalently the charities' total reclaim (25% of
 *    donations) must not exceed tax paid. Any excess is a
 *    shortfall HMRC may ask the donor to make good.
 *  - GASDS (charity mode): a 25% top-up on small cash,
 *    contactless and chip-and-pin donations of £30 or less,
 *    capped at the lower of £8,000 of donations (£2,000 top-up)
 *    and 10 times the Gift Aid donations claimed that year.
 */

export type GiftAidMode = "donor" | "charity";
export type GiftFrequency = "one-off" | "weekly" | "monthly" | "yearly";
export type TaxRegion = "uk" | "scotland";

export interface TaxRateOption {
  /** Highest Income Tax rate, %. */
  rate: number;
  label: string;
}

/** England, Wales and Northern Ireland rates. */
export const UK_RATES: TaxRateOption[] = [
  { rate: 20, label: "Basic rate — 20%" },
  { rate: 40, label: "Higher rate — 40%" },
  { rate: 45, label: "Additional rate — 45%" },
];

/** Scottish Income Tax rates; the charity still claims 25p per £1. */
export const SCOTLAND_RATES: TaxRateOption[] = [
  { rate: 19, label: "Starter rate — 19%" },
  { rate: 20, label: "Basic rate — 20%" },
  { rate: 21, label: "Intermediate rate — 21%" },
  { rate: 42, label: "Higher rate — 42%" },
  { rate: 45, label: "Advanced rate — 45%" },
  { rate: 48, label: "Top rate — 48%" },
];

export const FREQUENCY_LABELS: Record<GiftFrequency, string> = {
  "one-off": "one-off gift",
  weekly: "a week",
  monthly: "a month",
  yearly: "a year",
};

const PERIODS_PER_YEAR: Record<GiftFrequency, number> = {
  "one-off": 1,
  weekly: 52,
  monthly: 12,
  yearly: 1,
};

/** GASDS caps: £8,000 of small donations, £2,000 maximum top-up. */
export const GASDS_DONATION_CAP = 8000;
export const GASDS_TOP_UP_CAP = 2000;
export const GASDS_MULTIPLIER = 10;

function round2(n: number): number {
  // Half-up to the penny; totals are computed unrounded first.
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, Number.isFinite(n) ? n : 0));
}

export interface GiftAidInput {
  mode: GiftAidMode;
  /**
   * The amount entered, £ per period. Normally the cash the
   * donor gives; when amountIsTarget is true it is instead the
   * amount the donor wants the charity to RECEIVE, and the
   * donation needed is derived by dividing by 1.25.
   */
  amount: number;
  amountIsTarget: boolean;
  frequency: GiftFrequency;
  /** Donor's highest Income Tax rate, %. */
  ratePercent: number;
  /** Whether the tax-paid figure was entered (blank = not checked). */
  hasTaxPaid: boolean;
  /** Income Tax + Capital Gains Tax paid this tax year, £. */
  taxPaid: number;
  /** Charity mode: small cash/contactless donations collected, £. */
  smallDonations: number;
  /** Charity mode: Gift Aid donations claimed that year, £. */
  giftAidDonationsClaimed: number;
}

export type TaxCoverVerdict = "covered" | "shortfall" | "not-checked";
export type GasdsCap = "collections" | "8000-cap" | "10x-cap";

export interface GiftAidResult {
  /** Cash the donor gives each period, £ (derived in reverse mode). */
  donationPerPeriod: number;
  /** What the charity receives each period, £ (donation × 1.25). */
  charityReceivesPerPeriod: number;
  /** Charity's Gift Aid claim each period, £ (donation × 0.25). */
  charityClaimPerPeriod: number;
  /** Donor's extra relief each period, £ (gross × (rate − 20%)). */
  donorReliefPerPeriod: number;
  /** Donor's real net cost each period, £. */
  netCostPerPeriod: number;
  periodsPerYear: number;
  /** Annualised donation, £ — the tax-year total. */
  donationPerYear: number;
  charityReceivesPerYear: number;
  charityClaimPerYear: number;
  donorReliefPerYear: number;
  netCostPerYear: number;
  /** Net cost for every £1 the charity receives, £. */
  netCostPerPoundReceived: number;
  /** Payroll Giving cost of donating £1 at this rate, £. */
  payrollGivingCostPerPound: number;
  taxCover: TaxCoverVerdict;
  /** Most Gift Aid donations this much tax supports (4 × tax), £. */
  maxDonationsCovered: number;
  /** Reclaim above tax paid, £ — what HMRC may ask for. */
  taxShortfall: number;
  /** Donation headroom left before the cover runs out, £. */
  donationHeadroom: number;
  // GASDS (charity mode)
  /** Small donations the top-up can be claimed on, £. */
  gasdsEligibleDonations: number;
  /** GASDS top-up payable, £ (25% of eligible donations). */
  gasdsTopUp: number;
  /** Which limit binds: collections, the £8,000 cap, or 10×. */
  gasdsBindingCap: GasdsCap;
  /** Eligible-donation headroom left under the caps, £. */
  gasdsHeadroom: number;
  /** Extra declared Gift Aid donations that would unlock the
   *  full collections under the 10× cap, £ (0 if not binding). */
  gasdsExtraDeclaredNeeded: number;
}

export function calculateGiftAid(input: GiftAidInput): GiftAidResult {
  const amount = clamp(input.amount, 0, 100_000_000);
  const rate = clamp(input.ratePercent, 0, 100);
  const periods = PERIODS_PER_YEAR[input.frequency];

  // Reverse mode: to deliver a target to the charity, give
  // target ÷ 1.25, because Gift Aid adds the other 25%.
  const donationPerPeriod = round2(
    input.amountIsTarget ? amount / 1.25 : amount,
  );
  const grossPerPeriod = donationPerPeriod * 1.25;
  const claimPerPeriod = donationPerPeriod * 0.25;
  const reliefPerPeriod =
    rate > 20 ? grossPerPeriod * ((rate - 20) / 100) : 0;
  const netCostPerPeriod = donationPerPeriod - reliefPerPeriod;

  const donationPerYear = donationPerPeriod * periods;
  const claimPerYear = claimPerPeriod * periods;
  const taxPaid = clamp(input.taxPaid, 0, 100_000_000);

  let taxCover: TaxCoverVerdict = "not-checked";
  let taxShortfall = 0;
  if (input.hasTaxPaid) {
    taxShortfall = round2(Math.max(0, claimPerYear - taxPaid));
    taxCover = taxShortfall > 0 ? "shortfall" : "covered";
  }

  // GASDS: top-up on the lower of collections, £8,000, and
  // 10 × Gift Aid donations claimed that year.
  const small = clamp(input.smallDonations, 0, 100_000_000);
  const declared = clamp(input.giftAidDonationsClaimed, 0, 100_000_000);
  const tenTimesCap = GASDS_MULTIPLIER * declared;
  const eligible = Math.min(small, GASDS_DONATION_CAP, tenTimesCap);
  const bindingCap: GasdsCap =
    eligible >= small
      ? "collections"
      : tenTimesCap <= GASDS_DONATION_CAP
        ? "10x-cap"
        : "8000-cap";
  const capCeiling = Math.min(GASDS_DONATION_CAP, tenTimesCap);

  return {
    donationPerPeriod,
    charityReceivesPerPeriod: round2(grossPerPeriod),
    charityClaimPerPeriod: round2(claimPerPeriod),
    donorReliefPerPeriod: round2(reliefPerPeriod),
    netCostPerPeriod: round2(netCostPerPeriod),
    periodsPerYear: periods,
    donationPerYear: round2(donationPerYear),
    charityReceivesPerYear: round2(grossPerPeriod * periods),
    charityClaimPerYear: round2(claimPerYear),
    donorReliefPerYear: round2(reliefPerPeriod * periods),
    netCostPerYear: round2(netCostPerPeriod * periods),
    netCostPerPoundReceived:
      grossPerPeriod > 0 ? round2(netCostPerPeriod / grossPerPeriod) : 0,
    payrollGivingCostPerPound: round2(1 - rate / 100),
    taxCover,
    maxDonationsCovered: round2(4 * taxPaid),
    taxShortfall,
    donationHeadroom: input.hasTaxPaid
      ? round2(Math.max(0, 4 * taxPaid - donationPerYear))
      : 0,
    gasdsEligibleDonations: round2(eligible),
    gasdsTopUp: round2(eligible * 0.25),
    gasdsBindingCap: bindingCap,
    gasdsHeadroom: round2(Math.max(0, capCeiling - eligible)),
    gasdsExtraDeclaredNeeded:
      bindingCap === "10x-cap"
        ? round2(
            Math.max(
              0,
              Math.min(small, GASDS_DONATION_CAP) / GASDS_MULTIPLIER -
                declared,
            ),
          )
        : 0,
  };
}

export interface GiftAidTableRow {
  donation: number;
  charityReceives: number;
  charityClaim: number;
  reliefAt40: number;
  reliefAt45: number;
  netCostAt40: number;
  netCostAt45: number;
}

/** The standard donation table, computed by the same formulae. */
export function giftAidTable(amounts: number[]): GiftAidTableRow[] {
  return amounts.map((donation) => {
    const at = (rate: number) =>
      calculateGiftAid({
        mode: "donor",
        amount: donation,
        amountIsTarget: false,
        frequency: "one-off",
        ratePercent: rate,
        hasTaxPaid: false,
        taxPaid: 0,
        smallDonations: 0,
        giftAidDonationsClaimed: 0,
      });
    const r40 = at(40);
    const r45 = at(45);
    return {
      donation,
      charityReceives: r40.charityReceivesPerPeriod,
      charityClaim: r40.charityClaimPerPeriod,
      reliefAt40: r40.donorReliefPerPeriod,
      reliefAt45: r45.donorReliefPerPeriod,
      netCostAt40: r40.netCostPerPeriod,
      netCostAt45: r45.netCostPerPeriod,
    };
  });
}
