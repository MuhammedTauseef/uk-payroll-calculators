"use client";

import { useState } from "react";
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
const labelClass =
  "block text-sm font-medium text-slate-700 dark:text-slate-300";
const cardClass =
  "rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm sm:p-6";

const NMW_RATES = [
  { label: "21 and over — £12.21 (from April 2025)", value: 12.21 },
  { label: "18 to 20 — £10.00 (from April 2025)", value: 10.0 },
  { label: "16 to 17 / apprentice — £7.55 (from April 2025)", value: 7.55 },
];

export function TrainingRepaymentCalculator() {
  const [cost, setCost] = useState("3000");
  const [period, setPeriod] = useState("24");
  const [worked, setWorked] = useState("9");
  const [finalPay, setFinalPay] = useState("2200");
  const [hours, setHours] = useState("160");
  const [deduction, setDeduction] = useState("1875");
  const [rate, setRate] = useState("12.21");

  const trainingCost = parseAmount(cost);
  const totalMonths = Math.max(0, parseAmount(period));
  const monthsWorked = Math.max(0, parseAmount(worked));
  const grossFinalPay = parseAmount(finalPay);
  const hoursWorked = Math.max(0, parseAmount(hours));
  const amountDeducted = parseAmount(deduction);
  const nmwRate = parseAmount(rate);

  const remainingMonths = Math.max(0, totalMonths - monthsWorked);
  const proRata =
    totalMonths > 0 ? (trainingCost * remainingMonths) / totalMonths : 0;
  const fullAmount = remainingMonths > 0 ? trainingCost : 0;
  const flatExtra = Math.max(0, fullAmount - proRata);

  const payAfterDeduction = grossFinalPay - amountDeducted;
  const effectiveRate =
    hoursWorked > 0 ? payAfterDeduction / hoursWorked : 0;
  const nmwFloorPay = nmwRate * hoursWorked;
  const belowNmw = hoursWorked > 0 && payAfterDeduction < nmwFloorPay;
  const shortfall = Math.max(0, nmwFloorPay - payAfterDeduction);

  const overDeduction = Math.max(0, amountDeducted - proRata);
  const stillOwedAfterDeduction = Math.max(0, proRata - amountDeducted);

  const lines: string[] = [
    remainingMonths > 0
      ? `Pro-rata amount owed: ${gbp.format(proRata)} — ${gbp.format(trainingCost)} × ${remainingMonths} remaining month${remainingMonths === 1 ? "" : "s"} ÷ ${totalMonths} months in the repayment period.`
      : `Pro-rata amount owed: £0.00 — you have worked ${monthsWorked} months of a ${totalMonths}-month repayment period, so the period has run out.`,
    flatExtra > 0
      ? `If your clause demands the full cost with no sliding scale, the employer would claim ${gbp.format(fullAmount)} — that is ${gbp.format(flatExtra)} more than the pro-rata figure. A flat full-cost clause after months of service is the kind most open to challenge, so read the exact wording before paying the higher figure.`
      : `On these figures the full-cost figure and the pro-rata figure are the same, so there is no flat-clause gap to argue about.`,
    `Final pay after a ${gbp.format(amountDeducted)} deduction: ${gbp.format(payAfterDeduction)} (gross final pay ${gbp.format(grossFinalPay)} minus the deduction, before tax and National Insurance are worked out on what is left).`,
    hoursWorked > 0
      ? belowNmw
        ? `Minimum wage check: ${gbp.format(payAfterDeduction)} for ${hoursWorked} hours is an effective rate of ${gbp.format(effectiveRate)} an hour — below the ${gbp.format(nmwRate)} rate you selected. The floor for those hours is ${gbp.format(nmwFloorPay)}, so the deduction takes you ${gbp.format(shortfall)} under it. Treat that as a warning sign and challenge the deduction in writing; whether it is unlawful depends on the type of deduction and your agreement, so get advice before accepting it.`
        : `Minimum wage check: ${gbp.format(payAfterDeduction)} for ${hoursWorked} hours is an effective rate of ${gbp.format(effectiveRate)} an hour — at or above the ${gbp.format(nmwRate)} rate you selected, so this deduction does not take that pay period under the floor on these figures.`
      : `Enter the hours in your final pay period to check the deduction against the minimum wage floor.`,
    overDeduction > 0
      ? `Over-deduction warning: the employer has taken or wants to take ${gbp.format(amountDeducted)}, which is ${gbp.format(overDeduction)} more than the pro-rata amount of ${gbp.format(proRata)}. Ask in writing for the clause and the cost breakdown that justify the extra ${gbp.format(overDeduction)}.`
      : stillOwedAfterDeduction > 0
        ? `After this deduction, ${gbp.format(stillOwedAfterDeduction)} of the pro-rata amount would still be outstanding. Agree any repayment plan in writing rather than letting it be taken from a later payment without warning.`
        : `The deduction matches the pro-rata amount on these figures, with nothing left outstanding.`,
  ];

  return (
    <div className={cardClass}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <label htmlFor="tr-cost" className={labelClass}>
            Training cost the employer claims (£)
          </label>
          <input
            id="tr-cost"
            type="number"
            inputMode="decimal"
            min="0"
            step="50"
            value={cost}
            onChange={(e) => setCost(e.target.value)}
            className={inputClass}
          />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            The figure in your agreement or the employer&apos;s letter. Ask for
            invoices if it is in-house training with no clear price.
          </p>
        </div>
        <div>
          <label htmlFor="tr-period" className={labelClass}>
            Repayment period in the clause (months)
          </label>
          <input
            id="tr-period"
            type="number"
            inputMode="numeric"
            min="0"
            step="1"
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className={inputClass}
          />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            For example 12, 24 or 36 months from the end of the training.
          </p>
        </div>
        <div>
          <label htmlFor="tr-worked" className={labelClass}>
            Months worked after the training ended
          </label>
          <input
            id="tr-worked"
            type="number"
            inputMode="numeric"
            min="0"
            step="1"
            value={worked}
            onChange={(e) => setWorked(e.target.value)}
            className={inputClass}
          />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Count up to your last day, including notice you actually worked.
          </p>
        </div>
        <div>
          <label htmlFor="tr-final-pay" className={labelClass}>
            Final pay before the deduction (£ gross)
          </label>
          <input
            id="tr-final-pay"
            type="number"
            inputMode="decimal"
            min="0"
            step="50"
            value={finalPay}
            onChange={(e) => setFinalPay(e.target.value)}
            className={inputClass}
          />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Salary, accrued holiday pay and any other pay in that last period,
            before tax.
          </p>
        </div>
        <div>
          <label htmlFor="tr-hours" className={labelClass}>
            Hours worked in that final pay period
          </label>
          <input
            id="tr-hours"
            type="number"
            inputMode="decimal"
            min="0"
            step="1"
            value={hours}
            onChange={(e) => setHours(e.target.value)}
            className={inputClass}
          />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Used for the minimum wage floor check. Use paid hours in that
            period.
          </p>
        </div>
        <div>
          <label htmlFor="tr-deduction" className={labelClass}>
            Amount deducted or demanded from final pay (£)
          </label>
          <input
            id="tr-deduction"
            type="number"
            inputMode="decimal"
            min="0"
            step="50"
            value={deduction}
            onChange={(e) => setDeduction(e.target.value)}
            className={inputClass}
          />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            What the payslip shows, or what the employer says it will take.
          </p>
        </div>
        <div>
          <label htmlFor="tr-rate" className={labelClass}>
            Your minimum wage rate
          </label>
          <select
            id="tr-rate"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
            className={inputClass}
          >
            {NMW_RATES.map((r) => (
              <option key={r.label} value={String(r.value)}>
                {r.label}
              </option>
            ))}
          </select>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            The 21-and-over rate is £12.21 an hour from April 2025. Pick the
            band that matches your age in the final pay period.
          </p>
        </div>
      </div>

      <div className="mt-5 rounded-xl bg-slate-50 dark:bg-slate-800/60 p-4">
        <ul className="space-y-2 text-base leading-relaxed text-slate-800 dark:text-slate-200">
          {lines.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        <SaveResultButtons
          title="Training Repayment Calculator"
          filename="training-repayment-calculator"
          lines={[
            ...lines,
            "General guidance, not legal advice. Check your signed agreement and get advice before paying a disputed amount.",
          ]}
        />
      </div>
    </div>
  );
}
