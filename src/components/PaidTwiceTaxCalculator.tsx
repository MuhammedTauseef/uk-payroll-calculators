"use client";

import PrintButton from "@/components/PrintButton";
import StickyResultBar from "@/components/StickyResultBar";

import { useMemo, useState } from "react";
import {
  calculatePaidTwice,
  type LoanPlan,
  type NextPay,
  type TaxBasis,
  type TaxCodeKind,
} from "@/lib/paid-twice-tax";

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

export default function PaidTwiceTaxCalculator() {
  const [normal, setNormal] = useState("3000");
  const [second, setSecond] = useState("3000");
  const [taxMonth, setTaxMonth] = useState("6");
  const [basis, setBasis] = useState<TaxBasis>("cumulative");
  const [code, setCode] = useState<TaxCodeKind>("1257L");
  const [pensionPercent, setPensionPercent] = useState("0");
  const [pensionType, setPensionType] = useState<"none" | "net-pay" | "salary-sacrifice">("none");
  const [loanPlan, setLoanPlan] = useState<LoanPlan>("plan2");
  const [nextPay, setNextPay] = useState<NextPay>("empty-then-normal");

  const result = useMemo(
    () =>
      calculatePaidTwice({
        normalMonthlyGross: num(normal),
        secondAmount: num(second),
        taxMonth: num(taxMonth),
        basis,
        code,
        pensionPercent: num(pensionPercent),
        pensionType,
        loanPlan,
        nextPay,
      }),
    [normal, second, taxMonth, basis, code, pensionPercent, pensionType, loanPlan, nextPay],
  );

  return (
    <div className="space-y-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm sm:p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="paid-normal" className={labelClass}>Normal monthly gross pay (£)</label>
          <input id="paid-normal" inputMode="decimal" value={normal} onChange={(e) => setNormal(e.target.value)} className={`${inputClass} mt-2`} />
        </div>
        <div>
          <label htmlFor="paid-second" className={labelClass}>Second amount in the same tax month (£)</label>
          <input id="paid-second" inputMode="decimal" value={second} onChange={(e) => setSecond(e.target.value)} className={`${inputClass} mt-2`} />
          <p className={helperClass}>The early, extra or duplicate wage that landed alongside the normal one.</p>
        </div>
        <div>
          <label htmlFor="paid-month" className={labelClass}>Tax month of the double payment (1 to 12)</label>
          <input id="paid-month" inputMode="numeric" value={taxMonth} onChange={(e) => setTaxMonth(e.target.value)} className={`${inputClass} mt-2`} />
          <p className={helperClass}>Month 1 starts 6 April. Tax months run from the 6th to the 5th; the payslip shows the month number. Steady pay since April is assumed.</p>
        </div>
        <div>
          <label htmlFor="paid-basis" className={labelClass}>Tax code basis</label>
          <select id="paid-basis" value={basis} onChange={(e) => setBasis(e.target.value as TaxBasis)} className={`${inputClass} mt-2`}>
            <option value="cumulative">Cumulative (normal code, e.g. 1257L)</option>
            <option value="month1">Month 1 / Week 1 / X (emergency basis)</option>
          </select>
        </div>
        <div>
          <label htmlFor="paid-code" className={labelClass}>Tax code</label>
          <select id="paid-code" value={code} onChange={(e) => setCode(e.target.value as TaxCodeKind)} className={`${inputClass} mt-2`}>
            <option value="1257L">1257L</option>
            <option value="BR">BR (20% on all pay in this job)</option>
            <option value="D0">D0 (40% on all pay in this job)</option>
          </select>
          <p className={helperClass}>England, Wales and Northern Ireland bands. Scottish bands differ.</p>
        </div>
        <div>
          <label htmlFor="paid-next" className={labelClass}>What happens next?</label>
          <select id="paid-next" value={nextPay} onChange={(e) => setNextPay(e.target.value as NextPay)} className={`${inputClass} mt-2`}>
            <option value="empty-then-normal">No pay next month, then normal pay</option>
            <option value="normal-next">Normal pay next month</option>
            <option value="no-more-pay">No further pay from this employer this tax year</option>
          </select>
        </div>
        <div>
          <label htmlFor="paid-pension-type" className={labelClass}>Pension arrangement</label>
          <select id="paid-pension-type" value={pensionType} onChange={(e) => setPensionType(e.target.value as "none" | "net-pay" | "salary-sacrifice")} className={`${inputClass} mt-2`}>
            <option value="none">No pension</option>
            <option value="net-pay">Net-pay arrangement</option>
            <option value="salary-sacrifice">Salary sacrifice</option>
          </select>
        </div>
        <div>
          <label htmlFor="paid-pension-pct" className={labelClass}>Pension contribution (%)</label>
          <input id="paid-pension-pct" inputMode="decimal" value={pensionPercent} onChange={(e) => setPensionPercent(e.target.value)} className={`${inputClass} mt-2`} />
        </div>
        <div>
          <label htmlFor="paid-loan" className={labelClass}>Student loan plan</label>
          <select id="paid-loan" value={loanPlan} onChange={(e) => setLoanPlan(e.target.value as LoanPlan)} className={`${inputClass} mt-2`}>
            <option value="none">No student loan</option>
            <option value="plan1">Plan 1</option>
            <option value="plan2">Plan 2</option>
            <option value="plan4">Plan 4</option>
            <option value="plan5">Plan 5</option>
            <option value="postgraduate">Postgraduate Loan</option>
          </select>
        </div>
      </div>

      <div aria-live="polite" className="rounded-xl bg-brand-50 dark:bg-slate-800 p-4 text-slate-900 dark:text-slate-50">
        <p className="text-sm font-medium">Income Tax in the double-pay month ({gbp.format(result.doubleGross)} gross)</p>
        <p className="mt-1 text-3xl font-bold tracking-tight">{gbp.format(result.doubleMonthTax)}</p>
        <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
          <div><dt className="text-slate-500 dark:text-slate-400">Tax in a normal month</dt><dd className="font-semibold">{gbp.format(result.normalMonthTax)}</dd></div>
          <div><dt className="text-slate-500 dark:text-slate-400">The spike above a normal month</dt><dd className="font-semibold">{gbp.format(result.spike)}</dd></div>
          <div>
            <dt className="text-slate-500 dark:text-slate-400">Expected tax on the next normal payment</dt>
            <dd className="font-semibold">
              {result.nextTax === null
                ? "No payslip correction this tax year"
                : result.nextTax < 0
                  ? `${gbp.format(Math.abs(result.nextTax))} refund element in that payslip`
                  : gbp.format(result.nextTax)}
            </dd>
          </div>
          <div>
            <dt className="text-slate-500 dark:text-slate-400">National Insurance: combined vs two separate months</dt>
            <dd className="font-semibold">
              {gbp.format(result.niCombined)} vs {gbp.format(result.niSeparate)} (
              {result.niDifference < 0
                ? `${gbp.format(Math.abs(result.niDifference))} less, and it does not reverse`
                : result.niDifference > 0
                  ? `${gbp.format(result.niDifference)} more, and it does not reverse`
                  : "no difference"})
            </dd>
          </div>
          <div>
            <dt className="text-slate-500 dark:text-slate-400">Student loan: combined vs two separate months</dt>
            <dd className="font-semibold">
              {gbp.format(result.loanCombined)} vs {gbp.format(result.loanSeparate)}
              {result.loanExtra > 0 ? ` (${gbp.format(result.loanExtra)} extra repaid, not refunded next payslip)` : ""}
            </dd>
          </div>
        </dl>
        <p className="mt-4 text-sm leading-relaxed">{result.nextLabel}</p>
        <p className="mt-2 text-sm leading-relaxed">
          Verdict: on a cumulative code the Income Tax spike is timing and normalises; National
          Insurance is period-based and any difference is permanent for a normal employee; the
          student loan threshold was used once, so that deduction jumped. Universal Credit uses its
          own assessment period and is covered separately below.
        </p>
      </div>

      <div className="flex items-end justify-start sm:justify-end">
        <PrintButton />
      </div>

      <StickyResultBar label="Tax in the double-pay month" value={gbp.format(result.doubleMonthTax)} />
    </div>
  );
}
