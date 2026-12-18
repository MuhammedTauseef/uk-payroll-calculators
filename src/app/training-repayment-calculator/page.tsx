import type { Metadata } from "next";
import { pageMetadata } from "@/utils/metadata";
import Link from "next/link";
import { TrainingRepaymentCalculator } from "@/components/TrainingRepaymentCalculator";
import { AppConfig } from "@/utils/AppConfig";
import SubscribeBox from "@/components/SubscribeBox";
import ReviewCard from "@/components/ReviewCard";
import ShareButtons from "@/components/ShareButtons";
import RelatedCalculators from "@/components/RelatedCalculators";

export const metadata: Metadata = pageMetadata(
  "/training-repayment-calculator",
  "Training Repayment Calculator UK: Final Pay Check",
  "Work out pro-rata training costs you may owe when you leave, check final pay against the £12.21 minimum wage, and see when a repayment clause can be challenged.",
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
    question: "Can my employer make me repay training costs if I quit?",
    answer:
      "Yes, if you signed a clear repayment agreement before the training and the amount is a fair reflection of the employer's real loss. The usual fair shape is a sliding scale: the longer you stay after training, the less you repay. If you never signed anything, or the clause was sprung on you afterwards, the employer has a much weaker hand and generally cannot help itself to your wages.",
  },
  {
    question: "Is a training repayment clause enforceable in the UK?",
    answer:
      "Often, yes, where it protects a real business interest and the sum is not out of proportion to that interest. A clause that demands the full cost even one day before the period ends, or charges far more than the training actually cost, risks being treated as a penalty and refused by a court or tribunal. The exact words you signed matter more than what a manager says the policy is.",
  },
  {
    question: "Can my employer deduct training costs from my final pay?",
    answer:
      "Only where the deduction is allowed by law, by a relevant term of your contract, or by your agreement in writing given before the deduction. A signed training agreement with a clear deduction clause can meet that test. Without one, taking the money from final pay can be an unlawful deduction under section 13 of the Employment Rights Act 1996, even if the employer believes you owe the money as a debt.",
  },
  {
    question: "What if the deduction takes me below minimum wage?",
    answer:
      "Work out the effective hourly rate for the pay period: final pay after the deduction, divided by the hours in that period. For workers aged 21 and over the floor is £12.21 an hour from April 2025. If the deduction pulls you under the floor, challenge it in writing straight away. Some deduction types are treated differently under the minimum wage rules, so treat a below-floor result as a strong reason to get advice rather than paying quietly.",
  },
  {
    question: "Do I have to repay training costs if I was dismissed?",
    answer:
      "It depends on the trigger words in your agreement. Many clauses only bite when you resign or are dismissed for gross misconduct, and say nothing about redundancy or dismissal for other reasons. If the employer ended the job and the clause does not clearly cover that situation, argue that the repayment event never happened. Check whether notice pay, garden leave or a settlement changes the end date used in the calculation.",
  },
  {
    question: "What if I cannot afford to pay back the training costs?",
    answer:
      "Say so early, in writing, and offer a monthly amount you can actually keep to. Employers often prefer steady payments to chasing a debt through court. Ask for the pro-rata figure rather than the full cost, ask for the invoices behind the cost, and get any instalment plan confirmed in writing so no extra sum is taken from final pay without warning.",
  },
  {
    question: "Does a separate training agreement count if it is not in my contract?",
    answer:
      "A separate signed training agreement can still bind you, and it can also authorise a deduction if it says so clearly and you agreed before the deduction was made. What weakens it is timing and clarity: an agreement signed after the training, a vague promise with no figures, or a document you were never given a copy of all give you grounds to push back.",
  },
  {
    question: "Can my employer charge me for in-house training?",
    answer:
      "Only the real, provable cost, and only if your agreement covers it. External course fees and exam fees come with invoices. In-house sessions are harder: ask what the trainer, materials and room actually cost, and question any charge for your own wages during training or for ordinary induction and shadowing that every new starter receives.",
  },
  {
    question: "How long do I have to challenge a training cost deduction?",
    answer:
      "For an unlawful deduction claim in the employment tribunal, the usual limit is three months minus one day from the date of the deduction, and you normally start with ACAS early conciliation first, which can extend the clock. Time limits are strict and fact-specific, so do not sit on a payslip you believe is wrong. This page is general guidance, not legal advice.",
  },
  {
    question: "What if my employer says I owe the full amount with no sliding scale?",
    answer:
      "Ask for the clause and do the pro-rata sum yourself: cost multiplied by the months left in the period, divided by the total months. Then put the gap in writing. A demand for the full £3,000 after you have already worked most of a two-year period is exactly the kind of figure that gets negotiated down or challenged as a penalty, because the employer has already had most of the benefit of the training.",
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
  name: "Training Repayment Calculator UK",
  url: `${AppConfig.siteUrl}/training-repayment-calculator`,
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

export default function Page() {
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
          Training repayment calculator UK
        </h1>
        <p className={bodyClass}>
          You hand in your notice, and the reply comes back with a bill: repay
          the training, or we will take it from your final pay. Before you pay
          anything, four questions decide where you stand.{" "}
          <strong>How much is really owed</strong> once the time you have
          already worked is counted? <strong>Did you sign</strong> a clear
          agreement before the training that allows a deduction from wages?{" "}
          <strong>Does the deduction pull your final pay below minimum
          wage</strong> — £12.21 an hour if you are 21 or over? And if the
          employer has taken too much, <strong>how do you get it back</strong>{" "}
          through ACAS and, if needed, a tribunal? This page answers all four,
          starting with the sums. If the money has already gone from your
          wages, the{" "}
          <Link
            href="/salary-overpayment-repayment-calculator"
            className={linkClass}
          >
            salary overpayment repayment calculator
          </Link>{" "}
          covers the related problem of an employer clawing back pay it says
          was paid by mistake.
        </p>
        <p className={bodyClass}>
          The short version: a fair training clause works on a sliding scale.
          A £3,000 course with a 24-month repayment period, where you leave 9
          months after training, leaves 15 months unworked — so the pro-rata
          figure is £3,000 × 15 ÷ 24 = <strong>£1,875</strong>. An employer
          demanding the full £3,000 at that point is asking for £1,125 more
          than the time-based share, and that gap is where most disputes are
          won or settled. Put your own figures in below and the calculator
          shows the pro-rata amount, the full-cost demand beside it, what is
          left of final pay, and whether the deduction drops you under the
          minimum wage floor.
        </p>
      </section>

      <TrainingRepaymentCalculator />

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          The pro-rata sum, worked through with real figures
        </h2>
        <p className={bodyClass}>
          Pro-rata means you repay only for the part of the repayment period
          you did not work. The formula never changes:{" "}
          <strong>
            training cost × months remaining ÷ total months in the period
          </strong>
          . The months run from the date your agreement says — usually the end
          of the training or the date you qualified — to your last day of
          employment, including notice you actually work. Three examples show
          how much the method matters.
        </p>
        <p className={bodyClass}>
          <strong>Example one, a large qualification.</strong> Say an employer
          paid £17,000 for a professional course and the agreement sets a
          36-month repayment period. You qualify, work 20 months, then resign
          for a better job. Sixteen months remain, so the pro-rata figure is
          £17,000 × 16 ÷ 36 = <strong>£7,555.56</strong>. If the clause has no
          sliding scale and demands the whole £17,000, the employer is asking
          for £9,444.44 extra despite having had 20 months of work from a
          newly qualified employee. That is the sort of demand worth
          challenging in writing before a penny moves, because a court asks
          whether the sum protects a genuine interest or simply punishes you
          for leaving.
        </p>
        <p className={bodyClass}>
          <strong>Example two, a mid-sized course and a thin final payslip.</strong>{" "}
          A £3,000 course, a 24-month period, and you leave after 9 months:
          £1,875 owed on a sliding scale. Your final month pays £2,200 gross
          for 160 hours. If the employer deducts the full £1,875, you are left
          with £325 for that month — an effective rate of £2.03 an hour,
          nowhere near the £12.21 floor for a worker aged 21 or over. Even a
          debt you genuinely owe does not automatically give an employer the
          right to empty a final payslip in one go. The floor for 160 hours at
          £12.21 is £1,953.60, so a deduction of that size in that pay period
          needs explaining, and the balance is better handled as an agreed
          repayment plan.
        </p>
        <p className={bodyClass}>
          <strong>Example three, nearly at the end.</strong> A £1,200
          forklift or safety course with a 12-month period, and you leave
          after 11 months. One month remains: £1,200 × 1 ÷ 12 ={" "}
          <strong>£100</strong>. An employer who still demands £1,200 here is
          not recovering a loss in any meaningful sense. Small figures like
          this are often dropped once the pro-rata sum is put in an email,
          because chasing £100 through a dispute costs the business more in
          management time than the money is worth.
        </p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800">
                <th className={thClass}>Training cost</th>
                <th className={thClass}>Repayment period</th>
                <th className={thClass}>Months worked after training</th>
                <th className={thClass}>Pro-rata amount owed</th>
                <th className={thClass}>Full-cost demand</th>
              </tr>
            </thead>
            <tbody className="text-slate-700 dark:text-slate-300">
              <tr className="border-b border-slate-100 dark:border-slate-800">
                <td className={tdClass}>£17,000</td>
                <td className={tdClass}>36 months</td>
                <td className={tdClass}>20</td>
                <td className={tdClass}>£7,555.56</td>
                <td className={tdClass}>£17,000</td>
              </tr>
              <tr className="border-b border-slate-100 dark:border-slate-800">
                <td className={tdClass}>£3,000</td>
                <td className={tdClass}>24 months</td>
                <td className={tdClass}>9</td>
                <td className={tdClass}>£1,875</td>
                <td className={tdClass}>£3,000</td>
              </tr>
              <tr className="border-b border-slate-100 dark:border-slate-800">
                <td className={tdClass}>£2,400</td>
                <td className={tdClass}>24 months</td>
                <td className={tdClass}>12</td>
                <td className={tdClass}>£1,200</td>
                <td className={tdClass}>£2,400</td>
              </tr>
              <tr className="border-b border-slate-100 dark:border-slate-800">
                <td className={tdClass}>£1,200</td>
                <td className={tdClass}>12 months</td>
                <td className={tdClass}>11</td>
                <td className={tdClass}>£100</td>
                <td className={tdClass}>£1,200</td>
              </tr>
              <tr>
                <td className={tdClass}>£850</td>
                <td className={tdClass}>12 months</td>
                <td className={tdClass}>12</td>
                <td className={tdClass}>£0</td>
                <td className={tdClass}>£0 — period finished</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className={bodyClass}>
          Notice the pattern in the last column. A flat full-cost clause treats
          leaving after one month and leaving after eleven months as the same
          event. Employers write clauses that way because the threat keeps
          people in post, but the threat is weakest exactly where the gap in
          the table is widest. If your agreement already has a sliding scale,
          your argument is about arithmetic and cost. If it does not, your
          argument is about whether the clause should be enforced at the full
          figure at all.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          When is a training repayment clause lawful?
        </h2>
        <p className={bodyClass}>
          Start with the paper. A clause stands on firm ground when you signed
          a written agreement <strong>before</strong> the training began, the
          agreement states the cost or how it will be worked out, the
          repayment period is clear, the events that trigger repayment are
          spelled out, and — if money is to come out of wages — the document
          says the employer may deduct it. A signature on day one of a course,
          with figures you could read and query, is very different from a
          manager mentioning repayment in a corridor after you resign.
        </p>
        <p className={bodyClass}>
          The deduction question has its own rule. Under section 13 of the
          Employment Rights Act 1996, an employer must not deduct from your
          wages unless the deduction is required or allowed by law, allowed
          by a relevant term of your contract, or you agreed to it in writing
          before it was made. That is why the signed agreement matters twice:
          it creates the debt, and it can authorise taking the money from pay.
          Without that authorisation, the employer may still argue you owe a
          debt, but it generally has to ask you to pay or take the claim to
          court — it cannot simply keep your wages. A deduction taken without
          authority can be claimed back as an unlawful deduction, and the
          tribunal can order repayment of the amount taken.
        </p>
        <p className={bodyClass}>
          Next, the amount itself. Courts enforce repayment clauses that
          protect a genuine business interest — the employer paid for a skill
          and reasonably expected a period of work in return — where the sum
          is not out of all proportion to that interest. A sliding scale that
          falls month by month fits that test well. A clause that charges
          more than the training cost, adds large administration fees, runs
          for an unusually long period, or demands everything back until the
          final day of the period is exposed to the argument that it is a
          penalty: a sum designed to frighten you into staying rather than to
          cover a real loss. Penalties are not enforceable, and employers who
          know this often settle for the pro-rata figure once it is set out
          calmly.
        </p>
        <p className={bodyClass}>
          Some training sits outside this whole argument. An apprentice on a
          statutory apprenticeship cannot be charged for the apprenticeship
          training itself. Training the law requires the employer to provide
          for you to do the job safely, ordinary induction, and shadowing a
          colleague are also hard for an employer to bill back as if they were
          a portable qualification you chose. If the training gave you a
          transferable certificate and you asked for it, the employer&apos;s
          case is stronger. If it was compulsory, internal and useful only
          inside that workplace, yours is. Where the line falls depends on
          your documents, which is why this page is general guidance, not
          legal advice, and a disputed five-figure demand deserves a solicitor
          or advice agency looking at the actual agreement.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Final pay, the minimum wage floor, and what must still be paid
        </h2>
        <p className={bodyClass}>
          Final pay is usually a bundle: salary up to the last day, accrued
          but untaken holiday, and sometimes overtime or commission already
          earned. Holiday pay is wages like any other, so check the holiday
          figure before the training deduction is applied — the{" "}
          <Link href="/holiday-pay-calculator" className={linkClass}>
            holiday pay calculator
          </Link>{" "}
          helps you test whether the accrued days in the final payslip look
          right. Then look at the deduction line itself. Your payslip should
          show what was taken and why; the{" "}
          <Link href="/payslip-calculator" className={linkClass}>
            payslip calculator
          </Link>{" "}
          can help you rebuild the gross-to-net figures if the final slip is a
          tangle of part-month salary, holiday and deductions.
        </p>
        <p className={bodyClass}>
          The minimum wage check is simple arithmetic with a serious point.
          Take the pay for the period after the deduction and divide by the
          hours worked in that period. At 21 or over, the floor is £12.21 an
          hour from April 2025; younger workers and apprentices have lower
          rates, which the calculator lets you select. The{" "}
          <Link href="/minimum-wage-calculator" className={linkClass}>
            minimum wage calculator
          </Link>{" "}
          runs the same check across a normal pay period if you want to test
          earlier payslips too. Deductions that benefit the employer are the
          kind that can pull pay under the floor, and training repayment taken
          for the employer&apos;s benefit is exactly the sort of deduction to
          query when the effective rate falls below the rate for your age.
          Some deductions are treated differently under the rules — tax,
          National Insurance and court orders among them — so a below-floor
          result is a prompt to challenge and take advice, and the calculator
          above flags it in plain words rather than leaving you to spot it.
        </p>
        <p className={bodyClass}>
          Contrast that with a deduction an employer is ordered to make. An{" "}
          <Link
            href="/attachment-of-earnings-calculator"
            className={linkClass}
          >
            attachment of earnings calculator
          </Link>{" "}
          shows how court-ordered deductions protect a slice of earnings,
          because the order itself sets a protected amount. A training clause
          has no court behind it, so the protection has to come from the
          agreement&apos;s own terms, the minimum wage rules and your
          willingness to object in writing. If the final payslip leaves you
          with almost nothing, object before the money is spent by the
          business, keep the payslip, and write down the hours you worked in
          that period while you still remember them.
        </p>
        <p className={bodyClass}>
          One more trap: being sent home or having shifts cut during notice
          shrinks the final pay the deduction is taken from, which makes the
          floor problem worse. If shifts vanished after you resigned, the{" "}
          <Link href="/sent-home-pay-checker" className={linkClass}>
            sent home pay checker
          </Link>{" "}
          helps you test whether those lost hours should have been paid at
          all. And when you compare any settlement offer against simply
          leaving, run the net figure through the{" "}
          <Link href="/take-home-pay-calculator" className={linkClass}>
            take-home pay calculator
          </Link>{" "}
          so you are comparing money in the bank, not gross figures on a
          letter.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Questioning the cost of in-house training
        </h2>
        <p className={bodyClass}>
          External training leaves a paper trail: course fees, exam entry,
          books, travel. Ask for copies. If the employer paid a training
          provider £2,400 and the agreement says £2,400, the cost leg of the
          argument is settled and you negotiate on time served. If the
          agreement says &quot;training costs&quot; with no figure and the
          letter after your resignation invents £5,000, you are entitled to
          ask how that number was built.
        </p>
        <p className={bodyClass}>
          In-house training is where figures grow legs. A trainer who already
          works for the business, a meeting room the business already rents,
          and slides made years ago do not cost the same as an external
          course, whatever an internal price list claims. Reasonable questions
          include: what was paid to anyone outside the business, what
          materials were bought for you, whether your wages during training
          days have been added to the bill, and whether every new starter
          receives the same sessions as part of induction. Charging a leaver
          for their own salary while they were being trained, on top of course
          fees, is a common point of dispute, and many agreements do not
          actually say wages are included. Read the cost definition word by
          word. If the agreement lists course and exam fees only, hold the
          employer to its own list.
        </p>
        <p className={bodyClass}>
          Keep the tone factual. You are not accusing anyone of lying; you are
          asking for the breakdown any court would ask for. An employer who
          cannot produce invoices or a sensible costing has a weaker claim and
          knows it, which is often when a demand quietly shrinks to the
          provable external fees, pro-rated for the months you worked.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Notice periods, dismissal and redundancy change the answer
        </h2>
        <p className={bodyClass}>
          Your leaving date drives the months-worked figure, so get it right.
          Notice you work counts. Garden leave, where you stay employed and
          paid but do not attend, usually counts too because the employment
          has not ended. Pay in lieu of notice ends employment earlier, which
          can move you a month backwards in the calculation — check whether
          the agreement measures to the last working day or the termination
          date. The{" "}
          <Link href="/notice-period-calculator" className={linkClass}>
            notice period calculator
          </Link>{" "}
          helps pin down the dates if the contract wording is tangled.
        </p>
        <p className={bodyClass}>
          Who ended the job matters as much as when. Most clauses are aimed at
          resignation: you chose to leave early, so you repay. Redundancy is
          the employer&apos;s choice, and many agreements exclude it outright
          or never mention it — silence helps you, because the employer wrote
          the document and had the chance to cover the situation. Dismissal
          for gross misconduct is commonly included as a trigger, on the logic
          that your conduct ended the arrangement. Dismissal for capability,
          a restructure dressed up as something else, or a resignation forced
          by the employer&apos;s own breach of contract all muddy the water in
          your favour. If you resigned because pay was repeatedly late or
          conditions became impossible, say so in writing early; it supports
          both a defence to repayment and, in the right case, a constructive
          dismissal argument.
        </p>
        <p className={bodyClass}>
          Sometimes the training bill surfaces inside a settlement offer: sign
          away your claims and the employer waives the training debt, or the
          debt is set against a settlement sum. Price that trade properly
          before signing. The{" "}
          <Link
            href="/settlement-agreement-calculator"
            className={linkClass}
          >
            settlement agreement calculator
          </Link>{" "}
          helps you value what is on the table, and a settlement normally
          requires independent advice before it binds you — use that adviser
          to test the training figure as well, because a waived debt you never
          truly owed is worth nothing. A similar repayment problem arises with
          enhanced maternity pay, where some employers claw back the top-up if
          you do not return; the{" "}
          <Link
            href="/enhanced-maternity-pay-repayment-calculator"
            className={linkClass}
          >
            enhanced maternity pay repayment calculator
          </Link>{" "}
          works through that version of the same argument.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Talking to the employer: points that actually move the figure
        </h2>
        <p className={bodyClass}>
          Most training disputes end in an email exchange, not a hearing.
          Write, do not rely on a phone call, and keep the message short
          enough that a busy manager reads all of it. A structure that works:
        </p>
        <ul className="max-w-2xl list-disc space-y-2 pl-5 text-base leading-relaxed text-slate-700 dark:text-slate-300">
          <li>
            <strong>Ask for the documents.</strong> &quot;Please send the
            signed training agreement you rely on and the invoices or cost
            breakdown for the £3,000.&quot; This tests both the clause and the
            cost in one line.
          </li>
          <li>
            <strong>Show your sum.</strong> &quot;I completed training on
            [date], my last day is [date], so I worked 9 of the 24 months. On
            a pro-rata basis the figure is £1,875, not £3,000.&quot; Numbers
            invite a numbers reply.
          </li>
          <li>
            <strong>Raise the payslip problem.</strong> &quot;Deducting
            £1,875 from final pay of £2,200 for 160 hours leaves an effective
            rate of £2.03 an hour, below the £12.21 minimum wage for my age.
            Please do not deduct below that floor.&quot;
          </li>
          <li>
            <strong>Offer a route out.</strong> &quot;I can pay £150 a month
            from [date] until the agreed figure is cleared.&quot; A concrete
            offer beats a flat refusal, and employers accept instalments far
            more often than leavers expect.
          </li>
          <li>
            <strong>Set a reply date.</strong> &quot;Please confirm by
            [date] so I can plan.&quot; Silence after a clear letter helps
            you later if the dispute reaches ACAS.
          </li>
        </ul>
        <p className={bodyClass}>
          Avoid threats you will not carry out and avoid admitting a figure
          you have not checked. &quot;I accept I owe something under the
          agreement and want to agree the correct amount&quot; keeps the door
          open without signing a blank cheque. If the employer agrees a lower
          figure or an instalment plan, get it confirmed in writing, including
          that no further deduction will be taken from final pay. If a new
          employer wants you badly, it is also worth asking — politely, once —
          whether they will contribute to a buy-out; it happens more often in
          shortage trades than people admit.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          ACAS early conciliation and the tribunal route
        </h2>
        <p className={bodyClass}>
          If money has already been taken and the employer will not return it,
          the usual route is an unlawful deduction claim in the employment
          tribunal. Before that claim, you normally go through ACAS early
          conciliation: you notify ACAS, a conciliator contacts both sides,
          and many disputes settle there without a hearing because the
          employer faces the cost and distraction of defending the deduction.
          Early conciliation is free, and you do not need a solicitor to start
          it.
        </p>
        <p className={bodyClass}>
          Time is the sharp edge. The general limit for an unlawful deduction
          claim is three months minus one day from the date of the deduction,
          or from the last in a series of deductions. Starting early
          conciliation pauses and can extend that clock, but the rules are
          fiddly, so treat the three-month date as real and act well inside
          it. A breach of contract claim about the same money can also be
          brought in the tribunal, subject to a cap, or in the county court,
          where time limits are longer. The employer has the mirror-image
          option: if it believes you owe a training debt and you will not pay,
          it can sue you for it, and then the clause, the cost and the
          pro-rata argument are tested in front of a judge. Either way, the
          side with the signed agreement, the invoices and a clear calculation
          starts ahead.
        </p>
        <p className={bodyClass}>
          Gather your evidence before you need it: the contract, the training
          agreement, anything showing when training ended, the resignation
          letter, the final payslip, bank statements showing what actually
          arrived, and every email about repayment. Write a short timeline
          while dates are fresh. If the sum is large, a one-off advice session
          with an employment solicitor or a local advice agency is money well
          spent; if it is small, ACAS and a clear letter often finish the job.
          Throughout, remember the status of this page: general guidance, not
          legal advice, and your own documents decide your case.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          A final check before you pay anything
        </h2>
        <p className={bodyClass}>
          Run the five checks in order. One: is there a signed agreement from
          before the training, with a clear cost, period and trigger? Two:
          does the cost match invoices, with no wages or induction padding
          the agreement never mentioned? Three: have the months you worked,
          including notice and garden leave, been credited on a pro-rata
          basis? Four: does any deduction from final pay keep you at or above
          the minimum wage floor for the hours in that period? Five: if the
          employer will not move, are you inside the time limit to start ACAS
          early conciliation? A &quot;no&quot; at any step is a reason to
          pause payment and put your position in writing, not a reason to
          panic.
        </p>
        <p className={bodyClass}>
          Next step: if the deduction has already been taken and you want to
          test whether the final payslip itself was built correctly, rebuild
          it with the{" "}
          <Link href="/payslip-calculator" className={linkClass}>
            payslip calculator
          </Link>{" "}
          and keep the result with your agreement and invoices — that bundle
          is what ACAS, an adviser or a tribunal will ask to see first.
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

      <RelatedCalculators href="/training-repayment-calculator" />
      <ShareButtons />
      <ReviewCard />
      <SubscribeBox />
    </div>
  );
}
