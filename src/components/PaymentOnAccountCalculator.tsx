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

export function PaymentOnAccountCalculator() {
  const [bill, setBill] = useState("6000");
  const [collected, setCollected] = useState("0");
  const [expected, setExpected] = useState("4000");

  const lastBill = parseAmount(bill);
  const atSource = parseAmount(collected);
  const expectedBill = parseAmount(expected);
  const totalLiability = lastBill + atSource;
  const sourcePct = totalLiability > 0 ? (atSource / totalLiability) * 100 : 0;

  const underThousand = lastBill < 1000;
  const overEighty = sourcePct > 80;
  const mustPay = !underThousand && !overEighty;

  const each = lastBill / 2;
  const reducedEach = expectedBill / 2;
  const savingEach = Math.max(0, each - reducedEach);
  const januaryTotal = lastBill + (mustPay ? each : 0);

  const lines = mustPay
    ? [
        `Each payment on account: ${gbp.format(each)} — due 31 January 2027 and 31 July 2027.`,
        `Total due on 31 January 2027 (last year's bill plus first payment on account): ${gbp.format(januaryTotal)}.`,
        `Tax collected at source last year: ${sourcePct.toFixed(1)}% of your total liability, so the 80% exemption does not apply.`,
        expectedBill > 0 && expectedBill < lastBill
          ? `If this year's bill will be ${gbp.format(expectedBill)}, you can claim to reduce each payment to ${gbp.format(reducedEach)} — ${gbp.format(savingEach)} less each time. If the final bill is higher, HMRC charges interest on the difference from the original due dates.`
          : `If this year's income will be lower, enter the bill you expect above to see the reduced payment you can claim.`,
      ]
    : [
        underThousand
          ? `No payments on account: last year's Self Assessment bill of ${gbp.format(lastBill)} is under the £1,000 threshold.`
          : `No payments on account: ${sourcePct.toFixed(1)}% of last year's tax was collected at source, above the 80% threshold.`,
        `You still pay the balancing bill itself by 31 January.`,
      ];

  return (
    <div className={cardClass}>
      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="poa-bill" className={labelClass}>
            Last year&apos;s Self Assessment bill (£)
          </label>
          <input
            id="poa-bill"
            type="number"
            inputMode="decimal"
            min="0"
            step="100"
            value={bill}
            onChange={(e) => setBill(e.target.value)}
            className={inputClass}
          />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Income Tax plus Class 4 National Insurance, after tax deducted at
            source. Capital Gains Tax and student loan repayments do not count.
          </p>
        </div>
        <div>
          <label htmlFor="poa-source" className={labelClass}>
            Tax already collected at source last year (£)
          </label>
          <input
            id="poa-source"
            type="number"
            inputMode="decimal"
            min="0"
            step="100"
            value={collected}
            onChange={(e) => setCollected(e.target.value)}
            className={inputClass}
          />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            For example PAYE through a job or pension. Leave at 0 if none.
          </p>
        </div>
        <div>
          <label htmlFor="poa-expected" className={labelClass}>
            Bill you expect this year (£, optional)
          </label>
          <input
            id="poa-expected"
            type="number"
            inputMode="decimal"
            min="0"
            step="100"
            value={expected}
            onChange={(e) => setExpected(e.target.value)}
            className={inputClass}
          />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Only for the reduction claim. Leave blank if income is steady.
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
          title="Payment on Account Calculator"
          filename="payment-on-account-calculator"
          lines={[
            ...lines,
            "Rules checked against GOV.UK on 17 December 2026. General guidance only — your HMRC statement decides.",
          ]}
        />
      </div>
    </div>
  );
}
