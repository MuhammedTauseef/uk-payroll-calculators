import type { Metadata } from "next";
import { pageMetadata } from "@/utils/metadata";
import Link from "next/link";
import PayrollCutOffCalculator from "@/components/PayrollCutOffCalculator";
import {
  calculatePayrollSchedule,
  formatUkShortDate,
  type PayRun,
} from "@/lib/payroll-cut-off";
import { AppConfig } from "@/utils/AppConfig";
import SubscribeBox from "@/components/SubscribeBox";
import ReviewCard from "@/components/ReviewCard";
import ShareButtons from "@/components/ShareButtons";
import RelatedCalculators from "@/components/RelatedCalculators";

export const metadata: Metadata = pageMetadata(
  "/payroll-cut-off-date-calculator",
  "Payroll Cut Off Date Calculator UK 2026/27 — Cut-Off, BACS & Pay Dates",
  "Free UK payroll cut-off calculator: enter your pay date and rule to get cut-off, BACS and pay dates for your next 12 runs — and check if overtime submitted today makes next pay.",
);

const linkClass =
  "font-semibold text-brand-700 dark:text-brand-300 underline decoration-brand-300 underline-offset-2 hover:text-brand-800 dark:hover:text-brand-300";

const tableWrapClass =
  "overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm";
const thClass = "px-4 py-2 font-semibold text-slate-700 dark:text-slate-300";
const tdClass = "px-4 py-2";

// Worked examples — computed by the same engine the calculator
// runs, so the page can never disagree with itself.
const exMonthly = calculatePayrollSchedule({
  firstPayDate: "2026-12-31",
  frequency: "monthly",
  cutOffRule: "days-before",
  cutOffDays: 5,
  dayCount: "working",
  fixedDay: 15,
  payLagDays: 0,
  runs: 6,
});

const exFixedDay = calculatePayrollSchedule({
  firstPayDate: "2027-01-25",
  frequency: "monthly",
  cutOffRule: "fixed-day",
  cutOffDays: 5,
  dayCount: "working",
  fixedDay: 15,
  payLagDays: 0,
  runs: 6,
});

const exWeekly = calculatePayrollSchedule({
  firstPayDate: "2027-01-08",
  frequency: "weekly",
  cutOffRule: "days-before",
  cutOffDays: 2,
  dayCount: "working",
  fixedDay: 15,
  payLagDays: 5,
  runs: 4,
});

