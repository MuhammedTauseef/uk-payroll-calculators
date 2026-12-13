"use client";

import PrintButton from "@/components/PrintButton";
import StickyResultBar from "@/components/StickyResultBar";

import { useMemo, useState } from "react";
import {
  calculateReferencePeriod,
  dailyRate,
  holidayPayForWeeks,
  monthlyToWeekly,
  parseWeeklyPay,
  rolledUpHolidayPay,
} from "@/lib/holiday-pay-52-week";

const gbp = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
});

const inputClass =
  "w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2.5 text-base text-slate-900 dark:text-slate-50 shadow-sm transition focus:border-brand-700 focus:outline-none focus:ring-1 focus:ring-brand-700";
const labelClass = "block text-sm font-medium text-slate-700 dark:text-slate-300";
const helperClass = "mt-1 text-xs text-slate-500 dark:text-slate-400";
const buttonClass =
  "rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 shadow-sm transition hover:border-brand-700 hover:text-brand-700 dark:hover:text-brand-300";

// Illustrative starter data: 52 paid weeks with two nil-pay weeks
// and one SSP-only week mixed in, most recent week first.
const SAMPLE = [
  "412.50", "388.00", "0", "395.25", "430.00", "401.75", "ssp",
  "376.50", "419.00", "405.50", "0", "392.25",
  ...Array.from({ length: 43 }, (_, i) =>
    (380 + ((i * 37) % 70)).toFixed(2),
  ),
].join("\n");

function num(value: string): number {
  const n = Number(value.replace(/[^0-9.]/g, ""));
  return Number.isFinite(n) ? n : 0;
}

export default function HolidayPay52WeekCalculator() {
  const [payText, setPayText] = useState(SAMPLE);
  const [holidayWeeks, setHolidayWeeks] = useState("1");
  const [daysPerWeek, setDaysPerWeek] = useState("5");
  const [monthlyPay, setMonthlyPay] = useState("1800");

  const result = useMemo(
    () => calculateReferencePeriod(parseWeeklyPay(payText)),
    [payText],
  );
  const weeks = num(holidayWeeks);
  const holidayPay = holidayPayForWeeks(result.averageWeeklyPay, weeks);
  const perDay = dailyRate(result.averageWeeklyPay, num(daysPerWeek));
  const monthlyWeekly = monthlyToWeekly(num(monthlyPay));
  const rolledUp = rolledUpHolidayPay(num(monthlyPay));

  return (
    <div className="space-y-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm sm:p-6">
      <div>
        <label htmlFor="weekly-pay" className={labelClass}>
          Weekly gross pay, most recent week first (one week per line)
        </label>
        <textarea
          id="weekly-pay"
          rows={10}
          value={payText}
          onChange={(e) => setPayText(e.target.value)}
          className={`${inputClass} mt-2 font-mono text-sm`}
          placeholder={"412.50\n388.00\n0\n395.25"}
        />
        <p className={helperClass}>
          Paste from a spreadsheet if you have one. Enter 0 for a week
          with no pay. Type ssp for a week on Statutory Sick Pay only,
          or maternity / statutory for a statutory-leave week at
          reduced pay — those weeks are skipped and replaced by an
          earlier week, exactly as the rules require. Include
          overtime, commission and regular bonuses in each week&apos;s
          gross pay.
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" className={buttonClass} onClick={() => setPayText(SAMPLE)}>
            Load example weeks
          </button>
          <button type="button" className={buttonClass} onClick={() => setPayText("")}>
            Clear
          </button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="holiday-weeks" className={labelClass}>
            Weeks of holiday being taken
          </label>
          <input
            id="holiday-weeks"
            inputMode="decimal"
            value={holidayWeeks}
            onChange={(e) => setHolidayWeeks(e.target.value)}
            className={`${inputClass} mt-2`}
          />
          <p className={helperClass}>
            Fractions work: 0.4 of a week is two days in a five-day
            pattern.
          </p>
        </div>
        <div>
          <label htmlFor="days-per-week" className={labelClass}>
            Days normally worked per week (for the daily rate)
          </label>
          <input
            id="days-per-week"
            inputMode="decimal"
            value={daysPerWeek}
            onChange={(e) => setDaysPerWeek(e.target.value)}
            className={`${inputClass} mt-2`}
          />
        </div>
      </div>

      <div
        aria-live="polite"
        className="rounded-xl bg-brand-50 dark:bg-slate-800 p-4 text-slate-900 dark:text-slate-50"
      >
        <p className="text-sm font-medium">Average weekly pay (one week of holiday pay)</p>
        <p className="mt-1 text-3xl font-bold tracking-tight">
          {gbp.format(result.averageWeeklyPay)}
        </p>
        <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-slate-500 dark:text-slate-400">Holiday pay for {weeks || 0} week(s)</dt>
            <dd className="font-semibold">{gbp.format(holidayPay)}</dd>
          </div>
          <div>
            <dt className="text-slate-500 dark:text-slate-400">Daily rate</dt>
            <dd className="font-semibold">{gbp.format(perDay)}</dd>
          </div>
          <div>
            <dt className="text-slate-500 dark:text-slate-400">Paid weeks used</dt>
            <dd className="font-semibold">
              {result.paidWeeksUsed} of 52
              {result.fullReferencePeriod ? " (full reference period)" : " (fewer than 52 available)"}
            </dd>
          </div>
          <div>
            <dt className="text-slate-500 dark:text-slate-400">Weeks skipped / looked back</dt>
            <dd className="font-semibold">
              {result.skippedWeeks} skipped · {result.lookbackWeeks} weeks looked back
              {result.cappedAt104 ? " · capped at 104" : ""}
            </dd>
          </div>
          <div>
            <dt className="text-slate-500 dark:text-slate-400">Total pay in the average</dt>
            <dd className="font-semibold">{gbp.format(result.totalPay)}</dd>
          </div>
          <div>
            <dt className="text-slate-500 dark:text-slate-400">Highest / lowest paid week used</dt>
            <dd className="font-semibold">
              {gbp.format(result.highestWeek)} / {gbp.format(result.lowestWeek)}
            </dd>
          </div>
        </dl>
        {result.paidWeeksUsed === 0 && (
          <p className="mt-3 text-sm">
            Add at least one paid week above to see an average. If you
            have been employed for less than 52 complete weeks, enter
            the complete weeks you have — the average uses those.
          </p>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="monthly-pay" className={labelClass}>
            Paid monthly? Monthly gross pay helper
          </label>
          <input
            id="monthly-pay"
            inputMode="decimal"
            value={monthlyPay}
            onChange={(e) => setMonthlyPay(e.target.value)}
            className={`${inputClass} mt-2`}
          />
          <p className={helperClass}>
            Weekly equivalent (monthly × 12 ÷ 52):{" "}
            <strong>{gbp.format(monthlyWeekly)}</strong>. Rolled-up
            holiday pay at 12.07% of that month&apos;s pay would be{" "}
            <strong>{gbp.format(rolledUp)}</strong> — lawful only for
            irregular-hours and part-year workers, explained below.
          </p>
        </div>
        <div className="flex items-end justify-start sm:justify-end">
          <PrintButton />
        </div>
      </div>

      <StickyResultBar
        label="Average weekly pay"
        value={gbp.format(result.averageWeeklyPay)}
      />
    </div>
  );
}
