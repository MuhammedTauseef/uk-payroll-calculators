"use client";

import { useMemo, useState } from "react";
import PrintButton from "@/components/PrintButton";
import { SaveResultButtons } from "@/components/SaveResultButtons";

const inputClass =
  "w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2.5 text-base text-slate-900 dark:text-slate-50 shadow-sm transition focus:border-brand-700 focus:outline-none focus:ring-1 focus:ring-brand-700";
const labelClass = "block text-sm font-medium text-slate-700 dark:text-slate-300";

type Rota = "permanent" | "4on4off" | "3nights" | "custom";
type Mode = "one" | "split" | "anchor";

function toMinutes(t: string): number {
  const [h, m] = t.split(":").map(Number);
  return (h || 0) * 60 + (m || 0);
}
function fmt(mins: number): string {
  const n = ((Math.round(mins) % 1440) + 1440) % 1440;
  const h24 = Math.floor(n / 60);
  const m = n % 60;
  const suffix = h24 < 12 ? "am" : "pm";
  const h = h24 % 12 === 0 ? 12 : h24 % 12;
  return m === 0 ? `${h}${suffix}` : `${h}:${String(m).padStart(2, "0")}${suffix}`;
}
function range(a: number, b: number): string {
  return `${fmt(a)} to ${fmt(b)}`;
}

