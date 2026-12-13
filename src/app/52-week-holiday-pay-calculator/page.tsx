import type { Metadata } from "next";
import { pageMetadata } from "@/utils/metadata";
import Link from "next/link";
import HolidayPay52WeekCalculator from "@/components/HolidayPay52WeekCalculator";
import { AppConfig } from "@/utils/AppConfig";
import SubscribeBox from "@/components/SubscribeBox";
import ReviewCard from "@/components/ReviewCard";
import ShareButtons from "@/components/ShareButtons";
import RelatedCalculators from "@/components/RelatedCalculators";

export const metadata: Metadata = pageMetadata(
  "/52-week-holiday-pay-calculator",
  "52 Week Holiday Pay Calculator UK | Reference Period Average",
  "Paste weekly pay and work out 52-week average holiday pay: nil-pay, SSP-only and statutory-leave weeks skipped, 104-week lookback cap, daily rate and rolled-up 12.07% compared.",
);

const bodyClass =
  "max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300";
const linkClass =
  "font-semibold text-brand-700 dark:text-brand-300 underline decoration-brand-300 underline-offset-2 hover:text-brand-800 dark:hover:text-brand-300";
const listClass =
  "max-w-2xl list-disc space-y-2 pl-5 text-base leading-relaxed text-slate-700 dark:text-slate-300";
const tableWrapClass =
  "overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm";
const thClass = "px-4 py-2 font-semibold text-slate-700 dark:text-slate-300";
const tdClass = "px-4 py-2";

