"use client";

import PrintButton from "@/components/PrintButton";
import StickyResultBar from "@/components/StickyResultBar";

import { useMemo, useState } from "react";
import {
  calculateOverpayment,
  type LoanPlan,
  type PensionType,
} from "@/lib/salary-overpayment";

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
function optNum(value: string): number | null {
  return value.trim() === "" ? null : num(value);
}

export default function SalaryOverpaymentCalculator() {
  const [gross, setGross] = useState("1000");
  const [salary, setSalary] = useState("31200");
  const [pensionPercent, setPensionPercent] = useState("5");
  const [pensionType, setPensionType] = useState<PensionType>("net-pay");
  const [loanPlan, setLoanPlan] = useState<LoanPlan>("none");
  const [months, setMonths] = useState("4");
  const [demanded, setDemanded] = useState("1000");
  const [takeHome, setTakeHome] = useState("");
  const [outgoings, setOutgoings] = useState("");
  const [actualTax, setActualTax] = useState("");
  const [actualNi, setActualNi] = useState("");
  const [actualPension, setActualPension] = useState("");
  const [actualLoan, setActualLoan] = useState("");

  const result = useMemo(
    () =>
      calculateOverpayment({
        grossOverpaid: num(gross),
        annualSalary: num(salary),
        pensionPercent: num(pensionPercent),
        pensionType,
        loanPlan,
        months: num(months),
        amountDemanded: optNum(demanded),
        actualTax: optNum(actualTax),
        actualNi: optNum(actualNi),
        actualPension: optNum(actualPension),
        actualLoan: optNum(actualLoan),
      }),
    [gross, salary, pensionPercent, pensionType, loanPlan, months, demanded, actualTax, actualNi, actualPension, actualLoan],
  );

  const spare =
    takeHome.trim() !== "" && outgoings.trim() !== ""
      ? num(takeHome) - num(outgoings)
      : null;
  const affordableMonths =
    spare !== null && spare > 0 && result.netReceived > 0
      ? Math.ceil(result.netReceived / (spare / 2))
      : null;

  const letter = `Dear Payroll,

I am writing about the salary overpayment you notified me of. The gross overpayment is ${gbp.format(result.grossOverpaid)}. On my figures the deductions taken from it were Income Tax ${gbp.format(result.taxTaken)}, National Insurance ${gbp.format(result.niTaken)}, pension ${gbp.format(result.pensionTaken)} and student loan ${gbp.format(result.loanTaken)}, so the net amount I actually received was ${gbp.format(result.netReceived)}.

Please send a written breakdown by pay period showing the gross and net figures, how tax and National Insurance are being corrected with HMRC, and the overpayment policy being applied. Subject to that breakdown, I propose to repay ${gbp.format(result.monthlyInstalment)} a month for ${result.months} months, with a final payment of ${gbp.format(result.finalInstalment)}, clearing ${gbp.format(result.netReceived)} in total with no interest or fees added.

Please confirm the plan in writing before deductions start, including corrected payslips and what happens if my pay changes or my employment ends.

Yours faithfully`;

  return (
    <div className="space-y-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm sm:p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="over-gross" className={labelClass}>Gross amount overpaid (£)</label>
          <input id="over-gross" inputMode="decimal" value={gross} onChange={(e) => setGross(e.target.value)} className={`${inputClass} mt-2`} />
          <p className={helperClass}>The before-tax figure on the payslip or letter.</p>
        </div>
        <div>
          <label htmlFor="over-salary" className={labelClass}>Normal annual gross salary (£)</label>
          <input id="over-salary" inputMode="decimal" value={salary} onChange={(e) => setSalary(e.target.value)} className={`${inputClass} mt-2`} />
          <p className={helperClass}>Your salary before the overpayment. England, Wales and Northern Ireland bands, code 1257L assumed.</p>
        </div>
        <div>
          <label htmlFor="over-pension-type" className={labelClass}>Pension arrangement</label>
          <select id="over-pension-type" value={pensionType} onChange={(e) => setPensionType(e.target.value as PensionType)} className={`${inputClass} mt-2`}>
            <option value="net-pay">Net-pay arrangement</option>
            <option value="salary-sacrifice">Salary sacrifice</option>
            <option value="relief-at-source">Relief at source</option>
            <option value="none">No pension</option>
          </select>
          <p className={helperClass}>NHS Pension Scheme members: enter your tier percentage here, then check against your payslip using the actual deductions below.</p>
        </div>
        <div>
          <label htmlFor="over-pension-pct" className={labelClass}>Pension contribution (%)</label>
          <input id="over-pension-pct" inputMode="decimal" value={pensionPercent} onChange={(e) => setPensionPercent(e.target.value)} className={`${inputClass} mt-2`} />
        </div>
        <div>
          <label htmlFor="over-loan" className={labelClass}>Student loan plan</label>
          <select id="over-loan" value={loanPlan} onChange={(e) => setLoanPlan(e.target.value as LoanPlan)} className={`${inputClass} mt-2`}>
            <option value="none">No student loan</option>
            <option value="plan1">Plan 1</option>
            <option value="plan2">Plan 2</option>
            <option value="plan4">Plan 4</option>
            <option value="plan5">Plan 5</option>
            <option value="postgraduate">Postgraduate Loan</option>
          </select>
        </div>
        <div>
          <label htmlFor="over-months" className={labelClass}>Repay over how many months?</label>
          <input id="over-months" inputMode="numeric" value={months} onChange={(e) => setMonths(e.target.value)} className={`${inputClass} mt-2`} />
        </div>
        <div>
          <label htmlFor="over-demanded" className={labelClass}>Amount payroll is asking you to repay (£, optional)</label>
          <input id="over-demanded" inputMode="decimal" value={demanded} onChange={(e) => setDemanded(e.target.value)} className={`${inputClass} mt-2`} />
          <p className={helperClass}>Powers the checker: is the demand net, gross, or more than gross?</p>
        </div>
        <div>
          <label htmlFor="over-takehome" className={labelClass}>Monthly take-home pay (£, optional)</label>
          <input id="over-takehome" inputMode="decimal" value={takeHome} onChange={(e) => setTakeHome(e.target.value)} className={`${inputClass} mt-2`} />
        </div>
        <div>
          <label htmlFor="over-outgoings" className={labelClass}>Essential monthly outgoings (£, optional)</label>
          <input id="over-outgoings" inputMode="decimal" value={outgoings} onChange={(e) => setOutgoings(e.target.value)} className={`${inputClass} mt-2`} />
          <p className={helperClass}>Rent or mortgage, council tax, utilities, food, travel, childcare and existing debt payments.</p>
        </div>
      </div>

      <details className="rounded-xl border border-slate-200 dark:border-slate-800 p-4">
        <summary className="cursor-pointer text-sm font-medium text-slate-700 dark:text-slate-300">
          Have the payslips? Enter the actual deductions taken from the overpayment (most accurate)
        </summary>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="over-actual-tax" className={labelClass}>Actual Income Tax taken (£)</label>
            <input id="over-actual-tax" inputMode="decimal" value={actualTax} onChange={(e) => setActualTax(e.target.value)} className={`${inputClass} mt-2`} />
          </div>
          <div>
            <label htmlFor="over-actual-ni" className={labelClass}>Actual National Insurance taken (£)</label>
            <input id="over-actual-ni" inputMode="decimal" value={actualNi} onChange={(e) => setActualNi(e.target.value)} className={`${inputClass} mt-2`} />
          </div>
          <div>
            <label htmlFor="over-actual-pension" className={labelClass}>Actual pension taken (£)</label>
            <input id="over-actual-pension" inputMode="decimal" value={actualPension} onChange={(e) => setActualPension(e.target.value)} className={`${inputClass} mt-2`} />
          </div>
          <div>
            <label htmlFor="over-actual-loan" className={labelClass}>Actual student loan taken (£)</label>
            <input id="over-actual-loan" inputMode="decimal" value={actualLoan} onChange={(e) => setActualLoan(e.target.value)} className={`${inputClass} mt-2`} />
          </div>
        </div>
      </details>

      <div aria-live="polite" className="rounded-xl bg-brand-50 dark:bg-slate-800 p-4 text-slate-900 dark:text-slate-50">
        <p className="text-sm font-medium">Net amount you actually received{result.payslipBased ? " (payslip-based)" : ""}</p>
        <p className="mt-1 text-3xl font-bold tracking-tight">{gbp.format(result.netReceived)}</p>
        <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
          <div><dt className="text-slate-500 dark:text-slate-400">Gross overpaid</dt><dd className="font-semibold">{gbp.format(result.grossOverpaid)}</dd></div>
          <div><dt className="text-slate-500 dark:text-slate-400">Income Tax taken from it</dt><dd className="font-semibold">{gbp.format(result.taxTaken)}</dd></div>
          <div><dt className="text-slate-500 dark:text-slate-400">National Insurance taken</dt><dd className="font-semibold">{gbp.format(result.niTaken)}</dd></div>
          <div><dt className="text-slate-500 dark:text-slate-400">Pension taken</dt><dd className="font-semibold">{gbp.format(result.pensionTaken)}</dd></div>
          <div><dt className="text-slate-500 dark:text-slate-400">Student loan taken</dt><dd className="font-semibold">{gbp.format(result.loanTaken)}</dd></div>
          <div>
            <dt className="text-slate-500 dark:text-slate-400">Repayment plan</dt>
            <dd className="font-semibold">
              {gbp.format(result.monthlyInstalment)} a month for {result.months} months
              {result.finalInstalment !== result.monthlyInstalment ? ` (final payment ${gbp.format(result.finalInstalment)})` : ""}
            </dd>
          </div>
        </dl>
        {result.verdict && (
          <p className="mt-4 text-sm leading-relaxed">
            <strong>Amount-demanded check:</strong> {result.verdict}
            {result.demandedDifference !== null && result.demandedDifference !== 0
              ? ` The difference against the net you received is ${gbp.format(Math.abs(result.demandedDifference))}.`
              : ""}
          </p>
        )}
        {spare !== null && (
          <p className="mt-3 text-sm leading-relaxed">
            {spare <= 0
              ? "Your essential outgoings meet or exceed your take-home pay. Offer a token amount you can sustain, explain the hardship with figures, ask for a review date, and consider free debt advice from StepChange or Citizens Advice."
              : `Spare money after essentials is ${gbp.format(spare)} a month. Offering half of it, ${gbp.format(spare / 2)} a month, clears the debt in about ${affordableMonths} months and leaves room for expenses that arrive without warning.`}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="over-letter" className={labelClass}>Copy-ready letter to payroll, filled with your figures</label>
        <textarea id="over-letter" rows={12} readOnly value={letter} className={`${inputClass} mt-2 text-sm`} />
        <p className={helperClass}>Free to copy. Add your name, employee number and the date payroll notified you before sending.</p>
      </div>

      <div className="flex items-end justify-start sm:justify-end">
        <PrintButton />
      </div>

      <StickyResultBar label="Net you actually received" value={gbp.format(result.netReceived)} />
    </div>
  );
}
