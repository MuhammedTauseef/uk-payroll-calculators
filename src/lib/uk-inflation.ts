/**
 * UK inflation calculator maths — ONS Consumer Prices Index (CPI).
 *
 * Data: ONS series D7BT (CPI index, 2015 = 100, calendar-year
 * averages) and D7G7 (CPI annual rate, calendar-year average %),
 * dataset MM23, read from the ONS time-series data files on
 * 17 December 2026. Both series were last published 16 December
 * 2026 (November 2026 bulletin); the next release is 20 January
 * 2027. 2026 has no annual average yet, so the current-year value
 * is the latest monthly index — 144.5 in November 2026, when CPI
 * rose 3.6% in the 12 months to November 2026.
 *
 * Method: the same index-ratio method the Bank of England's
 * inflation calculator uses — amount in year B = amount in year A
 * × (index B ÷ index A), with calendar-year average index values
 * for past years. Annual figures are calendar-year averages, not
 * December-to-December. ONS publishes to one decimal place, so a
 * rate recomputed from the rounded index can differ from the
 * published annual rate by about 0.1 percentage points in a single
 * year (2014 and 2015 both show index 100.0).
 */

export interface CpiYear {
  year: number;
  /** CPI index, calendar-year average, 2015 = 100 (ONS D7BT). */
  index: number;
  /** CPI annual rate, calendar-year average % (ONS D7G7). */
  annualRate: number | null;
}

export const CPI_YEARS: CpiYear[] = [
  { year: 1988, index: 49.6, annualRate: null },
  { year: 1989, index: 52.2, annualRate: 5.2 },
  { year: 1990, index: 55.9, annualRate: 7.0 },
  { year: 1991, index: 60.1, annualRate: 7.5 },
  { year: 1992, index: 62.6, annualRate: 4.2 },
  { year: 1993, index: 64.2, annualRate: 2.5 },
  { year: 1994, index: 65.5, annualRate: 2.0 },
  { year: 1995, index: 67.2, annualRate: 2.6 },
  { year: 1996, index: 68.8, annualRate: 2.4 },
  { year: 1997, index: 70.1, annualRate: 1.8 },
  { year: 1998, index: 71.2, annualRate: 1.6 },
  { year: 1999, index: 72.1, annualRate: 1.3 },
  { year: 2000, index: 72.7, annualRate: 0.8 },
  { year: 2001, index: 73.6, annualRate: 1.2 },
  { year: 2002, index: 74.5, annualRate: 1.3 },
  { year: 2003, index: 75.5, annualRate: 1.4 },
  { year: 2004, index: 76.5, annualRate: 1.3 },
  { year: 2005, index: 78.1, annualRate: 2.1 },
  { year: 2006, index: 79.9, annualRate: 2.3 },
  { year: 2007, index: 81.8, annualRate: 2.3 },
  { year: 2008, index: 84.7, annualRate: 3.6 },
  { year: 2009, index: 86.6, annualRate: 2.2 },
  { year: 2010, index: 89.4, annualRate: 3.3 },
  { year: 2011, index: 93.4, annualRate: 4.5 },
  { year: 2012, index: 96.1, annualRate: 2.8 },
  { year: 2013, index: 98.5, annualRate: 2.6 },
  { year: 2014, index: 100.0, annualRate: 1.5 },
  { year: 2015, index: 100.0, annualRate: 0.0 },
  { year: 2016, index: 100.7, annualRate: 0.7 },
  { year: 2017, index: 103.4, annualRate: 2.7 },
  { year: 2018, index: 105.9, annualRate: 2.5 },
  { year: 2019, index: 107.8, annualRate: 1.8 },
  { year: 2020, index: 108.7, annualRate: 0.9 },
  { year: 2021, index: 111.6, annualRate: 2.6 },
  { year: 2022, index: 121.7, annualRate: 9.1 },
  { year: 2023, index: 130.5, annualRate: 7.3 },
  { year: 2024, index: 133.9, annualRate: 2.5 },
  { year: 2025, index: 138.4, annualRate: 3.4 },
  // Current year: latest monthly index, November 2026 (ONS,
  // released 16 December 2026). No 2026 annual average exists yet.
  { year: 2026, index: 144.5, annualRate: 3.6 },
];

export const CPI_FIRST_YEAR = CPI_YEARS[0].year;
export const CPI_LAST_YEAR = CPI_YEARS[CPI_YEARS.length - 1].year;

export function cpiForYear(year: number): CpiYear {
  const clamped = Math.min(CPI_LAST_YEAR, Math.max(CPI_FIRST_YEAR, year));
  return CPI_YEARS.find((y) => y.year === clamped) ?? CPI_YEARS[0];
}

export interface UkInflationInput {
  amount: number;
  startYear: number;
  endYear: number;
}

export interface UkInflationResult {
  amount: number;
  startYear: number;
  endYear: number;
  startIndex: number;
  endIndex: number;
  /** Equivalent amount in end-year money, £. */
  equivalent: number;
  /** Total price change over the period, %. */
  totalChangePercent: number;
  /** Average yearly inflation over the period, % (compound). */
  averageAnnualPercent: number;
  years: number;
}

function round2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

export function calculateUkInflation(
  input: UkInflationInput,
): UkInflationResult {
  const amount = Math.max(0, input.amount || 0);
  const start = cpiForYear(Math.floor(input.startYear) || CPI_FIRST_YEAR);
  const end = cpiForYear(Math.floor(input.endYear) || CPI_LAST_YEAR);
  const ratio = end.index / start.index;
  const years = Math.abs(end.year - start.year);
  const averageAnnual =
    years > 0 ? (Math.pow(ratio, 1 / years) - 1) * 100 : 0;
  return {
    amount: round2(amount),
    startYear: start.year,
    endYear: end.year,
    startIndex: start.index,
    endIndex: end.index,
    equivalent: round2(amount * ratio),
    totalChangePercent: round2((ratio - 1) * 100),
    averageAnnualPercent: round2(averageAnnual),
    years,
  };
}
