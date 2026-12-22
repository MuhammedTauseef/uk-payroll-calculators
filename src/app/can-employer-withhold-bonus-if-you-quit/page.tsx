import type { Metadata } from "next";
import { pageMetadata } from "@/utils/metadata";
import Link from "next/link";
import { BonusQuitChecker } from "@/components/BonusQuitChecker";
import { AppConfig } from "@/utils/AppConfig";
import SubscribeBox from "@/components/SubscribeBox";
import ReviewCard from "@/components/ReviewCard";
import ShareButtons from "@/components/ShareButtons";
import RelatedCalculators from "@/components/RelatedCalculators";

export const metadata: Metadata = pageMetadata(
  "/can-employer-withhold-bonus-if-you-quit",
  "Can Employer Withhold Bonus If You Quit? 2026 Checker",
  "Quit before the bonus payout date in 2026? Check if your employer can withhold it, work out pro-rata pay and get an HR letter. Free checker, no sign-up.",
  true,
"en_US",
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
    question: "Can a company not pay bonus if you quit?",
    answer:
      "Sometimes, yes. If the written bonus plan clearly requires you to be employed on the payout date and the bonus was not yet earned, courts in states such as California and New York have allowed the company to withhold it. If you met every condition the plan set and the bonus was promised pay for your work, it is generally earned wages and quitting before the payment date does not erase it.",
  },
  {
    question: "Is it legal for a company to withhold a bonus?",
    answer:
      "It depends on the plan wording and your state. Withholding a truly discretionary bonus, or one conditioned on employment on the payout date, is usually legal. Withholding an earned, non-discretionary bonus that you qualified for under a formula can break state wage-payment law, with penalties and attorney's fees in states such as California, New York and Illinois.",
  },
  {
    question: "What happens to my bonus if I quit?",
    answer:
      "Three dates decide most cases: the end of the bonus period, the date the amount is calculated, and the payout date. Leave after the period ends but before payout and everything turns on whether the plan requires employment on the payout date, whether it promises pro-rata payment, and whether the bonus counts as earned wages in your state. The checker above runs your exact dates.",
  },
  {
    question: "Can I still get my bonus if I quit?",
    answer:
      "Often, yes — in full if you completed the period and the plan has no clear payout-date condition, or pro rata if the plan promises it or you negotiate it. The weakest position is quitting before payout under a clear must-be-employed clause with a discretionary bonus. Even then, a written ask costs nothing and employers do make goodwill payments.",
  },
  {
    question: "Do you get a prorated bonus if you resign?",
    answer:
      "Only if the plan promises pro-rata payment, or you negotiate it. There is no general federal rule paying a part-year bonus to someone who resigns. The pro-rata figure — your share of the period worked, multiplied by the full bonus — is still the fair number to ask for, and the checker works it out from your dates.",
  },
  {
    question: "Do you get bonus if you quit before payout in California?",
    answer:
      "California treats a promised bonus as wages once you meet the plan conditions (Labor Code section 200), due with final pay under sections 201 and 202. But a clear written rule requiring employment on the payment date has been enforced where the bonus was not yet earned (Neisendorf v. Levi Strauss), especially for a resignation or firing for cause. A layoff without cause can support at least a pro-rata claim.",
  },
  {
    question: "What if I was fired or laid off before the bonus payout?",
    answer:
      "Your claim is usually stronger than a resignation, because the employer chose the leaving date. California's Labor Commissioner guidance supports at least a pro-rata share where discharge without valid cause stops you completing the bonus terms, and Illinois law lists earned bonuses inside final compensation. Read any severance agreement carefully — it may ask you to waive the bonus in exchange for the severance payment.",
  },
  {
    question: "Is a sign-on bonus repayment the same as losing an annual bonus?",
    answer:
      "No. Losing an annual bonus is about money not yet paid. Sign-on repayment, or clawback, is about handing back money already in your account because you left inside a set period. The contract wording, the repayment schedule and state deduction rules decide clawback, and some states restrict it. Do not let an employer merge the two into one vague deduction.",
  },
  {
    question: "Should I quit before or after my bonus?",
    answer:
      "Do the break-even maths before you decide. Divide the bonus you would forfeit by the monthly pay rise in the new job: a $10,000 bonus against a $1,000 monthly rise takes ten months to recover, so waiting for a February payout usually wins; against a $3,000 rise it takes just over three months, so leaving and asking for sign-on cover can win. Remember the bonus is taxed, with 22% federal supplemental withholding on a separate check, so compare after-tax figures.",
  },
  {
    question: "They already told me my bonus amount — can they still withhold it if I resign?",
    answer:
      "Often, yes. An announced amount does not by itself vest a bonus where the written plan conditions payment on being employed on the payout date; New York courts have enforced that condition even after the number was communicated. The counter-argument is a formula bonus for your own completed work, which can count as earned wages. Keep every email naming the figure either way.",
  },
  {
    question: "How long does a company have to pay out a bonus, and what is the claim deadline?",
    answer:
      "Earned bonuses are wages, so state final-pay deadlines apply. To claim, California allows four years on a written contract and two on an oral promise; New York's Labor Department accepts claims up to three years back while a court action runs six years; Illinois requires a complaint within one year of the due date, and its labor department currently will not take purely disputed-bonus claims, leaving court as the route.",
  },
  {
    question: "Can an employer withhold a bonus if you quit?",
    answer:
      "Yes, if the written plan clearly conditions the bonus on being employed on the payout date and the bonus was not yet earned — California and New York courts have enforced that clause. No, if you met every condition and the bonus was promised pay for completed work: then it is generally earned wages, and quitting before the payment date does not forfeit it. The checker above runs your dates and clause type.",
  },
  {
    question: "Can an employer take back a bonus if you quit?",
    answer:
      "Taking back a bonus already paid is clawback, and it needs a written repayment agreement — most common with sign-on bonuses that require staying a set period. An annual bonus already paid for a completed period is rarely clawed back just because you later resign, unless the plan says so in writing. State rules also limit deductions from final pay, so an employer usually cannot simply deduct it without your written authorisation.",
  },
  {
    question: "Can you lose your bonus if you resign?",
    answer:
      "Yes — resigning before the payout date is the classic way bonuses are lost, where the plan requires employment on that date. You are safest resigning after the money has cleared, next safest after the bonus period ends under a plan with no payout-date condition, and weakest resigning mid-period under a discretionary plan. The January timing table on this page shows the break-even maths.",
  },
  {
    question: "Can an employer withhold your final paycheck if you quit?",
    answer:
      "No. Wages already earned — salary, hourly pay, accrued vacation where state law counts it, and an earned bonus — must be paid by your state's final-pay deadline whether you quit or were fired. An employer generally cannot hold the final paycheck hostage for returned equipment, notice not worked, or a disputed bonus; deductions need your written authorisation or a court order in most states, and late final pay carries penalties in states such as California.",
  },
  {
    question: "What happens to my bonus if I quit before it is paid?",
    answer:
      "It turns on the plan wording. A clear must-be-employed-on-payout-date clause usually means the bonus is forfeited on resignation, even after a full year worked. A plan that is silent, or that promises pro-rata payment, usually means you keep the full or pro-rata amount as earned wages. Get the plan document before you resign, and use the checker above with your period-end, last-day and payout dates.",
  },
  {
    question: "Can an employer refuse to pay a bonus after termination?",
    answer:
      "After termination your claim is usually stronger than after resignation, because the employer chose the leaving date. California guidance supports at least a pro-rata share where discharge without valid cause stops you completing the bonus terms, and Illinois counts earned bonuses in final compensation. Termination for cause under a clear plan clause is the exception employers rely on. Check any severance agreement for a bonus waiver before signing.",
  },
  {
    question: "Do employers have to pay bonuses to former employees?",
    answer:
      "If the bonus was earned under the plan's conditions before you left, yes — former-employee status does not cancel earned wages, and state final-pay deadlines apply. If the plan made employment on the payout date a condition of earning it, generally no. The distinction between an earned formula bonus and a discretionary gift is the whole case, which is why the clause checklist on this page matters.",
  },
  {
    question: "Can a company claw back a signing bonus if you quit?",
    answer:
      "Yes, if you signed a repayment agreement — signing bonuses commonly require staying 12 to 24 months, with repayment pro-rated over that period. Without a written agreement, clawback is much harder for the employer. Some states restrict how repayment can be collected, and deducting it from final pay without authorisation can break wage-payment law even where the debt itself is valid.",
  },
  {
    question: "How long do you have to stay to keep a sign-on bonus?",
    answer:
      "Whatever your agreement says — 12 months is the most common, 24 months also appears, and repayment is often pro-rated monthly so each month stayed reduces what you owe. There is no general legal default period. Read the repayment schedule before resigning: leaving one month before the cliff can cost the full amount under a cliff clause, or only a twelfth under a pro-rata one.",
  },
  {
    question: "Can an employer withhold a bonus for poor performance?",
    answer:
      "If the bonus is genuinely discretionary, or the plan ties it to performance ratings you did not meet, yes. If you hit a written formula — sales targets, billable hours, a percentage of profit — and the employer relabels it poor performance after the fact, that looks like withholding earned wages. Keep your targets, results and any written bonus calculation; they are the evidence that separates the two.",
  },
  {
    question: "Is a discretionary bonus legally enforceable?",
    answer:
      "A truly discretionary bonus — where the employer decides whether to pay anything at all, and how much — is generally not enforceable until it is paid. The label is not decisive, though: a so-called discretionary bonus paid by formula every year for your own completed work can be treated as earned wages in states such as California, New York and Illinois. Courts read the plan, the history and the communications, not just the heading.",
  },
  {
    question: "What if my bonus was earned but not yet paid when I quit?",
    answer:
      "That is the strongest position for a leaver: you completed the period and met the conditions, so the bonus is generally earned wages due by your state's final-pay deadline, and a later payout date does not erase it — unless the plan clearly made employment on the payout date itself a condition of earning it. Write to HR naming the period, the conditions met and the amount, and keep the reply.",
  },
  {
    question: "Can I sue my employer for an unpaid bonus?",
    answer:
      "Yes. Earned bonuses are wages, so you can usually claim through your state labor department — cheaper and faster — or sue in court, where states such as California, New York and Illinois allow penalties and attorney's fees on wage claims. Deadlines matter: Illinois requires a complaint within one year of the due date, New York's Labor Department takes claims up to three years back, and California allows four years on a written contract. A written demand first settles many cases.",
  },
  {
    question: "Does at-will employment affect bonus payment?",
    answer:
      "At-will status lets either side end the job, but it does not cancel wages already earned, and it does not rewrite the bonus plan. An at-will employer can still enforce a clear must-be-employed-on-payout-date clause, and an at-will employee who completed the period under a silent plan still has an earned-wages claim. Watch the trap: accepting a new job immediately, before the payout date, can forfeit a bonus that waiting a few weeks would have kept.",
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
  name: "Bonus Withheld After Quitting Checker and Pro-Rata Calculator",
  url: `${AppConfig.siteUrl}/can-employer-withhold-bonus-if-you-quit`,
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  browserRequirements: "Requires JavaScript",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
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
          Can employer withhold bonus if you quit?
        </h1>
        <p className={bodyClass}>
          Short answer: <strong>sometimes</strong>. If you quit before the
          bonus payout date and the written plan clearly says you must still
          be employed on that date, many employers can lawfully withhold it —
          courts in California and New York have enforced exactly that clause.
          But if you finished the bonus period, met the targets, and the
          bonus was promised pay for your own work, it is generally{" "}
          <strong>earned wages</strong>, and a payment date that falls after
          your last day does not wipe it out. Everything turns on three
          things: the plan wording, your dates, and your state. The checker
          below runs all three and writes the letter to HR for you. If the
          bonus does arrive, the{" "}
          <Link href="/bonus-tax-calculator" className={linkClass}>
            bonus tax calculator
          </Link>{" "}
          shows what tax does to it, and US readers can price the rest of the
          paycheck with the{" "}
          <Link href="/us/illinois-paycheck-calculator" className={linkClass}>
            Illinois paycheck calculator
          </Link>{" "}
          and its sister state pages.
        </p>
        <p className={bodyClass}>
          One warning first. Do not resign on a verbal assurance that the
          bonus will be &quot;looked after&quot;. The pattern in worker
          forums every January to March is the same: the year is worked, the
          resignation goes in, and HR then points at a clause nobody read.
          Get the plan wording before you hand in notice, not after.
        </p>
      </section>

      <BonusQuitChecker />

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Bonus not paid because I quit before payout date — the four dates
        </h2>
        <p className={bodyClass}>
          Most bonus fights come from mixing up four different dates. The{" "}
          <strong>bonus period</strong> is the stretch the bonus measures,
          often January 1 to December 31. The{" "}
          <strong>calculation date</strong> is when the company works out the
          amount, sometimes weeks later. The <strong>payout date</strong> is
          when the money lands, often February or March. And some plans add a{" "}
          <strong>clawback window</strong> after payment, where leaving means
          repaying. A plan can require employment on any of these dates, and
          each requirement bites differently. Working through December 31
          protects you only if the condition stops at the period end. If the
          plan says &quot;must be actively employed, and not serving notice,
          on the payment date&quot;, a January resignation still forfeits a
          bonus for a year you fully worked — that is the clause this page is
          about.
        </p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800">
                <th className={thClass}>Your situation</th>
                <th className={thClass}>Usual outcome</th>
                <th className={thClass}>Amount to ask for</th>
              </tr>
            </thead>
            <tbody className="text-slate-700 dark:text-slate-300">
              <tr className="border-b border-slate-100 dark:border-slate-800">
                <td className={tdClass}>
                  Still employed on the payout date
                </td>
                <td className={tdClass}>Bonus due if conditions met</td>
                <td className={tdClass}>Full bonus</td>
              </tr>
              <tr className="border-b border-slate-100 dark:border-slate-800">
                <td className={tdClass}>
                  Finished the period, plan silent on payout date
                </td>
                <td className={tdClass}>
                  Strong claim — earned wages in CA, NY, IL
                </td>
                <td className={tdClass}>Full bonus</td>
              </tr>
              <tr className="border-b border-slate-100 dark:border-slate-800">
                <td className={tdClass}>
                  Plan promises pro-rata payment on leaving
                </td>
                <td className={tdClass}>Pro-rata share due under the plan</td>
                <td className={tdClass}>Share of period worked</td>
              </tr>
              <tr className="border-b border-slate-100 dark:border-slate-800">
                <td className={tdClass}>
                  Quit before payout, clear must-be-employed clause
                </td>
                <td className={tdClass}>
                  Employer often can withhold; negotiate
                </td>
                <td className={tdClass}>Pro-rata goodwill ask</td>
              </tr>
              <tr className="border-b border-slate-100 dark:border-slate-800">
                <td className={tdClass}>
                  Fired or laid off before payout, same clause
                </td>
                <td className={tdClass}>
                  Stronger — employer chose the date
                </td>
                <td className={tdClass}>At least pro rata</td>
              </tr>
              <tr>
                <td className={tdClass}>
                  Fully discretionary bonus, no formula or promise
                </td>
                <td className={tdClass}>Usually not owed after leaving</td>
                <td className={tdClass}>Goodwill only</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className={bodyClass}>
          Notice periods interact with these dates in a way that catches
          people out. If your notice runs past the payout date but the plan
          excludes anyone &quot;serving notice&quot;, handing in notice in
          January can forfeit a February bonus even though you are still at
          your desk when it pays. Read for that phrase specifically. The{" "}
          <Link href="/notice-period-calculator" className={linkClass}>
            notice period calculator
          </Link>{" "}
          helps line up a last working day against a payout date before you
          commit, and the{" "}
          <Link href="/pilon-calculator" className={linkClass}>
            PILON calculator
          </Link>{" "}
          covers the related question of pay in lieu of notice.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Earned bonus or discretionary bonus — the clause checklist
        </h2>
        <p className={bodyClass}>
          Courts keep asking one question: was this bonus{" "}
          <strong>earned</strong> or <strong>discretionary</strong>? Earned
          looks like this: a written formula, your own targets, a percentage
          of salary or sales, an amount you could calculate yourself. Sample
          wording: &quot;10% of base salary if the team hits 100% of
          target&quot;. Discretionary looks like this: a profit pool that may
          not exist, divided by management, with wording such as &quot;sole
          discretion&quot;, &quot;no guarantee&quot;, &quot;ex gratia&quot;.
          The label alone does not decide it — a bonus called discretionary
          but promised against set goals can still be earned wages, which is
          why the paperwork matters more than the heading.
        </p>
        <p className={bodyClass}>
          Work through this checklist against your own documents. Is there a
          formula tied to your work, or only company profit? Were targets set
          in writing before the period started? Did anyone state your amount
          in writing? Does the plan say &quot;must be employed on the payment
          date&quot;, &quot;actively employed&quot;, or &quot;not serving
          notice&quot;? Does it promise pro-rata payment for leavers, retirees
          or layoffs — the good-leaver clauses? Is there a clawback if you
          leave after payment? Each yes or no moves the verdict, and the
          checker above takes the clause type as an input for exactly this
          reason. Keep the offer letter, plan, target sheet and every email
          naming a figure; a claim built on documents beats a claim built on
          memory. The same paperwork discipline applies to other leaving
          deductions, as the{" "}
          <Link href="/training-repayment-calculator" className={linkClass}>
            training repayment calculator
          </Link>{" "}
          and the{" "}
          <Link href="/salary-overpayment-repayment-calculator" className={linkClass}>
            salary overpayment repayment calculator
          </Link>{" "}
          show from the employer-clawback side.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Pro rated bonus calculator — a worked example
        </h2>
        <p className={bodyClass}>
          Pro rata means in proportion to the part of the period you worked.
          Say the bonus period is January 1 to December 31, 2025 — 365 days —
          the full bonus is $10,000, and your last day is June 30, 2025. You
          worked 181 of 365 days, which is 49.6% of the period. The pro-rata
          share is 49.6% of $10,000, which is{" "}
          <strong>$4,958.90</strong>. Leave on December 31 instead and the
          share is 100%, the full $10,000, even if payout is not until
          February 15. Some plans count whole months instead of days, which
          moves the figure slightly — six of twelve months is a clean 50%,
          or $5,000 — so check whether your plan says days, months or
          completed quarters, and use the plan&apos;s own method in your
          letter. The{" "}
          <Link href="/pro-rata-salary-calculator" className={linkClass}>
            pro rata salary calculator
          </Link>{" "}
          does the same proportion maths for salary, and the{" "}
          <Link href="/pro-rata-holiday-calculator" className={linkClass}>
            pro rata holiday calculator
          </Link>{" "}
          for leave entitlement.
        </p>
        <p className={bodyClass}>
          Whether pro rata is owed is a separate question from what it comes
          to. It is owed where the plan promises it. It is a strong ask where
          you were laid off or fired without cause mid-period. It is a
          negotiation where you resigned under a must-be-employed clause. In
          every case the calculated figure is worth more than a round-number
          plea, because it shows the employer you did the work and the maths.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          California, New York and Illinois rules
        </h2>
        <p className={bodyClass}>
          <strong>California.</strong> Wages include all amounts for labor
          performed (Labor Code section 200), and the California Supreme
          Court confirmed incentive compensation counts once the plan
          conditions are met (Schachter v. Citigroup, 2009). Earned wages are
          due immediately on discharge and on the last day or within 72 hours
          on resignation (sections 201 and 202), with waiting-time penalties
          up to 30 days&apos; wages for a willful delay (section 203). The
          other side of the coin: a clear active-employment-on-payment-date
          condition was enforced against an employee fired for cause
          (Neisendorf v. Levi Strauss, 2006), and the Labor
          Commissioner&apos;s manual says a voluntary leaver before the
          calculation date generally cannot claim where the promise was
          expressly qualified on continued employment — while a discharge
          without valid cause can support at least a pro-rata share.
        </p>
        <p className={bodyClass}>
          <strong>New York.</strong> Wages are earnings for labor or services
          rendered (Labor Law section 190(1)). In Truelove v. Northeast
          Capital &amp; Advisory (2000), a discretionary share of a profit
          pool, conditioned on continued employment, was not wages, and the
          resigned employee lost the unpaid installments. In Weiner v.
          Diebold Group (1991), incentive pay reflecting the
          employee&apos;s own contribution could be earned wages that he
          could not contract to forfeit. Unpaid earned wages carry
          liquidated damages, interest and attorney&apos;s fees under section
          198(1-a), which is why New York employers settle documented claims
          more often than vague ones.
        </p>
        <p className={bodyClass}>
          <strong>Illinois.</strong> The Wage Payment and Collection Act
          defines final compensation to include earned bonuses owed under an
          employment contract or agreement (820 ILCS 115/2), payable at
          separation if possible and no later than the next regular payday
          (115/5). The Act enforces the agreement actually made, so a
          promised formula bonus is protected and a purely discretionary one
          is not. For every other state, start from the written plan and
          check your state labor department&apos;s final-pay and wage-claim
          pages — deadlines and penalties differ, and this page does not
          invent a 50-state table it cannot verify. Readers comparing
          take-home pay across states can use the{" "}
          <Link href="/us/texas-paycheck-calculator" className={linkClass}>
            Texas paycheck calculator
          </Link>{" "}
          and{" "}
          <Link href="/us/new-jersey-paycheck-calculator" className={linkClass}>
            New Jersey paycheck calculator
          </Link>
          .
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Quit, fired or laid off — why it changes the answer
        </h2>
        <p className={bodyClass}>
          Resigning is the weakest position under a must-be-employed clause,
          because you chose the date that broke the condition. Being fired
          for cause is barely better; Neisendorf itself was a for-cause
          firing. Being laid off, made redundant or fired without cause is
          different: the employer removed your chance to satisfy the
          condition, and guidance in California supports at least pro rata in
          that situation, while many plans have explicit good-leaver terms
          for layoff, retirement, disability and death. Check whether your
          plan lists those exceptions before accepting a flat refusal — HR
          summaries often skip them.
        </p>
        <p className={bodyClass}>
          Severance paperwork is the trap in layoff cases. A severance
          agreement commonly releases wage claims in exchange for the
          severance payment, bonus included. Price the bonus into that
          decision before signing: if the pro-rata bonus is $4,958.90 and the
          severance offer is two weeks&apos; pay, the release may cost more
          than it pays. The{" "}
          <Link href="/settlement-agreement-calculator" className={linkClass}>
            settlement agreement calculator
          </Link>{" "}
          and{" "}
          <Link href="/redundancy-pay-calculator" className={linkClass}>
            redundancy pay calculator
          </Link>{" "}
          break down leaving packages from the UK side, and the same
          read-before-signing discipline applies in the US. Sign-on clawback
          is separate again: that is repaying money already received under a
          stay-for-a-period promise, governed by its own clause and schedule,
          not by the annual bonus rules on this page.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Timing playbook — resigning around bonus season
        </h2>
        <p className={bodyClass}>
          If you have not resigned yet, timing is money. First, read the plan
          for the four dates and the serving-notice phrase. Second, if the
          clause requires employment on the payout date, the safe sequence is
          payout lands, money clears, then notice goes in — forum advice
          every January says the same, because employers have rescinded
          announced bonuses after early resignations. Third, if a new
          employer wants you sooner, ask them to cover the forfeited bonus
          with a sign-on payment; bring the calculated figure, not a guess.
          Fourth, if you must leave early, negotiate pro rata in writing
          before your last day, while you still have something the employer
          wants — a clean handover. Fifth, whatever happens, keep the
          documents: plan, targets, reviews, and any email naming your
          amount. A claim sent within weeks, with figures, settles. A claim
          reconstructed from memory a year later usually does not.
        </p>
        <p className={bodyClass}>
          Rules on this page were checked against California Labor Code
          sections 200 to 203 and Labor Commissioner guidance, New York Labor
          Law sections 190 and 198 with the Truelove and Weiner decisions,
          and the Illinois Wage Payment and Collection Act, 820 ILCS 115.
          This page is general information, not legal advice. If a large sum
          is at stake, take the plan wording to an employment lawyer or your
          state labor department before deadlines pass.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Should I quit before or after my bonus? The January timing table
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Should I quit before or after my bonus is the January question, and the answer turns on dates, not loyalty. Take a bonus period ending 31 December with payout on 15 February. Resigning on 5 January with notice ending 19 January puts the full amount at risk under a must-be-employed-on-payout clause, while the same resignation is a strong claim if the plan is silent and the bonus was a formula for your own work. Resigning on 20 January so notice runs to 17 February still forfeits under a not-serving-notice clause even though you are at your desk on payout day, while an employed-on-the-date clause alone would pay you. Resigning after the money clears, then checking any clawback window, is the safest sequence of all.
        </p>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Two traps sit inside that table. In at-will employment your employer may accept two weeks' notice effective today, moving your last day before the payout date, so get the plan wording before you hand anything in. And an announced amount does not vest the bonus where the plan conditions payment on continued employment, although a formula bonus for completed work argues the other way. Plans also define good leavers — usually redundancy, retirement, ill health and death, who keep pro-rata or full payment — against bad leavers, usually resignation and dismissal for cause. Check which side of that line your exit falls on before you negotiate.
        </p>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Use words that keep options open. To HR, before resigning: when is this cycle's bonus paid, and where is the current plan document? To a new employer: my annual bonus pays on 15 February and my plan requires me to be employed that day, so I would give notice the following Monday and start 2 March — does that work? Or ask for cover directly: starting on your date means forfeiting a bonus for a year I have completed; could a sign-on payment bridge that, and I can share the plan wording. Divide any forfeited bonus by the monthly pay rise to see how many months the new job needs to repay waiting.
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

      <RelatedCalculators href="/can-employer-withhold-bonus-if-you-quit" />
      <ShareButtons />
      <ReviewCard />
      <SubscribeBox />
    </div>
  );
}
