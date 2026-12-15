"use client";

import { useState } from "react";
import { SaveResultButtons } from "@/components/SaveResultButtons";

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
const cardClass =
  "rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm sm:p-6";

export function LabourForecastingCalculator() {
  const [sales, setSales] = useState("20000");
  const [salesPerHour, setSalesPerHour] = useState("65");
  const [hourlyRate, setHourlyRate] = useState("12.71");
  const [onCost, setOnCost] = useState("22");
  const [hoursPerStaff, setHoursPerStaff] = useState("30");

  const weeklySales = parseAmount(sales);
  const sph = parseAmount(salesPerHour);
  const rate = parseAmount(hourlyRate);
  const onCostPct = parseAmount(onCost);
  const hps = parseAmount(hoursPerStaff);

  const hoursNeeded = sph > 0 ? weeklySales / sph : 0;
  const wageCost = hoursNeeded * rate;
  const onCostAmount = wageCost * (onCostPct / 100);
  const totalCost = wageCost + onCostAmount;
  const labourPct = weeklySales > 0 ? (totalCost / weeklySales) * 100 : 0;
  const staffNeeded = hps > 0 ? hoursNeeded / hps : 0;

  return (
    <div className={cardClass}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <label htmlFor="lf-sales" className={labelClass}>
            Forecast sales for the week (£)
          </label>
          <input id="lf-sales" type="number" inputMode="decimal" min="0" step="100" value={sales} onChange={(e) => setSales(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label htmlFor="lf-sph" className={labelClass}>
            Target sales per labour hour (£)
          </label>
          <input id="lf-sph" type="number" inputMode="decimal" min="0" step="1" value={salesPerHour} onChange={(e) => setSalesPerHour(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label htmlFor="lf-rate" className={labelClass}>
            Average hourly pay (£)
          </label>
          <input id="lf-rate" type="number" inputMode="decimal" min="0" step="0.01" value={hourlyRate} onChange={(e) => setHourlyRate(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label htmlFor="lf-oncost" className={labelClass}>
            Employer on-costs (% of wages)
          </label>
          <input id="lf-oncost" type="number" inputMode="decimal" min="0" step="1" value={onCost} onChange={(e) => setOnCost(e.target.value)} className={inputClass} />
        </div>
        <div>
          <label htmlFor="lf-hps" className={labelClass}>
            Average hours per staff member per week
          </label>
          <input id="lf-hps" type="number" inputMode="decimal" min="0" step="1" value={hoursPerStaff} onChange={(e) => setHoursPerStaff(e.target.value)} className={inputClass} />
        </div>
      </div>
      <div className="mt-4 rounded-xl bg-slate-50 dark:bg-slate-800 p-4">
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Hours needed = forecast sales ÷ sales per labour hour. On-costs
          cover employer National Insurance, pension and holiday accrual —
          adjust the percentage to your own payroll (see the guide below).
        </p>
        <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-sm text-slate-600 dark:text-slate-300">Labour hours needed</p>
            <p className="text-2xl font-bold text-slate-900 dark:text-slate-50">{hoursNeeded.toFixed(0)} hrs</p>
          </div>
          <div>
            <p className="text-sm text-slate-600 dark:text-slate-300">Staff needed (at {hps || 0} hrs each)</p>
            <p className="text-2xl font-bold text-slate-900 dark:text-slate-50">{staffNeeded.toFixed(1)}</p>
          </div>
          <div>
            <p className="text-sm text-slate-600 dark:text-slate-300">Total labour cost incl. on-costs</p>
            <p className="text-2xl font-bold text-slate-900 dark:text-slate-50">{gbp.format(totalCost)}</p>
          </div>
          <div>
            <p className="text-sm text-slate-600 dark:text-slate-300">Labour cost % of sales</p>
            <p className="text-2xl font-bold text-slate-900 dark:text-slate-50">{labourPct.toFixed(1)}%</p>
          </div>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Wages {gbp.format(wageCost)} + on-costs {gbp.format(onCostAmount)}{" "}
          ({onCostPct}% of wages). If the labour percentage is above your
          target, you have three levers: raise sales per labour hour (fewer
          hours for the same sales), lower the average rate mix (more junior
          hours), or grow the sales forecast itself. Cutting hours below
          what service needs usually costs more in lost sales than it saves.
        </p>
        <SaveResultButtons
          title="Labour Forecasting Result"
          filename="labour-forecasting-result"
          lines={[
            `Labour hours needed: ${hoursNeeded.toFixed(0)} hours a week`,
            `Staff needed: ${staffNeeded.toFixed(1)} people at ${hps} hours each`,
            `Total labour cost incl. on-costs: ${gbp.format(totalCost)} a week`,
            `Labour cost: ${labourPct.toFixed(1)}% of forecast sales (${gbp.format(weeklySales)})`,
            `Wages ${gbp.format(wageCost)} + on-costs ${gbp.format(onCostAmount)} (${onCostPct}% of wages)`,
            `Based on ${gbp.format(sph)} sales per labour hour at ${gbp.format(rate)} average hourly pay.`,
          ]}
        />
      </div>
    </div>
  );
}
