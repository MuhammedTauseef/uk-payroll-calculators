"use client";

import PrintButton from "@/components/PrintButton";
import StickyResultBar from "@/components/StickyResultBar";

import { useMemo, useState } from "react";
import { calculateFixedTermAnnuity } from "@/lib/fixed-term-annuity";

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

export default function FixedTermAnnuityCalculator() {
  const [pot, setPot] = useState("100000");
  const [age, setAge] = useState("65");
  const [termYears, setTermYears] = useState("10");
  const [maturityPercent, setMaturityPercent] = useState("50");
  const [interestPercent, setInterestPercent] = useState("4.5");
  const [taxFreePercent, setTaxFreePercent] = useState("25");

  const potNumber = parseAmount(pot);
  const ageNumber = Math.min(85, Math.max(55, Math.floor(parseAmount(age)) || 65));
  const termNumber = Math.min(
    25,
    Math.max(3, Math.floor(parseAmount(termYears)) || 10),
  );
  const maturityNumber = Math.min(
    100,
    Math.max(0, parseAmount(maturityPercent)),
  );
  const interestNumber = Math.min(
    6,
    Math.max(2, parseAmount(interestPercent) || 4.5),
  );
  const taxFreeNumber = Math.min(25, Math.max(0, parseAmount(taxFreePercent)));

  const result = useMemo(
    () =>
      calculateFixedTermAnnuity({
        pot: potNumber,
        taxFreePercent: taxFreeNumber,
        age: ageNumber,
        termYears: termNumber,
        maturityPercent: maturityNumber,
        interestPercent: interestNumber,
      }),
    [
      potNumber,
      taxFreeNumber,
      ageNumber,
      termNumber,
      maturityNumber,
      interestNumber,
    ],
  );

  return (
    <div className="relative rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm print:border-slate-300 print:shadow-none sm:p-6">
      <div className="grid gap-4 print:hidden sm:grid-cols-2">
        <div>
          <label htmlFor="fta-pot" className={labelClass}>
            Pension pot (£)
          </label>
          <input
            id="fta-pot"
            type="number"
            inputMode="decimal"
            min="0"
            step="1000"
            value={pot}
            onChange={(e) => setPot(e.target.value)}
            className={inputClass}
          />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            The whole pot, before tax-free cash. The usual 25% comes
            off first below.
          </p>
        </div>

        <div>
          <label htmlFor="fta-age" className={labelClass}>
            Your age now
          </label>
          <input
            id="fta-age"
            type="number"
            inputMode="numeric"
            min="55"
            max="85"
            step="1"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            className={inputClass}
          />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Used for the lifetime-annuity comparison and your age
            when the term ends.
          </p>
        </div>

        <div>
          <label htmlFor="fta-term" className={labelClass}>
            Term (years, 3 to 25)
          </label>
          <input
            id="fta-term"
            type="number"
            inputMode="numeric"
            min="3"
            max="25"
            step="1"
            value={termYears}
            onChange={(e) => setTermYears(e.target.value)}
            className={inputClass}
          />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            How long the guaranteed income runs before the maturity
            value is paid and you choose again.
          </p>
        </div>

        <div>
          <label htmlFor="fta-maturity" className={labelClass}>
            Guaranteed maturity value (% of the amount used)
          </label>
          <select
            id="fta-maturity"
            value={maturityPercent}
            onChange={(e) => setMaturityPercent(e.target.value)}
            className={inputClass}
          >
            <option value="0">0% — highest income, nothing back</option>
            <option value="25">25% back at the end</option>
            <option value="50">50% back at the end</option>
            <option value="75">75% back at the end</option>
            <option value="100">100% back at the end — lowest income</option>
          </select>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            The lump sum guaranteed at the end of the term, whatever
            markets do. More back means less income.
          </p>
        </div>

        <div>
          <label htmlFor="fta-taxfree" className={labelClass}>
            Tax-free cash taken first (%)
          </label>
          <input
            id="fta-taxfree"
            type="number"
            inputMode="decimal"
            min="0"
            max="25"
            step="1"
            value={taxFreePercent}
            onChange={(e) => setTaxFreePercent(e.target.value)}
            className={inputClass}
          />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Normally up to 25% of the pot, capped across all your
            pensions by the £268,275 Lump Sum Allowance.
          </p>
        </div>

        <div>
          <label htmlFor="fta-interest" className={labelClass}>
            Assumed interest rate (% a year)
          </label>
          <input
            id="fta-interest"
            type="number"
            inputMode="decimal"
            min="2"
            max="6"
            step="0.1"
            value={interestPercent}
            onChange={(e) => setInterestPercent(e.target.value)}
            className={inputClass}
          />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            A modelling assumption, not a provider rate — no UK
            provider publishes a fixed-term rate table. Try 3.5% and
            5.5% to see how much the answer moves.
          </p>
        </div>
      </div>

      <div className="mt-6 rounded-xl border border-brand-100 dark:border-brand-900 bg-brand-50 dark:bg-brand-900/30 p-5 print:mt-0 print:border-slate-300">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-brand-700 dark:text-brand-300">
          Your estimate
        </h2>

        <div className="mt-2 hidden text-sm leading-relaxed text-slate-700 dark:text-slate-300 print:block">
          <p className="font-semibold text-slate-900 dark:text-slate-50">
            Fixed-term annuity estimate — inputs used
          </p>
          <p>
            Pot {gbp.format(potNumber)}, age {ageNumber}, term{" "}
            {termNumber} years, maturity value {maturityNumber}% of
            the amount used, tax-free cash {taxFreeNumber}% first,
            assumed interest {interestNumber}% a year.
          </p>
        </div>

        <p className="mt-2 text-3xl font-bold tracking-tight text-brand-800 dark:text-brand-300">
          {gbp.format(result.monthlyIncome)}
        </p>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Estimated guaranteed income per month for {termNumber}{" "}
          years — {gbp.format(result.annualIncome)} a year, then a{" "}
          {gbp.format(result.maturityValue)} maturity value at age{" "}
          {result.ageAtMaturity}
        </p>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <tbody className="divide-y divide-brand-100 dark:divide-brand-900">
              <tr>
                <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">
                  Tax-free cash taken first
                </td>
                <td className="py-2">{gbp.format(result.taxFreeCash)}</td>
              </tr>
              <tr>
                <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">
                  Amount used to buy the plan
                </td>
                <td className="py-2">{gbp.format(result.amountUsed)}</td>
              </tr>
              <tr>
                <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">
                  Total income over the {termNumber}-year term
                </td>
                <td className="py-2">
                  {gbp.format(result.totalIncomeOverTerm)}
                </td>
              </tr>
              <tr>
                <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">
                  Guaranteed maturity value at age {result.ageAtMaturity}
                </td>
                <td className="py-2">{gbp.format(result.maturityValue)}</td>
              </tr>
              <tr>
                <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">
                  Income plus maturity value, against the amount used
                </td>
                <td className="py-2">
                  {gbp.format(result.totalBack)} from{" "}
                  {gbp.format(result.amountUsed)}
                </td>
              </tr>
              <tr>
                <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">
                  The same amount in a lifetime annuity instead
                  (December 2026 rates)
                </td>
                <td className="py-2">
                  {gbp.format(result.lifetimeAnnualIncome)} a year for
                  life — {gbp.format(result.lifetimeTotalOverTerm)} over
                  the same {termNumber} years, then it keeps paying
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
          <p>
            This is a modelled estimate at an assumed{" "}
            {interestNumber}% a year — not a provider quote. Fixed-
            term annuity income is taxed like a salary, and the
            maturity value stays inside the pension until you take
            it. A real quote depends on the provider, your health
            and the options chosen, so shop the open market before
            buying.
          </p>
        </div>

        <PrintButton />
      </div>
      <StickyResultBar
        label="Estimated income per month"
        value={gbp.format(result.monthlyIncome)}
      />
    </div>
  );
}
