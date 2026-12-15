"use client";

import { useMemo, useState } from "react";
import { calculateSsp } from "@/lib/ssp";
import { SaveResultButtons } from "@/components/SaveResultButtons";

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
const cardClass =
  "rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm sm:p-6";

function bradfordBand(score: number): string {
  if (score === 0) return "No absence recorded in the period.";
  if (score < 50)
    return "Low — most employers would simply keep recording. Many absence policies set their first review trigger at 50 points.";
  if (score < 100)
    return "First-trigger territory — a common point for a return-to-work conversation and a closer look at the pattern.";
  if (score < 200)
    return "Second-trigger territory — many policies move to a formal absence review around here.";
  if (score < 400)
    return "High — repeated short spells are driving the score. Check for an underlying health issue before treating it as a conduct matter.";
  return "Very high — most policies treat 400+ as a serious absence case needing occupational-health input and a formal process.";
}

export function BradfordFactorCalculator() {
  const [spells, setSpells] = useState("4");
  const [days, setDays] = useState("8");

  const s = Math.max(0, Math.floor(parseAmount(spells)));
  const d = Math.max(0, Math.floor(parseAmount(days)));
  const score = s * s * d;

  return (
    <div className={cardClass}>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="bradford-spells" className={labelClass}>
            Separate sickness spells in 52 weeks (S)
          </label>
          <input
            id="bradford-spells"
            type="number"
            inputMode="numeric"
            min="0"
            step="1"
            value={spells}
            onChange={(e) => setSpells(e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="bradford-days" className={labelClass}>
            Total days absent in those spells (D)
          </label>
          <input
            id="bradford-days"
            type="number"
            inputMode="numeric"
            min="0"
            step="1"
            value={days}
            onChange={(e) => setDays(e.target.value)}
            className={inputClass}
          />
        </div>
      </div>
      <div className="mt-4 rounded-xl bg-slate-50 dark:bg-slate-800 p-4">
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Bradford Factor = S² × D = {s}² × {d}
        </p>
        <p className="mt-1 text-3xl font-bold text-slate-900 dark:text-slate-50">
          {score.toLocaleString("en-GB")} points
        </p>
        <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          {bradfordBand(score)}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          Compare like with like: one spell of {Math.max(d, 1)} days scores{" "}
          {(1 * 1 * Math.max(d, 1)).toLocaleString("en-GB")} points, while
          the same days split into short spells score far more — that is the
          whole point of the formula. Trigger points are set by each
          employer&apos;s own policy; there is no legal Bradford threshold.
        </p>
        <SaveResultButtons
          title="Bradford Factor Result"
          filename="bradford-factor-result"
          lines={[
            `Bradford Factor score: ${score.toLocaleString("en-GB")} points`,
            `${s} separate sickness spells, ${d} total days absent in 52 weeks (S squared x D).`,
            bradfordBand(score),
            "Trigger points are set by each employer policy; there is no legal Bradford threshold.",
          ]}
        />
      </div>
    </div>
  );
}

export function SspCostCalculator() {
  const [awe, setAwe] = useState("500");
  const [qualifyingDays, setQualifyingDays] = useState(5);
  const [daysAbsent, setDaysAbsent] = useState("10");

  const aweNumber = parseAmount(awe);
  const absentNumber = Math.max(0, Math.floor(parseAmount(daysAbsent)));

  const result = useMemo(
    () =>
      calculateSsp({
        averageWeeklyEarnings: aweNumber,
        qualifyingDaysPerWeek: qualifyingDays,
        daysAbsent: absentNumber,
      }),
    [aweNumber, qualifyingDays, absentNumber],
  );

  return (
    <div className={cardClass}>
      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="ssp-awe" className={labelClass}>
            Average weekly earnings (£)
          </label>
          <input
            id="ssp-awe"
            type="number"
            inputMode="decimal"
            min="0"
            step="0.01"
            value={awe}
            onChange={(e) => setAwe(e.target.value)}
            className={inputClass}
          />
        </div>
        <div>
          <label htmlFor="ssp-qualifying" className={labelClass}>
            Qualifying days per week
          </label>
          <select
            id="ssp-qualifying"
            value={qualifyingDays}
            onChange={(e) => setQualifyingDays(Number(e.target.value))}
            className={inputClass}
          >
            {[1, 2, 3, 4, 5, 6, 7].map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? "day" : "days"}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="ssp-days" className={labelClass}>
            Qualifying days absent
          </label>
          <input
            id="ssp-days"
            type="number"
            inputMode="numeric"
            min="0"
            step="1"
            value={daysAbsent}
            onChange={(e) => setDaysAbsent(e.target.value)}
            className={inputClass}
          />
        </div>
      </div>
      <div className="mt-4 rounded-xl bg-slate-50 dark:bg-slate-800 p-4">
        <p className="text-sm text-slate-600 dark:text-slate-300">
          SSP under the April 2026 rules — the lower of £123.25 a week or
          80% of average weekly earnings, paid from day one, for up to 28
          weeks.
        </p>
        <p className="mt-1 text-3xl font-bold text-slate-900 dark:text-slate-50">
          {gbp.format(result.totalPayable)}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Weekly rate {gbp.format(result.weeklyRate)} (
          {result.rateBasis === "statutory-cap"
            ? "the £123.25 statutory cap applies"
            : "80% of earnings is lower than the cap"}
          ), daily rate {gbp.format(result.dailyRate)} over{" "}
          {qualifyingDays} qualifying {qualifyingDays === 1 ? "day" : "days"}{" "}
          a week, {result.daysPayable} of {absentNumber} absent days
          payable.
          {result.daysNotPayable > 0
            ? ` ${result.daysNotPayable} days fall beyond the 28-week entitlement and are not covered by SSP.`
            : ""}
        </p>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          This is the statutory floor your absence software should calculate
          automatically. Contractual sick pay on top of SSP is a separate
          cost — check the employee&apos;s contract.
        </p>
        <SaveResultButtons
          title="SSP Cost Result"
          filename="ssp-cost-result"
          lines={[
            `SSP payable: ${gbp.format(result.totalPayable)}`,
            `Weekly rate ${gbp.format(result.weeklyRate)}, daily rate ${gbp.format(result.dailyRate)} over ${qualifyingDays} qualifying days a week.`,
            `${result.daysPayable} of ${absentNumber} absent days payable under the April 2026 rules.`,
            "SSP is the lower of 123.25 pounds a week or 80% of average weekly earnings, from day one, up to 28 weeks.",
          ]}
        />
      </div>
    </div>
  );
}
