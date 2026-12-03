"use client";

import PrintButton from "@/components/PrintButton";
import StickyResultBar from "@/components/StickyResultBar";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  annuityIncomeFor,
  calculateDrawdown,
  efficientWithdrawal,
  monteCarloDrawdown,
  stressTestDrawdown,
  sustainableWithdrawal,
  ANNUITY_RATES_DATE,
  DRAWDOWN_CONSTANTS,
  type DrawdownInput,
  type MonteCarloResult,
  type TaxFreeMode,
  type TaxRegion,
} from "@/lib/pension-drawdown";

const gbp = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
  maximumFractionDigits: 0,
});

function parseAmount(value: string): number {
  const n = Number(value.replace(/[^0-9.]/g, ""));
  return Number.isFinite(n) ? n : 0;
}

const inputClass =
  "w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2.5 text-base text-slate-900 dark:text-slate-50 shadow-sm transition focus:border-brand-700 focus:outline-none focus:ring-1 focus:ring-brand-700";
const labelClass = "block text-sm font-medium text-slate-700 dark:text-slate-300";

export default function PensionDrawdownCalculator() {
  const [currentAge, setCurrentAge] = useState("60");
  const [pot, setPot] = useState("400000");
  const [cashMode, setCashMode] = useState<"pcls25" | "pclsCustom" | "ufpls">("pcls25");
  const [customCash, setCustomCash] = useState("50000");
  const [withdrawal, setWithdrawal] = useState("12000");
  const [withdrawalPeriod, setWithdrawalPeriod] = useState<"year" | "month">("year");
  const [indexWithdrawals, setIndexWithdrawals] = useState(true);
  const [growth, setGrowth] = useState("5");
  const [charges, setCharges] = useState("0.5");
  const [inflation, setInflation] = useState("2.5");
  const [statePension, setStatePension] = useState(
    String(DRAWDOWN_CONSTANTS.fullNewStatePension),
  );
  const [statePensionAge, setStatePensionAge] = useState("67");
  const [otherIncome, setOtherIncome] = useState("0");
  const [planToAge, setPlanToAge] = useState("95");
  const [taxRegion, setTaxRegion] = useState<TaxRegion>("rUK");
  const [moneyView, setMoneyView] = useState<"real" | "nominal">("real");
  const [simulation, setSimulation] = useState<MonteCarloResult | null>(null);

  const potNumber = parseAmount(pot);
  const taxFreeMode: TaxFreeMode = cashMode === "ufpls" ? "ufpls" : "pcls";
  const taxFreeCashNow =
    cashMode === "pcls25"
      ? Math.min(potNumber * 0.25, DRAWDOWN_CONSTANTS.lumpSumAllowance)
      : cashMode === "pclsCustom"
        ? parseAmount(customCash)
        : 0;
  const annualWithdrawal =
    parseAmount(withdrawal) * (withdrawalPeriod === "month" ? 12 : 1);

  const input: DrawdownInput = useMemo(
    () => ({
      currentAge: parseAmount(currentAge) || 60,
      pot: potNumber,
      taxFreeMode,
      taxFreeCashNow,
      annualWithdrawal,
      indexWithdrawals,
      growthPercent: parseAmount(growth),
      chargesPercent: parseAmount(charges),
      inflationPercent: parseAmount(inflation),
      statePensionAnnual: parseAmount(statePension),
      statePensionAge: parseAmount(statePensionAge) || 67,
      otherIncomeAnnual: parseAmount(otherIncome),
      planToAge: parseAmount(planToAge) || 95,
      taxRegion,
    }),
    [
      currentAge, potNumber, taxFreeMode, taxFreeCashNow, annualWithdrawal,
      indexWithdrawals, growth, charges, inflation, statePension,
      statePensionAge, otherIncome, planToAge, taxRegion,
    ],
  );

  const result = useMemo(() => calculateDrawdown(input), [input]);
  const sustainable = useMemo(() => sustainableWithdrawal(input), [input]);
  const stress = useMemo(() => stressTestDrawdown(input), [input]);
  const efficient = useMemo(() => efficientWithdrawal(input), [input]);

  // The annuity comparison: the money left after the tax-free cash
  // (in UFPLS mode, the standard 25% taken first) swapped for a
  // guaranteed income at today's age.
  const annuityFund =
    taxFreeMode === "pcls" ? potNumber - taxFreeCashNow : potNumber * 0.75;
  const annuityIncome = annuityIncomeFor(annuityFund, input.currentAge);

  const real = moneyView === "real";
  const potLeft = real ? result.potAtPlanAgeReal : result.potAtPlanAge;
  const lifetimeTax = real ? result.totalTaxReal : result.totalTax;
  const totalOut = real ? result.totalWithdrawnReal : result.totalWithdrawn;

  const headline = result.lastsToPlanAge
    ? `Lasts past age ${input.planToAge}`
    : `Runs out at age ${result.depletionAge}`;

  const showEmergencyTax = result.firstYearTaxableWithdrawal > 0;
  const showMpaa =
    result.firstYearTaxableWithdrawal > 0 && input.currentAge < input.statePensionAge;
  const showTooYoung = input.currentAge < 55;

  const outcomeText = (lasts: boolean, depletionAge: number | null) =>
    lasts ? `still lasts past ${input.planToAge}` : `runs out at ${depletionAge}`;

  // What is left at age 90 (today's money) in a stress scenario —
  // the worst-case figure people ask for, not a success percentage.
  const leftAt90 = (res: typeof result): string => {
    if (input.currentAge >= 90) return "you are already past 90 in this plan";
    if (res.depletionAge !== null && res.depletionAge <= 90) {
      return `nothing — the pot runs out at ${res.depletionAge}, so the State Pension${input.otherIncomeAnnual > 0 ? " and your other income" : ""} carries the rest`;
    }
    const row = res.years.find((y) => y.age === 89) ?? res.years[res.years.length - 1];
    if (!row) return "nothing";
    return `${gbp.format(row.potEndReal)} in today's money`;
  };

  const infl = input.inflationPercent / 100;
  const annuityIn20 = annuityIncome / Math.pow(1 + infl, 20);
  const annuityIn30 = annuityIncome / Math.pow(1 + infl, 30);
  const firstYear = result.years[0];

  return (
    <div className="relative rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm print:border-slate-300 print:shadow-none sm:p-6">
      <div className="grid gap-4 print:hidden sm:grid-cols-2">
        <div>
          <label htmlFor="pd-age" className={labelClass}>Your age now</label>
          <input id="pd-age" inputMode="numeric" value={currentAge}
            onChange={(e) => setCurrentAge(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label htmlFor="pd-pot" className={labelClass}>Pension pot (£)</label>
          <input id="pd-pot" inputMode="decimal" value={pot}
            onChange={(e) => setPot(e.target.value)} className={inputClass} />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Defined-contribution pensions only — SIPPs, personal and
            workplace money-purchase pots.
          </p>
        </div>
        <div>
          <label htmlFor="pd-cash" className={labelClass}>How you take the tax-free cash</label>
          <select id="pd-cash" value={cashMode}
            onChange={(e) => setCashMode(e.target.value as "pcls25" | "pclsCustom" | "ufpls")}
            className={inputClass}>
            <option value="pcls25">Lump sum first — 25% ({gbp.format(Math.min(potNumber * 0.25, DRAWDOWN_CONSTANTS.lumpSumAllowance))}), then taxable withdrawals</option>
            <option value="pclsCustom">Lump sum first — a custom amount…</option>
            <option value="ufpls">In slices — 25% of each withdrawal tax-free (UFPLS)</option>
          </select>
          {cashMode === "pclsCustom" && (
            <input inputMode="decimal" value={customCash}
              onChange={(e) => setCustomCash(e.target.value)}
              className={`${inputClass} mt-2`} aria-label="Custom tax-free cash amount" />
          )}
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Tax-free cash is capped at 25% of the pot and at the
            £268,275 Lump Sum Allowance across all your pensions.
          </p>
        </div>
        <div>
          <label htmlFor="pd-withdrawal" className={labelClass}>
            Withdrawal wanted (£, today&apos;s money)
          </label>
          <div className="flex gap-2">
            <input id="pd-withdrawal" inputMode="decimal" value={withdrawal}
              onChange={(e) => setWithdrawal(e.target.value)} className={inputClass} />
            <select aria-label="Withdrawal period" value={withdrawalPeriod}
              onChange={(e) => setWithdrawalPeriod(e.target.value as "year" | "month")}
              className="w-32 shrink-0 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-2 py-2.5 text-base text-slate-900 dark:text-slate-50 shadow-sm">
              <option value="year">per year</option>
              <option value="month">per month</option>
            </select>
          </div>
          <label className="mt-2 flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-300">
            <input type="checkbox" checked={indexWithdrawals}
              onChange={(e) => setIndexWithdrawals(e.target.checked)}
              className="h-4 w-4 rounded border-slate-300" />
            Rise with inflation each year
          </label>
        </div>
        <div>
          <label htmlFor="pd-growth" className={labelClass}>Expected investment growth (% a year)</label>
          <input id="pd-growth" inputMode="decimal" value={growth}
            onChange={(e) => setGrowth(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label htmlFor="pd-charges" className={labelClass}>Annual charges (% of pot a year)</label>
          <input id="pd-charges" inputMode="decimal" value={charges}
            onChange={(e) => setCharges(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label htmlFor="pd-inflation" className={labelClass}>Inflation (% a year)</label>
          <input id="pd-inflation" inputMode="decimal" value={inflation}
            onChange={(e) => setInflation(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label htmlFor="pd-region" className={labelClass}>Where you pay income tax</label>
          <select id="pd-region" value={taxRegion}
            onChange={(e) => setTaxRegion(e.target.value as TaxRegion)}
            className={inputClass}>
            <option value="rUK">England, Wales or Northern Ireland</option>
            <option value="scotland">Scotland (Scottish bands)</option>
          </select>
        </div>
        <div>
          <label htmlFor="pd-sp" className={labelClass}>State Pension per year (£, today&apos;s money)</label>
          <input id="pd-sp" inputMode="decimal" value={statePension}
            onChange={(e) => setStatePension(e.target.value)} className={inputClass} />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Full new State Pension is £12,547.60 a year in 2026/27
            (£241.30 a week). Set 0 if you will not get it.
          </p>
        </div>
        <div>
          <label htmlFor="pd-spa" className={labelClass}>State Pension starts at age</label>
          <input id="pd-spa" inputMode="numeric" value={statePensionAge}
            onChange={(e) => setStatePensionAge(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label htmlFor="pd-other" className={labelClass}>Other income per year (£, today&apos;s money)</label>
          <input id="pd-other" inputMode="decimal" value={otherIncome}
            onChange={(e) => setOtherIncome(e.target.value)} className={inputClass} />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Rent, a defined-benefit pension, part-time work — taxed
            alongside your withdrawals.
          </p>
        </div>
        <div>
          <label htmlFor="pd-plan" className={labelClass}>Plan until age</label>
          <input id="pd-plan" inputMode="numeric" value={planToAge}
            onChange={(e) => setPlanToAge(e.target.value)} className={inputClass} />
        </div>
      </div>

      <div className="mt-6 rounded-xl bg-brand-50 p-4 dark:bg-slate-800/60 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-50">
            {result.lastsToPlanAge
              ? `Your pot lasts past age ${input.planToAge}`
              : `Your pot runs out at age ${result.depletionAge}`}
          </h2>
          <div className="print:hidden" role="group" aria-label="Money view">
            <button type="button" onClick={() => setMoneyView("real")}
              className={`rounded-l-lg px-3 py-1.5 text-sm font-medium ${real ? "bg-brand-700 text-white" : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-700"}`}>
              Today&apos;s money
            </button>
            <button type="button" onClick={() => setMoneyView("nominal")}
              className={`rounded-r-lg px-3 py-1.5 text-sm font-medium ${!real ? "bg-brand-700 text-white" : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-700"}`}>
              Future pounds
            </button>
          </div>
        </div>
        <dl className="mt-3 grid gap-4 sm:grid-cols-3">
          <div>
            <dt className="text-sm text-slate-600 dark:text-slate-300">Left at age {input.planToAge}</dt>
            <dd className="text-2xl font-bold text-slate-900 dark:text-slate-50">
              {gbp.format(potLeft)}
            </dd>
          </div>
          <div>
            <dt className="text-sm text-slate-600 dark:text-slate-300">Total tax paid over the plan</dt>
            <dd className="text-2xl font-bold text-slate-900 dark:text-slate-50">
              {gbp.format(lifetimeTax)}
            </dd>
          </div>
          <div>
            <dt className="text-sm text-slate-600 dark:text-slate-300">Withdrawal that lasts to {input.planToAge}</dt>
            <dd className="text-2xl font-bold text-slate-900 dark:text-slate-50">
              {gbp.format(sustainable)} <span className="text-sm font-medium">a year</span>
            </dd>
          </div>
        </dl>
        <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
          {result.lastsToPlanAge
            ? `What this means: on these figures your pot never runs dry — after age ${input.planToAge} you would still have the State Pension, and anything left in the pot can pass to your family. The risk in this plan is not the average year; it is a bad run of markets early on, which the stress tests below cover.`
            : `What this means: the pot runs dry at ${result.depletionAge}, and from then on your income is the State Pension${input.otherIncomeAnnual > 0 ? " and your other income" : ""} alone. Either lower the withdrawal towards ${gbp.format(sustainable)} a year, or plan on the pot only needing to bridge part of your retirement.`}{" "}
          Total withdrawn {gbp.format(totalOut)}, of which{" "}
          {gbp.format(result.totalTaxFree)} was tax-free. Figures are
          shown in {real ? "today's money — what they would buy now" : "future pounds — the cash amounts of the day"}.
          Tax uses the 2026/27 {taxRegion === "scotland" ? "Scottish" : "England, Wales and Northern Ireland"} bands
          held flat, with your withdrawal taxed on top of the State
          Pension and other income, year by year.
          {firstYear && (
            <>
              {" "}In year one the tax on the plan is{" "}
              {gbp.format(real ? firstYear.taxReal : firstYear.tax)}, and
              the top rate the income reaches is {firstYear.topBandPercent}% —
              the year-by-year table below shows every year&apos;s tax
              and top band.
            </>
          )}
        </p>

        {efficient.grossWithdrawal > 0 && (
          <div className="mt-4 rounded-lg bg-white/70 p-3 dark:bg-slate-900/60">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-50">
              The tax-efficient withdrawal
            </h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              {efficient.includesStatePension
                ? "In a year when your State Pension and other income are already being paid, a gross withdrawal of about "
                : "With no State Pension in the plan, a gross withdrawal of about "}
              <strong>{gbp.format(efficient.grossWithdrawal)}</strong>{" "}
              takes your total income to exactly{" "}
              {gbp.format(efficient.bandLimit)} —{" "}
              {taxRegion === "scotland"
                ? "the top of Scotland's 21% intermediate band. Every pound above it is taxed at 42% instead."
                : "the top of the 20% basic-rate band. Every pound above it is taxed at 40% instead."}
              {taxFreeMode === "ufpls" &&
                " That figure is grossed up because only 75% of a UFPLS withdrawal is taxable, while your Lump Sum Allowance lasts."}{" "}
              It is the single most useful number in drawdown planning:
              withdrawals up to it are taxed as cheaply as your plan
              allows.
            </p>
          </div>
        )}

        {(showEmergencyTax || showMpaa || showTooYoung) && (
          <div className="mt-4 space-y-2 rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900 dark:border-amber-700 dark:bg-amber-950/40 dark:text-amber-200">
            {showTooYoung && (
              <p>
                <strong>Too early to start:</strong> you cannot normally
                take money from a pension before 55 — and the minimum
                age rises to 57 from 6 April 2028. The figures below
                show the plan as if you could start now.
              </p>
            )}
            {showEmergencyTax && (
              <p>
                <strong>Watch the first payment:</strong> your first
                taxable withdrawal is usually taxed on an emergency
                month-1 code, so the provider may deduct far more tax
                than this plan shows for year one. The overpayment is
                reclaimable in-year on form P55, P53Z or P50Z, or after
                the tax year ends.
              </p>
            )}
            {showMpaa && (
              <p>
                <strong>Still paying into a pension?</strong> Taking
                taxable income switches on the Money Purchase Annual
                Allowance: from then on, tax-relieved pension
                contributions are capped at £10,000 a year instead of
                £60,000. Tax-free cash alone does not trigger it.
              </p>
            )}
          </div>
        )}

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg bg-white/70 p-3 dark:bg-slate-900/60">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-50">
              Stress test: markets fall 20% in year one
            </h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              The same plan {outcomeText(stress.fallInYearOne.lastsToPlanAge, stress.fallInYearOne.depletionAge)}.
              A fall at the start does the most damage, because you are
              selling investments to fund withdrawals while prices are down.
              Left at age 90 in this bad case: {leftAt90(stress.fallInYearOne)}.
            </p>
          </div>
          <div className="rounded-lg bg-white/70 p-3 dark:bg-slate-900/60">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-50">
              Stress test: returns 2% lower every year
            </h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              At {Math.max(0, input.growthPercent - 2)}% growth instead of {input.growthPercent}%,
              the plan {outcomeText(stress.lowerReturns.lastsToPlanAge, stress.lowerReturns.depletionAge)}.
              Left at age 90: {leftAt90(stress.lowerReturns)}.
            </p>
          </div>
        </div>

        <div className="mt-4 rounded-lg bg-white/70 p-3 dark:bg-slate-900/60">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-50">
            The same money as an annuity
          </h3>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            After the 25% tax-free cash, {gbp.format(annuityFund)} used
            to buy an annuity at {input.currentAge} would pay about{" "}
            <strong>{gbp.format(annuityIncome)} a year, guaranteed for life</strong>{" "}
            — single life, level payments, from Hargreaves Lansdown&apos;s
            best-buy rates of {ANNUITY_RATES_DATE}. Level means level:
            the payment never rises, so at your {input.inflationPercent}%
            inflation it buys what {gbp.format(annuityIn20)} buys today
            in 20 years, and what {gbp.format(annuityIn30)} buys today
            in 30. Drawdown can beat
            that figure while markets behave, and the pot stays yours;
            the annuity can never run out. Our{" "}
            <Link href="/annuity-calculator"
              className="font-semibold text-brand-700 dark:text-brand-300 underline decoration-brand-300 underline-offset-2 hover:text-brand-800">
              annuity calculator
            </Link>{" "}
            shows what each annuity type pays.
          </p>
        </div>

        <div className="mt-4 print:hidden">
          <button
            type="button"
            onClick={() => setSimulation(monteCarloDrawdown(input))}
            className="rounded-lg bg-brand-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-800"
          >
            Test against 500 market ups and downs
          </button>
          {simulation && (
            <p className="mt-3 text-sm text-slate-700 dark:text-slate-300">
              In <strong>{simulation.lastedCount} of {simulation.runs}</strong>{" "}
              simulated market paths ({simulation.lastedPercent}%) the pot
              still lasted to age {input.planToAge}; the middle path ended
              with {gbp.format(simulation.medianPotAtPlanAge)}. Each year&apos;s
              return was drawn at random around your {growth}% average with a
              10% spread — an illustration of how much luck matters, not a
              probability about the real world.
            </p>
          )}
        </div>

        <div className="mt-4 max-h-96 overflow-auto">
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700">
                <th className="py-2 pr-3 font-semibold">Age</th>
                <th className="py-2 pr-3 font-semibold">Withdrawal</th>
                <th className="py-2 pr-3 font-semibold">Tax-free</th>
                <th className="py-2 pr-3 font-semibold">Tax</th>
                <th className="py-2 pr-3 font-semibold">Top band</th>
                <th className="py-2 font-semibold">Pot at year end</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
              {result.years.map((y) => (
                <tr key={y.age} className={y.shortfall ? "text-red-600 dark:text-red-400" : undefined}>
                  <td className="py-2 pr-3">{y.age}</td>
                  <td className="py-2 pr-3">{gbp.format(real ? y.withdrawalReal : y.withdrawal)}</td>
                  <td className="py-2 pr-3">{gbp.format(real ? y.taxFreeReal : y.taxFreePart)}</td>
                  <td className="py-2 pr-3">{gbp.format(real ? y.taxReal : y.tax)}</td>
                  <td className="py-2 pr-3">{y.topBandPercent}%</td>
                  <td className="py-2">{gbp.format(real ? y.potEndReal : y.potEnd)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <PrintButton />
      </div>
      <StickyResultBar label="Drawdown verdict" value={headline} />
    </div>
  );
}
