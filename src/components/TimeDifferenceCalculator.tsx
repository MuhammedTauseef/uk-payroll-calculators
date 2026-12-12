"use client";

import PrintButton from "@/components/PrintButton";
import StickyResultBar from "@/components/StickyResultBar";

import { useEffect, useMemo, useState } from "react";
import {
  CITIES,
  calculateShift,
  cityLabel,
  clockDuration,
  convertTime,
  decimalHours,
  formatDuration,
  formatGap,
  formatOffset,
  nextClockChange,
} from "@/lib/time-difference";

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
const buttonClass =
  "rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 shadow-sm transition hover:border-brand-700 hover:text-brand-700 dark:hover:text-brand-300";

type Mode = "cities" | "duration" | "shift";

function CitySelect({
  id,
  label,
  value,
  onChange,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (zone: string) => void;
}) {
  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={inputClass}
      >
        {CITIES.map((city) => (
          <option key={city.zone} value={city.zone}>
            {city.label}
          </option>
        ))}
      </select>
    </div>
  );
}

export default function TimeDifferenceCalculator() {
  const [mode, setMode] = useState<Mode>("cities");
  const [fromZone, setFromZone] = useState("Europe/London");
  const [toZone, setToZone] = useState("America/New_York");
  const [thirdZone, setThirdZone] = useState("");
  const [date, setDate] = useState("2026-12-12");
  const [time, setTime] = useState("14:00");
  const [copied, setCopied] = useState(false);

  const [durationStart, setDurationStart] = useState("22:00");
  const [durationEnd, setDurationEnd] = useState("06:00");
  const [durationBreak, setDurationBreak] = useState("45");
  const [endsNextDay, setEndsNextDay] = useState<"auto" | "yes" | "no">("auto");

  const [shiftStartDate, setShiftStartDate] = useState("2026-12-12");
  const [shiftStartTime, setShiftStartTime] = useState("22:00");
  const [shiftStartZone, setShiftStartZone] = useState("Europe/London");
  const [shiftEndDate, setShiftEndDate] = useState("2026-12-13");
  const [shiftEndTime, setShiftEndTime] = useState("06:00");
  const [shiftEndZone, setShiftEndZone] = useState("Europe/London");
  const [shiftBreak, setShiftBreak] = useState("45");
  const [hourlyRate, setHourlyRate] = useState("13.50");
  const [overtimeThreshold, setOvertimeThreshold] = useState("");
  const [overtimeMultiplier, setOvertimeMultiplier] = useState("1.5");

  // Default to today once mounted, without a hydration mismatch.
  useEffect(() => {
    const today = new Date();
    const iso = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
    setDate(iso);
    setShiftStartDate(iso);
    const tomorrow = new Date(today.getTime() + 86_400_000);
    setShiftEndDate(
      `${tomorrow.getFullYear()}-${String(tomorrow.getMonth() + 1).padStart(2, "0")}-${String(tomorrow.getDate()).padStart(2, "0")}`,
    );
  }, []);

  const conversion = useMemo(
    () => convertTime(date, time, fromZone, toZone),
    [date, time, fromZone, toZone],
  );
  const thirdConversion = useMemo(
    () => (thirdZone ? convertTime(date, time, fromZone, thirdZone) : null),
    [date, time, fromZone, thirdZone],
  );
  const hourRows = useMemo(
    () =>
      Array.from({ length: 24 }, (_, hour) => {
        const row = convertTime(
          date,
          `${String(hour).padStart(2, "0")}:00`,
          fromZone,
          toZone,
        );
        return { hour, row };
      }),
    [date, fromZone, toZone],
  );
  const nextChanges = useMemo(() => {
    const from = new Date(`${date}T12:00:00Z`);
    if (Number.isNaN(from.getTime())) return null;
    return {
      from: nextClockChange(fromZone, from),
      to: nextClockChange(toZone, from),
    };
  }, [date, fromZone, toZone]);

  const duration = useMemo(
    () =>
      clockDuration(
        durationStart,
        durationEnd,
        parseAmount(durationBreak),
        endsNextDay,
      ),
    [durationStart, durationEnd, durationBreak, endsNextDay],
  );

  const shift = useMemo(
    () =>
      calculateShift({
        startDate: shiftStartDate,
        startTime: shiftStartTime,
        startZone: shiftStartZone,
        endDate: shiftEndDate,
        endTime: shiftEndTime,
        endZone: shiftEndZone,
        breakMinutes: parseAmount(shiftBreak),
        hourlyRate: parseAmount(hourlyRate),
        overtimeThresholdHours: parseAmount(overtimeThreshold),
        overtimeMultiplier: parseAmount(overtimeMultiplier) || 1,
      }),
    [
      shiftStartDate,
      shiftStartTime,
      shiftStartZone,
      shiftEndDate,
      shiftEndTime,
      shiftEndZone,
      shiftBreak,
      hourlyRate,
      overtimeThreshold,
      overtimeMultiplier,
    ],
  );

  const headline =
    mode === "cities"
      ? conversion
        ? `${conversion.from.time} ${cityLabel(fromZone).split(",")[0]} = ${conversion.to.time} ${cityLabel(toZone).split(",")[0]}`
        : "Pick a valid date and time"
      : mode === "duration"
        ? duration
          ? `${formatDuration(duration.paidMinutes)} paid (${decimalHours(duration.paidMinutes).toFixed(2)} hours)`
          : "Pick valid times"
        : shift && shift.elapsedMinutes > 0
          ? `${formatDuration(shift.paidMinutes)} paid — ${gbp.format(shift.grossPay)} gross`
          : "Check the shift dates and times";

  async function copySummary() {
    if (!conversion) return;
    try {
      await navigator.clipboard.writeText(conversion.summary);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="relative rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm print:border-slate-300 print:shadow-none sm:p-6">
      <div className="grid gap-4 print:hidden sm:grid-cols-2">
        <div>
          <label htmlFor="time-mode" className={labelClass}>
            What do you want to convert?
          </label>
          <select
            id="time-mode"
            value={mode}
            onChange={(e) => setMode(e.target.value as Mode)}
            className={inputClass}
          >
            <option value="cities">A time between two cities</option>
            <option value="duration">The difference between two clock times</option>
            <option value="shift">A shift into paid hours and pay</option>
          </select>
          <p className={helperClass}>
            The date matters: daylight saving moves the gap, and
            different countries change clocks on different dates.
          </p>
        </div>

        {mode === "cities" && (
          <>
            <CitySelect id="time-from" label="From city" value={fromZone} onChange={setFromZone} />
            <CitySelect id="time-to" label="To city" value={toZone} onChange={setToZone} />
            <div>
              <label htmlFor="time-date" className={labelClass}>
                Date
              </label>
              <input
                id="time-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className={inputClass}
              />
              <p className={helperClass}>
                Offsets are the ones in force on this exact date,
                including daylight saving.
              </p>
            </div>
            <div>
              <label htmlFor="time-time" className={labelClass}>
                Time in {cityLabel(fromZone).split(",")[0]} (24-hour)
              </label>
              <input
                id="time-time"
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className={inputClass}
              />
              <p className={helperClass}>
                14:00 is 2:00 pm. Results show both clock styles.
              </p>
            </div>
            <div className="flex flex-wrap items-end gap-2">
              <button
                type="button"
                className={buttonClass}
                onClick={() => {
                  setFromZone(toZone);
                  setToZone(fromZone);
                }}
              >
                Swap cities
              </button>
              {thirdZone ? (
                <button
                  type="button"
                  className={buttonClass}
                  onClick={() => setThirdZone("")}
                >
                  Remove third city
                </button>
              ) : (
                <button
                  type="button"
                  className={buttonClass}
                  onClick={() => setThirdZone("Asia/Karachi")}
                >
                  Add a third city
                </button>
              )}
            </div>
            {thirdZone && (
              <CitySelect
                id="time-third"
                label="Third city"
                value={thirdZone}
                onChange={setThirdZone}
              />
            )}
          </>
        )}

        {mode === "duration" && (
          <>
            <div>
              <label htmlFor="duration-start" className={labelClass}>
                Start time
              </label>
              <input
                id="duration-start"
                type="time"
                value={durationStart}
                onChange={(e) => setDurationStart(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="duration-end" className={labelClass}>
                End time
              </label>
              <input
                id="duration-end"
                type="time"
                value={durationEnd}
                onChange={(e) => setDurationEnd(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="duration-next-day" className={labelClass}>
                Does it end the next day?
              </label>
              <select
                id="duration-next-day"
                value={endsNextDay}
                onChange={(e) =>
                  setEndsNextDay(e.target.value as "auto" | "yes" | "no")
                }
                className={inputClass}
              >
                <option value="auto">Work it out (end at or before start = next day)</option>
                <option value="yes">Yes, ends next day</option>
                <option value="no">No, same day</option>
              </select>
            </div>
            <div>
              <label htmlFor="duration-break" className={labelClass}>
                Unpaid break (minutes)
              </label>
              <input
                id="duration-break"
                type="number"
                inputMode="numeric"
                min="0"
                step="5"
                value={durationBreak}
                onChange={(e) => setDurationBreak(e.target.value)}
                className={inputClass}
              />
              <p className={helperClass}>
                Minutes are sixtieths of an hour: 7h 30m is 7.5
                hours, never 7.30.
              </p>
            </div>
          </>
        )}

        {mode === "shift" && (
          <>
            <div>
              <label htmlFor="shift-start-date" className={labelClass}>
                Shift start date
              </label>
              <input
                id="shift-start-date"
                type="date"
                value={shiftStartDate}
                onChange={(e) => setShiftStartDate(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="shift-start-time" className={labelClass}>
                Shift start time (24-hour)
              </label>
              <input
                id="shift-start-time"
                type="time"
                value={shiftStartTime}
                onChange={(e) => setShiftStartTime(e.target.value)}
                className={inputClass}
              />
            </div>
            <CitySelect
              id="shift-start-city"
              label="Start time is written in"
              value={shiftStartZone}
              onChange={setShiftStartZone}
            />
            <div>
              <label htmlFor="shift-end-date" className={labelClass}>
                Shift end date
              </label>
              <input
                id="shift-end-date"
                type="date"
                value={shiftEndDate}
                onChange={(e) => setShiftEndDate(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="shift-end-time" className={labelClass}>
                Shift end time (24-hour)
              </label>
              <input
                id="shift-end-time"
                type="time"
                value={shiftEndTime}
                onChange={(e) => setShiftEndTime(e.target.value)}
                className={inputClass}
              />
            </div>
            <CitySelect
              id="shift-end-city"
              label="End time is written in"
              value={shiftEndZone}
              onChange={setShiftEndZone}
            />
            <div>
              <label htmlFor="shift-break" className={labelClass}>
                Unpaid break (minutes)
              </label>
              <input
                id="shift-break"
                type="number"
                inputMode="numeric"
                min="0"
                step="5"
                value={shiftBreak}
                onChange={(e) => setShiftBreak(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="shift-rate" className={labelClass}>
                Hourly rate (£)
              </label>
              <input
                id="shift-rate"
                type="number"
                inputMode="decimal"
                min="0"
                step="0.05"
                value={hourlyRate}
                onChange={(e) => setHourlyRate(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="shift-overtime-threshold" className={labelClass}>
                Overtime after how many paid hours? (optional)
              </label>
              <input
                id="shift-overtime-threshold"
                type="number"
                inputMode="decimal"
                min="0"
                step="0.5"
                value={overtimeThreshold}
                onChange={(e) => setOvertimeThreshold(e.target.value)}
                className={inputClass}
                placeholder="e.g. 8"
              />
            </div>
            <div>
              <label htmlFor="shift-overtime-multiplier" className={labelClass}>
                Overtime multiplier
              </label>
              <input
                id="shift-overtime-multiplier"
                type="number"
                inputMode="decimal"
                min="1"
                step="0.25"
                value={overtimeMultiplier}
                onChange={(e) => setOvertimeMultiplier(e.target.value)}
                className={inputClass}
              />
              <p className={helperClass}>
                1.5 is time-and-a-half, 2 is double time. Leave the
                threshold empty for a flat rate.
              </p>
            </div>
          </>
        )}
      </div>

      <div
        aria-live="polite"
        className="mt-6 rounded-xl border border-brand-100 dark:border-brand-900 bg-brand-50 dark:bg-brand-900/30 p-5 print:mt-0 print:border-slate-300"
      >
        <h2 className="text-sm font-semibold uppercase tracking-wide text-brand-700 dark:text-brand-300">
          {mode === "cities"
            ? "Converted time"
            : mode === "duration"
              ? "Time difference"
              : "Shift pay"}
        </h2>
        <p className="mt-2 text-3xl font-bold tracking-tight text-brand-800 dark:text-brand-300">
          {headline}
        </p>

        {mode === "cities" && conversion && (
          <>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              {conversion.from.time} ({conversion.from.time24}) on{" "}
              {conversion.from.date} in {cityLabel(fromZone)} (
              {conversion.from.abbreviation},{" "}
              {formatOffset(conversion.from.offsetMinutes)}) is{" "}
              {conversion.to.time} ({conversion.to.time24}) on{" "}
              {conversion.to.date} in {cityLabel(toZone)} (
              {conversion.to.abbreviation},{" "}
              {formatOffset(conversion.to.offsetMinutes)}) — the{" "}
              {conversion.dayRelation}. The clocks are{" "}
              {formatGap(conversion.differenceMinutes)} apart on this
              date
              {conversion.differenceMinutes === 0
                ? "."
                : conversion.differenceMinutes > 0
                  ? `, with ${cityLabel(toZone).split(",")[0]} ahead.`
                  : `, with ${cityLabel(fromZone).split(",")[0]} ahead.`}
            </p>
            {conversion.status === "nonexistent" && (
              <p className="mt-2 text-sm font-medium text-slate-700 dark:text-slate-200">
                Warning: that local time does not exist on this date
                — the clocks jump forward over it. The result shown
                uses the time just after the jump; pick a time
                outside the skipped hour for an exact conversion.
              </p>
            )}
            {conversion.status === "ambiguous" && (
              <p className="mt-2 text-sm font-medium text-slate-700 dark:text-slate-200">
                Warning: that local time happens twice on this date,
                because the clocks fall back. The earlier of the two
                occurrences is used here.
              </p>
            )}
            {thirdConversion && thirdZone && (
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                In {cityLabel(thirdZone)} it is {thirdConversion.to.time}{" "}
                ({thirdConversion.to.time24}) on {thirdConversion.to.date} —{" "}
                {formatGap(thirdConversion.differenceMinutes)} from{" "}
                {cityLabel(fromZone).split(",")[0]}, the{" "}
                {thirdConversion.dayRelation}.
              </p>
            )}
            <div className="mt-3 flex flex-wrap items-center gap-2 print:hidden">
              <button type="button" className={buttonClass} onClick={copySummary}>
                Copy summary line
              </button>
              {copied && (
                <span className="text-sm text-slate-600 dark:text-slate-300">
                  Copied: {conversion.summary}
                </span>
              )}
            </div>

            <h3 className="mt-5 text-sm font-semibold text-slate-900 dark:text-slate-50">
              The whole day side by side ({conversion.from.date})
            </h3>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Rows where both places are inside 09:00–17:00 working
              hours are highlighted — that overlap is the shared
              working day.
            </p>
            <div className="mt-2 max-h-80 overflow-y-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-brand-100 dark:border-brand-900">
                    <th className="py-2 pr-3 font-semibold text-slate-700 dark:text-slate-300">
                      {cityLabel(fromZone).split(",")[0]}
                    </th>
                    <th className="py-2 font-semibold text-slate-700 dark:text-slate-300">
                      {cityLabel(toZone).split(",")[0]}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-brand-100 dark:divide-brand-900">
                  {hourRows.map(({ hour, row }) => {
                    const toHour = row ? Number(row.to.time24.slice(0, 2)) : -1;
                    const bothWorking =
                      hour >= 9 && hour < 17 && toHour >= 9 && toHour < 17;
                    return (
                      <tr
                        key={hour}
                        className={
                          bothWorking
                            ? "bg-brand-100 font-semibold text-slate-900 dark:bg-brand-900/60 dark:text-slate-50"
                            : "text-slate-700 dark:text-slate-300"
                        }
                      >
                        <td className="py-1.5 pr-3">
                          {String(hour).padStart(2, "0")}:00
                        </td>
                        <td className="py-1.5">
                          {row
                            ? `${row.to.time24} (${row.to.time})${row.dayRelation === "same day" ? "" : `, ${row.dayRelation}`}`
                            : "—"}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            {nextChanges && (
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
                Next clock change after this date:{" "}
                {cityLabel(fromZone).split(",")[0]}{" "}
                {nextChanges.from
                  ? `${nextChanges.from.date} (${formatOffset(nextChanges.from.fromOffsetMinutes)} to ${formatOffset(nextChanges.from.toOffsetMinutes)})`
                  : "none in the coming year"}
                ; {cityLabel(toZone).split(",")[0]}{" "}
                {nextChanges.to
                  ? `${nextChanges.to.date} (${formatOffset(nextChanges.to.fromOffsetMinutes)} to ${formatOffset(nextChanges.to.toOffsetMinutes)})`
                  : "none in the coming year"}
                .
              </p>
            )}
          </>
        )}

        {mode === "duration" && duration && (
          <p className="text-sm text-slate-600 dark:text-slate-300">
            {durationStart} to {durationEnd}
            {duration.crossesMidnight ? " the next day" : ""} is{" "}
            {formatDuration(duration.grossMinutes)} (
            {decimalHours(duration.grossMinutes).toFixed(2)} hours).
            Less a {parseAmount(durationBreak)}-minute unpaid break,{" "}
            {formatDuration(duration.paidMinutes)} is paid —{" "}
            {decimalHours(duration.paidMinutes).toFixed(2)} decimal
            hours. Multiply the decimal figure, not the clock-face
            one, by an hourly rate.
          </p>
        )}

        {mode === "shift" && shift && shift.elapsedMinutes > 0 && (
          <>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <tbody className="divide-y divide-brand-100 dark:divide-brand-900">
                  <tr>
                    <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">
                      Real elapsed time
                    </td>
                    <td className="py-2">
                      {formatDuration(shift.elapsedMinutes)} (
                      {shift.paidDecimalHours.toFixed(2)} paid decimal hours
                      after the break)
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">
                      Paid time after unpaid break
                    </td>
                    <td className="py-2">
                      {formatDuration(shift.paidMinutes)} ={" "}
                      {shift.paidDecimalHours.toFixed(2)} hours
                    </td>
                  </tr>
                  {shift.overtimeHours > 0 && (
                    <tr>
                      <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">
                        Standard / overtime split
                      </td>
                      <td className="py-2">
                        {shift.standardHours.toFixed(2)} standard hours,{" "}
                        {shift.overtimeHours.toFixed(2)} overtime hours
                      </td>
                    </tr>
                  )}
                  <tr>
                    <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">
                      Gross pay
                    </td>
                    <td className="py-2 font-semibold">
                      {gbp.format(shift.grossPay)} at {gbp.format(parseAmount(hourlyRate))} an hour
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">
                      The same shift in UK local time
                    </td>
                    <td className="py-2">
                      {shift.startInLondon.time} {shift.startInLondon.date} to{" "}
                      {shift.endInLondon.time} {shift.endInLondon.date} (London)
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            {shift.clockChangeNight && (
              <p className="mt-3 text-sm font-medium text-slate-700 dark:text-slate-200">
                Clock-change night: the clock face suggests{" "}
                {formatDuration(shift.clockFaceMinutes)}, but the real
                elapsed time is {formatDuration(shift.elapsedMinutes)}.
                Whether you are paid the real hours or the rostered
                hours depends on your contract — check before the
                payslip arrives.
              </p>
            )}
            {(shift.startStatus !== "normal" || shift.endStatus !== "normal") && (
              <p className="mt-2 text-sm font-medium text-slate-700 dark:text-slate-200">
                Warning: the shift{" "}
                {shift.startStatus !== "normal" ? "start" : "end"} time{" "}
                {(shift.startStatus !== "normal"
                  ? shift.startStatus
                  : shift.endStatus) === "nonexistent"
                  ? "does not exist on that date (clocks jump over it)"
                  : "happens twice on that date (clocks fall back); the earlier occurrence is used"}
                .
              </p>
            )}
          </>
        )}
        {mode === "shift" && (!shift || shift.elapsedMinutes <= 0) && (
          <p className="text-sm text-slate-600 dark:text-slate-300">
            The end of the shift must be after the start. For a night
            shift, set the end date to the following day.
          </p>
        )}

        <PrintButton />
      </div>
      <StickyResultBar label="Converted time" value={headline} />
    </div>
  );
}
