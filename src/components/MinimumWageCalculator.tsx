"use client";

import { useMemo, useState } from "react";
import {
  ACCOMMODATION_OFFSET_2026_PER_DAY,
  AGE_BAND_LABELS,
  checkMinimumWage,
  type AgeBand,
  type WagePeriod,
} from "@/lib/minimum-wage";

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

export default function MinimumWageCalculator() {
  const [period, setPeriod] = useState<WagePeriod>("2026");
  const [ageBand, setAgeBand] = useState<AgeBand>("21plus");
  const [payMode, setPayMode] = useState<"hourly" | "salary">("hourly");
  const [hourlyPay, setHourlyPay] = useState("10.50");
  const [annualSalary, setAnnualSalary] = useState("25000");
  const [hoursPerWeek, setHoursPerWeek] = useState("37.5");
  const [deductions, setDeductions] = useState("0");
  const [sacrifice, setSacrifice] = useState("0");
  const [accommodation, setAccommodation] = useState(false);
  const [accDays, setAccDays] = useState("5");
  const [accCharge, setAccCharge] = useState("0");
  const [weeks, setWeeks] = useState("52");
  const [pension, setPension] = useState(true);

  const hours = num(hoursPerWeek);
  const effectiveHourly =
    payMode === "hourly"
      ? num(hourlyPay)
      : hours > 0
        ? num(annualSalary) / (hours * 52)
        : 0;

  const result = useMemo(
    () =>
      checkMinimumWage({
        period,
        ageBand,
        hourlyPay: effectiveHourly,
        hoursPerWeek: hours,
        deductionsPerWeek: num(deductions),
        salarySacrificePerWeek: num(sacrifice),
        accommodationProvided: accommodation,
        accommodationDaysPerWeek: num(accDays),
        accommodationChargePerDay: num(accCharge),
        accommodationOffsetPerDay: ACCOMMODATION_OFFSET_2026_PER_DAY,
        weeksUnderpaid: num(weeks),
        includeEmployerPension: pension,
      }),
    [
      period,
      ageBand,
      effectiveHourly,
      hours,
      deductions,
      sacrifice,
      accommodation,
      accDays,
      accCharge,
      weeks,
      pension,
    ],
  );

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass}>Which rates?</label>
            <select
              className={inputClass}
              value={period}
              onChange={(e) => setPeriod(e.target.value as WagePeriod)}
            >
              <option value="2026">April 2026 rates (current)</option>
              <option value="2027">April 2027 rates (published)</option>
            </select>
          </div>
          <div>
            <label className={labelClass}>Age band</label>
            <select
              className={inputClass}
              value={ageBand}
              onChange={(e) => setAgeBand(e.target.value as AgeBand)}
            >
              {(Object.keys(AGE_BAND_LABELS) as AgeBand[]).map((b) => (
                <option key={b} value={b}>
                  {AGE_BAND_LABELS[b]}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelClass}>How is the pay set?</label>
            <select
              className={inputClass}
              value={payMode}
              onChange={(e) => setPayMode(e.target.value as "hourly" | "salary")}
            >
              <option value="hourly">Hourly rate</option>
              <option value="salary">Annual salary</option>
            </select>
          </div>
          {payMode === "hourly" ? (
            <div>
              <label className={labelClass}>Pay per hour (£)</label>
              <input
                className={inputClass}
                inputMode="decimal"
                value={hourlyPay}
                onChange={(e) => setHourlyPay(e.target.value)}
              />
            </div>
          ) : (
            <div>
              <label className={labelClass}>Annual salary (£)</label>
              <input
                className={inputClass}
                inputMode="decimal"
                value={annualSalary}
                onChange={(e) => setAnnualSalary(e.target.value)}
              />
              <p className={hintClass}>
                That is {fmt(effectiveHourly)} an hour at the hours below —
                salaried staff are checked on every hour they actually
                work, including unpaid extra hours.
              </p>
            </div>
          )}
          <div>
            <label className={labelClass}>Hours worked per week</label>
            <input
              className={inputClass}
              inputMode="decimal"
              value={hoursPerWeek}
              onChange={(e) => setHoursPerWeek(e.target.value)}
            />
            <p className={hintClass}>
              Count every hour that counts: time at work, required
              training, travel between jobs, arriving early when the
              job needs it.
            </p>
          </div>
          <div>
            <label className={labelClass}>
              Deductions per week (£) — uniform, tools, till shortages
            </label>
            <input
              className={inputClass}
              inputMode="decimal"
              value={deductions}
              onChange={(e) => setDeductions(e.target.value)}
            />
          </div>
          <div>
            <label className={labelClass}>
              Salary sacrifice per week (£) — pension, cycle scheme
            </label>
            <input
              className={inputClass}
              inputMode="decimal"
              value={sacrifice}
              onChange={(e) => setSacrifice(e.target.value)}
            />
            <p className={hintClass}>
              Sacrifice comes off the pay that counts. It must never
              pull pay below the minimum wage.
            </p>
          </div>
          <div>
            <label className={labelClass}>
              Weeks this has been going on (for arrears)
            </label>
            <input
              className={inputClass}
              inputMode="numeric"
              value={weeks}
              onChange={(e) => setWeeks(e.target.value)}
            />
          </div>
        </div>

        <label className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
          <input
            type="checkbox"
            checked={accommodation}
            onChange={(e) => setAccommodation(e.target.checked)}
          />
          The employer provides accommodation (live-in staff, farm and
          care workers, pub staff)
        </label>
        {accommodation && (
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={labelClass}>Days provided per week</label>
              <input
                className={inputClass}
                inputMode="numeric"
                value={accDays}
                onChange={(e) => setAccDays(e.target.value)}
              />
            </div>
            <div>
              <label className={labelClass}>
                Charge per day (£) — 0 if it is free
              </label>
              <input
                className={inputClass}
                inputMode="decimal"
                value={accCharge}
                onChange={(e) => setAccCharge(e.target.value)}
              />
              <p className={hintClass}>
                The April 2026 offset is £11.10 a day. Charging more
                than that pulls pay down; providing it free adds the
                offset to the pay that counts.
              </p>
            </div>
          </div>
        )}

        <label className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
          <input
            type="checkbox"
            checked={pension}
            onChange={(e) => setPension(e.target.checked)}
          />
          Include the employer&apos;s 3% pension on the top-up
          (employer view)
        </label>
      </div>

      <div
        className={`rounded-2xl border p-5 shadow-sm space-y-3 ${
          result.compliant
            ? "border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40"
            : "border-red-300 dark:border-red-800 bg-red-50 dark:bg-red-950/40"
        }`}
      >
        <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
          {result.compliant
            ? "This pay meets the minimum wage"
            : "This pay is below the minimum wage"}
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Legal minimum for this age band
            </p>
            <p className="text-2xl font-bold text-slate-900 dark:text-slate-50">
              {fmt(result.legalRate)}/hr
            </p>
          </div>
          <div>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Pay that counts
            </p>
            <p className="text-2xl font-bold text-slate-900 dark:text-slate-50">
              {fmt(result.countableHourly)}/hr
            </p>
            {result.accommodationEffectPerWeek !== 0 && (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Accommodation changes the pay that counts by{" "}
                {fmt(result.accommodationEffectPerWeek)} a week.
              </p>
            )}
          </div>
          {!result.compliant && (
            <div>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Shortfall
              </p>
              <p className="text-2xl font-bold text-slate-900 dark:text-slate-50">
                {fmt(result.shortfallPerHour)}/hr
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {fmt(result.shortfallPerWeek)} a week ·{" "}
                {fmt(result.shortfallPerYear)} a year
              </p>
            </div>
          )}
        </div>
        {!result.compliant && (
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl bg-white/70 dark:bg-slate-900/60 p-4">
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Owed to the worker for the weeks entered (arrears)
              </p>
              <p className="text-2xl font-bold text-slate-900 dark:text-slate-50">
                {fmt(result.arrears)}
              </p>
            </div>
            <div className="rounded-xl bg-white/70 dark:bg-slate-900/60 p-4">
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Employer&apos;s full cost of putting it right
              </p>
              <p className="text-2xl font-bold text-slate-900 dark:text-slate-50">
                {fmt(result.employerTotalTopUpCost)}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Arrears {fmt(result.arrears)} + employer National
                Insurance {fmt(result.employerNiOnTopUp)}
                {result.employerPensionOnTopUp > 0
                  ? ` + pension ${fmt(result.employerPensionOnTopUp)}`
                  : ""}
                . The National Insurance is worked out at 15% on the
                top-up, the rate an employer pays on pay above the
                £5,000-a-year Secondary Threshold.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