const FAQS: { question: string; answer: string }[] = [
  {
    question: "How to calculate 52 week holiday pay?",
    answer:
      "Add up gross pay for the last 52 weeks in which the worker was paid, skipping weeks with no pay and counting back further to replace them, up to a maximum of 104 weeks. Divide the total by the number of paid weeks used, usually 52. That average weekly pay is one week of holiday pay. Include regular overtime, commission and other normal-pay elements in each week.",
  },
  {
    question: "What is the 52 week reference period for holiday pay?",
    answer:
      "It is the lookback window used to work out a week's pay when pay varies. Since 6 April 2020 it has been the previous 52 paid weeks, counted back from the last complete week before the holiday starts. It replaced the old 12-week reference period so seasonal highs and lows are averaged across a full year.",
  },
  {
    question: "How do you calculate holiday pay in the UK?",
    answer:
      "It depends on the working pattern. Regular hours with fixed pay: a week of holiday is paid at a normal week's pay. Shift work with regular hours: average weekly fixed hours over the previous 52 weeks at the average hourly rate. Irregular-hours and part-year work: average pay over the previous 52 paid weeks. Most workers are entitled to 5.6 weeks of paid holiday a year.",
  },
  {
    question: "What is the 12.07% rule?",
    answer:
      "For irregular-hours and part-year workers in leave years starting on or after 1 April 2024, holiday builds up at 12.07% of the hours worked in each pay period, capped at 5.6 weeks a year. Employers may instead pay rolled-up holiday pay of at least 12.07% of total pay in each pay period, itemised separately on the payslip. It does not apply to regular-hours workers.",
  },
  {
    question: "Do weeks with no pay count in the 52-week average?",
    answer:
      "No. A week with no pay is left out and an earlier paid week is brought in instead, so the average is still based on 52 paid weeks where they exist. Counting nil-pay weeks as zeros is the commonest underpayment: in the worked example on this page it cuts average weekly pay by £45.00 a week.",
  },
  {
    question: "What about weeks on Statutory Sick Pay or maternity pay?",
    answer:
      "Acas guidance says that where a week in the reference period was off sick on Statutory Sick Pay only, on statutory leave at reduced pay such as Statutory Maternity Pay, or unpaid, the employer should use an earlier week in its place. This calculator lets you mark those weeks ssp or maternity so they are skipped and replaced.",
  },
  {
    question: "How far back can an employer look for 52 paid weeks?",
    answer:
      "A maximum of 104 weeks before the holiday. If only, say, 40 paid weeks exist inside those 104 weeks, the average is based on those 40 weeks. Employers should only count back as far as needed to reach 52 paid weeks, and never beyond the 104-week cap.",
  },
  {
    question: "What if someone has worked for less than 52 weeks?",
    answer:
      "Use the complete weeks of pay data available. A worker with 20 complete paid weeks totalling £7,600 has average weekly pay of £380.00, and a week of holiday is paid at £380.00. There is no need to wait a year before holiday pay can be calculated.",
  },
  {
    question: "Does holiday pay include overtime and commission?",
    answer:
      "Yes, where they are part of normal pay. Holiday pay must include payments linked to contractual tasks such as commission, payments linked to professional or personal status such as length of service, and overtime payments regularly paid over the previous year. Leaving regular overtime out and paying basic rate only is a frequent payroll error.",
  },
  {
    question: "Is all 5.6 weeks of holiday paid at the average rate?",
    answer:
      "For irregular-hours and part-year workers, statutory holiday pay is based on the 52-week average across the full entitlement. For regular-hours workers, at least the first 4 weeks must be paid at normal pay including regular overtime and commission; the additional 1.6 weeks can lawfully be paid at basic rate, though many employers pay all 5.6 weeks at the normal rate. Check the contract.",
  },
  {
    question: "How is 52-week holiday pay worked out for monthly-paid staff?",
    answer:
      "Monthly pay first has to be turned into weekly figures. GOV.UK's method works out average hourly pay for the month (monthly pay divided by hours worked in the month), multiplies by the hours worked in a week to get weekly pay, and repeats that across the reference period. Simply averaging 12 monthly payslips is not the same calculation. The helper in this calculator converts a monthly amount to a weekly equivalent as a starting point.",
  },
  {
    question: "My employer paid holiday at basic rate only. What can I do?",
    answer:
      "Gather your payslips for the reference period, run the 52 paid weeks through this calculator, and compare the average with what you were paid. If regular overtime or commission was left out, or nil-pay weeks were counted as zeros, raise it with payroll first with the workings. Acas and Citizens Advice can advise on next steps, including claims for unlawful deduction from wages, where time limits apply.",
  },
  {
    question: "Can I use a spreadsheet instead of this calculator?",
    answer:
      "Yes — paste the same weekly column into this page and the tool applies the skipping and 104-week rules for you, which is where spreadsheet averages usually go wrong. If you keep a spreadsheet, list weeks most recent first, mark nil-pay and reduced statutory weeks clearly, and stop once you have 52 paid weeks or reach 104 weeks back.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};

const webAppJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "52 Week Holiday Pay Calculator UK",
  url: `${AppConfig.siteUrl}/52-week-holiday-pay-calculator`,
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  browserRequirements: "Requires JavaScript",
  offers: { "@type": "Offer", price: "0", priceCurrency: "GBP" },
  publisher: {
    "@type": "Organization",
    name: AppConfig.name,
    url: AppConfig.siteUrl,
  },
};

function SimpleTable({ head, rows }: { head: string[]; rows: string[][] }) {
  return (
    <div className={tableWrapClass}>
      <table className="w-full text-left text-sm table-stack">
        <thead>
          <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
            {head.map((h) => (
              <th key={h} className={thClass}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
          {rows.map((row) => (
            <tr key={row.join("|")}>
              {row.map((cell, i) => (
                <td key={cell} className={i === 0 ? `${tdClass} font-medium text-slate-900 dark:text-slate-50` : tdClass}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function HolidayPay52WeekCalculatorPage() {
  return (
    <div className="space-y-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppJsonLd) }} />

      <section className="space-y-3">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-4xl">
          52 Week Holiday Pay Calculator
        </h1>
        <p className={bodyClass}>
          A week of holiday pay for a worker whose pay varies is their
          average weekly pay over the previous 52 weeks in which they
          were paid. Weeks with no pay are skipped and replaced by
          earlier weeks, counting back no more than 104 weeks. Paste
          weekly gross pay below — most recent week first, 0 for a
          nil-pay week, ssp or maternity for a reduced statutory week —
          and the calculator applies those rules, then shows the
          average, the daily rate, and holiday pay for the leave being
          taken.
        </p>
        <p className={bodyClass}>
          PayrollCalc — UK Payroll Calculators — is a free library of
          UK pay, tax and pension calculators published by Muhammad
          Tauseef. This 52 week holiday pay reference period calculator
          exists because the official pages explain the rule but do not
          run the numbers: GOV.UK and Acas publish guidance, and the
          payroll-software pages describe a feature inside a paid
          product. Here the workings are open — paid weeks used, weeks
          skipped, how far back the average looked, and the total it
          divided — so an employee, a manager or a payroll bureau can
          check a figure before it is paid or challenged.
        </p>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          By Muhammad Tauseef, CEO, PayrollCalc · Rules checked 13
          December 2026 against GOV.UK holiday pay guidance and Acas
          irregular-hours guidance.
        </p>
      </section>

      <HolidayPay52WeekCalculator />

      <p className="max-w-2xl text-sm leading-relaxed text-slate-500 dark:text-slate-400">
        No email, no sign-up: this calculator runs entirely in your
        browser and nothing you paste leaves the page. If you need the
        entitlement side first — how much leave has built up — use the{" "}
        <Link href="/annual-leave-calculator" className={linkClass}>annual leave calculator</Link>{" "}
        or the{" "}
        <Link href="/pro-rata-holiday-calculator" className={linkClass}>pro rata holiday calculator</Link>,
        then come back here for the rate it is paid at.
      </p>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          The rule in one minute
        </h2>
        <p className={bodyClass}>
          Most workers are entitled to 5.6 weeks of paid holiday a year,
          and each week of that leave is paid at a week&apos;s pay. For
          someone on regular hours and fixed pay that is simply their
          normal weekly wage, and no reference period is needed. The
          52-week reference period matters where pay moves around:
          variable hours, shift premiums, regular overtime, commission,
          seasonal work, zero-hours and other irregular-hours contracts,
          and part-year workers who only work part of the year. For
          them, a week&apos;s pay is an average, and the law fixes both
          the length of the average and which weeks are allowed into it.
        </p>
        <ul className={listClass}>
          <li>
            <strong>52 paid weeks.</strong> Count back from the last
            complete week before the holiday starts — a week usually
            runs Sunday to Saturday — collecting weeks in which the
            worker was actually paid, until you have 52 of them.
          </li>
          <li>
            <strong>Nil-pay weeks are skipped.</strong> A week with no
            pay does not enter the average as a zero. An earlier paid
            week takes its place. Acas applies the same replacement to
            weeks on Statutory Sick Pay only and weeks of statutory
            leave paid at a reduced rate, such as Statutory Maternity
            Pay.
          </li>
          <li>
            <strong>104-week cap.</strong> Counting back stops at 104
            weeks. If that window holds fewer than 52 paid weeks, the
            average uses the paid weeks that exist. Nobody has to dig
            through more than two years of payroll history.
          </li>
          <li>
            <strong>Less than 52 weeks of service.</strong> Use the
            complete weeks available. A new starter&apos;s holiday pay
            is averaged over the weeks they have actually worked.
          </li>
          <li>
            <strong>Normal pay, not basic pay.</strong> Each week in the
            average carries the elements of normal pay: commission and
            other payments linked to contractual tasks, payments linked
            to status such as length of service or qualifications, and
            overtime regularly paid over the previous year.
          </li>
        </ul>
        <p className={bodyClass}>
          The reference period was 12 weeks until 6 April 2020, when it
          became 52 weeks. The point of the change was fairness across
          seasons: a 12-week average taken just after a quiet January
          understated a hospitality worker&apos;s normal pay, and one
          taken after a busy summer overstated it. A full year of paid
          weeks smooths both. The trade-off is data: payroll now needs
          up to two years of weekly pay history for every variable-pay
          worker, which is exactly the spreadsheet burden this tool is
          built to remove. From 6 April 2026 employers must also keep
          records of annual leave and holiday pay for at least six
          years, so keeping the workings — the weeks used, the weeks
          skipped and the total — is part of doing the calculation
          properly, not an optional extra.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Which workers use which method
        </h2>
        <SimpleTable
          head={["Working pattern", "How a week's holiday pay is worked out"]}
          rows={[
            ["Regular hours, fixed pay", "A normal week's pay. No averaging needed."],
            ["Shift work, regular hours", "Average weekly fixed hours over the previous 52 weeks, at the average hourly rate."],
            ["Irregular hours / part-year", "Average pay over the previous 52 paid weeks; nil-pay weeks skipped, 104-week cap. Holiday builds up at 12.07% of hours worked per pay period, or rolled-up pay at 12.07% may be used."],
            ["Regular hours, variable pay (overtime, commission)", "First 4 weeks at normal pay using the 52-week average; additional 1.6 weeks may be paid at basic rate unless the contract says otherwise."],
            ["Term-time only", "Part-year rules: 12.07% accrual in leave years from 1 April 2024, paid at the 52-week average or rolled up."],
          ]}
        />
        <p className={bodyClass}>
          Two different questions are often confused. Entitlement asks
          how much leave has built up; holiday pay asks what each week
          of it is worth. For irregular-hours and part-year workers in
          leave years beginning on or after 1 April 2024, entitlement
          accrues at 12.07% of the hours worked in each pay period, on
          the last day of that pay period, up to the 5.6-week cap. The
          12.07% comes from the statutory shape of a year: 5.6 weeks of
          leave divided by the 46.4 weeks actually worked. Someone who
          works 70 hours in June accrues 12.07% of 70, which is 8.449
          hours, rounded to 8 hours under the part-hour rounding rule.
          But the rate those hours are paid at, when the leave is taken,
          is still the 52-week average — unless the employer lawfully
          uses rolled-up holiday pay instead, adding at least 12.07% of
          pay to each payslip as a separately itemised amount. Rolled-up
          pay is only available for irregular-hours and part-year
          workers; applying 12.07% to a fixed-hours employee is not a
          lawful shortcut, however tidy it looks in a spreadsheet. Our{" "}
          <Link href="/term-time-pay-calculator" className={linkClass}>term time pay calculator</Link>{" "}
          covers the school-staff version of this, and the{" "}
          <Link href="/holiday-pay-calculator" className={linkClass}>holiday pay calculator</Link>{" "}
          covers entitlement and pay for the more standard patterns.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Worked examples
        </h2>
        <p className={bodyClass}>
          <strong>Example 1 — variable shifts, no gaps.</strong> A
          warehouse operative on rotating shifts earned £20,800 gross
          across the last 52 paid weeks, including regular overtime.
          Average weekly pay is £20,800 divided by 52, which is
          £400.00. A week of holiday is paid at £400.00 gross, and in a
          five-day pattern the daily rate is £80.00. Note what the
          average is not: it is not last week&apos;s pay, not the
          contract rate for a quiet week, and not the best week of the
          year. If the week before the holiday happened to be a short
          £290 week, paying holiday at £290 would underpay by £110 for
          that week alone.
        </p>
        <p className={bodyClass}>
          <strong>Example 2 — nil-pay weeks skipped.</strong> A casual
          retail worker&apos;s last 52 calendar weeks contain six weeks
          with no shifts and no pay. The 46 paid weeks in that window
          total £16,560. Counting back six more weeks, still well
          inside the 104-week cap, finds six earlier paid weeks
          totalling £2,340. The reference period is therefore 52 paid
          weeks totalling £18,900, and average weekly pay is £363.46.
          The common error is to divide £16,560 by 52 anyway, treating
          the empty weeks as zeros, which gives £318.46 — exactly
          £45.00 a week short. Across a full 5.6 weeks of leave that
          single mistake costs the worker £252.00. This is why the
          calculator asks you to enter 0 for a nil-pay week instead of
          leaving it out of the list: the zero is skipped, an earlier
          week is pulled in, and the result shows how many weeks were
          skipped and how far back the average had to look.
        </p>
        <p className={bodyClass}>
          <strong>Example 3 — fewer than 52 weeks.</strong> A new
          starter has 20 complete paid weeks totalling £7,600. There is
          no earlier history to count back into, so the average is
          £7,600 divided by 20, which is £380.00, and a week of holiday
          is paid at £380.00. The same logic applies at the other end
          of the cap: a part-year worker with only 40 paid weeks inside
          the last 104 weeks is averaged over those 40. Dividing by 52
          when only 40 paid weeks exist would invent twelve zero weeks
          the rules do not allow.
        </p>
        <p className={bodyClass}>
          <strong>Example 4 — regular overtime left out.</strong> A
          supervisor&apos;s basic pay is £405.00 a week, but regular
          Sunday overtime and quarterly commission bring the 52-week
          average to £480.00. For the first four weeks of statutory
          leave, holiday pay must reflect that normal pay: £480.00 a
          week. If the contract pays the additional 1.6 weeks at basic
          rate, those weeks are £405.00, giving £2,568.00 across the
          full 5.6 weeks. Paying every week at basic rate gives
          £2,268.00 — £300.00 short across the year. Many employers
          simply pay all 5.6 weeks at the normal rate to avoid running
          two rates; either way, the contract should say which weeks
          are which, because disputes usually start with nobody being
          able to show the split.
        </p>
        <p className={bodyClass}>
          <strong>Example 5 — monthly pay and rolled-up comparison.</strong>{" "}
          A monthly-paid irregular-hours worker earns £1,800 gross in a
          pay period. The weekly equivalent is £1,800 multiplied by 12
          and divided by 52, which is £415.38. If the employer uses
          rolled-up holiday pay, the itemised holiday element for that
          month is 12.07% of £1,800, which is £217.26, paid with the
          month&apos;s wages rather than when leave is taken. The two
          figures answer different questions — £415.38 is the value of
          a week of leave, £217.26 is one month&apos;s rolled-up
          accrual — and mixing them up is a reliable source of
          payslip queries. The helper under the calculator shows both
          side by side for exactly that reason. GOV.UK also warns that
          monthly pay does not convert neatly: its method derives an
          average hourly rate from the month&apos;s pay and hours, then
          a weekly figure, week by week through the reference period,
          rather than treating twelve monthly payslips as fifty-two
          weekly ones. Where hours data exists, that hourly route is
          the more defensible one; the monthly helper here is a
          conversion aid, labelled as such.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Step by step: running a reference period by hand
        </h2>
        <ol className="max-w-2xl list-decimal space-y-2 pl-5 text-base leading-relaxed text-slate-700 dark:text-slate-300">
          <li>Fix the first day of the holiday, then find the last complete week ending on or before it. A week usually runs Sunday to Saturday, unless pay is calculated on a different seven-day cycle.</li>
          <li>List weekly gross pay backwards from that week, most recent first, including overtime, commission and regular bonuses in the week they were paid.</li>
          <li>Mark weeks with no pay, weeks on Statutory Sick Pay only, and weeks of statutory leave at reduced pay. Those weeks will be skipped and replaced.</li>
          <li>Keep counting back until you hold 52 paid weeks, or until you reach 104 weeks, whichever comes first. Stop there even if paid weeks are still short.</li>
          <li>Add the paid weeks and divide by the number of paid weeks used. That is average weekly pay, and one week of holiday pay.</li>
          <li>For part-weeks, divide by the days normally worked to get a daily rate, or multiply the weekly average by the fraction of the week being taken.</li>
          <li>Keep the list. From 6 April 2026 holiday and holiday-pay records must be kept for at least six years, and the workings are what settles any later query.</li>
        </ol>
        <p className={bodyClass}>
          That is the whole method, and every step is a place payroll
          software can quietly differ: which week the count starts from,
          whether a low-pay week was treated as nil, whether commission
          was included in the week it was earned or the week it was
          paid, and whether the 104-week cap was applied before or after
          skipping. When an employee queries a figure, asking for the
          week-by-week list behind it is the fastest way to find the
          difference. Pasting that list into this calculator reproduces
          the average in seconds and shows the skipped weeks explicitly,
          which a single average figure on a payslip never does. If the
          underlying weekly pay itself looks wrong, check it against the{" "}
          <Link href="/payslip-calculator" className={linkClass}>payslip calculator</Link>{" "}
          and the{" "}
          <Link href="/overtime-calculator" className={linkClass}>overtime calculator</Link>{" "}
          before arguing about the average built on top of it.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          The mistakes that cost money
        </h2>
        <ul className={listClass}>
          <li>
            <strong>Zeros in the average.</strong> Dividing by 52 while
            counting nil-pay weeks as £0 weeks. Example 2 shows a
            £45.00-a-week underpayment from this alone.
          </li>
          <li>
            <strong>Basic rate for everyone.</strong> Paying holiday at
            contract basic pay while regular overtime or commission is
            worked every week. Normal pay is the legal measure for at
            least the first four weeks.
          </li>
          <li>
            <strong>12.07% applied to the wrong people.</strong> Rolled-up
            pay and 12.07% accrual are for irregular-hours and part-year
            workers in leave years from 1 April 2024. Fixed-hours staff
            keep the 5.6-week entitlement and a week&apos;s pay per week
            of leave.
          </li>
          <li>
            <strong>Twelve months treated as fifty-two weeks.</strong>{" "}
            Averaging monthly payslips without converting to weekly
            figures distorts months with five paydays, short months and
            mid-month starters.
          </li>
          <li>
            <strong>Reduced statutory weeks left in.</strong> A week on
            Statutory Sick Pay only, or statutory maternity pay at a
            reduced rate, drags the average down if it is not replaced
            by an earlier week. Marking those weeks in this calculator
            removes them from the average and pulls an earlier paid week
            in, as Acas guidance describes. The{" "}
            <Link href="/ssp-calculator" className={linkClass}>SSP calculator</Link>{" "}
            and{" "}
            <Link href="/maternity-pay-calculator" className={linkClass}>maternity pay calculator</Link>{" "}
            show what those reduced weeks would have paid.
          </li>
          <li>
            <strong>Counting past 104 weeks.</strong> Reaching back
            further than two years to find better-paid weeks flatters
            the average and breaks the cap. The calculator ignores
            entries beyond 104 weeks and says so.
          </li>
          <li>
            <strong>No workings kept.</strong> An average with no week
            list behind it cannot be checked, defended or corrected.
            Print or save the result with the pasted weeks.
          </li>
        </ul>
        <p className={bodyClass}>
          None of these need bad intent. They come from payroll settings
          carried over from the 12-week era, from a spreadsheet formula
          that averages a fixed range including blanks, or from a
          contract template that still promises basic-rate holiday pay.
          The fix is mechanical: rebuild the reference period week by
          week, apply the skipping rule, respect the cap, and compare.
          Where a shortfall is found for leave already taken, paying the
          difference and correcting the setting going forward is far
          cheaper than defending an unlawful-deduction claim, and
          employees who can see the workings rarely need to escalate.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Methodology and limitations
        </h2>
        <p className={bodyClass}>
          The calculator takes weekly gross pay most recent first, looks
          back at most 104 entries, skips nil-pay weeks and weeks you
          mark ssp, maternity or statutory, stops once it holds 52 paid
          weeks, and divides their total by the number of paid weeks
          used. Holiday pay for the leave entered is that average
          multiplied by the weeks taken; the daily rate divides the
          average by days normally worked. The monthly helper converts
          monthly pay to a weekly equivalent at monthly times 12 divided
          by 52 and shows rolled-up pay at 12.07% of the monthly amount
          for comparison. Figures are gross, before Income Tax and
          National Insurance, which apply to holiday pay in the normal
          way.
        </p>
        <p className={bodyClass}>
          Sources, checked 13 December 2026: GOV.UK &ldquo;Holiday
          entitlement: Holiday pay&rdquo; for the working-pattern table,
          the Sunday-to-Saturday week, the 104-week maximum and the
          monthly-paid method; GOV.UK &ldquo;Calculating holiday pay for
          workers without fixed hours or pay&rdquo; for the reference
          period, the 6 April 2020 change from 12 to 52 weeks and the
          shortened period where fewer than 52 weeks of data exist; Acas
          guidance on irregular-hours and part-year workers for 12.07%
          accrual from 1 April 2024, rolled-up holiday pay, replacement
          of SSP-only and reduced statutory-leave weeks, and what normal
          pay must include. Competitor pages from payroll providers were
          read for gaps, not copied: their public calculators estimate
          from annual salary or sit inside paid software, and none
          exposed the week-by-week skipping and cap workings this tool
          shows.
        </p>
        <p className={bodyClass}>
          Limitations: the tool averages the weekly figures you give it,
          so it cannot decide whether a particular bonus, allowance or
          one-off payment belongs in normal pay — that judgement stays
          with the contract and the regularity of the payment. It does
          not split the first four weeks from the additional 1.6 weeks
          automatically; Example 4 shows that split by hand. Shift
          workers paid by average hourly rate, piece workers, and cases
          where no complete week of employment exists before leave need
          the specific GOV.UK methods rather than a weekly average. This
          page is general information about the statutory minimum, not
          legal advice; contracts can be more generous, and Acas or
          Citizens Advice can advise on individual cases.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Frequently asked questions
        </h2>
        <div className="space-y-4">
          {FAQS.map((f) => (
            <div key={f.question} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm">
              <h3 className="text-base font-semibold text-slate-900 dark:text-slate-50">{f.question}</h3>
              <p className="mt-1 max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">{f.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <RelatedCalculators href="/52-week-holiday-pay-calculator" />
      <ShareButtons />
      <ReviewCard />
      <SubscribeBox />
    </div>
  );
}
