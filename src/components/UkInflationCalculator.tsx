"use client";

import PrintButton from "@/components/PrintButton";
import { SaveResultButtons } from "@/components/SaveResultButtons";
import StickyResultBar from "@/components/StickyResultBar";

import { useMemo, useState } from "react";
import {
  CPI_FIRST_YEAR,
  CPI_LAST_YEAR,
  CPI_YEARS,
  calculateUkInflation,
} from "@/lib/uk-inflation";

const gbp = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
});

function parseAmount(value: string): number {
  const n = Number(value.replace(/[^0-9.]/g, ""));
  return Number.isFinite(n) ? n : 0;
}

const inputClass =
  "w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2.5 text-base text-slate-900 dark:text-slate-50 shadow-sm transition focus:border-brand-700 focus:outline-none focus:ring-1 focus:ring-brand-700";
const labelClass = "block text-sm font-medium text-slate-700 dark:text-slate-300";

export default function UkInflationCalculator() {
  const [amount, setAmount] = useState("30000");
  const [startYear, setStartYear] = useState("2019");
  const [endYear, setEndYear] = useState(String(CPI_LAST_YEAR));

  const amountNumber = parseAmount(amount);
  const startYearNumber = Math.floor(parseAmount(startYear)) || 2019;
  const endYearNumber = Math.floor(parseAmount(endYear)) || CPI_LAST_YEAR;

  const result = useMemo(
    () =>
      calculateUkInflation({
        amount: amountNumber,
        startYear: startYearNumber,
        endYear: endYearNumber,
      }),
    [amountNumber, startYearNumber, endYearNumber],
  );

  const forward = result.endYear >= result.startYear;

  return (
    <div className="relative rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm print:border-slate-300 print:shadow-none sm:p-6">
      <div className="grid gap-4 print:hidden sm:grid-cols-3">
        <div>
          <label htmlFor="infl-amount" className={labelClass}>
            Amount (£)
          </label>
          <input
            id="infl-amount"
            type="number"
            inputMode="decimal"
            min="0"
            step="100"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className={inputClass}
          />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            A salary, a price, savings — any amount in pounds.
          </p>
        </div>

        <div>
          <label htmlFor="infl-start-year" className={labelClass}>
            In the year
          </label>
          <select
            id="infl-start-year"
            value={startYear}
            onChange={(e) => setStartYear(e.target.value)}
            className={inputClass}
          >
            {CPI_YEARS.map((y) => (
              <option key={y.year} value={y.year}>
                {y.year}
              </option>
            ))}
          </select>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            ONS CPI data runs from {CPI_FIRST_YEAR}.
          </p>
        </div>

        <div>
          <label htmlFor="infl-end-year" className={labelClass}>
            Worth the same in
          </label>
          <select
            id="infl-end-year"
            value={endYear}
            onChange={(e) => setEndYear(e.target.value)}
            className={inputClass}
          >
            {CPI_YEARS.map((y) => (
              <option key={y.year} value={y.year}>
                {y.year}
                {y.year === CPI_LAST_YEAR ? " (latest, Nov 2026)" : ""}
              </option>
            ))}
          </select>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {CPI_LAST_YEAR} uses the latest monthly CPI index
            (November 2026) — the annual average does not exist yet.
          </p>
        </div>
      </div>

      <div className="mt-6 rounded-xl border border-brand-100 dark:border-brand-900 bg-brand-50 dark:bg-brand-900/30 p-5 print:mt-0 print:border-slate-300">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-brand-700 dark:text-brand-300">
          What it is worth
        </h2>

        <div className="mt-2 hidden text-sm leading-relaxed text-slate-700 dark:text-slate-300 print:block">
          <p className="font-semibold text-slate-900 dark:text-slate-50">
            UK inflation calculator — inputs used
          </p>
          <p>
            {gbp.format(amountNumber)} in {result.startYear},
            converted to {result.endYear} money using ONS CPI
            (index {result.startIndex} → {result.endIndex},
            2015 = 100).
          </p>
        </div>

        <p className="mt-2 text-3xl font-bold tracking-tight text-brand-800 dark:text-brand-300">
          {gbp.format(result.equivalent)}
        </p>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          {gbp.format(result.amount)} in {result.startYear} had the
          same buying power as {gbp.format(result.equivalent)} in{" "}
          {result.endYear}.
        </p>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <tbody className="divide-y divide-brand-100 dark:divide-brand-900">
              <tr>
                <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">
                  Total price change, {result.startYear} to{" "}
                  {result.endYear}
                </td>
                <td className="py-2">
                  {result.totalChangePercent.toFixed(1)}%
                </td>
              </tr>
              <tr>
                <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">
                  Average inflation per year over {result.years}{" "}
                  {result.years === 1 ? "year" : "years"}
                </td>
                <td className="py-2">
                  {result.averageAnnualPercent.toFixed(2)}% a year
                </td>
              </tr>
              {forward && result.years > 0 ? (
                <tr>
                  <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">
                    Pay rise needed to keep up since {result.startYear}
                  </td>
                  <td className="py-2">
                    {gbp.format(result.amount)} →{" "}
                    {gbp.format(result.equivalent)} (
                    {result.totalChangePercent.toFixed(1)}% in total)
                  </td>
                </tr>
              ) : null}
              <tr>
                <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">
                  CPI index used (2015 = 100)
                </td>
                <td className="py-2">
                  {result.startIndex} ({result.startYear}) →{" "}
                  {result.endIndex} ({result.endYear})
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
          <p>
            Based on the ONS Consumer Prices Index: calendar-year
            average index values, the same method the Bank of
            England calculator uses. CPI is an average basket —
            your own inflation depends on what you actually spend
            on, and housing costs are not in CPI (that is CPIH).
          </p>
        </div>

        <SaveResultButtons
          title="UK Inflation Calculator"
          filename="uk-inflation-calculator"
          lines={[
            `${gbp.format(result.amount)} in ${result.startYear} had the same buying power as ${gbp.format(result.equivalent)} in ${result.endYear}.`,
            `Total price change: ${result.totalChangePercent.toFixed(1)}%. Average inflation: ${result.averageAnnualPercent.toFixed(2)}% a year.`,
            `ONS CPI index (2015 = 100): ${result.startIndex} (${result.startYear}) to ${result.endIndex} (${result.endYear}). Bank of England method; November 2026 CPI checked 17 December 2026.`,
          ]}
        />
        <PrintButton />
      </div>
      <StickyResultBar
        label={`Worth in ${result.endYear}`}
        value={gbp.format(result.equivalent)}
      />
    </div>
  );
}
