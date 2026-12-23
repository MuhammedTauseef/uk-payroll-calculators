import type { Metadata } from "next";
import { pageMetadata } from "@/utils/metadata";
import Link from "next/link";
import { PensionArrearsCalculator } from "@/components/PensionArrearsCalculator";
import { AppConfig } from "@/utils/AppConfig";
import SubscribeBox from "@/components/SubscribeBox";
import ReviewCard from "@/components/ReviewCard";
import ShareButtons from "@/components/ShareButtons";
import RelatedCalculators from "@/components/RelatedCalculators";

export const metadata: Metadata = pageMetadata(
  "/pension-deducted-not-paid-calculator-uk",
  "Pension Deducted Not Paid Calculator UK 2026 | Arrears",
  "Pension deducted from salary but not paid in? Work out arrears: your deductions, employer share, months missing and lost growth, plus how to claim it back.",
  true,
  "en_GB",
);

const bodyClass =
  "max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300";
const linkClass =
  "font-semibold text-brand-700 dark:text-brand-300 underline decoration-brand-300 underline-offset-2 hover:text-brand-800 dark:hover:text-brand-300";
const tableWrapClass =
  "overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm";
const thClass = "px-4 py-2 font-semibold text-slate-700 dark:text-slate-300";
const tdClass = "px-4 py-2";

