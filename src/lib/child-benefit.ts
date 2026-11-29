/**
 * Child Benefit and the High Income Child Benefit Charge — the
 * current rates shown on GOV.UK ("Child Benefit: What you'll
 * get"), read 29 November 2026:
 *
 *   Eldest or only child: £27.05 a week
 *   Each additional child: £17.90 a week
 *
 * Method, stated plainly because calculators disagree: the yearly
 * figure here is the weekly rate × 52. GOV.UK's own calculator
 * annualises in a way that gives a slightly higher yearly figure
 * (£2,382.35 for two children, against £2,337.40 here) — the weekly
 * and 4-weekly figures, the ones that actually land in a bank
 * account, are identical.
 *
 * The charge (GOV.UK, "High Income Child Benefit Charge"):
 *   - It is based on the higher earner's individual income —
 *     adjusted net income — not household income.
 *   - It starts at £60,000 and takes 1% of the benefit for every
 *     £200 of income over £60,000, so at £80,000 the charge is 100%
 *     and the whole benefit is clawed back.
 *   - Adjusted net income = total income − gross pension
 *     contributions − gross Gift Aid donations.
 */

export const CHILD_BENEFIT_FIRST_WEEKLY = 27.05;
export const CHILD_BENEFIT_ADDITIONAL_WEEKLY = 17.9;
export const HICBC_START = 60000;
export const HICBC_FULL = 80000;
export const HICBC_STEP = 200;

export interface PartnerIncome {
  /** Total income before tax, £ a year. */
  income: number;
  /** Pension contributions, gross (including tax relief added), £. */
  pensionGross: number;
  /** Gift Aid donations, gross (including tax reclaimed), £. */
  giftAidGross: number;
}

export function adjustedNetIncome(p: PartnerIncome): number {
  return Math.max(
    0,
    (p.income || 0) - (p.pensionGross || 0) - (p.giftAidGross || 0),
  );
}

export interface ChildBenefitResult {
  children: number;
  weekly: number;
  fourWeekly: number;
  monthly: number;
  annual: number;
  aniPartnerA: number;
  aniPartnerB: number;
  /** The higher adjusted net income — the one the charge uses. */
  higherAni: number;
  /** Charge as a percentage of the benefit, 0–100. */
  chargePercent: number;
  charge: number;
  /** What the family keeps after the charge. */
  kept: number;
}

function round2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

export function calculateChildBenefit(
  children: number,
  partnerA: PartnerIncome,
  partnerB: PartnerIncome,
): ChildBenefitResult {
  const n = Math.max(0, Math.floor(children || 0));
  const weekly =
    n === 0
      ? 0
      : CHILD_BENEFIT_FIRST_WEEKLY +
        (n - 1) * CHILD_BENEFIT_ADDITIONAL_WEEKLY;
  const annual = weekly * 52;
  const aniA = adjustedNetIncome(partnerA);
  const aniB = adjustedNetIncome(partnerB);
  const higher = Math.max(aniA, aniB);
  const chargePercent =
    higher <= HICBC_START
      ? 0
      : Math.min(
          100,
          Math.floor((higher - HICBC_START) / HICBC_STEP),
        );
  const charge = (annual * chargePercent) / 100;
  return {
    children: n,
    weekly: round2(weekly),
    fourWeekly: round2(weekly * 4),
    monthly: round2(annual / 12),
    annual: round2(annual),
    aniPartnerA: round2(aniA),
    aniPartnerB: round2(aniB),
    higherAni: round2(higher),
    chargePercent,
    charge: round2(charge),
    kept: round2(annual - charge),
  };
}
