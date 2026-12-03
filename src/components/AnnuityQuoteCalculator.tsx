"use client";

import PrintButton from "@/components/PrintButton";
import StickyResultBar from "@/components/StickyResultBar";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  calculateAnnuityQuote,
  ANNUITY_QUOTE_RATES_DATE,
  type AnnuityEscalationType,
  type AnnuityGuaranteeYears,
  type AnnuityLifeType,
  type AnnuityQuoteInput,
  type SurvivorPercent,
  type TaxRegion,
} from "@/lib/annuity-quote";
import { DRAWDOWN_CONSTANTS } from "@/lib/pension-drawdown";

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

export default function AnnuityQuoteCalculator() {
  const [pot, setPot] = useState("200000");
  const [cashMode, setCashMode] = useState<"tf25" | "tfCustom" | "tfNone">("tfNone");
  const [customPercent, setCustomPercent] = useState("10");
  const [age, setAge] = useState("65");
  const [lifeType, setLifeType] = useState<AnnuityLifeType>("single");
  const [partnerAge, setPartnerAge] = useState("62");
  const [survivor, setSurvivor] = useState<SurvivorPercent>(50);
  const [escalation, setEscalation] = useState<AnnuityEscalationType>("level");
  const [guarantee, setGuarantee] = useState<AnnuityGuaranteeYears>(0);
  const [enhanced, setEnhanced] = useState(false);
  const [frequency, setFrequency] = useState<"month" | "year">("month");
  const [inflation, setInflation] = useState("2.5");
  const [statePension, setStatePension] = useState(
    String(DRAWDOWN_CONSTANTS.fullNewStatePension),
  );
  const [otherIncome, setOtherIncome] = useState("0");
  const [taxRegion, setTaxRegion] = useState<TaxRegion>("rUK");

  const potNumber = parseAmount(pot);
  const ageNumber = parseAmount(age) || 65;
  const taxFreePercent =
    cashMode === "tf25"
      ? 25
      : cashMode === "tfCustom"
        ? Math.min(25, parseAmount(customPercent))
        : 0;

  const input: AnnuityQuoteInput = useMemo(
    () => ({
      pot: potNumber,
      taxFreePercent,
      age: ageNumber,
      lifeType,
      partnerAge: lifeType === "joint" ? parseAmount(partnerAge) || ageNumber - 3 : undefined,
      survivorPercent: survivor,
      escalation,
      guaranteeYears: guarantee,
      enhanced,
      inflationPercent: parseAmount(inflation),
      statePensionAnnual: parseAmount(statePension),
      otherIncomeAnnual: parseAmount(otherIncome),
      taxRegion,
    }),
    [
      potNumber, taxFreePercent, ageNumber, lifeType, partnerAge, survivor,
      escalation, guarantee, enhanced, inflation, statePension, otherIncome,
      taxRegion,
    ],
  );

  const result = useMemo(() => calculateAnnuityQuote(input), [input]);

  const headlineAmount =
    frequency === "month" ? result.monthlyIncome : result.annualIncome;
  const headline = `${gbp.format(result.annualIncome)} a year for life`;
  const statePensionNumber = parseAmount(statePension);
  const combinedGuaranteed = result.annualIncome + statePensionNumber;

  // The drawdown alternative on the same purchase amount, on the
  // cautious 3.5–4% framing the comparison guides use — the pot
  // stays invested and inheritable, but the income is not
  // guaranteed and can run out.
  const drawdownLow = result.purchaseAmount * 0.035;
  const drawdownHigh = result.purchaseAmount * 0.04;

  return (
    <div className="relative rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm print:border-slate-300 print:shadow-none sm:p-6">
      <div className="grid gap-4 print:hidden sm:grid-cols-2">
        <div>
          <label htmlFor="aq-pot" className={labelClass}>Pension pot (£)</label>
          <input id="aq-pot" inputMode="decimal" value={pot}
            onChange={(e) => setPot(e.target.value)} className={inputClass} />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            The pot you are thinking of swapping for a guaranteed
            income — one pot or several combined.
          </p>
        </div>
        <div>
          <label htmlFor="aq-cash" className={labelClass}>Tax-free cash first?</label>
          <select id="aq-cash" value={cashMode}
            onChange={(e) => setCashMode(e.target.value as "tf25" | "tfCustom" | "tfNone")}
            className={inputClass}>
            <option value="tfNone">None — annuitise the whole pot</option>
            <option value="tf25">Take 25% tax-free cash first</option>
            <option value="tfCustom">Take a custom percentage…</option>
          </select>
          {cashMode === "tfCustom" && (
            <input inputMode="decimal" value={customPercent}
              onChange={(e) => setCustomPercent(e.target.value)}
              className={`${inputClass} mt-2`} aria-label="Custom tax-free cash percentage" />
          )}
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Up to 25% can normally be taken tax-free, capped at
            £268,275 across all your pensions. Only what is left
            buys the annuity.
          </p>
        </div>
        <div>
          <label htmlFor="aq-age" className={labelClass}>Your age at purchase</label>
          <input id="aq-age" inputMode="numeric" value={age}
            onChange={(e) => setAge(e.target.value)} className={inputClass} />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Age is the biggest single lever on the rate — a year
            older buys noticeably more income.
          </p>
        </div>
        <div>
          <label htmlFor="aq-life" className={labelClass}>Whose life?</label>
          <select id="aq-life" value={lifeType}
            onChange={(e) => setLifeType(e.target.value as AnnuityLifeType)}
            className={inputClass}>
            <option value="single">Single life — pays while I live</option>
            <option value="joint">Joint life — keeps paying my partner after I die</option>
          </select>
        </div>
        {lifeType === "joint" && (
          <>
            <div>
              <label htmlFor="aq-partner-age" className={labelClass}>Partner&apos;s age</label>
              <input id="aq-partner-age" inputMode="numeric" value={partnerAge}
                onChange={(e) => setPartnerAge(e.target.value)} className={inputClass} />
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                The published rates assume a partner three years
                younger; a different gap is allowed for along the
                table&apos;s own age slope.
              </p>
            </div>
            <div>
              <label htmlFor="aq-survivor" className={labelClass}>Partner&apos;s share after your death</label>
              <select id="aq-survivor" value={survivor}
                onChange={(e) => setSurvivor(Number(e.target.value) as SurvivorPercent)}
                className={inputClass}>
                <option value={50}>50% of the income continues</option>
                <option value={100}>100% — the full income continues</option>
              </select>
            </div>
          </>
        )}
        <div>
          <label htmlFor="aq-esc" className={labelClass}>How the income moves</label>
          <select id="aq-esc" value={escalation}
            onChange={(e) => setEscalation(e.target.value as AnnuityEscalationType)}
            className={inputClass}>
            <option value="level">Level — the same amount every year</option>
            <option value="esc3">Rising 3% a year</option>
            <option value="rpi">RPI-linked — rises with inflation</option>
          </select>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Inflation protection starts about a third lower at 65 —
            the trade is a smaller start for an income that keeps
            its buying power.
          </p>
        </div>
        <div>
          <label htmlFor="aq-guarantee" className={labelClass}>Guarantee period</label>
          <select id="aq-guarantee" value={guarantee}
            onChange={(e) => setGuarantee(Number(e.target.value) as AnnuityGuaranteeYears)}
            className={inputClass}>
            <option value={0}>None — income stops at death</option>
            <option value={5}>5 years — paid for 5 years even if you die sooner</option>
            <option value={10}>10 years — paid for 10 years even if you die sooner</option>
          </select>
        </div>
        <div>
          <label htmlFor="aq-freq" className={labelClass}>How you want it paid</label>
          <select id="aq-freq" value={frequency}
            onChange={(e) => setFrequency(e.target.value as "month" | "year")}
            className={inputClass}>
            <option value="month">Monthly (the published rates are monthly in advance)</option>
            <option value="year">Yearly — the same total, once a year</option>
          </select>
        </div>
        <div>
          <label className="flex items-start gap-2 text-sm font-medium text-slate-700 dark:text-slate-300">
            <input type="checkbox" checked={enhanced}
              onChange={(e) => setEnhanced(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-slate-300" />
            <span>
              Smoker or health conditions (enhanced indication)
              <span className="mt-1 block text-xs font-normal text-slate-500 dark:text-slate-400">
                Health and lifestyle can pay more — the table&apos;s
                smoker profile at 65 is quoted about 7% extra. This
                applies that published uplift as an indication; a
                real enhanced quote needs your full health details.
              </span>
            </span>
          </label>
        </div>
        <div>
          <label htmlFor="aq-inflation" className={labelClass}>Inflation (% a year)</label>
          <input id="aq-inflation" inputMode="decimal" value={inflation}
            onChange={(e) => setInflation(e.target.value)} className={inputClass} />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Drives the RPI-linked income and the today&apos;s-money
            figures below.
          </p>
        </div>
        <div>
          <label htmlFor="aq-sp" className={labelClass}>State Pension per year (£)</label>
          <input id="aq-sp" inputMode="decimal" value={statePension}
            onChange={(e) => setStatePension(e.target.value)} className={inputClass} />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Full new State Pension is £12,547.60 a year in 2026/27.
            It is stacked under the annuity income for tax — set 0
            if you will not get it yet.
          </p>
        </div>
        <div>
          <label htmlFor="aq-other" className={labelClass}>Other income per year (£)</label>
          <input id="aq-other" inputMode="decimal" value={otherIncome}
            onChange={(e) => setOtherIncome(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label htmlFor="aq-region" className={labelClass}>Where you pay income tax</label>
          <select id="aq-region" value={taxRegion}
            onChange={(e) => setTaxRegion(e.target.value as TaxRegion)}
            className={inputClass}>
            <option value="rUK">England, Wales or Northern Ireland</option>
            <option value="scotland">Scotland (Scottish bands)</option>
          </select>
        </div>
      </div>

      <div className="mt-6 rounded-xl bg-brand-50 p-4 dark:bg-slate-800/60 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-50">
            Your estimated annuity income
          </h2>
          <span className="text-sm text-slate-600 dark:text-slate-300">
            Best-buy rates of {ANNUITY_QUOTE_RATES_DATE}
          </span>
        </div>
        <dl className="mt-3 grid gap-4 sm:grid-cols-3">
          <div>
            <dt className="text-sm text-slate-600 dark:text-slate-300">
              {frequency === "month" ? "Income per month" : "Income per year"}
            </dt>
            <dd className="text-2xl font-bold text-slate-900 dark:text-slate-50">
              {gbp.format(headlineAmount)}
            </dd>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              {frequency === "month"
                ? `${gbp.format(result.annualIncome)} a year, for life`
                : `${gbp.format(result.monthlyIncome)} a month, for life`}
            </p>
          </div>
          <div>
            <dt className="text-sm text-slate-600 dark:text-slate-300">After tax, per year</dt>
            <dd className="text-2xl font-bold text-slate-900 dark:text-slate-50">
              {gbp.format(result.afterTaxAnnual)}
            </dd>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              {gbp.format(result.taxOnAnnuity)} of tax comes off the
              annuity itself in year one
            </p>
          </div>
          <div>
            <dt className="text-sm text-slate-600 dark:text-slate-300">Effective rate</dt>
            <dd className="text-2xl font-bold text-slate-900 dark:text-slate-50">
              {(result.ratePer100k / 1000).toFixed(2)}%
            </dd>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              {gbp.format(result.ratePer100k)} a year per £100,000 used
            </p>
          </div>
        </dl>
        <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
          What this means: {gbp.format(result.purchaseAmount)} of your{" "}
          {gbp.format(potNumber)} pot
          {result.taxFreeCash > 0 &&
            <> (after {gbp.format(result.taxFreeCash)} of tax-free cash) </>}
          {" "}swaps for an income that cannot run out and cannot fall —
          paid for life
          {lifeType === "joint" &&
            <>, then at {survivor}% to your partner for the rest of their life</>}
          {guarantee > 0 &&
            <>, and guaranteed to be paid for at least {guarantee} years even if you die sooner</>}.
          The tax figure stacks the annuity on top of
          {statePensionNumber > 0
            ? <> your State Pension of {gbp.format(statePensionNumber)}</>
            : <> your other income</>}
          {parseAmount(otherIncome) > 0 &&
            <> and {gbp.format(parseAmount(otherIncome))} of other income</>}
          {" "}at 2026/27 {taxRegion === "scotland" ? "Scottish" : "England, Wales and Northern Ireland"} rates —
          the State Pension alone uses up almost all of the £12,570
          personal allowance, which is why most of the annuity is
          taxed at your marginal rate.
          {statePensionNumber > 0 && (
            <>
              {" "}Guaranteed income in total, State Pension included:{" "}
              <strong>{gbp.format(combinedGuaranteed)} a year</strong>.
            </>
          )}
        </p>

        {result.totalsByAge.length > 0 && (
          <div className="mt-4 rounded-lg bg-white/70 p-3 dark:bg-slate-900/60">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-50">
              What you get back, the longer you live
            </h3>
            <div className="mt-2 grid gap-3 sm:grid-cols-4">
              {result.totalsByAge.map((t) => (
                <div key={t.age}>
                  <div className="text-sm text-slate-600 dark:text-slate-300">By age {t.age}</div>
                  <div className="text-lg font-bold text-slate-900 dark:text-slate-50">
                    {gbp.format(t.total)}
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              {result.breakEvenAge !== null ? (
                <>
                  The payments pass the {gbp.format(result.purchaseAmount)} you
                  paid at about age <strong>{result.breakEvenAge}</strong> —
                  live longer than that and the annuity is ahead on cash
                  terms alone.
                </>
              ) : (
                <>
                  On these options the payments do not pass the{" "}
                  {gbp.format(result.purchaseAmount)} purchase price by age
                  100 — inflation protection and survivor cover are bought
                  with starting income, and this is where the cost shows.
                </>
              )}
              {lifeType === "joint" &&
                " Joint-life totals assume the full income keeps being paid; after the first death it drops to the survivor percentage, so treat them as the ceiling."}
            </p>
          </div>
        )}

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-lg bg-white/70 p-3 dark:bg-slate-900/60">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-50">
              What inflation does to it
            </h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              {escalation === "level" ? (
                <>
                  A level income never rises. At {inflation}% inflation,
                  the {gbp.format(result.annualIncome)} you start with buys
                  what {gbp.format(result.incomeTodayMoneyYear20)} buys
                  today in 20 years, and what{" "}
                  {gbp.format(result.incomeTodayMoneyYear30)} buys today in
                  30 — the quiet cost of the higher starting figure.
                </>
              ) : (
                <>
                  Your income rises
                  {escalation === "esc3" ? " at 3% a year" : " with inflation"},
                  so its buying power holds up far better: in today&apos;s
                  money it is worth about{" "}
                  {gbp.format(result.incomeTodayMoneyYear20)} in 20 years
                  and {gbp.format(result.incomeTodayMoneyYear30)} in 30.
                  The price is the lower start — compare the level figure
                  before deciding.
                </>
              )}
            </p>
          </div>
          <div className="rounded-lg bg-white/70 p-3 dark:bg-slate-900/60">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-50">
              What waiting a year costs
            </h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Buy at {ageNumber + 1} instead of {ageNumber} and, at
              today&apos;s rates, the same money pays about{" "}
              {gbp.format(result.delay.incomeAtOlderAge)} a year —{" "}
              {gbp.format(result.delay.gainPerYear)} more, every year, for
              life. But the year you wait is a year with no annuity
              income at all: {gbp.format(result.delay.incomeForgone)} given
              up to gain {gbp.format(result.delay.gainPerYear)} a year. On
              cash alone the wait takes about{" "}
              {result.delay.gainPerYear > 0
                ? Math.round(result.delay.incomeForgone / result.delay.gainPerYear)
                : "—"}{" "}
              years of the higher rate to pay for itself — before any
              change in the rates themselves, which move weekly.
            </p>
          </div>
        </div>

        <div className="mt-4 rounded-lg bg-white/70 p-3 dark:bg-slate-900/60">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-50">
            The same money left in drawdown
          </h3>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Kept invested instead, {gbp.format(result.purchaseAmount)} on a
            cautious drawdown footing of 3.5–4% supports roughly{" "}
            {gbp.format(drawdownLow)}–{gbp.format(drawdownHigh)} a year —
            less income than the annuity, because the pot stays yours:
            flexible, and what is left can pass to your family. The
            annuity pays more precisely because the money is given up.
            Our{" "}
            <Link href="/pension-drawdown-calculator"
              className="font-semibold text-brand-700 dark:text-brand-300 underline decoration-brand-300 underline-offset-2 hover:text-brand-800">
              pension drawdown calculator
            </Link>{" "}
            runs that side of the comparison year by year, tax included —
            and nothing says you must choose one or the other for the
            whole pot.
          </p>
        </div>

        {result.estimateNotes.length > 0 && (
          <div className="mt-4 rounded-lg border border-slate-300 bg-white/70 p-3 text-sm text-slate-600 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-300">
            <h3 className="font-semibold text-slate-900 dark:text-slate-50">
              Where this estimate goes beyond the published table
            </h3>
            <ul className="mt-1 list-disc space-y-1 pl-5">
              {result.estimateNotes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </div>
        )}

        <PrintButton />
      </div>
      <StickyResultBar label="Annuity estimate" value={headline} />
    </div>
  );
}
