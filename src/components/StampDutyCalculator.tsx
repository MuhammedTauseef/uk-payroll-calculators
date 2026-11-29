"use client";

import PrintButton from "@/components/PrintButton";
import StickyResultBar from "@/components/StickyResultBar";

import { useMemo, useState } from "react";
import { calculateSdlt, type SdltBuyerType } from "@/lib/stamp-duty";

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

const pct = (rate: number) =>
  `${Math.round(rate * 1000) / 10}%`.replace(".0%", "%");

export default function StampDutyCalculator() {
  const [price, setPrice] = useState("350000");
  const [buyerType, setBuyerType] = useState<SdltBuyerType>("standard");
  const [nonResident, setNonResident] = useState(false);

  const priceNumber = parseAmount(price);

  const result = useMemo(
    () =>
      calculateSdlt({
        price: priceNumber,
        buyerType,
        nonResident,
      }),
    [priceNumber, buyerType, nonResident],
  );

  return (
    <div className="relative rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm print:border-slate-300 print:shadow-none sm:p-6">
      <div className="grid gap-4 print:hidden sm:grid-cols-2">
        <div>
          <label htmlFor="sdlt-price" className={labelClass}>
            Property price (£)
          </label>
          <input
            id="sdlt-price"
            type="text"
            inputMode="decimal"
            autoComplete="off"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className={inputClass}
          />
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            The full price you pay for the property — SDLT is charged on
            the whole consideration, not just the part above a threshold.
          </p>
        </div>

        <div>
          <label htmlFor="sdlt-buyer" className={labelClass}>
            Which best describes the purchase?
          </label>
          <select
            id="sdlt-buyer"
            value={buyerType}
            onChange={(e) => setBuyerType(e.target.value as SdltBuyerType)}
            className={inputClass}
          >
            <option value="standard">
              My only home (or replacing my main home)
            </option>
            <option value="first-time-buyer">
              First-time buyer — my first home
            </option>
            <option value="additional-property">
              An additional property — I will own more than one
            </option>
          </select>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            First-time buyers&apos; relief only applies if every buyer is
            a first-time buyer, and is lost on prices over £500,000.
          </p>
        </div>

        <div className="sm:col-span-2">
          <label className="flex items-start gap-2 text-sm text-slate-700 dark:text-slate-300">
            <input
              type="checkbox"
              checked={nonResident}
              onChange={(e) => setNonResident(e.target.checked)}
              className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 dark:border-slate-700 accent-brand-700"
            />
            <span>
              I am not UK resident for SDLT (fewer than 183 days in the UK
              in the 12 months before the purchase) — adds a 2% surcharge
            </span>
          </label>
        </div>
      </div>

      <div className="mt-6 rounded-xl border border-brand-100 dark:border-brand-900 bg-brand-50 dark:bg-brand-900/30 p-5 print:mt-0 print:border-slate-300">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-brand-700 dark:text-brand-300">
          Your result
        </h2>

        {/* Print-only recap of the inputs (the form itself is not printed). */}
        <div className="mt-2 hidden text-sm leading-relaxed text-slate-700 dark:text-slate-300 print:block">
          <p className="font-semibold text-slate-900 dark:text-slate-50">
            Stamp duty calculation — inputs used
          </p>
          <p>
            Price {gbp.format(priceNumber)} ·{" "}
            {buyerType === "first-time-buyer"
              ? "first-time buyer"
              : buyerType === "additional-property"
                ? "additional property"
                : "only/main home"}
            {nonResident ? " · non-UK resident (+2%)" : ""}.
          </p>
        </div>

        <p className="mt-2 text-3xl font-bold tracking-tight text-brand-800 dark:text-brand-300">
          {gbp.format(result.totalTax)}
        </p>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Stamp Duty Land Tax on {gbp.format(result.price)} — an effective
          rate of {result.effectiveRatePercent}% of the price
          {result.surchargeRate > 0
            ? `, including the ${pct(result.surchargeRate)} surcharge on every band`
            : ""}
          .
        </p>

        {result.ftbReliefLost && (
          <p className="mt-3 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm leading-relaxed text-amber-900 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-200">
            First-time buyers&apos; relief does not apply above £500,000,
            so this figure uses the standard rates on the whole price —
            the same as a buyer who has owned a home before.
          </p>
        )}

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-brand-100 dark:border-brand-900">
                <th className="py-2 pr-3 font-semibold text-slate-700 dark:text-slate-300">
                  Slice of the price
                </th>
                <th className="py-2 pr-3 font-semibold text-slate-700 dark:text-slate-300">
                  Rate
                </th>
                <th className="py-2 font-semibold text-slate-700 dark:text-slate-300">
                  Tax
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-100 dark:divide-brand-900">
              {result.slices.map((slice) => (
                <tr key={slice.from}>
                  <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">
                    {gbp.format(slice.from + (slice.from === 0 ? 0 : 1))} –{" "}
                    {gbp.format(slice.to)}
                    <span className="block text-xs font-normal text-slate-500 dark:text-slate-400">
                      {gbp.format(slice.amount)} of the price
                    </span>
                  </td>
                  <td className="py-2 pr-3">{pct(slice.rate)}</td>
                  <td className="py-2">{gbp.format(slice.tax)}</td>
                </tr>
              ))}
              <tr>
                <td className="py-2 pr-3 font-semibold text-slate-900 dark:text-slate-50">
                  Total SDLT
                </td>
                <td className="py-2 pr-3" />
                <td className="py-2 font-semibold text-slate-900 dark:text-slate-50">
                  {gbp.format(result.totalTax)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
          England and Northern Ireland residential rates only. Your
          solicitor or conveyancer normally files the SDLT return and
          pays the tax on completion — the deadline is 14 days after
          completion. Scotland pays Land and Buildings Transaction Tax
          and Wales pays Land Transaction Tax instead.
        </p>

        <PrintButton />
      </div>
      <StickyResultBar
        label="Stamp duty to pay"
        value={gbp.format(result.totalTax)}
      />
    </div>
  );
}
