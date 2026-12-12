"use client";

import PrintButton from "@/components/PrintButton";
import StickyResultBar from "@/components/StickyResultBar";

import { useMemo, useState } from "react";
import {
  calculatePayrollSchedule,
  formatUkDate,
  formatUkShortDate,
  isWorkingDay,
  type CutOffDayCount,
  type CutOffRule,
  type PayFrequency,
} from "@/lib/payroll-cut-off";

const inputClass =
  "w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2.5 text-base text-slate-900 dark:text-slate-50 shadow-sm transition focus:border-brand-700 focus:outline-none focus:ring-1 focus:ring-brand-700";
const labelClass = "block text-sm font-medium text-slate-700 dark:text-slate-300";

const FREQUENCY_DEFAULTS: Record<
  PayFrequency,
  { cutOffDays: number; payLagDays: number }
> = {
  weekly: { cutOffDays: 2, payLagDays: 5 },
  fortnightly: { cutOffDays: 3, payLagDays: 5 },
  "four-weekly": { cutOffDays: 3, payLagDays: 5 },
  monthly: { cutOffDays: 5, payLagDays: 0 },
};

function isoOf(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/** Last working day of the current month — the commonest UK payday. */
function defaultFirstPayDate(): string {
  const now = new Date();
  let d = new Date(now.getFullYear(), now.getMonth() + 1, 0);
  while (!isWorkingDay(new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())))) {
    d = new Date(d.getFullYear(), d.getMonth(), d.getDate() - 1);
  }
  return isoOf(d);
}

function parseCount(value: string, fallback: number, max: number): number {
  const n = Number(value.replace(/[^0-9]/g, ""));
  if (!Number.isFinite(n)) return fallback;
  return Math.max(0, Math.min(max, n));
}

