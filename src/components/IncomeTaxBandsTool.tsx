"use client";

import { useMemo, useState } from "react";
import {
  bandSplitFor,
  marginalRatePercent,
  type TaxNation,
} from "@/lib/income-tax-bands";
import { personalAllowanceFor } from "@/lib/takehome";

const inputClass =
  "w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2.5 text-base text-slate-900 dark:text-slate-50 shadow-sm transition focus:border-brand-700 focus:outline-none focus:ring-1 focus:ring-brand-700";
const labelClass = "block text-sm font-medium text-slate-700 dark:text-slate-300";
const hintClass = "mt-1 text-xs text-slate-500 dark:text-slate-400";

function fmt(n: number): string {
  return `£${n.toLocaleString("en-GB", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function num(v: string): number {
  const n = parseFloat(v.replace(/[^0-9.]/g, ""));
  return Number.isFinite(n) ? n : 0;
}

const BAR_COLOURS = [
  "bg-emerald-400",
  "bg-sky-400",
  "bg-amber-400",
  "bg-orange-500",
  "bg-red-400",
  "bg-red-600",
  "bg-purple-600",
];

export default function IncomeTaxBandsTool() {
  const [nation, setNation] = useState<TaxNation>("england");
  const [income, setIncome] = useState("110000");

  const incomeNum = num(income);
  const slices = useMemo(
    () => bandSplitFor(incomeNum, nation),
    [incomeNum, nation],
  );
  const totalTax = slices.reduce((s, x) => s + x.tax, 0);
  const marginal = marginalRatePercent(incomeNum, nation);
  const pa = personalAllowanceFor(incomeNum);
  const paLost = 12570 - pa;

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Where do you pay tax?</label>
            <select
              className={inputClass}
              value={nation}
              onChange={(e) => setNation(e.target.value as TaxNation)}
            >
              <option value="england">
                England, Wales or Northern Ireland
              </option>
              <option value="scotland">Scotland (Scottish bands)</option>
            </select>
            <p className={hintClass}>
              Scotland has its own bands. Pick where you live first —
              the bands below change completely.
            </p>
          </div>
          <div>
            <label className={labelClass}>Your yearly income (£)</label>
            <input
              className={inputClass}
              inputMode="decimal"
              value={income}
              onChange={(e) => setIncome(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-4">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
          Where your {fmt(incomeNum)} falls
        </h2>
        {incomeNum > 0 ? (
          <>
            <div
              className="flex h-9 w-full overflow-hidden rounded-lg"
              role="img"
              aria-label="Bar showing how the income is split across the tax bands"
            >
              {slices.map((s, i) => (
                <div
                  key={s.name}
                  className={`${BAR_COLOURS[i % BAR_COLOURS.length]} h-full`}
                  style={{
                    width: `${Math.max(1.5, (s.amount / incomeNum) * 100)}%`,
                  }}
                  title={`${s.name}: ${fmt(s.amount)} at ${s.ratePercent}%`}
                />
              ))}
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm table-stack">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800">
                    <th className="py-2 pr-3 font-semibold">Band</th>
                    <th className="py-2 pr-3 font-semibold">Rate</th>
                    <th className="py-2 pr-3 font-semibold">Your money in it</th>
                    <th className="py-2 font-semibold text-right">Tax</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {slices.map((s, i) => (
                    <tr key={s.name}>
                      <td className="py-2 pr-3 font-medium">
                        <span
                          className={`mr-2 inline-block h-3 w-3 rounded-sm ${BAR_COLOURS[i % BAR_COLOURS.length]}`}
                        />
                        {s.name}
                      </td>
                      <td className="py-2 pr-3">{s.ratePercent}%</td>
                      <td className="py-2 pr-3">{fmt(s.amount)}</td>
                      <td className="py-2 text-right">{fmt(s.tax)}</td>
                    </tr>
                  ))}
                  <tr className="border-t-2 border-slate-200 dark:border-slate-700 font-semibold">
                    <td className="py-2 pr-3" colSpan={3}>
                      Total Income Tax
                    </td>
                    <td className="py-2 text-right">{fmt(totalTax)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-slate-50 dark:bg-slate-800 p-4">
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Your next £100 would be taxed at
                </p>
                <p className="text-2xl font-bold text-slate-900 dark:text-slate-50">
                  {marginal}%
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Your highest band — and more than the headline rate if
                  the Personal Allowance taper is biting.
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 dark:bg-slate-800 p-4">
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  Personal Allowance
                </p>
                <p className="text-2xl font-bold text-slate-900 dark:text-slate-50">
                  {fmt(pa)}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {paLost > 0
                    ? `You have lost ${fmt(paLost)} of the usual £12,570 because your income is over £100,000 — £1 of allowance goes for every £2 over.`
                    : "The full £12,570 — it only starts to shrink when income passes £100,000."}
                </p>
              </div>
            </div>
          </>
        ) : (
          <p className="text-base text-slate-600 dark:text-slate-400">
            Enter an income to see the split.
          </p>
        )}
      </div>
    </div>
  );
}
