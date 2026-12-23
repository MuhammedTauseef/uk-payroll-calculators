"use client";

import { useState } from "react";
import { SaveResultButtons } from "@/components/SaveResultButtons";

const gbp = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
  maximumFractionDigits: 2,
});

function num(value: string): number {
  const n = Number(value.replace(/[^0-9.]/g, ""));
  return Number.isFinite(n) ? n : 0;
}

const inputClass =
  "w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2.5 text-base text-slate-900 dark:text-slate-50 shadow-sm transition focus:border-brand-700 focus:outline-none focus:ring-1 focus:ring-brand-700";
const labelClass =
  "block text-sm font-medium text-slate-700 dark:text-slate-300";
const cardClass =
  "rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm sm:p-6";

// National Minimum Wage rates from 1 April 2026 (GOV.UK / Acas, checked
// 23 December 2026). April 2027: 21+ £13.21, 18-20 £11.27, under-18 and
// apprentice £8.31.
const RATES: { value: string; label: string; rate: number }[] = [
  { value: "21", label: "Age 21 or over — £12.71 an hour", rate: 12.71 },
  { value: "18", label: "Age 18 to 20 — £10.85 an hour", rate: 10.85 },
  { value: "16", label: "Under 18 — £8.00 an hour", rate: 8.0 },
  { value: "apprentice", label: "Apprentice rate — £8.00 an hour", rate: 8.0 },
];

