"use client";

import PrintButton from "@/components/PrintButton";
import StickyResultBar from "@/components/StickyResultBar";

import { useMemo, useState } from "react";
import {
  decimalStoneToKg,
  fmt,
  kgToPounds,
  kgToStoneParts,
} from "@/lib/converters";

function parseAmount(value: string): number {
  const n = Number(value.replace(/[^0-9.]/g, ""));
  return Number.isFinite(n) ? n : 0;
}

const inputClass =
  "w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2.5 text-base text-slate-900 dark:text-slate-50 shadow-sm transition focus:border-brand-700 focus:outline-none focus:ring-1 focus:ring-brand-700";
const labelClass = "block text-sm font-medium text-slate-700 dark:text-slate-300";

type Mode = "kg" | "stone";

function toggleButtonClass(active: boolean): string {
  const base =
    "rounded-full border px-4 py-2 text-sm font-semibold transition focus:outline-none focus:ring-1 focus:ring-brand-700";
  return active
    ? `${base} border-brand-700 bg-brand-700 text-white dark:border-brand-300 dark:bg-brand-300 dark:text-slate-900`
    : `${base} border-slate-300 bg-white text-slate-700 hover:border-brand-700 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300 dark:hover:border-brand-300`;
}

export default function KgToStoneConverter() {
  const [mode, setMode] = useState<Mode>("kg");
  const [kg, setKg] = useState("76");
  const [stone, setStone] = useState("11.5");

  const kgValue = parseAmount(kg);
  const parts = useMemo(() => kgToStoneParts(kgValue), [kgValue]);
  const pounds = useMemo(() => kgToPounds(kgValue), [kgValue]);

  const stoneValue = parseAmount(stone);
  const stonePoundsRaw = stoneValue * 14;
  const stonePoundsRounded = Math.round(stonePoundsRaw * 10) / 10;
  const stoneKg = useMemo(() => decimalStoneToKg(stoneValue), [stoneValue]);
  const stoneSplit = useMemo(() => {
    let whole = Math.floor(stoneValue);
    let remainder = Math.round((stoneValue - whole) * 14 * 10) / 10;
    if (remainder >= 14) {
      whole += 1;
      remainder = 0;
    }
    return { whole, remainder };
  }, [stoneValue]);

  return (
    <div className="relative rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm print:border-slate-300 print:shadow-none sm:p-6">
      <div
        className="mb-4 flex flex-wrap gap-2 print:hidden"
        role="group"
        aria-label="Conversion direction"
      >
        <button
          type="button"
          onClick={() => setMode("kg")}
          aria-pressed={mode === "kg"}
          className={toggleButtonClass(mode === "kg")}
        >
          Kg → stones &amp; pounds
        </button>
        <button
          type="button"
          onClick={() => setMode("stone")}
          aria-pressed={mode === "stone"}
          className={toggleButtonClass(mode === "stone")}
        >
          Stone → pounds &amp; kg
        </button>
      </div>

      <div className="grid gap-4 print:hidden sm:grid-cols-2">
        {mode === "kg" ? (
          <div>
            <label htmlFor="kgst-kg" className={labelClass}>
              Your weight in kilograms
            </label>
            <input
              id="kgst-kg"
              type="number"
              inputMode="decimal"
              min="0"
              step="0.1"
              value={kg}
              onChange={(e) => setKg(e.target.value)}
              className={inputClass}
            />
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              The kilogram figure — from a metric scale, a medical letter
              or a gym programme.
            </p>
          </div>
        ) : (
          <div>
            <label htmlFor="kgst-stone" className={labelClass}>
              Your weight in stone
            </label>
            <input
              id="kgst-stone"
              type="number"
              inputMode="decimal"
              min="0"
              step="0.1"
              value={stone}
              onChange={(e) => setStone(e.target.value)}
              className={inputClass}
            />
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Decimal stone, as charts and forms quote it — 11.5, which
              is 11 st 7 lb, not 11 st 5 lb: the .5 is half a stone.
            </p>
          </div>
        )}
      </div>

      <div className="mt-6 rounded-xl border border-brand-100 dark:border-brand-900 bg-brand-50 dark:bg-brand-900/30 p-5 print:mt-0 print:border-slate-300">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-brand-700 dark:text-brand-300">
          Your result
        </h2>
        {mode === "kg" ? (
          <>
            <p className="mt-2 text-3xl font-bold tracking-tight text-brand-800 dark:text-brand-300">
              {parts.stones} st {fmt(parts.pounds, 1)} lb
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              {fmt(kgValue, kgValue % 1 === 0 ? 0 : 1)} kg is {fmt(parts.totalStone, 2)}{" "}
              stone in decimal — {fmt(pounds, 1)} lb altogether.
            </p>
            <div className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
              <p>
                The working: {fmt(kgValue, kgValue % 1 === 0 ? 0 : 1)} kg × 0.157473 ={" "}
                {fmt(parts.totalStone, 2)} stone; the whole stones are{" "}
                {parts.stones}, and the {fmt(parts.totalStone - parts.stones, 2)} of a
                stone left over is {fmt(parts.pounds, 1)} lb (14 lb to a stone).
              </p>
            </div>
          </>
        ) : (
          <>
            <p className="mt-2 text-3xl font-bold tracking-tight text-brand-800 dark:text-brand-300">
              {fmt(stonePoundsRounded, Number.isInteger(stonePoundsRounded) ? 0 : 1)} lb
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              {fmt(stoneValue, stoneValue % 1 === 0 ? 0 : 1)} st is{" "}
              {stoneSplit.whole} st {fmt(stoneSplit.remainder, 1)} lb in
              stones and pounds — {fmt(stoneKg, 2)} kg.
            </p>
            <div className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
              <p>
                The working: {fmt(stoneValue, stoneValue % 1 === 0 ? 0 : 1)} st × 14 ={" "}
                {fmt(stonePoundsRounded, Number.isInteger(stonePoundsRounded) ? 0 : 1)}{" "}
                lb (14 lb to a stone, exactly); in kilograms,{" "}
                {fmt(stoneValue, stoneValue % 1 === 0 ? 0 : 1)} × 6.35029 ={" "}
                {fmt(stoneKg, 2)} kg.
              </p>
            </div>
          </>
        )}
        <PrintButton />
      </div>
      {mode === "kg" ? (
        <StickyResultBar
          label="Weight in stones and pounds"
          value={`${parts.stones} st ${fmt(parts.pounds, 1)} lb`}
        />
      ) : (
        <StickyResultBar
          label="Weight in pounds and kilograms"
          value={`${fmt(stonePoundsRounded, Number.isInteger(stonePoundsRounded) ? 0 : 1)} lb · ${fmt(stoneKg, 2)} kg`}
        />
      )}
    </div>
  );
}
