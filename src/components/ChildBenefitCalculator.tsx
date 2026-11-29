"use client";

import { useMemo, useState } from "react";
import {
  calculateChildBenefit,
  type PartnerIncome,
} from "@/lib/child-benefit";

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

function PartnerFields({
  title,
  value,
  onChange,
}: {
  title: string;
  value: { income: string; pension: string; giftAid: string };
  onChange: (v: { income: string; pension: string; giftAid: string }) => void;
}) {
  return (
    <fieldset className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-3">
      <legend className="text-sm font-semibold text-slate-900 dark:text-slate-50">
        {title}
      </legend>
      <div>
        <label className={labelClass}>Total income for the year (£)</label>
        <input
          className={inputClass}
          inputMode="decimal"
          value={value.income}
          onChange={(e) => onChange({ ...value, income: e.target.value })}
        />
        <p className={hintClass}>
          Salary, self-employed profit, rent, interest — everything,
          before tax.
        </p>
      </div>
      <div>
        <label className={labelClass}>
          Pension contributions (£, the full amount with tax relief)
        </label>
        <input
          className={inputClass}
          inputMode="decimal"
          value={value.pension}
          onChange={(e) => onChange({ ...value, pension: e.target.value })}
        />
        <p className={hintClass}>
          If £80 goes in from your pocket and the provider adds £20
          tax relief, the full amount is £100 — enter £100.
        </p>
      </div>
      <div>
        <label className={labelClass}>
          Gift Aid donations (£, the full amount with tax added)
        </label>
        <input
          className={inputClass}
          inputMode="decimal"
          value={value.giftAid}
          onChange={(e) => onChange({ ...value, giftAid: e.target.value })}
        />
        <p className={hintClass}>
          A £80 donation with Gift Aid counts as £100 — enter the
          higher figure.
        </p>
      </div>
    </fieldset>
  );
}

export default function ChildBenefitCalculator() {
  const [children, setChildren] = useState("2");
  const [a, setA] = useState({ income: "70000", pension: "0", giftAid: "0" });
  const [b, setB] = useState({ income: "30000", pension: "0", giftAid: "0" });

  const toPartner = (v: { income: string; pension: string; giftAid: string }): PartnerIncome => ({
    income: num(v.income),
    pensionGross: num(v.pension),
    giftAidGross: num(v.giftAid),
  });

  const result = useMemo(
    () => calculateChildBenefit(num(children), toPartner(a), toPartner(b)),
    [children, a, b],
  );

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-4">
        <div>
          <label className={labelClass}>How many children?</label>
          <input
            className={inputClass}
            inputMode="numeric"
            value={children}
            onChange={(e) => setChildren(e.target.value)}
          />
          <p className={hintClass}>
            There is no limit on the number of children you can claim
            for.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <PartnerFields title="Partner 1" value={a} onChange={setA} />
          <PartnerFields title="Partner 2 (leave at 0 if single)" value={b} onChange={setB} />
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-4">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
          Your Child Benefit
        </h2>
        <div className="grid gap-4 sm:grid-cols-4">
          <div>
            <p className="text-sm text-slate-600 dark:text-slate-400">Per week</p>
            <p className="text-xl font-bold text-slate-900 dark:text-slate-50">{fmt(result.weekly)}</p>
          </div>
          <div>
            <p className="text-sm text-slate-600 dark:text-slate-400">Every 4 weeks (how it is paid)</p>
            <p className="text-xl font-bold text-slate-900 dark:text-slate-50">{fmt(result.fourWeekly)}</p>
          </div>
          <div>
            <p className="text-sm text-slate-600 dark:text-slate-400">Per month (year ÷ 12)</p>
            <p className="text-xl font-bold text-slate-900 dark:text-slate-50">{fmt(result.monthly)}</p>
          </div>
          <div>
            <p className="text-sm text-slate-600 dark:text-slate-400">Per year (weekly × 52)</p>
            <p className="text-xl font-bold text-slate-900 dark:text-slate-50">{fmt(result.annual)}</p>
          </div>
        </div>

        <div className="rounded-xl bg-slate-50 dark:bg-slate-800 p-4 space-y-2">
          <p className="text-base text-slate-700 dark:text-slate-300">
            The charge looks at the <strong>higher earner only</strong>.
            Partner 1&apos;s adjusted net income is {fmt(result.aniPartnerA)}{" "}
            and Partner 2&apos;s is {fmt(result.aniPartnerB)}, so the
            figure that counts is {fmt(result.higherAni)} — it does not
            matter who claims the benefit.
          </p>
          {result.chargePercent === 0 ? (
            <p className="text-base font-medium text-slate-900 dark:text-slate-50">
              Neither income is over £60,000, so there is no High Income
              Child Benefit Charge. You keep the full {fmt(result.annual)} a
              year.
            </p>
          ) : (
            <>
              <p className="text-base font-medium text-slate-900 dark:text-slate-50">
                Charge: {result.chargePercent}% of the benefit ={" "}
                {fmt(result.charge)} a year. You keep {fmt(result.kept)}.
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                The higher earner pays the charge through Self Assessment,
                or through their tax code if the charge is £500 or less and
                they apply by 31 January.
              </p>
            </>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800">
                <th className="py-2 pr-3 font-semibold">Your three choices</th>
                <th className="py-2 pr-3 font-semibold">Money in</th>
                <th className="py-2 pr-3 font-semibold">Charge to pay</th>
                <th className="py-2 font-semibold">State Pension credits</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <tr>
                <td className="py-2 pr-3 font-medium">Claim and take the payments</td>
                <td className="py-2 pr-3">{fmt(result.annual)}</td>
                <td className="py-2 pr-3">{fmt(result.charge)}</td>
                <td className="py-2">Protected</td>
              </tr>
              <tr>
                <td className="py-2 pr-3 font-medium">
                  Claim, but stop the payments (opt out of payment only)
                </td>
                <td className="py-2 pr-3">£0</td>
                <td className="py-2 pr-3">£0</td>
                <td className="py-2">Protected</td>
              </tr>
              <tr>
                <td className="py-2 pr-3 font-medium">Do not claim at all</td>
                <td className="py-2 pr-3">£0</td>
                <td className="py-2 pr-3">£0</td>
                <td className="py-2">
                  <strong>Not protected</strong> — the parent at home loses
                  credits
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Claiming — even with the payments stopped — gives the parent who
          is not working, or earning under the limit, National Insurance
          credits towards their State Pension until the youngest child is
          12. That is worth far more than the benefit itself for many
          families, and it is the part people lose by never claiming.
        </p>
      </div>
    </div>
  );
}
