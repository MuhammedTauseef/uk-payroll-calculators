/**
 * Council tax maths — England, Wales and Scotland, 2026/27.
 *
 * Every council sets one headline figure, its Band D charge, and
 * every other band is a fixed fraction of it. England and Wales
 * use ninths (Band A pays 6/9 of Band D, Band H pays 18/9, and
 * Wales adds a Band I at 21/9). Scotland uses 360ths since
 * 1 April 2017 (Band A 240/360 up to Band H 882/360), which
 * loads more of the bill onto the higher bands.
 *
 * The calculation order used here is the order councils apply:
 * band charge first (with the disabled band reduction charging
 * one band lower), then the household discount or exemption,
 * then any second-home or long-term-empty premium, then Council
 * Tax Reduction on what is left.
 *
 * Northern Ireland has no council tax — it has domestic rates —
 * so it is not modelled here.
 */

export type Nation = "england" | "wales" | "scotland";

export type Band = "A" | "B" | "C" | "D" | "E" | "F" | "G" | "H" | "I";

export type Household =
  | "two-plus" // two or more counted adults: full bill
  | "one" // one counted adult: 25% single-person discount
  | "none-counted" // everyone disregarded: 50% discount
  | "exempt"; // all full-time students or all severely mentally impaired: £0

export type PropertyStatus = "main" | "second" | "empty";

export type CouncilTaxMode = "band-d" | "current-bill";

/**
 * Average Band D charges for 2026/27, used only as starting
 * points in the calculator — they are national averages, not
 * any one council's bill. England £2,392 (MHCLG, March 2026,
 * including adult social care and parish precepts), Wales
 * £2,283 (Welsh Government), Scotland £1,653 (Scottish
 * Government, excluding water and sewerage charges, which are
 * billed on top in Scotland).
 */
export const NATION_AVERAGE_BAND_D: Record<Nation, number> = {
  england: 2392,
  wales: 2283,
  scotland: 1653,
};

export const BANDS_BY_NATION: Record<Nation, Band[]> = {
  england: ["A", "B", "C", "D", "E", "F", "G", "H"],
  wales: ["A", "B", "C", "D", "E", "F", "G", "H", "I"],
  scotland: ["A", "B", "C", "D", "E", "F", "G", "H"],
};

/** Band charge as a fraction of Band D, as numerator/denominator. */
const RATIO_PARTS: Record<Nation, Partial<Record<Band, [number, number]>>> = {
  england: {
    A: [6, 9],
    B: [7, 9],
    C: [8, 9],
    D: [9, 9],
    E: [11, 9],
    F: [13, 9],
    G: [15, 9],
    H: [18, 9],
  },
  wales: {
    A: [6, 9],
    B: [7, 9],
    C: [8, 9],
    D: [9, 9],
    E: [11, 9],
    F: [13, 9],
    G: [15, 9],
    H: [18, 9],
    I: [21, 9],
  },
  scotland: {
    A: [240, 360],
    B: [280, 360],
    C: [320, 360],
    D: [360, 360],
    E: [473, 360],
    F: [585, 360],
    G: [705, 360],
    H: [882, 360],
  },
};

/**
 * Property value ranges that set the band. England and Scotland
 * still use 1 April 1991 values; Wales uses 1 April 2003 values
 * and has a ninth band, I.
 */
export const BAND_VALUE_RANGES: Record<
  Nation,
  { valuationDate: string; ranges: Partial<Record<Band, string>> }
> = {
  england: {
    valuationDate: "1 April 1991",
    ranges: {
      A: "Up to £40,000",
      B: "£40,001 to £52,000",
      C: "£52,001 to £68,000",
      D: "£68,001 to £88,000",
      E: "£88,001 to £120,000",
      F: "£120,001 to £160,000",
      G: "£160,001 to £320,000",
      H: "Over £320,000",
    },
  },
  wales: {
    valuationDate: "1 April 2003",
    ranges: {
      A: "Up to £44,000",
      B: "£44,001 to £65,000",
      C: "£65,001 to £91,000",
      D: "£91,001 to £123,000",
      E: "£123,001 to £162,000",
      F: "£162,001 to £223,000",
      G: "£223,001 to £324,000",
      H: "£324,001 to £424,000",
      I: "Over £424,000",
    },
  },
  scotland: {
    valuationDate: "1 April 1991",
    ranges: {
      A: "Up to £27,000",
      B: "£27,001 to £35,000",
      C: "£35,001 to £45,000",
      D: "£45,001 to £58,000",
      E: "£58,001 to £80,000",
      F: "£80,001 to £106,000",
      G: "£106,001 to £212,000",
      H: "Over £212,000",
    },
  },
};

