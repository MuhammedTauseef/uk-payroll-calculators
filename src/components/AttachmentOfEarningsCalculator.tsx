"use client";

import PrintButton from "@/components/PrintButton";
import StickyResultBar from "@/components/StickyResultBar";

import { useMemo, useState } from "react";
import {
  FREQUENCY_LABELS,
  calculateAttachment,
  type CouncilCountry,
  type OrderRegime,
  type PayFrequency,
} from "@/lib/attachment-of-earnings";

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

const REGIME_LABELS: Record<OrderRegime, string> = {
  "council-tax": "Council tax attachment of earnings order",
  court: "Court attachment of earnings order",
  dea: "Direct Earnings Attachment (DEA)",
};

export default function AttachmentOfEarningsCalculator() {
  const [regime, setRegime] = useState<OrderRegime>("council-tax");
  const [country, setCountry] = useState<CouncilCountry>("england");
  const [frequency, setFrequency] = useState<PayFrequency>("monthly");
  const [netPay, setNetPay] = useState("1600");
  const [debt, setDebt] = useState("1360");
  const [adminFee, setAdminFee] = useState(true);
  const [secondOrder, setSecondOrder] = useState(false);
  const [ndr, setNdr] = useState("25");
  const [per, setPer] = useState("150");
  const [priority, setPriority] = useState(true);
  const [arrearsIn, setArrearsIn] = useState("");
  const [protectedShortfallIn, setProtectedShortfallIn] = useState("");
  const [proRateDays, setProRateDays] = useState("");
  const [proRateNormalDays, setProRateNormalDays] = useState("");
  const [otherDeductions, setOtherDeductions] = useState("");
  const [startDate, setStartDate] = useState("");

  const netPayNumber = parseAmount(netPay);
  const debtNumber = parseAmount(debt);

  const result = useMemo(
    () =>
      calculateAttachment({
        regime,
        country,
        frequency,
        netPay: netPayNumber,
        debt: debtNumber,
        adminFee,
        secondOrder,
        normalDeductionRate: parseAmount(ndr),
        protectedEarningsRate: parseAmount(per),
        priority,
        arrearsCarriedIn: parseAmount(arrearsIn),
        protectedShortfallIn: parseAmount(protectedShortfallIn),
        proRateDays: parseAmount(proRateDays),
        proRateNormalDays: parseAmount(proRateNormalDays),
        otherDeductions: parseAmount(otherDeductions),
        startDate,
      }),
    [
      regime,
      country,
      frequency,
      netPayNumber,
      debtNumber,
      adminFee,
      secondOrder,
      ndr,
      per,
      priority,
      arrearsIn,
      protectedShortfallIn,
      proRateDays,
      proRateNormalDays,
      otherDeductions,
      startDate,
    ],
  );

  const periodLabel = FREQUENCY_LABELS[frequency];
  const clearDateText = result.clearDate
    ? new Date(`${result.clearDate}T00:00:00Z`).toLocaleDateString(
        "en-GB",
        { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" },
      )
    : "";

  const rateText =
    regime === "court"
      ? `Court order: ${gbp.format(result.courtDue)} due this payday against protected earnings of ${gbp.format(result.courtProtected)}.`
      : result.topBand
        ? `Top band: 17% of the first part of net pay plus 50% of the rest.`
        : `${result.rate}% of your whole net pay — the percentage applies to all of it, not just the part above the threshold.`;

  return (
    <div className="relative rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm print:border-slate-300 print:shadow-none sm:p-6">
      <div className="grid gap-4 print:hidden sm:grid-cols-2">
        <div>
          <label htmlFor="ae-regime" className={labelClass}>
            Which order do you have?
          </label>
          <select
            id="ae-regime"
            value={regime}
            onChange={(e) => setRegime(e.target.value as OrderRegime)}
            className={inputClass}
          >
            <option value="council-tax">
              Council tax attachment (percentage table)
            </option>
            <option value="court">
              Court attachment (CCJ, maintenance or fine)
            </option>
            <option value="dea">
              Direct Earnings Attachment (benefit overpayment)
            </option>
          </select>
          <p className={helperClass}>
            Three different systems share this name, each with its
            own way of setting the deduction. Check the paperwork
            — using the wrong table is the commonest reason a
            deduction looks wrong.
          </p>
        </div>

        {regime === "council-tax" && (
          <div>
            <label htmlFor="ae-country" className={labelClass}>
              Country
            </label>
            <select
              id="ae-country"
              value={country}
              onChange={(e) =>
                setCountry(e.target.value as CouncilCountry)
              }
              className={inputClass}
            >
              <option value="england">England</option>
              <option value="wales">
                Wales (orders on or after 1 April 2022)
              </option>
            </select>
            <p className={helperClass}>
              Wales raised its thresholds in 2022, so the same pay
              usually loses less there. Scotland uses earnings
              arrestment instead — do not use these tables for a
              Scottish order.
            </p>
          </div>
        )}

        <div>
          <label htmlFor="ae-frequency" className={labelClass}>
            How often are you paid?
          </label>
          <select
            id="ae-frequency"
            value={frequency}
            onChange={(e) =>
              setFrequency(e.target.value as PayFrequency)
            }
            className={inputClass}
          >
            <option value="monthly">Monthly</option>
            <option value="weekly">Weekly</option>
            <option value="fortnightly">Every 2 weeks</option>
            <option value="four-weekly">Every 4 weeks</option>
            <option value="daily">Daily</option>
          </select>
          <p className={helperClass}>
            Fortnightly and four-weekly pay is converted to a
            weekly figure, the weekly table applied, then
            multiplied back.
          </p>
        </div>

        <div>
          <label htmlFor="ae-net-pay" className={labelClass}>
            Net earnings this {periodLabel} (£)
          </label>
          <input
            id="ae-net-pay"
            type="number"
            inputMode="decimal"
            min="0"
            step="10"
            value={netPay}
            onChange={(e) => setNetPay(e.target.value)}
            className={inputClass}
          />
          <p className={helperClass}>
            Attachable pay after Income Tax, National Insurance
            and pension contributions. Overtime, bonus, commission
            and Statutory Sick Pay count; Statutory Maternity Pay
            and benefits do not — enter the attachable part only.
          </p>
        </div>

        {regime === "court" && (
          <>
            <div>
              <label htmlFor="ae-ndr" className={labelClass}>
                Normal deduction rate (£ per {periodLabel})
              </label>
              <input
                id="ae-ndr"
                type="number"
                inputMode="decimal"
                min="0"
                step="1"
                value={ndr}
                onChange={(e) => setNdr(e.target.value)}
                className={inputClass}
              />
              <p className={helperClass}>
                The fixed amount printed on your court order.
              </p>
            </div>
            <div>
              <label htmlFor="ae-per" className={labelClass}>
                Protected earnings rate (£ per {periodLabel})
              </label>
              <input
                id="ae-per"
                type="number"
                inputMode="decimal"
                min="0"
                step="1"
                value={per}
                onChange={(e) => setPer(e.target.value)}
                className={inputClass}
              />
              <p className={helperClass}>
                The minimum take-home the court set for you. The
                deduction cannot take you below it (the £1 admin
                charge can, but not below the National Minimum
                Wage).
              </p>
            </div>
            <div>
              <label htmlFor="ae-priority" className={labelClass}>
                Order type
              </label>
              <select
                id="ae-priority"
                value={priority ? "priority" : "non-priority"}
                onChange={(e) => setPriority(e.target.value === "priority")}
                className={inputClass}
              >
                <option value="priority">
                  Priority — maintenance or fine
                </option>
                <option value="non-priority">
                  Non-priority — CCJ or other civil debt
                </option>
              </select>
              <p className={helperClass}>
                Priority shortfalls carry forward to the next
                payday; non-priority shortfalls do not.
              </p>
            </div>
            {priority && (
              <>
                <div>
                  <label htmlFor="ae-arrears" className={labelClass}>
                    Arrears carried from last payday (£ — optional)
                  </label>
                  <input
                    id="ae-arrears"
                    type="number"
                    inputMode="decimal"
                    min="0"
                    step="1"
                    value={arrearsIn}
                    onChange={(e) => setArrearsIn(e.target.value)}
                    className={inputClass}
                    placeholder="e.g. 5"
                  />
                  <p className={helperClass}>
                    The unpaid part of last payday&apos;s deduction,
                    added to this payday&apos;s.
                  </p>
                </div>
                <div>
                  <label htmlFor="ae-per-shortfall" className={labelClass}>
                    Protected shortfall carried in (£ — optional)
                  </label>
                  <input
                    id="ae-per-shortfall"
                    type="number"
                    inputMode="decimal"
                    min="0"
                    step="1"
                    value={protectedShortfallIn}
                    onChange={(e) =>
                      setProtectedShortfallIn(e.target.value)
                    }
                    className={inputClass}
                    placeholder="e.g. 10"
                  />
                  <p className={helperClass}>
                    If last payday&apos;s earnings were below
                    protected earnings, the gap raises this
                    payday&apos;s protected rate.
                  </p>
                </div>
              </>
            )}
            <div>
              <label htmlFor="ae-prorate-days" className={labelClass}>
                Days this pay covers (optional)
              </label>
              <input
                id="ae-prorate-days"
                type="number"
                inputMode="numeric"
                min="0"
                step="1"
                value={proRateDays}
                onChange={(e) => setProRateDays(e.target.value)}
                className={inputClass}
                placeholder="e.g. 35"
              />
              <p className={helperClass}>
                For holiday pay in advance or a changed pay
                period: both rates are pro-rated by days.
              </p>
            </div>
            <div>
              <label htmlFor="ae-prorate-normal" className={labelClass}>
                Days in a normal pay period (optional)
              </label>
              <input
                id="ae-prorate-normal"
                type="number"
                inputMode="numeric"
                min="0"
                step="1"
                value={proRateNormalDays}
                onChange={(e) => setProRateNormalDays(e.target.value)}
                className={inputClass}
                placeholder="e.g. 28"
              />
              <p className={helperClass}>
                Leave both blank for a normal payday.
              </p>
            </div>
          </>
        )}

        {regime === "dea" && (
          <div>
            <label htmlFor="ae-other" className={labelClass}>
              Other deductions this {periodLabel} (£ — optional)
            </label>
            <input
              id="ae-other"
              type="number"
              inputMode="decimal"
              min="0"
              step="10"
              value={otherDeductions}
              onChange={(e) => setOtherDeductions(e.target.value)}
              className={inputClass}
              placeholder="e.g. 200"
            />
            <p className={helperClass}>
              Total deductions must leave at least 60% of net
              earnings; the DEA is cut down if other orders
              already use the room.
            </p>
          </div>
        )}

        {regime === "council-tax" && (
          <div>
            <label htmlFor="ae-second" className={labelClass}>
              Second council tax order?
            </label>
            <select
              id="ae-second"
              value={secondOrder ? "yes" : "no"}
              onChange={(e) => setSecondOrder(e.target.value === "yes")}
              className={inputClass}
            >
              <option value="no">No — one order</option>
              <option value="yes">
                Yes — two orders (the maximum at once)
              </option>
            </select>
            <p className={helperClass}>
              The second order applies to pay left after the
              first, so it usually falls in a lower band.
            </p>
          </div>
        )}

        <div>
          <label htmlFor="ae-debt" className={labelClass}>
            Total amount owed (£ — optional)
          </label>
          <input
            id="ae-debt"
            type="number"
            inputMode="decimal"
            min="0"
            step="10"
            value={debt}
            onChange={(e) => setDebt(e.target.value)}
            className={inputClass}
            placeholder="e.g. 1360"
          />
          <p className={helperClass}>
            For the payoff timeline: how many paydays clear the
            debt at this pay, and the total £1 admin charges.
          </p>
        </div>

        <div>
          <label htmlFor="ae-start" className={labelClass}>
            First payday (optional)
          </label>
          <input
            id="ae-start"
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className={inputClass}
          />
          <p className={helperClass}>
            With the amount owed, this estimates the date the
            debt clears if pay stays the same.
          </p>
        </div>

        <div>
          <label htmlFor="ae-admin" className={labelClass}>
            Employer £1 admin charge?
          </label>
          <select
            id="ae-admin"
            value={adminFee ? "yes" : "no"}
            onChange={(e) => setAdminFee(e.target.value === "yes")}
            className={inputClass}
          >
            <option value="yes">Yes — £1 per deduction</option>
            <option value="no">No</option>
          </select>
          <p className={helperClass}>
            Employers may deduct £1 per order each time a
            deduction is made, on top of the amount sent on. No
            £1 is taken where no deduction was possible.
          </p>
        </div>
      </div>

      <div className="mt-6 rounded-xl border border-brand-100 dark:border-brand-900 bg-brand-50 dark:bg-brand-900/30 p-5 print:mt-0 print:border-slate-300">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-brand-700 dark:text-brand-300">
          {REGIME_LABELS[regime]}
          {regime === "council-tax"
            ? ` — ${country === "england" ? "England" : "Wales"}`
            : ""}
        </h2>
        <div className="mt-2 hidden text-sm leading-relaxed text-slate-700 dark:text-slate-300 print:block">
          <p className="font-semibold text-slate-900 dark:text-slate-50">
            Attachment of earnings — inputs used
          </p>
          <p>
            {REGIME_LABELS[regime]}, net earnings{" "}
            {gbp.format(netPayNumber)} per {periodLabel}
            {debtNumber > 0
              ? `, amount owed ${gbp.format(debtNumber)}`
              : ""}
            .
          </p>
        </div>
        <p className="mt-2 text-3xl font-bold tracking-tight text-brand-800 dark:text-brand-300">
          {gbp.format(result.totalDeduction)} deducted this payday
        </p>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          {rateText}{" "}
          {result.adminCharges > 0 &&
            `Plus ${gbp.format(result.adminCharges)} employer admin. `}
          {gbp.format(result.takeHome)} reaches your bank from{" "}
          {gbp.format(netPayNumber)} net pay.
        </p>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <tbody className="divide-y divide-brand-100 dark:divide-brand-900">
              <tr>
                <td className={rowLabelClass}>Net earnings</td>
                <td className="py-2">{gbp.format(netPayNumber)}</td>
              </tr>
              <tr>
                <td className={rowLabelClass}>
                  Deduction sent to{" "}
                  {regime === "council-tax"
                    ? "the council"
                    : regime === "court"
                      ? "the court"
                      : "DWP / the local authority"}
                </td>
                <td className="py-2">{gbp.format(result.deduction)}</td>
              </tr>
              {secondOrder && regime === "council-tax" && (
                <tr>
                  <td className={rowLabelClass}>
                    Second order ({result.secondRate}% of pay left
                    after the first)
                  </td>
                  <td className="py-2">
                    {gbp.format(result.secondDeduction)}
                  </td>
                </tr>
              )}
              <tr>
                <td className={rowLabelClass}>
                  Employer admin charge
                </td>
                <td className="py-2">
                  {gbp.format(result.adminCharges)}
                </td>
              </tr>
              <tr>
                <td className={rowLabelClass}>Reaches your bank</td>
                <td className="py-2">{gbp.format(result.takeHome)}</td>
              </tr>
              {regime === "court" && (
                <>
                  <tr>
                    <td className={rowLabelClass}>
                      Shortfall this payday
                    </td>
                    <td className="py-2">
                      {gbp.format(result.courtShortfall)}
                      {result.courtShortfall > 0 &&
                        (priority
                          ? " — carried forward to next payday"
                          : " — not carried forward (non-priority)")}
                    </td>
                  </tr>
                  <tr>
                    <td className={rowLabelClass}>
                      Protected earnings next payday
                    </td>
                    <td className="py-2">
                      {gbp.format(result.protectedNextPayday)}
                    </td>
                  </tr>
                </>
              )}
              {regime === "dea" && (
                <tr>
                  <td className={rowLabelClass}>
                    Protected floor (60% of net earnings)
                  </td>
                  <td className="py-2">
                    {gbp.format(result.deaProtectedFloor)}
                    {result.deaFloorApplied &&
                      " — the floor cut this deduction down"}
                  </td>
                </tr>
              )}
              {result.paydaysToClear > 0 && (
                <>
                  <tr>
                    <td className={rowLabelClass}>
                      Paydays to clear {gbp.format(debtNumber)}
                    </td>
                    <td className="py-2">
                      {result.paydaysToClear} (final deduction{" "}
                      {gbp.format(result.finalDeduction)})
                      {clearDateText &&
                        ` — clear by ${clearDateText} if pay stays the same`}
                    </td>
                  </tr>
                  <tr>
                    <td className={rowLabelClass}>
                      Total £1 admin charges over the order
                    </td>
                    <td className="py-2">
                      {gbp.format(result.totalAdminCharges)}
                    </td>
                  </tr>
                </>
              )}
            </tbody>
          </table>
        </div>

        <div className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
          {result.cliff && (
            <p className="font-medium text-red-700 dark:text-red-300">
              Cliff-edge warning: your net pay sits just above the{" "}
              {gbp.format(result.cliff.threshold)} threshold. At{" "}
              {gbp.format(result.cliff.threshold)} exactly the
              deduction would be{" "}
              {gbp.format(result.cliff.deductionAtThreshold)} —{" "}
              {gbp.format(result.cliff.extraDeduction)} less. A
              small change in pay can move the deduction by far
              more than the pay change itself.
            </p>
          )}
          {result.noDeductionPossible && (
            <p>
              No deduction can be made this payday, and no £1
              admin charge arises on a deduction that was not
              made. The order stays live
              {regime === "court"
                ? " and the employer must tell the Centralised Attachment of Earnings Payments (CAPS) office that no deduction could be made."
                : "; if pay rises next payday the table applies again."}
            </p>
          )}
          <p>
            Variable pay changes the deduction every payday under
            the percentage tables — overtime, bonuses and sick pay
            all move the band. Compare this result with your
            payslip; your employer must tell you each deduction in
            writing.
          </p>
          <p>
            If the deduction leaves you short, free regulated debt
            advice is available from National Debtline, StepChange
            and Citizens Advice. This calculator is information,
            not debt advice.
          </p>
        </div>
        <PrintButton />
      </div>
      <StickyResultBar
        label="Deducted this payday"
        value={gbp.format(result.totalDeduction)}
      />
    </div>
  );
}
