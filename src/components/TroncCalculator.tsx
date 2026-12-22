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

type Method = "pointsHours" | "points" | "hours";
type Row = { name: string; role: string; points: string; hours: string; paid: string };

const DEFAULT_ROWS: Row[] = [
  { name: "Aisha", role: "Server", points: "10", hours: "38", paid: "" },
  { name: "Ben", role: "Bartender", points: "8", hours: "32", paid: "" },
  { name: "Carla", role: "Kitchen porter", points: "5", hours: "40", paid: "" },
  { name: "Dev", role: "Runner (part-time)", points: "6", hours: "16", paid: "" },
];

export function TroncCalculator() {
  const [pot, setPot] = useState("4200");
  const [method, setMethod] = useState<Method>("pointsHours");
  const [rows, setRows] = useState<Row[]>(DEFAULT_ROWS);
  const [taxRate, setTaxRate] = useState("20");
  const [independent, setIndependent] = useState("yes");

  const potValue = num(pot);
  const weight = (r: Row) =>
    method === "points"
      ? num(r.points)
      : method === "hours"
        ? num(r.hours)
        : num(r.points) * num(r.hours);
  const totalWeight = rows.reduce((s, r) => s + weight(r), 0);
  const unitValue = totalWeight > 0 ? potValue / totalWeight : 0;
  const unitLabel =
    method === "points"
      ? "per point"
      : method === "hours"
        ? "per hour worked"
        : "per point-hour";
  const tax = num(taxRate) / 100;
  // Employee Class 1 main rate 8% only bites where the employer allocates;
  // a genuinely independent tronc carries no NIC either side.
  const niRate = independent === "yes" ? 0 : 0.08;

  const results = rows.map((r) => {
    const share = weight(r) * unitValue;
    const keeps = share * (1 - tax - niRate);
    const paid = r.paid.trim() === "" ? null : num(r.paid);
    const diff = paid === null ? null : paid - share;
    return { ...r, share, keeps, paid, diff };
  });
  const totalShare = results.reduce((s, r) => s + r.share, 0);

  function update(i: number, field: keyof Row, value: string) {
    setRows((prev) => prev.map((r, j) => (j === i ? { ...r, [field]: value } : r)));
  }

  const lines = [
    `Tips pot entered: ${gbp.format(potValue)}. Split method: ${
      method === "pointsHours"
        ? "points × hours worked"
        : method === "points"
          ? "points only"
          : "hours only"
    }. Value ${unitLabel}: ${gbp.format(unitValue)}.`,
    ...results.map(
      (r) =>
        `${r.name || "Worker"} (${r.role || "role not entered"}, ${r.points} points, ${r.hours} hours): fair share ${gbp.format(r.share)}; after ${taxRate}% income tax${niRate ? " and 8% employee National Insurance" : " and no National Insurance (independent tronc)"} keeps about ${gbp.format(r.keeps)}.${
          r.diff === null
            ? ""
            : r.diff < -0.005
              ? ` Actually paid ${gbp.format(r.paid ?? 0)} — that is ${gbp.format(Math.abs(r.diff))} less than the fair share above.`
              : r.diff > 0.005
                ? ` Actually paid ${gbp.format(r.paid ?? 0)} — ${gbp.format(r.diff)} more than the share above.`
                : ` Actually paid ${gbp.format(r.paid ?? 0)} — matches the fair share.`
        }`,
    ),
    `Total allocated: ${gbp.format(totalShare)} of the ${gbp.format(potValue)} pot. Under the Employment (Allocation of Tips) Act 2023 the whole pot must reach workers, fairly, by the end of the month after the customer paid.`,
    independent === "yes"
      ? "Independent troncmaster: income tax is deducted through PAYE, but no National Insurance is due from worker or employer, because the employer does not decide the shares."
      : "Employer decides the shares: income tax and Class 1 National Insurance both apply, so each worker keeps less of the same pot.",
  ];

  return (
    <div className={cardClass}>
      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="tr-pot" className={labelClass}>
            Total tips pot for the period (£)
          </label>
          <input id="tr-pot" type="number" inputMode="decimal" min="0" step="50"
            value={pot} onChange={(e) => setPot(e.target.value)} className={inputClass} />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            All card tips, service charge and pooled cash the employer received
            in the period — the full amount, before any split.
          </p>
        </div>
        <div>
          <label htmlFor="tr-method" className={labelClass}>
            How your workplace splits it
          </label>
          <select id="tr-method" value={method}
            onChange={(e) => setMethod(e.target.value as Method)} className={inputClass}>
            <option value="pointsHours">Points × hours worked</option>
            <option value="points">Points only</option>
            <option value="hours">Hours only</option>
          </select>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Points usually follow role and seniority; hours stop a part-timer
            taking a full-timer&apos;s share.
          </p>
        </div>
        <div>
          <label htmlFor="tr-independent" className={labelClass}>
            Who decides the shares?
          </label>
          <select id="tr-independent" value={independent}
            onChange={(e) => setIndependent(e.target.value)} className={inputClass}>
            <option value="yes">Independent troncmaster</option>
            <option value="no">The employer / manager</option>
          </select>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            This decides National Insurance: independent tronc, none; employer
            allocates, Class 1 NIC applies.
          </p>
        </div>
        <div>
          <label htmlFor="tr-tax" className={labelClass}>
            Your income tax rate on tips
          </label>
          <select id="tr-tax" value={taxRate}
            onChange={(e) => setTaxRate(e.target.value)} className={inputClass}>
            <option value="0">0% (within personal allowance)</option>
            <option value="20">20% basic rate</option>
            <option value="40">40% higher rate</option>
            <option value="45">45% additional rate</option>
          </select>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Tips are taxable whoever hands them over. Scotland has its own
            bands — pick the rate your payslip actually uses.
          </p>
        </div>
      </div>

      <div className="mt-5 overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300">
              <th className="px-2 py-2 font-semibold">Name</th>
              <th className="px-2 py-2 font-semibold">Role</th>
              <th className="px-2 py-2 font-semibold">Points</th>
              <th className="px-2 py-2 font-semibold">Hours</th>
              <th className="px-2 py-2 font-semibold">Actually paid (£, optional)</th>
              <th className="px-2 py-2 font-semibold">Fair share</th>
              <th className="px-2 py-2 font-semibold">Keeps after tax{niRate ? " + NI" : ""}</th>
              <th className="px-2 py-2" />
            </tr>
          </thead>
          <tbody className="text-slate-800 dark:text-slate-200">
            {results.map((r, i) => (
              <tr key={i} className="border-b border-slate-100 dark:border-slate-800 align-top">
                <td className="px-2 py-2"><input aria-label={`Name ${i + 1}`} value={r.name}
                  onChange={(e) => update(i, "name", e.target.value)} className={inputClass} /></td>
                <td className="px-2 py-2"><input aria-label={`Role ${i + 1}`} value={r.role}
                  onChange={(e) => update(i, "role", e.target.value)} className={inputClass} /></td>
                <td className="px-2 py-2"><input aria-label={`Points ${i + 1}`} type="number" inputMode="decimal" min="0"
                  value={r.points} onChange={(e) => update(i, "points", e.target.value)} className={inputClass} /></td>
                <td className="px-2 py-2"><input aria-label={`Hours ${i + 1}`} type="number" inputMode="decimal" min="0"
                  value={r.hours} onChange={(e) => update(i, "hours", e.target.value)} className={inputClass} /></td>
                <td className="px-2 py-2"><input aria-label={`Actually paid ${i + 1}`} type="number" inputMode="decimal" min="0"
                  value={rows[i].paid} onChange={(e) => update(i, "paid", e.target.value)} className={inputClass} />
                  {r.diff !== null && r.diff < -0.005 && (
                    <p className="mt-1 text-xs font-semibold text-red-600 dark:text-red-400">
                      {gbp.format(Math.abs(r.diff))} short of the fair share
                    </p>
                  )}
                </td>
                <td className="px-2 py-2 font-semibold">{gbp.format(r.share)}</td>
                <td className="px-2 py-2">{gbp.format(r.keeps)}</td>
                <td className="px-2 py-2">
                  {rows.length > 1 && (
                    <button type="button" aria-label={`Remove worker ${i + 1}`}
                      onClick={() => setRows((prev) => prev.filter((_, j) => j !== i))}
                      className="rounded-lg border border-slate-300 dark:border-slate-700 px-2 py-1 text-xs">
                      Remove
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <button type="button"
        onClick={() => setRows((prev) => [...prev, { name: "", role: "", points: "5", hours: "20", paid: "" }])}
        className="mt-3 rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 text-sm font-medium">
        Add a worker
      </button>

      <div className="mt-5 rounded-xl bg-slate-50 dark:bg-slate-800/60 p-4">
        <ul className="space-y-2 text-base leading-relaxed text-slate-800 dark:text-slate-200">
          {lines.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        <SaveResultButtons
          title="Tronc Calculator UK — tips points and hours split"
          filename="tronc-calculator-uk"
          lines={[
            ...lines,
            "",
            "General information only, not tax or legal advice. Fair allocation is judged on your workplace policy and the statutory Code of Practice; keep your payslips and ask for the tipping records you are entitled to see.",
          ]}
        />
      </div>
    </div>
  );
}
