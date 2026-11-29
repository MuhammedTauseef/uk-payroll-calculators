"use client";

import { useMemo, useState } from "react";
import {
  calculateSer,
  STATUTORY_PAY_LABELS,
  type StatutoryPayType,
} from "@/lib/small-employers-relief";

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

const TYPES = Object.keys(STATUTORY_PAY_LABELS) as StatutoryPayType[];

export default function SmallEmployersReliefCalculator() {
  const [nics, setNics] = useState("38000");
  const [amounts, setAmounts] = useState<Record<StatutoryPayType, string>>({
    smp: "8500",
    spp: "0",
    sap: "0",
    shpp: "0",
    spbp: "0",
    sncp: "0",
  });

  const result = useMemo(
    () =>
      calculateSer(
        num(nics),
        Object.fromEntries(
          TYPES.map((t) => [t, num(amounts[t])]),
        ) as Record<StatutoryPayType, number>,
      ),
    [nics, amounts],
  );

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-4">
        <div>
          <label className={labelClass}>
            Total Class 1 National Insurance in the last complete tax
            year (£)
          </label>
          <input
            className={inputClass}
            inputMode="decimal"
            value={nics}
            onChange={(e) => setNics(e.target.value)}
          />
          <p className={hintClass}>
            Which National Insurance counts: the employees&apos;
            contributions <em>and</em> the employer&apos;s, added
            together, for the whole business, in the last complete tax
            year before the baby was due (the qualifying week). Use the
            figure <strong>before</strong> any Employment Allowance
            reduction — HMRC tells you to ignore the allowance for this
            test. Your payroll year-end reports (a P32 or your
            software&apos;s National Insurance summary) hold the total.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {TYPES.map((t) => (
            <div key={t}>
              <label className={labelClass}>
                {STATUTORY_PAY_LABELS[t]} — total you will pay out (£)
              </label>
              <input
                className={inputClass}
                inputMode="decimal"
                value={amounts[t]}
                onChange={(e) =>
                  setAmounts((a) => ({ ...a, [t]: e.target.value }))
                }
              />
            </div>
          ))}
        </div>
        <p className={hintClass}>
          Not sure of a total yet? Most of these payments run at
          £194.32 a week for 2026/27 (the flat rate — 90% of average
          weekly earnings if that is lower; SMP and SAP pay 90% with no
          cap for the first 6 weeks). A full 39 weeks of SMP at the
          flat rate is £7,578.48 before the higher first 6 weeks are
          counted.
        </p>
      </div>

      <div
        className={`rounded-2xl border p-5 shadow-sm space-y-3 ${
          result.qualifies
            ? "border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40"
            : "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900"
        }`}
      >
        <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
          {result.qualifies
            ? "You qualify for Small Employers' Relief — you reclaim 109%"
            : "You do not qualify — you reclaim the standard 92%"}
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Statutory pay going out
            </p>
            <p className="text-2xl font-bold text-slate-900 dark:text-slate-50">
              {fmt(result.totalStatutoryPay)}
            </p>
          </div>
          <div>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              You reclaim at {(result.rateApplied * 100).toFixed(0)}%
            </p>
            <p className="text-2xl font-bold text-slate-900 dark:text-slate-50">
              {fmt(result.reclaim)}
            </p>
          </div>
          <div>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              {result.qualifies
                ? "Worth this much more than the standard 92%"
                : "Qualifying would have been worth"}
            </p>
            <p className="text-2xl font-bold text-slate-900 dark:text-slate-50">
              {fmt(result.difference)}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              At the other rate the reclaim would be{" "}
              {fmt(result.reclaimAtOtherRate)}.
            </p>
          </div>
        </div>
        {result.qualifies && (
          <p className="text-base text-slate-700 dark:text-slate-300">
            The extra 9% over the amount you pay out is compensation
            towards your own employer National Insurance and the cost of
            covering the absence. If your payroll software is showing a
            reclaim of exactly 100% — or the old 103% figure — it is set
            wrong for 2026/27: the correct figure is 109%.
          </p>
        )}
      </div>
    </div>
  );
}
