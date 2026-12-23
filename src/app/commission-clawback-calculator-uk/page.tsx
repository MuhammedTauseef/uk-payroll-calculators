import type { Metadata } from "next";
import { pageMetadata } from "@/utils/metadata";
import Link from "next/link";
import { CommissionClawbackCalculator } from "@/components/CommissionClawbackCalculator";
import { AppConfig } from "@/utils/AppConfig";
import SubscribeBox from "@/components/SubscribeBox";
import ReviewCard from "@/components/ReviewCard";
import ShareButtons from "@/components/ShareButtons";
import RelatedCalculators from "@/components/RelatedCalculators";

export const metadata: Metadata = pageMetadata(
  "/commission-clawback-calculator-uk",
  "Commission Clawback Calculator UK 2026 | Below Minimum Wage?",
  "Commission clawback below minimum wage? Use this commission clawback calculator UK to check your effective hourly rate, the shortfall, and whether your employer can take commission back.",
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
    question: "Can employer take commission back UK?",
    answer:
      "Sometimes, but only within limits. In the UK an employer can usually take commission back where the contract or commission scheme clearly allows clawback, for example when a customer cancels, a sale is refunded, or commission was paid on figures that later turn out to be wrong. The deduction still has to be authorised, and it must not pull pay for the pay reference period below the National Minimum Wage. From 1 April 2026 the floor is £12.71 an hour at age 21 or over, £10.85 at 18 to 20, and £8.00 under 18 and for apprentices, according to GOV.UK and Acas rates checked on 23 December 2026. If there is no clawback clause and no written agreement, the deduction is open to challenge as an unlawful deduction from wages.",
  },
  {
    question: "Can employer take commission back after leaving?",
    answer:
      "Leaving does not create a free-standing right to claw commission back. The employer still needs a contract term or scheme rule that covers leavers, and the final pay packet still has to respect the minimum wage floor for that pay period. A common pattern is commission paid monthly on sales, then a customer cancels after the worker has left and the employer deducts the whole amount from final pay, holiday pay or a last commission run. Check three things in writing: the exact clause, whether it survives leaving, and the arithmetic for the final pay period. On 160 hours at £12.71 the floor is £2,033.60, so final pay of £2,200 leaves only £166.40 of headroom before a clawback crosses the line.",
  },
  {
    question: "Can employer take commission back if I quit?",
    answer:
      "Quitting does not by itself forfeit commission you have already earned, and it does not by itself authorise a clawback either. What matters is the scheme wording: when commission is earned, when it is paid, what events trigger clawback, and whether the clause applies after resignation. Some schemes say commission is only earned once the customer has paid and a cancellation window has closed; others pay early and claw back later. If you quit and the employer deducts commission from your last pay, ask for the clause and the calculation, run the figures through the checker above, and keep the payslip. A deduction with no clause behind it, or one that takes the period below minimum wage, is worth challenging promptly through Acas.",
  },
  {
    question: "What does commission clawback law say in the UK?",
    answer:
      "There is no single commission clawback law; three areas of law meet. First, contract law: the scheme rules decide whether clawback was agreed and on what triggers. Second, unlawful deduction law: an employer generally needs a contract term, prior written agreement, or a legal duty to deduct from wages. Third, minimum wage law: pay for each pay reference period must average at least the rate for your age, and deductions that are for the employer's own use or benefit can reduce the pay that counts. Commission clawback law in practice means all three tests have to pass. A clause can satisfy the first two and still fail the third if the period drops below £12.71 an hour for a worker aged 21 or over in 2026 to 2027.",
  },
  {
    question: "Commission clawback below minimum wage — how much can they take?",
    answer:
      "Only the headroom above the floor in that pay period, on the simple test this calculator runs. Take gross pay for the period, subtract hours multiplied by your minimum wage rate, and the answer is the most that can come off without crossing the line. Pay of £2,200 for 160 hours at £12.71 has a floor of £2,033.60 and headroom of £166.40. A £400 clawback leaves £1,800, which is £11.25 an hour and £233.60 below the floor. A £150 clawback leaves £2,050, which is £12.81 an hour and still passes. Spreading a large clawback over several periods, so each period stays above the floor, is the usual lawful shape where the clause itself is valid.",
  },
  {
    question: "How does this commission clawback calculator work?",
    answer:
      "Enter total gross pay for the pay period before clawback, the hours worked in that period, the clawback amount payroll is taking in that period, your age band, and whether your contract allows clawback. The calculator works out pay after clawback, the effective hourly rate, the minimum wage floor for your hours, and either the shortfall below the floor or the headroom above it. It also states the largest clawback that would have fitted inside the headroom. Save the result as an image or PDF and attach it to your letter to payroll. The timing of when commission was earned and first paid can matter in detailed minimum wage rules, so treat the result as a strong opening calculation, not a court judgment.",
  },
  {
    question: "Does a clawback clause in my contract override minimum wage?",
    answer:
      "No. A contract clause can authorise a deduction, but it cannot authorise pay below the National Minimum Wage for the pay reference period. Workers cannot sign away the minimum wage floor, and a clause that produces sub-minimum pay in a period does not become lawful because it was agreed in advance. The practical answer for employers is timing and spreading: recover the commission in slices that keep each period at or above the floor, or recover it as a separate debt rather than a wage deduction where that is genuinely what the contract provides. For workers, the clause is still worth reading closely, because many clauses only allow clawback for named events, within a named window, or up to a named cap.",
  },
  {
    question: "What if commission was paid in an earlier month?",
    answer:
      "Timing is the hard part of commission clawback below minimum wage cases. Minimum wage is tested pay reference period by pay reference period, and detailed rules decide when commission counts as pay and which deductions reduce counted pay. If commission was paid and counted in March, then clawed back from June pay, the June period is where the pain lands and where this checker tests it. Employers sometimes argue the clawback merely corrects March. That argument does not automatically fix a June period paid below the floor. Ask payroll which period they say the commission belongs to, get the answer in writing, and take the payslips to Acas or Citizens Advice, because this timing point is exactly where free guidance on your own facts beats a general calculator.",
  },
  {
    question: "What should I ask payroll for?",
    answer:
      "Ask for five things in writing: the exact contract or scheme clause relied on; the customer or sale that triggered clawback and the evidence it cancelled or refunded; the original commission calculation and the clawback calculation; which pay period the commission was earned, paid and clawed back in; and the hours and rate payroll used for the minimum wage check. Add your own figures from the calculator above: pay before, clawback, pay after, effective hourly rate, floor and shortfall. Employers who have made an arithmetic error usually correct it at this stage. Employers who cannot produce a clause have told you something important. Keep every payslip, scheme document, rota and email, because a tribunal claim is proved from paper.",
  },
  {
    question: "How do I challenge a commission clawback?",
    answer:
      "Start with a short written grievance or letter to payroll attaching the calculation and asking for the shortfall to be repaid in the next pay run. If that fails, Acas early conciliation is the required first step before most employment tribunal claims, and it is free. Unlawful deduction and minimum wage arrears claims have short time limits that run from the deduction, so do not wait for a slow internal process to finish before protecting your position. HMRC also enforces the minimum wage and can order arrears and penalties where pay fell below the floor. Citizens Advice and Acas both give free guidance, checked on 23 December 2026, and either can look at the clause wording with you.",
  },
  {
    question: "Can commission clawback be spread over several months?",
    answer:
      "Yes, and spreading is often what makes a clawback lawful in practice. A £400 clawback taken from one month of £2,200 pay for 160 hours breaks the £2,033.60 floor by £233.60. The same £400 spread as £100 over four similar months leaves £2,100 a month, which is £13.13 an hour and passes each period. Spreading does not cure a missing clause, and it does not cure a clawback trigger that never happened, such as a customer who did not cancel. But where the clause is valid and the trigger is real, a written repayment plan that respects the floor each period is the shape both sides should be asking for. Get the plan, the end date and the total in writing.",
  },
  {
    question: "What minimum wage rates does the calculator use?",
    answer:
      "Rates from 1 April 2026: £12.71 an hour for workers aged 21 or over, which is the National Living Wage; £10.85 for ages 18 to 20; £8.00 for under-18s above school leaving age; and £8.00 for apprentices under 19 or in the first year of their apprenticeship. GOV.UK and Acas publish these rates, checked on 23 December 2026. Announced rates from 1 April 2027 are £13.21, £11.27 and £8.31, so a clawback plan that only just passes in early 2027 can fail from April without anything else changing. Age is taken at the start of the pay reference period, and each period must pass on its own; a good month cannot average out a bad one.",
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
  name: "Commission Clawback Calculator UK — Below Minimum Wage Checker",
  url: `${AppConfig.siteUrl}/commission-clawback-calculator-uk`,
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
          Commission clawback calculator UK
        </h1>
        <p className={bodyClass}>
          Short answer with real numbers: a <strong>commission clawback below
          minimum wage</strong> happens when the amount taken back is bigger
          than your headroom above the floor. On pay of{" "}
          <strong>£2,200 for 160 hours</strong> at the April 2026 rate of{" "}
          <strong>£12.71 an hour</strong> for age 21 or over, the minimum wage
          floor is <strong>£2,033.60</strong>, so headroom is only{" "}
          <strong>£166.40</strong>. A <strong>£400 clawback</strong> leaves
          £1,800, which is <strong>£11.25 an hour</strong> and{" "}
          <strong>£233.60 below the floor</strong> for that pay period. That
          is the test this commission clawback calculator runs with your own
          figures: pay before clawback, hours, clawback amount, age band and
          whether your contract allows clawback at all. People ask this in
          plain words — can employer take commission back UK, can employer
          take commission back after leaving, can employer take commission
          back if I quit — and the honest answer is that the clause, the
          trigger and the floor all have to line up. Save the result as an
          image or PDF and you have the opening evidence for payroll. First
          check the floor itself with the{" "}
          <Link href="/minimum-wage-calculator" className={linkClass}>
            minimum wage calculator
          </Link>{" "}
          and the shape of your payslip with the{" "}
          <Link href="/payslip-calculator" className={linkClass}>
            payslip calculator
          </Link>
          .
        </p>
        <p className={bodyClass}>
          The worker problem behind this page is easy to recognise. Commission
          is paid on a sale, the money is spent like any other wages, then a
          customer cancels, a refund lands, or a manager decides the figures
          were wrong, and the whole amount comes off one pay packet. For a
          salesperson whose basic pay sits close to the minimum wage, that one
          deduction can drag a whole month under the legal floor. Guidance
          pages explain commission in general and minimum wage in general, but
          the exact question — how much can come off this period before the
          floor breaks — is arithmetic nobody lays out. Commission clawback
          law is really three tests meeting in one payslip: what the contract
          allows, whether the deduction is authorised, and whether the period
          still pays at least the minimum wage. This page does the third test
          in numbers and explains the first two in plain words, with the
          letter, Acas and tribunal steps if the answer is wrong.
        </p>
      </section>

      <CommissionClawbackCalculator />

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Commission clawback below minimum wage — a worked example
        </h2>
        <p className={bodyClass}>
          Take a salesperson aged over 21, paid monthly, who works 160 hours
          in the period and whose gross pay before clawback is £2,200. That is
          £13.75 an hour, comfortably above the £12.71 floor, which is why the
          clawback feels safe to payroll. The floor for the period is 160
          multiplied by £12.71, which is £2,033.60. Headroom above the floor
          is £2,200 minus £2,033.60, which is £166.40. A customer cancellation
          then triggers a £400 commission clawback in the same period. Pay
          after clawback is £1,800. Divided by 160 hours, the effective rate
          is £11.25 an hour. The shortfall is £2,033.60 minus £1,800, which is
          £233.60. Nothing about the basic salary changed, the hours did not
          change, and the worker did nothing new wrong in that month; the
          deduction alone broke the floor. Presenting the case as those six
          numbers — pay, hours, floor, headroom, clawback, shortfall — is what
          turns an argument about fairness into a calculation payroll has to
          answer.
        </p>
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
          How much commission clawback fits inside the floor?
        </h3>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800">
                <th className={thClass}>Clawback taken</th>
                <th className={thClass}>Pay left from £2,200</th>
                <th className={thClass}>Effective hourly rate, 160 hours</th>
                <th className={thClass}>Against £2,033.60 floor</th>
              </tr>
            </thead>
            <tbody className="text-slate-700 dark:text-slate-300">
              <tr className="border-b border-slate-100 dark:border-slate-800">
                <td className={tdClass}>£100</td><td className={tdClass}>£2,100</td>
                <td className={tdClass}>£13.13</td><td className={tdClass}>Passes by £66.40</td>
              </tr>
              <tr className="border-b border-slate-100 dark:border-slate-800">
                <td className={tdClass}>£166.40</td><td className={tdClass}>£2,033.60</td>
                <td className={tdClass}>£12.71</td><td className={tdClass}>Exactly on the floor</td>
              </tr>
              <tr className="border-b border-slate-100 dark:border-slate-800">
                <td className={tdClass}>£250</td><td className={tdClass}>£1,950</td>
                <td className={tdClass}>£12.19</td><td className={tdClass}>Short by £83.60</td>
              </tr>
              <tr>
                <td className={tdClass}>£400</td><td className={tdClass}>£1,800</td>
                <td className={tdClass}>£11.25</td><td className={tdClass}>Short by £233.60</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className={bodyClass}>
          The same table shows the fix. A £400 clawback spread at £100 a month
          over four similar months leaves £2,100 each month, which is £13.13 an
          hour and passes every period. Spreading is not a favour; where the
          clause is valid it is often the only shape that keeps each pay
          reference period lawful. Hours matter just as much as pay. The same
          £2,200 over 150 hours has a floor of £1,906.50 and headroom of
          £293.50, so a £250 clawback passes. Over 170 hours the floor is
          £2,160.70 and headroom is only £39.30, so even a £100 clawback
          fails. That is why the calculator asks for hours in the exact period
          the deduction lands in, not contracted hours, not average hours, and
          not last month&apos;s hours. If your hours vary, the{" "}
          <Link href="/hourly-rate-converter" className={linkClass}>
            hourly rate converter
          </Link>{" "}
          and{" "}
          <Link href="/pro-rata-salary-calculator" className={linkClass}>
            pro rata salary calculator
          </Link>{" "}
          help pin the period down before you challenge anything.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Can employer take commission back UK? The three tests
        </h2>
        <p className={bodyClass}>
          The first test is the contract. Commission is usually governed by a
          scheme document as well as the employment contract, and the wording
          decides when commission is earned. Some schemes earn commission on
          invoice, some on customer payment, some only after a cancellation or
          cooling-off window closes. Clawback clauses commonly cover customer
          cancellation, non-payment, refunds, returns, mis-selling findings
          and simple overpayment errors. A clause that covers cancellation
          does not automatically cover a manager changing a target, and a
          clause with a three-month window does not cover a deduction a year
          later. Read the trigger, the window and any cap before accepting
          that the money was ever repayable. The second test is authorisation:
          deductions from wages generally need a contract term, prior written
          agreement or a legal duty. A scheme you signed up to can supply that
          term; a policy invented after the sale usually cannot. The third
          test is the floor: even an authorised, in-window clawback must not
          take the pay reference period below minimum wage on the simple test
          above. All three tests have to pass, in that order.
        </p>
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
          What counts as pay, and which deductions reduce it?
        </h3>
        <p className={bodyClass}>
          Minimum wage arithmetic has traps that a headline hourly rate hides.
          Overtime premiums are stripped back to the basic rate for the test,
          holiday pay for hourly-paid workers is generally taken out with the
          holiday hours, and deductions for the employer&apos;s own use or
          benefit can reduce the pay that counts. Commission itself counts as
          pay, which is why a commission-heavy month can look generous while a
          clawback month collapses. Salary sacrifice, uniform deductions,
          training repayments and till shortages can all eat the same headroom
          in the same period, so a clawback that passes alone can fail beside
          another deduction. The calculator therefore gives the clean clawback
          test, and the honest next step where other deductions sit in the
          same period is to add them to the clawback figure and run it again.
          The{" "}
          <Link href="/take-home-pay-calculator" className={linkClass}>
            take-home pay calculator
          </Link>{" "}
          shows what the period should have paid after tax and National
          Insurance, and the{" "}
          <Link href="/bonus-tax-calculator" className={linkClass}>
            bonus tax calculator
          </Link>{" "}
          separates commission tax from the clawback question itself.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Can employer take commission back after leaving or if I quit?
        </h2>
        <p className={bodyClass}>
          Leaving sharpens every part of the problem. Final pay is often the
          smallest packet, because it may hold part-month basic pay, accrued
          holiday and one last commission run, and it is the packet employers
          reach for when a customer cancels after the worker has gone. The
          questions stay the same. Does the clause cover leavers, and does it
          cover this trigger? Was the commission earned under the scheme
          before leaving, or was it an advance against a window that had not
          closed? Does the final period still clear the floor after the
          deduction? Quitting does not forfeit earned commission by itself,
          and being dismissed does not create a clawback right by itself;
          scheme wording about good and bad leavers has to be read as written,
          and wording that punishes leaving rather than correcting a sale is
          exactly the wording to take to Acas or Citizens Advice. The related
          bonus question is covered in{" "}
          <Link href="/can-employer-withhold-bonus-if-you-quit" className={linkClass}>
            can an employer withhold a bonus if you quit
          </Link>
          , and the deduction-shape question in the{" "}
          <Link href="/attachment-of-earnings-calculator" className={linkClass}>
            attachment of earnings calculator
          </Link>
          , where protected earnings play a similar floor role.
        </p>
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
          A leaver example with final pay
        </h3>
        <p className={bodyClass}>
          Suppose final pay before clawback is £1,450 for 110 hours worked in
          the last period, age over 21. The floor is 110 multiplied by
          £12.71, which is £1,398.10. Headroom is £51.90. A £300 clawback for
          a cancelled sale leaves £1,150, which is £10.45 an hour and £248.10
          below the floor. Even a £100 clawback leaves £1,350, which is
          £12.27 an hour and still short by £48.10. Final packets have almost
          no headroom, which is why leaver clawbacks break the floor so often
          and why the arithmetic belongs in the first letter, not the third.
          If the employer says the money is owed as a debt instead, that is a
          different claim from a wage deduction and should be stated as such,
          with the clause and the sale evidence attached, rather than taken
          quietly from final pay. Do not sign a settlement or a repayment
          agreement at the exit meeting without the figures in writing and
          time to check them. Final pay usually also holds notice money, so
          check the{" "}
          <Link href="/notice-period-calculator" className={linkClass}>
            notice period calculator
          </Link>{" "}
          and, where notice is paid instead of worked, the{" "}
          <Link href="/pilon-calculator" className={linkClass}>
            PILON calculator
          </Link>{" "}
          before accepting the last packet as correct.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Commission clawback law, rates and dates
        </h2>
        <p className={bodyClass}>
          The rates in the calculator are the April 2026 rates: £12.71 an hour
          at 21 or over, £10.85 at 18 to 20, £8.00 under 18 and £8.00 for
          apprentices, published by GOV.UK and Acas and checked on 23 December
          2026. Announced April 2027 rates are £13.21, £11.27 and £8.31. That
          rise matters to clawback plans: £2,200 for 160 hours has headroom of
          £166.40 against the £12.71 floor, but against a £13.21 floor of
          £2,113.60 the headroom shrinks to £86.40, so a £100 monthly clawback
          slice that passes in March 2027 fails in April 2027. Age bands bite
          the same way. A worker who turns 21 moves from £10.85 to £12.71 from
          the first pay reference period starting after the birthday, and a
          clawback plan agreed at the lower rate can break at the higher one.
          Each pay reference period, never longer than a calendar month, must
          pass on its own. A generous commission month cannot average out a
          clawback month, which is the single most common misunderstanding in
          these disputes.
        </p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800">
                <th className={thClass}>Age band</th>
                <th className={thClass}>From 1 April 2026</th>
                <th className={thClass}>From 1 April 2027</th>
                <th className={thClass}>Floor for 160 hours, 2026 rate</th>
              </tr>
            </thead>
            <tbody className="text-slate-700 dark:text-slate-300">
              <tr className="border-b border-slate-100 dark:border-slate-800">
                <td className={tdClass}>21 or over</td><td className={tdClass}>£12.71</td>
                <td className={tdClass}>£13.21</td><td className={tdClass}>£2,033.60</td>
              </tr>
              <tr className="border-b border-slate-100 dark:border-slate-800">
                <td className={tdClass}>18 to 20</td><td className={tdClass}>£10.85</td>
                <td className={tdClass}>£11.27</td><td className={tdClass}>£1,736.00</td>
              </tr>
              <tr>
                <td className={tdClass}>Under 18 and apprentice</td><td className={tdClass}>£8.00</td>
                <td className={tdClass}>£8.31</td><td className={tdClass}>£1,280.00</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className={bodyClass}>
          Enforcement has two doors. HMRC enforces the minimum wage, can order
          arrears paid to workers and can impose penalties on employers who
          underpay. Employment tribunals hear unlawful deduction and minimum
          wage arrears claims from workers, normally after Acas early
          conciliation. Time limits are short and run from the deduction or
          the pay period, so the safe habit is to raise the written challenge
          at once and protect the claim while talks continue. Keep the
          evidence set together from day one: contract, commission scheme
          rules, the sale and cancellation records, payslips before and after,
          hours or rota records, and every email about the clawback. The
          calculator result saved as an image or PDF belongs in that set,
          because it states pay, hours, floor and shortfall in one place. Where
          payroll says the commission was simply an overpayment, the{" "}
          <Link href="/salary-overpayment-repayment-calculator" className={linkClass}>
            salary overpayment repayment calculator
          </Link>{" "}
          shows the repayment-plan shape, and where the payslip itself is
          wrong, start from the{" "}
          <Link href="/blog/payslip-wrong-name" className={linkClass}>
            payslip wrong name guide
          </Link>{" "}
          before arguing about the deduction line. The{" "}
          <Link href="/overtime-calculator" className={linkClass}>
            overtime calculator
          </Link>{" "}
          helps where overtime premiums complicate the counted pay, and the{" "}
          <Link href="/tronc-calculator-uk" className={linkClass}>
            tronc calculator
          </Link>{" "}
          covers the neighbouring problem of tips and service charge splits.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          What to do next, step by step
        </h2>
        <p className={bodyClass}>
          Step one is the calculation. Run your period through the checker,
          save the result, and write the six numbers down: pay before
          clawback, hours, floor, headroom, clawback, shortfall or remaining
          headroom. Step two is the clause. Find the exact wording in your
          contract or scheme rules, or record that you cannot find any. Step
          three is the trigger evidence: which sale, which customer, what
          cancelled, when, and how the original commission was worked out.
          Step four is a short letter to payroll asking for the clause, the
          evidence and repayment of any shortfall in the next pay run, with a
          date for reply. Step five, if the answer is no or silence, is Acas
          early conciliation and free guidance from Citizens Advice, without
          letting time limits drift. Throughout, stay factual and keep copies
          outside work systems. Most clawback disputes that reach a tribunal
          turn on documents the worker either kept or did not keep, and the
          arithmetic in this page is the document that frames all the others.
          The neighbouring arrears problem, pension money deducted but never
          paid in, is worked the same way in the{" "}
          <Link href="/pension-deducted-not-paid-calculator-uk" className={linkClass}>
            pension deducted not paid calculator
          </Link>
          .
        </p>
        <p className={bodyClass}>
          One honest limit belongs on the page. This checker runs the clean
          period test: pay in the period, minus the clawback landing in that
          period, against hours multiplied by your rate. Detailed minimum
          wage rules on when commission counts, which deductions reduce
          counted pay, accommodation offset, salary sacrifice and arrears
          timing can move a borderline case. That is why a result close to
          the floor, a clawback for commission paid many months earlier, or a
          period with several deductions stacked together should be taken to
          Acas or Citizens Advice with the payslips. A clear shortfall of the
          £233.60 kind in the worked example is still a clear shortfall, and
          no employer should need a tribunal to see it. General information
          only, not legal advice, checked against GOV.UK and Acas minimum wage
          rates on 23 December 2026.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Commission clawback calculator UK — quick answers with numbers
        </h2>
        <p className={bodyClass}>
          Commission clawback is an employer taking back commission already
          paid, usually because a customer cancelled, a sale was refunded, or
          the original figures were wrong. The minimum wage floor is hours
          multiplied by your age rate: 160 hours at £12.71 is £2,033.60, at
          £10.85 is £1,736.00, and at £8.00 is £1,280.00, using GOV.UK and
          Acas rates from 1 April 2026, checked on 23 December 2026. Headroom
          is pay before clawback minus that floor, and headroom is the largest
          clawback that fits in the period on the clean test. Three quotable
          facts frame the whole topic. First, a contract clause can authorise
          a deduction but cannot authorise pay below the floor. Second, each
          pay reference period must pass on its own, so a strong commission
          month cannot average out a clawback month. Third, spreading £400 at
          £100 a month over four £2,200 months leaves £13.13 an hour each
          month, while taking £400 at once leaves £11.25 an hour and a
          £233.60 shortfall.
        </p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800">
                <th className={thClass}>Question</th>
                <th className={thClass}>Answer on £2,200 pay, 160 hours, age 21 or over</th>
              </tr>
            </thead>
            <tbody className="text-slate-700 dark:text-slate-300">
              <tr className="border-b border-slate-100 dark:border-slate-800">
                <td className={tdClass}>Can employer take commission back UK?</td>
                <td className={tdClass}>Only with a clause or written agreement, a real trigger, and no more than £166.40 in this period without crossing the floor.</td>
              </tr>
              <tr className="border-b border-slate-100 dark:border-slate-800">
                <td className={tdClass}>What if £400 is taken at once?</td>
                <td className={tdClass}>Pay falls to £1,800, which is £11.25 an hour and £233.60 below the £2,033.60 floor.</td>
              </tr>
              <tr className="border-b border-slate-100 dark:border-slate-800">
                <td className={tdClass}>What if £400 is spread over four months?</td>
                <td className={tdClass}>Each month pays £2,100, which is £13.13 an hour and passes the floor every period.</td>
              </tr>
              <tr>
                <td className={tdClass}>Can employer take commission back after leaving?</td>
                <td className={tdClass}>Only where the clause covers leavers and this trigger, and final pay still clears the floor for its hours.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className={bodyClass}>
          Sources and date: minimum wage rates and the April 2027 rise to
          £13.21, £11.27 and £8.31 are published by GOV.UK and Acas, checked
          on 23 December 2026. Deduction authorisation and Acas early
          conciliation are the standard unlawful deduction route described by
          Acas and Citizens Advice. The worked figures on this page are
          illustrations from those rates, not a ruling on any one contract.
          Where commission was earned or paid in a different period, or
          several deductions stack in one period, take the payslips to Acas or
          Citizens Advice before agreeing a repayment plan.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Frequently asked questions
        </h2>
        {FAQS.map((f) => (
          <div key={f.question} className="space-y-1">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
              {f.question}
            </h3>
            <p className={bodyClass}>{f.answer}</p>
          </div>
        ))}
      </section>

      <RelatedCalculators href="/commission-clawback-calculator-uk" />
      <ShareButtons />
      <ReviewCard />
      <SubscribeBox />
    </div>
  );
}
