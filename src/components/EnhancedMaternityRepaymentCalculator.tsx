"use client";

import { useState } from "react";
import { SaveResultButtons } from "@/components/SaveResultButtons";

const gbp = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" });
const SMP_FLAT_2026 = 194.32;

function parseAmount(value: string): number {
  const n = Number(value.replace(/[^0-9.]/g, ""));
  return Number.isFinite(n) ? n : 0;
}

const inputClass =
  "w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2.5 text-base text-slate-900 dark:text-slate-50 shadow-sm transition focus:border-brand-700 focus:outline-none focus:ring-1 focus:ring-brand-700";
const labelClass = "block text-sm font-medium text-slate-700 dark:text-slate-300";
const cardClass =
  "rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm sm:p-6";

type Clause = "sliding" | "all-or-nothing" | "short-window";

export function EnhancedMaternityRepaymentCalculator() {
  const [salary, setSalary] = useState("36000");
  const [fullWeeks, setFullWeeks] = useState("18");
  const [halfWeeks, setHalfWeeks] = useState("8");
  const [returnMonths, setReturnMonths] = useState("6");
  const [clause, setClause] = useState<Clause>("sliding");
  const [monthsBack, setMonthsBack] = useState("3");
  const [leaveWeeks, setLeaveWeeks] = useState("5");

  const weekly = parseAmount(salary) / 52;
  const full = Math.min(39, parseAmount(fullWeeks));
  const half = Math.min(39 - full, parseAmount(halfWeeks));
  const reqMonths = Math.max(1, parseAmount(returnMonths));
  const back = parseAmount(monthsBack);
  const leave = parseAmount(leaveWeeks);

  let enhancement = 0;
  let smpTotal = 0;
  let paidTotal = 0;
  for (let week = 1; week <= 39; week++) {
    const smp = week <= 6 ? weekly * 0.9 : Math.min(SMP_FLAT_2026, weekly * 0.9);
    const paid = week <= full ? weekly : week <= full + half ? weekly / 2 : smp;
    smpTotal += smp;
    paidTotal += Math.max(paid, smp);
    enhancement += Math.max(0, paid - smp);
  }

  const repayFor = (effectiveMonths: number) => {
    if (clause === "all-or-nothing") return effectiveMonths >= reqMonths ? 0 : enhancement;
    if (clause === "short-window") return effectiveMonths > 0 ? 0 : enhancement;
    return enhancement * Math.max(0, 1 - effectiveMonths / reqMonths);
  };

  const leaveMonths = leave / 4.345;
  const repayLeaveCounts = repayFor(back + leaveMonths);
  const repayLeaveExcluded = repayFor(back);
  const perMonth = clause === "sliding" ? enhancement / reqMonths : 0;

  const lines = [
    `Total paid under your scheme (39 weeks): ${gbp.format(paidTotal)}`,
    `Statutory Maternity Pay alone would pay: ${gbp.format(smpTotal)} — SMP is never repayable.`,
    `Enhanced element at risk (maximum repayable): ${gbp.format(enhancement)}`,
    `If your annual leave counts towards the return period: repayable ${gbp.format(repayLeaveCounts)}`,
    `If your annual leave does not count: repayable ${gbp.format(repayLeaveExcluded)}`,
    clause === "sliding"
      ? `Sliding clause: each month back reduces the amount by about ${gbp.format(perMonth)}.`
      : clause === "all-or-nothing"
        ? `All-or-nothing clause: complete ${reqMonths} months back or the full enhancement is repayable.`
        : `Short-window clause: returning at all normally removes the repayment; not returning means the full enhancement.`,
  ];

  return (
    <div className={cardClass}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <label htmlFor="emr-salary" className={labelClass}>Annual salary before leave (£)</label>
          <input id="emr-salary" type="number" inputMode="decimal" min="0" step="100" value={salary} onChange={(e) => setSalary(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label htmlFor="emr-full" className={labelClass}>Weeks on full pay</label>
          <input id="emr-full" type="number" inputMode="decimal" min="0" max="39" step="1" value={fullWeeks} onChange={(e) => setFullWeeks(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label htmlFor="emr-half" className={labelClass}>Then weeks on half pay</label>
          <input id="emr-half" type="number" inputMode="decimal" min="0" max="39" step="1" value={halfWeeks} onChange={(e) => setHalfWeeks(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label htmlFor="emr-return" className={labelClass}>Return period in your policy (months)</label>
          <input id="emr-return" type="number" inputMode="decimal" min="1" step="1" value={returnMonths} onChange={(e) => setReturnMonths(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label htmlFor="emr-clause" className={labelClass}>Repayment clause type</label>
          <select id="emr-clause" value={clause} onChange={(e) => setClause(e.target.value as Clause)} className={inputClass}>
            <option value="sliding">Sliding — reduces month by month</option>
            <option value="all-or-nothing">All-or-nothing — full period or repay all</option>
            <option value="short-window">Short window — repay only if you do not return</option>
          </select>
        </div>
        <div>
          <label htmlFor="emr-back" className={labelClass}>Months back at work (excluding annual leave)</label>
          <input id="emr-back" type="number" inputMode="decimal" min="0" step="0.5" value={monthsBack} onChange={(e) => setMonthsBack(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label htmlFor="emr-leave" className={labelClass}>Annual leave weeks taken on return</label>
          <input id="emr-leave" type="number" inputMode="decimal" min="0" step="0.5" value={leaveWeeks} onChange={(e) => setLeaveWeeks(e.target.value)} className={inputClass} />
        </div>
      </div>
      <div className="mt-4 rounded-xl bg-slate-50 dark:bg-slate-800 p-4">
        <p className="text-2xl font-bold text-slate-900 dark:text-slate-50">
          Maximum repayable: {gbp.format(enhancement)}
        </p>
        {lines.map((line) => (
          <p key={line} className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">{line}</p>
        ))}
        <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Whether annual leave counts depends on your contract wording — Citizens Advice says holiday straight after maternity leave is classed as being back at work, but your policy decides. Ask HR in writing before you resign, and check whether any figure quoted is gross or net of tax already deducted.
        </p>
        <SaveResultButtons
          title="Enhanced Maternity Pay Repayment"
          filename="enhanced-maternity-pay-repayment"
          lines={[...lines, "General guidance only, SMP rates 2026/27 checked December 2026 — your contract decides. Acas and Citizens Advice offer free advice."]}
        />
      </div>
    </div>
  );
}
