"use client";

import PrintButton from "@/components/PrintButton";
import StickyResultBar from "@/components/StickyResultBar";

import { useMemo, useState } from "react";
import {
  BANDS_BY_NATION,
  NATION_AVERAGE_BAND_D,
  calculateCouncilTax,
  type Band,
  type CouncilTaxMode,
  type Household,
  type Nation,
  type PropertyStatus,
} from "@/lib/council-tax";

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

const NATION_LABELS: Record<Nation, string> = {
  england: "England",
  wales: "Wales",
  scotland: "Scotland",
};

export default function CouncilTaxCalculator() {
  const [nation, setNation] = useState<Nation>("england");
  const [mode, setMode] = useState<CouncilTaxMode>("band-d");
  const [bandD, setBandD] = useState(String(NATION_AVERAGE_BAND_D.england));
  const [currentBill, setCurrentBill] = useState("2126.22");
  const [band, setBand] = useState<Band>("D");
  const [household, setHousehold] = useState<Household>("two-plus");
  const [disabledReduction, setDisabledReduction] = useState(false);
  const [propertyStatus, setPropertyStatus] = useState<PropertyStatus>("main");
  const [secondHomePremium, setSecondHomePremium] = useState("100");
  const [emptyPremium, setEmptyPremium] = useState("100");
  const [ctrPercent, setCtrPercent] = useState("");
  const [takeHome, setTakeHome] = useState("");
  const [yearsInHome, setYearsInHome] = useState("");

  const bandDNumber = parseAmount(bandD);
  const currentBillNumber = parseAmount(currentBill);
  const takeHomeNumber = parseAmount(takeHome);
  const yearsNumber = parseAmount(yearsInHome);

  const result = useMemo(
    () =>
      calculateCouncilTax({
        nation,
        mode,
        bandD: bandDNumber,
        currentAnnualBill: currentBillNumber,
        band,
        household,
        disabledReduction,
        propertyStatus,
        secondHomePremiumPercent: parseAmount(secondHomePremium),
        emptyPremiumPercent: parseAmount(emptyPremium),
        councilTaxReductionPercent: parseAmount(ctrPercent),
        monthlyTakeHome: takeHomeNumber,
        yearsInHome: yearsNumber,
      }),
    [
      nation,
      mode,
      bandDNumber,
      currentBillNumber,
      band,
      household,
      disabledReduction,
      propertyStatus,
      secondHomePremium,
      emptyPremium,
      ctrPercent,
      takeHomeNumber,
      yearsNumber,
    ],
  );

  function handleNationChange(next: Nation) {
    setNation(next);
    // Start from that nation's 2026/27 average Band D; the user
    // can overtype it with their own council's figure.
    setBandD(String(NATION_AVERAGE_BAND_D[next]));
    if (!BANDS_BY_NATION[next].includes(band)) setBand("H");
  }

  const savingLabel =
    result.savingVsFull >= 0
      ? "Saving against the full undiscounted bill"
      : "Extra against the full bill (premium)";

  return (
    <div className="relative rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm print:border-slate-300 print:shadow-none sm:p-6">
      <div className="grid gap-4 print:hidden sm:grid-cols-2">
        <div>
          <label htmlFor="ct-nation" className={labelClass}>
            Nation
          </label>
          <select
            id="ct-nation"
            value={nation}
            onChange={(e) => handleNationChange(e.target.value as Nation)}
            className={inputClass}
          >
            <option value="england">England</option>
            <option value="wales">Wales</option>
            <option value="scotland">Scotland</option>
          </select>
          <p className={helperClass}>
            Bands and ratios differ by nation. Northern Ireland has
            no council tax — it has domestic rates instead.
          </p>
        </div>

        <div>
          <label htmlFor="ct-mode" className={labelClass}>
            What do you know?
          </label>
          <select
            id="ct-mode"
            value={mode}
            onChange={(e) => setMode(e.target.value as CouncilTaxMode)}
            className={inputClass}
          >
            <option value="band-d">My council&apos;s Band D charge</option>
            <option value="current-bill">
              My current annual bill (work Band D backwards)
            </option>
          </select>
          <p className={helperClass}>
            Most people know their own bill, not their council&apos;s
            Band D. The second option derives Band D from your bill
            and band, then prices every band from it.
          </p>
        </div>

        {mode === "band-d" ? (
          <div>
            <label htmlFor="ct-band-d" className={labelClass}>
              Band D charge (£ a year)
            </label>
            <input
              id="ct-band-d"
              type="number"
              inputMode="decimal"
              min="0"
              step="1"
              value={bandD}
              onChange={(e) => setBandD(e.target.value)}
              className={inputClass}
            />
            <p className={helperClass}>
              Starts at the {NATION_LABELS[nation]} 2026/27 average
              of {gbp.format(NATION_AVERAGE_BAND_D[nation])} — an
              average, not your bill. Replace it with the Band D
              figure on your council tax bill or council website
              {nation === "scotland"
                ? ". Scottish figures here exclude water and sewerage charges, which are added on top."
                : "."}
            </p>
          </div>
        ) : (
          <div>
            <label htmlFor="ct-current-bill" className={labelClass}>
              Your current annual bill (£)
            </label>
            <input
              id="ct-current-bill"
              type="number"
              inputMode="decimal"
              min="0"
              step="1"
              value={currentBill}
              onChange={(e) => setCurrentBill(e.target.value)}
              className={inputClass}
            />
            <p className={helperClass}>
              Enter the bill as you actually pay it, and set the
              household, premium and reduction options below to
              match — they are divided back out to find Band D.
            </p>
          </div>
        )}

        <div>
          <label htmlFor="ct-band" className={labelClass}>
            Your council tax band
          </label>
          <select
            id="ct-band"
            value={band}
            onChange={(e) => setBand(e.target.value as Band)}
            className={inputClass}
          >
            {BANDS_BY_NATION[nation].map((b) => (
              <option key={b} value={b}>
                Band {b}
              </option>
            ))}
          </select>
          <p className={helperClass}>
            Printed on your bill. {nation === "wales"
              ? "Wales has nine bands, A to I."
              : "Bands run from A (lowest) to H (highest)."}
          </p>
        </div>

        <div>
          <label htmlFor="ct-household" className={labelClass}>
            Who lives there?
          </label>
          <select
            id="ct-household"
            value={household}
            onChange={(e) => setHousehold(e.target.value as Household)}
            className={inputClass}
          >
            <option value="two-plus">Two or more counted adults — full bill</option>
            <option value="one">One counted adult — 25% off</option>
            <option value="none-counted">
              No counted adults (all disregarded) — 50% off
            </option>
            <option value="exempt">
              All full-time students or all severely mentally impaired — exempt
            </option>
          </select>
          <p className={helperClass}>
            Students, live-in carers and some others are
            &ldquo;disregarded&rdquo; and do not count. Discounts
            must be claimed from the council; they are not automatic.
          </p>
        </div>

        <div>
          <label htmlFor="ct-disabled" className={labelClass}>
            Disabled band reduction?
          </label>
          <select
            id="ct-disabled"
            value={disabledReduction ? "yes" : "no"}
            onChange={(e) => setDisabledReduction(e.target.value === "yes")}
            className={inputClass}
          >
            <option value="no">No</option>
            <option value="yes">Yes — charged one band lower</option>
          </select>
          <p className={helperClass}>
            For a home adapted for a disabled resident — an extra
            room, bathroom or kitchen, or indoor wheelchair space.
            Band A is charged below Band A instead.
          </p>
        </div>

        <div>
          <label htmlFor="ct-status" className={labelClass}>
            Property status
          </label>
          <select
            id="ct-status"
            value={propertyStatus}
            onChange={(e) => setPropertyStatus(e.target.value as PropertyStatus)}
            className={inputClass}
          >
            <option value="main">Main home</option>
            <option value="second">Second home (furnished, nobody resident)</option>
            <option value="empty">Long-term empty (unfurnished)</option>
          </select>
          <p className={helperClass}>
            A rented-out home where tenants live is their main
            home, not a second home — no premium should apply.
          </p>
        </div>

        {propertyStatus === "second" && (
          <div>
            <label htmlFor="ct-second-premium" className={labelClass}>
              Second-home premium (% on top)
            </label>
            <input
              id="ct-second-premium"
              type="number"
              inputMode="decimal"
              min="0"
              max="300"
              step="5"
              value={secondHomePremium}
              onChange={(e) => setSecondHomePremium(e.target.value)}
              className={inputClass}
            />
            <p className={helperClass}>
              England: councils may add up to 100% since April 2025.
              Wales: up to 300%. Check your council&apos;s rate —
              exceptions apply, for example a home actively
              marketed for sale or let.
            </p>
          </div>
        )}

        {propertyStatus === "empty" && (
          <div>
            <label htmlFor="ct-empty-premium" className={labelClass}>
              How long empty and unfurnished?
            </label>
            <select
              id="ct-empty-premium"
              value={emptyPremium}
              onChange={(e) => setEmptyPremium(e.target.value)}
              className={inputClass}
            >
              <option value="0">Under 1 year — no premium</option>
              <option value="100">1 to 5 years — 100% premium</option>
              <option value="200">5 to 10 years — 200% premium</option>
              <option value="300">10 years or more — 300% premium</option>
            </select>
            <p className={helperClass}>
              England tiers. A 100% premium means paying double;
              300% means paying four times the standard bill.
            </p>
          </div>
        )}

        <div>
          <label htmlFor="ct-ctr" className={labelClass}>
            Council Tax Reduction awarded (% — optional)
          </label>
          <input
            id="ct-ctr"
            type="number"
            inputMode="decimal"
            min="0"
            max="100"
            step="1"
            value={ctrPercent}
            onChange={(e) => setCtrPercent(e.target.value)}
            className={inputClass}
            placeholder="e.g. 50"
          />
          <p className={helperClass}>
            For low-income households, claimed from the council.
            Enter the percentage your council has awarded; it comes
            off what is left after discounts.
          </p>
        </div>

        <div>
          <label htmlFor="ct-take-home" className={labelClass}>
            Monthly take-home pay (£ — optional)
          </label>
          <input
            id="ct-take-home"
            type="number"
            inputMode="decimal"
            min="0"
            step="50"
            value={takeHome}
            onChange={(e) => setTakeHome(e.target.value)}
            className={inputClass}
            placeholder="e.g. 2800"
          />
          <p className={helperClass}>
            For the payroll view: council tax as a share of the
            money that actually lands in your account each month.
          </p>
        </div>

        <div>
          <label htmlFor="ct-years" className={labelClass}>
            Years lived in this home (optional)
          </label>
          <input
            id="ct-years"
            type="number"
            inputMode="numeric"
            min="0"
            step="1"
            value={yearsInHome}
            onChange={(e) => setYearsInHome(e.target.value)}
            className={inputClass}
            placeholder="e.g. 6"
          />
          <p className={helperClass}>
            For the challenge estimate: what dropping one band
            could be worth over the time you have lived there.
          </p>
        </div>
      </div>

      <div className="mt-6 rounded-xl border border-brand-100 dark:border-brand-900 bg-brand-50 dark:bg-brand-900/30 p-5 print:mt-0 print:border-slate-300">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-brand-700 dark:text-brand-300">
          Your council tax
        </h2>

        <div className="mt-2 hidden text-sm leading-relaxed text-slate-700 dark:text-slate-300 print:block">
          <p className="font-semibold text-slate-900 dark:text-slate-50">
            Council tax — inputs used
          </p>
          <p>
            {NATION_LABELS[nation]}, Band {band}, Band D{" "}
            {gbp.format(result.bandD)}
            {mode === "current-bill"
              ? ` (derived from a ${gbp.format(currentBillNumber)} bill)`
              : ""}
            .
          </p>
        </div>

        <p className="mt-2 text-3xl font-bold tracking-tight text-brand-800 dark:text-brand-300">
          {gbp.format(result.annualBill)} a year
        </p>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          {gbp.format(result.monthly10)} a month over 10
          instalments, or {gbp.format(result.monthly12)} a month
          spread over 12.
          {mode === "current-bill" &&
            ` That works back to a Band D charge of ${gbp.format(result.bandD)} for your council.`}
        </p>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <tbody className="divide-y divide-brand-100 dark:divide-brand-900">
              <tr>
                <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">
                  Monthly over 10 instalments (usually April to January)
                </td>
                <td className="py-2">{gbp.format(result.monthly10)}</td>
              </tr>
              <tr>
                <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">
                  Monthly over 12 instalments
                </td>
                <td className="py-2">{gbp.format(result.monthly12)}</td>
              </tr>
              <tr>
                <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">
                  Set aside each month (covers February and March)
                </td>
                <td className="py-2">{gbp.format(result.setAsidePerMonth)}</td>
              </tr>
              <tr>
                <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">
                  Weekly equivalent
                </td>
                <td className="py-2">{gbp.format(result.weekly)}</td>
              </tr>
              <tr>
                <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">
                  Per day
                </td>
                <td className="py-2">{gbp.format(result.perDay)}</td>
              </tr>
              <tr>
                <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">
                  {savingLabel}
                </td>
                <td className="py-2">
                  {gbp.format(Math.abs(result.savingVsFull))} a year
                </td>
              </tr>
              <tr>
                <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">
                  If your band dropped one letter
                </td>
                <td className="py-2">
                  {result.oneBandDownSaving > 0 ? (
                    <>
                      {gbp.format(result.oneBandDownAnnual)} a year —
                      saving {gbp.format(result.oneBandDownSaving)} a
                      year
                      {yearsNumber > 0 &&
                        `, about ${gbp.format(result.oneBandDownBackdated)} over ${yearsNumber} years at today&apos;s rates`}
                    </>
                  ) : band === "A" ? (
                    "Band A is already the lowest band"
                  ) : (
                    "No saving at your current settings"
                  )}
                </td>
              </tr>
              {takeHomeNumber > 0 && (
                <tr>
                  <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">
                    Share of your monthly take-home pay
                  </td>
                  <td className="py-2">
                    {result.percentOfTakeHome.toFixed(1)}% (
                    {gbp.format(result.monthly12)} of{" "}
                    {gbp.format(takeHomeNumber)}, spread over 12
                    months)
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <h3 className="mt-5 text-sm font-semibold text-slate-900 dark:text-slate-50">
          Every band at this Band D ({NATION_LABELS[nation]})
        </h3>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          Full charges before discounts, premiums or Council Tax
          Reduction. Your band is highlighted.
        </p>
        <div className="mt-2 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-brand-100 dark:border-brand-900">
                <th className="py-2 pr-3 font-semibold text-slate-700 dark:text-slate-300">
                  Band
                </th>
                <th className="py-2 pr-3 font-semibold text-slate-700 dark:text-slate-300">
                  Fraction of Band D
                </th>
                <th className="py-2 pr-3 font-semibold text-slate-700 dark:text-slate-300">
                  A year
                </th>
                <th className="py-2 font-semibold text-slate-700 dark:text-slate-300">
                  A month (12)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-100 dark:divide-brand-900">
              {result.allBandRows.map((row) => (
                <tr
                  key={row.band}
                  className={
                    row.band === band
                      ? "bg-brand-100 font-semibold text-slate-900 dark:bg-brand-900/60 dark:text-slate-50"
                      : "text-slate-700 dark:text-slate-300"
                  }
                >
                  <td className="py-2 pr-3">Band {row.band}</td>
                  <td className="py-2 pr-3">{row.ratioLabel}</td>
                  <td className="py-2 pr-3">{gbp.format(row.annual)}</td>
                  <td className="py-2">{gbp.format(row.monthly12)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
          <p>
            February and March are not free months on the
            10-instalment plan — the year is simply paid in ten
            larger chunks. Setting aside the 12-month figure every
            month smooths the bill across the whole year, and in
            England and Wales you have a legal right to ask the
            council for 12 instalments instead.
          </p>
          {nation === "scotland" && (
            <p>
              Scottish council tax bills also include water and
              sewerage charges on top of the figures above, so the
              total on your bill will be higher than this result.
            </p>
          )}
          <p>
            Challenging your band is free, but it can move up as
            well as down, and neighbours in similar homes may be
            reviewed too. Keep paying the current bill while any
            challenge is decided.
          </p>
        </div>

        <PrintButton />
      </div>
      <StickyResultBar
        label="Council tax per year"
        value={gbp.format(result.annualBill)}
      />
    </div>
  );
}
