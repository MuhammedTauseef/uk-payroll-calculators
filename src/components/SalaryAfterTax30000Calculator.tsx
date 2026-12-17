"use client";

import PrintButton from "@/components/PrintButton";
import StickyResultBar from "@/components/StickyResultBar";
import { SaveResultButtons } from "@/components/SaveResultButtons";

import { useMemo, useState } from "react";
import {
  STUDENT_LOANS,
  calculateSalaryAfterTax,
  type PensionMode,
  type ReliefMethod,
  type SalaryAfterTaxInput,
  type StudentPlan,
  type TaxRegion,
} from "@/lib/salary-after-tax-30000";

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

type Frequency = "year" | "month" | "week" | "hour";

const FREQUENCY_MULTIPLIER: Record<Frequency, number> = {
  year: 1,
  month: 12,
  week: 52,
  hour: 52, // times hours per week, applied separately
};

export default function SalaryAfterTax30000Calculator({
  defaultAmount = "30000",
  salaryLabel = "£30,000",
}: {
  defaultAmount?: string;
  salaryLabel?: string;
} = {}) {
  const [amount, setAmount] = useState(defaultAmount);
  const [frequency, setFrequency] = useState<Frequency>("year");
  const [hoursPerWeek, setHoursPerWeek] = useState("37.5");
  const [region, setRegion] = useState<TaxRegion>("rest-uk");
  const [taxCode, setTaxCode] = useState("1257L");
  const [pensionMode, setPensionMode] = useState<PensionMode>("none");
  const [pensionPercent, setPensionPercent] = useState("5");
  const [reliefMethod, setReliefMethod] =
    useState<ReliefMethod>("relief-at-source");
  const [studentPlan, setStudentPlan] = useState<StudentPlan>("none");
  const [postgraduate, setPostgraduate] = useState(false);
  const [marriage, setMarriage] = useState(false);
  const [blind, setBlind] = useState(false);

  const hours = parseAmount(hoursPerWeek) || 37.5;
  const grossAnnual =
    frequency === "hour"
      ? parseAmount(amount) * hours * 52
      : parseAmount(amount) * FREQUENCY_MULTIPLIER[frequency];

  const input: SalaryAfterTaxInput = {
    grossAnnual,
    region,
    taxCode,
    pensionMode,
    pensionPercent: parseAmount(pensionPercent),
    reliefMethod,
    studentPlan,
    postgraduateLoan: postgraduate,
    marriageAllowance: marriage,
    blindPersonsAllowance: blind,
  };

  const result = useMemo(
    () => calculateSalaryAfterTax(input),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      grossAnnual,
      region,
      taxCode,
      pensionMode,
      pensionPercent,
      reliefMethod,
      studentPlan,
      postgraduate,
      marriage,
      blind,
    ],
  );

  // Comparison strip: the same salary under the other region,
  // with and without the minimum pension, and with each loan.
  const comparisons = useMemo(() => {
    const base: SalaryAfterTaxInput = {
      ...input,
      pensionMode: "none",
      studentPlan: "none",
      postgraduateLoan: false,
    };
    return {
      restUk: calculateSalaryAfterTax({ ...base, region: "rest-uk" }),
      scotland: calculateSalaryAfterTax({ ...base, region: "scotland" }),
      withPension: calculateSalaryAfterTax({
        ...base,
        pensionMode: "auto-minimum",
        reliefMethod: "relief-at-source",
      }),
      plans: (
        Object.keys(STUDENT_LOANS) as Exclude<StudentPlan, "none">[]
      ).map((plan) => ({
        plan,
        label: STUDENT_LOANS[plan].label,
        result: calculateSalaryAfterTax({ ...base, studentPlan: plan }),
      })),
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [grossAnnual, taxCode, marriage, blind]);

  const hourlyNet = hours > 0 ? result.takeHomeAnnual / (hours * 52) : 0;

  return (
    <div className="relative rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm print:border-slate-300 print:shadow-none sm:p-6">
      <div className="grid gap-4 print:hidden sm:grid-cols-2">
        <div>
          <label htmlFor="sat-amount" className={labelClass}>
            Gross pay (£)
          </label>
          <input
            id="sat-amount"
            type="number"
            inputMode="decimal"
            min="0"
            step="100"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className={inputClass}
          />
          <p className={helperClass}>
            Pre-filled at {salaryLabel} a year — the salary this page is
            about. Change it to model your own payslip.
          </p>
        </div>

        <div>
          <label htmlFor="sat-frequency" className={labelClass}>
            Pay frequency
          </label>
          <select
            id="sat-frequency"
            value={frequency}
            onChange={(e) => setFrequency(e.target.value as Frequency)}
            className={inputClass}
          >
            <option value="year">Per year</option>
            <option value="month">Per month</option>
            <option value="week">Per week</option>
            <option value="hour">Per hour</option>
          </select>
          <p className={helperClass}>
            Tax is worked out on the annual equivalent, whichever
            frequency you enter.
          </p>
        </div>

        <div>
          <label htmlFor="sat-hours" className={labelClass}>
            Hours per week
          </label>
          <input
            id="sat-hours"
            type="number"
            inputMode="decimal"
            min="1"
            step="0.5"
            value={hoursPerWeek}
            onChange={(e) => setHoursPerWeek(e.target.value)}
            className={inputClass}
          />
          <p className={helperClass}>
            For the hourly take-home figure. Annual take-home pay
            does not change with hours — only the value of your
            time does.
          </p>
        </div>

        <div>
          <label htmlFor="sat-region" className={labelClass}>
            Where do you pay tax?
          </label>
          <select
            id="sat-region"
            value={region}
            onChange={(e) => setRegion(e.target.value as TaxRegion)}
            className={inputClass}
          >
            <option value="rest-uk">England, Wales &amp; Northern Ireland</option>
            <option value="scotland">Scotland</option>
          </select>
          <p className={helperClass}>
            Scotland sets its own Income Tax bands; the Personal
            Allowance and National Insurance stay UK-wide.
          </p>
        </div>

        <div>
          <label htmlFor="sat-tax-code" className={labelClass}>
            Tax code
          </label>
          <input
            id="sat-tax-code"
            type="text"
            value={taxCode}
            onChange={(e) => setTaxCode(e.target.value)}
            className={inputClass}
            placeholder="1257L"
          />
          <p className={helperClass}>
            1257L is standard (S1257L in Scotland). BR, 0T and
            K-codes are read as allowance changes.
          </p>
        </div>

        <div>
          <label htmlFor="sat-pension" className={labelClass}>
            Workplace pension
          </label>
          <select
            id="sat-pension"
            value={pensionMode}
            onChange={(e) => setPensionMode(e.target.value as PensionMode)}
            className={inputClass}
          >
            <option value="none">No pension</option>
            <option value="auto-minimum">
              Auto-enrolment minimum (5% of qualifying earnings)
            </option>
            <option value="custom-full">Custom % of full salary</option>
            <option value="custom-qualifying">
              Custom % of qualifying earnings
            </option>
          </select>
          <p className={helperClass}>
            Qualifying earnings are pay between £6,240 and £50,270.
            The minimum adds at least 3% from your employer.
          </p>
        </div>

        {(pensionMode === "custom-full" ||
          pensionMode === "custom-qualifying") && (
          <div>
            <label htmlFor="sat-pension-percent" className={labelClass}>
              Your pension contribution (%)
            </label>
            <input
              id="sat-pension-percent"
              type="number"
              inputMode="decimal"
              min="0"
              max="100"
              step="0.5"
              value={pensionPercent}
              onChange={(e) => setPensionPercent(e.target.value)}
              className={inputClass}
            />
            <p className={helperClass}>
              Gross amount going into the pension, including tax
              relief. Employer contributions are not shown for
              custom rates.
            </p>
          </div>
        )}

        {pensionMode !== "none" && (
          <div>
            <label htmlFor="sat-relief" className={labelClass}>
              How is pension tax relief given?
            </label>
            <select
              id="sat-relief"
              value={reliefMethod}
              onChange={(e) => setReliefMethod(e.target.value as ReliefMethod)}
              className={inputClass}
            >
              <option value="relief-at-source">Relief at source</option>
              <option value="net-pay">Net pay arrangement</option>
              <option value="salary-sacrifice">Salary sacrifice</option>
            </select>
            <p className={helperClass}>
              Salary sacrifice also saves National Insurance, so the
              same pension costs less from take-home pay.
            </p>
          </div>
        )}

        <div>
          <label htmlFor="sat-student" className={labelClass}>
            Student loan
          </label>
          <select
            id="sat-student"
            value={studentPlan}
            onChange={(e) => setStudentPlan(e.target.value as StudentPlan)}
            className={inputClass}
          >
            <option value="none">No student loan</option>
            <option value="plan1">Plan 1 — threshold £26,900</option>
            <option value="plan2">Plan 2 — threshold £29,385</option>
            <option value="plan4">Plan 4 (Scotland) — threshold £33,795</option>
            <option value="plan5">Plan 5 — threshold £25,000</option>
          </select>
          <p className={helperClass}>
            Charged at 9% of earnings above the threshold, through
            payroll like tax.
          </p>
        </div>

        <div>
          <label htmlFor="sat-postgraduate" className={labelClass}>
            Postgraduate Loan as well?
          </label>
          <select
            id="sat-postgraduate"
            value={postgraduate ? "yes" : "no"}
            onChange={(e) => setPostgraduate(e.target.value === "yes")}
            className={inputClass}
          >
            <option value="no">No</option>
            <option value="yes">Yes — 6% above £21,000, on top</option>
          </select>
          <p className={helperClass}>
            A Postgraduate Loan stacks on top of an undergraduate
            plan; both come off the same payslip.
          </p>
        </div>

        <div>
          <label htmlFor="sat-marriage" className={labelClass}>
            Marriage Allowance received?
          </label>
          <select
            id="sat-marriage"
            value={marriage ? "yes" : "no"}
            onChange={(e) => setMarriage(e.target.value === "yes")}
            className={inputClass}
          >
            <option value="no">No</option>
            <option value="yes">Yes — +£1,260 allowance</option>
          </select>
          <p className={helperClass}>
            If your spouse or civil partner earns below the
            Personal Allowance and transfers £1,260 to you.
          </p>
        </div>

        <div>
          <label htmlFor="sat-blind" className={labelClass}>
            Blind Person&apos;s Allowance?
          </label>
          <select
            id="sat-blind"
            value={blind ? "yes" : "no"}
            onChange={(e) => setBlind(e.target.value === "yes")}
            className={inputClass}
          >
            <option value="no">No</option>
            <option value="yes">Yes — £3,250 in 2026/27</option>
          </select>
          <p className={helperClass}>
            Added on top of the Personal Allowance for registered
            blind or severely sight-impaired taxpayers.
          </p>
        </div>
      </div>

      <div className="mt-6 rounded-xl border border-brand-100 dark:border-brand-900 bg-brand-50 dark:bg-brand-900/30 p-5 print:mt-0 print:border-slate-300">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-brand-700 dark:text-brand-300">
          Your take-home pay
        </h2>

        <div className="mt-2 hidden text-sm leading-relaxed text-slate-700 dark:text-slate-300 print:block">
          <p className="font-semibold text-slate-900 dark:text-slate-50">
            Salary after tax — inputs used
          </p>
          <p>
            Gross {gbp.format(result.grossAnnual)} a year,{" "}
            {region === "scotland"
              ? "Scotland"
              : "England, Wales & Northern Ireland"}
            , tax code {taxCode || "1257L"}.
          </p>
        </div>

        <p className="mt-2 text-3xl font-bold tracking-tight text-brand-800 dark:text-brand-300">
          {gbp.format(result.takeHomeMonthly)} a month
        </p>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          {gbp.format(result.takeHomeAnnual)} a year take-home from{" "}
          {gbp.format(result.grossAnnual)} gross —{" "}
          {gbp.format(result.takeHomeWeekly)} a week,{" "}
          {gbp.format(result.takeHomeFourWeekly)} every four weeks.
        </p>

        {result.taxCodeUnrecognised && (
          <p className="mt-3 rounded-lg bg-amber-100 dark:bg-amber-900/40 px-3 py-2 text-sm text-amber-900 dark:text-amber-100">
            That tax code was not recognised, so the standard 1257L
            allowance (£12,570) has been used. Check the code on
            your payslip — do not rely on this result until it
            matches.
          </p>
        )}

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <tbody className="divide-y divide-brand-100 dark:divide-brand-900">
              <tr>
                <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">
                  Gross pay
                </td>
                <td className="py-2">{gbp.format(result.grossAnnual)} a year</td>
              </tr>
              <tr>
                <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">
                  Income Tax
                </td>
                <td className="py-2">
                  −{gbp.format(result.incomeTax)} a year (
                  {gbp.format(result.incomeTax / 12)} a month)
                </td>
              </tr>
              <tr>
                <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">
                  Employee National Insurance
                </td>
                <td className="py-2">
                  −{gbp.format(result.nationalInsurance)} a year (
                  {gbp.format(result.nationalInsurance / 12)} a month)
                </td>
              </tr>
              {result.pensionGross > 0 && (
                <tr>
                  <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">
                    Pension into the pot (your share)
                  </td>
                  <td className="py-2">
                    {gbp.format(result.pensionGross)} a year, costing{" "}
                    {gbp.format(result.pensionNetCost)} from take-home
                    pay
                    {result.employerPension > 0 &&
                      `; your employer adds ${gbp.format(result.employerPension)}, ${gbp.format(result.totalPension)} in total`}
                  </td>
                </tr>
              )}
              {result.studentLoan > 0 && (
                <tr>
                  <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">
                    Student loan repayment
                  </td>
                  <td className="py-2">
                    −{gbp.format(result.studentLoan)} a year (
                    {gbp.format(result.studentLoan / 12)} a month on
                    average; payroll rounds per pay period)
                  </td>
                </tr>
              )}
              <tr>
                <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">
                  Take-home pay
                </td>
                <td className="py-2 font-semibold">
                  {gbp.format(result.takeHomeAnnual)} a year ·{" "}
                  {gbp.format(result.takeHomeMonthly)} a month ·{" "}
                  {gbp.format(result.takeHomeWeekly)} a week ·{" "}
                  {gbp.format(result.takeHomeWorkingDay)} a working
                  day · {gbp.format(hourlyNet)} an hour at {hours}{" "}
                  hours a week
                </td>
              </tr>
              <tr>
                <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">
                  Effective tax and NI rate
                </td>
                <td className="py-2">
                  {result.effectiveRatePercent.toFixed(2)}% of gross
                  pay
                </td>
              </tr>
              <tr>
                <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">
                  Marginal rate on the next £1
                </td>
                <td className="py-2">
                  {result.marginalRatePercent.toFixed(0)}% — you keep{" "}
                  {gbp.format(result.keepFromThousandRise)} of a £1,000
                  rise
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="mt-5 text-sm font-semibold text-slate-900 dark:text-slate-50">
          The same salary, other versions
        </h3>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          Monthly take-home at {gbp.format(result.grossAnnual)}{" "}
          gross, standard tax code, one change at a time.
        </p>
        <div className="mt-2 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-brand-100 dark:border-brand-900">
                <th className="py-2 pr-3 font-semibold text-slate-700 dark:text-slate-300">
                  Version
                </th>
                <th className="py-2 font-semibold text-slate-700 dark:text-slate-300">
                  Take-home a month
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-100 dark:divide-brand-900">
              <tr>
                <td className="py-2 pr-3">
                  England, Wales &amp; Northern Ireland, no pension or
                  loan
                </td>
                <td className="py-2">
                  {gbp.format(comparisons.restUk.takeHomeMonthly)}
                </td>
              </tr>
              <tr>
                <td className="py-2 pr-3">Scotland, no pension or loan</td>
                <td className="py-2">
                  {gbp.format(comparisons.scotland.takeHomeMonthly)}
                </td>
              </tr>
              <tr>
                <td className="py-2 pr-3">
                  With the auto-enrolment minimum pension (relief at
                  source)
                </td>
                <td className="py-2">
                  {gbp.format(comparisons.withPension.takeHomeMonthly)}
                </td>
              </tr>
              {comparisons.plans.map(({ plan, label, result: planResult }) => (
                <tr key={plan}>
                  <td className="py-2 pr-3">With a {label} student loan</td>
                  <td className="py-2">
                    {gbp.format(planResult.takeHomeMonthly)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
          <p>
            Figures are annualised. Payroll charges National
            Insurance and student loans per pay period using monthly
            or weekly thresholds, so one payslip can differ by a few
            pence — a difference of pounds points to pension, loan,
            tax code or benefits, not rounding.
          </p>
        </div>

        <SaveResultButtons
          title={`Take-home pay on ${gbp.format(result.grossAnnual)}`}
          filename="take-home-pay-result"
          lines={[
            `Take-home pay: ${gbp.format(result.takeHomeMonthly)} a month (${gbp.format(result.takeHomeAnnual)} a year)`,
            `Gross salary: ${gbp.format(result.grossAnnual)} a year`,
            `Income Tax: ${gbp.format(result.incomeTax)} a year`,
            `National Insurance: ${gbp.format(result.nationalInsurance)} a year`,
            `Take-home a week: ${gbp.format(result.takeHomeWeekly)}`,
            "2026/27 rates, standard tax code unless changed above.",
          ]}
        />
        <PrintButton />
      </div>
      <StickyResultBar
        label="Take-home pay per month"
        value={gbp.format(result.takeHomeMonthly)}
      />
    </div>
  );
}
