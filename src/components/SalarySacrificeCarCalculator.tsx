"use client";

import PrintButton from "@/components/PrintButton";
import StickyResultBar from "@/components/StickyResultBar";
import { useMemo, useState } from "react";
import { calculateSalarySacrificeCar } from "@/lib/salary-sacrifice-car";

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

type CarType = "ev" | "phev" | "petrol" | "custom";

const PRESETS: Record<Exclude<CarType, "custom">, { bik: string; co2: string }> = {
  ev: { bik: "4", co2: "0" },
  phev: { bik: "7", co2: "40" },
  petrol: { bik: "32", co2: "130" },
};

export default function SalarySacrificeCarCalculator() {
  const [salary, setSalary] = useState("40000");
  const [monthlySacrifice, setMonthlySacrifice] = useState("400");
  const [p11d, setP11d] = useState("35000");
  const [carType, setCarType] = useState<CarType>("ev");
  const [bik, setBik] = useState("4");
  const [co2, setCo2] = useState("0");
  const [personalLease, setPersonalLease] = useState("400");
  const [hours, setHours] = useState("37.5");

  const result = useMemo(
    () =>
      calculateSalarySacrificeCar({
        grossSalary: parseAmount(salary),
        monthlySacrifice: parseAmount(monthlySacrifice),
        p11dValue: parseAmount(p11d),
        bikPercent: parseAmount(bik),
        co2: parseAmount(co2),
        personalLeaseMonthly: parseAmount(personalLease),
        hoursPerWeek: parseAmount(hours),
      }),
    [salary, monthlySacrifice, p11d, bik, co2, personalLease, hours],
  );

  function chooseCarType(value: CarType) {
    setCarType(value);
    if (value !== "custom") {
      setBik(PRESETS[value].bik);
      setCo2(PRESETS[value].co2);
    }
  }

  const rows: [string, string][] = [
    ["Salary after sacrifice", `${gbp.format(result.reducedSalary)} a year`],
    ["Income Tax saved", `${gbp.format(result.incomeTaxSaved)} a year`],
    ["Employee National Insurance saved", `${gbp.format(result.employeeNiSaved)} a year`],
    [
      "Taxable benefit (P11D × BiK %)",
      `${gbp.format(result.taxableBenefit)} a year${result.opraApplies ? " — higher-of rule applies over 75g/km" : ""}`,
    ],
    ["Benefit-in-kind tax", `${gbp.format(result.bikTaxAnnual)} a year`],
    [
      "Take-home pay given up",
      `${gbp.format(result.takeHomeGivenUpAnnual / 12)} a month before BiK tax`,
    ],
    [
      "Saving vs paying the same amount from net pay",
      `${gbp.format(result.savingVsNetPayMonthly)} a month`,
    ],
    [
      "Saving vs your personal lease figure",
      `${gbp.format(result.savingVsPersonalLeaseMonthly)} a month`,
    ],
    [
      "Break-even personal lease",
      `Under ${gbp.format(result.breakEvenPersonalLeaseMonthly)} a month all-in, leasing it yourself wins`,
    ],
    ["Employer NI saved (their saving)", `${gbp.format(result.employerNiSaved)} a year`],
  ];

  return (
    <div className="relative rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm print:border-slate-300 print:shadow-none sm:p-6">
      <div className="grid gap-4 print:hidden sm:grid-cols-2">
        <div>
          <label htmlFor="ssc-salary" className={labelClass}>
            Gross annual salary (£)
          </label>
          <input id="ssc-salary" type="number" inputMode="numeric" min="0" step="1000" value={salary} onChange={(e) => setSalary(e.target.value)} className={inputClass} />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Before sacrifice. England, Wales and Northern Ireland tax bands; Scotland differs.
          </p>
        </div>
        <div>
          <label htmlFor="ssc-sacrifice" className={labelClass}>
            Monthly salary sacrifice (£)
          </label>
          <input id="ssc-sacrifice" type="number" inputMode="numeric" min="0" step="10" value={monthlySacrifice} onChange={(e) => setMonthlySacrifice(e.target.value)} className={inputClass} />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            The gross amount your employer deducts each month for the car.
          </p>
        </div>
        <div>
          <label htmlFor="ssc-type" className={labelClass}>
            Car type
          </label>
          <select id="ssc-type" value={carType} onChange={(e) => chooseCarType(e.target.value as CarType)} className={inputClass}>
            <option value="ev">Electric (0g/km, 4% BiK in 2026/27)</option>
            <option value="phev">Plug-in hybrid (example 40g/km, 7% BiK)</option>
            <option value="petrol">Petrol (example 130g/km, 32% BiK)</option>
            <option value="custom">Custom BiK % and CO2</option>
          </select>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Presets are examples — use the exact BiK percentage from your quote.
          </p>
        </div>
        <div>
          <label htmlFor="ssc-p11d" className={labelClass}>
            P11D value / list price (£)
          </label>
          <input id="ssc-p11d" type="number" inputMode="numeric" min="0" step="500" value={p11d} onChange={(e) => setP11d(e.target.value)} className={inputClass} />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            List price when new including VAT and options, not the price paid.
          </p>
        </div>
        <div>
          <label htmlFor="ssc-bik" className={labelClass}>
            Benefit-in-kind rate (%)
          </label>
          <input id="ssc-bik" type="number" inputMode="decimal" min="0" step="1" value={bik} onChange={(e) => { setBik(e.target.value); setCarType("custom"); }} className={inputClass} />
        </div>
        <div>
          <label htmlFor="ssc-co2" className={labelClass}>
            CO2 emissions (g/km)
          </label>
          <input id="ssc-co2" type="number" inputMode="numeric" min="0" step="1" value={co2} onChange={(e) => { setCo2(e.target.value); setCarType("custom"); }} className={inputClass} />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Over 75g/km, tax is charged on the higher of salary given up and the BiK value.
          </p>
        </div>
        <div>
          <label htmlFor="ssc-lease" className={labelClass}>
            Personal lease for same car (£/month, all-in)
          </label>
          <input id="ssc-lease" type="number" inputMode="numeric" min="0" step="10" value={personalLease} onChange={(e) => setPersonalLease(e.target.value)} className={inputClass} />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Include insurance and maintenance if the scheme bundle includes them.
          </p>
        </div>
        <div>
          <label htmlFor="ssc-hours" className={labelClass}>
            Hours worked per week
          </label>
          <input id="ssc-hours" type="number" inputMode="decimal" min="0" step="0.5" value={hours} onChange={(e) => setHours(e.target.value)} className={inputClass} />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            For the National Minimum Wage floor check (£12.71/hr, age 21+, 2026/27).
          </p>
        </div>
      </div>

      <div className="mt-6 rounded-xl border border-brand-100 dark:border-brand-900 bg-brand-50 dark:bg-brand-900/30 p-5 print:mt-0 print:border-slate-300">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-brand-700 dark:text-brand-300">
          True net monthly cost
        </h2>
        <p className="mt-2 text-3xl font-bold tracking-tight text-brand-800 dark:text-brand-300">
          {gbp.format(result.netCostMonthly)} a month
        </p>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Take-home pay falls from {gbp.format(result.beforeNetMonthly)} to{" "}
          {gbp.format(result.afterNetMonthlyBeforeBikTax)} a month, then
          benefit-in-kind tax of {gbp.format(result.bikTaxAnnual / 12)} a
          month is added back. That is the honest comparison figure
          against a personal lease or car loan payment.
        </p>
        {result.belowNmwFloor && (
          <p className="mt-3 rounded-lg bg-red-50 dark:bg-red-950 px-3 py-2 text-sm font-medium text-red-800 dark:text-red-200">
            Warning: salary after sacrifice ({gbp.format(result.reducedSalary)})
            is below the National Minimum Wage floor for these hours (
            {gbp.format(result.nmwFloorAnnual)} a year at £12.71/hr). A
            salary sacrifice arrangement must not reduce cash earnings
            below minimum wage, so this quote would not be allowed as
            entered.
          </p>
        )}
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <tbody className="divide-y divide-brand-100 dark:divide-brand-900">
              {rows.map(([label, value]) => (
                <tr key={label}>
                  <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">{label}</td>
                  <td className="py-2">{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-3 print:hidden">
          <PrintButton />
        </div>
      </div>
      <StickyResultBar
        label="True net cost"
        value={`${gbp.format(result.netCostMonthly)}/month`}
      />
    </div>
  );
}
