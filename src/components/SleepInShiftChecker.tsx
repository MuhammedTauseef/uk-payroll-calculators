"use client";

import { useState } from "react";
import { SaveResultButtons } from "@/components/SaveResultButtons";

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
const labelClass =
  "block text-sm font-medium text-slate-700 dark:text-slate-300";
const cardClass =
  "rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm sm:p-6";

export function SleepInShiftChecker() {
  const [shiftHours, setShiftHours] = useState("10");
  const [flatRate, setFlatRate] = useState("60");
  const [awakeHours, setAwakeHours] = useState("2");
  const [awakeMinutes, setAwakeMinutes] = useState("0");
  const [extraPay, setExtraPay] = useState("0");
  const [nmwRate, setNmwRate] = useState("12.21");

  const shift = parseAmount(shiftHours);
  const flat = parseAmount(flatRate);
  const awake = parseAmount(awakeHours) + parseAmount(awakeMinutes) / 60;
  const extra = parseAmount(extraPay);
  const rate = parseAmount(nmwRate);

  const due = awake * rate;
  const totalPaid = flat + extra;
  const diff = totalPaid - due;
  const short = diff < 0;
  const effective = awake > 0 ? totalPaid / awake : 0;
  const wholeShift = shift * rate;
  const breakEvenHours = rate > 0 ? totalPaid / rate : 0;

  const awakeLabel =
    awake > 0
      ? `${parseAmount(awakeHours)} hour${parseAmount(awakeHours) === 1 ? "" : "s"}${
          parseAmount(awakeMinutes) > 0
            ? ` ${parseAmount(awakeMinutes)} minutes`
            : ""
        }`
      : "no time";

  const verdict =
    awake === 0
      ? `Verdict: you were not woken to work, so no minimum wage is due for the sleeping time itself. The ${gbp.format(totalPaid)} you were paid is above what the law requires for this shift, though your contract may promise more.`
      : short
        ? `Verdict: this looks short. You were paid ${gbp.format(totalPaid)} in total, but ${awakeLabel} awake and working at ${gbp.format(rate)} an hour comes to ${gbp.format(due)}. That is a shortfall of ${gbp.format(Math.abs(diff))} on this one shift, before any other pay in the same pay period is counted.`
        : `Verdict: this shift clears the minimum wage for the time you were awake and working. You were paid ${gbp.format(totalPaid)} against ${gbp.format(due)} due for ${awakeLabel} of waking work, a surplus of ${gbp.format(diff)}.`;

  const lines = [
    verdict,
    `Minimum wage due for awake working time: ${awakeLabel} × ${gbp.format(rate)} = ${gbp.format(due)}.`,
    `Total paid for the shift: ${gbp.format(flat)} flat rate${extra > 0 ? ` plus ${gbp.format(extra)} extra for waking time` : ""} = ${gbp.format(totalPaid)}.`,
    short && awake > 0
      ? `Shortfall on this shift: ${gbp.format(Math.abs(diff))}. Keep a note of the date and the times you were up, because one shift on its own is rarely the whole picture — the legal test is worked out over your pay period.`
      : `Surplus on this shift: ${gbp.format(diff)} above the minimum wage due for the waking time.`,
    awake > 0
      ? `Effective rate per awake hour: ${gbp.format(effective)} (${gbp.format(totalPaid)} ÷ ${awake.toFixed(2)} awake hours), against a minimum wage rate of ${gbp.format(rate)}.`
      : `With no waking work there is no effective hourly rate to work out — the flat payment is for being there and available.`,
    `Your flat payment covers up to ${breakEvenHours.toFixed(2)} hours of waking work at ${gbp.format(rate)} an hour before it starts to fall short. Stay awake longer than that and the same flat rate no longer reaches the minimum.`,
    `For comparison only: if the whole ${shift} hour shift were paid at ${gbp.format(rate)} an hour it would come to ${gbp.format(wholeShift)}. That is not a legal entitlement — since the Supreme Court ruling in Mencap v Tomlinson-Blake, sleeping time on a sleep-in does not count towards the minimum wage, only time awake and working does.`,
  ];

  return (
    <div className={cardClass}>
      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label htmlFor="si-shift" className={labelClass}>
            Sleep-in shift length (hours)
          </label>
          <input
            id="si-shift"
            type="number"
            inputMode="decimal"
            min="0"
            step="0.5"
            value={shiftHours}
            onChange={(e) => setShiftHours(e.target.value)}
            className={inputClass}
          />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            The full time on the premises, for example 10 for a 10pm to 8am
            sleep-in. Used for the comparison figure.
          </p>
        </div>
        <div>
          <label htmlFor="si-flat" className={labelClass}>
            Flat rate paid for the sleep-in (£)
          </label>
          <input
            id="si-flat"
            type="number"
            inputMode="decimal"
            min="0"
            step="5"
            value={flatRate}
            onChange={(e) => setFlatRate(e.target.value)}
            className={inputClass}
          />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            The set amount on your payslip for the night, before any extra
            waking pay.
          </p>
        </div>
        <div>
          <label htmlFor="si-rate" className={labelClass}>
            Your minimum wage rate (£ per hour)
          </label>
          <input
            id="si-rate"
            type="number"
            inputMode="decimal"
            min="0"
            step="0.01"
            value={nmwRate}
            onChange={(e) => setNmwRate(e.target.value)}
            className={inputClass}
          />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            £12.21 is the rate for workers aged 21 and over from April 2025.
            Younger workers have lower rates — check the current rate for
            your age on GOV.UK and type it in here.
          </p>
        </div>
        <div>
          <label htmlFor="si-awake-h" className={labelClass}>
            Time awake and working (hours)
          </label>
          <input
            id="si-awake-h"
            type="number"
            inputMode="numeric"
            min="0"
            step="1"
            value={awakeHours}
            onChange={(e) => setAwakeHours(e.target.value)}
            className={inputClass}
          />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Add up every spell you were up working — medication, personal
            care, settling someone, paperwork. Lying awake listening does
            not count the same way.
          </p>
        </div>
        <div>
          <label htmlFor="si-awake-m" className={labelClass}>
            Extra awake minutes
          </label>
          <input
            id="si-awake-m"
            type="number"
            inputMode="numeric"
            min="0"
            max="59"
            step="5"
            value={awakeMinutes}
            onChange={(e) => setAwakeMinutes(e.target.value)}
            className={inputClass}
          />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            The minutes left over after the full hours. Three 20-minute
            call-outs make one hour.
          </p>
        </div>
        <div>
          <label htmlFor="si-extra" className={labelClass}>
            Extra pay for waking time (£)
          </label>
          <input
            id="si-extra"
            type="number"
            inputMode="decimal"
            min="0"
            step="1"
            value={extraPay}
            onChange={(e) => setExtraPay(e.target.value)}
            className={inputClass}
          />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Any top-up paid on top of the flat rate for the hours you were
            up. Leave at 0 if the flat rate is all you get.
          </p>
        </div>
      </div>

      <div className="mt-5 rounded-xl bg-slate-50 dark:bg-slate-800/60 p-4">
        <ul className="space-y-2 text-base leading-relaxed text-slate-800 dark:text-slate-200">
          {lines.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        <SaveResultButtons
          title="Sleep-In Shift Minimum Wage Checker"
          filename="sleep-in-shift-minimum-wage-checker"
          lines={[
            ...lines,
            "General guidance only, not legal advice. The minimum wage test is worked out over your pay period, so check the whole period before drawing conclusions.",
          ]}
        />
      </div>
    </div>
  );
}
