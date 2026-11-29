"use client";

import { useMemo, useState } from "react";
import { calculateSelfEmployedTax } from "@/lib/self-employed-tax";
import type { TaxNation } from "@/lib/income-tax-bands";
import type { StudentLoanPlanId } from "@/lib/student-loan";

const inputClass =
  "w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2.5 text-base text-slate-900 dark:text-slate-50 shadow-sm transition focus:border-brand-700 focus:outline-none focus:ring-1 focus:ring-brand-700";
const labelClass = "block text-sm font-medium text-slate-700 dark:text-slate-300";
const hintClass = "mt-1 text-xs text-slate-500 dark:text-slate-400";

function fmt(n: number): string {
  return `£${n.toLocaleString("en-GB", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function num(v: string): number {
  const n = parseFloat(v.replace(/[^0-9.]/g, ""));
  return Number.isFinite(n) ? n : 0;
}

export default function SelfEmployedTaxCalculator() {
  const [nation, setNation] = useState<TaxNation>("england");
  const [turnover, setTurnover] = useState("60000");
  const [expenses, setExpenses] = useState("10000");
  const [useAllowance, setUseAllowance] = useState(false);
  const [pension, setPension] = useState("0");
  const [plan, setPlan] = useState<string>("none");
  const [postgrad, setPostgrad] = useState(false);

  const result = useMemo(
    () =>
      calculateSelfEmployedTax({
        turnover: num(turnover),
        expenses: num(expenses),
        useTradingAllowance: useAllowance,
        nation,
        pensionGross: num(pension),
        studentLoanPlan:
          plan === "none" ? null : (plan as StudentLoanPlanId),
        hasPostgraduateLoan: postgrad,
      }),
    [turnover, expenses, useAllowance, nation, pension, plan, postgrad],
  );

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-4">
        <div>
          <label className={labelClass}>Where do you pay tax?</label>
          <select
            className={inputClass}
            value={nation}
            onChange={(e) => setNation(e.target.value as TaxNation)}
          >
            <option value="england">England, Wales or Northern Ireland</option>
            <option value="scotland">Scotland (Scottish rates)</option>
          </select>
          <p className={hintClass}>
            We ask first because Scotland has its own tax bands. Nothing
            is worked out on England&apos;s rates and switched later.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass}>
              Turnover — everything you took in (£)
            </label>
            <input
              className={inputClass}
              inputMode="decimal"
              value={turnover}
              onChange={(e) => setTurnover(e.target.value)}
            />
          </div>
          <div>
            <label className={labelClass}>
              Expenses — what the work cost you (£)
            </label>
            <input
              className={inputClass}
              inputMode="decimal"
              value={expenses}
              onChange={(e) => setExpenses(e.target.value)}
            />
          </div>
        </div>
        <label className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
          <input
            type="checkbox"
            checked={useAllowance}
            onChange={(e) => setUseAllowance(e.target.checked)}
          />
          Use the £1,000 trading allowance instead of expenses (better
          when your real expenses are under £1,000)
        </label>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass}>
              Pension contributions (£, full amount with tax relief)
            </label>
            <input
              className={inputClass}
              inputMode="decimal"
              value={pension}
              onChange={(e) => setPension(e.target.value)}
            />
          </div>
          <div>
            <label className={labelClass}>Student loan plan</label>
            <select
              className={inputClass}
              value={plan}
              onChange={(e) => setPlan(e.target.value)}
            >
              <option value="none">No student loan</option>
              <option value="plan1">Plan 1</option>
              <option value="plan2">Plan 2</option>
              <option value="plan4">Plan 4 (Scotland)</option>
              <option value="plan5">Plan 5</option>
            </select>
          </div>
        </div>
        {plan !== "none" && (
          <label className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
            <input
              type="checkbox"
              checked={postgrad}
              onChange={(e) => setPostgrad(e.target.checked)}
            />
            I also have a Postgraduate Loan
          </label>
        )}
      </div>

      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-4">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
          Your 2026/27 bill
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm table-stack">
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <tr>
                <td className="py-2 pr-3">Turnover</td>
                <td className="py-2 text-right font-medium">{fmt(result.turnover)}</td>
              </tr>
              <tr>
                <td className="py-2 pr-3">
                  Less {useAllowance ? "trading allowance" : "expenses"}
                </td>
                <td className="py-2 text-right font-medium">−{fmt(result.deductible)}</td>
              </tr>
              <tr>
                <td className="py-2 pr-3 font-semibold">Profit (what you are taxed on)</td>
                <td className="py-2 text-right font-semibold">{fmt(result.profit)}</td>
              </tr>
              <tr>
                <td className="py-2 pr-3">Income Tax (after your £{result.personalAllowance.toLocaleString("en-GB")} Personal Allowance)</td>
                <td className="py-2 text-right font-medium">{fmt(result.incomeTax)}</td>
              </tr>
              <tr>
                <td className="py-2 pr-3">Class 4 National Insurance</td>
                <td className="py-2 text-right font-medium">{fmt(result.class4)}</td>
              </tr>
              <tr>
                <td className="py-2 pr-3">Class 2 National Insurance</td>
                <td className="py-2 text-right font-medium">
                  {result.class2Status === "treated-as-paid"
                    ? "£0 — treated as paid"
                    : result.class2Status === "voluntary"
                      ? `${fmt(result.class2VoluntaryAnnual)} if you choose to pay`
                      : "£0"}
                </td>
              </tr>
              {result.studentLoan > 0 && (
                <tr>
                  <td className="py-2 pr-3">Student loan repayment</td>
                  <td className="py-2 text-right font-medium">{fmt(result.studentLoan)}</td>
                </tr>
              )}
              <tr className="border-t-2 border-slate-200 dark:border-slate-700">
                <td className="py-2 pr-3 font-semibold">Total bill for the year</td>
                <td className="py-2 text-right font-semibold">{fmt(result.bill)}</td>
              </tr>
              <tr>
                <td className="py-2 pr-3">You keep</td>
                <td className="py-2 text-right font-medium">{fmt(result.takeHome)}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          {result.class2Status === "treated-as-paid"
            ? "Your profit is over £7,105, so Class 2 is treated as paid — this year counts towards your State Pension and you owe nothing for it."
            : result.class2Status === "voluntary"
              ? "Your profit is under £7,105, so this year does not count towards your State Pension unless you pay voluntary Class 2 — £3.65 a week, £189.80 for the year."
              : ""}
        </p>

        {result.paymentOnAccountEach > 0 && (
          <div className="rounded-xl border border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 p-4 space-y-2">
            <h3 className="text-base font-semibold text-slate-900 dark:text-slate-50">
              The part nobody warns you about: payments on account
            </h3>
            <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
              Because your bill is over £1,000, HMRC also asks for advance
              payments towards next year — half the bill on 31 January and
              half on 31 July. So your first 31 January payment is not{" "}
              {fmt(result.bill)}. It is the bill <strong>plus</strong> the
              first payment on account:
            </p>
            <p className="text-2xl font-bold text-slate-900 dark:text-slate-50">
              {fmt(result.firstJanuaryTotal)} due on 31 January
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              That is {fmt(result.bill)} for this year +{" "}
              {fmt(result.paymentOnAccountEach)} towards next year, with
              another {fmt(result.paymentOnAccountEach)} on 31 July. The
              advance payments come off next year&apos;s bill — they are
              not extra tax — but you need the cash in January.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