export default function NightShiftSleepCalculator() {
  const [start, setStart] = useState("23:00");
  const [end, setEnd] = useState("07:00");
  const [rota, setRota] = useState<Rota>("3nights");
  const [customNights, setCustomNights] = useState("4");
  const [commute, setCommute] = useState("30");
  const [sleepHours, setSleepHours] = useState("8");
  const [mode, setMode] = useState<Mode>("one");
  const [familyTime, setFamilyTime] = useState("");

  const plan = useMemo(() => {
    const s = toMinutes(start);
    let e = toMinutes(end);
    if (e <= s) e += 1440;
    const shiftLen = (e - s) / 60;
    const commuteM = Math.max(0, Math.min(180, Number(commute) || 0));
    const wanted = Math.max(6, Math.min(9.5, Number(sleepHours) || 8));
    const home = e + commuteM;
    const mainStart = home + 45; // commute + wind-down, never before arriving home
    const leave = s + 1440 - commuteM - 15;
    let mainLen = wanted;
    let napLen = 0.5;
    if (mode === "split") { mainLen = wanted - 1.5; napLen = 1.5; }
    if (mode === "anchor") { mainLen = 4; napLen = Math.max(1, wanted - 4); }
    const mainEnd = mainStart + mainLen * 60;
    const napEnd = leave - 60;
    const napStart = napEnd - napLen * 60;
    const caffeineCutoff = mainStart - 360;
    const firstNapEnd = s - 120;
    const firstNapStart = firstNapEnd - 90;
    const lastSleepEnd = mainStart + 210;
    const nights =
      rota === "permanent" ? 7 : rota === "4on4off" ? 4 : rota === "3nights" ? 3
      : Math.max(1, Math.min(7, Number(customNights) || 4));
    const days = Array.from({ length: 7 }, (_, i) => {
      if (i < nights) {
        const kind = i === 0 ? "First night" : i === nights - 1 && rota !== "permanent" ? "Last night" : "Night shift";
        const sleep = i === 0
          ? `Normal night sleep, then nap ${range(firstNapStart, firstNapEnd)}`
          : i === nights - 1 && rota !== "permanent"
            ? `Short sleep ${range(mainStart, lastSleepEnd)}, then daylight and bed about 10:30pm`
            : `Main sleep ${range(mainStart, mainEnd)}${mode === "one" ? `, optional nap ${range(napStart, napEnd)}` : `, top-up ${range(napStart, napEnd)}`}`;
        return { day: `Day ${i + 1}`, kind, sleep };
      }
      return {
        day: `Day ${i + 1}`,
        kind: "Day off",
        sleep: rota === "permanent"
          ? `Keep main sleep ${range(mainStart, mainEnd)}`
          : `Compromise sleep about 3am to 12pm, keeping part of your work-day window as an anchor`,
      };
    });
    const familyM = familyTime ? toMinutes(familyTime) : null;
    const familyClash = familyM !== null && (() => {
      const f = familyM < mainStart % 1440 ? familyM + 1440 : familyM;
      return f >= mainStart && f < mainEnd;
    })();
    return { shiftLen, home, mainStart, mainEnd, napStart, napEnd, caffeineCutoff,
      firstNapStart, firstNapEnd, lastSleepEnd, leave, days, nights, familyClash, wanted };
  }, [start, end, rota, customNights, commute, sleepHours, mode, familyTime]);

  const lines = [
    `Night shift ${fmt(toMinutes(start))} to ${fmt(toMinutes(end))} (${plan.shiftLen} hours), ${plan.nights} night(s) in this block`,
    `Main sleep: ${range(plan.mainStart, plan.mainEnd)}`,
    `Nap / top-up: ${range(plan.napStart, plan.napEnd)}`,
    `Last caffeine: ${fmt(plan.caffeineCutoff)} (6 hours before main sleep)`,
    `First night: normal sleep the night before, nap ${range(plan.firstNapStart, plan.firstNapEnd)}`,
    `Last night: short sleep ${range(plan.mainStart, plan.lastSleepEnd)}, daylight, bed about 10:30pm`,
    `Days off: compromise sleep about 3am to 12pm, or keep your main window on permanent nights`,
    ...plan.days.map((d) => `${d.day} (${d.kind}): ${d.sleep}`),
    "General planning guidance only, not medical advice. payrollcalc.co.uk/night-shift-sleep-calculator",
  ];

  return (
    <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm sm:p-6">
      <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
        Build your rota sleep plan
      </h2>
      <p className="mt-1 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        Enter your real shift and rota. You get the first night, every
        work day, the last-night flip back and your days off — not just
        one bedtime.
      </p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div><label className={labelClass} htmlFor="nss-start">Shift starts</label>
          <input id="nss-start" type="time" className={inputClass} value={start} onChange={(e) => setStart(e.target.value)} /></div>
        <div><label className={labelClass} htmlFor="nss-end">Shift ends</label>
          <input id="nss-end" type="time" className={inputClass} value={end} onChange={(e) => setEnd(e.target.value)} /></div>
        <div><label className={labelClass} htmlFor="nss-rota">Rota pattern</label>
          <select id="nss-rota" className={inputClass} value={rota} onChange={(e) => setRota(e.target.value as Rota)}>
            <option value="permanent">Permanent nights</option>
            <option value="4on4off">4 on, 4 off</option>
            <option value="3nights">3 nights, then days off</option>
            <option value="custom">Custom nights per week</option>
          </select></div>
        {rota === "custom" && (
          <div><label className={labelClass} htmlFor="nss-custom">Nights in a row</label>
            <input id="nss-custom" type="number" min={1} max={7} className={inputClass} value={customNights} onChange={(e) => setCustomNights(e.target.value)} /></div>
        )}
        <div><label className={labelClass} htmlFor="nss-commute">Commute each way (minutes)</label>
          <input id="nss-commute" type="number" min={0} max={180} className={inputClass} value={commute} onChange={(e) => setCommute(e.target.value)} /></div>
        <div><label className={labelClass} htmlFor="nss-sleep">Sleep you want per 24 hours</label>
          <select id="nss-sleep" className={inputClass} value={sleepHours} onChange={(e) => setSleepHours(e.target.value)}>
            <option value="7">7 hours</option><option value="7.5">7.5 hours</option>
            <option value="8">8 hours</option><option value="8.5">8.5 hours</option>
            <option value="9">9 hours</option>
          </select></div>
        <div><label className={labelClass} htmlFor="nss-mode">Sleep pattern</label>
          <select id="nss-mode" className={inputClass} value={mode} onChange={(e) => setMode(e.target.value as Mode)}>
            <option value="one">One main sleep</option>
            <option value="split">Split sleep (main + long nap)</option>
            <option value="anchor">Anchor sleep (fixed 4 hours + top-up)</option>
          </select></div>
        <div><label className={labelClass} htmlFor="nss-family">Family / childcare time you must be awake (optional)</label>
          <input id="nss-family" type="time" className={inputClass} value={familyTime} onChange={(e) => setFamilyTime(e.target.value)} /></div>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ["Main sleep", range(plan.mainStart, plan.mainEnd)],
          ["Nap / top-up", range(plan.napStart, plan.napEnd)],
          ["Last caffeine", fmt(plan.caffeineCutoff)],
          ["Leave home", fmt(plan.leave)],
        ].map(([k, v]) => (
          <div key={k} className="rounded-xl bg-slate-50 dark:bg-slate-800 p-4">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">{k}</p>
            <p className="mt-1 text-lg font-bold text-slate-900 dark:text-slate-50">{v}</p>
          </div>
        ))}
      </div>
      {plan.familyClash && (
        <p className="mt-4 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900 dark:border-amber-700 dark:bg-amber-950 dark:text-amber-100">
          Your family time falls inside the main sleep window above.
          Switch to split sleep: a shorter main sleep after the shift,
          awake for family time, then the long nap before work.
        </p>
      )}
      <div className="mt-5 space-y-2 text-base leading-relaxed text-slate-700 dark:text-slate-300">
        <p><strong>First night:</strong> sleep normally the night before, then nap {range(plan.firstNapStart, plan.firstNapEnd)}. Do not stay up all day to &ldquo;get tired&rdquo;.</p>
        <p><strong>Last night:</strong> short sleep {range(plan.mainStart, plan.lastSleepEnd)}, get daylight in the afternoon, and go to bed at about 10:30pm that evening.</p>
        <p><strong>Days off:</strong> do not flip fully back. A compromise sleep of about 3am to 12pm keeps part of your work-day window and makes the next block easier. On permanent nights, keep the same main window.</p>
      </div>
      <div className="mt-5 overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800">
        <table className="w-full text-left text-sm table-stack">
          <thead><tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
            <th className="px-4 py-2 font-semibold text-slate-700 dark:text-slate-300">Day</th>
            <th className="px-4 py-2 font-semibold text-slate-700 dark:text-slate-300">Type</th>
            <th className="px-4 py-2 font-semibold text-slate-700 dark:text-slate-300">Sleep plan</th>
          </tr></thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {plan.days.map((d) => (
              <tr key={d.day}><td className="px-4 py-2 font-semibold text-slate-900 dark:text-slate-50">{d.day}</td>
              <td className="px-4 py-2">{d.kind}</td><td className="px-4 py-2">{d.sleep}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <SaveResultButtons title="My night shift sleep plan" lines={lines} filename="night-shift-sleep-plan" />
      <div className="mt-3"><PrintButton /></div>
    </section>
  );
}
