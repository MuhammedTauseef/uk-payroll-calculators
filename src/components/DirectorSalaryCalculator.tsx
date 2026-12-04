"use client";

import MoneySlider from "@/components/MoneySlider";
import ResultActions from "@/components/ResultActions";
import StickyResultBar from "@/components/StickyResultBar";

import { useMemo, useState } from "react";
import {
  calculateDirectorSalary,
  lowerEarningsLimitFor,
  type DirectorRegion,
  type DirectorSalaryResult,
  type DirectorSplit,
  type DirectorTaxYear,
} from "@/lib/director-salary";
import type { StudentLoanPlanId } from "@/lib/student-loan";

function parseAmount(value: string): number {
  const n = Number(value.replace(/[^0-9.]/g, ""));
  return Number.isFinite(n) ? n : 0;
}

function fmtMoney(n: number): string {
  return `£${n.toLocaleString("en-GB", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function fmtWhole(n: number): string {
  return `£${n.toLocaleString("en-GB", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })}`;
}

function fmtRate(rate: number): string {
  return `${(rate * 100).toFixed(2)}%`;
}

const inputClass =
  "w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2.5 text-base text-slate-900 dark:text-slate-50 shadow-sm transition focus:border-brand-700 focus:outline-none focus:ring-1 focus:ring-brand-700";
const labelClass =
  "block text-sm font-medium text-slate-700 dark:text-slate-300";
const thClass =
  "px-4 py-2 font-semibold text-slate-700 dark:text-slate-300";
const tdClass = "px-4 py-2";

const DIVIDEND_BAND_LABELS: Record<string, string> = {
  "personal-allowance": "Covered by the Personal Allowance",
  "dividend-allowance": "Dividend allowance (£500)",
  basic: "Basic rate",
  higher: "Higher rate",
  additional: "Additional rate",
};

const SALARY_BAND_LABELS: Record<string, string> = {
  basic: "Basic rate",
  higher: "Higher rate",
  additional: "Additional rate",
};

type PlanChoice = "none" | StudentLoanPlanId;
type SalaryMode = "auto" | "custom";

function toggleClass(active: boolean): string {
  return active
    ? "rounded-full bg-brand-700 px-4 py-2 text-sm font-semibold text-white"
    : "rounded-full border border-slate-300 dark:border-slate-700 px-4 py-2 text-sm font-semibold text-slate-700 dark:text-slate-300";
}

export default function DirectorSalaryCalculator() {
  const [taxYear, setTaxYear] = useState<DirectorTaxYear>("2026/27");
  const [profit, setProfit] = useState("50000");
  const [salaryMode, setSalaryMode] = useState<SalaryMode>("auto");
  const [customSalary, setCustomSalary] = useState("12570");
  const [otherIncome, setOtherIncome] = useState("0");
  const [ea, setEa] = useState(false);
  const [twoDirectors, setTwoDirectors] = useState(false);
  const [pension, setPension] = useState("0");
  const [plan, setPlan] = useState<PlanChoice>("none");
  const [pgToo, setPgToo] = useState(false);
  const [region, setRegion] = useState<DirectorRegion>("ruk");
  const [associated, setAssociated] = useState("0");

  const reset = () => {
    setTaxYear("2026/27");
    setProfit("50000");
    setSalaryMode("auto");
    setCustomSalary("12570");
    setOtherIncome("0");
    setEa(false);
    setTwoDirectors(false);
    setPension("0");
    setPlan("none");
    setPgToo(false);
    setRegion("ruk");
    setAssociated("0");
  };

  const result: DirectorSalaryResult = useMemo(
    () =>
      calculateDirectorSalary({
        taxYear,
        profit: parseAmount(profit),
        salaryMode,
        customSalary: parseAmount(customSalary),
        otherIncome: parseAmount(otherIncome),
        employmentAllowance: ea,
        directors: twoDirectors ? 2 : 1,
        employerPension: parseAmount(pension),
        undergraduatePlan: plan === "none" ? null : plan,
        hasPostgraduateLoan: pgToo,
        region,
        associatedCompanies: Math.max(
          0,
          Math.floor(parseAmount(associated)) || 0,
        ),
      }),
    [
      taxYear,
      profit,
      salaryMode,
      customSalary,
      otherIncome,
      ea,
      twoDirectors,
      pension,
      plan,
      pgToo,
      region,
      associated,
    ],
  );

  const chosen: DirectorSplit = result.chosen;
  const lel = lowerEarningsLimitFor(taxYear);
  const two = twoDirectors;

  const deltaText =
    result.yearDeltaKeep === 0
      ? `The same split keeps exactly the same in ${result.otherTaxYear} — none of the rates that touch it changed.`
      : result.yearDeltaKeep > 0
        ? `The same split in ${result.otherTaxYear} kept ${fmtMoney(result.yearDeltaKeep)} more — that is what the April 2026 dividend tax rise costs on these figures.`
        : `The same split in ${result.otherTaxYear} kept ${fmtMoney(-result.yearDeltaKeep)} less — on these figures the newer rules work out better.`;

  return (
    <div className="relative rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm print:border-slate-300 print:shadow-none sm:p-6">
      <div className="grid gap-4 print:hidden sm:grid-cols-2">
        <div>
          <span className={labelClass}>Tax year</span>
          <div className="mt-1.5 flex gap-2" role="tablist" aria-label="Tax year">
            <button
              type="button"
              role="tab"
              aria-selected={taxYear === "2026/27"}
              onClick={() => setTaxYear("2026/27")}
              className={toggleClass(taxYear === "2026/27")}
            >
              2026/27
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={taxYear === "2025/26"}
              onClick={() => setTaxYear("2025/26")}
              className={toggleClass(taxYear === "2025/26")}
            >
              2025/26
            </button>
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Dividend rates rose on 6 April 2026 — the year changes the
            answer, and the result below shows what the same split kept
            in the other year.
          </p>
        </div>

        <div>
          <span className={labelClass}>How the salary is chosen</span>
          <div className="mt-1.5 flex gap-2" role="tablist" aria-label="Salary mode">
            <button
              type="button"
              role="tab"
              aria-selected={salaryMode === "auto"}
              onClick={() => setSalaryMode("auto")}
              className={toggleClass(salaryMode === "auto")}
            >
              Find my best salary
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={salaryMode === "custom"}
              onClick={() => setSalaryMode("custom")}
              className={toggleClass(salaryMode === "custom")}
            >
              Use my salary
            </button>
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            The search tests every £250 of salary and keeps the split
            that leaves the most in your pocket.
          </p>
        </div>

        <MoneySlider
          id="ds-profit"
          label="Company profit (£ a year)"
          value={profit}
          onChange={setProfit}
          min={0}
          max={500000}
          step={500}
          hint="Profit BEFORE the directors' pay, employer NI and pension come out — the pot everything is shared from."
        />

        {salaryMode === "custom" && (
          <div>
            <MoneySlider
              id="ds-salary"
              label={`Director's salary${two ? " (each)" : ""} (£ a year)`}
              value={customSalary}
              onChange={setCustomSalary}
              min={0}
              max={150000}
              step={10}
              hint="The three levels directors usually choose between:"
            />
            <div className="mt-2 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setCustomSalary("5000")}
                className={toggleClass(parseAmount(customSalary) === 5000)}
              >
                £5,000 — no employer NI
              </button>
              <button
                type="button"
                onClick={() => setCustomSalary(String(lel))}
                className={toggleClass(parseAmount(customSalary) === lel)}
              >
                {fmtWhole(lel)} — protects the State Pension year
              </button>
              <button
                type="button"
                onClick={() => setCustomSalary("12570")}
                className={toggleClass(parseAmount(customSalary) === 12570)}
              >
                £12,570 — the full Personal Allowance
              </button>
            </div>
          </div>
        )}

        <div>
          <label htmlFor="ds-other" className={labelClass}>
            Other income{two ? " (each of you)" : ""} (£ a year)
          </label>
          <input
            id="ds-other"
            type="number"
            inputMode="decimal"
            min={0}
            step={100}
            value={otherIncome}
            onChange={(e) => setOtherIncome(e.target.value)}
            className={inputClass}
          />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            A PAYE job, rental profit, a pension — anything else taxed
            as income. It uses your Personal Allowance and bands first,
            which can move the best salary, and it stacks underneath
            the dividends. Leave at 0 if there is none.
          </p>
        </div>

        <div>
          <label htmlFor="ds-pension" className={labelClass}>
            Company pension contributions (£ a year)
          </label>
          <input
            id="ds-pension"
            type="number"
            inputMode="decimal"
            min={0}
            step={100}
            value={pension}
            onChange={(e) => setPension(e.target.value)}
            className={inputClass}
          />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Employer contributions the company pays into a pension
            before Corporation Tax. They come off the profit like the
            salary does, but carry no NI and no tax on the way in.
          </p>
        </div>

        <div>
          <label htmlFor="ds-plan" className={labelClass}>
            Student loan plan
          </label>
          <select
            id="ds-plan"
            value={plan}
            onChange={(e) => setPlan(e.target.value as PlanChoice)}
            className={inputClass}
          >
            <option value="none">No student loan</option>
            <option value="plan1">Plan 1</option>
            <option value="plan2">Plan 2</option>
            <option value="plan4">Plan 4</option>
            {taxYear === "2026/27" && <option value="plan5">Plan 5</option>}
          </select>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Repayments are worked out on your TOTAL income — salary
            plus dividends — over the plan threshold, the Self
            Assessment basis. PAYE never touches the dividends, which
            is why the bill surprises directors.
          </p>
          <label className="mt-2 flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
            <input
              type="checkbox"
              checked={pgToo}
              onChange={(e) => setPgToo(e.target.checked)}
              className="h-4 w-4 accent-brand-700"
            />
            I also have a Postgraduate Loan
          </label>
        </div>

        <div>
          <span className={labelClass}>Where you pay tax</span>
          <div className="mt-1.5 flex gap-2" role="tablist" aria-label="Tax region">
            <button
              type="button"
              role="tab"
              aria-selected={region === "ruk"}
              onClick={() => setRegion("ruk")}
              className={toggleClass(region === "ruk")}
            >
              England, Wales &amp; NI
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={region === "scotland"}
              onClick={() => setRegion("scotland")}
              className={toggleClass(region === "scotland")}
            >
              Scotland
            </button>
          </div>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Scotland sets its own bands on the salary. Dividend tax and
            National Insurance are the same everywhere in the UK.
          </p>
        </div>

        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300">
            <input
              type="checkbox"
              checked={twoDirectors}
              onChange={(e) => {
                setTwoDirectors(e.target.checked);
                setEa(e.target.checked);
              }}
              className="h-4 w-4 accent-brand-700"
            />
            Two directors share this profit
          </label>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            The profit is split evenly: the same salary each, half the
            dividends each, two Personal Allowances and two £500
            dividend allowances.
          </p>
          <label className="mt-3 flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300">
            <input
              type="checkbox"
              checked={ea}
              onChange={(e) => setEa(e.target.checked)}
              className="h-4 w-4 accent-brand-700"
            />
            The company can claim the Employment Allowance (£10,500)
          </label>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Only if someone else is paid £5,000 or more on this
            payroll — a company whose only employee over the
            threshold is a director cannot claim it. With two
            directors on the payroll it usually can.
          </p>
        </div>

        <div>
          <label htmlFor="ds-associated" className={labelClass}>
            Associated companies (other companies under the same control)
          </label>
          <input
            id="ds-associated"
            type="number"
            inputMode="numeric"
            min={0}
            step={1}
            value={associated}
            onChange={(e) => setAssociated(e.target.value)}
            className={inputClass}
          />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            The £50,000 and £250,000 Corporation Tax limits are divided
            by the number of associated companies plus this one. Leave
            at 0 for a standalone company.
          </p>
        </div>
      </div>

      <p className="mt-4 text-xs leading-relaxed text-slate-500 dark:text-slate-400 print:hidden">
        Private by design: everything is worked out in your browser.
        Nothing you type here is sent to a server, stored or tracked.{" "}
        {taxYear} rules; directors&apos; National Insurance is charged
        on an annual earnings period, and monthly figures are the
        annual figures divided by twelve for budgeting.
      </p>

      <div className="mt-6 rounded-xl border border-brand-100 dark:border-brand-900 bg-brand-50 dark:bg-brand-900/30 p-5 print:mt-0 print:border-slate-300">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-brand-700 dark:text-brand-300">
          You keep
        </h2>

        <div className="mt-2 hidden text-sm leading-relaxed text-slate-700 dark:text-slate-300 print:block">
          <p className="font-semibold text-slate-900 dark:text-slate-50">
            Director salary calculation — inputs used
          </p>
          <p>
            Company profit: {fmtMoney(result.profit)} · Tax year:{" "}
            {taxYear} · Salary{two ? " (each)" : ""}:{" "}
            {fmtMoney(chosen.salaryPerDirector)} ·{" "}
            {two ? "Two directors" : "One director"} ·{" "}
            {region === "scotland" ? "Scotland" : "England, Wales & NI"}.
          </p>
        </div>

        <p className="mt-2 text-4xl font-bold tracking-tight text-brand-800 dark:text-brand-300">
          {fmtMoney(chosen.keep)}
          <span className="text-base font-medium text-slate-600 dark:text-slate-300">
            {" "}
            a year — {fmtMoney(chosen.keepMonthly)} a month
          </span>
        </p>
        <p className="mt-2 max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          From {fmtMoney(result.profit)} of company profit: a salary of{" "}
          {fmtMoney(chosen.salaryPerDirector)}
          {two ? " each" : ""} ({fmtMoney(chosen.salaryMonthly)} a
          month) plus dividends of {fmtMoney(chosen.dividendsTotal)}
          {two
            ? ` — ${fmtMoney(chosen.dividendsPerDirector)} each`
            : ""}
          {chosen.employerPension > 0
            ? `, and ${fmtMoney(chosen.employerPension)} into a pension, making ${fmtMoney(chosen.totalValue)} of total value`
            : ""}
          . Total tax and National Insurance of{" "}
          {fmtMoney(chosen.totalTax)} — an effective rate of{" "}
          {chosen.effectiveRatePercent.toFixed(2)}% of the profit.
        </p>

        {salaryMode === "auto" ? (
          <p className="mt-2 max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
            {result.evaluatedCount} salary points were tested against
            this profit; {fmtMoney(result.best.salaryPerDirector)} kept
            the most. The table below shows the named levels side by
            side so you can see what the choice is worth.
          </p>
        ) : result.chosenIsBest ? (
          <p className="mt-2 max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
            Your salary is also the best the search can find on this
            profit — {result.evaluatedCount} salary points were tested.
          </p>
        ) : (
          <p className="mt-2 max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
            The search found a better split: a salary of{" "}
            {fmtMoney(result.best.salaryPerDirector)} keeps{" "}
            {fmtMoney(result.best.keep)} —{" "}
            {fmtMoney(result.best.keep - chosen.keep)} more a year than
            the salary you entered.
          </p>
        )}

        <p className="mt-2 max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          {deltaText}
        </p>

        {chosen.belowLel && (
          <div className="mt-4 rounded-lg border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-900/30 p-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            <p>
              <strong>State Pension warning:</strong> a salary of{" "}
              {fmtMoney(chosen.salaryPerDirector)} is below the{" "}
              {fmtWhole(lel)} Lower Earnings Limit for {taxYear}, so
              this year does not count as a qualifying year for the
              State Pension — and dividends never count. Raising the
              salary to {fmtWhole(lel)} protects the year.
            </p>
          </div>
        )}
        {!chosen.affordable && (
          <div className="mt-4 rounded-lg border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-900/30 p-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            <p>
              <strong>More than this profit can pay:</strong> the
              salary, the employer NI on it and the pension together
              come to more than {fmtMoney(result.profit)}, so there is
              nothing left for dividends in these figures. A real
              company cannot pay a salary it does not have the profit
              (or reserves) to cover.
            </p>
          </div>
        )}
        {chosen.inTaperZone && (
          <div className="mt-4 rounded-lg border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-900/30 p-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            <p>
              <strong>£100,000 warning:</strong> total income is over
              £100,000, so the Personal Allowance is being withdrawn —
              £1 of it for every £2 over the line. A company pension
              contribution that brings the profit extraction down, or
              leaving profit in the company, is the usual way this
              picture changes.
            </p>
          </div>
        )}

        <h3 className="mt-5 text-sm font-semibold text-slate-900 dark:text-slate-50 print:hidden">
          The named salary levels, side by side
          {two ? " (salary is each director's; money is the household total)" : ""}
        </h3>
        <div className="mt-2 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 print:hidden">
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Salary{two ? " (each)" : ""}</th>
                <th className={thClass}>Employer NI</th>
                <th className={thClass}>Corporation Tax</th>
                <th className={thClass}>Dividends</th>
                <th className={thClass}>Personal tax &amp; NI</th>
                <th className={thClass}>Student loan</th>
                <th className={thClass}>You keep</th>
                <th className={thClass}>vs best</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {result.comparison.map((row) => {
                const isBest =
                  row.affordable &&
                  Math.abs(row.salaryPerDirector - result.best.salaryPerDirector) <
                    0.005 && Math.abs(row.keep - result.best.keep) < 0.005;
                const isChosen =
                  Math.abs(row.salaryPerDirector - chosen.salaryPerDirector) <
                  0.005;
                return (
                  <tr
                    key={row.salaryPerDirector}
                    className={
                      isChosen
                        ? "font-semibold text-slate-900 dark:text-slate-50"
                        : undefined
                    }
                  >
                    <td className={tdClass}>
                      {fmtMoney(row.salaryPerDirector)}
                      {isBest ? " — best" : ""}
                      {isChosen && !isBest ? " — yours" : ""}
                      {row.belowLel ? (
                        <span className="block text-xs font-normal text-amber-700 dark:text-amber-400">
                          Loses the State Pension year
                        </span>
                      ) : null}
                      {!row.affordable ? (
                        <span className="block text-xs font-normal text-amber-700 dark:text-amber-400">
                          More than this profit can pay
                        </span>
                      ) : null}
                    </td>
                    <td className={tdClass}>{fmtMoney(row.employerNi)}</td>
                    <td className={tdClass}>{fmtMoney(row.corporationTax)}</td>
                    <td className={tdClass}>{fmtMoney(row.dividendsTotal)}</td>
                    <td className={tdClass}>
                      {fmtMoney(
                        (row.extractionTaxPerDirector +
                          row.personal.employeeNi) *
                          row.directors,
                      )}
                    </td>
                    <td className={tdClass}>
                      {fmtMoney(row.extractionLoanPerDirector * row.directors)}
                    </td>
                    <td className={tdClass}>
                      {row.affordable ? fmtMoney(row.keep) : "—"}
                    </td>
                    <td className={tdClass}>
                      {!row.affordable ||
                      row.keep >= result.best.keep - 0.005
                        ? "—"
                        : `−${fmtMoney(result.best.keep - row.keep)}`}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="mt-5 print:hidden">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-50">
            The company side — where the profit goes
          </h3>
          <div className="mt-2 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
            <table className="w-full text-left text-sm table-stack">
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                <tr>
                  <td className={tdClass}>Company profit</td>
                  <td className={tdClass}>{fmtMoney(result.profit)}</td>
                </tr>
                <tr>
                  <td className={tdClass}>
                    Salary{two ? ` (${chosen.directors} × ${fmtMoney(chosen.salaryPerDirector)})` : ""}
                  </td>
                  <td className={tdClass}>
                    −{fmtMoney(chosen.salaryPerDirector * chosen.directors)}
                  </td>
                </tr>
                <tr>
                  <td className={tdClass}>
                    Employer National Insurance
                    {chosen.employmentAllowanceUsed > 0
                      ? ` (after ${fmtMoney(chosen.employmentAllowanceUsed)} of Employment Allowance)`
                      : ""}
                  </td>
                  <td className={tdClass}>−{fmtMoney(chosen.employerNi)}</td>
                </tr>
                {chosen.employerPension > 0 && (
                  <tr>
                    <td className={tdClass}>Employer pension contributions</td>
                    <td className={tdClass}>−{fmtMoney(chosen.employerPension)}</td>
                  </tr>
                )}
                <tr>
                  <td className={`${tdClass} font-semibold`}>Taxable profit</td>
                  <td className={`${tdClass} font-semibold`}>
                    {fmtMoney(chosen.taxableProfit)}
                  </td>
                </tr>
                <tr>
                  <td className={tdClass}>
                    Corporation Tax
                    {chosen.corporationTaxRegime === "marginal"
                      ? ` (25% less Marginal Relief of ${fmtMoney(chosen.marginalRelief)})`
                      : chosen.corporationTaxRegime === "small"
                        ? " (19% small profits rate)"
                        : " (25% main rate)"}
                  </td>
                  <td className={tdClass}>−{fmtMoney(chosen.corporationTax)}</td>
                </tr>
                <tr>
                  <td className={`${tdClass} font-semibold`}>
                    Paid out as dividends{two ? ` (${fmtMoney(chosen.dividendsPerDirector)} each)` : ""}
                  </td>
                  <td className={`${tdClass} font-semibold`}>
                    {fmtMoney(chosen.dividendsTotal)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3 className="mt-4 text-sm font-semibold text-slate-900 dark:text-slate-50">
            The personal side{two ? " — for each director" : ""} — every slice, in the order HMRC stacks it
          </h3>
          <div className="mt-2 overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
            <table className="w-full text-left text-sm table-stack">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                  <th className={thClass}>Slice</th>
                  <th className={thClass}>Amount</th>
                  <th className={thClass}>Rate</th>
                  <th className={thClass}>Tax</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {chosen.personal.slices.map((s, i) => (
                  <tr key={`${s.kind}-${s.band}-${i}`}>
                    <td className={tdClass}>
                      {s.kind === "salary"
                        ? `Salary & other income — ${region === "scotland" ? s.band : (SALARY_BAND_LABELS[s.band] ?? s.band)}`
                        : `Dividends — ${DIVIDEND_BAND_LABELS[s.band] ?? s.band}`}
                    </td>
                    <td className={tdClass}>{fmtMoney(s.amount)}</td>
                    <td className={tdClass}>{fmtRate(s.rate)}</td>
                    <td className={tdClass}>{fmtMoney(s.tax)}</td>
                  </tr>
                ))}
                <tr>
                  <td className={`${tdClass} font-semibold`}>Total Income Tax</td>
                  <td className={tdClass}></td>
                  <td className={tdClass}></td>
                  <td className={`${tdClass} font-semibold`}>
                    {fmtMoney(
                      chosen.personal.incomeTax + chosen.personal.dividendTax,
                    )}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <dl className="mt-4 space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            <div>
              <dt className="inline font-medium">Employee National Insurance: </dt>
              <dd className="inline">
                <strong>{fmtMoney(chosen.personal.employeeNi)}</strong>
                {two ? " each" : ""} — charged on the salary only.
                Dividends never carry National Insurance.
              </dd>
            </div>
            {chosen.personal.studentLoan > 0 && (
              <div>
                <dt className="inline font-medium">Student loan: </dt>
                <dd className="inline">
                  <strong>{fmtMoney(chosen.personal.studentLoan)}</strong>
                  {two ? " each" : ""} — charged on the total income,
                  dividends included, through Self Assessment.
                </dd>
              </div>
            )}
            <div>
              <dt className="inline font-medium">
                Set aside for Self Assessment:{" "}
              </dt>
              <dd className="inline">
                <strong>{fmtMoney(chosen.setAsideMonthly)} a month</strong>{" "}
                ({fmtMoney(chosen.setAsideAnnual)} a year) — the dividend
                tax and student loan are not taken through PAYE, so this
                is the amount to keep back for the January bill.
              </dd>
            </div>
          </dl>

          <h3 className="mt-4 text-sm font-semibold text-slate-900 dark:text-slate-50">
            The assumptions behind those numbers
          </h3>
          <ul className="mt-1 list-disc space-y-1 pl-5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            <li>
              One company, a 12-month accounting period aligned to the
              tax year you picked, and all after-tax profit paid out as
              dividends in the same year. A period that straddles
              1 April is time-apportioned in real life.
            </li>
            <li>
              Personal Allowance £12,570, withdrawn by £1 for every £2
              of total income over £100,000 (gone at £125,140).
              Dividend allowance £500 at 0%, inside the bands.
            </li>
            <li>
              Employer NI 15% on salary over £5,000; employee NI 0% to
              £12,570, 8% to £50,270, 2% above. Both are the same in
              2025/26 and 2026/27 — what changed in April 2026 is the
              dividend rates.
            </li>
            <li>
              Corporation Tax 19% to the small profits limit, 25% above
              the main rate limit, Marginal Relief between — the limits
              divided by your associated companies plus one.
            </li>
            {parseAmount(otherIncome) > 0 && (
              <li>
                Your other income is taxed first, underneath the
                extraction: the &ldquo;you keep&rdquo; figure charges
                the salary and dividends only with the extra tax they
                cause on top of it.
              </li>
            )}
            {two && (
              <li>
                Both directors are modelled identically — same salary,
                same share of dividends, same other income and the same
                student loan position.
              </li>
            )}
          </ul>
        </div>

        <ResultActions
          image={{
            title: "Director Salary & Dividend Calculator",
            headline: fmtMoney(chosen.keep),
            headlineNote: `Kept from ${fmtWhole(result.profit)} of company profit, ${taxYear}`,
            rows: [
              {
                label: two ? "Salary (each)" : "Salary",
                value: fmtMoney(chosen.salaryPerDirector),
              },
              { label: "Employer NI", value: fmtMoney(chosen.employerNi) },
              {
                label: "Corporation Tax",
                value: fmtMoney(chosen.corporationTax),
              },
              { label: "Dividends", value: fmtMoney(chosen.dividendsTotal) },
              { label: "Total tax & NI", value: fmtMoney(chosen.totalTax) },
              {
                label: "Set aside a month",
                value: fmtMoney(chosen.setAsideMonthly),
              },
            ],
            fileName: "payrollcalc-director-salary-result.png",
          }}
          onReset={reset}
        />
      </div>
      <StickyResultBar
        label="Take-home a month"
        value={fmtMoney(chosen.keepMonthly)}
      />
    </div>
  );
}
