"use client";

import PrintButton from "@/components/PrintButton";
import StickyResultBar from "@/components/StickyResultBar";

import { useMemo, useState } from "react";
import {
  calculateSettlement,
  type NoticeHandling,
  type PaymentTiming,
  type SettlementMode,
  type SettlementNation,
} from "@/lib/settlement-agreement";

const gbp = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
});

function parseAmount(value: string): number {
  const n = Number(value.replace(/[^0-9.]/g, ""));
  return Number.isFinite(n) ? n : 0;
}

function parseOptional(value: string): number | undefined {
  return value.trim() === "" ? undefined : parseAmount(value);
}

const inputClass =
  "w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2.5 text-base text-slate-900 dark:text-slate-50 shadow-sm transition focus:border-brand-700 focus:outline-none focus:ring-1 focus:ring-brand-700";
const labelClass = "block text-sm font-medium text-slate-700 dark:text-slate-300";
const helperClass = "mt-1 text-xs text-slate-500 dark:text-slate-400";
const groupClass =
  "text-sm font-semibold uppercase tracking-wide text-slate-900 dark:text-slate-50";

export default function SettlementAgreementCalculator() {
  const [age, setAge] = useState("45");
  const [years, setYears] = useState("8");
  const [salary, setSalary] = useState("41600");
  const [daysPerWeek, setDaysPerWeek] = useState("5");
  const [noticeWeeks, setNoticeWeeks] = useState("12");
  const [noticeHandling, setNoticeHandling] =
    useState<NoticeHandling>("pilon");
  const [holidayDays, setHolidayDays] = useState("6");
  const [isRedundancy, setIsRedundancy] = useState(true);
  const [nation, setNation] = useState<SettlementNation>("gb");
  const [mode, setMode] = useState<SettlementMode>("itemised");
  const [totalOffer, setTotalOffer] = useState("33070");
  const [exGratia, setExGratia] = useState("15000");
  const [arrears, setArrears] = useState("");
  const [covenant, setCovenant] = useState("");
  const [pension, setPension] = useState("");
  const [legal, setLegal] = useState("500");
  const [enteredRedundancy, setEnteredRedundancy] = useState("");
  const [enteredPilon, setEnteredPilon] = useState("");
  const [enteredHoliday, setEnteredHoliday] = useState("");
  const [otherIncome, setOtherIncome] = useState("30000");
  const [furtherIncome, setFurtherIncome] = useState("");
  const [timing, setTiming] = useState<PaymentTiming>("before-p45");
  const [studentLoan, setStudentLoan] = useState(false);

  const result = useMemo(
    () =>
      calculateSettlement({
        ageOnLeaving: parseAmount(age),
        completeYears: parseAmount(years),
        annualSalary: parseAmount(salary),
        daysPerWeek: parseAmount(daysPerWeek),
        contractualNoticeWeeks: parseAmount(noticeWeeks),
        noticeHandling,
        holidayDaysOwed: parseAmount(holidayDays),
        isRedundancy,
        nation,
        mode,
        totalOffer: parseAmount(totalOffer),
        exGratia: parseAmount(exGratia),
        arrears: parseAmount(arrears),
        covenantPayment: parseAmount(covenant),
        pensionContribution: parseAmount(pension),
        legalFeeContribution: parseAmount(legal),
        enteredStatutoryRedundancy: parseOptional(enteredRedundancy),
        enteredPilon: parseOptional(enteredPilon),
        enteredHolidayPay: parseOptional(enteredHoliday),
        otherIncome: parseAmount(otherIncome),
        expectedFurtherIncome: parseAmount(furtherIncome),
        paymentTiming: timing,
        hasStudentLoan: studentLoan,
      }),
    [
      age,
      years,
      salary,
      daysPerWeek,
      noticeWeeks,
      noticeHandling,
      holidayDays,
      isRedundancy,
      nation,
      mode,
      totalOffer,
      exGratia,
      arrears,
      covenant,
      pension,
      legal,
      enteredRedundancy,
      enteredPilon,
      enteredHoliday,
      otherIncome,
      furtherIncome,
      timing,
      studentLoan,
    ],
  );

  const rows: { label: string; value: string }[] = [
    {
      label: "Statutory redundancy pay (counts towards the £30,000)",
      value: gbp.format(result.statutoryRedundancy),
    },
    {
      label:
        mode === "lump-sum"
          ? "Compensation in the lump sum, after any PENP slice"
          : "Ex-gratia compensation, after any PENP slice",
      value: gbp.format(result.exGratiaAfterPenp),
    },
    {
      label: "Qualifying termination payment",
      value: gbp.format(result.qualifyingTerminationPayment),
    },
    {
      label: "Tax-free within the £30,000 exemption",
      value: gbp.format(result.taxFreeAmount),
    },
    {
      label: "Above £30,000 — income tax, no employee NI",
      value: gbp.format(result.excessOverExemption),
    },
    {
      label: "Earnings elements — tax and NI in full",
      value: gbp.format(result.earningsElements),
    },
    {
      label: "Estimated income tax on the settlement",
      value: gbp.format(result.incomeTax),
    },
    {
      label: "Estimated employee National Insurance",
      value: gbp.format(result.employeeNi),
    },
    {
      label: "Statutory floor — owed without signing",
      value: gbp.format(result.statutoryFloor),
    },
    {
      label: `Offer above the floor (${result.offerGapMonths.toFixed(2)} months of salary)`,
      value: gbp.format(result.offerGap),
    },
    {
      label: "Employer Class 1A NI on the excess (their cost, not yours)",
      value: gbp.format(result.employerClass1A),
    },
    {
      label: "One more month as ex-gratia would be worth, net",
      value: gbp.format(result.extraMonthExGratiaNet),
    },
    {
      label: "One more month as notice pay would be worth, net",
      value: gbp.format(result.extraMonthNoticeNet),
    },
  ];

  return (
    <div className="relative rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm print:border-slate-300 print:shadow-none sm:p-6">
      <div className="grid gap-4 print:hidden sm:grid-cols-2">
        <p className={`${groupClass} sm:col-span-2`}>About you</p>

        <div>
          <label htmlFor="sa-age" className={labelClass}>
            Age on leaving date
          </label>
          <input
            id="sa-age"
            type="number"
            inputMode="numeric"
            min="16"
            max="100"
            value={age}
            onChange={(e) => setAge(e.target.value)}
            className={inputClass}
          />
          <p className={helperClass}>
            Statutory redundancy is built year by year from your age
            in each year of service, not your age today.
          </p>
        </div>

        <div>
          <label htmlFor="sa-years" className={labelClass}>
            Complete years of service
          </label>
          <input
            id="sa-years"
            type="number"
            inputMode="numeric"
            min="0"
            max="60"
            value={years}
            onChange={(e) => setYears(e.target.value)}
            className={inputClass}
          />
          <p className={helperClass}>
            Statutory redundancy needs at least 2 years and a genuine
            redundancy; at most 20 years count.
          </p>
        </div>

        <div>
          <label htmlFor="sa-salary" className={labelClass}>
            Gross annual salary (£)
          </label>
          <input
            id="sa-salary"
            type="number"
            inputMode="decimal"
            min="0"
            step="100"
            value={salary}
            onChange={(e) => setSalary(e.target.value)}
            className={inputClass}
          />
          <p className={helperClass}>
            Weekly pay is salary divided by 52 — currently{" "}
            {gbp.format(result.weeklyPay)} a week,{" "}
            {gbp.format(result.monthlySalary)} a month.
          </p>
        </div>

        <div>
          <label htmlFor="sa-days" className={labelClass}>
            Days worked per week
          </label>
          <input
            id="sa-days"
            type="number"
            inputMode="numeric"
            min="1"
            max="7"
            value={daysPerWeek}
            onChange={(e) => setDaysPerWeek(e.target.value)}
            className={inputClass}
          />
          <p className={helperClass}>
            For the holiday daily rate: salary divided by 52 times
            your working days (260 on a five-day week).
          </p>
        </div>

        <div>
          <label htmlFor="sa-notice-weeks" className={labelClass}>
            Contractual notice period (weeks)
          </label>
          <input
            id="sa-notice-weeks"
            type="number"
            inputMode="numeric"
            min="0"
            max="104"
            value={noticeWeeks}
            onChange={(e) => setNoticeWeeks(e.target.value)}
            className={inputClass}
          />
          <p className={helperClass}>
            The longer of your contract and the statutory minimum
            applies — {result.noticeWeeks} weeks on your figures,
            worth {gbp.format(result.noticePay)}.
          </p>
        </div>

        <div>
          <label htmlFor="sa-notice-handling" className={labelClass}>
            How is notice handled?
          </label>
          <select
            id="sa-notice-handling"
            value={noticeHandling}
            onChange={(e) =>
              setNoticeHandling(e.target.value as NoticeHandling)
            }
            className={inputClass}
          >
            <option value="worked">Worked in full</option>
            <option value="garden-leave">Garden leave</option>
            <option value="pilon">Paid in lieu (PILON), separately</option>
            <option value="not-paid">
              Not worked and not paid separately (PENP risk)
            </option>
          </select>
          <p className={helperClass}>
            If notice is neither worked nor paid separately, part of
            the severance is taxed as notice pay under the PENP
            rules, whatever the agreement calls it.
          </p>
        </div>

        <div>
          <label htmlFor="sa-holiday-days" className={labelClass}>
            Holiday days accrued but untaken
          </label>
          <input
            id="sa-holiday-days"
            type="number"
            inputMode="decimal"
            min="0"
            step="0.5"
            value={holidayDays}
            onChange={(e) => setHolidayDays(e.target.value)}
            className={inputClass}
          />
          <p className={helperClass}>
            Worth {gbp.format(result.holidayPay)} on your figures.
            Holiday pay is earnings: tax and National Insurance in
            full.
          </p>
        </div>

        <div>
          <label htmlFor="sa-reason" className={labelClass}>
            Reason for leaving
          </label>
          <select
            id="sa-reason"
            value={isRedundancy ? "redundancy" : "other"}
            onChange={(e) => setIsRedundancy(e.target.value === "redundancy")}
            className={inputClass}
          >
            <option value="redundancy">Redundancy</option>
            <option value="other">Other (no statutory redundancy)</option>
          </select>
          <p className={helperClass}>
            Statutory redundancy pay only arises on a genuine
            redundancy with 2 or more years of service.
          </p>
        </div>

        <div>
          <label htmlFor="sa-nation" className={labelClass}>
            Nation
          </label>
          <select
            id="sa-nation"
            value={nation}
            onChange={(e) => setNation(e.target.value as SettlementNation)}
            className={inputClass}
          >
            <option value="gb">England or Wales</option>
            <option value="scotland">Scotland</option>
            <option value="northern-ireland">Northern Ireland</option>
          </select>
          <p className={helperClass}>
            The redundancy weekly-pay cap is £751 in Great Britain
            and £783 in Northern Ireland. Scottish income-tax bands
            differ, so Scottish results are flagged as estimates.
          </p>
        </div>

        <p className={`${groupClass} sm:col-span-2`}>The offer</p>

        <div>
          <label htmlFor="sa-mode" className={labelClass}>
            How is the offer presented?
          </label>
          <select
            id="sa-mode"
            value={mode}
            onChange={(e) => setMode(e.target.value as SettlementMode)}
            className={inputClass}
          >
            <option value="itemised">Itemised split is known</option>
            <option value="lump-sum">One lump sum only</option>
          </select>
          <p className={helperClass}>
            Lump-sum mode treats the offer as redundancy plus
            compensation and estimates any hidden PENP slice. If
            the lump sum also includes holiday pay, arrears or
            PILON, use the itemised split instead.
          </p>
        </div>

        {mode === "lump-sum" ? (
          <div>
            <label htmlFor="sa-total-offer" className={labelClass}>
              Total cash offer (£)
            </label>
            <input
              id="sa-total-offer"
              type="number"
              inputMode="decimal"
              min="0"
              step="100"
              value={totalOffer}
              onChange={(e) => setTotalOffer(e.target.value)}
              className={inputClass}
            />
            <p className={helperClass}>
              Excluding salary for notice you work or spend on
              garden leave, and excluding holiday pay or arrears
              paid separately through payroll.
            </p>
          </div>
        ) : (
          <div>
            <label htmlFor="sa-ex-gratia" className={labelClass}>
              Ex-gratia / enhanced compensation (£)
            </label>
            <input
              id="sa-ex-gratia"
              type="number"
              inputMode="decimal"
              min="0"
              step="100"
              value={exGratia}
              onChange={(e) => setExGratia(e.target.value)}
              className={inputClass}
            />
            <p className={helperClass}>
              The payment for waiving claims, on top of redundancy,
              notice and holiday. This is the part negotiation
              usually moves.
            </p>
          </div>
        )}

        <div>
          <label htmlFor="sa-arrears" className={labelClass}>
            Bonus, commission or wage arrears (£ — optional)
          </label>
          <input
            id="sa-arrears"
            type="number"
            inputMode="decimal"
            min="0"
            step="100"
            value={arrears}
            onChange={(e) => setArrears(e.target.value)}
            className={inputClass}
            placeholder="e.g. 2000"
          />
          <p className={helperClass}>
            Amounts already earned are earnings and part of your
            statutory floor.
          </p>
        </div>

        <div>
          <label htmlFor="sa-covenant" className={labelClass}>
            Restrictive-covenant payment (£ — optional)
          </label>
          <input
            id="sa-covenant"
            type="number"
            inputMode="decimal"
            min="0"
            step="100"
            value={covenant}
            onChange={(e) => setCovenant(e.target.value)}
            className={inputClass}
            placeholder="e.g. 5000"
          />
          <p className={helperClass}>
            Payment for post-termination restrictions is taxed as
            earnings in full.
          </p>
        </div>

        <div>
          <label htmlFor="sa-pension" className={labelClass}>
            Employer pension contribution (£ — optional)
          </label>
          <input
            id="sa-pension"
            type="number"
            inputMode="decimal"
            min="0"
            step="100"
            value={pension}
            onChange={(e) => setPension(e.target.value)}
            className={inputClass}
            placeholder="e.g. 3000"
          />
          <p className={helperClass}>
            Within annual allowance, a pension contribution is not
            taxed as earnings and does not use the £30,000
            exemption — but it is not cash in your bank.
          </p>
        </div>

        <div>
          <label htmlFor="sa-legal" className={labelClass}>
            Legal-fee contribution (£ — optional)
          </label>
          <input
            id="sa-legal"
            type="number"
            inputMode="decimal"
            min="0"
            step="50"
            value={legal}
            onChange={(e) => setLegal(e.target.value)}
            className={inputClass}
            placeholder="e.g. 500"
          />
          <p className={helperClass}>
            Fees your employer pays direct to your solicitor for
            the settlement are not taxed in your hands.
          </p>
        </div>

        {mode === "itemised" && (
          <>
            <div>
              <label htmlFor="sa-entered-redundancy" className={labelClass}>
                Statutory redundancy in the offer (£ — if known)
              </label>
              <input
                id="sa-entered-redundancy"
                type="number"
                inputMode="decimal"
                min="0"
                step="100"
                value={enteredRedundancy}
                onChange={(e) => setEnteredRedundancy(e.target.value)}
                className={inputClass}
                placeholder="Leave blank to calculate"
              />
              <p className={helperClass}>
                Blank uses the age-and-service calculation:{" "}
                {result.redundancyWeeks} weeks on your figures.
              </p>
            </div>
            <div>
              <label htmlFor="sa-entered-pilon" className={labelClass}>
                PILON in the offer (£ — if known)
              </label>
              <input
                id="sa-entered-pilon"
                type="number"
                inputMode="decimal"
                min="0"
                step="100"
                value={enteredPilon}
                onChange={(e) => setEnteredPilon(e.target.value)}
                className={inputClass}
                placeholder="Leave blank to calculate"
              />
              <p className={helperClass}>
                Blank uses notice weeks times weekly pay.
              </p>
            </div>
            <div>
              <label htmlFor="sa-entered-holiday" className={labelClass}>
                Holiday pay in the offer (£ — if known)
              </label>
              <input
                id="sa-entered-holiday"
                type="number"
                inputMode="decimal"
                min="0"
                step="50"
                value={enteredHoliday}
                onChange={(e) => setEnteredHoliday(e.target.value)}
                className={inputClass}
                placeholder="Leave blank to calculate"
              />
              <p className={helperClass}>
                Blank uses holiday days times the daily rate.
              </p>
            </div>
          </>
        )}

        <p className={`${groupClass} sm:col-span-2`}>Your tax position</p>

        <div>
          <label htmlFor="sa-other-income" className={labelClass}>
            Other taxable income this tax year (£)
          </label>
          <input
            id="sa-other-income"
            type="number"
            inputMode="decimal"
            min="0"
            step="100"
            value={otherIncome}
            onChange={(e) => setOtherIncome(e.target.value)}
            className={inputClass}
          />
          <p className={helperClass}>
            Salary and other taxable income already received this
            tax year. Tax on the settlement is worked out
            incrementally, on top of this.
          </p>
        </div>

        <div>
          <label htmlFor="sa-further-income" className={labelClass}>
            Expected further income this tax year (£ — optional)
          </label>
          <input
            id="sa-further-income"
            type="number"
            inputMode="decimal"
            min="0"
            step="100"
            value={furtherIncome}
            onChange={(e) => setFurtherIncome(e.target.value)}
            className={inputClass}
            placeholder="e.g. 15000 from a new job"
          />
          <p className={helperClass}>
            A new job later in the tax year can push the taxable
            slice of the settlement into a higher band.
          </p>
        </div>

        <div>
          <label htmlFor="sa-timing" className={labelClass}>
            When is it paid?
          </label>
          <select
            id="sa-timing"
            value={timing}
            onChange={(e) => setTiming(e.target.value as PaymentTiming)}
            className={inputClass}
          >
            <option value="before-p45">
              Through payroll, before the P45
            </option>
            <option value="after-p45">After the P45 (0T tax code)</option>
          </select>
          <p className={helperClass}>
            After the P45, tax is deducted under an 0T code with no
            personal allowance. That changes cash flow, not the
            final tax bill.
          </p>
        </div>

        <div>
          <label htmlFor="sa-student-loan" className={labelClass}>
            Student loan being repaid?
          </label>
          <select
            id="sa-student-loan"
            value={studentLoan ? "yes" : "no"}
            onChange={(e) => setStudentLoan(e.target.value === "yes")}
            className={inputClass}
          >
            <option value="no">No</option>
            <option value="yes">Yes</option>
          </select>
          <p className={helperClass}>
            Student loan deductions on earnings elements are
            flagged here, not modelled in the net figure.
          </p>
        </div>
      </div>

      <div className="mt-6 rounded-xl border border-brand-100 dark:border-brand-900 bg-brand-50 dark:bg-brand-900/30 p-5 print:mt-0 print:border-slate-300">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-brand-700 dark:text-brand-300">
          Your estimated settlement
        </h2>

        <div className="mt-2 hidden text-sm leading-relaxed text-slate-700 dark:text-slate-300 print:block">
          <p className="font-semibold text-slate-900 dark:text-slate-50">
            Settlement agreement — inputs used
          </p>
          <p>
            Age {age}, {years} years of service, salary{" "}
            {gbp.format(parseAmount(salary))},{" "}
            {mode === "lump-sum"
              ? `lump-sum offer ${gbp.format(parseAmount(totalOffer))}`
              : `ex-gratia ${gbp.format(parseAmount(exGratia))}`}
            , other income this tax year{" "}
            {gbp.format(parseAmount(otherIncome))}.
          </p>
        </div>

        <p className="mt-2 text-3xl font-bold tracking-tight text-brand-800 dark:text-brand-300">
          {gbp.format(result.netCash)} estimated net
        </p>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          From {gbp.format(result.cashGross)} cash gross:{" "}
          {gbp.format(result.taxFreeAmount)} tax-free,{" "}
          {gbp.format(result.taxableSettlement)} taxable, with
          estimated tax of {gbp.format(result.incomeTax)} and
          National Insurance of {gbp.format(result.employeeNi)}.
          {result.totalPackage > result.cashGross &&
            ` The full package including pension and legal-fee contributions is ${gbp.format(result.totalPackage)}.`}
        </p>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <tbody className="divide-y divide-brand-100 dark:divide-brand-900">
              {rows.map((row) => (
                <tr key={row.label}>
                  <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">
                    {row.label}
                  </td>
                  <td className="py-2">{row.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-3 space-y-2 text-sm text-slate-600 dark:text-slate-300">
          {result.belowFloor && (
            <p className="font-semibold text-red-700 dark:text-red-300">
              Warning: this offer is at or below your statutory
              floor of {gbp.format(result.statutoryFloor)} — the
              amount owed without signing anything. It pays nothing
              for waiving your claims. Take independent advice
              before responding.
            </p>
          )}
          {result.penp > 0 && (
            <p>
              PENP warning: an estimated {gbp.format(result.penp)} of
              this payment is taxed as notice pay because notice is
              neither worked nor paid separately. That slice does
              not use the £30,000 exemption. Your employer&apos;s
              payroll applies the full statutory PENP formula, so
              treat this slice as an estimate.
            </p>
          )}
          {timing === "after-p45" && (
            <p>
              Paid after your P45, tax deducted under the 0T code is
              estimated at {gbp.format(result.taxDeducted0T)},
              against final tax of {gbp.format(result.incomeTax)} on
              these figures
              {result.overDeduction0T > 0
                ? ` — a likely over-deduction of ${gbp.format(result.overDeduction0T)} to be reconciled through HMRC or Self Assessment. That is a cash-flow wait, not extra tax.`
                : ", so no over-deduction is expected on these figures."}
            </p>
          )}
          {result.scotlandFlag && (
            <p>
              Scottish income-tax bands differ from the England,
              Wales and Northern Ireland rates used here, so the tax
              and net figures are an estimate only.
            </p>
          )}
          {studentLoan && (
            <p>
              Student loan deductions may also fall on the earnings
              elements through payroll; they are not included in the
              net figure above.
            </p>
          )}
          <p>
            Estimate only, from the figures you entered and the
            GOV.UK, HMRC and Acas rules checked on 12 December 2026.
            National Insurance is an annualised estimate — real NI
            is per pay period. A settlement agreement only binds
            you after independent legal advice on your actual
            documents; take that advice before signing.
          </p>
        </div>

        <PrintButton />
      </div>
      <StickyResultBar
        label="Estimated net settlement"
        value={gbp.format(result.netCash)}
      />
    </div>
  );
}