function round2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

function clamp(n: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, Number.isFinite(n) ? n : 0));
}

/** Fraction of Band D charged for a band, e.g. 8/9 for Band C in England. */
export function bandRatio(nation: Nation, band: Band): number {
  const parts = RATIO_PARTS[nation][band];
  if (!parts) return 1;
  return parts[0] / parts[1];
}

/** Human-readable ratio, e.g. "8/9 of Band D". */
export function bandRatioLabel(nation: Nation, band: Band): string {
  const parts = RATIO_PARTS[nation][band];
  if (!parts) return "Band D";
  return `${parts[0]}/${parts[1]} of Band D`;
}

/**
 * Ratio charged under the disabled band reduction: one band
 * lower than the property's band. Band A has no lower band, so
 * in England and Wales it is charged 5/9 of Band D — one ninth
 * below Band A's 6/9. Scotland's Band A is 240/360 and the step
 * up to Band B is 40/360, so by the same one-step logic a
 * disabled Band A home in Scotland is derived here as
 * (240 − 40)/360 = 200/360 of Band D. That Scottish figure is a
 * derivation from the published ratio steps, stated openly in
 * the page methodology.
 */
export function disabledBandRatio(nation: Nation, band: Band): number {
  const bands = BANDS_BY_NATION[nation];
  const index = bands.indexOf(band);
  if (index > 0) return bandRatio(nation, bands[index - 1]);
  return nation === "scotland" ? 200 / 360 : 5 / 9;
}

/** Full annual charge for one band at a given Band D, before discounts. */
export function bandCharge(bandD: number, nation: Nation, band: Band): number {
  return round2(Math.max(0, bandD) * bandRatio(nation, band));
}

export interface AllBandRow {
  band: Band;
  ratioLabel: string;
  valueRange: string;
  annual: number;
  monthly10: number;
  monthly12: number;
}

/** Every band's full charge for a nation at the user's Band D. */
export function allBands(bandD: number, nation: Nation): AllBandRow[] {
  return BANDS_BY_NATION[nation].map((band) => {
    const annual = bandCharge(bandD, nation, band);
    return {
      band,
      ratioLabel: bandRatioLabel(nation, band),
      valueRange: BAND_VALUE_RANGES[nation].ranges[band] ?? "",
      annual,
      monthly10: round2(annual / 10),
      monthly12: round2(annual / 12),
    };
  });
}

export interface CouncilTaxInput {
  nation: Nation;
  mode: CouncilTaxMode;
  /** Council's Band D charge, £ a year (mode "band-d"). */
  bandD: number;
  /** Current annual bill, £ (mode "current-bill", reverse-derived). */
  currentAnnualBill: number;
  band: Band;
  household: Household;
  /** Disabled band reduction: charged one band lower. */
  disabledReduction: boolean;
  propertyStatus: PropertyStatus;
  /** Second-home premium, % on top of the bill (England up to 100). */
  secondHomePremiumPercent: number;
  /** Long-term-empty premium, %: 0, 100, 200 or 300 by years empty. */
  emptyPremiumPercent: number;
  /** Council Tax Reduction awarded, % off what is left. */
  councilTaxReductionPercent: number;
  /** Optional monthly take-home pay, £, for the payroll view. */
  monthlyTakeHome: number;
  /** Optional years lived in the home, for the challenge estimate. */
  yearsInHome: number;
}