export function CommissionClawbackCalculator() {
  const [pay, setPay] = useState("2200");
  const [hours, setHours] = useState("160");
  const [clawback, setClawback] = useState("400");
  const [band, setBand] = useState("21");
  const [clause, setClause] = useState("unsure");

  const grossPay = num(pay);
  const workedHours = num(hours);
  const clawbackAmount = num(clawback);
  const rate = RATES.find((r) => r.value === band)?.rate ?? 12.71;

  const payAfter = grossPay - clawbackAmount;
  const floor = rate * workedHours;
  const effectiveRate = workedHours > 0 ? payAfter / workedHours : 0;
  const rateBefore = workedHours > 0 ? grossPay / workedHours : 0;
  const shortfall = Math.max(0, floor - payAfter);
  const headroom = Math.max(0, grossPay - floor);
  const below = workedHours > 0 && payAfter < floor;

  const clauseLine =
    clause === "yes"
      ? "Your contract has a clawback clause, so the deduction may be authorised in contract terms — but a clause does not switch off the minimum wage floor for the pay period, and the clause still has to cover this exact situation."
      : clause === "no"
        ? "Your contract has no clawback clause. A deduction from wages normally needs your written agreement, a contract term, or a legal duty behind it; without one, this looks like an unlawful deduction as well as a minimum wage problem."
        : "You are not sure whether your contract has a clawback clause. Ask payroll for the exact clause wording in writing before you agree to anything — the clause, or its absence, decides the unlawful deduction side of the claim.";

  const lines = [
    `Pay for the period before clawback: ${gbp.format(grossPay)} for ${workedHours} hours = ${gbp.format(rateBefore)} an hour.`,
    `Commission clawback taken: ${gbp.format(clawbackAmount)}. Pay left: ${gbp.format(payAfter)}, which is ${gbp.format(effectiveRate)} an hour.`,
    `Your minimum wage floor for ${workedHours} hours at ${gbp.format(rate)} an hour is ${gbp.format(floor)}.`,
    below
      ? `Result: below minimum wage. The clawback takes you ${gbp.format(shortfall)} under the floor for this pay period. The most that could be taken in this period without crossing the floor was ${gbp.format(headroom)}.`
      : `Result: still at or above minimum wage. You had ${gbp.format(headroom)} of headroom above the floor, and the clawback fits inside it on these figures.`,
    clauseLine,
    "Next step: ask payroll in writing for the clawback calculation, the contract clause relied on, and which pay period the commission was earned and paid in. Keep payslips, the commission scheme rules and your hours record. If it is not put right, Acas early conciliation is the first step before an employment tribunal claim, and time limits are short, so do not sit on it.",
  ];

  const rows: [string, string][] = [
    ["Pay before clawback", gbp.format(grossPay)],
    ["Hours in the pay period", `${workedHours}`],
    ["Hourly rate before clawback", gbp.format(rateBefore)],
    ["Commission clawback", `− ${gbp.format(clawbackAmount)}`],
    ["Pay after clawback", gbp.format(payAfter)],
    ["Effective hourly rate after clawback", gbp.format(effectiveRate)],
    [`Minimum wage floor (${workedHours} × ${gbp.format(rate)})`, gbp.format(floor)],
    [
      below ? "Shortfall below the floor" : "Headroom above the floor",
      gbp.format(below ? shortfall : headroom),
    ],
  ];

  return (
    <div className={cardClass}>
      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="cc-pay" className={labelClass}>
            Total pay for the period before clawback (£)
          </label>
          <input id="cc-pay" type="number" inputMode="decimal" min="0" step="10"
            value={pay} onChange={(e) => setPay(e.target.value)} className={inputClass} />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Gross pay for the pay period the clawback lands in, before the
            clawback is taken off.
          </p>
        </div>
        <div>
          <label htmlFor="cc-hours" className={labelClass}>
            Hours worked in that pay period
          </label>
          <input id="cc-hours" type="number" inputMode="decimal" min="0" step="1"
            value={hours} onChange={(e) => setHours(e.target.value)} className={inputClass} />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            The minimum wage test runs per pay reference period — a week or a
            month, never longer than a calendar month.
          </p>
        </div>
        <div>
          <label htmlFor="cc-clawback" className={labelClass}>
            Commission clawback taken (£)
          </label>
          <input id="cc-clawback" type="number" inputMode="decimal" min="0" step="10"
            value={clawback} onChange={(e) => setClawback(e.target.value)} className={inputClass} />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            The amount payroll is taking back in this period, not the whole
            commission originally paid.
          </p>
        </div>
        <div>
          <label htmlFor="cc-band" className={labelClass}>
            Your minimum wage band
          </label>
          <select id="cc-band" value={band}
            onChange={(e) => setBand(e.target.value)} className={inputClass}>
            {RATES.map((r) => (
              <option key={r.value} value={r.value}>{r.label}</option>
            ))}
          </select>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Rates from 1 April 2026. From 1 April 2027 the 21-and-over rate
            rises to £13.21.
          </p>
        </div>
        <div>
          <label htmlFor="cc-clause" className={labelClass}>
            Does your contract allow commission clawback?
          </label>
          <select id="cc-clause" value={clause}
            onChange={(e) => setClause(e.target.value)} className={inputClass}>
            <option value="yes">Yes, there is a clawback clause</option>
            <option value="no">No clause that I can find</option>
            <option value="unsure">Not sure</option>
          </select>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            The clause decides the unlawful deduction side. It does not remove
            the minimum wage floor.
          </p>
        </div>
      </div>

      <div className="mt-5 overflow-x-auto">
        <table className="w-full min-w-[520px] text-left text-sm">
          <tbody className="text-slate-800 dark:text-slate-200">
            {rows.map(([label, value]) => (
              <tr key={label} className="border-b border-slate-100 dark:border-slate-800">
                <td className="px-2 py-2">{label}</td>
                <td className="px-2 py-2 text-right font-semibold">{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-5 rounded-xl bg-slate-50 dark:bg-slate-800/60 p-4">
        <ul className="space-y-2 text-base leading-relaxed text-slate-800 dark:text-slate-200">
          {lines.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        <SaveResultButtons
          title="Commission Clawback Calculator UK — below minimum wage check"
          filename="commission-clawback-calculator-uk"
          lines={[
            ...lines,
            "",
            "General information only, not legal advice. The minimum wage test has detailed rules on what pay counts, when commission counts, and which deductions reduce pay for the test; the timing of when commission was earned and paid can change the answer. Keep payslips, scheme rules and hours records, and take free advice from Acas or Citizens Advice on your own facts.",
          ]}
        />
      </div>
    </div>
  );
}
