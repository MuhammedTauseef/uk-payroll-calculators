"use client";

import PrintButton from "@/components/PrintButton";
import StickyResultBar from "@/components/StickyResultBar";

import { useMemo, useState } from "react";
import {
  calculateMpg,
  litresForJourney,
  litresForSpend,
} from "@/lib/miles-per-gallon";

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

type FuelMode = "litres" | "spend";

export default function MilesPerGallonCalculator() {
  const [miles, setMiles] = useState("350");
  const [fuelMode, setFuelMode] = useState<FuelMode>("litres");
  const [litres, setLitres] = useState("40");
  const [spend, setSpend] = useState("56");
  const [price, setPrice] = useState("140");
  const [annualMiles, setAnnualMiles] = useState("8000");
  const [journeyMiles, setJourneyMiles] = useState("200");

  const milesNumber = parseAmount(miles);
  const priceNumber = parseAmount(price);
  const litresNumber =
    fuelMode === "litres"
      ? parseAmount(litres)
      : litresForSpend(parseAmount(spend), priceNumber);
  const annualMilesNumber = parseAmount(annualMiles);
  const journeyMilesNumber = parseAmount(journeyMiles);

  const result = useMemo(
    () =>
      calculateMpg({
        miles: milesNumber,
        litres: litresNumber,
        pricePerLitrePence: priceNumber,
        annualMiles: annualMilesNumber,
      }),
    [milesNumber, litresNumber, priceNumber, annualMilesNumber],
  );

  const journeyLitres = litresForJourney(journeyMilesNumber, result.mpgUk);
  const journeyCost = (journeyLitres * priceNumber) / 100;

  return (
    <div className="relative rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm print:border-slate-300 print:shadow-none sm:p-6">
      <div className="grid gap-4 print:hidden sm:grid-cols-2">
        <div>
          <label htmlFor="mpg-miles" className={labelClass}>
            Miles driven
          </label>
          <input
            id="mpg-miles"
            type="number"
            inputMode="decimal"
            min="0"
            step="10"
            value={miles}
            onChange={(e) => setMiles(e.target.value)}
            className={inputClass}
          />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Miles since you last filled up — reset the trip meter at
            the pump for a clean reading.
          </p>
        </div>

        <div>
          <label htmlFor="mpg-fuel-mode" className={labelClass}>
            How do you know the fuel used?
          </label>
          <select
            id="mpg-fuel-mode"
            value={fuelMode}
            onChange={(e) => setFuelMode(e.target.value as FuelMode)}
            className={inputClass}
          >
            <option value="litres">Litres put in</option>
            <option value="spend">Pounds spent at the pump</option>
          </select>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            UK pumps sell by the litre and show litres on the
            receipt; if you only remember the cost, use the spend
            option with the price per litre.
          </p>
        </div>

        {fuelMode === "litres" ? (
          <div>
            <label htmlFor="mpg-litres" className={labelClass}>
              Fuel used (litres)
            </label>
            <input
              id="mpg-litres"
              type="number"
              inputMode="decimal"
              min="0"
              step="1"
              value={litres}
              onChange={(e) => setLitres(e.target.value)}
              className={inputClass}
            />
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Litres needed to refill to the same level after those
              miles.
            </p>
          </div>
        ) : (
          <div>
            <label htmlFor="mpg-spend" className={labelClass}>
              Amount spent on fuel (£)
            </label>
            <input
              id="mpg-spend"
              type="number"
              inputMode="decimal"
              min="0"
              step="1"
              value={spend}
              onChange={(e) => setSpend(e.target.value)}
              className={inputClass}
            />
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              At the price per litre below, that is{" "}
              {litresNumber.toFixed(2)} litres.
            </p>
          </div>
        )}

        <div>
          <label htmlFor="mpg-price" className={labelClass}>
            Fuel price (pence per litre)
          </label>
          <input
            id="mpg-price"
            type="number"
            inputMode="decimal"
            min="0"
            step="0.1"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className={inputClass}
          />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            The pump price you paid — only used for the cost
            figures, not the mpg itself.
          </p>
        </div>

        <div>
          <label htmlFor="mpg-annual-miles" className={labelClass}>
            Miles you drive in a year
          </label>
          <input
            id="mpg-annual-miles"
            type="number"
            inputMode="numeric"
            min="0"
            step="500"
            value={annualMiles}
            onChange={(e) => setAnnualMiles(e.target.value)}
            className={inputClass}
          />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            For the annual fuel bill estimate at this mpg.
          </p>
        </div>

        <div>
          <label htmlFor="mpg-journey-miles" className={labelClass}>
            Journey you are planning (miles)
          </label>
          <input
            id="mpg-journey-miles"
            type="number"
            inputMode="decimal"
            min="0"
            step="10"
            value={journeyMiles}
            onChange={(e) => setJourneyMiles(e.target.value)}
            className={inputClass}
          />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Works backwards: litres and cost for this trip at your
            mpg.
          </p>
        </div>
      </div>

      <div className="mt-6 rounded-xl border border-brand-100 dark:border-brand-900 bg-brand-50 dark:bg-brand-900/30 p-5 print:mt-0 print:border-slate-300">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-brand-700 dark:text-brand-300">
          Your fuel economy
        </h2>

        <div className="mt-2 hidden text-sm leading-relaxed text-slate-700 dark:text-slate-300 print:block">
          <p className="font-semibold text-slate-900 dark:text-slate-50">
            Miles per gallon — inputs used
          </p>
          <p>
            {milesNumber} miles on {litresNumber.toFixed(2)} litres
            at {priceNumber}p per litre, {annualMilesNumber} miles a
            year.
          </p>
        </div>

        <p className="mt-2 text-3xl font-bold tracking-tight text-brand-800 dark:text-brand-300">
          {result.mpgUk.toFixed(1)} mpg
        </p>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Miles per UK (imperial) gallon — {result.ukGallons.toFixed(2)}{" "}
          gallons used. On the smaller US gallon the same driving
          is {result.mpgUs.toFixed(1)} mpg.
        </p>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <tbody className="divide-y divide-brand-100 dark:divide-brand-900">
              <tr>
                <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">
                  Litres per 100 km
                </td>
                <td className="py-2">
                  {result.litresPer100Km.toFixed(1)} L/100km
                </td>
              </tr>
              <tr>
                <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">
                  Fuel cost of these miles
                </td>
                <td className="py-2">{gbp.format(result.fuelCost)}</td>
              </tr>
              <tr>
                <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">
                  Cost per mile (fuel only)
                </td>
                <td className="py-2">
                  {result.costPerMilePence.toFixed(1)}p
                </td>
              </tr>
              <tr>
                <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">
                  Fuel for a {journeyMilesNumber}-mile journey
                </td>
                <td className="py-2">
                  {journeyLitres.toFixed(1)} litres (
                  {gbp.format(journeyCost)})
                </td>
              </tr>
              <tr>
                <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">
                  Estimated fuel per year ({annualMilesNumber} miles)
                </td>
                <td className="py-2">
                  {result.annualLitres.toFixed(0)} litres —{" "}
                  {gbp.format(result.annualFuelCost)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
          <p>
            One tank is a rough measure: how full &ldquo;full&rdquo;
            is varies by pump and temperature. Fill to the first
            click, reset the trip meter, and average two or three
            tanks for a figure you can trust. Official WLTP mpg
            figures come from a laboratory cycle, so real-world mpg
            is usually lower — the gap is your driving, weather,
            load and journey length, not a faulty car.
          </p>
        </div>

        <PrintButton />
      </div>
      <StickyResultBar
        label="Miles per UK gallon"
        value={`${result.mpgUk.toFixed(1)} mpg`}
      />
    </div>
  );
}
