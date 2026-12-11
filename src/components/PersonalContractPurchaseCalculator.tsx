"use client";

import PrintButton from "@/components/PrintButton";
import StickyResultBar from "@/components/StickyResultBar";

import { useMemo, useState } from "react";
import { calculatePcp } from "@/lib/personal-contract-purchase";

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
const hintClass = "mt-1 text-xs text-slate-500 dark:text-slate-400";
const rowLabelClass =
  "py-2 pr-3 font-medium text-slate-900 dark:text-slate-50";

export default function PersonalContractPurchaseCalculator() {
  const [carPrice, setCarPrice] = useState("25000");
  const [deposit, setDeposit] = useState("3000");
  const [termMonths, setTermMonths] = useState("48");
  const [apr, setApr] = useState("8.9");
  const [balloon, setBalloon] = useState("11000");
  const [loanApr, setLoanApr] = useState("6.9");
  const [mileageAllowance, setMileageAllowance] = useState("10000");
  const [expectedMiles, setExpectedMiles] = useState("10000");
  const [excessCharge, setExcessCharge] = useState("10");
  const [expectedEndValue, setExpectedEndValue] = useState("11000");
  const [optionFee, setOptionFee] = useState("0");
  const [takeHome, setTakeHome] = useState("");

  const input = useMemo(
    () => ({
      carPrice: parseAmount(carPrice),
      deposit: parseAmount(deposit),
      termMonths: parseAmount(termMonths),
      aprPercent: parseAmount(apr),
      balloon: parseAmount(balloon),
      loanAprPercent: parseAmount(loanApr),
      annualMileageAllowance: parseAmount(mileageAllowance),
      expectedAnnualMiles: parseAmount(expectedMiles),
      excessChargePencePerMile: parseAmount(excessCharge),
      expectedEndValue: parseAmount(expectedEndValue),
      optionFee: parseAmount(optionFee),
      monthlyTakeHome: parseAmount(takeHome),
    }),
    [
      carPrice,
      deposit,
      termMonths,
      apr,
      balloon,
      loanApr,
      mileageAllowance,
      expectedMiles,
      excessCharge,
      expectedEndValue,
      optionFee,
      takeHome,
    ],
  );

  const result = useMemo(() => calculatePcp(input), [input]);

  const equityNote =
    result.equity > 0
      ? `The car is expected to be worth ${gbp.format(result.equity)} more than the balloon — that equity can go towards the deposit on your next car, or you could pay the balloon and sell the car yourself.`
      : result.equity < 0
        ? `The car is expected to be worth ${gbp.format(Math.abs(result.equity))} less than the balloon. Hand it back within the mileage limit and in fair condition and that shortfall is the lender's problem, not yours.`
        : "The car is expected to be worth exactly the balloon, so there is no equity either way — hand it back, pay the balloon, or part-exchange for the same money.";

  return (
    <div className="relative rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm print:border-slate-300 print:shadow-none sm:p-6">
      <div className="grid gap-4 print:hidden sm:grid-cols-2">
        <div>
          <label htmlFor="pcp-car-price" className={labelClass}>
            Car price (£)
          </label>
          <input
            id="pcp-car-price"
            type="number"
            inputMode="decimal"
            min="0"
            step="500"
            value={carPrice}
            onChange={(e) => setCarPrice(e.target.value)}
            className={inputClass}
          />
          <p className={hintClass}>
            The cash price of the car, before any finance.
          </p>
        </div>

        <div>
          <label htmlFor="pcp-deposit" className={labelClass}>
            Deposit (£)
          </label>
          <input
            id="pcp-deposit"
            type="number"
            inputMode="decimal"
            min="0"
            step="250"
            value={deposit}
            onChange={(e) => setDeposit(e.target.value)}
            className={inputClass}
          />
          <p className={hintClass}>
            Cash plus part-exchange plus any manufacturer deposit
            contribution. Usually about 10% of the price.
          </p>
        </div>

        <div>
          <label htmlFor="pcp-term" className={labelClass}>
            Term
          </label>
          <select
            id="pcp-term"
            value={termMonths}
            onChange={(e) => setTermMonths(e.target.value)}
            className={inputClass}
          >
            <option value="24">24 months (2 years)</option>
            <option value="36">36 months (3 years)</option>
            <option value="48">48 months (4 years)</option>
            <option value="60">60 months (5 years)</option>
          </select>
          <p className={hintClass}>
            PCP terms are typically 24 to 48 months, sometimes up
            to 60.
          </p>
        </div>

        <div>
          <label htmlFor="pcp-apr" className={labelClass}>
            PCP APR (%)
          </label>
          <input
            id="pcp-apr"
            type="number"
            inputMode="decimal"
            min="0"
            step="0.1"
            value={apr}
            onChange={(e) => setApr(e.target.value)}
            className={inputClass}
          />
          <p className={hintClass}>
            Illustrative December 2026 figure — mainstream
            representative APRs were roughly 7.6% to 9.9%. Use the
            APR on your own quote.
          </p>
        </div>

        <div>
          <label htmlFor="pcp-balloon" className={labelClass}>
            Balloon / guaranteed future value (£)
          </label>
          <input
            id="pcp-balloon"
            type="number"
            inputMode="decimal"
            min="0"
            step="250"
            value={balloon}
            onChange={(e) => setBalloon(e.target.value)}
            className={inputClass}
          />
          <p className={hintClass}>
            The optional final payment set by the finance company
            — currently {result.balloonPercentOfPrice.toFixed(0)}%
            of the car price. You pay it only to own the car.
          </p>
        </div>

        <div>
          <label htmlFor="pcp-loan-apr" className={labelClass}>
            Personal loan APR (%) for comparison
          </label>
          <input
            id="pcp-loan-apr"
            type="number"
            inputMode="decimal"
            min="0"
            step="0.1"
            value={loanApr}
            onChange={(e) => setLoanApr(e.target.value)}
            className={inputClass}
          />
          <p className={hintClass}>
            Illustrative December 2026 figure — good-credit loans
            started from about 5.9%.
          </p>
        </div>

        <div>
          <label htmlFor="pcp-mileage-allowance" className={labelClass}>
            Mileage allowance (miles a year)
          </label>
          <input
            id="pcp-mileage-allowance"
            type="number"
            inputMode="numeric"
            min="0"
            step="1000"
            value={mileageAllowance}
            onChange={(e) => setMileageAllowance(e.target.value)}
            className={inputClass}
          />
          <p className={hintClass}>
            The annual limit in the agreement — commonly 8,000 to
            12,000 miles a year.
          </p>
        </div>

        <div>
          <label htmlFor="pcp-expected-miles" className={labelClass}>
            Miles you expect to drive (a year)
          </label>
          <input
            id="pcp-expected-miles"
            type="number"
            inputMode="numeric"
            min="0"
            step="1000"
            value={expectedMiles}
            onChange={(e) => setExpectedMiles(e.target.value)}
            className={inputClass}
          />
          <p className={hintClass}>
            Be honest here — miles over the allowance are charged
            if you hand the car back.
          </p>
        </div>

        <div>
          <label htmlFor="pcp-excess-charge" className={labelClass}>
            Excess mileage charge (pence per mile)
          </label>
          <input
            id="pcp-excess-charge"
            type="number"
            inputMode="decimal"
            min="0"
            step="1"
            value={excessCharge}
            onChange={(e) => setExcessCharge(e.target.value)}
            className={inputClass}
          />
          <p className={hintClass}>
            Typically 5p to 15p a mile on mainstream cars, more
            for premium models. Check your agreement.
          </p>
        </div>

        <div>
          <label htmlFor="pcp-end-value" className={labelClass}>
            Expected value at the end (£)
          </label>
          <input
            id="pcp-end-value"
            type="number"
            inputMode="decimal"
            min="0"
            step="250"
            value={expectedEndValue}
            onChange={(e) => setExpectedEndValue(e.target.value)}
            className={inputClass}
          />
          <p className={hintClass}>
            What the car might actually be worth when the term
            ends — above the balloon means equity.
          </p>
        </div>

        <div>
          <label htmlFor="pcp-option-fee" className={labelClass}>
            Option-to-purchase / admin fee (£)
          </label>
          <input
            id="pcp-option-fee"
            type="number"
            inputMode="decimal"
            min="0"
            step="10"
            value={optionFee}
            onChange={(e) => setOptionFee(e.target.value)}
            className={inputClass}
          />
          <p className={hintClass}>
            Some agreements add a fee of about £10 to £500,
            payable with the balloon if you keep the car.
          </p>
        </div>

        <div>
          <label htmlFor="pcp-take-home" className={labelClass}>
            Monthly take-home pay (£, optional)
          </label>
          <input
            id="pcp-take-home"
            type="number"
            inputMode="decimal"
            min="0"
            step="50"
            value={takeHome}
            onChange={(e) => setTakeHome(e.target.value)}
            className={inputClass}
          />
          <p className={hintClass}>
            Leave blank to hide it. Shows the monthly payment as
            a share of the pay that actually reaches your account.
          </p>
        </div>
      </div>

      <div className="mt-6 rounded-xl border border-brand-100 dark:border-brand-900 bg-brand-50 dark:bg-brand-900/30 p-5 print:mt-0 print:border-slate-300">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-brand-700 dark:text-brand-300">
          Your PCP monthly payment
        </h2>

        <div className="mt-2 hidden text-sm leading-relaxed text-slate-700 dark:text-slate-300 print:block">
          <p className="font-semibold text-slate-900 dark:text-slate-50">
            Personal contract purchase — inputs used
          </p>
          <p>
            {gbp.format(input.carPrice)} car, {gbp.format(input.deposit)}{" "}
            deposit, {input.termMonths} months at {input.aprPercent}%
            APR, {gbp.format(input.balloon)} balloon.
          </p>
        </div>

        <p className="mt-2 text-3xl font-bold tracking-tight text-brand-800 dark:text-brand-300">
          {gbp.format(result.pcpMonthly)} a month
        </p>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          Plus the {gbp.format(input.deposit)} deposit up front
          and, only if you want to own the car, the{" "}
          {gbp.format(input.balloon)} balloon at the end.
          {result.monthlyAsPercentOfTakeHome !== null
            ? ` That is ${result.monthlyAsPercentOfTakeHome.toFixed(1)}% of your monthly take-home pay.`
            : ""}
        </p>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <tbody className="divide-y divide-brand-100 dark:divide-brand-900">
              <tr>
                <td className={rowLabelClass}>
                  Total if you hand the car back
                </td>
                <td className="py-2">
                  {gbp.format(result.totalHandBack)}
                  {result.excessMileageCharge > 0
                    ? ` (including ${gbp.format(result.excessMileageCharge)} excess mileage)`
                    : ""}
                </td>
              </tr>
              <tr>
                <td className={rowLabelClass}>
                  Total to own the car
                </td>
                <td className="py-2">{gbp.format(result.totalToOwn)}</td>
              </tr>
              <tr>
                <td className={rowLabelClass}>Cost of credit</td>
                <td className="py-2">
                  {gbp.format(result.costOfCredit)} over the cash
                  price
                </td>
              </tr>
              <tr>
                <td className={rowLabelClass}>Excess mileage charge</td>
                <td className="py-2">
                  {result.excessMileageCharge > 0
                    ? `${gbp.format(result.excessMileageCharge)} for ${result.excessMilesTotal.toLocaleString("en-GB")} miles over the allowance`
                    : "None at the mileage entered"}
                </td>
              </tr>
              <tr>
                <td className={rowLabelClass}>Equity at the end</td>
                <td className="py-2">
                  {result.equity >= 0
                    ? gbp.format(result.equity)
                    : `−${gbp.format(Math.abs(result.equity))}`}{" "}
                  (expected value minus balloon)
                </td>
              </tr>
              <tr>
                <td className={rowLabelClass}>
                  Voluntary termination halfway figure
                </td>
                <td className="py-2">
                  {gbp.format(result.vtHalf)}
                  {result.vtMonthReached !== null
                    ? ` — reached at month ${result.vtMonthReached} of ${input.termMonths}`
                    : " — not reached during the term"}
                </td>
              </tr>
              <tr>
                <td className={rowLabelClass}>
                  Saving for the balloon alongside
                </td>
                <td className="py-2">
                  {gbp.format(result.sinkingFundMonthly)} a month —
                  PCP plus saving is{" "}
                  {gbp.format(result.pcpPlusSinkingMonthly)} a month
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-brand-100 dark:border-brand-900">
                <th className="py-2 pr-3 font-semibold text-slate-900 dark:text-slate-50">
                  Same car, three ways
                </th>
                <th className="py-2 pr-3 font-semibold text-slate-900 dark:text-slate-50">
                  Monthly
                </th>
                <th className="py-2 pr-3 font-semibold text-slate-900 dark:text-slate-50">
                  Total to own
                </th>
                <th className="py-2 font-semibold text-slate-900 dark:text-slate-50">
                  Interest
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-100 dark:divide-brand-900">
              <tr>
                <td className={rowLabelClass}>PCP</td>
                <td className="py-2 pr-3">
                  {gbp.format(result.pcpMonthly)}
                </td>
                <td className="py-2 pr-3">
                  {gbp.format(result.totalToOwn)}
                </td>
                <td className="py-2">
                  {gbp.format(result.costOfCredit)}
                </td>
              </tr>
              <tr>
                <td className={rowLabelClass}>Hire purchase</td>
                <td className="py-2 pr-3">
                  {gbp.format(result.hpMonthly)}
                </td>
                <td className="py-2 pr-3">
                  {gbp.format(result.hpTotal)}
                </td>
                <td className="py-2">{gbp.format(result.hpInterest)}</td>
              </tr>
              <tr>
                <td className={rowLabelClass}>Personal loan</td>
                <td className="py-2 pr-3">
                  {gbp.format(result.loanMonthly)}
                </td>
                <td className="py-2 pr-3">
                  {gbp.format(result.loanTotal)}
                </td>
                <td className="py-2">
                  {gbp.format(result.loanInterest)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
          <p>
            PCP is {gbp.format(result.hpMonthly - result.pcpMonthly)}{" "}
            a month cheaper than hire purchase here, but keeping
            the car costs {gbp.format(result.pcpExtraInterestVsHp)}{" "}
            more in interest, because interest is charged on the
            balloon for the whole term without reducing it.
          </p>
          <p>{equityNote}</p>
          <p>
            Figures use the effective monthly rate from the APR.
            A lender quote may differ by a few pounds a month
            because of fees, payment dates and rate convention —
            compare the total amount payable on the quote itself.
          </p>
        </div>

        <PrintButton />
      </div>
      <StickyResultBar
        label="PCP monthly payment"
        value={`${gbp.format(result.pcpMonthly)}/month`}
      />
    </div>
  );
}
