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

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

export function PensionArrearsCalculator() {
  const [employee, setEmployee] = useState("125");
  const [employer, setEmployer] = useState("75");
  const [months, setMonths] = useState("6");
  const [start, setStart] = useState("2026-06");
  const [growth, setGrowth] = useState("5");

  const empMonthly = num(employee);
  const erMonthly = num(employer);
  const monthCount = Math.min(120, Math.max(0, Math.floor(num(months))));
  const growthRate = num(growth) / 100;

  const [startYear, startMonth] = start.split("-").map(Number);
  const validStart =
    Number.isFinite(startYear) && startMonth >= 1 && startMonth <= 12;

  const rows = Array.from({ length: monthCount }, (_, i) => {
    const total = empMonthly + erMonthly;
    // Growth loss estimate: each month's money should have been invested
    // from its due date; age it to the end of the missing period.
    const ageMonths = monthCount - 1 - i;
    const loss = total * (Math.pow(1 + growthRate, ageMonths / 12) - 1);
    let label = `Month ${i + 1}`;
    let due = "22nd of the following month";
    if (validStart) {
      const d = new Date(startYear, startMonth - 1 + i, 1);
      label = `${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
      const dueDate = new Date(d.getFullYear(), d.getMonth() + 1, 22);
      due = `22 ${MONTHS[dueDate.getMonth()]} ${dueDate.getFullYear()}`;
    }
    return { label, due, total, loss, cumulative: total * (i + 1) };
  });

  const totalEmployee = empMonthly * monthCount;
  const totalEmployer = erMonthly * monthCount;
  const totalArrears = totalEmployee + totalEmployer;
  const totalLoss = rows.reduce((s, r) => s + r.loss, 0);

  const lines = [
    `Pension deducted from your pay but not paid in: ${gbp.format(empMonthly)} a month for ${monthCount} month${monthCount === 1 ? "" : "s"} = ${gbp.format(totalEmployee)} taken from your wages.`,
    `Employer share also missing: ${gbp.format(erMonthly)} a month = ${gbp.format(totalEmployer)}.`,
    `Total pension arrears: ${gbp.format(totalArrears)}.`,
    `Estimated lost investment growth at ${growth}% a year, aged to the end of the missing period: about ${gbp.format(totalLoss)}. Arrears plus estimated growth loss: about ${gbp.format(totalArrears + totalLoss)}.`,
    "Money taken from your pay must reach the pension scheme by the 22nd of the following month (19th if paid by cheque), according to The Pensions Regulator. If payments are 90 days late or more, they must be reported to the Regulator, and you can report them yourself.",
    "Next step: put the figures above to your employer in writing, keep payslips and pension statements, then report to The Pensions Regulator and, after a formal complaint, The Pensions Ombudsman, which can direct payment of missing contributions plus compensation for lost growth and distress.",
  ];

  return (
    <div className={cardClass}>
      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="pa-employee" className={labelClass}>
            Pension deducted from your pay each month (£)
          </label>
          <input id="pa-employee" type="number" inputMode="decimal" min="0" step="5"
            value={employee} onChange={(e) => setEmployee(e.target.value)} className={inputClass} />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            The pension line on your payslip — the amount that left your wages.
          </p>
        </div>
        <div>
          <label htmlFor="pa-employer" className={labelClass}>
            Employer contribution each month (£)
          </label>
          <input id="pa-employer" type="number" inputMode="decimal" min="0" step="5"
            value={employer} onChange={(e) => setEmployer(e.target.value)} className={inputClass} />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Usually at least 3% of qualifying earnings under auto-enrolment.
            Leave at 0 if you do not know it yet.
          </p>
        </div>
        <div>
          <label htmlFor="pa-months" className={labelClass}>
            Months deducted but not paid in
          </label>
          <input id="pa-months" type="number" inputMode="numeric" min="0" max="120" step="1"
            value={months} onChange={(e) => setMonths(e.target.value)} className={inputClass} />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Count the payslips with a pension deduction that never reached
            your pension statement.
          </p>
        </div>
        <div>
          <label htmlFor="pa-start" className={labelClass}>
            First missing month
          </label>
          <input id="pa-start" type="month"
            value={start} onChange={(e) => setStart(e.target.value)} className={inputClass} />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            The first month the deduction was taken but not paid over. Each
            month was due by the 22nd of the next month.
          </p>
        </div>
        <div>
          <label htmlFor="pa-growth" className={labelClass}>
            Assumed yearly investment growth (%)
          </label>
          <input id="pa-growth" type="number" inputMode="decimal" min="0" step="0.5"
            value={growth} onChange={(e) => setGrowth(e.target.value)} className={inputClass} />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Only for estimating lost growth. 5% is an illustration, not a
            promise — your fund may have grown more or less.
          </p>
        </div>
      </div>

      <div className="mt-5 overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300">
              <th className="px-2 py-2 font-semibold">Deduction month</th>
              <th className="px-2 py-2 font-semibold">Should have reached scheme by</th>
              <th className="px-2 py-2 font-semibold">Taken from your pay</th>
              <th className="px-2 py-2 font-semibold">Employer share</th>
              <th className="px-2 py-2 font-semibold">Missing that month</th>
              <th className="px-2 py-2 font-semibold">Running arrears</th>
            </tr>
          </thead>
          <tbody className="text-slate-800 dark:text-slate-200">
            {rows.map((r) => (
              <tr key={r.label} className="border-b border-slate-100 dark:border-slate-800">
                <td className="px-2 py-2">{r.label}</td>
                <td className="px-2 py-2">{r.due}</td>
                <td className="px-2 py-2">{gbp.format(empMonthly)}</td>
                <td className="px-2 py-2">{gbp.format(erMonthly)}</td>
                <td className="px-2 py-2 font-semibold">{gbp.format(r.total)}</td>
                <td className="px-2 py-2">{gbp.format(r.cumulative)}</td>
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
          title="Pension Deducted Not Paid Calculator UK — arrears"
          filename="pension-deducted-not-paid-calculator-uk"
          lines={[
            ...lines,
            "",
            "General information only, not legal or financial advice. Growth loss is an estimate at the rate you entered; the scheme or The Pensions Ombudsman works out actual loss from fund performance. Keep payslips and statements as evidence.",
          ]}
        />
      </div>
    </div>
  );
}