export interface CouncilTaxResult {
  /** Band D used — entered, or derived backwards from the bill. */
  bandD: number;
  /** Full charge for the band with no reduction, discount or premium. */
  fullAnnualBill: number;
  /** What the household actually pays for the year. */
  annualBill: number;
  monthly10: number;
  monthly12: number;
  weekly: number;
  perDay: number;
  /** Saving against the full undiscounted bill (negative = premium extra). */
  savingVsFull: number;
  /** Annual bill if the property were one band lower, same settings. */
  oneBandDownAnnual: number;
  /** Saving a year from dropping one band (0 for Band A). */
  oneBandDownSaving: number;
  /** One-band-down saving × years in the home, illustrative only. */
  oneBandDownBackdated: number;
  /** Council tax as a % of monthly take-home, on the 12-month spread. */
  percentOfTakeHome: number;
  /** Set aside per month so February and March are already covered. */
  setAsidePerMonth: number;
  allBandRows: AllBandRow[];
}

function householdFactor(household: Household): number {
  switch (household) {
    case "one":
      return 0.75;
    case "none-counted":
      return 0.5;
    case "exempt":
      return 0;
    default:
      return 1;
  }
}

function premiumFactor(input: CouncilTaxInput): number {
  if (input.propertyStatus === "second") {
    return 1 + clamp(input.secondHomePremiumPercent, 0, 300) / 100;
  }
  if (input.propertyStatus === "empty") {
    return 1 + clamp(input.emptyPremiumPercent, 0, 300) / 100;
  }
  return 1;
}

function effectiveRatio(input: CouncilTaxInput): number {
  return input.disabledReduction
    ? disabledBandRatio(input.nation, input.band)
    : bandRatio(input.nation, input.band);
}

/**
 * Reverse mode: work Band D backwards from a known annual bill.
 * The bill entered must match the options selected — if the bill
 * already includes a 25% discount, select the one-adult household
 * so the discount is divided back out. An exempt (£0) bill
 * carries no information about Band D, so it derives £0.
 */
export function deriveBandD(input: CouncilTaxInput): number {
  const divisor =
    effectiveRatio(input) *
    householdFactor(input.household) *
    premiumFactor(input) *
    (1 - clamp(input.councilTaxReductionPercent, 0, 100) / 100);
  if (divisor <= 0) return 0;
  return round2(Math.max(0, input.currentAnnualBill) / divisor);
}

export function calculateCouncilTax(input: CouncilTaxInput): CouncilTaxResult {
  const bandD =
    input.mode === "current-bill"
      ? deriveBandD(input)
      : round2(Math.max(0, input.bandD));

  const ctrFactor = 1 - clamp(input.councilTaxReductionPercent, 0, 100) / 100;
  const restFactor =
    householdFactor(input.household) * premiumFactor(input) * ctrFactor;

  const fullAnnualBill = bandCharge(bandD, input.nation, input.band);
  const annualBill = round2(bandD * effectiveRatio(input) * restFactor);

  // Challenge estimate: the same home rebanded one letter lower,
  // with the same household, premium and reduction settings. A
  // disabled reduction would then charge one band below that.
  // Band A is already the lowest band, so it cannot drop.
  const bands = BANDS_BY_NATION[input.nation];
  const index = bands.indexOf(input.band);
  let oneBandDownAnnual = annualBill;
  if (index > 0) {
    const lowerBand = bands[index - 1];
    const lowerRatio = input.disabledReduction
      ? disabledBandRatio(input.nation, lowerBand)
      : bandRatio(input.nation, lowerBand);
    oneBandDownAnnual = round2(bandD * lowerRatio * restFactor);
  }
  const oneBandDownSaving = round2(annualBill - oneBandDownAnnual);
  const years = clamp(input.yearsInHome, 0, 100);

  const monthly12 = round2(annualBill / 12);
  const takeHome = Math.max(0, input.monthlyTakeHome || 0);

  return {
    bandD,
    fullAnnualBill,
    annualBill,
    monthly10: round2(annualBill / 10),
    monthly12,
    weekly: round2(annualBill / 52),
    perDay: round2(annualBill / 365),
    savingVsFull: round2(fullAnnualBill - annualBill),
    oneBandDownAnnual,
    oneBandDownSaving,
    oneBandDownBackdated: round2(oneBandDownSaving * years),
    percentOfTakeHome:
      takeHome > 0 ? round2((monthly12 / takeHome) * 100) : 0,
    setAsidePerMonth: monthly12,
    allBandRows: allBands(bandD, input.nation),
  };
}
