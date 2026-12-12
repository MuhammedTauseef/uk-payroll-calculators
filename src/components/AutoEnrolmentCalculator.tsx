"use client";

import PrintButton from "@/components/PrintButton";
import StickyResultBar from "@/components/StickyResultBar";

import { useMemo, useState } from "react";
import {
  BASIS_DETAILS,
  ELIGIBILITY_LABELS,
  calculateAutoEnrolment,
  type AgeBand,
  type ContributionBasis,
  type ReliefMethod,
} from "@/lib/auto-enrolment";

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
const helperClass = "mt-1 text-xs text-slate-500 dark:text-slate-400";

type Frequency = "year" | "month" | "week";

const FREQUENCY_MULTIPLIER: Record<Frequency, number> = {
  year: 1,
  month: 12,
  week: 52,
};

const FREQUENCY_TRIGGER: Record<Frequency, string> = {
  year: "£10,000 a year",
  month: "£833 a month",
  week: "£192 a week",
};

export default function AutoEnrolmentCalculator() {
  const [amount, setAmount] = useState("30000");
  const [frequency, setFrequency] = useState<Frequency>("year");
  const [ageBand, setAgeBand] = useState<AgeBand>("22-to-spa");
  const [basis, setBasis] = useState<ContributionBasis>("qualifying");
  const [employeePercent, setEmployeePercent] = useState("5");
  const [employerPercent, setEmployerPercent] = useState("3");
  const [reliefMethod, setReliefMethod] =
    useState<ReliefMethod>("relief-at-source");
  const [taxRate, setTaxRate] = useState("20");
  const [staffCount, setStaffCount] = useState("1");

  const grossAnnual = parseAmount(amount) * FREQUENCY_MULTIPLIER[frequency];

  const result = useMemo(
    () =>
      calculateAutoEnrolment({
        grossAnnual,
        ageBand,
        basis,
        employeePercent: parseAmount(employeePercent),
        employerPercent: parseAmount(employerPercent),
        reliefMethod,
        taxRatePercent: parseAmount(taxRate),
        staffCount: parseAmount(staffCount),
      }),
    [
      grossAnnual,
      ageBand,
      basis,
      employeePercent,
      employerPercent,
      reliefMethod,
      taxRate,
      staffCount,
    ],
  );

  function handleBasisChange(next: ContributionBasis) {
    setBasis(next);
    // Start from that basis's legal minimum split; either side
    // can be raised above it.
    const detail = BASIS_DETAILS[next];
    setEmployerPercent(String(detail.minEmployerPercent));
    setEmployeePercent(
      String(detail.minTotalPercent - detail.minEmployerPercent),
    );
  }

  const staff = Math.max(1, Math.round(parseAmount(staffCount) || 1));

  return (
    <div className="relative rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm print:border-slate-300 print:shadow-none sm:p-6">
      <div className="grid gap-4 print:hidden sm:grid-cols-2">
        <div>
          <label htmlFor="ae-amount" className={labelClass}>
            Gross pay (£)
          </label>
          <input
            id="ae-amount"
            type="number"
            inputMode="decimal"
            min="0"
            step="100"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className={inputClass}
          />
          <p className={helperClass}>
            Pay with one employer. Each employer assesses you
            separately, so two part-time jobs are checked one at a
            time.
          </p>
        </div>

        <div>
          <label htmlFor="ae-frequency" className={labelClass}>
            Pay frequency
          </label>
          <select
            id="ae-frequency"
            value={frequency}
            onChange={(e) => setFrequency(e.target.value as Frequency)}
            className={inputClass}
          >
            <option value="year">Per year</option>
            <option value="month">Per month</option>
            <option value="week">Per week</option>
          </select>
          <p className={helperClass}>
            The enrolment trigger for this frequency is{" "}
            {FREQUENCY_TRIGGER[frequency]}. Assessment follows the
            pay reference period, not an annual average.
          </p>
        </div>

        <div>
          <label htmlFor="ae-age" className={labelClass}>
            Age
          </label>
          <select
            id="ae-age"
            value={ageBand}
            onChange={(e) => setAgeBand(e.target.value as AgeBand)}
            className={inputClass}
          >
            <option value="under-22">16 to 21</option>
            <option value="22-to-spa">22 to State Pension age</option>
            <option value="spa-to-74">State Pension age to 74</option>
            <option value="75-plus">75 or over</option>
          </select>
          <p className={helperClass}>
            Automatic enrolment covers ages 22 to State Pension
            age. Younger and older workers can opt in or join.
          </p>
        </div>

        <div>
          <label htmlFor="ae-basis" className={labelClass}>
            Contributions are a % of…
          </label>
          <select
            id="ae-basis"
            value={basis}
            onChange={(e) =>
              handleBasisChange(e.target.value as ContributionBasis)
            }
            className={inputClass}
          >
            <option value="qualifying">
              Qualifying earnings (£6,240–£50,270)
            </option>
            <option value="set1">Basic pay — certification Set 1</option>
            <option value="set2">
              Basic pay — certification Set 2 (85% test)
            </option>
            <option value="set3">Total pay — certification Set 3</option>
          </select>
          <p className={helperClass}>
            {BASIS_DETAILS[basis].pensionablePay}. Minimum total{" "}
            {BASIS_DETAILS[basis].minTotalPercent}%, employer at
            least {BASIS_DETAILS[basis].minEmployerPercent}%. Ask
            payroll which basis your scheme uses.
          </p>
        </div>

        <div>
          <label htmlFor="ae-employee" className={labelClass}>
            Your contribution (% incl. tax relief)
          </label>
          <input
            id="ae-employee"
            type="number"
            inputMode="decimal"
            min="0"
            max="100"
            step="0.5"
            value={employeePercent}
            onChange={(e) => setEmployeePercent(e.target.value)}
            className={inputClass}
          />
          <p className={helperClass}>
            At the qualifying-earnings minimum this is 5%: 4% from
            your pay plus 1% tax relief for a basic-rate taxpayer.
          </p>
        </div>

        <div>
          <label htmlFor="ae-employer" className={labelClass}>
            Employer contribution (%)
          </label>
          <input
            id="ae-employer"
            type="number"
            inputMode="decimal"
            min="0"
            max="100"
            step="0.5"
            value={employerPercent}
            onChange={(e) => setEmployerPercent(e.target.value)}
            className={inputClass}
          />
          <p className={helperClass}>
            Many employers pay more than the minimum, or match
            increases. If they pay above the minimum, your share
            can be lower.
          </p>
        </div>

        <div>
          <label htmlFor="ae-relief" className={labelClass}>
            How is tax relief given?
          </label>
          <select
            id="ae-relief"
            value={reliefMethod}
            onChange={(e) => setReliefMethod(e.target.value as ReliefMethod)}
            className={inputClass}
          >
            <option value="relief-at-source">Relief at source</option>
            <option value="net-pay">Net pay arrangement</option>
            <option value="salary-sacrifice">Salary sacrifice</option>
          </select>
          <p className={helperClass}>
            Relief at source adds 20% relief even if you pay no
            Income Tax. Net pay relieves through payroll only.
            Salary sacrifice also saves National Insurance.
          </p>
        </div>

        <div>
          <label htmlFor="ae-tax-rate" className={labelClass}>
            Your Income Tax rate
          </label>
          <select
            id="ae-tax-rate"
            value={taxRate}
            onChange={(e) => setTaxRate(e.target.value)}
            className={inputClass}
          >
            <option value="0">Non-taxpayer (below £12,570)</option>
            <option value="19">Scotland starter rate 19%</option>
            <option value="20">Basic rate 20%</option>
            <option value="21">Scotland intermediate rate 21%</option>
            <option value="40">Higher rate 40%</option>
            <option value="42">Scotland higher rate 42%</option>
            <option value="45">Additional / advanced rate 45%</option>
          </select>
          <p className={helperClass}>
            For the net cost from take-home pay. Higher-rate relief
            under relief at source must be claimed from HMRC.
          </p>
        </div>

        <div>
          <label htmlFor="ae-staff" className={labelClass}>
            Staff at this salary (employers)
          </label>
          <input
            id="ae-staff"
            type="number"
            inputMode="numeric"
            min="1"
            step="1"
            value={staffCount}
            onChange={(e) => setStaffCount(e.target.value)}
            className={inputClass}
          />
          <p className={helperClass}>
            For total employer cost. Employer pension contributions
            do not attract employer National Insurance.
          </p>
        </div>
      </div>

      <div className="mt-6 rounded-xl border border-brand-100 dark:border-brand-900 bg-brand-50 dark:bg-brand-900/30 p-5 print:mt-0 print:border-slate-300">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-brand-700 dark:text-brand-300">
          Your auto-enrolment pension
        </h2>

        <div className="mt-2 hidden text-sm leading-relaxed text-slate-700 dark:text-slate-300 print:block">
          <p className="font-semibold text-slate-900 dark:text-slate-50">
            Auto enrolment — inputs used
          </p>
          <p>
            Gross pay {gbp.format(grossAnnual)} a year,{" "}
            {BASIS_DETAILS[basis].label.toLowerCase()}, employee{" "}
            {employeePercent}%, employer {employerPercent}%.
          </p>
        </div>

        <p className="mt-2 text-3xl font-bold tracking-tight text-brand-800 dark:text-brand-300">
          {gbp.format(result.totalContribution)} a year into the
          pension
        </p>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          {gbp.format(result.totalMonthly)} a month in total —{" "}
          {result.effectiveTotalPercent.toFixed(2)}% of full salary,
          not {employeePercent}% + {employerPercent}% of it.
        </p>

        <p className="mt-3 rounded-lg bg-white dark:bg-slate-900 px-3 py-2 text-sm text-slate-700 dark:text-slate-300">
          {ELIGIBILITY_LABELS[result.eligibility]}
        </p>

        {result.warnings.map((warning) => (
          <p
            key={warning}
            className="mt-3 rounded-lg bg-amber-100 dark:bg-amber-900/40 px-3 py-2 text-sm text-amber-900 dark:text-amber-100"
          >
            {warning}
          </p>
        ))}

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <tbody className="divide-y divide-brand-100 dark:divide-brand-900">
              <tr>
                <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">
                  Qualifying earnings
                </td>
                <td className="py-2">
                  {gbp.format(result.qualifyingEarnings)} a year (pay
                  between £6,240 and £50,270)
                </td>
              </tr>
              <tr>
                <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">
                  Pensionable pay on this basis
                </td>
                <td className="py-2">
                  {gbp.format(result.pensionablePay)} a year
                </td>
              </tr>
              <tr>
                <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">
                  Your contribution into the pot
                </td>
                <td className="py-2">
                  {gbp.format(result.employeeGross)} a year, of which{" "}
                  {gbp.format(result.taxRelief)} is tax relief
                </td>
              </tr>
              <tr>
                <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">
                  Cost from your take-home pay
                </td>
                <td className="py-2">
                  {gbp.format(result.employeeNetCost)} a year (
                  {gbp.format(result.employeeNetMonthly)} a month)
                </td>
              </tr>
              <tr>
                <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">
                  Employer contribution
                </td>
                <td className="py-2">
                  {gbp.format(result.employerContribution)} a year (
                  {gbp.format(result.employerMonthly)} a month) —{" "}
                  {result.effectiveEmployerPercent.toFixed(2)}% of
                  full salary
                </td>
              </tr>
              <tr>
                <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">
                  Total into the pension
                </td>
                <td className="py-2 font-semibold">
                  {gbp.format(result.totalContribution)} a year (
                  {gbp.format(result.totalMonthly)} a month)
                </td>
              </tr>
              <tr>
                <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">
                  If you opted out
                </td>
                <td className="py-2">
                  Take-home pay rises by{" "}
                  {gbp.format(result.optOutRegainAnnual)} a year, and{" "}
                  {gbp.format(result.optOutGiveUpAnnual)} a year stops
                  going into the pension
                </td>
              </tr>
              <tr>
                <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">
                  Salary sacrifice instead
                </td>
                <td className="py-2">
                  Same pension, and you save{" "}
                  {gbp.format(result.employeeNiSaving)} a year of
                  employee National Insurance; your employer saves{" "}
                  {gbp.format(result.employerNiSaving)} a year
                </td>
              </tr>
              {staff > 1 && (
                <tr>
                  <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">
                    Employer cost for {staff} staff
                  </td>
                  <td className="py-2">
                    {gbp.format(result.employerCostAllStaff)} a year
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <h3 className="mt-5 text-sm font-semibold text-slate-900 dark:text-slate-50">
          Minimums on every basis at this salary
        </h3>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          Qualifying earnings against the three certification sets,
          assuming basic pay and total pay both equal gross pay.
          Your basis is highlighted.
        </p>
        <div className="mt-2 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-brand-100 dark:border-brand-900">
                <th className="py-2 pr-3 font-semibold text-slate-700 dark:text-slate-300">
                  Basis
                </th>
                <th className="py-2 pr-3 font-semibold text-slate-700 dark:text-slate-300">
                  Minimum total
                </th>
                <th className="py-2 pr-3 font-semibold text-slate-700 dark:text-slate-300">
                  Total a year
                </th>
                <th className="py-2 font-semibold text-slate-700 dark:text-slate-300">
                  Employer a year
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-100 dark:divide-brand-900">
              {result.certificationRows.map((row) => (
                <tr
                  key={row.basis}
                  className={
                    row.basis === basis
                      ? "bg-brand-100 font-semibold text-slate-900 dark:bg-brand-900/60 dark:text-slate-50"
                      : "text-slate-700 dark:text-slate-300"
                  }
                >
                  <td className="py-2 pr-3">{row.label}</td>
                  <td className="py-2 pr-3">
                    {row.minTotalPercent}% (employer{" "}
                    {row.minEmployerPercent}%)
                  </td>
                  <td className="py-2 pr-3">{gbp.format(row.totalAnnual)}</td>
                  <td className="py-2">{gbp.format(row.employerAnnual)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
          <p>
            Annual figures assume steady pay. Qualifying earnings
            include overtime, bonuses and commission in the period
            they are paid, so a busy month raises that month&apos;s
            contributions up to the period cap.
          </p>
          <p>
            Opting out within one month of enrolment refunds
            contributions already deducted. Your employer must
            re-enrol you roughly every three years if you remain
            eligible, and must not encourage you to opt out.
          </p>
        </div>

        <PrintButton />
      </div>
      <StickyResultBar
        label="Pension per year"
        value={gbp.format(result.totalContribution)}
      />
    </div>
  );
}
