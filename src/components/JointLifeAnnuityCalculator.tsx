"use client";

import PrintButton from "@/components/PrintButton";
import StickyResultBar from "@/components/StickyResultBar";
import { SaveResultButtons } from "@/components/SaveResultButtons";

import { useMemo, useState } from "react";
import {
  calculateAnnuityQuote,
  type AnnuityEscalationType,
  type AnnuityGuaranteeYears,
  type SurvivorPercent,
} from "@/lib/annuity-quote";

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

export default function JointLifeAnnuityCalculator() {
  const [pot, setPot] = useState("100000");
  const [taxFree, setTaxFree] = useState("25");
  const [age, setAge] = useState("65");
  const [partnerAge, setPartnerAge] = useState("62");
  const [survivor, setSurvivor] = useState<SurvivorPercent>(50);
  const [escalation, setEscalation] =
    useState<AnnuityEscalationType>("level");
  const [guarantee, setGuarantee] = useState("0");

  const potNumber = parseAmount(pot);
  const taxFreePercent = Math.min(25, Math.max(0, parseAmount(taxFree)));
  const ageNumber = Math.min(85, Math.max(50, Math.floor(parseAmount(age)) || 65));
  const partnerAgeNumber = Math.min(
    95,
    Math.max(40, Math.floor(parseAmount(partnerAge)) || ageNumber - 3),
  );
  const guaranteeYears = (Number(guarantee) || 0) as AnnuityGuaranteeYears;

  const base = {
    pot: potNumber,
    taxFreePercent,
    age: ageNumber,
    escalation,
    guaranteeYears,
    enhanced: false,
    inflationPercent: 3,
    statePensionAnnual: 0,
    otherIncomeAnnual: 0,
    taxRegion: "rUK" as const,
  };

  const result = useMemo(
    () =>
      calculateAnnuityQuote({
        ...base,
        lifeType: "joint",
        partnerAge: partnerAgeNumber,
        survivorPercent: survivor,
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [potNumber, taxFreePercent, ageNumber, partnerAgeNumber, survivor, escalation, guaranteeYears],
  );
  const single = useMemo(
    () => calculateAnnuityQuote({ ...base, lifeType: "single" }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [potNumber, taxFreePercent, ageNumber, escalation, guaranteeYears],
  );

  const survivorAnnual = (result.annualIncome * survivor) / 100;
  const costPerYear = single.annualIncome - result.annualIncome;

  return (
    <div className="relative rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm print:border-slate-300 print:shadow-none sm:p-6">
      <div className="grid gap-4 print:hidden sm:grid-cols-2">
        <div>
          <label htmlFor="joint-pot" className={labelClass}>
            Pension pot (£)
          </label>
          <input
            id="joint-pot"
            type="number"
            inputMode="decimal"
            min="0"
            step="1000"
            value={pot}
            onChange={(e) => setPot(e.target.value)}
            className={inputClass}
          />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            The whole pot, before any tax-free cash comes off.
          </p>
        </div>

        <div>
          <label htmlFor="joint-tax-free" className={labelClass}>
            Tax-free cash taken first (%)
          </label>
          <input
            id="joint-tax-free"
            type="number"
            inputMode="decimal"
            min="0"
            max="25"
            step="1"
            value={taxFree}
            onChange={(e) => setTaxFree(e.target.value)}
            className={inputClass}
          />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Usually 25% — the most that can normally be taken
            tax-free. Only what is left buys the annuity.
          </p>
        </div>

        <div>
          <label htmlFor="joint-age" className={labelClass}>
            Your age at purchase
          </label>
          <input
            id="joint-age"
            type="number"
            inputMode="numeric"
            min="55"
            max="75"
            step="1"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            className={inputClass}
          />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Published rates run from 55 to 75 — the older you buy,
            the higher the income per £100,000.
          </p>
        </div>

        <div>
          <label htmlFor="joint-partner-age" className={labelClass}>
            Partner&apos;s age
          </label>
          <input
            id="joint-partner-age"
            type="number"
            inputMode="numeric"
            min="40"
            max="95"
            step="1"
            value={partnerAge}
            onChange={(e) => setPartnerAge(e.target.value)}
            className={inputClass}
          />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            The published table assumes a partner three years
            younger. A younger partner means a lower starting
            income, because the payments are expected to last
            longer.
          </p>
        </div>

        <div>
          <label htmlFor="joint-survivor" className={labelClass}>
            Income that continues to your partner
          </label>
          <select
            id="joint-survivor"
            value={survivor}
            onChange={(e) =>
              setSurvivor(Number(e.target.value) as SurvivorPercent)
            }
            className={inputClass}
          >
            <option value={50}>50% — half the income continues</option>
            <option value={66}>66% — two-thirds continues</option>
            <option value={100}>100% — the full income continues</option>
          </select>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            The bigger the share that continues, the lower the
            income while you are both alive. 50% is the published
            rate; 66% and 100% are estimates from it, labelled
            below.
          </p>
        </div>

        <div>
          <label htmlFor="joint-escalation" className={labelClass}>
            Do payments rise over time?
          </label>
          <select
            id="joint-escalation"
            value={escalation}
            onChange={(e) =>
              setEscalation(e.target.value as AnnuityEscalationType)
            }
            className={inputClass}
          >
            <option value="level">Level — the same every year</option>
            <option value="esc3">Rising 3% a year</option>
            <option value="rpi">Rising with inflation (RPI)</option>
          </select>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Rising payments start lower — the increase has to be
            paid for out of the early years.
          </p>
        </div>

        <div>
          <label htmlFor="joint-guarantee" className={labelClass}>
            Guarantee period
          </label>
          <select
            id="joint-guarantee"
            value={guarantee}
            onChange={(e) => setGuarantee(e.target.value)}
            className={inputClass}
          >
            <option value="0">None</option>
            <option value="5">5 years</option>
            <option value="10">10 years</option>
          </select>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            If you both die inside the guarantee period, payments
            continue to your estate for the rest of it.
          </p>
        </div>
      </div>

      <div className="mt-6 rounded-xl border border-brand-100 dark:border-brand-900 bg-brand-50 dark:bg-brand-900/30 p-5 print:mt-0 print:border-slate-300">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-brand-700 dark:text-brand-300">
          Your estimate
        </h2>

        <div className="mt-2 hidden text-sm leading-relaxed text-slate-700 dark:text-slate-300 print:block">
          <p className="font-semibold text-slate-900 dark:text-slate-50">
            Joint life annuity estimate — inputs used
          </p>
          <p>
            Pot {gbp.format(potNumber)}, {taxFreePercent}% tax-free
            cash, bought at {ageNumber} with a partner aged{" "}
            {partnerAgeNumber}, {survivor}% continues to the
            survivor,{" "}
            {escalation === "level"
              ? "level payments"
              : escalation === "esc3"
                ? "payments rising 3% a year"
                : "payments rising with RPI"}
            ,{" "}
            {guaranteeYears === 0
              ? "no guarantee"
              : `${guaranteeYears}-year guarantee`}
            .
          </p>
        </div>

        <p className="mt-2 text-3xl font-bold tracking-tight text-brand-800 dark:text-brand-300">
          {gbp.format(result.annualIncome)}
        </p>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Estimated income per year while you are alive —{" "}
          {gbp.format(result.monthlyIncome)} a month. After your
          death, {gbp.format(survivorAnnual)} a year (
          {gbp.format(survivorAnnual / 12)} a month) continues to
          your partner for the rest of their life.
        </p>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <tbody className="divide-y divide-brand-100 dark:divide-brand-900">
              <tr>
                <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">
                  Tax-free cash taken first
                </td>
                <td className="py-2">{gbp.format(result.taxFreeCash)}</td>
              </tr>
              <tr>
                <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">
                  Pot left to buy the annuity
                </td>
                <td className="py-2">{gbp.format(result.purchaseAmount)}</td>
              </tr>
              <tr>
                <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">
                  Rate used (income per £100,000)
                </td>
                <td className="py-2">{gbp.format(result.ratePer100k)}</td>
              </tr>
              <tr>
                <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">
                  Income per year / per month
                </td>
                <td className="py-2">
                  {gbp.format(result.annualIncome)} /{" "}
                  {gbp.format(result.monthlyIncome)}
                </td>
              </tr>
              <tr>
                <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">
                  Survivor income ({survivor}%) per year / per month
                </td>
                <td className="py-2">
                  {gbp.format(survivorAnnual)} /{" "}
                  {gbp.format(survivorAnnual / 12)}
                </td>
              </tr>
              <tr>
                <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">
                  Single-life income on the same pot (nothing for a
                  partner)
                </td>
                <td className="py-2">{gbp.format(single.annualIncome)}</td>
              </tr>
              <tr>
                <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">
                  What the partner protection costs, per year
                </td>
                <td className="py-2">{gbp.format(costPerYear)}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
          <p>
            Priced from Hargreaves Lansdown&apos;s published
            best-buy annuity rates of 26 November 2026 — an
            estimate, not a quote. A real quote depends on the
            provider, both partners&apos; health and your postcode,
            and can be higher or lower. Annuity income is taxed as
            income, like a salary, in the hands of whoever receives
            it.
          </p>
          {result.estimateNotes.map((note) => (
            <p key={note}>{note}</p>
          ))}
        </div>

        <SaveResultButtons
          title="Joint life annuity estimate"
          filename="joint-life-annuity-estimate"
          lines={[
            `Estimated joint life income: ${gbp.format(result.annualIncome)} a year (${gbp.format(result.monthlyIncome)} a month)`,
            `Survivor income (${survivor}%): ${gbp.format(survivorAnnual)} a year (${gbp.format(survivorAnnual / 12)} a month) for the rest of your partner's life`,
            `Pot ${gbp.format(potNumber)}, ${taxFreePercent}% tax-free cash, bought at ${ageNumber}, partner aged ${partnerAgeNumber}, ${escalation === "level" ? "level payments" : escalation === "esc3" ? "payments rising 3% a year" : "payments rising with RPI"}, ${guaranteeYears === 0 ? "no guarantee period" : `${guaranteeYears}-year guarantee`}`,
            `Single-life income on the same pot: ${gbp.format(single.annualIncome)} a year — partner protection costs ${gbp.format(costPerYear)} a year`,
            "Priced from Hargreaves Lansdown best-buy annuity rates, 26 November 2026. Estimate only, not a quote.",
          ]}
        />
        <PrintButton />
      </div>
      <StickyResultBar
        label="Estimated joint life income per year"
        value={gbp.format(result.annualIncome)}
      />
    </div>
  );
}
