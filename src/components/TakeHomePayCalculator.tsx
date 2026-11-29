"use client";

import MoneySlider from "@/components/MoneySlider";
import PrintButton from "@/components/PrintButton";
import StickyResultBar from "@/components/StickyResultBar";

import { useMemo, useState } from "react";
import { calculatePayslipBreakdown } from "@/lib/payslip-calculator";
import {
  STUDENT_LOAN_PLANS,
  type StudentLoanPlanId,
} from "@/lib/student-loan";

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
const labelClass = "block text-sm font-medium text-slate-700 dark:text-slate-300";

/**
 * The take-home pay calculator (the /take-home-pay-calculator page):
 * salary, tax code, pension contribution and student loan plan,
 * worked out by the same calculatePayslipBreakdown the payslip
 * calculator runs — so the two pages can never disagree. The
 * simpler salary-only box on the £40k page answers the same
 * question with the standard code and no pension or loan.
 */
export default function TakeHomePayCalculator() {
  const [salary, setSalary] = useState("40000");
  const [taxCode, setTaxCode] = useState("1257L");
  const [pension, setPension] = useState("0");
  const [loan, setLoan] = useState<string>("none");
  const [pgToo, setPgToo] = useState(false);

  const salaryNumber = parseAmount(salary);
  const pensionNumber = parseAmount(pension);

  const result = useMemo(
    () =>
      calculatePayslipBreakdown({
        annualSalary: salaryNumber,
        taxCode: taxCode.trim() === "" ? "1257L" : taxCode,
        pensionPercent: pensionNumber,
        studentLoanPlan:
          loan === "none" ? null : (loan as StudentLoanPlanId),
        postgraduateLoanToo:
          loan !== "none" && loan !== "postgraduate" && pgToo,
      }),
    [salaryNumber, taxCode, pensionNumber, loan, pgToo],
  );

  const rows: { label: string; annual: number; negative?: boolean }[] = [
    { label: "Gross salary", annual: result.grossAnnual },
    ...(result.pensionAnnual > 0
      ? [
          {
            label: "Pension contribution (before tax, not before NI)",
            annual: result.pensionAnnual,
            negative: true,
          },
        ]
      : []),
    {
      label: `Income Tax (code ${result.taxCode})`,
      annual: result.incomeTaxAnnual,
      negative: true,
    },
    {
      label: "National Insurance",
      annual: result.employeeNiAnnual,
      negative: true,
    },
    ...(result.studentLoanAnnual > 0
      ? [
          {
            label: "Student loan repayment",
            annual: result.studentLoanAnnual,
            negative: true,
          },
        ]
      : []),
  ];

  return (
    <div className="relative rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm print:border-slate-300 print:shadow-none sm:p-6">
      <div className="grid gap-4 print:hidden sm:grid-cols-2">
        <MoneySlider
          id="thp-salary"
          label="Annual salary (£)"
          value={salary}
          onChange={setSalary}
          min={0}
          max={200000}
          step={500}
          hint="Gross pay for a full year, before tax — the figure on your contract or job offer."
        />

        <div>
          <label htmlFor="thp-code" className={labelClass}>
            Tax code
          </label>
          <input
            id="thp-code"
            type="text"
            autoComplete="off"
            value={taxCode}
            onChange={(e) => setTaxCode(e.target.value)}
            className={inputClass}
          />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            1257L is the standard code for 2026/27. Yours is on your
            payslip — BR, D0 and 0T are worked out at face value too.
          </p>
        </div>

        <div>
          <label htmlFor="thp-pension" className={labelClass}>
            Pension contribution (% of gross pay)
          </label>
          <input
            id="thp-pension"
            type="number"
            inputMode="decimal"
            min="0"
            max="100"
            step="0.5"
            value={pension}
            onChange={(e) => setPension(e.target.value)}
            className={inputClass}
          />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Your own workplace pension percentage (often 5% under
            auto-enrolment), under a net-pay arrangement — it reduces
            your tax, not your National Insurance. Leave at 0 for none.
          </p>
        </div>

        <div>
          <label htmlFor="thp-loan" className={labelClass}>
            Student loan plan
          </label>
          <select
            id="thp-loan"
            value={loan}
            onChange={(e) => setLoan(e.target.value)}
            className={inputClass}
          >
            <option value="none">No student loan</option>
            {STUDENT_LOAN_PLANS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
          </select>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Repayments are 9% of pay above your plan&apos;s threshold
            (6% for the Postgraduate Loan), worked out monthly the way
            payroll does.
          </p>
        </div>

        {loan !== "none" && loan !== "postgraduate" && (
          <div className="sm:col-span-2">
            <label className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={pgToo}
                onChange={(e) => setPgToo(e.target.checked)}
                className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 dark:border-slate-700 accent-brand-700"
              />
              <span>
                I also repay a Postgraduate Loan alongside this plan
              </span>
            </label>
          </div>
        )}
      </div>

      <div className="mt-6 rounded-xl border border-brand-100 dark:border-brand-900 bg-brand-50 dark:bg-brand-900/30 p-5 print:mt-0 print:border-slate-300">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-brand-700 dark:text-brand-300">
          Your result
        </h2>

        {/* Print-only recap of the inputs (the form itself is not printed). */}
        <div className="mt-2 hidden text-sm leading-relaxed text-slate-700 dark:text-slate-300 print:block">
          <p className="font-semibold text-slate-900 dark:text-slate-50">
            Take-home pay calculation — inputs used
          </p>
          <p>
            Salary {gbp.format(salaryNumber)} · tax code {result.taxCode}{" "}
            · pension {pensionNumber}% · student loan{" "}
            {loan === "none" ? "none" : loan}.
          </p>
        </div>

        <p className="mt-2 text-4xl font-bold tracking-tight text-brand-800 dark:text-brand-300">
          {gbp.format(result.netAnnual)}
        </p>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Take-home pay per year — {gbp.format(result.netMonthly)} a
          month, {gbp.format(result.netAnnual / 52)} a week
        </p>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-brand-100 dark:border-brand-900">
                <th className="py-2 pr-3 font-semibold text-slate-700 dark:text-slate-300">
                  Deduction
                </th>
                <th className="py-2 pr-3 font-semibold text-slate-700 dark:text-slate-300">
                  Per year
                </th>
                <th className="py-2 font-semibold text-slate-700 dark:text-slate-300">
                  Per month
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-100 dark:divide-brand-900">
              {rows.map((row) => (
                <tr key={row.label}>
                  <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">
                    {row.label}
                  </td>
                  <td className="py-2 pr-3">
                    {row.negative ? "−" : ""}
                    {gbp.format(row.annual)}
                  </td>
                  <td className="py-2">
                    {row.negative ? "−" : ""}
                    {gbp.format(row.annual / 12)}
                  </td>
                </tr>
              ))}
              <tr>
                <td className="py-2 pr-3 font-semibold text-slate-900 dark:text-slate-50">
                  Take-home pay
                </td>
                <td className="py-2 pr-3 font-semibold text-slate-900 dark:text-slate-50">
                  {gbp.format(result.netAnnual)}
                </td>
                <td className="py-2 font-semibold text-slate-900 dark:text-slate-50">
                  {gbp.format(result.netMonthly)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {!result.taxCodeRecognised && (
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
            That tax code was not recognised, so the standard Personal
            Allowance has been applied — check the code on your payslip
            and try again.
          </p>
        )}

        <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
          You keep{" "}
          {result.grossAnnual > 0
            ? Math.round((result.netAnnual / result.grossAnnual) * 1000) /
              10
            : 0}
          % of your gross pay. The estimate uses the England, Wales and
          Northern Ireland bands — Scotland&apos;s income tax bands are
          different — and spreads pay evenly across the year, so a real
          payslip can differ when pay varies month to month.
        </p>

        <PrintButton />
      </div>
      <StickyResultBar
        label="Take-home pay per month"
        value={gbp.format(result.netMonthly)}
      />
    </div>
  );
}
