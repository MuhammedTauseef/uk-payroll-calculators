"use client";

import PrintButton from "@/components/PrintButton";
import StickyResultBar from "@/components/StickyResultBar";

import { useMemo, useState } from "react";
import {
  calculateWeek53,
  type CodeKind,
  type LoanPlan,
  type PayFrequency,
} from "@/lib/week-53-payroll";

const gbp = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
});

const inputClass =
  "w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2.5 text-base text-slate-900 dark:text-slate-50 shadow-sm transition focus:border-brand-700 focus:outline-none focus:ring-1 focus:ring-brand-700";
const labelClass = "block text-sm font-medium text-slate-700 dark:text-slate-300";
const helperClass = "mt-1 text-xs text-slate-500 dark:text-slate-400";

function num(value: string): number {
  const n = Number(value.replace(/[^0-9.]/g, ""));
  return Number.isFinite(n) ? n : 0;
}

export default function Week53PayrollCalculator() {
  const [gross, setGross] = useState("600");
  const [frequency, setFrequency] = useState<PayFrequency>("weekly");
  const [codeKind, setCodeKind] = useState<CodeKind>("suffix");
  const [codeNumber, setCodeNumber] = useState("1257");
  const [loanPlan, setLoanPlan] = useState<LoanPlan>("none");
  const [totalPay, setTotalPay] = useState("");

  const result = useMemo(
    () =>
      calculateWeek53({
        grossPay: num(gross),
        frequency,
        codeKind,
        codeNumber: num(codeNumber),
        loanPlan,
        totalPayForYear: totalPay.trim() === "" ? null : num(totalPay),
      }),
    [gross, frequency, codeKind, codeNumber, loanPlan, totalPay],
  );

  return (
    <div className="space-y-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm sm:p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="w53-gross" className={labelClass}>Gross pay for the extra period (£)</label>
          <input id="w53-gross" inputMode="decimal" value={gross} onChange={(e) => setGross(e.target.value)} className={`${inputClass} mt-2`} />
          <p className={helperClass}>One week, fortnight or four weeks of gross pay, matching how often you are paid. Pension is not included.</p>
        </div>
        <div>
          <label htmlFor="w53-frequency" className={labelClass}>How often are you paid?</label>
          <select id="w53-frequency" value={frequency} onChange={(e) => setFrequency(e.target.value as PayFrequency)} className={`${inputClass} mt-2`}>
            <option value="weekly">Weekly (extra payday is week 53)</option>
            <option value="fortnightly">Fortnightly (extra payday is week 54)</option>
            <option value="four-weekly">Four-weekly (extra payday is week 56)</option>
          </select>
          <p className={helperClass}>Monthly pay is never affected: there is no month 13.</p>
        </div>
        <div>
          <label htmlFor="w53-code-kind" className={labelClass}>Tax code type</label>
          <select id="w53-code-kind" value={codeKind} onChange={(e) => setCodeKind(e.target.value as CodeKind)} className={`${inputClass} mt-2`}>
            <option value="suffix">Suffix code, e.g. 1257L</option>
            <option value="K">K code</option>
            <option value="BR">BR</option>
            <option value="D0">D0</option>
            <option value="NT">NT (no tax)</option>
          </select>
          <p className={helperClass}>England, Wales and Northern Ireland bands. A Scottish S code needs Scottish bands, not this result.</p>
        </div>
        <div>
          <label htmlFor="w53-code-number" className={labelClass}>Tax code number</label>
          <input id="w53-code-number" inputMode="numeric" value={codeNumber} onChange={(e) => setCodeNumber(e.target.value)} className={`${inputClass} mt-2`} />
          <p className={helperClass}>1257 for the standard code. For a K code, enter the K number.</p>
        </div>
        <div>
          <label htmlFor="w53-loan" className={labelClass}>Student loan plan</label>
          <select id="w53-loan" value={loanPlan} onChange={(e) => setLoanPlan(e.target.value as LoanPlan)} className={`${inputClass} mt-2`}>
            <option value="none">No student loan</option>
            <option value="plan1">Plan 1</option>
            <option value="plan2">Plan 2</option>
            <option value="plan4">Plan 4</option>
            <option value="plan5">Plan 5</option>
            <option value="postgraduate">Postgraduate Loan</option>
          </select>
        </div>
        <div>
          <label htmlFor="w53-total" className={labelClass}>Total gross pay for the tax year including the extra payday (£, optional)</label>
          <input id="w53-total" inputMode="decimal" value={totalPay} onChange={(e) => setTotalPay(e.target.value)} className={`${inputClass} mt-2`} />
          <p className={helperClass}>Leave blank to assume steady pay at the amount above for every period. Enter it for the free-pay test and a closer still-to-pay estimate.</p>
        </div>
      </div>

      <div aria-live="polite" className="rounded-xl bg-brand-50 dark:bg-slate-800 p-4 text-slate-900 dark:text-slate-50">
        <p className="text-sm font-medium">
          Take-home pay on the {result.periodLabel} payday (reported on the FPS as tax week {result.fpsWeek})
        </p>
        <p className="mt-1 text-3xl font-bold tracking-tight">{gbp.format(result.takeHome)}</p>
        <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
          <div><dt className="text-slate-500 dark:text-slate-400">Gross pay for the extra period</dt><dd className="font-semibold">{gbp.format(result.grossPay)}</dd></div>
          <div><dt className="text-slate-500 dark:text-slate-400">Free pay for this one period</dt><dd className="font-semibold">{gbp.format(result.freePay)}</dd></div>
          <div><dt className="text-slate-500 dark:text-slate-400">Taxable pay (rounded down)</dt><dd className="font-semibold">{gbp.format(result.taxablePay)}</dd></div>
          <div><dt className="text-slate-500 dark:text-slate-400">Income Tax (one-period basis)</dt><dd className="font-semibold">{gbp.format(result.incomeTax)}</dd></div>
          <div><dt className="text-slate-500 dark:text-slate-400">Employee National Insurance (category A)</dt><dd className="font-semibold">{gbp.format(result.employeeNi)}</dd></div>
          <div><dt className="text-slate-500 dark:text-slate-400">Student loan deduction</dt><dd className="font-semibold">{gbp.format(result.studentLoan)}</dd></div>
          <div><dt className="text-slate-500 dark:text-slate-400">Employer National Insurance on the extra run</dt><dd className="font-semibold">{gbp.format(result.employerNi)} (extra payday costs the employer {gbp.format(result.employerCost)} before pension)</dd></div>
          <div><dt className="text-slate-500 dark:text-slate-400">Gross pay across the whole tax year</dt><dd className="font-semibold">{gbp.format(result.totalPayForYear)}</dd></div>
          {result.taxStillToPay !== null && (
            <div>
              <dt className="text-slate-500 dark:text-slate-400">Estimated tax still to pay for the year</dt>
              <dd className="font-semibold">
                {result.taxStillToPay > 0
                  ? `${gbp.format(result.taxStillToPay)}, usually collected through a P800 calculation and a later tax code`
                  : result.taxStillToPay < 0
                    ? `${gbp.format(Math.abs(result.taxStillToPay))} overpaid on these assumptions`
                    : "Nothing further on these assumptions"}
              </dd>
            </div>
          )}
        </dl>
        {result.freePayCoversYear && (
          <p className="mt-4 text-sm leading-relaxed">
            No Income Tax is deducted from this extra payment: total free pay to week 52 already
            covers total pay for the year including this payday, which is the CWG2 test payroll must
            apply before using the one-period table. National Insurance and student loan are still
            tested on the period pay in the normal way.
          </p>
        )}
        <p className="mt-3 text-sm leading-relaxed">
          Your tax code does not change because of the extra payday. The week 1 table is used only to
          calculate tax on this one payment; payroll must not change the final code to week 1 for
          that reason alone.
        </p>
      </div>

      <div className="flex items-end justify-start sm:justify-end">
        <PrintButton />
      </div>

      <StickyResultBar label={`${result.periodLabel} take-home pay`} value={gbp.format(result.takeHome)} />
    </div>
  );
}