const FAQS: { question: string; answer: string }[] = [
  {
    question: "What happens if my employer deducts pension but doesn't pay it?",
    answer:
      "The money is missing from your pension pot and your employer is breaking the rules. Contributions taken from your pay must reach the pension scheme by the 22nd of the following month, or the 19th if paid by cheque, according to The Pensions Regulator, checked on 23 December 2026. For example, £125 deducted in June 2026 plus a £75 employer share makes £200 missing for that month alone, and six such months make £1,200 of arrears before lost growth. Raise it with your employer in writing first, then report it to The Pensions Regulator and complain to The Pensions Ombudsman if it is not fixed.",
  },
  {
    question: "How do I claim back pension contributions not paid by my employer?",
    answer:
      "Start with evidence: payslips showing the deduction and pension statements showing nothing arrived. Write to your employer with the months and the total, and ask when the arrears and lost growth will be paid. If payments are 90 days late or more, report the employer to The Pensions Regulator, which can order payment and fine the employer. If a formal complaint is refused or unanswered after eight weeks, The Pensions Ombudsman can direct payment of all missing contributions plus compensation for lost investment growth, interest and distress, free of charge.",
  },
  {
    question: "How long does an employer have to pay pension contributions in the UK?",
    answer:
      "Money deducted from staff pay must be paid to the pension scheme by the 22nd day of the next month when paid electronically, or the 19th if paid by cheque, according to The Pensions Regulator. The employer must also agree a payment date with the provider, which can be earlier. Some schemes allow the first three months of contributions to be paid together on the 22nd of the fourth month, which is why a brand-new pension can look empty at first. After that settling period, a deduction that has not arrived within roughly three months is late, not merely slow.",
  },
  {
    question: "Can I get compensation for late pension contributions?",
    answer:
      "Yes. The Pensions Ombudsman can direct an employer to pay the missing contributions and add compensation for lost investment growth or interest, plus an award for distress and inconvenience. Published Ombudsman decisions include a case where £2,782.20 was deducted between May 2022 and April 2023 and £1,853.52 remained unpaid, and another where £906.80 of contributions came with a £1,000 distress award. MoneyHelper, checked on 23 December 2026, confirms you can also ask your employer directly for compensation where you have lost out financially or spent time and effort sorting the problem out.",
  },
  {
    question: "Pension deduction not paid by employer — how much am I owed in total?",
    answer:
      "Add three parts: everything deducted from your pay, every employer contribution that should have gone in beside it, and the investment growth that money would have earned. At £125 employee plus £75 employer a month, six missing months are £750 taken from wages plus £450 employer share, which is £1,200 of arrears, plus about £12.29 of estimated lost growth at 5% a year aged to the end of the period. Twelve months at the same rate is £2,400 of arrears plus about £54.52 of estimated growth loss. The calculator above does this month by month with your own figures and due dates.",
  },
  {
    question: "Pension deducted from salary but not paid — is that theft or fraud?",
    answer:
      "Deducting pension money and keeping it is treated very seriously. The Pensions Regulator can impose civil penalties of up to £5,000 for an individual or £50,000 for a company where staff contributions are not handed over on time, on top of ordering the arrears paid. Whether a particular case is also a criminal matter depends on intent and the facts, which is for the Regulator and prosecutors, not this page. What you should do is the same either way: keep payslips and statements, write to the employer, and report missing payments of 90 days or more to the Regulator, anonymously if you prefer.",
  },
  {
    question: "Why hasn't my pension been paid in yet?",
    answer:
      "There are innocent explanations for a short delay. Some schemes let an employer pay the first three months of contributions together on the 22nd of the fourth month, providers can take time to allocate money, and a contribution deducted late in one month is not legally due until the 22nd of the next. That is why The Pensions Regulator asks people to wait 90 days before reporting missing payments. A delay stops looking innocent when several deductions in a row never appear, the employer cannot explain it in writing, or the provider writes to say payments are missing. Then use the arrears figures and the claim steps on this page.",
  },
  {
    question: "What if my employer has stopped trading or gone bust?",
    answer:
      "If the employer has stopped trading, missed pension contributions from the 12 months before it closed can be claimed from the National Insurance Fund, according to MoneyHelper, checked on 23 December 2026. That covers money deducted from your pay and, within limits, employer contributions. Keep every payslip and statement, because the claim is proved from documents, and act promptly rather than waiting for the insolvency process to finish. The Pensions Regulator and The Pensions Ombudsman routes still matter where there is a solvent employer or scheme to pursue, so take free guidance from MoneyHelper on which route fits your case.",
  },
  {
    question: "How do I check whether my pension contributions were actually paid?",
    answer:
      "Put two documents side by side: your payslips, which show the pension deduction leaving your wages each month, and your pension provider statement or online account, which shows what actually arrived and when. A healthy pattern is a payment landing every month, shortly after payday and always by the 22nd of the following month. Missing months, amounts smaller than the payslip deduction, or payments that stop while deductions continue are the warning signs. The payslip calculator on this site shows how the deduction sits inside your pay, and the auto-enrolment calculator shows what the minimum employee and employer shares should have been.",
  },
  {
    question: "Does the employer contribution count if only my deduction was taken?",
    answer:
      "Yes. Under auto-enrolment the minimum total contribution is 8% of qualifying earnings, with at least 3% coming from the employer, on earnings between £6,240 and £50,270 a year. If your deduction was taken but nothing reached the scheme, the employer share for those months is missing too and belongs in the arrears total. That is why this calculator asks for both figures separately: £125 from you plus £75 from the employer is £200 a month missing, not £125. Leaving the employer share out understates a six-month claim by £450 in that example.",
  },
  {
    question: "Can my employer pay the arrears into my wages instead of my pension?",
    answer:
      "The normal remedy is payment into the pension scheme, with lost growth made good, because that is where the money should have been invested. Paying you cash instead changes the tax position and leaves the pension pot short, so do not accept a quiet cash offer without understanding it. The Pensions Ombudsman directs employers to pay outstanding contributions into the scheme, with investment loss or interest where the facts support it. If an employer proposes anything unusual, get the offer in writing and take free guidance from MoneyHelper before agreeing, especially where several months or several staff are affected.",
  },
  {
    question: "How long do I have to complain about unpaid pension contributions?",
    answer:
      "Do not wait. The Pensions Ombudsman normally expects a complaint within three years of the problem, or of when you knew or should have known about it, and you usually must finish the formal complaints process with the employer or scheme first, or wait eight weeks without a reply. The Pensions Regulator route opens once payments are 90 days late or more, or sooner where the employer is unwilling to pay, persistently late, or you suspect dishonesty. Evidence is the real deadline: payslips and statements are easiest to gather now, while payroll records and memories are fresh.",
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
  name: "Pension Deducted Not Paid Calculator UK — Arrears",
  url: `${AppConfig.siteUrl}/pension-deducted-not-paid-calculator-uk`,
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  browserRequirements: "Requires JavaScript",
  offers: { "@type": "Offer", price: "0", priceCurrency: "GBP" },
  publisher: {
    "@type": "Organization",
    name: AppConfig.name,
    url: AppConfig.siteUrl,
  },
};

export default function Page() {
  return (
    <div className="space-y-10">
      <script type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppJsonLd) }} />

      <section className="space-y-3">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-4xl">
          Pension deducted not paid calculator UK
        </h1>
        <p className={bodyClass}>
          Short answer with real numbers: if <strong>£125 a month</strong> was
          deducted from your pay for <strong>6 months</strong> and never
          reached your pension, and the employer share of{" "}
          <strong>£75 a month</strong> is missing too, you are owed{" "}
          <strong>£1,200 of pension arrears</strong> — £750 taken from your
          wages plus £450 of employer contributions — plus about{" "}
          <strong>£12.29 of lost investment growth</strong> at an assumed 5%
          a year. That is the calculation this page exists to do, because no
          official calculator does it: guidance tells you to work the arrears
          out by hand from payslips and statements. Enter your own deduction,
          the employer share, how many months are missing and when they
          started, and the calculator builds the month-by-month table with
          the legal due date for each payment, the running arrears and an
          estimate of the growth you lost. Save the result as an image or PDF
          and you have the opening evidence for the letter, the Regulator
          report and the Ombudsman complaint described below. First, check
          the deduction itself against your pay with the{" "}
          <Link href="/payslip-calculator" className={linkClass}>
            payslip calculator
          </Link>{" "}
          and the minimum shares with the{" "}
          <Link href="/auto-enrolment-calculator" className={linkClass}>
            auto-enrolment calculator
          </Link>
          .
        </p>
        <p className={bodyClass}>
          The worker problem behind this page is a quiet one. The payslip
          looks normal: pension deducted, every month, exactly as agreed. The
          pension statement is where the truth sits, and most people only
          look at it once a year. By then six or twelve deductions can have
          vanished into an employer's cash flow, and the worker is left
          proving a negative — money that left wages and arrived nowhere.
          People search for this in their own words: pension deduction not
          paid by employer, pension deducted from salary but not paid, why
          hasn't my pension been paid. The law is not ambiguous about it.
          Money taken from staff pay for a pension must be handed to the
          scheme by a fixed date, the provider must watch for missing
          payments, The Pensions Regulator can order the arrears paid and
          fine the employer, and The Pensions Ombudsman can add compensation
          for lost growth and distress. What has been missing is the
          arithmetic in one place, tied to those deadlines. That is the gap
          this calculator fills.
        </p>
      </section>

      <PensionArrearsCalculator />

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Pension deducted from salary but not paid — a worked example
        </h2>
        <p className={bodyClass}>
          Take a worker paid monthly whose payslip shows a £125 pension
          deduction from June 2026 onwards, with a £75 employer contribution
          that should sit beside it. The pension statement shows nothing
          arriving from June to November. Each month's money had a legal due
          date: June's deduction had to reach the scheme by 22 July 2026,
          July's by 22 August, and so on, because contributions taken from
          pay must be paid over by the 22nd of the following month when paid
          electronically, or the 19th by cheque, according to The Pensions
          Regulator. By December every one of those dates has passed. The
          arrears are not one lump to argue about in the abstract; they are
          six dated failures of £200 each, and presenting them that way —
          month, due date, amount, running total — is what makes an employer,
          a provider or a regulator take the claim seriously.
        </p>
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
          How much is owed after 6 missing months at £200 a month?
        </h3>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800">
                <th className={thClass}>Deduction month</th>
                <th className={thClass}>Due at scheme by</th>
                <th className={thClass}>Taken from pay</th>
                <th className={thClass}>Employer share</th>
                <th className={thClass}>Running arrears</th>
              </tr>
            </thead>
            <tbody className="text-slate-700 dark:text-slate-300">
              <tr className="border-b border-slate-100 dark:border-slate-800">
                <td className={tdClass}>June 2026</td><td className={tdClass}>22 July 2026</td>
                <td className={tdClass}>£125</td><td className={tdClass}>£75</td>
                <td className={tdClass}>£200</td>
              </tr>
              <tr className="border-b border-slate-100 dark:border-slate-800">
                <td className={tdClass}>July 2026</td><td className={tdClass}>22 August 2026</td>
                <td className={tdClass}>£125</td><td className={tdClass}>£75</td>
                <td className={tdClass}>£400</td>
              </tr>
              <tr className="border-b border-slate-100 dark:border-slate-800">
                <td className={tdClass}>August 2026</td><td className={tdClass}>22 September 2026</td>
                <td className={tdClass}>£125</td><td className={tdClass}>£75</td>
                <td className={tdClass}>£600</td>
              </tr>
              <tr className="border-b border-slate-100 dark:border-slate-800">
                <td className={tdClass}>September 2026</td><td className={tdClass}>22 October 2026</td>
                <td className={tdClass}>£125</td><td className={tdClass}>£75</td>
                <td className={tdClass}>£800</td>
              </tr>
              <tr className="border-b border-slate-100 dark:border-slate-800">
                <td className={tdClass}>October 2026</td><td className={tdClass}>22 November 2026</td>
                <td className={tdClass}>£125</td><td className={tdClass}>£75</td>
                <td className={tdClass}>£1,000</td>
              </tr>
              <tr>
                <td className={tdClass}>November 2026</td><td className={tdClass}>22 December 2026</td>
                <td className={tdClass}>£125</td><td className={tdClass}>£75</td>
                <td className={tdClass}>£1,200</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className={bodyClass}>
          The growth loss is the part workers most often forget to claim, and
          employers most often forget to offer. Money that should have been
          invested in July has missed five months of whatever the fund did;
          money due in December has missed almost none. Aging each £200 to
          the end of the missing period at an assumed 5% a year gives about
          £12.29 on this example — small over six months, about £54.52 over
          twelve months at the same rate, and larger where arrears run for
          years or the fund rose sharply. The assumption matters, so the
          calculator lets you change it, and the honest position is stated on
          the result: this is an estimate, and the scheme or the Ombudsman
          works out actual loss from real fund performance. Even a small
          growth figure changes the conversation, because it proves the
          principle that simply paying the arrears late does not make the
          worker whole. The same compounding idea, run forwards, is what the{" "}
          <Link href="/pension-drawdown-calculator" className={linkClass}>
            pension drawdown calculator
          </Link>{" "}
          applies at the other end of pension life.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          What happens if my employer deducts pension but doesn't pay it?
        </h2>
        <p className={bodyClass}>
          Three things happen, in order. First, your pension pot is short by
          the deductions, the employer share and the growth, and it stays
          short until somebody pays. Second, the pension provider's own
          monitoring should stir: providers must watch for missing payments,
          report serious failures to The Pensions Regulator — contributions
          still unpaid 90 days after the due date count as serious — and tell
          affected members. Third, the enforcement routes open to you
          personally: a written demand to the employer, a report to the
          Regulator, and a complaint to The Pensions Ombudsman. Published
          Ombudsman decisions show these are not theoretical. In one case,
          contributions deducted between May 2022 and April 2023 totalling
          £2,782.20 were not paid into the scheme and £1,853.52 remained
          outstanding. In another, £906.80 of unpaid contributions — including
          an employee share of £518.16 — came with a £1,000 award for distress
          and inconvenience. Citizens Advice has published guidance built on
          a local employer whose staff found deductions taken and nothing
          paid in, which is how common the pattern is. According to
          MoneyHelper, checked on 23 December 2026, the Ombudsman investigates
          free and the employer must do what it decides.
        </p>
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
          Is a short delay normal, or is my pension actually missing?
        </h3>
        <p className={bodyClass}>
          A short delay can be normal, and knowing the boundary stops both
          panic and complacency. A deduction taken in June is not legally due
          at the scheme until 22 July. Some schemes allow the first three
          months of a new pension to be paid together on the 22nd of the
          fourth month. Providers then need time to allocate the money to
          your account. That is why The Pensions Regulator asks people to
          wait 90 days before reporting missing payments: it can take up to
          three months for money to be paid in through the ordinary pipeline.
          The warning signs that take you past innocent delay are deductions
          continuing month after month with nothing arriving, amounts
          arriving smaller than the payslip deduction, the provider writing
          to say payments are missing, or an employer who will not explain in
          writing. Past that point, every further month adds to the arrears
          table, and the table is your evidence. Salary sacrifice
          arrangements follow the same payment duty even though the deduction
          is dressed as reduced salary, as the{" "}
          <Link href="/salary-sacrifice-calculator" className={linkClass}>
            salary sacrifice calculator
          </Link>{" "}
          explains from the pay side.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          How long does an employer have to pay pension contributions UK?
        </h2>
        <p className={bodyClass}>
          The deadline has two layers. The legal backstop for money taken
          from staff pay is the 22nd day of the month after deduction when
          paid electronically, or the 19th if the employer pays by cheque.
          On top of that, the employer must agree a payment date with the
          pension provider, and that agreed date can be earlier; missing the
          agreed date can itself attract a fine. The employer's own share is
          due under the scheme rules and the auto-enrolment duties, which in
          practice means it travels with your deduction in the same monthly
          payment. For a worker checking a statement, the usable rule is
          simple: a deduction shown on a June payslip should be visible in
          the pension by late July, and certainly within the 90-day window
          the Regulator uses before treating a failure as serious. Anything
          older than that, with no payment and no written explanation, is
          arrears, and it belongs in the calculator. Employers costing the
          full duty, contributions included, can use the{" "}
          <Link href="/employer-cost-calculator" className={linkClass}>
            employer cost calculator
          </Link>{" "}
          to see the same money from the other side.
        </p>
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
          What are the minimum pension contributions that should have gone in?
        </h3>
        <p className={bodyClass}>
          Under auto-enrolment, the minimum total contribution is 8% of
          qualifying earnings — the slice of pay between £6,240 and £50,270 a
          year — with at least 3% of that from the employer and the rest made
          up by the worker and tax relief. Many employers pay more, and some
          schemes calculate on full salary rather than qualifying earnings,
          so your own payslip deduction and contract are the figures that
          govern your claim. The minimum matters when an employer argues the
          missing amount was discretionary: at least the statutory floor was
          owed, on time, every month. It also matters when the employer share
          never appeared on any document you hold. In that case, estimate it
          from qualifying earnings with the auto-enrolment calculator, enter
          it here, and label it an estimate in your letter; the provider and
          the Regulator can confirm the exact schedule the employer signed up
          to. Take-home pay with the deduction correctly applied is shown by
          the{" "}
          <Link href="/take-home-pay-calculator" className={linkClass}>
            take-home pay calculator
          </Link>
          .
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          How do I claim back pension contributions not paid by my employer?
        </h2>
        <p className={bodyClass}>
          Step 1: build the evidence pack. Payslips for every missing month,
          the pension statement showing nothing arrived, your contract or
          enrolment letter showing the contribution rates, and the saved
          arrears table from this calculator with months, due dates and the
          running total. Step 2: write to the employer — email is fine, keep
          a copy — stating the months, the amount deducted, the employer
          share, the total arrears and the estimated growth loss, and asking
          for a payment date and an explanation. MoneyHelper's advice is to
          do this in writing so there is a record, and to ask for compensation
          where you have lost out or spent time sorting it. Step 3: tell the
          pension provider too, because providers must monitor and report
          missing payments, and your report starts that clock with your
          figures attached. A part-period claim, where you joined or left
          mid-stream, is pro-rated the same way as pay, which the{" "}
          <Link href="/pro-rata-salary-calculator" className={linkClass}>
            pro rata salary calculator
          </Link>{" "}
          demonstrates.
        </p>
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
          When do The Pensions Regulator and the Ombudsman step in?
        </h3>
        <p className={bodyClass}>
          Step 4: report to The Pensions Regulator once payments are 90 days
          late or more, or sooner if the employer is unwilling to pay,
          persistently late, or you suspect dishonesty. Have ready the
          employer's name and address, its PAYE number from a payslip or P60,
          how much is missing and when, and your evidence; reports can be
          anonymous. The Regulator can issue an unpaid contributions notice
          ordering payment by a set date, follow it with a £400 fixed penalty
          and then daily penalties, and impose civil penalties up to £5,000
          for an individual or £50,000 for a company over staff money not
          handed over. Step 5: if a formal complaint to the employer or scheme
          is refused, or eight weeks pass without a proper reply, complain to
          The Pensions Ombudsman. It investigates free, its determinations are
          binding and enforceable, and it can direct payment of all missing
          contributions plus compensation for lost investment growth, interest
          and distress. If the employer has stopped trading, missed
          contributions from the 12 months before closure can be claimed from
          the National Insurance Fund instead. None of these routes needs a
          solicitor to start, and none charges you a fee.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Can I get compensation for late pension contributions?
        </h2>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800">
                <th className={thClass}>Missing period at £200 a month</th>
                <th className={thClass}>Arrears</th>
                <th className={thClass}>Estimated growth loss at 5%</th>
                <th className={thClass}>Arrears plus growth</th>
              </tr>
            </thead>
            <tbody className="text-slate-700 dark:text-slate-300">
              <tr className="border-b border-slate-100 dark:border-slate-800">
                <td className={tdClass}>3 months</td><td className={tdClass}>£600</td>
                <td className={tdClass}>£2.44</td><td className={tdClass}>£602.44</td>
              </tr>
              <tr className="border-b border-slate-100 dark:border-slate-800">
                <td className={tdClass}>6 months</td><td className={tdClass}>£1,200</td>
                <td className={tdClass}>£12.29</td><td className={tdClass}>£1,212.29</td>
              </tr>
              <tr>
                <td className={tdClass}>12 months</td><td className={tdClass}>£2,400</td>
                <td className={tdClass}>£54.52</td><td className={tdClass}>£2,454.52</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className={bodyClass}>
          Compensation has two distinct parts, and claiming both is normal.
          The first is financial loss: the arrears themselves, plus the
          investment growth or interest that puts the pot where it would have
          been. The table shows how that second part grows with time even at
          a modest assumed 5% — and real fund performance, which the scheme
          or Ombudsman will use, can make it larger. The second part is an
          award for distress and inconvenience: the worry, the chasing, the
          months of not knowing. Ombudsman guidance has used bands starting
          around £500 for significant distress and £1,000 for serious cases,
          and the published decision mentioned earlier awarded £1,000
          alongside £906.80 of contributions. You do not need to name a
          distress figure precisely; describe what happened, how long it ran
          and what it cost you in time and anxiety, with dates. What you
          should not do is accept the arrears alone, quietly, months late, as
          though that closed the matter — late payment without growth or any
          acknowledgement is the outcome employers offer first and the one
          the Ombudsman exists to improve on. Wages missing altogether are a
          separate wrong with separate routes, and the{" "}
          <Link href="/minimum-wage-calculator" className={linkClass}>
            minimum wage calculator
          </Link>{" "}
          checks whether basic pay itself was lawful.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Pension deduction not paid by employer — the worker's checklist
        </h2>
        <p className={bodyClass}>
          Work through this in order and the claim largely builds itself.
          First, confirm the gap is real: payslips against pension statement,
          month by month, allowing for the 22nd-of-next-month deadline and
          the possible first-three-months settling rule. Second, price it:
          run the missing months through the calculator, save the table, and
          keep the growth assumption visible rather than hidden. Third, write
          to the employer with the figures and a request for payment and
          explanation, and tell the provider. Fourth, diary the triggers:
          90 days late for the Regulator report, eight weeks without a proper
          complaint reply for the Ombudsman. Fifth, keep everything — every
          payslip, statement, email and letter — because these claims are won
          on documents, and documents are easiest to gather before anyone
          knows a dispute is coming. If colleagues are affected, each person
          claims their own arrears, but reporting together, or telling the
          provider several staff are missing payments, makes the failure
          harder to dismiss as an admin slip. Citizens Advice guidance drawn
          from a real local case makes the same point: one worker looks like
          an error, a workforce looks like a pattern.
        </p>
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
          What if the employer offers to pay arrears in instalments?
        </h3>
        <p className={bodyClass}>
          A payment plan is sometimes how arrears genuinely get cleared, and
          the Regulator's own reporting guidance treats a plan that is in
          place and being kept to as less serious than silence. Protect
          yourself in the detail: get the plan in writing with amounts and
          dates, confirm current contributions are being paid on time
          alongside the arrears, ask how lost growth will be made good at the
          end, and keep reporting rights alive if a payment is missed. Do not
          sign anything that waives the growth or distress parts in exchange
          for instalments of money that was already yours. If the plan
          stretches so long that the employer might not survive to finish it,
          that is itself information: report to the Regulator sooner, because
          the National Insurance Fund backstop for a failed employer covers
          only the 12 months before closure. A bonus withheld at leaving is a
          different dispute again, priced by the{" "}
          <Link href="/can-employer-withhold-bonus-if-you-quit" className={linkClass}>
            bonus withheld checker
          </Link>
          .
        </p>
        <p className={bodyClass}>
          Rules on this page were checked on 23 December 2026 against{" "}
          <a href="https://www.moneyhelper.org.uk/en/pensions-and-retirement/pension-problems/what-to-do-if-my-employer-doesnt-pay-my-pension-contributions" className={linkClass}>
            MoneyHelper guidance on employers failing to pay pension
            contributions
          </a>
          , The Pensions Regulator's contribution deadlines and missing-payment
          reporting rules, and The Pensions Ombudsman's published approach to
          unpaid contributions and compensation. This page is general
          information, not legal or financial advice, and the growth figure
          is an estimate at the rate you enter. A large or long-running
          shortfall is worth taking to MoneyHelper, Citizens Advice or a union
          rep with your saved calculation in hand.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          How much pension arrears build up in 3, 6 and 12 months?
        </h2>
        <p className={bodyClass}>
          At £125 deducted from pay plus a £75 employer share, pension
          arrears reach £600 in 3 months, £1,200 in 6 months and £2,400 in
          12 months, before lost growth. Estimated growth loss at 5% a year
          adds £2.44, £12.29 and £54.52 to those three totals. According to
          The Pensions Regulator, checked on 23 December 2026, money taken
          from staff pay must reach the scheme by the 22nd of the following
          month. First, count the missing payslips. Second, add the employer
          share. Third, age each month for growth. For example, our analysis
          shows a 12-month case is worth £2,454.52 in total, and every extra
          missing month adds another £200 plus growth on the whole balance.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          When is pension money officially late in the UK?
        </h2>
        <p className={bodyClass}>
          Pension money deducted from pay is officially late once the 22nd
          of the following month passes without it reaching the scheme, or
          the 19th where the employer pays by cheque. Contributions still
          unpaid 90 days after the due date count as a serious failure that
          the provider must report to The Pensions Regulator. According to
          MoneyHelper, checked on 23 December 2026, some schemes allow the
          first three months to be paid together on the 22nd of the fourth
          month. For example, a June 2026 deduction was due by 22 July 2026,
          became reportable around October 2026, and by December 2026 sits
          five months past its legal deadline, with £200 of arrears for that
          single month at typical contribution levels.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          What can The Pensions Ombudsman award for unpaid contributions?
        </h2>
        <p className={bodyClass}>
          The Pensions Ombudsman can direct an employer to pay every missing
          contribution into the scheme, add compensation for lost investment
          growth or interest, and award a further sum for distress and
          inconvenience. Published decisions include £1,853.52 still unpaid
          from £2,782.20 deducted between May 2022 and April 2023, and a
          £1,000 distress award beside £906.80 of contributions. According to
          MoneyHelper, checked on 23 December 2026, the Ombudsman investigates
          free of charge after a formal complaint is refused or unanswered
          for eight weeks. For example, our analysis of a £1,200 six-month
          case shows £12.29 of estimated growth loss at 5%, before any
          distress award is considered at all.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Frequently asked questions
        </h2>
        <div className="space-y-4">
          {FAQS.map((f) => (
            <div key={f.question}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm">
              <h3 className="text-base font-semibold text-slate-900 dark:text-slate-50">
                {f.question}
              </h3>
              <p className="mt-1 max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
                {f.answer}
              </p>
            </div>
          ))}
        </div>
      </section>

      <RelatedCalculators href="/pension-deducted-not-paid-calculator-uk" />
      <ShareButtons />
      <ReviewCard />
      <SubscribeBox />
    </div>
  );
}
