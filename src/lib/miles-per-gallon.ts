/**
 * Miles per gallon maths — UK imperial gallon.
 *
 * The UK gallon is 4.54609 litres exactly (Weights and Measures
 * Act 1985 definition). The US gallon is smaller — 3.785411784
 * litres — so a car quoted at 40 mpg in the US is doing about
 * 48 mpg on the UK gallon, and mixing the two up understates UK
 * fuel economy by about a fifth. Every figure here uses the UK
 * gallon unless it is labelled US.
 *
 * Fuel is sold by the litre in the UK, so the natural inputs are
 * miles driven and litres used (or pounds spent at a price per
 * litre). Outputs: mpg (UK), litres per 100 km, cost per mile,
 * and the fuel a journey needs at a given mpg.
 */

export const LITRES_PER_UK_GALLON = 4.54609;
export const LITRES_PER_US_GALLON = 3.785411784;
export const KM_PER_MILE = 1.609344;

export interface MpgInput {
  /** Miles driven on the fuel used. */
  miles: number;
  /** Fuel used, litres. */
  litres: number;
  /** Fuel price, pence per litre (for cost figures). */
  pricePerLitrePence: number;
  /** Miles driven in a typical year (for the annual estimate). */
  annualMiles: number;
}

export interface MpgResult {
  miles: number;
  litres: number;
  ukGallons: number;
  /** Miles per UK (imperial) gallon. */
  mpgUk: number;
  /** Miles per US gallon, for comparison with US figures. */
  mpgUs: number;
  litresPer100Km: number;
  /** Fuel cost of the miles entered, £. */
  fuelCost: number;
  costPerMilePence: number;
  annualLitres: number;
  annualFuelCost: number;
}

function round2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

export function calculateMpg(input: MpgInput): MpgResult {
  const miles = Math.max(0, input.miles || 0);
  const litres = Math.max(0, input.litres || 0);
  const pricePence = Math.max(0, input.pricePerLitrePence || 0);
  const annualMiles = Math.max(0, input.annualMiles || 0);

  const ukGallons = litres / LITRES_PER_UK_GALLON;
  const usGallons = litres / LITRES_PER_US_GALLON;
  const mpgUk = ukGallons > 0 ? miles / ukGallons : 0;
  const mpgUs = usGallons > 0 ? miles / usGallons : 0;
  const km = miles * KM_PER_MILE;
  const litresPer100Km = km > 0 ? (litres / km) * 100 : 0;
  const fuelCost = (litres * pricePence) / 100;
  const costPerMilePence = miles > 0 ? (fuelCost * 100) / miles : 0;
  const annualLitres = mpgUk > 0 ? (annualMiles / mpgUk) * LITRES_PER_UK_GALLON : 0;
  const annualFuelCost = (annualLitres * pricePence) / 100;

  return {
    miles: round2(miles),
    litres: round2(litres),
    ukGallons: round2(ukGallons),
    mpgUk: round2(mpgUk),
    mpgUs: round2(mpgUs),
    litresPer100Km: round2(litresPer100Km),
    fuelCost: round2(fuelCost),
    costPerMilePence: round2(costPerMilePence),
    annualLitres: round2(annualLitres),
    annualFuelCost: round2(annualFuelCost),
  };
}

/** Litres needed for a journey at a given UK mpg. */
export function litresForJourney(miles: number, mpgUk: number): number {
  if (mpgUk <= 0) return 0;
  return round2((Math.max(0, miles) / mpgUk) * LITRES_PER_UK_GALLON);
}

/** Litres bought for a spend at a price per litre (pence). */
export function litresForSpend(spendPounds: number, pricePerLitrePence: number): number {
  if (pricePerLitrePence <= 0) return 0;
  return round2((Math.max(0, spendPounds) * 100) / pricePerLitrePence);
}
