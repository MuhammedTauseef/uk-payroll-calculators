import type { Metadata } from "next";
import { pageMetadata } from "@/utils/metadata";
import Link from "next/link";
import { SleepInShiftChecker } from "@/components/SleepInShiftChecker";
import { AppConfig } from "@/utils/AppConfig";
import SubscribeBox from "@/components/SubscribeBox";
import ReviewCard from "@/components/ReviewCard";
import ShareButtons from "@/components/ShareButtons";
import RelatedCalculators from "@/components/RelatedCalculators";

export const metadata: Metadata = pageMetadata(
  "/sleep-in-shift-minimum-wage-checker",
  "Sleep-In Shift Pay Checker: Minimum Wage UK",
  "Check a sleep-in flat rate against the minimum wage. Only time awake and working counts since Mencap — enter flat pay and waking hours to see any shortfall.",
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
    question: "How much do you get paid for a sleep-in shift?",
    answer:
      "There is no single set amount. Many care employers pay a flat rate for the night, commonly somewhere between £40 and £120 depending on the employer, the length of the shift and where you work. Some pay an hourly rate for the whole shift instead. Whatever the arrangement, the time you spend awake and working must be covered at at least the minimum wage for your age.",
  },
  {
    question: "Are sleep-ins classed as working hours?",
    answer:
      "For minimum wage purposes, only the time you are awake and working counts. The Supreme Court confirmed this in Mencap v Tomlinson-Blake: a worker who is expected to sleep, and is given somewhere to sleep, is not working for minimum wage purposes while asleep, even though they must stay on the premises. Waking work during the night does count, minute by minute.",
  },
  {
    question: "What is the law on sleep-in shifts?",
    answer:
      "The National Minimum Wage Regulations say that time spent sleeping on the premises, where sleeping is expected and facilities are provided, only counts when the worker is awake for the purpose of working. Your contract can promise more than the legal floor, and many employers do pay above it, but the floor itself is set by the waking hours.",
  },
  {
    question: "Do you get paid for a sleep-in shift if you sleep all night?",
    answer:
      "Usually yes, because most contracts pay a flat rate for being there and available, whether or not you are woken. The law does not require payment for the sleeping hours themselves, so a quiet night on a flat rate is normally well above the legal minimum. Check your contract or staff handbook for what your employer has promised.",
  },
  {
    question: "How much should you be paid for a sleep-in?",
    answer:
      "At the very least, your total pay for the shift must cover your awake working time at your minimum wage rate. At £12.21 an hour for workers aged 21 and over, two hours awake and working means at least £24.42 must be covered by the flat rate plus any waking top-up. Beyond that floor, the amount is whatever you agreed in your contract.",
  },
  {
    question: "Is it legal to pay a flat rate for a sleep-in shift?",
    answer:
      "Yes, a flat rate is legal as long as it covers the waking work at the minimum wage when the whole pay period is looked at. A £60 flat rate covers about 4 hours 55 minutes of waking work at £12.21 an hour. Regular nights with more waking time than the flat rate covers are where underpayment creeps in.",
  },
  {
    question: "What if I am awake most of the night on a sleep-in?",
    answer:
      "Then the flat rate has to stretch a long way, and it often does not reach. Six hours awake and working at £12.21 an hour is £73.26 of minimum wage. If the flat rate is £60 with no top-up, that night is £13.26 short before other pay in the pay period is counted. Keep a record of the times and raise it with your employer.",
  },
  {
    question: "Does the minimum wage for sleep-ins differ in Scotland?",
    answer:
      "The National Minimum Wage is set for the whole UK, so the legal floor is the same in Scotland, England, Wales and Northern Ireland. The difference in Scotland is funding: many publicly funded care services there pay at least the Scottish Living Wage because of how contracts are funded, which can lift sleep-in rates above the UK floor. Your contract states what you are actually owed.",
  },
  {
    question: "Can agency or bank staff claim sleep-in underpayment?",
    answer:
      "Yes. The minimum wage applies to agency and bank workers in the same way as permanent staff, and the agency that pays you is normally responsible for putting underpayment right. Keep your timesheets and any record of waking time, because agency payslips often show only a single flat figure for the night.",
  },
  {
    question: "How do I complain about sleep-in pay?",
    answer:
      "Start with your employer, in writing, with dates and waking times. If that goes nowhere, you can complain to HMRC, which enforces the minimum wage and can order back pay, and the complaint can be made without your name being passed on. ACAS can explain your options free of charge, and an employment tribunal claim for unlawful deduction from wages normally has a three-month time limit.",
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
  name: "Sleep-In Shift Minimum Wage Checker",
  url: `${AppConfig.siteUrl}/sleep-in-shift-minimum-wage-checker`,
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
          Sleep-in shift minimum wage checker
        </h1>
        <p className={bodyClass}>
          You sleep at work, you get a flat amount for the night — £40, £60,
          maybe £90 — and nobody can tell you plainly whether that is right or
          short. Here is the short answer. Since the Supreme Court ruling in{" "}
          <strong>Mencap v Tomlinson-Blake</strong>, the hours you spend
          asleep on a sleep-in do not count towards the National Minimum
          Wage. The time you are <strong>awake and working</strong> does,
          minute by minute. So the check is simple arithmetic: multiply your
          waking working time by your minimum wage rate — £12.21 an hour if
          you are 21 or over — and compare it with the flat rate plus any
          top-up you were paid. If the flat payment is smaller, the night was
          underpaid, whatever the rota called it. The checker below does that
          sum for one shift, and the{" "}
          <Link href="/minimum-wage-calculator" className={linkClass}>
            minimum wage calculator
          </Link>{" "}
          checks your pay across a whole pay period, which is how the legal
          test is actually applied.
        </p>
        <p className={bodyClass}>
          One warning before the figures. A single quiet night proves very
          little, because most flat rates comfortably cover an hour or two of
          waking work. The nights that matter are the bad ones — the resident
          who was up five times, the medication round at 3am, the fall that
          took an hour to sort out. Those are the nights to put through the
          checker, and to write down while you still remember the times.
        </p>
      </section>

      <SleepInShiftChecker />

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          The Mencap rule in plain words
        </h2>
        <p className={bodyClass}>
          For years, sleep-in pay was argued over in the courts. Care workers
          said the whole night should be paid at the minimum wage because
          they had to be there, away from home, ready to get up. Employers
          said a sleeping worker is not working. The argument ended at the
          Supreme Court in 2021 in Royal Mencap Society v Tomlinson-Blake,
          and the employers won. The court held that where a worker is
          expected to sleep and is given suitable facilities to do so, the
          sleeping time is not working time for minimum wage purposes. Only
          the time spent awake for the purpose of working counts.
        </p>
        <p className={bodyClass}>
          Three parts of that sentence carry the weight. First,{" "}
          <strong>expected to sleep</strong>: a sleep-in is a shift where
          sleep is the normal plan and waking is the exception. If your night
          is in truth a waking night — constant checks, one-to-one support,
          no real chance to sleep — then it should be paid as waking work,
          and calling it a sleep-in on the rota does not change that. Second,{" "}
          <strong>suitable facilities</strong>: a bed in a staff room or a
          flat within the building. A recliner in the lounge with the
          television on is a weaker arrangement, and it is worth asking
          whether you are truly able to sleep. Third,{" "}
          <strong>awake for the purpose of working</strong>: getting up to
          give medication, help someone to the toilet, settle a distressed
          resident, clean up, write notes or answer the door all count.
          Lying in bed awake, listening in case you are needed, is the grey
          area — the time generally starts counting when you get up and do
          something for work.
        </p>
        <p className={bodyClass}>
          People often mix this up with being on call at home. They are
          different arrangements. On call at home, you are in your own bed
          and only the time you spend dealing with a call, or travelling in,
          is usually working time. On a sleep-in you are on the
          employer&apos;s premises all night, which is why a flat payment for
          being there exists at all, even though the sleeping hours sit
          outside the minimum wage calculation. There is a third arrangement
          too, the waking night, where you stay up all shift and every hour
          is paid at at least the minimum wage. If your nights have quietly
          turned into waking nights while the pay stayed at a sleep-in flat
          rate, that gap is worth raising in writing. Hours that spill into
          the morning shift raise a separate question, and the{" "}
          <Link href="/overtime-calculator" className={linkClass}>
            overtime calculator
          </Link>{" "}
          helps price extra hours worked beyond your contracted shift.
        </p>
        <p className={bodyClass}>
          Nothing in the ruling stops an employer paying more. Plenty of care
          providers pay an hourly rate for the whole sleep-in, or a flat rate
          well above the floor, because recruiting night staff at the legal
          minimum is hard. The ruling sets the lowest lawful amount; your
          contract sets what you are actually owed. If your contract promises
          £80 a night and you were paid £60, that is a contract problem even
          if £60 clears the minimum wage for the waking time. Keep both
          tests in mind: the legal floor, and the promise on paper.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          When a flat rate stops covering the night
        </h2>
        <p className={bodyClass}>
          Every flat rate has a breaking point: the number of waking hours it
          can pay for at the minimum wage. At £12.21 an hour, £40 buys about
          3 hours 16 minutes of waking work. £60 buys about 4 hours 55
          minutes. £90 buys about 7 hours 22 minutes, and £120 buys about 9
          hours 50 minutes — nearly a whole ten-hour sleep-in. Stay awake
          and working longer than the breaking point, with no top-up, and
          the night falls below the minimum wage. The table sets the common
          flat rates against waking time so you can see where your own
          arrangement sits.
        </p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800">
                <th className={thClass}>Flat rate for the night</th>
                <th className={thClass}>Waking work it covers at £12.21</th>
                <th className={thClass}>2 hours awake (£24.42 due)</th>
                <th className={thClass}>4 hours awake (£48.84 due)</th>
                <th className={thClass}>6 hours awake (£73.26 due)</th>
                <th className={thClass}>8 hours awake (£97.68 due)</th>
              </tr>
            </thead>
            <tbody className="text-slate-700 dark:text-slate-300">
              <tr className="border-b border-slate-100 dark:border-slate-800">
                <td className={tdClass}>£40</td>
                <td className={tdClass}>About 3 hrs 16 mins</td>
                <td className={tdClass}>Covers it, £15.58 spare</td>
                <td className={tdClass}>Short by £8.84</td>
                <td className={tdClass}>Short by £33.26</td>
                <td className={tdClass}>Short by £57.68</td>
              </tr>
              <tr className="border-b border-slate-100 dark:border-slate-800">
                <td className={tdClass}>£60</td>
                <td className={tdClass}>About 4 hrs 55 mins</td>
                <td className={tdClass}>Covers it, £35.58 spare</td>
                <td className={tdClass}>Covers it, £11.16 spare</td>
                <td className={tdClass}>Short by £13.26</td>
                <td className={tdClass}>Short by £37.68</td>
              </tr>
              <tr className="border-b border-slate-100 dark:border-slate-800">
                <td className={tdClass}>£90</td>
                <td className={tdClass}>About 7 hrs 22 mins</td>
                <td className={tdClass}>Covers it, £65.58 spare</td>
                <td className={tdClass}>Covers it, £41.16 spare</td>
                <td className={tdClass}>Covers it, £16.74 spare</td>
                <td className={tdClass}>Short by £7.68</td>
              </tr>
              <tr>
                <td className={tdClass}>£120</td>
                <td className={tdClass}>About 9 hrs 50 mins</td>
                <td className={tdClass}>Covers it, £95.58 spare</td>
                <td className={tdClass}>Covers it, £71.16 spare</td>
                <td className={tdClass}>Covers it, £46.74 spare</td>
                <td className={tdClass}>Covers it, £22.32 spare</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className={bodyClass}>
          Read the table with one caution. The legal test is not applied
          night by night in isolation; it is worked out over your pay period
          — the week or month your wages cover. Pay above the minimum on
          day shifts in the same period can, in the arithmetic, cover a bad
          night. That is why a shortfall on one sleep-in is a warning light
          rather than a finished case, and why the pattern over a month
          matters more than one rough night. If bad nights are routine and
          your day rate sits at the minimum wage, there is no spare pay in
          the period to soak them up, and the shortfall is real. Converting
          a monthly wage back into an hourly figure makes that easier to
          see, and the{" "}
          <Link href="/hourly-rate-converter" className={linkClass}>
            hourly rate converter
          </Link>{" "}
          does that conversion both ways.
        </p>
        <p className={bodyClass}>
          Age matters to the figures as well. The £12.21 rate used here is
          the National Living Wage for workers aged 21 and over from April
          2025. Younger workers have lower minimum rates, and apprentices
          have their own rate in some circumstances, so a flat rate that
          falls short for a 30-year-old may clear the floor for a
          19-year-old on the same rota. Rates usually rise each April, which
          quietly moves every breaking point in the table. A flat rate that
          covered five waking hours last year may cover only four and a half
          after an April rise if the employer leaves the flat rate untouched.
          That slow squeeze is common, and it is a good reason to re-run the
          checker each spring with the new rate typed in.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Three worked examples
        </h2>
        <p className={bodyClass}>
          <strong>Example one: a normal night.</strong> Amira works a
          ten-hour sleep-in, 10pm to 8am, for a flat £60. She is up twice:
          twenty minutes for medication at midnight and an hour settling a
          resident at 4am. That is 1 hour 20 minutes awake and working. At
          £12.21 an hour, the minimum wage due for that time is £16.28. She
          was paid £60, so the night clears the floor by £43.72, an effective
          rate of £45 for each awake hour. Nothing is wrong here. The flat
          rate is doing what it is meant to do — paying her for being there,
          with the waking work well covered inside it.
        </p>
        <p className={bodyClass}>
          <strong>Example two: the night that breaks the flat rate.</strong>{" "}
          Daniel is on a £40 flat rate, the lowest of the common rates. A
          resident is unwell and he is up for 4 hours 30 minutes across the
          night between personal care, cleaning and phone calls to the
          on-call manager. His waking time at £12.21 an hour comes to £54.95.
          He was paid £40, so the night is £14.95 short, an effective rate of
          £8.89 for each awake hour. If Daniel&apos;s day shifts in the same
          pay period are also paid at £12.21, there is no surplus elsewhere
          to cover the gap, and £14.95 is owed for that night. One such night
          a week is roughly £65 a month, which is real money on a care
          wage, and it adds up across a year of rotas.
        </p>
        <p className={bodyClass}>
          <strong>Example three: a top-up that still falls short.</strong>{" "}
          Priya&apos;s employer pays £50 flat plus a waking top-up, and on a
          hard night she is awake and working for six hours and receives £20
          extra. Her total is £70. Six hours at £12.21 is £73.26, so even
          with the top-up she is £3.26 short for the night. Top-ups feel
          generous because the payslip shows extra money, but the only
          question that counts is whether flat rate plus top-up reaches the
          waking hours multiplied by the minimum wage. Priya&apos;s employer
          would need the top-up to be at least £23.26 on a six-hour night.
          The checker above takes the extra pay as a separate box for exactly
          this reason — type the top-up in and the verdict accounts for it.
        </p>
        <p className={bodyClass}>
          Notice what none of these examples claim. Amira cannot demand ten
          hours at £12.21, which would be £122.10, because the sleeping
          hours carry no legal entitlement after Mencap. The checker shows
          that whole-shift figure for comparison, clearly labelled, because
          workers ask about it — but it is a comparison, not a claim. The
          claim, where one exists, is the gap between what the waking time
          required and what the flat rate and top-up actually paid.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Scotland and England: same floor, different funding
        </h2>
        <p className={bodyClass}>
          The National Minimum Wage is reserved to Westminster and set at the
          same rates across the whole UK. A sleep-in in Glasgow and a
          sleep-in in Leeds share the same legal floor, and the Mencap rule
          applies in both. Where Scotland differs is the money behind care
          contracts. The Scottish Government funds many publicly commissioned
          care services on the basis that frontline care workers are paid at
          least the Scottish Living Wage, a rate set through the Living Wage
          movement rather than by law, and providers receiving that funding
          are expected to pass it on. In practice that can lift day rates and
          sleep-in flat rates above the UK floor for staff in funded
          services, while a privately funded home down the road may pay
          closer to the minimum.
        </p>
        <p className={bodyClass}>
          Two practical points follow. First, do not assume a Scottish
          sleep-in is automatically lawful because funding exists — the
          question is still what reached your payslip, and the checker works
          the same way. Type in the rate your contract promises if it is
          higher than £12.21, because a promise in the contract is owed even
          where the legal floor is lower. Second, tax is a separate matter
          from the wage floor: Scottish income tax bands differ from the rest
          of the UK, which changes take-home pay without changing what the
          employer must pay gross. The{" "}
          <Link href="/salary-calculator-scotland" className={linkClass}>
            salary calculator for Scotland
          </Link>{" "}
          works out take-home pay on Scottish bands, and the{" "}
          <Link href="/take-home-pay-calculator" className={linkClass}>
            take-home pay calculator
          </Link>{" "}
          covers the rest of the UK.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          What to look for on your payslip
        </h2>
        <p className={bodyClass}>
          Sleep-in pay hides on payslips. It may appear as a single line
          called &quot;sleep-in allowance&quot;, bundled into total hours, or
          folded into a salary figure with no breakdown at all. Start by
          finding the flat rate itself: how many sleep-ins were in the pay
          period, and what amount was paid for each one? Then look for a
          separate waking-hours or top-up line. If you were up for hours on
          several nights and no top-up line exists, the flat rate is carrying
          the whole night, and the table above tells you where it breaks.
          Check the hours figure too. Some payslips show sleep-in hours
          inside the total hours worked, which drags the apparent hourly
          rate down and makes the minimum wage check harder to follow.
        </p>
        <p className={bodyClass}>
          Deductions deserve a glance as well. Money taken off for
          accommodation, uniforms or training can pull pay below the minimum
          wage in some circumstances, and accommodation provided by the
          employer has its own offset rules. If a deduction line appears that
          you did not expect, ask payroll what it is for, in writing. The{" "}
          <Link href="/payslip-calculator" className={linkClass}>
            payslip calculator
          </Link>{" "}
          breaks a gross figure down into tax, National Insurance and pension
          so you can see whether the net pay matches the gross the employer
          claims to have paid. A mismatch there is a different problem from
          the sleep-in rate, but the two often surface together when a
          worker starts checking.
        </p>
        <p className={bodyClass}>
          The record you keep yourself matters more than any of this. After
          each sleep-in, note the date, the shift times, and every spell you
          were up: when it started, when it ended, and briefly what you did.
          A notes app on your phone is fine; a paper diary kept at home is
          fine too. Two minutes at the end of the shift beats trying to
          rebuild a month of nights from memory in a meeting with your
          manager. Note quiet nights as well — a record that only lists bad
          nights looks selective, while a complete record looks like what it
          is, a log. If your workplace has a night log or handover book, your
          entries there support your own notes, but keep your own copy,
          because you may not have access to the book later. Holiday pay
          should reflect your normal earnings including regular sleep-in
          payments, so the same records help if holiday pay looks light; the{" "}
          <Link href="/holiday-pay-calculator" className={linkClass}>
            holiday pay calculator
          </Link>{" "}
          and the{" "}
          <Link href="/52-week-holiday-pay-calculator" className={linkClass}>
            52-week holiday pay calculator
          </Link>{" "}
          work through the reference period used for variable pay.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          If the numbers come up short
        </h2>
        <p className={bodyClass}>
          Start with your employer, and do it in writing. A short email to
          your manager or payroll, listing the dates, the waking times and
          the shortfall for each night, gives them something concrete to
          check. Keep the tone plain: you are asking them to check the
          figures, not accusing anyone of theft. Payroll errors are common in
          care, rotas change hands, and a flat rate set years ago may simply
          never have been revisited as the minimum wage rose each April. Many
          cases end at this step with back pay and a higher flat rate or a
          proper waking top-up. Keep copies of everything you send and every
          reply you receive.
        </p>
        <p className={bodyClass}>
          If the employer will not move, you have two main routes. The first
          is HMRC, which enforces the National Minimum Wage. Anyone can
          report an employer, the complaint can be made without your name
          being given to the employer, and HMRC can investigate, order arrears
          to be paid and impose penalties. Arrears can go back several years,
          which matters where a flat rate has been too low for a long time.
          The second route is an employment tribunal claim for unlawful
          deduction from wages. Tribunal claims normally have to be started
          within three months less one day of the deduction, so do not let
          months of letters eat the deadline. ACAS runs a free helpline and
          the early conciliation process that usually comes before a tribunal
          claim, and a trade union rep or a local advice centre can help you
          weigh which route fits. Whichever route you take, your own log of
          waking time is the evidence that carries it.
        </p>
        <p className={bodyClass}>
          Two protections are worth knowing. Dismissing or punishing a worker
          for asserting a minimum wage right is unlawful, and the right
          exists whether or not it is written in your contract — a contract
          term that pays below the floor does not override the law. Also,
          being sent home early or having a sleep-in cancelled at short
          notice raises its own pay questions, covered by the{" "}
          <Link href="/sent-home-pay-checker" className={linkClass}>
            sent home from work pay checker
          </Link>
          . This page is general guidance, not legal advice. If a large sum
          is at stake or your job feels at risk, take advice from ACAS, a
          union or a solicitor before you act.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Bank and agency staff
        </h2>
        <p className={bodyClass}>
          Bank and agency workers do a large share of sleep-ins, often at
          short notice in unfamiliar homes, and the minimum wage covers them
          in exactly the same way. The difference is paperwork. Your contract
          may be with an agency while the night is worked for a care
          provider, and the payslip may show a single blended rate for the
          whole assignment. The body that pays you is normally the one
          responsible for minimum wage compliance, so queries about a short
          night go to the agency payroll first, with your timesheet and your
          own log attached. If the agency says the provider sets the rate,
          ask who is responsible for checking it against the minimum wage —
          somebody has to be.
        </p>
        <p className={bodyClass}>
          Irregular hours bring two extra checks. Holiday pay for part-year
          and irregular-hours workers is worked out from what you actually
          earned, sleep-in payments included, and term-time and seasonal
          patterns change the calculation again; the{" "}
          <Link href="/term-time-pay-calculator" className={linkClass}>
            term-time pay calculator
          </Link>{" "}
          shows how pay spread across the year is built up. And because
          agency pay periods are often weekly, one bad night is a larger
          share of the period, with less surplus from other shifts to cover
          it — which makes weekly-paid sleep-ins the easiest place for a flat
          rate to fall below the floor. Check each week while the nights are
          fresh in your mind.
        </p>
        <p className={bodyClass}>
          Rules and rates on this page were checked against GOV.UK guidance
          on the National Minimum Wage and the Supreme Court judgment in
          Royal Mencap Society v Tomlinson-Blake. Minimum wage rates usually
          change each April, so confirm the current rate for your age before
          relying on a figure. This page is general guidance, not legal
          advice.
        </p>
        <p className={bodyClass}>
          Next step: run the same check across your whole pay period, day
          shifts and sleep-ins together, with the{" "}
          <Link href="/minimum-wage-calculator" className={linkClass}>
            minimum wage calculator
          </Link>{" "}
          — that is the period the law actually tests, and it shows whether
          spare pay elsewhere covers a bad night or the shortfall stands.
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

      <RelatedCalculators href="/sleep-in-shift-minimum-wage-checker" />
      <ShareButtons />
      <ReviewCard />
      <SubscribeBox />
    </div>
  );
}