function RunTable({ runs }: { runs: PayRun[] }) {
  return (
    <div className={tableWrapClass}>
      <table className="w-full text-left text-sm table-stack">
        <thead>
          <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
            <th className={thClass}>Pay period</th>
            <th className={thClass}>Cut-off date</th>
            <th className={thClass}>BACS submission</th>
            <th className={thClass}>Pay date</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
          {runs.map((run) => (
            <tr key={run.payDate}>
              <td className={tdClass}>
                {formatUkShortDate(run.periodStart)} – {formatUkShortDate(run.periodEnd)}
              </td>
              <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>
                {formatUkShortDate(run.cutOffDate)}
              </td>
              <td className={tdClass}>{formatUkShortDate(run.bacsDate)}</td>
              <td className={tdClass}>{formatUkShortDate(run.payDate)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const FAQS: { question: string; answer: string }[] = [
  {
    question: "How do payroll cut-off dates work?",
    answer:
      "Your employer picks a pay date, then counts backwards: three working days for the BACS payment file to reach the bank, plus checking time before that. The day that count lands on is the cut-off — the last day timesheets, overtime, expenses and changes can be submitted for that pay run. Submit on or before the cut-off and the item is in that payday; submit after it and the item is paid in the next run as arrears. Weekly payrolls typically close 1–3 working days before payday, monthly payrolls 3–7 working days before, and bank holidays inside the count pull the cut-off earlier still.",
  },
  {
    question: "What is the cut-off date for salary?",
    answer:
      "There is no single UK cut-off date for salary — each employer sets its own, because the cut-off is an internal deadline, not a legal one. For a monthly salary paid on the last working day, the cut-off is usually 3–7 working days earlier; paid on the 25th, it is often fixed on the 15th. Your basic salary is not affected by the cut-off at all — it comes from your contract and lands on the normal pay date. The cut-off only governs variable items: overtime, expenses, bonuses and changes. Use the calculator above with your pay date to see the cut-off dates your pattern produces.",
  },
  {
    question: "What is a payroll cut-off date?",
    answer:
      "A payroll cut-off date is the last day on which timesheets, overtime, expenses and payroll changes — a new starter, a leaver, a pay rise, new bank details — can be submitted and still be included in that pay run. Anything that arrives after the cut-off is not lost, but it waits: it is processed in the next pay run instead. The cut-off exists because the pay run itself takes time — the figures have to be checked, the tax and National Insurance worked out, the Full Payment Submission sent to HMRC and the payment file sent to the bank — and none of that can start until the inputs stop moving.",
  },
  {
    question: "How many working days before payday should the cut-off be?",
    answer:
      "Three to five working days is the normal UK range. Three suits a small, simple payroll with mostly salaried staff and few variable hours. Five suits a larger payroll, shift workers with lots of overtime, or any payroll a bureau runs, because the bureau's own deadline sits on top of yours. The hard floor underneath the choice is the BACS cycle: the payment file must reach the bank three working days before payday, so a three-working-day cut-off leaves no checking time at all — the day the inputs close is the day the file has to go. Five working days leaves two clear days to check the run and fix what is wrong before the file is sent.",
  },
  {
    question: "What happens if overtime or expenses miss the cut-off?",
    answer:
      "They are paid in the next pay run, as arrears, alongside that run's own pay — the money is delayed, not lost, and it is taxed in the month it is actually paid. The same applies to a pay rise agreed too late, a starter whose details arrived after the cut-off, and a leaver's final figures that were not ready in time. The exception employers make is for mistakes that would leave someone seriously short — a whole missing week's pay, say — where a separate off-cycle payment can be made, usually by Faster Payments. That costs time and sometimes a bank fee, which is why it is the exception and not the routine.",
  },
  {
    question: "How long does BACS take, and why does it set the latest possible cut-off?",
    answer:
      "BACS Direct Credit works on a three-working-day cycle: the payment file is submitted on day one, processed on day two, and the money arrives in employees' accounts on day three. So for a Friday payday, the file must be submitted on the Tuesday — Wednesday and Thursday are the processing days in between. Weekends and bank holidays are not BACS days, which is why a payday just after a bank holiday pulls the submission date further back. Nothing inside the run can be finished after the file has gone, so the BACS date is the wall the whole timetable is built against: cut-off first, checking next, file submission last.",
  },
  {
    question: "What happens when payday falls on a weekend or a bank holiday?",
    answer:
      "The standard UK practice is to pay on the previous working day, never the next one — staff are paid early, not late. A monthly payday set for the 31st becomes Friday 29 January when the 31st is a Sunday, and a payday that lands on Christmas Day moves to the last working day before it. The cut-off and the BACS submission date move back with the pay date, which is why December and Easter pay runs always feel a week tighter than the calendar suggests. This calculator moves monthly pay dates back automatically and shows you the real dates; whatever your own pattern, publish the moved dates to staff well ahead — most payroll complaints are about a date nobody was told had changed.",
  },
  {
    question: "What if the cut-off date itself falls on a weekend or bank holiday?",
    answer:
      "It moves back to the previous working day, exactly as a pay date does — nobody is there to receive submissions on a Saturday or a bank holiday, so the last working day before it is the deadline in practice. That quietly shortens the window staff have: a five-working-day cut-off in the run-up to a payday just after the Easter weekend can close a full calendar week before the money arrives. This calculator moves cut-off dates back off weekends and bank holidays automatically. If you publish a cut-off calendar, publish the moved dates rather than the rule — most arguments about a missed cut-off are really arguments about a date that moved and was never announced.",
  },
  {
    question: "Can the cut-off date be after the pay date?",
    answer:
      "Not for the pay run it belongs to. The cut-off has to close before the BACS submission date, and that date is itself three working days before payday — a cut-off after payday would mean adding changes to money that has already left the bank. Anything submitted after the cut-off is simply picked up by the next pay run, which is why a cut-off is best described as the deadline for this payday, not a deadline for the work itself. The one pattern that looks like an exception is the fixed-day cut-off — the 15th, say, for a payroll paid on the 25th — where hours worked after the 15th are estimated and corrected the following month, or paid a month in arrears. Even there, the cut-off itself still sits before the pay date; it is the pay period that stretches past it.",
  },
  {
    question: "If we pay staff early, what date goes on the Full Payment Submission?",
    answer:
      "The normal, contractual pay date — not the earlier date the money actually arrives. When a payday falls on a weekend or a bank holiday and staff are paid on the previous working day instead, HMRC's standing easement for early payments is to report the pay date on the FPS as if nothing had moved, so tax, National Insurance and benefit records are not disturbed by a payment that was only brought forward by a day or two. Everything else in the run does move with the payment: the payment cut off date, the BACS submission and the checking all happen on the earlier timetable. Only the date reported to HMRC stays put. The same applies at Christmas, when many monthly payrolls pay a week or more early — the FPS still shows the usual payday, not the December date the money landed.",
  },
  {
    question: "My timesheet was submitted before the cut-off but approved after it — which pay run am I paid in?",
    answer:
      "Usually the next one. Most workplaces really have two deadlines, not one: the date by which staff must submit timesheets, overtime and expenses, and the point by which a manager must have approved them. The cut-off payroll works to is almost always the approval deadline, because payroll cannot pay out figures nobody has signed off. A timesheet handed in on time but approved after the cut-off is therefore treated exactly like a late submission — it is paid in the following pay run, as arrears, alongside that run's own pay. If your employer publishes only one date, ask which of the two deadlines it is. Most 'but I submitted it on time' arguments are really about the gap between submission and approval, and the fix is to publish both dates.",
  },
  {
    question: "Is a payroll cut-off legal — can my employer make me wait for money I have already earned?",
    answer:
      "Yes, a cut-off is lawful. UK law does not set or define a cut off date at all: it is an internal deadline that each employer sets in its own policies and contracts. What the contract does fix is the pay date itself — pay for a pay period must arrive on the contractual payday — and a cut-off is legitimate precisely because it is arranged so that payday is met. Money that misses the cut-off is not withheld: overtime, expenses and other late items are settled in the next pay run as arrears, taxed in the month they are actually paid. What an employer cannot do is use a cut-off to push the pay date itself backwards, or let the same item roll from run to run — an item that keeps missing is a broken process, not a cut-off working as designed.",
  },
  {
    question: "I started my new job just after the cut-off — when will I get my first pay?",
    answer:
      "Later than feels fair, and usually nothing has gone wrong. Monthly pay cut off dates fall a few working days before payday, so a starter who joins just after one has only just missed a whole pay run: their details, bank account and tax information are set up for the following run instead. That first payment then covers the part-period from their start date plus the next full period, which can mean a wait of five to six weeks from the day they started — the longest gap in most people's working lives, and the commonest cause of anxious calls to payroll in a first month. Some employers soften it with an off-cycle payment or an advance against the first period; many do not, and nothing requires them to. If you are starting a job mid-month, ask before you start when the first pay date will be — the answer sits in the cut-off calendar, not in anything being wrong.",
  },
  {
    question: "If I miss the pay cut off, do I get no pay at all this month?",
    answer:
      "No. Your salary is not waiting on the cut-off — it comes from your contract, not from anything you submit, and it lands on the normal pay date as usual. The cut-off only governs the variable items: overtime, expenses, bonuses and changes. Miss it and those items wait for the next pay run and are paid then as arrears; your basic pay is untouched. The confusion is understandable — being told you have missed the payroll cut-off sounds like missing the payroll itself — but the cut-off is a deadline for additions to the run, not for the run happening at all. The one exception is a brand-new starter whose details arrived too late to be set up in time, covered in the question above.",
  },
  {
    question: "Is the cut-off just a date — and can my employer change it from month to month?",
    answer:
      "It is a date and a time. A cut-off of 'the 20th' leaves a real question open — does a timesheet sent at 11 p.m. on the 20th count? Well-run payrolls close that gap by naming the hour as well: midday, close of business, midnight. Behind the cut-off there is also a chain of earlier deadlines feeding it: staff submit, managers approve, payroll processes. The cut-off staff see is simply the first link in that chain; the approval and processing links sit between it and the BACS submission date. As for changing it: an employer can move a cut-off, but doing it casually, month to month, breaks the thing that makes a cut-off work. Staff plan around a deadline they can predict — the same date, the same time, every run. A cut-off that keeps moving trains people to ignore it, and the late submissions it was meant to prevent come back. If the pattern has to change, change it once, say so well in advance, and then hold the new pattern.",
  },
  {
    question: "Does the payroll cut-off date include that day?",
    answer:
      "Yes — the cut-off date is the last day submissions count, so anything submitted on that day is in the run. What catches people out is the time: a cut-off of the 20th with no hour named leaves an 11 p.m. timesheet in limbo, which is why well-run payrolls publish a time as well as a date, such as midday or close of business.",
  },
  {
    question: "Can a payroll period go from Sunday to Saturday?",
    answer:
      "Yes. A weekly pay period can run on any seven-day pattern the employer chooses — Sunday to Saturday, Monday to Sunday, or any other — as long as it is consistent and the cut-off sits far enough before payday for checking and the three-working-day BACS cycle. The pattern matters for overtime weeks and holiday accrual, so it should be stated in the contract or payroll calendar.",
  },
  {
    question: "What happens if I submit payroll a day late?",
    answer:
      "It depends which deadline slipped. A timesheet a day after the internal cut-off is simply paid in the next run as arrears. But the Full Payment Submission to HMRC is due on or before payday itself: sending it a day after payday is a late FPS, which can attract a penalty, even though the PAYE money is not due until the 22nd of the following month.",
  },
  {
    question: "How does a semi-monthly payroll cut-off work?",
    answer:
      "Semi-monthly pay means two paydays a month, commonly the 15th and the last day. Each run gets its own cut-off a set number of working days before its payday, and hours worked after a cut-off are picked up in the next half-month run. It is common in the US and rare in the UK, where monthly and weekly dominate — if your employer uses it, check whether the second run is estimated and corrected, as that changes what a missed cut-off costs you.",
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
  name: "Payroll Cut Off Date Calculator UK",
  url: `${AppConfig.siteUrl}/payroll-cut-off-date-calculator`,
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

export default function PayrollCutOffDateCalculatorPage() {
  return (
    <div className="space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppJsonLd) }}
      />

      <section className="space-y-3">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-4xl">
          Payroll Cut Off Date Calculator UK
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          A payroll cut-off date is the last day on which timesheets,
          overtime, expenses and payroll changes can be submitted and
          still be included in that pay run. Anything that arrives
          after it waits for the next run. Most cut-off calculators
          answer for one date; this one takes your own pay pattern —
          your pay date, your frequency, your cut-off rule — and
          works out the cut-off date, the BACS submission date and
          the pay period for your next twelve pay runs, with England
          &amp; Wales bank holidays counted properly, so you can
          publish the whole calendar to staff in one go. Paid on
          the last day of the month? See what happens when you are{" "}
          <Link href="/blog/paid-on-31st-what-happens-in-february" className={linkClass}>
            paid on the 31st in February
          </Link>
          .
        </p>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Set the pay date your runs start from, choose weekly,
          fortnightly, four-weekly or monthly, and pick your cut-off
          rule: a number of days before the pay date, or — for
          monthly payrolls — a fixed day of the month such as the
          15th. The schedule updates as you type.
        </p>
      </section>

      <PayrollCutOffCalculator />

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Typical UK payroll cut-off windows
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          A payroll cut-off is the last day on which changes —
          timesheets, overtime, expenses, starters and leavers — can
          be submitted and still be included in a pay run. It is
          normally set as a fixed number of working days before the
          pay date, so the run can be checked and the payment file
          sent to the bank in time. The windows most UK employers
          work to, by pay frequency:
        </p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Frequency</th>
                <th className={thClass}>Typical cut-off window</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Weekly</td>
                <td className={tdClass}>1–3 working days before pay date</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Fortnightly</td>
                <td className={tdClass}>2–5 working days before pay date</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>4-weekly</td>
                <td className={tdClass}>2–5 working days before pay date</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Monthly</td>
                <td className={tdClass}>3–7 working days before pay date (up to 7–10 where approvals or complex changes are involved)</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          For example: a monthly payroll paid on Friday 26 June
          2026 with a cut-off of five working days has its cut-off
          on Friday 19 June 2026 — everything for that run must be
          in by then. The BACS submission deadline is three working
          days before the pay date, Tuesday 23 June 2026. Use the
          calculator above with your own pay date and rule to get
          your next 12 payroll cut off dates.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          How to work backwards from payday
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          A cut-off is never picked directly — it is whatever is
          left once the deadlines that cannot move have taken their
          days. Set a payroll timetable up by starting at payday and
          counting back:
        </p>
        <ol className="max-w-2xl list-decimal space-y-2 pl-6 text-base leading-relaxed text-slate-700 dark:text-slate-300">
          <li>
            <strong>Fix the pay date first.</strong> That is the day
            the money has to be sitting in employees&apos; bank
            accounts, and every other date in the run is counted
            back from it. If it falls on a weekend or a bank
            holiday, it moves to the previous working day — count
            back from the moved date, not the planned one.
          </li>
          <li>
            <strong>Count back three working days for BACS.</strong>{" "}
            The payment file is submitted on the first of those
            days, processed on the second and lands as pay on the
            third, so the submission date is the last hard deadline
            in the run: for a Friday payday, the file goes on the
            Tuesday.
          </li>
          <li>
            <strong>Check what sits inside that count.</strong>{" "}
            Weekends and bank holidays are not working days and not
            BACS days, so a bank holiday in the final week pulls the
            submission date — and everything in front of it — a day
            or more earlier than the plain count suggests.
          </li>
          <li>
            <strong>
              Leave room to work out and check the pay.
            </strong>{" "}
            Between the cut-off and the BACS deadline the run itself
            has to happen: tax and National Insurance calculated,
            figures checked, mistakes fixed, and sign-off given
            where your process needs it. One clear working day is
            the minimum most small payrolls allow; two is safer
            where hours vary or a manager has to approve first.
          </li>
          <li>
            <strong>Add a buffer day.</strong> A day held back for
            the timesheet that arrives late, the starter form with a
            missing bank account number, the query nobody can answer
            on the day. Runs planned with no slack turn every small
            problem into an off-cycle payment.
          </li>
          <li>
            <strong>The day you land on is the cut-off.</strong>{" "}
            Everything for the run — timesheets, overtime, expenses,
            starters, leavers, changes — has to be in by the end of
            that day; anything later waits for the next run. One
            date does not move in all this: HMRC&apos;s Full Payment
            Submission is due on or before the pay date itself, and
            most payrolls send it as part of the run.
          </li>
        </ol>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          The calculator above does this counting for you — give it
          your pay date, your frequency and your cut-off rule, and
          it works back through the bank holidays to the cut-off and
          BACS dates for your next twelve runs.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Three dates, three different jobs
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Most cut-off confusion comes from treating three different
          dates as one. The pay period is the stretch of work being
          paid for. The cut-off date is the deadline for everything
          about that work to reach payroll. The pay date is when the
          money lands. A change can be inside the pay period and
          still miss the pay date — if it arrives after the cut-off,
          it is paid in the following run. That single distinction
          settles most &ldquo;why isn&apos;t my overtime in this
          month&apos;s pay?&rdquo; questions before they are asked.
        </p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Date</th>
                <th className={thClass}>What it is</th>
                <th className={thClass}>Who it matters to</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Pay period</td>
                <td className={tdClass}>The days of work this run pays for — a calendar month, or the week ending five days before a Friday payday.</td>
                <td className={tdClass}>Employees checking their hours; managers approving timesheets.</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Cut-off date</td>
                <td className={tdClass}>The last day timesheets, overtime, expenses, starters, leavers and changes can be submitted for this run.</td>
                <td className={tdClass}>Everyone with something to submit — miss it and the item waits a run.</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>BACS submission date</td>
                <td className={tdClass}>The day the payment file must reach the bank — three working days before the pay date.</td>
                <td className={tdClass}>Whoever runs the payroll; nothing can change after the file has gone.</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Pay date</td>
                <td className={tdClass}>The day the money arrives in employees&apos; bank accounts.</td>
                <td className={tdClass}>Employees — and HMRC, whose Full Payment Submission is due on or before this day.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Worked example: monthly pay on the last working day, cut-off five working days before
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          The commonest UK pattern. Payday is the last working day of
          the month and the cut-off is five working days earlier —
          worked out by the calculator above, starting from
          31 December 2026:
        </p>
        <RunTable runs={exMonthly} />
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Watch what the bank holidays do. In December, Christmas Day
          and the Boxing Day substitute day sit inside the count, so
          the cut-off lands on Tuesday 22 December and the BACS file
          has to go on Christmas Eve. In March 2027, Good Friday
          (26 March) and Easter Monday (29 March) both fall in the
          run-up to the 31 March payday, which pulls the cut-off all
          the way back to Monday 22 March — nine calendar days before
          payday, for a rule that says five. And in May the pay date
          itself moves: 31 May is the spring bank holiday, so payday
          becomes Friday 28 May and every other date moves with it.
          A cut-off calendar copied from last year&apos;s dates will
          be wrong in at least three months of this year.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Worked example: paid on the 25th, cut-off fixed on the 15th
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          The other classic monthly pattern. The cut-off never moves
          with the pay date — it is always the 15th — which makes it
          easy to communicate and hard to misunderstand:
        </p>
        <RunTable runs={exFixedDay} />
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Two things to see in this table. First, the fixed day still
          moves when it has to: in May 2027 the 15th is a Saturday,
          so the cut-off becomes Friday 14 May, and in April the pay
          date moves back from Sunday 25 April to Friday 23 April.
          Second, the trade this pattern makes: the period is the
          whole calendar month, but the cut-off falls on the 15th,
          so hours worked after the 15th cannot be known when the
          run is built. Employers on this pattern either estimate the
          last part of the month and correct it next month, or pay
          variable items — overtime, expenses, bonuses — a month in
          arrears as a matter of policy. Neither is wrong; what
          causes trouble is staff not knowing which one applies to
          them.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Worked example: weekly pay on a Friday
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Weekly payroll runs on a much tighter clock. The usual
          shape is a week ending on Sunday, paid the following
          Friday — five days in arrears — with timesheets closing two
          working days before payday. From Friday 8 January 2027:
        </p>
        <RunTable runs={exWeekly} />
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          The first run pays for Monday 28 December 2026 to Sunday
          3 January 2027; timesheets close on Wednesday 6 January and
          the money arrives on Friday 8 January. Notice that the BACS
          submission (Tuesday 5 January) falls before the cut-off
          here — with a two-working-day cut-off, the file has
          already gone when the last timesheets arrive, which is why
          weekly employers with a Friday payday so often work a week
          further in arrears, or close timesheets on the Monday and
          estimate the last days. If your weekly cut-off keeps
          colliding with the BACS date, the fix is a longer lag
          between period end and pay date, not a later cut-off.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          The BACS three-day clock, and where the cut-off has to sit
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          BACS Direct Credit — the system almost every UK payroll
          uses — moves money on a three-working-day cycle. The file
          is submitted on day one, processed on day two, and the
          money arrives in employees&apos; accounts on day three.
          For a Friday payday the file must therefore be submitted
          on the Tuesday. There is no faster setting inside BACS: a
          file sent a day late pays a day late. Everything else in
          the timetable has to fit before that submission moment —
          the cut-off closes the inputs, the payroll is calculated
          and checked, the Full Payment Submission goes to HMRC (it
          must be sent on or before the pay date, and most payrolls
          send it with the run), and only then does the file leave.
        </p>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          That is the real reason cut-offs sit where they do. A
          cut-off five working days before payday leaves two working
          days between the cut-off and the BACS deadline — room to
          check the run and fix errors. A cut-off three working days
          before payday is the BACS deadline: the file goes the same
          day the inputs close, and any error found afterwards is a
          correction in the next run or an off-cycle payment.
          Faster Payments can move money the same day and is the
          usual rescue route for a missed payment, but at payroll
          scale most employers stay on BACS because the three-day
          cycle is predictable and cheap.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Choosing your cut-off: how many days, and which rule
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          The days-before rule keeps the gap between cut-off and
          payday constant, so the checking time is the same every
          run; the fixed-day rule keeps the deadline date constant,
          so staff only ever have to remember one number. Either
          works. What does not work is changing the pattern month to
          month — the cut-off earns its keep by being predictable.
          Typical lead times by frequency:
        </p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Pay frequency</th>
                <th className={thClass}>Typical cut-off</th>
                <th className={thClass}>Why</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Weekly</td>
                <td className={tdClass}>1–2 working days before payday</td>
                <td className={tdClass}>The cycle is short; the arrears lag, not the cut-off, provides the processing time.</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Fortnightly</td>
                <td className={tdClass}>2–3 working days before payday</td>
                <td className={tdClass}>Twice the timesheets of a weekly run, on the same weekly rhythm.</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Four-weekly</td>
                <td className={tdClass}>3–5 working days before payday</td>
                <td className={tdClass}>Thirteen runs a year, each a month of hours to check — monthly-sized work, weekly-style dates.</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Monthly</td>
                <td className={tdClass}>3–5 working days before payday, or a fixed day such as the 15th</td>
                <td className={tdClass}>Five days if a bureau is involved or hours vary a lot; three for a small, mostly salaried payroll.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          One deadline hides inside another: if a bureau or
          accountant runs your payroll, the date in this table is
          when they need the finished file — your own cut-off for
          staff has to be earlier by whatever checking time you need
          before sending it to them. Work backwards from the pay
          date through their deadline to yours, and publish both.
          When the run is done, the same calendar discipline applies
          to what you hand employees: our{" "}
          <Link href="/payslip-generator" className={linkClass}>
            payslip generator
          </Link>{" "}
          produces the finished payslips, and the{" "}
          <Link href="/employer-cost-calculator" className={linkClass}>
            employer cost calculator
          </Link>{" "}
          shows what the run costs the business on top of the wages
          themselves.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          What happens to overtime and expenses after the cut-off
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Nothing is lost — it is paid in the next run, as arrears.
          Overtime worked before the cut-off but claimed after it,
          an expense receipt submitted late, a bonus approved the
          day after the deadline: all of them land in the following
          pay run, taxed in the month they are paid. The same
          applies in reverse to starters and leavers. A starter
          whose bank details arrive after the cut-off is set up for
          the next run (and paid both periods then), and a
          leaver&apos;s final pay waits if their leaving date or
          accrued holiday was not confirmed in time — which is why
          HR teams chase leaver details harder than anything else
          in the run-up to a cut-off.
        </p>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          The exception is the off-cycle payment: a separate payment
          made outside the normal run, usually by Faster Payments,
          for the cases where waiting a month would be unreasonable
          — a new starter who would otherwise go six weeks without
          pay, or a payroll error that left someone seriously short.
          Off-cycle payments cost time, sometimes a bank fee, and
          still have to be reported to HMRC properly, so most
          employers treat them as the rescue route, not a second
          payroll. If the same item misses the cut-off every month,
          the answer is to move the cut-off or the claim deadline —
          not to normalise the rescue.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Bank holidays and weekends: why the dates move
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Working days are Monday to Friday excluding bank
          holidays, and payroll teams count in working days because
          those are the days anyone is there to process the run. The
          count is simple until a bank holiday lands inside it — and
          then every date in the run moves. December is the extreme
          case: with Christmas Day and the Boxing Day substitute
          day inside the window, a five-working-day cut-off for a
          31 December payday lands on 22 December, and the BACS file
          goes on Christmas Eve. Easter does the same thing in
          spring, and because Easter moves, the affected month
          changes every year.
        </p>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Two cautions. First, the bank holiday lists differ across
          the UK: England and Wales share one list of eight,
          Scotland has nine (with 2 January and a summer holiday at
          the start of August, and no Easter Monday), and Northern
          Ireland has ten. A cut-off that is right for a payroll in
          England can be a day out for one in Scotland — this
          calculator uses the England and Wales list, so check
          Scottish and Northern Irish runs against their own
          calendars. Second, when a pay date itself falls on a
          weekend or bank holiday, the settled practice is to pay on
          the previous working day — early, never late — and to
          tell staff the moved date well in advance. The extreme
          case is a payday fixed on the 31st: February has no 31st
          at all, and four other months end on the 30th — our guide
          to{" "}
          <Link
            href="/blog/paid-on-31st-what-happens-in-february"
            className={linkClass}
          >
            being paid on the 31st, and what February does to that
            payday
          </Link>{" "}
          works through each short month. The calculator
          moves monthly pay dates back automatically; weekly cycles
          keep their weekday, so check any weekly pay date that
          lands on a bank holiday, such as Good Friday, against your
          own policy.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          How this calculator works
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          The engine applies your rule exactly as written, run after
          run. Weekly, fortnightly and four-weekly pay dates step
          forward from the first pay date you give; monthly pay
          dates repeat on the same day of the month, moving back to
          the previous working day when that day is a weekend or an
          England &amp; Wales bank holiday. A monthly pay period is
          the calendar month the run covers; a weekly, fortnightly
          or four-weekly period is the 7, 14 or 28 days ending the
          number of days before the pay date that you set. The
          days-before cut-off counts back from the pay date in
          working days (bank holidays excluded) or calendar days,
          as you choose; the fixed-day cut-off takes that day of the
          month, moving back off weekends and bank holidays, and
          dropping to the previous month if it would land on or
          after the pay date. The BACS date is always three working
          days before the pay date. Bank holidays are the GOV.UK
          England and Wales list for 2026 to 2028, built into the
          engine — the same list the worked examples above are
          calculated from, so the examples and the calculator
          cannot drift apart.
        </p>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          What the calculator cannot know is your own organisation:
          a bureau&apos;s earlier deadline, a finance team that only
          approves on Thursdays, a factory shutdown week. Treat its
          output as the skeleton of your payroll calendar, add those
          local rules on top, and then publish the result — a
          cut-off only works if the people submitting timesheets
          know it exists. Related tools for the rest of the run:
          the{" "}
          <Link href="/payslip-calculator" className={linkClass}>
            payslip calculator
          </Link>{" "}
          for what each employee&apos;s pay will show, the{" "}
          <Link href="/employer-national-insurance-calculator" className={linkClass}>
            employer NI calculator
          </Link>{" "}
          for the employer&apos;s National Insurance on the run, and
          the{" "}
          <Link href="/ssp-calculator" className={linkClass}>
            SSP calculator
          </Link>{" "}
          for the statutory sick pay that so often arrives as a
          last-minute change before the cut-off, the{" "}
          <Link href="/overtime-calculator" className={linkClass}>
            overtime calculator
          </Link>{" "}
          for the extra hours those timesheets carry, and the{" "}
          <Link href="/holiday-pay-calculator" className={linkClass}>
            holiday pay calculator
          </Link>{" "}
          for leave that falls inside the pay period.
        </p>
      </section>

      <section className="space-y-3">
        <p className="max-w-2xl text-sm leading-relaxed text-slate-500 dark:text-slate-400">
          This calculator is a planning tool, not payroll advice.
          Cut-off dates are set by each employer&apos;s own policy
          and contracts; the dates here follow the conventions
          described above and the England &amp; Wales bank holiday
          list. Check your own calendar against your payroll
          provider&apos;s deadlines before publishing it to staff.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Payroll deadlines in the UK: the cut-off is not the HMRC deadline
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          The cut-off is your own internal deadline — HMRC does not set it. The deadlines HMRC does set sit after it, and confusing the two is how payrolls end up late even when staff submitted on time. The Full Payment Submission (FPS) must reach HMRC on or before each payday, not at the end of the month. An Employer Payment Summary (EPS), where one is needed to claim a reduction such as the Employment Allowance or statutory pay recovery, is due by the 19th of the following tax month. The PAYE and National Insurance money itself must reach HMRC by the 22nd of the following tax month if paid electronically, or by the 19th if paid by post. P60s go to employees by 31 May after the tax year ends.
        </p>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Worked example: you pay staff on the 28th of each month with a cut-off five working days earlier. The FPS is still due on or before the 28th — the cut-off does not move it — and the tax and National Insurance deducted on the 28th are paid to HMRC by the 22nd of the next month (electronic). So one pay run has three separate dates: your cut-off for inputs, payday for staff and the FPS, and the 22nd for the money to HMRC. Deadlines checked against GOV.UK payroll guidance, 11 December 2026. The <Link href="/payslip-calculator" className={linkClass}>payslip calculator</Link> shows what lands on the payslip that payday produces.
        </p>

      </section>


      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Will my overtime or expenses make this pay?
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          This is the employee side of the same date. Enter your pay
          date and your employer&apos;s cut-off rule in the calculator
          above, then put the date your overtime, extra shift, expense
          claim or change was submitted <em>and approved</em> into the
          checker under the schedule. If that date is on or before the
          cut-off, the item should be in that payday. If it is after,
          it will normally be paid in the following run as arrears —
          delayed, not lost, and taxed in the month it is paid.
        </p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Situation</th>
                <th className={thClass}>What usually happens</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <tr><td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Submitted and approved on or before the cut-off</td><td className={tdClass}>Included in that pay run and that payday.</td></tr>
              <tr><td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Submitted on time, approved after the cut-off</td><td className={tdClass}>Usually treated as late — paid in the next run. Ask which deadline your employer publishes: submission or approval.</td></tr>
              <tr><td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Submitted after the cut-off</td><td className={tdClass}>Paid in the next run as arrears, alongside that run&apos;s own pay.</td></tr>
              <tr><td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Basic salary</td><td className={tdClass}>Not governed by the cut-off — it comes from your contract and lands on the normal pay date.</td></tr>
              <tr><td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>New starter just after the cut-off</td><td className={tdClass}>Set up for the next run; first pay can be five to six weeks after starting on a monthly payroll.</td></tr>
            </tbody>
          </table>
        </div>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          If a payment is missing from your payslip, check three
          things before assuming an error: the date the item was
          approved (not just submitted), whether a bank holiday moved
          that month&apos;s cut-off earlier, and whether your employer
          pays variable items a month in arrears as policy. Then ask
          payroll or HR which run the item is scheduled for — a
          specific run and pay date is the answer you are entitled
          to, and the checker above tells you which run it should be.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Different changes can have different cut-offs
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          One published cut-off is the simple version. Many employers
          run several, because different changes need different amounts
          of checking. A workable pattern for a monthly payroll paid on
          the last working day:
        </p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Change</th>
                <th className={thClass}>Typical cut-off</th>
                <th className={thClass}>Why</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <tr><td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>New starters, leavers, salary changes</td><td className={tdClass}>Earliest — often a fixed day such as the 15th</td><td className={tdClass}>Contracts, tax codes, bank details and final-pay calculations all need verifying.</td></tr>
              <tr><td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Timesheets and overtime</td><td className={tdClass}>3–5 working days before payday</td><td className={tdClass}>Hours need manager approval, then checking against rotas and rates.</td></tr>
              <tr><td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Expenses</td><td className={tdClass}>Often the same as timesheets, sometimes earlier</td><td className={tdClass}>Receipts and policy checks take longer than the claim itself.</td></tr>
              <tr><td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Bank detail changes</td><td className={tdClass}>Before the BACS file is built</td><td className={tdClass}>After the file is submitted, the money goes to the old account.</td></tr>
            </tbody>
          </table>
        </div>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Whichever pattern you run, publish every date with a time of
          day attached. &ldquo;The 20th&rdquo; leaves an 11 p.m.
          timesheet in limbo; &ldquo;midday on the 20th&rdquo; does not.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          UK payroll compliance dates around the cut-off
        </h2>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Deadline</th>
                <th className={thClass}>When</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <tr><td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Full Payment Submission (FPS)</td><td className={tdClass}>On or before each payday</td></tr>
              <tr><td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Employer Payment Summary (EPS)</td><td className={tdClass}>By the 19th of the following tax month, where one is needed</td></tr>
              <tr><td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>PAYE and National Insurance payment</td><td className={tdClass}>By the 22nd of the following tax month electronically, 19th by post</td></tr>
              <tr><td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>P60 to employees</td><td className={tdClass}>By 31 May after the tax year ends</td></tr>
              <tr><td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>P11D benefits forms</td><td className={tdClass}>By 6 July after the tax year ends</td></tr>
            </tbody>
          </table>
        </div>
        <p className="max-w-2xl text-sm leading-relaxed text-slate-500 dark:text-slate-400">
          Sources checked 12 December 2026: GOV.UK running payroll and
          reporting to HMRC guidance; Pay.UK BACS payment timings;
          GOV.UK England and Wales bank holiday list.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          What are the payroll cut-off dates for 2026?
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          There is no single set of UK payroll cut-off dates for 2026, because
          each employer sets its own cut-off around its pay date. A monthly
          payroll paid on the last working day usually closes 3–7 working
          days earlier, and bank holidays pull that date back further: for a
          pay run paid on Thursday 31 December 2026, for example, the
          calculator above puts the cut-off on Tuesday 22 December 2026 once
          Christmas Day and Boxing Day are counted. Enter your own pay date
          and cut-off rule in the calculator above and it prints the cut-off,
          BACS submission and pay dates for your next twelve pay runs, so you
          can publish the whole calendar to staff instead of announcing each
          month as it comes.
        </p>
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          What is the 10 day rule for payroll?
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          There is no 10 day rule in UK payroll law. The phrase comes from
          other countries&apos; payroll practice and from some payroll
          providers whose own submission cut-off falls on the 10th of the
          month. In the UK the cut-off is an internal deadline each employer
          sets, normally 3–5 working days before payday, built around the
          three-working-day BACS cycle: the payment file must reach the bank
          three working days before payday, and the cut-off sits before that
          to leave checking time. If your employer or provider quotes a
          10-day deadline, it is their house rule, not a legal requirement —
          ask for it in writing with the time of day attached.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Frequently asked questions
        </h2>
        <div className="space-y-4">
          {FAQS.map((f) => (
            <div
              key={f.question}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm"
            >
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

      <RelatedCalculators href="/payroll-cut-off-date-calculator" />
      <ShareButtons />
      <ReviewCard />
      <SubscribeBox />
    </div>
  );
}