export default function PayrollCutOffCalculator() {
  const [firstPayDate, setFirstPayDate] = useState(defaultFirstPayDate);
  const [frequency, setFrequency] = useState<PayFrequency>("monthly");
  const [cutOffRule, setCutOffRule] = useState<CutOffRule>("days-before");
  const [dayCount, setDayCount] = useState<CutOffDayCount>("working");
  const [cutOffDays, setCutOffDays] = useState("5");
  const [fixedDay, setFixedDay] = useState("15");
  const [payLagDays, setPayLagDays] = useState("0");
  const [changeDate, setChangeDate] = useState("");

  const changeFrequency = (next: PayFrequency) => {
    setFrequency(next);
    const defaults = FREQUENCY_DEFAULTS[next];
    setCutOffDays(String(defaults.cutOffDays));
    setPayLagDays(String(defaults.payLagDays));
    if (next !== "monthly" && cutOffRule === "fixed-day") {
      setCutOffRule("days-before");
    }
  };

  const schedule = useMemo(
    () =>
      calculatePayrollSchedule({
        firstPayDate: /^\d{4}-\d{2}-\d{2}$/.test(firstPayDate)
          ? firstPayDate
          : defaultFirstPayDate(),
        frequency,
        cutOffRule,
        cutOffDays: parseCount(cutOffDays, 5, 15),
        dayCount,
        fixedDay: parseCount(fixedDay, 15, 28) || 1,
        payLagDays: parseCount(payLagDays, 0, 31),
        runs: 12,
      }),
    [firstPayDate, frequency, cutOffRule, cutOffDays, dayCount, fixedDay, payLagDays],
  );

  const next = schedule[0];
  const headline = next ? formatUkShortDate(next.cutOffDate) : "";

  return (
    <div className="relative rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm print:border-slate-300 print:shadow-none sm:p-6">
      <div className="grid gap-4 print:hidden sm:grid-cols-2">
        <div>
          <label htmlFor="pc-paydate" className={labelClass}>First (or next) pay date</label>
          <input
            id="pc-paydate"
            type="date"
            value={firstPayDate}
            onChange={(e) => setFirstPayDate(e.target.value)}
            className={inputClass}
          />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            The schedule below starts from this pay date and runs for
            the next 12 pay runs.
          </p>
        </div>
        <div>
          <label htmlFor="pc-frequency" className={labelClass}>Pay frequency</label>
          <select
            id="pc-frequency"
            value={frequency}
            onChange={(e) => changeFrequency(e.target.value as PayFrequency)}
            className={inputClass}
          >
            <option value="weekly">Weekly</option>
            <option value="fortnightly">Fortnightly (every 2 weeks)</option>
            <option value="four-weekly">Four-weekly (13 runs a year)</option>
            <option value="monthly">Monthly</option>
          </select>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Monthly pay dates repeat on the same day of the month and
            move back to the previous working day when that day is a
            weekend or bank holiday.
          </p>
        </div>
        <div>
          <label htmlFor="pc-rule" className={labelClass}>Cut-off rule</label>
          <select
            id="pc-rule"
            value={cutOffRule}
            onChange={(e) => setCutOffRule(e.target.value as CutOffRule)}
            className={inputClass}
          >
            <option value="days-before">A set number of days before the pay date</option>
            <option value="fixed-day" disabled={frequency !== "monthly"}>
              A fixed day of the month (monthly payrolls)
            </option>
          </select>
        </div>
        {cutOffRule === "days-before" ? (
          <>
            <div>
              <label htmlFor="pc-days" className={labelClass}>Cut-off: days before the pay date</label>
              <input
                id="pc-days"
                inputMode="numeric"
                value={cutOffDays}
                onChange={(e) => setCutOffDays(e.target.value)}
                className={inputClass}
              />
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Three to five working days is the usual UK choice —
                five if a bureau runs your payroll.
              </p>
            </div>
            <div>
              <label htmlFor="pc-count" className={labelClass}>Count those days in</label>
              <select
                id="pc-count"
                value={dayCount}
                onChange={(e) => setDayCount(e.target.value as CutOffDayCount)}
                className={inputClass}
              >
                <option value="working">Working days (skip weekends &amp; bank holidays)</option>
                <option value="calendar">Calendar days</option>
              </select>
            </div>
          </>
        ) : (
          <div>
            <label htmlFor="pc-fixed" className={labelClass}>Cut-off day of the month</label>
            <input
              id="pc-fixed"
              inputMode="numeric"
              value={fixedDay}
              onChange={(e) => setFixedDay(e.target.value)}
              className={inputClass}
            />
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              The 15th is the classic: everything after it is estimated
              or carried into the next run. If the day lands on a
              weekend or bank holiday, the cut-off moves back to the
              previous working day.
            </p>
          </div>
        )}
        <div>
          <label htmlFor="pc-lag" className={labelClass}>Days from period end to pay date</label>
          <input
            id="pc-lag"
            inputMode="numeric"
            value={payLagDays}
            onChange={(e) => setPayLagDays(e.target.value)}
            className={inputClass}
          />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            How long after the work is done it is paid. Five is
            typical for a weekly payroll paid on the Friday for the
            week ending the Sunday before; nought for a monthly
            payroll paid at month end.
          </p>
        </div>
      </div>

      {next && (
        <div className="mt-6 rounded-xl bg-brand-50 p-4 dark:bg-slate-800 print:bg-white">
          <h2 className="text-sm font-semibold uppercase tracking-wide text-brand-800 dark:text-brand-300">
            Your next cut-off
          </h2>
          <p className="mt-1 text-2xl font-bold text-slate-900 dark:text-slate-50">
            {formatUkDate(next.cutOffDate)}
          </p>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            For the pay run paid on {formatUkDate(next.payDate)} — the
            period {formatUkShortDate(next.periodStart)} to{" "}
            {formatUkShortDate(next.periodEnd)}. The BACS file for
            this run must be submitted by {formatUkDate(next.bacsDate)}.
          </p>
        </div>
      )}

      <div className="mt-6 overflow-x-auto">
        <table className="w-full text-left text-sm table-stack">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-800">
              <th className="px-3 py-2 font-semibold text-slate-700 dark:text-slate-300">Pay period</th>
              <th className="px-3 py-2 font-semibold text-slate-700 dark:text-slate-300">Cut-off date</th>
              <th className="px-3 py-2 font-semibold text-slate-700 dark:text-slate-300">BACS submission</th>
              <th className="px-3 py-2 font-semibold text-slate-700 dark:text-slate-300">Pay date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {schedule.map((run) => (
              <tr key={run.payDate}>
                <td className="px-3 py-2">
                  {formatUkShortDate(run.periodStart)} – {formatUkShortDate(run.periodEnd)}
                </td>
                <td className="px-3 py-2 font-medium text-slate-900 dark:text-slate-50">
                  {formatUkShortDate(run.cutOffDate)}
                  {run.cutOffAdjusted && (
                    <span className="block text-xs font-normal text-slate-500 dark:text-slate-400">
                      Moved back from a weekend or bank holiday
                    </span>
                  )}
                  {run.bankHolidays.length > 0 && (
                    <span className="block text-xs font-normal text-slate-500 dark:text-slate-400">
                      Bank holiday in the run-up: {run.bankHolidays.join(", ")}
                    </span>
                  )}
                </td>
                <td className="px-3 py-2">{formatUkShortDate(run.bacsDate)}</td>
                <td className="px-3 py-2">
                  {formatUkShortDate(run.payDate)}
                  {run.payDateAdjusted && (
                    <span className="block text-xs text-slate-500 dark:text-slate-400">
                      Moved back to the previous working day
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>


      <div className="mt-6 rounded-xl border border-slate-200 p-4 dark:border-slate-800 print:hidden">
        <h2 className="text-base font-semibold text-slate-900 dark:text-slate-50">
          Will my overtime, expenses or change make this pay?
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
          Put the date your item was submitted and approved. We compare
          it with the cut-off for each of the 12 runs above and tell you
          the first payday it can land in.
        </p>
        <div className="mt-3 max-w-xs">
          <label htmlFor="pc-change" className={labelClass}>Date submitted &amp; approved</label>
          <input id="pc-change" type="date" value={changeDate} onChange={(e) => setChangeDate(e.target.value)} className={inputClass} />
        </div>
        {changeDate && (() => {
          const run = schedule.find((r) => changeDate <= r.cutOffDate);
          return (
            <p className="mt-3 text-sm font-medium text-slate-900 dark:text-slate-50" role="status">
              {run
                ? `In time for the pay run paid on ${formatUkDate(run.payDate)} — its cut-off is ${formatUkDate(run.cutOffDate)}, and your date is on or before it.`
                : "After the cut-off for all 12 runs shown — check the pay date and rule above match your employer, or ask payroll which run it is scheduled for."}
            </p>
          );
        })()}
      </div>

      <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
        Working days are Monday to Friday excluding England &amp;
        Wales bank holidays. If your payroll is in Scotland or
        Northern Ireland, check the dates against that nation&apos;s
        bank holiday list — Easter Monday and the summer holiday
        differ. If a bureau runs your payroll, their deadline to you
        sits on top of these dates: use their lead time, not yours.
      </p>

      <PrintButton />
      <StickyResultBar label="Next cut-off" value={headline} />
    </div>
  );
}
