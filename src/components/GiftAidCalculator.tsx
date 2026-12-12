"use client";

import PrintButton from "@/components/PrintButton";
import StickyResultBar from "@/components/StickyResultBar";

import { useMemo, useState } from "react";
import {
  FREQUENCY_LABELS,
  SCOTLAND_RATES,
  UK_RATES,
  calculateGiftAid,
  type GiftAidMode,
  type GiftFrequency,
  type TaxRegion,
} from "@/lib/gift-aid";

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
const rowLabelClass =
  "py-2 pr-3 font-medium text-slate-900 dark:text-slate-50";

export default function GiftAidCalculator() {
  const [mode, setMode] = useState<GiftAidMode>("donor");
  const [amountType, setAmountType] = useState<"donation" | "target">(
    "donation",
  );
  const [amount, setAmount] = useState("100");
  const [frequency, setFrequency] = useState<GiftFrequency>("one-off");
  const [region, setRegion] = useState<TaxRegion>("uk");
  const [rate, setRate] = useState("20");
  const [taxPaid, setTaxPaid] = useState("");
  const [smallDonations, setSmallDonations] = useState("5000");
  const [declaredDonations, setDeclaredDonations] = useState("400");

  const rateNumber = parseAmount(rate);
  const rates = region === "scotland" ? SCOTLAND_RATES : UK_RATES;

  const result = useMemo(
    () =>
      calculateGiftAid({
        mode,
        amount: parseAmount(amount),
        amountIsTarget: amountType === "target",
        frequency,
        ratePercent: rateNumber,
        hasTaxPaid: taxPaid.trim() !== "",
        taxPaid: parseAmount(taxPaid),
        smallDonations: parseAmount(smallDonations),
        giftAidDonationsClaimed: parseAmount(declaredDonations),
      }),
    [
      mode,
      amount,
      amountType,
      frequency,
      rateNumber,
      taxPaid,
      smallDonations,
      declaredDonations,
    ],
  );

  function handleRegionChange(next: TaxRegion) {
    setRegion(next);
    // Keep a rate that exists in the new region's list.
    const options = next === "scotland" ? SCOTLAND_RATES : UK_RATES;
    if (!options.some((o) => o.rate === rateNumber)) setRate("20");
  }

  const periodLabel =
    frequency === "one-off" ? "" : ` ${FREQUENCY_LABELS[frequency]}`;
  const recurring = frequency === "weekly" || frequency === "monthly";

  const gasdsCapText =
    result.gasdsBindingCap === "collections"
      ? "Your collections are the limit — neither cap binds, so every eligible small donation earns the 25% top-up."
      : result.gasdsBindingCap === "8000-cap"
        ? "The £8,000 cap binds: £2,000 is the most top-up a charity can claim in a tax year under the general limit, however much more is collected."
        : `The 10-times cap binds: the claim cannot exceed 10 times the Gift Aid donations claimed that year. Another ${gbp.format(result.gasdsExtraDeclaredNeeded)} of declared Gift Aid donations would unlock the full amount collected (up to the £8,000 cap).`;

  return (
    <div className="relative rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm print:border-slate-300 print:shadow-none sm:p-6">
      <div className="grid gap-4 print:hidden sm:grid-cols-2">
        <div>
          <label htmlFor="ga-mode" className={labelClass}>
            I am a…
          </label>
          <select
            id="ga-mode"
            value={mode}
            onChange={(e) => setMode(e.target.value as GiftAidMode)}
            className={inputClass}
          >
            <option value="donor">Donor — what is my gift worth?</option>
            <option value="charity">
              Charity — Small Donations Scheme (GASDS)
            </option>
          </select>
          <p className={helperClass}>
            Donor mode shows the charity top-up, your relief and
            the tax-cover check. Charity mode works out the GASDS
            top-up on small cash and contactless gifts.
          </p>
        </div>

        {mode === "donor" ? (
          <>
            <div>
              <label htmlFor="ga-amount-type" className={labelClass}>
                The amount below is…
              </label>
              <select
                id="ga-amount-type"
                value={amountType}
                onChange={(e) =>
                  setAmountType(e.target.value as "donation" | "target")
                }
                className={inputClass}
              >
                <option value="donation">What I give</option>
                <option value="target">
                  What I want the charity to receive
                </option>
              </select>
              <p className={helperClass}>
                Reverse mode divides your target by 1.25, because
                Gift Aid adds the other 25% for you.
              </p>
            </div>

            <div>
              <label htmlFor="ga-amount" className={labelClass}>
                {amountType === "target"
                  ? "Charity to receive (£)"
                  : "Donation amount (£)"}
              </label>
              <input
                id="ga-amount"
                type="number"
                inputMode="decimal"
                min="0"
                step="5"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className={inputClass}
              />
              <p className={helperClass}>
                {amountType === "target"
                  ? "The total you want in the charity's hands, Gift Aid included."
                  : "The cash you actually hand over, before Gift Aid."}
              </p>
            </div>

            <div>
              <label htmlFor="ga-frequency" className={labelClass}>
                How often?
              </label>
              <select
                id="ga-frequency"
                value={frequency}
                onChange={(e) =>
                  setFrequency(e.target.value as GiftFrequency)
                }
                className={inputClass}
              >
                <option value="one-off">One-off</option>
                <option value="weekly">Weekly</option>
                <option value="monthly">Monthly</option>
                <option value="yearly">Yearly</option>
              </select>
              <p className={helperClass}>
                Regular gifts are annualised, because the tax-cover
                rule and Self Assessment work on tax-year totals.
              </p>
            </div>

            <div>
              <label htmlFor="ga-region" className={labelClass}>
                Where do you pay Income Tax?
              </label>
              <select
                id="ga-region"
                value={region}
                onChange={(e) =>
                  handleRegionChange(e.target.value as TaxRegion)
                }
                className={inputClass}
              >
                <option value="uk">
                  England, Wales or Northern Ireland
                </option>
                <option value="scotland">Scotland</option>
              </select>
              <p className={helperClass}>
                The charity claims 25p per £1 either way; your own
                relief follows your tax rate.
              </p>
            </div>

            <div>
              <label htmlFor="ga-rate" className={labelClass}>
                Your highest Income Tax rate
              </label>
              <select
                id="ga-rate"
                value={rate}
                onChange={(e) => setRate(e.target.value)}
                className={inputClass}
              >
                {rates.map((o) => (
                  <option key={o.rate} value={o.rate}>
                    {o.label}
                  </option>
                ))}
              </select>
              <p className={helperClass}>
                Relief above the basic rate is the difference
                between your rate and 20%, on the grossed-up gift.
              </p>
            </div>

            <div>
              <label htmlFor="ga-tax-paid" className={labelClass}>
                Tax paid this tax year (£ — optional)
              </label>
              <input
                id="ga-tax-paid"
                type="number"
                inputMode="decimal"
                min="0"
                step="50"
                value={taxPaid}
                onChange={(e) => setTaxPaid(e.target.value)}
                className={inputClass}
                placeholder="e.g. 2500"
              />
              <p className={helperClass}>
                Income Tax plus Capital Gains Tax, 6 April to
                5 April. Enter it for the four-times tax-cover
                check; leave blank and the check is skipped, never
                assumed.
              </p>
            </div>
          </>
        ) : (
          <>
            <div>
              <label htmlFor="ga-small" className={labelClass}>
                Small donations collected (£ a tax year)
              </label>
              <input
                id="ga-small"
                type="number"
                inputMode="decimal"
                min="0"
                step="100"
                value={smallDonations}
                onChange={(e) => setSmallDonations(e.target.value)}
                className={inputClass}
              />
              <p className={helperClass}>
                Cash, contactless and chip-and-pin gifts of £30 or
                less, with no Gift Aid declaration.
              </p>
            </div>

            <div>
              <label htmlFor="ga-declared" className={labelClass}>
                Gift Aid donations claimed this year (£)
              </label>
              <input
                id="ga-declared"
                type="number"
                inputMode="decimal"
                min="0"
                step="50"
                value={declaredDonations}
                onChange={(e) => setDeclaredDonations(e.target.value)}
                className={inputClass}
              />
              <p className={helperClass}>
                Declared donations the charity has successfully
                claimed Gift Aid on in the same tax year. The GASDS
                claim is capped at 10 times this figure.
              </p>
            </div>
          </>
        )}
      </div>

      <div className="mt-6 rounded-xl border border-brand-100 dark:border-brand-900 bg-brand-50 dark:bg-brand-900/30 p-5 print:mt-0 print:border-slate-300">
        {mode === "donor" ? (
          <>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-brand-700 dark:text-brand-300">
              What your gift is worth
            </h2>
            <div className="mt-2 hidden text-sm leading-relaxed text-slate-700 dark:text-slate-300 print:block">
              <p className="font-semibold text-slate-900 dark:text-slate-50">
                Gift Aid — inputs used
              </p>
              <p>
                Donation {gbp.format(result.donationPerPeriod)}
                {periodLabel}, highest tax rate {rateNumber}%
                {region === "scotland" ? " (Scotland)" : ""}.
              </p>
            </div>
            <p className="mt-2 text-3xl font-bold tracking-tight text-brand-800 dark:text-brand-300">
              {gbp.format(result.charityReceivesPerPeriod)} to the
              charity{periodLabel}
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              You give {gbp.format(result.donationPerPeriod)} and
              Gift Aid adds {gbp.format(result.charityClaimPerPeriod)}{" "}
              at no extra cost to you.
              {result.donorReliefPerPeriod > 0
                ? ` At ${rateNumber}% you also claim ${gbp.format(result.donorReliefPerPeriod)} back yourself, so your real net cost is ${gbp.format(result.netCostPerPeriod)}.`
                : " At your tax rate there is no extra relief to claim back personally — the charity top-up is the whole benefit."}
            </p>

            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <tbody className="divide-y divide-brand-100 dark:divide-brand-900">
                  <tr>
                    <td className={rowLabelClass}>
                      You give{periodLabel}
                    </td>
                    <td className="py-2">
                      {gbp.format(result.donationPerPeriod)}
                    </td>
                  </tr>
                  <tr>
                    <td className={rowLabelClass}>
                      Gift Aid claimed by the charity
                    </td>
                    <td className="py-2">
                      {gbp.format(result.charityClaimPerPeriod)}
                    </td>
                  </tr>
                  <tr>
                    <td className={rowLabelClass}>
                      Charity receives in total
                    </td>
                    <td className="py-2">
                      {gbp.format(result.charityReceivesPerPeriod)}
                    </td>
                  </tr>
                  <tr>
                    <td className={rowLabelClass}>
                      You claim back ({rateNumber}% rate)
                    </td>
                    <td className="py-2">
                      {gbp.format(result.donorReliefPerPeriod)}
                      {result.donorReliefPerPeriod > 0 &&
                        " — via Self Assessment or a tax-code amendment"}
                    </td>
                  </tr>
                  <tr>
                    <td className={rowLabelClass}>Your real net cost</td>
                    <td className="py-2">
                      {gbp.format(result.netCostPerPeriod)} (
                      {gbp.format(result.netCostPerPoundReceived)} for
                      every £1 the charity receives)
                    </td>
                  </tr>
                  {recurring && (
                    <>
                      <tr>
                        <td className={rowLabelClass}>
                          Over a tax year you give
                        </td>
                        <td className="py-2">
                          {gbp.format(result.donationPerYear)}; the
                          charity receives{" "}
                          {gbp.format(result.charityReceivesPerYear)}
                        </td>
                      </tr>
                      <tr>
                        <td className={rowLabelClass}>
                          Over a tax year you claim back
                        </td>
                        <td className="py-2">
                          {gbp.format(result.donorReliefPerYear)}; net
                          cost {gbp.format(result.netCostPerYear)}
                        </td>
                      </tr>
                    </>
                  )}
                  <tr>
                    <td className={rowLabelClass}>
                      Same £1 via Payroll Giving would cost you
                    </td>
                    <td className="py-2">
                      {gbp.format(result.payrollGivingCostPerPound)}{" "}
                      (relief automatic, no claim needed; CASCs
                      excluded)
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
              {result.taxCover === "covered" && (
                <p>
                  Tax cover: covered. Your{" "}
                  {gbp.format(result.charityClaimPerYear)} of Gift
                  Aid reclaim over the tax year is within the tax
                  you paid, which supports up to{" "}
                  {gbp.format(result.maxDonationsCovered)} of Gift
                  Aid donations — {gbp.format(result.donationHeadroom)}{" "}
                  of headroom on these figures.
                </p>
              )}
              {result.taxCover === "shortfall" && (
                <p className="font-medium text-red-700 dark:text-red-300">
                  Tax cover warning: charities would reclaim{" "}
                  {gbp.format(result.charityClaimPerYear)} but you
                  paid less tax than that. The shortfall is{" "}
                  {gbp.format(result.taxShortfall)}, which HMRC may
                  ask you to pay. Your tax supports at most{" "}
                  {gbp.format(result.maxDonationsCovered)} of Gift
                  Aid donations this tax year — tell the charities
                  to stop claiming on gifts beyond that.
                </p>
              )}
              {result.taxCover === "not-checked" && (
                <p>
                  Tax cover not checked: enter the tax you paid
                  this tax year above. Your donations must not
                  exceed four times that tax, or HMRC may ask you
                  to make good the difference.
                </p>
              )}
              {rateNumber < 20 && (
                <p>
                  At the {rateNumber}% rate you claim nothing back
                  personally, and the charity still claims the full
                  25p per £1 — but the declaration is only valid if
                  you have paid enough tax overall to cover the
                  reclaim.
                </p>
              )}
              <p>
                This assumes the whole gross gift is relieved at
                your top rate. A large gift spanning two bands, or
                income in the £100,000–£125,140 Personal Allowance
                taper or the £60,000–£80,000 Child Benefit charge
                zone, changes the real relief — gross donations
                reduce adjusted net income, so relief there can
                exceed the headline rate.
              </p>
              <p>
                Working note for your tax return: Gift Aid
                donation of {gbp.format(result.donationPerYear)}{" "}
                in the tax year (gross{" "}
                {gbp.format(result.charityReceivesPerYear)}), relief
                to claim {gbp.format(result.donorReliefPerYear)} at{" "}
                {rateNumber}%. Add the date and charity for each
                gift from your own records.
              </p>
            </div>
          </>
        ) : (
          <>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-brand-700 dark:text-brand-300">
              Small Donations Scheme top-up
            </h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-brand-800 dark:text-brand-300">
              {gbp.format(result.gasdsTopUp)} top-up
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              25% of {gbp.format(result.gasdsEligibleDonations)} of
              eligible small donations. {gasdsCapText}
            </p>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <tbody className="divide-y divide-brand-100 dark:divide-brand-900">
                  <tr>
                    <td className={rowLabelClass}>
                      Small donations collected
                    </td>
                    <td className="py-2">
                      {gbp.format(parseAmount(smallDonations))}
                    </td>
                  </tr>
                  <tr>
                    <td className={rowLabelClass}>
                      Eligible after both caps
                    </td>
                    <td className="py-2">
                      {gbp.format(result.gasdsEligibleDonations)}
                    </td>
                  </tr>
                  <tr>
                    <td className={rowLabelClass}>Top-up payable</td>
                    <td className="py-2">
                      {gbp.format(result.gasdsTopUp)}
                    </td>
                  </tr>
                  <tr>
                    <td className={rowLabelClass}>
                      Headroom left under the caps
                    </td>
                    <td className="py-2">
                      {gbp.format(result.gasdsHeadroom)} of donations
                      (
                      {gbp.format(result.gasdsHeadroom * 0.25)} of
                      top-up)
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
              <p>
                The charity must have made a successful Gift Aid
                claim for the same tax year, must not have had a
                relevant penalty, and must claim within two years
                of the end of the tax year. Charities running
                charitable activities in community buildings can
                claim per building instead of the £8,000 general
                limit, but not both. GASDS is public spending, not
                tax relief, so donors cannot claim personal relief
                on these gifts.
              </p>
            </div>
          </>
        )}
        <PrintButton />
      </div>
      <StickyResultBar
        label={
          mode === "donor" ? "Charity receives" : "GASDS top-up"
        }
        value={gbp.format(
          mode === "donor"
            ? result.charityReceivesPerPeriod
            : result.gasdsTopUp,
        )}
      />
    </div>
  );
}
