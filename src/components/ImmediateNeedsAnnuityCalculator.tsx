"use client";

import PrintButton from "@/components/PrintButton";
import { SaveResultButtons } from "@/components/SaveResultButtons";
import StickyResultBar from "@/components/StickyResultBar";

import { useMemo, useState } from "react";
import {
  calculateImmediateNeedsAnnuity,
  type InaEscalation,
} from "@/lib/immediate-needs-annuity";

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

export default function ImmediateNeedsAnnuityCalculator() {
  const [age, setAge] = useState("85");
  const [lumpSum, setLumpSum] = useState("100000");
  const [careCost, setCareCost] = useState("4500");
  const [otherIncome, setOtherIncome] = useState("1800");
  const [escalation, setEscalation] = useState<InaEscalation>("level");
  const [years, setYears] = useState("5");

  const ageNumber = Math.min(95, Math.max(65, Math.floor(parseAmount(age)) || 85));
  const lumpSumNumber = parseAmount(lumpSum);
  const careCostNumber = parseAmount(careCost);
  const otherIncomeNumber = parseAmount(otherIncome);
  const yearsNumber = Math.min(15, Math.max(1, Math.floor(parseAmount(years)) || 5));

  const result = useMemo(
    () =>
      calculateImmediateNeedsAnnuity({
        age: ageNumber,
        lumpSum: lumpSumNumber,
        monthlyCareCost: careCostNumber,
        monthlyOtherIncome: otherIncomeNumber,
        escalation,
        years: yearsNumber,
      }),
    [
      ageNumber,
      lumpSumNumber,
      careCostNumber,
      otherIncomeNumber,
      escalation,
      yearsNumber,
    ],
  );

  const covered = result.monthlySurplus >= 0;

  return (
    <div className="relative rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm print:border-slate-300 print:shadow-none sm:p-6">
      <div className="grid gap-4 print:hidden sm:grid-cols-2">
        <div>
          <label htmlFor="ina-age" className={labelClass}>
            Age of the person who needs care
          </label>
          <input
            id="ina-age"
            type="number"
            inputMode="numeric"
            min="65"
            max="95"
            step="1"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            className={inputClass}
          />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Prices are anchored at ages 75 to 90 — the older the
            buyer, the less lump sum each £1 of income costs.
          </p>
        </div>

        <div>
          <label htmlFor="ina-lump-sum" className={labelClass}>
            Lump sum available (£)
          </label>
          <input
            id="ina-lump-sum"
            type="number"
            inputMode="decimal"
            min="0"
            step="1000"
            value={lumpSum}
            onChange={(e) => setLumpSum(e.target.value)}
            className={inputClass}
          />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Savings, investments or the proceeds of a house sale —
            an immediate needs annuity is not bought from a pension
            pot.
          </p>
        </div>

        <div>
          <label htmlFor="ina-care-cost" className={labelClass}>
            Care fees per month (£)
          </label>
          <input
            id="ina-care-cost"
            type="number"
            inputMode="decimal"
            min="0"
            step="50"
            value={careCost}
            onChange={(e) => setCareCost(e.target.value)}
            className={inputClass}
          />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            The full monthly bill from the care home or care agency.
          </p>
        </div>

        <div>
          <label htmlFor="ina-other-income" className={labelClass}>
            Other income per month (£)
          </label>
          <input
            id="ina-other-income"
            type="number"
            inputMode="decimal"
            min="0"
            step="50"
            value={otherIncome}
            onChange={(e) => setOtherIncome(e.target.value)}
            className={inputClass}
          />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Pensions, benefits and any other income already paying
            towards the fees. The gap between this and the fees is
            what the plan is usually bought to cover.
          </p>
        </div>

        <div>
          <label htmlFor="ina-escalation" className={labelClass}>
            Should the income rise each year?
          </label>
          <select
            id="ina-escalation"
            value={escalation}
            onChange={(e) => setEscalation(e.target.value as InaEscalation)}
            className={inputClass}
          >
            <option value="level">Level — the same every year</option>
            <option value="rising5">Rising 5% a year</option>
          </select>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Care fees rise most years, so most plans rise too — but
            a rising income costs more lump sum for the same start.
          </p>
        </div>

        <div>
          <label htmlFor="ina-years" className={labelClass}>
            Years of care to plan for
          </label>
          <input
            id="ina-years"
            type="number"
            inputMode="numeric"
            min="1"
            max="15"
            step="1"
            value={years}
            onChange={(e) => setYears(e.target.value)}
            className={inputClass}
          />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Nobody knows how long care will last — that uncertainty
            is the risk the plan insures. This only sets the
            projection below; the plan itself pays for life.
          </p>
        </div>
      </div>

      <div className="mt-6 rounded-xl border border-brand-100 dark:border-brand-900 bg-brand-50 dark:bg-brand-900/30 p-5 print:mt-0 print:border-slate-300">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-brand-700 dark:text-brand-300">
          Your estimate
        </h2>

        <div className="mt-2 hidden text-sm leading-relaxed text-slate-700 dark:text-slate-300 print:block">
          <p className="font-semibold text-slate-900 dark:text-slate-50">
            Immediate needs annuity estimate — inputs used
          </p>
          <p>
            Age {ageNumber}, lump sum {gbp.format(lumpSumNumber)},
            care fees {gbp.format(careCostNumber)} a month, other
            income {gbp.format(otherIncomeNumber)} a month,{" "}
            {escalation === "level"
              ? "level income"
              : "income rising 5% a year"}
            , projected over {yearsNumber} years.
          </p>
        </div>

        <p className="mt-2 text-3xl font-bold tracking-tight text-brand-800 dark:text-brand-300">
          {gbp.format(result.monthlyIncome)}
        </p>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Estimated income per month the lump sum buys —{" "}
          {gbp.format(result.annualIncome)} a year, paid for life
        </p>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <tbody className="divide-y divide-brand-100 dark:divide-brand-900">
              <tr>
                <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">
                  Price used (lump sum per £1 a year of income)
                </td>
                <td className="py-2">£{result.multiple.toFixed(2)}</td>
              </tr>
              <tr>
                <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">
                  Monthly shortfall (fees minus other income)
                </td>
                <td className="py-2">{gbp.format(result.monthlyGap)}</td>
              </tr>
              <tr>
                <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">
                  Lump sum needed to cover the whole shortfall for life
                </td>
                <td className="py-2">{gbp.format(result.lumpSumNeeded)}</td>
              </tr>
              {covered ? (
                <tr>
                  <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">
                    Lump sum left over after covering the shortfall
                  </td>
                  <td className="py-2">{gbp.format(result.spareLumpSum)}</td>
                </tr>
              ) : (
                <tr>
                  <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">
                    Extra lump sum needed to cover the whole shortfall
                  </td>
                  <td className="py-2">
                    {gbp.format(result.extraLumpSumNeeded)}
                  </td>
                </tr>
              )}
              <tr>
                <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">
                  {covered
                    ? "Income above the shortfall, per month"
                    : "Shortfall still to find from elsewhere, per month"}
                </td>
                <td className="py-2">
                  {gbp.format(Math.abs(result.monthlySurplus))}
                </td>
              </tr>
              <tr>
                <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">
                  Total plan income over {yearsNumber} years
                </td>
                <td className="py-2">
                  {gbp.format(result.totalAnnuityOverYears)}
                </td>
              </tr>
              <tr>
                <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">
                  Total care fees over {yearsNumber} years (fees rising
                  5% a year)
                </td>
                <td className="py-2">{gbp.format(result.totalFeesOverYears)}</td>
              </tr>
              <tr>
                <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">
                  How long the lump sum alone lasts, paying the shortfall
                  from capital
                </td>
                <td className="py-2">
                  {Number.isFinite(result.selfFundingYears)
                    ? `${result.selfFundingYears} years`
                    : "No shortfall to pay"}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
          <p>
            This is an estimate from published provider example
            prices (April 2025) — not a quote. An immediate needs
            annuity is priced on the individual&apos;s health after
            a medical assessment, so a real quote can be
            considerably cheaper — or occasionally more — than this
            estimate. Paid directly to a registered care provider,
            the income is tax-free; the projection holds other
            income flat and ignores interest on money not yet spent.
          </p>
        </div>

        <SaveResultButtons
          title="Immediate needs annuity estimate"
          filename="immediate-needs-annuity-estimate"
          lines={[
            `Estimated income: ${gbp.format(result.monthlyIncome)} a month (${gbp.format(result.annualIncome)} a year), paid for life`,
            `Age ${ageNumber}, lump sum ${gbp.format(lumpSumNumber)}, care fees ${gbp.format(careCostNumber)} a month, other income ${gbp.format(otherIncomeNumber)} a month, ${escalation === "level" ? "level income" : "income rising 5% a year"}`,
            `Monthly shortfall: ${gbp.format(result.monthlyGap)}`,
            `Lump sum needed to cover the whole shortfall for life: ${gbp.format(result.lumpSumNeeded)}`,
            `Price used: £${result.multiple.toFixed(2)} of lump sum per £1 a year of income (published provider example prices, April 2025)`,
            "Estimate only, not a quote — a real plan is priced after a medical assessment. Paid directly to a registered care provider, the income is tax-free.",
          ]}
        />
        <PrintButton />
      </div>
      <StickyResultBar
        label="Estimated plan income per month"
        value={gbp.format(result.monthlyIncome)}
      />
    </div>
  );
}
