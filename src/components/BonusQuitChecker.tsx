"use client";

import { useState } from "react";
import { SaveResultButtons } from "@/components/SaveResultButtons";

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 2,
});

function parseAmount(value: string): number {
  const n = Number(value.replace(/[^0-9.]/g, ""));
  return Number.isFinite(n) ? n : 0;
}

function parseDate(value: string): Date | null {
  if (!value) return null;
  const d = new Date(`${value}T00:00:00Z`);
  return Number.isNaN(d.getTime()) ? null : d;
}

function daysBetween(a: Date, b: Date): number {
  return Math.round((b.getTime() - a.getTime()) / 86400000);
}

function fmtDate(value: string): string {
  const d = parseDate(value);
  if (!d) return value || "[date]";
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

const inputClass =
  "w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2.5 text-base text-slate-900 dark:text-slate-50 shadow-sm transition focus:border-brand-700 focus:outline-none focus:ring-1 focus:ring-brand-700";
const labelClass =
  "block text-sm font-medium text-slate-700 dark:text-slate-300";
const cardClass =
  "rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm sm:p-6";

type Clause = "must" | "silent" | "prorata" | "discretionary";
type Leaving = "quit" | "fired" | "laidoff";
type StateCode = "CA" | "NY" | "IL" | "other";

const STATE_NOTES: Record<StateCode, string> = {
  CA: "California: a promised bonus is wages once you meet the plan conditions (Labor Code section 200; Schachter v. Citigroup). Earned wages are due immediately if you are fired, and on your last day or within 72 hours if you quit (sections 201 and 202), with waiting-time penalties of up to 30 days' wages for a willful delay (section 203). But California courts have enforced a clear written must-be-employed-on-the-payment-date condition where the bonus was not yet earned (Neisendorf v. Levi Strauss).",
  NY: "New York: wages means earnings for labor or services rendered (Labor Law section 190(1)). A bonus promised as pay for your own work under a formula can be earned wages that cannot be forfeited (Weiner v. Diebold Group). A discretionary share of company profits, divided at management's sole discretion and conditioned on continued employment, is not wages and the condition usually holds (Truelove v. Northeast Capital & Advisory).",
  IL: "Illinois: final compensation expressly includes earned bonuses owed under an employment contract or agreement (Wage Payment and Collection Act, 820 ILCS 115/2), and it must be paid at separation if possible and no later than the next regular payday (115/5). The Act enforces the agreement you actually had, so the plan wording still decides whether the bonus was earned.",
  other:
    "Other states: there is no single federal rule that pays a bonus after you quit. Most states start from the written plan or agreement, and some treat an earned, non-discretionary bonus as wages with final-pay deadlines. Check your state labor department's final-pay and wage-claim pages before relying on any general statement, including this one.",
};

export function BonusQuitChecker() {
  const [periodStart, setPeriodStart] = useState("2025-01-01");
  const [periodEnd, setPeriodEnd] = useState("2025-12-31");
  const [lastDay, setLastDay] = useState("2025-12-31");
  const [payoutDate, setPayoutDate] = useState("2026-02-15");
  const [amount, setAmount] = useState("10000");
  const [stateCode, setStateCode] = useState<StateCode>("CA");
  const [clause, setClause] = useState<Clause>("must");
  const [leaving, setLeaving] = useState<Leaving>("quit");

  const start = parseDate(periodStart);
  const end = parseDate(periodEnd);
  const last = parseDate(lastDay);
  const payout = parseDate(payoutDate);
  const bonus = parseAmount(amount);

  const totalDays =
    start && end && end >= start ? daysBetween(start, end) + 1 : 0;
  const workedDays =
    start && last && totalDays > 0
      ? Math.min(Math.max(daysBetween(start, last) + 1, 0), totalDays)
      : 0;
  const pct = totalDays > 0 ? (workedDays / totalDays) * 100 : 0;
  const prorata = (bonus * pct) / 100;
  const periodComplete = Boolean(end && last && last >= end);
  const employedOnPayout = Boolean(payout && last && last >= payout);
  const daysBeforePayout =
    payout && last ? Math.max(daysBetween(last, payout), 0) : 0;

  let verdict: string;
  let claimAmount: number;
  if (employedOnPayout) {
    verdict =
      "Likely owed in full: you were still employed on the payout date, so a must-be-employed clause does not bite. If the amount is missing, ask payroll in writing which plan condition they say was not met.";
    claimAmount = bonus;
  } else if (clause === "prorata") {
    verdict = `Likely owed pro rata: your plan promises a pro-rated bonus, and you worked ${pct.toFixed(1)}% of the bonus period. The pro-rata figure below is the amount to ask for, subject to the plan's own rounding or month-counting rule.`;
    claimAmount = prorata;
  } else if (clause === "silent" && periodComplete) {
    verdict =
      "Strong claim to the full amount: you completed the whole bonus period and the plan does not clearly require employment on the payout date. A bonus earned by meeting the plan conditions is treated as wages in states such as California, New York and Illinois, and a later payment date alone does not usually erase it.";
    claimAmount = bonus;
  } else if (clause === "silent") {
    verdict = `Negotiate for pro rata: the plan is silent and you left part-way through the period (${pct.toFixed(1)}% worked). Nothing guarantees a part-payment, but the pro-rata figure below is a fair, evidence-based ask, especially if your targets were on track.`;
    claimAmount = prorata;
  } else if (clause === "must" && leaving === "quit") {
    verdict =
      "Clause risk is high: you quit before the payout date and the plan clearly requires employment on that date. Courts in California and New York have enforced that condition where the bonus was not yet earned. Your best routes are negotiation, a pro-rata goodwill payment, or showing the bonus was already earned under a fixed formula for your own completed work.";
    claimAmount = prorata;
  } else if (clause === "must") {
    verdict = `Stronger argument than a resignation: you did not choose the leaving date. Where an employer ends the job without cause before payout, a pro-rata share of a promised bonus is much harder to refuse, and the pro-rata figure below (${pct.toFixed(1)}% of the period) is the amount to put in writing first.`;
    claimAmount = prorata;
  } else {
    verdict =
      "Weak claim unless it was promised: a truly discretionary bonus, decided by management with no formula and no promise, is usually not owed after you leave. If emails, an offer letter or a target sheet promised a set amount for hitting set goals, it may not be discretionary at all — gather that paperwork before accepting a refusal.";
    claimAmount = prorata;
  }

  const leavingLabel =
    leaving === "quit"
      ? "resigned"
      : leaving === "fired"
        ? "was terminated"
        : "was laid off";

  const letter = [
    "Subject: Bonus for the period ending " + fmtDate(periodEnd),
    "",
    "Hello [HR / manager name],",
    "",
    `I ${leavingLabel} with a last working day of ${fmtDate(lastDay)}. My bonus period ran from ${fmtDate(periodStart)} to ${fmtDate(periodEnd)}, with payment scheduled for ${fmtDate(payoutDate)}. I worked ${workedDays} of ${totalDays} days in that period (${pct.toFixed(1)}%).`,
    "",
    `Based on the bonus plan wording and the work completed, I am asking for ${usd.format(claimAmount)}${claimAmount === bonus ? " (the full bonus)" : ` (the pro-rata share of the ${usd.format(bonus)} bonus)`} to be paid, or a written explanation of the exact plan condition you say was not met.`,
    "",
    "Please reply in writing by [date, 7-14 days ahead] so I can decide next steps. I have kept my offer letter, the bonus plan and my performance records.",
    "",
    "Thank you,",
    "[Your name]",
  ].join("\n");

  const lines = [
    `Verdict: ${verdict}`,
    `Bonus period: ${fmtDate(periodStart)} to ${fmtDate(periodEnd)} (${totalDays} days). You worked ${workedDays} of those days, ${pct.toFixed(1)}% of the period.`,
    `Full bonus entered: ${usd.format(bonus)}. Pro-rata share at ${pct.toFixed(1)}%: ${usd.format(prorata)}. Amount to ask for first: ${usd.format(claimAmount)}.`,
    employedOnPayout
      ? "Your last day is on or after the payout date, so timing is not the obstacle."
      : `Your last day is ${daysBeforePayout} days before the payout date (${fmtDate(payoutDate)}), which is exactly the gap a must-be-employed clause is written to cover.`,
    STATE_NOTES[stateCode],
    "Next steps: (1) get the exact plan wording in writing, not a summary; (2) send the letter below and keep the reply; (3) if refused, check your state labor department wage-claim route and its deadline before paying a lawyer; (4) do not sign a release or severance agreement that waives the bonus without reading that clause first.",
  ];

  return (
    <div className={cardClass}>
      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="bq-start" className={labelClass}>
            Bonus period start
          </label>
          <input
            id="bq-start"
            type="date"
            value={periodStart}
            onChange={(e) => setPeriodStart(e.target.value)}
            className={inputClass}
          />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            First day the bonus is measured from, often January 1.
          </p>
        </div>
        <div>
          <label htmlFor="bq-end" className={labelClass}>
            Bonus period end
          </label>
          <input
            id="bq-end"
            type="date"
            value={periodEnd}
            onChange={(e) => setPeriodEnd(e.target.value)}
            className={inputClass}
          />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Last day of the performance period, often December 31.
          </p>
        </div>
        <div>
          <label htmlFor="bq-last" className={labelClass}>
            Your last working day
          </label>
          <input
            id="bq-last"
            type="date"
            value={lastDay}
            onChange={(e) => setLastDay(e.target.value)}
            className={inputClass}
          />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            The day employment actually ends, after any notice period.
          </p>
        </div>
        <div>
          <label htmlFor="bq-payout" className={labelClass}>
            Bonus payout date
          </label>
          <input
            id="bq-payout"
            type="date"
            value={payoutDate}
            onChange={(e) => setPayoutDate(e.target.value)}
            className={inputClass}
          />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            The date the money would normally be paid, often weeks after the
            period ends.
          </p>
        </div>
        <div>
          <label htmlFor="bq-amount" className={labelClass}>
            Full bonus amount ($)
          </label>
          <input
            id="bq-amount"
            type="number"
            inputMode="decimal"
            min="0"
            step="100"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className={inputClass}
          />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            The full-period amount, or your best estimate from targets or last
            year.
          </p>
        </div>
        <div>
          <label htmlFor="bq-state" className={labelClass}>
            State you worked in
          </label>
          <select
            id="bq-state"
            value={stateCode}
            onChange={(e) => setStateCode(e.target.value as StateCode)}
            className={inputClass}
          >
            <option value="CA">California</option>
            <option value="NY">New York</option>
            <option value="IL">Illinois</option>
            <option value="other">Another state</option>
          </select>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Detailed rules are shown for California, New York and Illinois.
          </p>
        </div>
        <div>
          <label htmlFor="bq-clause" className={labelClass}>
            What the plan says
          </label>
          <select
            id="bq-clause"
            value={clause}
            onChange={(e) => setClause(e.target.value as Clause)}
            className={inputClass}
          >
            <option value="must">
              Must be employed on the payout date
            </option>
            <option value="silent">Silent / no such clause</option>
            <option value="prorata">Pro-rata payment if you leave</option>
            <option value="discretionary">
              Fully discretionary, no formula
            </option>
          </select>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Read the plan, offer letter or handbook — do not rely on what HR
            summarised.
          </p>
        </div>
        <div>
          <label htmlFor="bq-leaving" className={labelClass}>
            How the job ends
          </label>
          <select
            id="bq-leaving"
            value={leaving}
            onChange={(e) => setLeaving(e.target.value as Leaving)}
            className={inputClass}
          >
            <option value="quit">I quit / resigned</option>
            <option value="fired">I was fired</option>
            <option value="laidoff">I was laid off</option>
          </select>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Who chose the leaving date changes the strength of the claim.
          </p>
        </div>
      </div>

      <div className="mt-5 rounded-xl bg-slate-50 dark:bg-slate-800/60 p-4">
        <ul className="space-y-2 text-base leading-relaxed text-slate-800 dark:text-slate-200">
          {lines.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>

        <label htmlFor="bq-letter" className={`${labelClass} mt-5`}>
          Letter to HR, filled in from your dates — copy, adjust the bracketed
          parts, and send in writing
        </label>
        <textarea
          id="bq-letter"
          readOnly
          rows={12}
          value={letter}
          className={`${inputClass} mt-1 font-mono text-sm`}
        />

        <SaveResultButtons
          title="Can Employer Withhold Bonus If You Quit? Checker"
          filename="bonus-withheld-quit-checker"
          lines={[
            ...lines,
            "",
            letter,
            "",
            "General information only, not legal advice. Bonus entitlement turns on the exact plan wording and your state law.",
          ]}
        />
      </div>
    </div>
  );
}
