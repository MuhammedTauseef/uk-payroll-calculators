"use client";

import { useState } from "react";
import { SaveResultButtons } from "@/components/SaveResultButtons";
import { calculateSsp } from "@/lib/ssp";

const gbp = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" });

function parseAmount(value: string): number {
  const n = Number(value.replace(/[^0-9.]/g, ""));
  return Number.isFinite(n) ? n : 0;
}

const inputClass =
  "w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2.5 text-base text-slate-900 dark:text-slate-50 shadow-sm transition focus:border-brand-700 focus:outline-none focus:ring-1 focus:ring-brand-700";
const labelClass = "block text-sm font-medium text-slate-700 dark:text-slate-300";
const cardClass =
  "rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm sm:p-6";

type Contract = "salaried" | "hourly" | "zero-hours";
type Reason = "sick" | "no-work" | "sent-home-early" | "suspended";

export function SentHomePayChecker() {
  const [contract, setContract] = useState<Contract>("hourly");
  const [reason, setReason] = useState<Reason>("no-work");
  const [rostered, setRostered] = useState("8");
  const [worked, setWorked] = useState("3");
  const [hourlyRate, setHourlyRate] = useState("12.71");
  const [weeklyPay, setWeeklyPay] = useState("450");

  const rosteredH = parseAmount(rostered);
  const workedH = Math.min(parseAmount(worked), rosteredH);
  const rate = parseAmount(hourlyRate);
  const lostH = Math.max(0, rosteredH - workedH);
  const workedPay = workedH * rate;
  const fullShiftPay = rosteredH * rate;

  const ssp = calculateSsp({
    averageWeeklyEarnings: parseAmount(weeklyPay),
    qualifyingDaysPerWeek: 5,
    daysAbsent: 1,
  });

  let verdict = "";
  let detail = "";
  let payLine = "";

  if (reason === "suspended") {
    verdict = "Usually paid in full";
    detail =
      "Suspension during an investigation is normally on full pay unless your contract clearly allows unpaid suspension — Acas guidance is that suspension should be brief, on full pay, and not a punishment. Check your contract and staff handbook for a suspension clause.";
    payLine = `Full shift pay at your rate: ${gbp.format(fullShiftPay)} for ${rosteredH} hours.`;
  } else if (reason === "sick") {
    verdict = "Sick pay rules apply — SSP or contractual sick pay";
    detail =
      "If you are sent home because you are unwell, the day counts under sick pay, not normal pay. Under the April 2026 rules SSP is the lower of £123.25 a week or 80% of average weekly earnings, from day one. Many employers pay contractual sick pay on top — your contract decides. You can self-certify for seven calendar days; after that you need a fit note.";
    payLine = `One day of SSP at your weekly pay: about ${gbp.format(ssp.dailyRate)} (weekly rate ${gbp.format(ssp.weeklyRate)} over 5 qualifying days), plus any contractual sick pay. Hours already worked today (${workedH}) should still be paid at your normal rate: ${gbp.format(workedPay)}.`;
  } else if (contract === "salaried") {
    verdict = "Usually paid in full";
    detail =
      "Salaried staff are paid for the day, not the hours, so being sent home early because work ran out does not normally reduce that day's pay. Your employer can ask you to make time up only if your contract allows it, and deducting salary for hours not worked needs a clear contractual right or your written agreement.";
    payLine = `Full day at your rate: ${gbp.format(fullShiftPay)} — the ${lostH} unworked hours should not normally be deducted.`;
  } else if (contract === "zero-hours") {
    verdict = "Paid for hours worked — check for a shift-cancellation clause";
    detail =
      "On a zero-hours contract you are usually paid only for hours actually worked, so hours cut after you arrive may not be paid unless your contract promises a minimum shift length or cancellation pay. Some employers pay a minimum (often 2–4 hours) when a shift is cut short — it is in the contract or handbook if it exists. You also cannot be penalised for working elsewhere.";
    payLine = `Hours worked: ${workedH} × ${gbp.format(rate)} = ${gbp.format(workedPay)}. Unworked rostered hours: ${lostH} (${gbp.format(lostH * rate)} at your rate) — payable only if your contract says so.`;
  } else {
    verdict = "Depends on your contract — lay-off and guarantee pay may apply";
    detail =
      "Hourly-paid staff with guaranteed hours are in a stronger position: if your contract guarantees the shift, sending you home without pay can be an unlawful deduction unless a lay-off or short-time clause allows it. Where a lay-off clause is used, statutory guarantee pay may apply for workless days — a capped daily amount for up to five days in any three months (check the current rate on GOV.UK). Read the lay-off, short-time and deductions clauses before accepting unpaid hours.";
    payLine = `Hours worked: ${workedH} × ${gbp.format(rate)} = ${gbp.format(workedPay)}. Hours cut: ${lostH} (${gbp.format(lostH * rate)} at your rate) — owed in full if your hours are guaranteed and no lay-off clause applies.`;
  }

  return (
    <div className={cardClass}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <label htmlFor="sh-contract" className={labelClass}>Your contract type</label>
          <select id="sh-contract" value={contract} onChange={(e) => setContract(e.target.value as Contract)} className={inputClass}>
            <option value="salaried">Salaried (paid per month/year)</option>
            <option value="hourly">Hourly paid, guaranteed hours</option>
            <option value="zero-hours">Zero-hours / casual</option>
          </select>
        </div>
        <div>
          <label htmlFor="sh-reason" className={labelClass}>Why were you sent home?</label>
          <select id="sh-reason" value={reason} onChange={(e) => setReason(e.target.value as Reason)} className={inputClass}>
            <option value="no-work">No work / quiet day</option>
            <option value="sent-home-early">Sent home early (shift cut short)</option>
            <option value="sick">Unwell / sick</option>
            <option value="suspended">Suspended (investigation)</option>
          </select>
        </div>
        <div>
          <label htmlFor="sh-rostered" className={labelClass}>Hours rostered today</label>
          <input id="sh-rostered" type="number" inputMode="decimal" min="0" step="0.5" value={rostered} onChange={(e) => setRostered(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label htmlFor="sh-worked" className={labelClass}>Hours actually worked</label>
          <input id="sh-worked" type="number" inputMode="decimal" min="0" step="0.5" value={worked} onChange={(e) => setWorked(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label htmlFor="sh-rate" className={labelClass}>Hourly rate (£)</label>
          <input id="sh-rate" type="number" inputMode="decimal" min="0" step="0.01" value={hourlyRate} onChange={(e) => setHourlyRate(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label htmlFor="sh-weekly" className={labelClass}>Average weekly pay (£, for SSP)</label>
          <input id="sh-weekly" type="number" inputMode="decimal" min="0" step="1" value={weeklyPay} onChange={(e) => setWeeklyPay(e.target.value)} className={inputClass} />
        </div>
      </div>
      <div className="mt-4 rounded-xl bg-slate-50 dark:bg-slate-800 p-4">
        <p className="text-2xl font-bold text-slate-900 dark:text-slate-50">{verdict}</p>
        <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">{detail}</p>
        <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">{payLine}</p>
        <SaveResultButtons
          title="Sent Home Pay Check"
          filename="sent-home-pay-check"
          lines={[
            verdict,
            detail,
            payLine,
            "General guidance only, based on UK rules checked December 2026 — your contract decides. Acas offers free advice.",
          ]}
        />
      </div>
    </div>
  );
}
