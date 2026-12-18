import type { Metadata } from "next";
import { pageMetadata } from "@/utils/metadata";
import Link from "next/link";
import SettlementAgreementCalculator from "@/components/SettlementAgreementCalculator";
import {
  calculateSettlement,
  type SettlementInput,
} from "@/lib/settlement-agreement";
import { AppConfig } from "@/utils/AppConfig";
import SubscribeBox from "@/components/SubscribeBox";
import ReviewCard from "@/components/ReviewCard";
import ShareButtons from "@/components/ShareButtons";
import RelatedCalculators from "@/components/RelatedCalculators";

export const metadata: Metadata = pageMetadata(
  "/settlement-agreement-calculator",
  "Settlement Agreement Calculator UK 2026/27 | Tax-Free £30k, PILON & Net Pay",
  "Split your settlement offer into statutory redundancy, notice pay, holiday pay and ex-gratia. See what is tax-free under the £30,000 limit, what PENP makes taxable, and your estimated net.",
);

const gbp = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
});

const bodyClass =
  "max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300";
const linkClass =
  "font-semibold text-brand-700 dark:text-brand-300 underline decoration-brand-300 underline-offset-2 hover:text-brand-800 dark:hover:text-brand-300";
const tableWrapClass =
  "overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm";
const thClass = "px-4 py-2 font-semibold text-slate-700 dark:text-slate-300";
const tdClass = "px-4 py-2";

// Worked examples — computed by the same functions the calculator
// runs, so the page can never disagree with itself.
const BASE: SettlementInput = {
  ageOnLeaving: 45,
  completeYears: 8,
  annualSalary: 41600,
  daysPerWeek: 5,
  contractualNoticeWeeks: 12,
  noticeHandling: "pilon",
  holidayDaysOwed: 6,
  isRedundancy: true,
  nation: "gb",
  mode: "itemised",
  totalOffer: 0,
  exGratia: 15000,
  arrears: 0,
  covenantPayment: 0,
  pensionContribution: 0,
  legalFeeContribution: 0,
  otherIncome: 30000,
  expectedFurtherIncome: 0,
  paymentTiming: "before-p45",
  hasStudentLoan: false,
};

const EX1 = calculateSettlement(BASE);
const EX2 = calculateSettlement({
  ...BASE,
  annualSalary: 60000,
  enteredStatutoryRedundancy: 10000,
  exGratia: 35000,
  enteredPilon: 6000,
  enteredHolidayPay: 1000,
  otherIncome: 60000,
});
const EX3 = calculateSettlement({
  ...BASE,
  completeYears: 4,
  annualSalary: 36400,
  contractualNoticeWeeks: 6,
  noticeHandling: "not-paid",
  holidayDaysOwed: 0,
  isRedundancy: false,
  mode: "lump-sum",
  totalOffer: 20000,
  otherIncome: 35000,
});
const EX4 = calculateSettlement({
  ...BASE,
  ageOnLeaving: 38,
  completeYears: 6,
  annualSalary: 36000,
  contractualNoticeWeeks: 4,
  holidayDaysOwed: 5,
  exGratia: 1000,
  otherIncome: 0,
});

const FAQS: { question: string; answer: string }[] = [
  {
    question: "Is a settlement agreement payment tax-free?",
    answer:
      "Partly, usually. The first £30,000 of qualifying termination payments — statutory redundancy and ex-gratia compensation combined — is normally free of income tax and employee National Insurance. Notice pay (PILON/PENP), holiday pay, wages, bonuses and covenant payments are taxed as earnings in full. Above £30,000, qualifying compensation is taxed at your marginal rate with no employee NI; your employer pays Class 1A NI on the excess.",
  },
  {
    question: "How much should I get in a settlement agreement?",
    answer:
      "There is no formula and no legal minimum beyond what you are already owed. Start from your statutory floor (redundancy if applicable, notice, holiday, arrears), then the ex-gratia element reflects the claims you waive, your loss, evidence and your employer's wish for certainty. Published guidance describes, for example, three to six months' salary plus notice where unfair or constructive dismissal is evidenced after two years' service — negotiating territory, not an entitlement.",
  },
  {
    question: "Do I have to accept the offer, or sign quickly?",
    answer:
      "No. A settlement agreement is voluntary, and Acas guidance says you should generally have at least 10 calendar days to consider the formal written terms and take independent advice, unless you agree otherwise. Tribunal time limits still run during negotiation, so take advice promptly rather than simply waiting.",
  },
  {
    question: "Do I need a solicitor, and who pays?",
    answer:
      "You must receive advice from a relevant independent adviser — usually a solicitor, or a certified trade union or advice centre adviser — named and insured in the agreement, or the waiver of statutory claims is not effective. Employers are not legally required to fund that advice but usually contribute a capped amount; fees paid directly to your solicitor for the settlement are not taxed in your hands.",
  },
  {
    question: "Why is part of my compensation being taxed as notice pay?",
    answer:
      "Because of the PENP rules. If you do not work your full notice and are not paid for it separately, the slice of severance equal to basic pay for the unworked notice is taxed as earnings with National Insurance, whatever the agreement calls it. Statutory redundancy pay is not subject to PENP.",
  },
  {
    question: "Why was so much tax deducted after my P45?",
    answer:
      "Payments after the P45 are taxed under an 0T code, assuming no personal allowance remains, so deduction is front-loaded. Your final liability is worked out on the whole tax year and over-deduction is reconciled through HMRC or Self Assessment. The calculator separates that cash-flow effect from final tax.",
  },
  {
    question: "Does the £30,000 exemption apply to each payment?",
    answer:
      "No. It is one combined threshold for qualifying termination payments arising from the same termination, including statutory redundancy. Splitting compensation into instalments does not create fresh exemptions.",
  },
  {
    question: "What is my statutory floor, and why does it matter?",
    answer:
      "It is what you are owed without signing: statutory redundancy where applicable, notice pay, accrued holiday and contractual arrears. Subtracting it from the offer reveals the true ex-gratia waiver price. An offer at or below the floor pays you nothing for waiving claims and should be challenged with advice.",
  },
  {
    question: "Can I negotiate the reference and restrictions, not just money?",
    answer:
      "Yes, and often you should. Agreed reference wording, announcement text, confidentiality scope, post-termination restrictions, garden leave, benefits and leaving date are all terms of the bargain. A restriction that blocks your next job can outweigh a higher payment.",
  },
  {
    question: "What is the formula for calculating a settlement agreement?",
    answer:
      "There is no fixed legal formula. In practice the offer is built as your statutory floor — redundancy if applicable, notice pay, accrued holiday and arrears — plus a negotiated ex-gratia amount for waiving claims, then split for tax: the first £30,000 of qualifying termination payments is normally tax-free, while notice pay/PENP and holiday pay are taxed as earnings.",
  },
  {
    question:
      "How much compensation is there for unfair dismissal in a settlement agreement?",
    answer:
      "It is negotiated, not fixed, but tribunal awards are the usual benchmark: a basic award calculated broadly like statutory redundancy, plus a compensatory award for financial loss capped at the lower of 52 weeks' pay or the statutory cap. A settlement may sit below or above that benchmark depending on evidence, loss, and each side's wish to avoid a tribunal — take independent advice on your own facts.",
  },
  {
    question: "How does discrimination affect a settlement agreement amount?",
    answer:
      "It can increase it materially. Unlike ordinary unfair dismissal, tribunal compensation for discrimination is uncapped and can include injury to feelings as well as financial loss, so evidenced discrimination usually carries more negotiating weight — though value depends heavily on the facts and evidence, which is why independent advice matters before you agree a figure.",
  },
  {
    question: "Is a settlement agreement better than redundancy?",
    answer:
      "They are not usually alternatives. In a genuine redundancy, a settlement should normally include at least your statutory redundancy pay, notice pay and accrued holiday, with any ex-gratia amount on top as the price of waiving claims and agreeing exit terms; an offer below that floor is not better than redundancy at all.",
  },
  {
    question: "Should I accept the first settlement offer?",
    answer:
      "Not automatically. The first offer is often an opening position, and you are not obliged to accept it; Acas guidance generally allows at least 10 calendar days to consider formal written terms and take independent advice. Counter from your statutory floor, your loss and the claims you would waive — but remember tribunal time limits keep running while you negotiate.",
  },
  {
    question: "Is a settlement agreement full and final?",
    answer:
      "For the claims it validly covers, yes: once signed after independent advice, you generally cannot bring those specified claims against your employer again. It does not automatically settle every possible claim — what is covered depends on the drafting, and matters such as enforcing the agreement itself or accrued pension rights are commonly carved out, so your adviser should check the list of claims before you sign.",
  },
  {
    question: "What does a settlement agreement calculator do?",
    answer:
      "It splits one headline offer into redundancy, notice pay/PENP, holiday pay and ex-gratia compensation, compares the offer with your statutory floor, applies the £30,000 tax-free threshold to the qualifying part, and estimates tax, National Insurance and net pay. It cannot value your legal claims — that needs independent advice on your documents.",
  },
  {
    question: "Is this calculator legal or tax advice?",
    answer:
      "No. It is an estimate from the figures you enter and the GOV.UK, HMRC and Acas rules checked on 12 December 2026. A settlement agreement only binds you after independent advice on your actual documents — take that advice before signing.",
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
  name: "Settlement Agreement Calculator UK",
  url: `${AppConfig.siteUrl}/settlement-agreement-calculator`,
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

export default function SettlementAgreementCalculatorPage() {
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
          Settlement Agreement Calculator
        </h1>
        {/* Answer-first intro. */}
        <p className={bodyClass}>
          A settlement agreement payment is rarely all tax-free and
          rarely all taxable — it is a bundle, and each part is
          taxed by what it actually is. The first £30,000 of a
          genuine termination payment (statutory redundancy plus
          ex-gratia compensation combined) is normally free of
          income tax and employee National Insurance. Notice pay,
          holiday pay, unpaid wages and bonuses are taxed as
          earnings in full, however the agreement labels them. Enter
          your salary, service and offer below to split the bundle,
          compare the offer with your statutory floor, and estimate
          what actually lands in your bank. Rules checked against
          GOV.UK and Acas on 12 December 2026. This page is general
          information, not legal or tax advice.
        </p>
        <p className={bodyClass}>
          PayrollCalc — UK Payroll Calculators — is a free library of
          UK pay, tax and pension calculators published by Muhammad
          Tauseef. A settlement offer arrives as one round number at
          exactly the moment you have least time to unpick it, so
          this calculator does the unpicking the payroll way: floor
          first, tax treatment component by component, net last.
        </p>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          By Muhammad Tauseef, CEO, PayrollCalc · Settlement and
          termination-payment rules checked 12 December 2026 against
          GOV.UK, HMRC and Acas guidance.
        </p>
      </section>

      <SettlementAgreementCalculator />

      <p className="max-w-2xl text-sm leading-relaxed text-slate-500 dark:text-slate-400">
        No email, no sign-up: this calculator runs entirely in your
        browser. Nothing you enter about an offer, a dispute or your
        pay leaves this page.
      </p>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          What a settlement agreement is — and what signing gives up
        </h2>
        <p className={bodyClass}>
          A settlement agreement (older documents may call it a
          compromise agreement; it is the same thing) is a legally
          binding contract in which you agree not to bring specified
          employment claims against your employer, usually in return
          for a payment and agreed exit terms. It matters because
          most statutory employment rights cannot simply be signed
          away: under section 203 of the Employment Rights Act 1996,
          waiving those claims is only effective through a
          settlement agreement that meets strict conditions, or
          through an Acas-conciliated COT3 agreement.
        </p>
        <p className={bodyClass}>
          Those conditions are worth knowing before you look at any
          figure. The agreement must be in writing and must relate
          to particular complaints or proceedings — a blanket promise
          never to claim anything is not enough. You must receive
          advice on its terms and effect from a relevant independent
          adviser: a qualified lawyer, a certified and authorised
          trade union official, or a certified advice centre worker,
          who is insured and named in the agreement. The adviser
          cannot be employed by or acting for your employer. Acas
          guidance adds process expectations around the negotiation
          itself: as a general rule you should be allowed at least
          10 calendar days to consider the formal written terms and
          take that advice, unless both sides agree otherwise, and
          longer where a disability means you need more time. An
          employer does not have to pay for your advice, but in
          practice most contribute a capped amount — commonly a few
          hundred pounds plus VAT — paid towards your solicitor on
          completion; legal costs your employer pays directly to
          your solicitor in connection with the settlement are not
          taxed in your hands.
        </p>
        <p className={bodyClass}>
          Two consequences follow. First, an offer is voluntary. You
          do not have to accept the first figure, or any figure;
          refusing does not by itself resign your job, though your
          employer may then pursue whatever formal process prompted
          the offer. Second, the money is only part of the bargain.
          References, announcement wording, confidentiality and
          non-disparagement clauses, post-termination restrictions,
          garden leave, pension and benefits run-off, share scheme
          treatment and the leaving date itself can each be worth
          more than a small movement in the headline sum — and
          restrictions that stop you working for competitors can
          cost far more than the payment gains. This calculator
          values the cash bundle honestly; your independent adviser
          values the rest.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          The bundle: five parts, three tax treatments
        </h2>
        <p className={bodyClass}>
          Employers often present one round number. HMRC does not
          tax round numbers; it taxes components. GOV.UK&apos;s
          termination-payments guidance separates them as follows,
          and the calculator follows the same order.
        </p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Component</th>
                <th className={thClass}>Income tax</th>
                <th className={thClass}>Employee NI</th>
                <th className={thClass}>Uses £30,000 exemption?</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Statutory redundancy pay</td>
                <td className={tdClass}>No, within combined £30,000</td>
                <td className={tdClass}>No</td>
                <td className={tdClass}>Yes</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Enhanced redundancy / ex-gratia compensation</td>
                <td className={tdClass}>No, within combined £30,000</td>
                <td className={tdClass}>No</td>
                <td className={tdClass}>Yes</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Non-cash benefits you keep</td>
                <td className={tdClass}>No, within combined £30,000</td>
                <td className={tdClass}>No</td>
                <td className={tdClass}>Yes</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>PILON / PENP (notice not worked)</td>
                <td className={tdClass}>Yes, in full</td>
                <td className={tdClass}>Yes</td>
                <td className={tdClass}>No</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Holiday pay, unpaid wages, bonus</td>
                <td className={tdClass}>Yes, in full</td>
                <td className={tdClass}>Yes</td>
                <td className={tdClass}>No</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Restrictive covenant payment</td>
                <td className={tdClass}>Yes, in full</td>
                <td className={tdClass}>Yes</td>
                <td className={tdClass}>No</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Employer pension contribution (within annual allowance)</td>
                <td className={tdClass}>No</td>
                <td className={tdClass}>No</td>
                <td className={tdClass}>No — separate</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Legal fees paid direct to your solicitor</td>
                <td className={tdClass}>No</td>
                <td className={tdClass}>No</td>
                <td className={tdClass}>No — separate</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className={bodyClass}>
          The £30,000 figure is a combined threshold for qualifying
          termination payments, not £30,000 per element and not a
          fresh allowance for each payment if money arrives in
          instalments for the same termination. Statutory redundancy
          counts towards it, so a £12,000 redundancy payment leaves
          £18,000 of exemption for ex-gratia compensation. Anything
          qualifying above £30,000 is subject to income tax at your
          marginal rate, but not to employee National Insurance;
          instead your employer pays Class 1A National Insurance on
          the excess. That employer charge is real money in the
          negotiation — on a large excess it is part of your
          employer&apos;s total cost — but it is never deducted from
          your payment, and any calculator that subtracts it from
          your net is wrong. Where your marginal rate actually sits
          is set out on the{" "}
          <Link href="/income-tax-bands" className={linkClass}>
            income tax bands
          </Link>{" "}
          page.
        </p>
        <p className={bodyClass}>
          Notice pay is where labels deceive. Since April 2018, all
          pay in lieu of notice is taxed as earnings whether or not
          your contract contains a PILON clause, through the
          post-employment notice pay (PENP) rules. If you do not
          work your full notice and are not paid for it separately,
          a slice of your severance equal to the basic pay for the
          unworked notice period is treated as PENP and taxed with
          National Insurance, even if the agreement calls the whole
          sum compensation. GOV.UK&apos;s own examples make the
          point starkly: with £10,000 statutory redundancy, a £5,000
          severance payment and four unworked weeks at £500, tax and
          NI fall on £2,000 of the severance and the remaining
          £13,000 is tax-free; if weekly pay is £1,000, PENP is
          £4,000, the entire £3,000 severance in their second
          example is taxable, and only the £10,000 redundancy
          payment escapes. PENP does not apply to statutory
          redundancy pay itself. The calculator therefore asks how
          your notice is handled and, in lump-sum mode, estimates
          the hidden PENP slice rather than assuming the whole offer
          is tax-free — the single most common reason a settlement
          lands smaller than expected. The{" "}
          <Link href="/pilon-calculator" className={linkClass}>
            PILON and PENP calculator
          </Link>{" "}
          works that slice on its own, and the{" "}
          <Link href="/notice-period-calculator" className={linkClass}>
            notice period calculator
          </Link>{" "}
          checks which notice period applies in the first place.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Your statutory floor: the amount that is not a favour
        </h2>
        <p className={bodyClass}>
          Before judging whether an offer is generous, establish
          what you are already owed without signing anything. That
          floor has up to four parts.
        </p>
        <p className={bodyClass}>
          <strong>Statutory redundancy pay</strong> requires at
          least two years&apos; continuous service and a genuine
          redundancy. It is built year by year, counting back from
          the leaving date: half a week&apos;s pay for each full
          year you were under 22, one week&apos;s pay for each year
          aged 22 to 40, and one and a half weeks&apos; pay for each
          year aged 41 or over, counting at most 20 years. A
          week&apos;s pay is capped — £751 in England, Scotland and
          Wales for redundancies on or after 6 April 2026 (£783 in
          Northern Ireland) — so the largest possible statutory
          payment in Great Britain is 30 weeks × £751 = £22,530. The
          age bands apply to your age during each year of service,
          not your age today applied to every year; a 45-year-old
          with eight years&apos; service does not get eight years at
          the 41-plus rate. Contractual or enhanced redundancy
          schemes may pay more, and your contract or handbook
          decides that, not this calculator. For the redundancy
          figure on its own, use the{" "}
          <Link href="/redundancy-pay-calculator" className={linkClass}>
            redundancy pay calculator
          </Link>
          .
        </p>
        <p className={bodyClass}>
          <strong>Notice pay</strong> is the longer of your
          contractual notice and the statutory minimum (one week per
          year of service, minimum one week, maximum twelve). It is
          not capped at £751 a week — that cap belongs to redundancy
          and certain tribunal awards, not to notice. Whether you
          work it, sit on garden leave, or are paid in lieu, it is
          earnings for tax and National Insurance.
        </p>
        <p className={bodyClass}>
          <strong>Accrued holiday pay</strong> for leave earned but
          not taken by the leaving date is likewise earnings. On a
          five-day week the daily rate is commonly annual salary
          divided by 260; the calculator uses your working pattern.
          The{" "}
          <Link href="/holiday-pay-calculator" className={linkClass}>
            holiday pay calculator
          </Link>{" "}
          and{" "}
          <Link href="/annual-leave-calculator" className={linkClass}>
            annual leave calculator
          </Link>{" "}
          cover the accrual side if your leave year is complicated.
        </p>
        <p className={bodyClass}>
          <strong>Arrears</strong> — unpaid wages, contractual bonus
          or commission already earned — are earnings too.
          Discretionary bonus is a negotiation point rather than a
          floor item, and share schemes follow their own rules; the{" "}
          <Link href="/bonus-tax-calculator" className={linkClass}>
            bonus tax calculator
          </Link>{" "}
          shows what a bonus slice keeps after tax.
        </p>
        <p className={bodyClass}>
          Add those together and you have the floor. An offer at or
          below the floor is asking you to waive claims for money
          you were owed anyway, and the calculator flags it in those
          terms. The amount above the floor — the ex-gratia element
          — is the true price of the waiver, and it is the part
          negotiation moves. Expressing both the offer and the
          ex-gratia element in months of salary, as the calculator
          does, keeps the conversation honest: &ldquo;six
          months&apos; salary&rdquo; that includes three months of
          notice and holiday you were owed is a three-month
          ex-gratia payment wearing a larger costume.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          How much should a settlement be? Ranges, not formulas
        </h2>
        <p className={bodyClass}>
          There is no statutory formula for the ex-gratia element,
          and any tool that prints one precise &ldquo;fair&rdquo;
          figure without seeing your contract, evidence and claims
          is inventing certainty. What exists is a structure. The
          starting point is what a tribunal could award: for
          ordinary unfair dismissal, a basic award calculated like
          statutory redundancy plus a compensatory award for
          financial loss, subject to statutory caps and qualifying
          rules; for discrimination and whistleblowing, compensation
          is uncapped and can include injury to feelings; for
          wrongful dismissal, notice pay. Employers then pay
          something for certainty — avoiding management time, legal
          cost, publicity and the risk of losing — and discount for
          your litigation risk, delay and stress. Length of service,
          age and how hard a comparable job will be to find, salary
          level, whether you have already left or found new work
          (both weaken the loss argument), grievances or tribunal
          claims already raised, evidence quality, and whether
          disciplinary or performance processes are running all move
          the figure, in directions that will be obvious once
          listed.
        </p>
        <p className={bodyClass}>
          Published solicitor guidance illustrates the spread rather
          than fixing it: one long-standing firm describes three to
          six months&apos; salary plus notice as reasonable where an
          employee with over two years&apos; service has evidence of
          unfair or constructive dismissal, with more where
          discrimination or whistleblowing is evidenced, and only
          the statutory minimum where a redundancy is genuine and
          fairly handled. Treat such ranges as negotiating territory
          described by interested parties, not entitlements.
          Employment law is also changing: reforms under the
          Employment Rights Act 2025 are expected to alter
          unfair-dismissal qualifying periods and caps from 2027, so
          a calculator must date its rules — this page applies the
          law and rates in force on 12 December 2026 and flags
          future change rather than pricing it in. Your independent
          adviser&apos;s job is to place your facts in that
          structure; the calculator&apos;s job is to make sure the
          tax, floor and net arithmetic underneath the negotiation
          is right.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Worked examples with the arithmetic shown
        </h2>
        <p className={bodyClass}>
          <strong>Example 1 — redundancy with notice paid in lieu.</strong>{" "}
          Age 45, eight complete years, salary £41,600 (£800 a
          week), contractual notice 12 weeks paid in lieu, six
          holiday days owed on a five-day week, ex-gratia offer
          £15,000, other taxable income this tax year £30,000.
          Statutory redundancy: the last eight years span ages 37 to
          44 — four years at 41-plus give 4 × 1.5 = 6 weeks, four
          years at 22–40 give 4 weeks, total 10 weeks; weekly pay
          capped at £751, so 10 × £751 ={" "}
          {gbp.format(EX1.statutoryRedundancy)}. Notice pay: 12 ×
          £800 = {gbp.format(EX1.noticePay)}. Holiday: £41,600 ÷ 260
          = £160 a day × 6 = {gbp.format(EX1.holidayPay)}. Qualifying
          termination payment: {gbp.format(EX1.statutoryRedundancy)}{" "}
          + £15,000 = {gbp.format(EX1.qualifyingTerminationPayment)},
          entirely within £30,000, so no tax or employee NI on it.
          Earnings elements: {gbp.format(EX1.noticePay)} +{" "}
          {gbp.format(EX1.holidayPay)} ={" "}
          {gbp.format(EX1.earningsElements)}. Incremental income
          tax: tax on £30,000 + {gbp.format(EX1.earningsElements)} =
          £40,560 is (£40,560 − £12,570) × 20% = £5,598; tax on
          £30,000 alone is £3,486; difference{" "}
          {gbp.format(EX1.incomeTax)}. Estimated employee NI on the
          earnings elements at 8%: {gbp.format(EX1.employeeNi)}.
          Gross package {gbp.format(EX1.cashGross)}; estimated net{" "}
          {gbp.format(EX1.cashGross)} − {gbp.format(EX1.incomeTax)}{" "}
          − {gbp.format(EX1.employeeNi)} = {gbp.format(EX1.netCash)}.
          Note the floor inside that package:{" "}
          {gbp.format(EX1.statutoryRedundancy)} +{" "}
          {gbp.format(EX1.noticePay)} + {gbp.format(EX1.holidayPay)}{" "}
          = {gbp.format(EX1.statutoryFloor)} was owed anyway; the
          waiver price is the £15,000.
        </p>
        <p className={bodyClass}>
          <strong>Example 2 — above the £30,000 line.</strong>{" "}
          Statutory redundancy £10,000, ex-gratia £35,000, PILON
          £6,000, holiday pay £1,000, other income this year
          £60,000. Qualifying termination payment{" "}
          {gbp.format(EX2.qualifyingTerminationPayment)}; first
          £30,000 tax-free, excess {gbp.format(EX2.excessOverExemption)}{" "}
          taxable for income tax with no employee NI, and your
          employer pays Class 1A at 15% ×{" "}
          {gbp.format(EX2.excessOverExemption)} ={" "}
          {gbp.format(EX2.employerClass1A)} on top — their cost, not
          your deduction. Taxable income for the year: £60,000 +{" "}
          {gbp.format(EX2.earningsElements)} earnings +{" "}
          {gbp.format(EX2.excessOverExemption)} excess = £82,000. Tax
          on £82,000 at 2026/27 England, Wales and Northern Ireland
          rates: £37,700 × 20% + £31,730 × 40% = £7,540 + £12,692 =
          £20,232. Tax on £60,000 alone: £7,540 + £9,730 × 40% =
          £11,432. Incremental tax {gbp.format(EX2.incomeTax)}.
          Employee NI on the {gbp.format(EX2.earningsElements)}{" "}
          earnings elements, already above the £50,270 upper
          earnings limit, at 2% = {gbp.format(EX2.employeeNi)}.
          Gross {gbp.format(EX2.cashGross)}; estimated net{" "}
          {gbp.format(EX2.cashGross)} − {gbp.format(EX2.incomeTax)}{" "}
          − {gbp.format(EX2.employeeNi)} = {gbp.format(EX2.netCash)}.
          The lesson is marginal rates: at this income level each
          extra £1,000 of ex-gratia above £30,000 keeps £600, while
          each extra £1,000 inside the exemption keeps £1,000 —
          which is why structure and timing are negotiated, not just
          size.
        </p>
        <p className={bodyClass}>
          <strong>Example 3 — the hidden PENP slice.</strong> A
          single £20,000 &ldquo;compensation&rdquo; payment, no
          separate notice pay, six weeks&apos; notice unworked at
          £700 a week basic pay, no redundancy payment, other income
          £35,000. PENP is 6 × £700 = {gbp.format(EX3.penp)}, taxed
          as earnings: income tax at 20% = {gbp.format(EX3.incomeTax)},
          employee NI at 8% = {gbp.format(EX3.employeeNi)}. The
          remaining {gbp.format(EX3.taxFreeAmount)} is within the
          £30,000 exemption. Estimated net: £20,000 −{" "}
          {gbp.format(EX3.incomeTax)} − {gbp.format(EX3.employeeNi)}{" "}
          = {gbp.format(EX3.netCash)}. A calculator that called the
          whole £20,000 tax-free would overstate your bank balance
          by {gbp.format(EX3.incomeTax + EX3.employeeNi)}.
        </p>
        <p className={bodyClass}>
          <strong>Example 4 — offer versus floor.</strong> Salary
          £36,000 ({gbp.format(EX4.weeklyPay)} a week), age 38, six
          years&apos; service, four weeks&apos; contractual notice,
          five holiday days owed, redundancy. Statutory redundancy:
          6 years × 1 week × {gbp.format(EX4.weeklyPay)} ={" "}
          {gbp.format(EX4.statutoryRedundancy)} (under the £751 cap).
          Notice: the contract says four weeks, but the statutory
          minimum after six years is six weeks, and the longer
          applies — 6 × {gbp.format(EX4.weeklyPay)} ={" "}
          {gbp.format(EX4.noticePay)}. Holiday: £36,000 ÷ 260 × 5 ={" "}
          {gbp.format(EX4.holidayPay)}. Floor: about £9,000. An offer
          of £10,000 for everything therefore contains an ex-gratia
          element of only about £1,000 — roughly a third of a
          month&apos;s salary — however it is presented. Tax-free
          portion if itemised as above:{" "}
          {gbp.format(EX4.statutoryRedundancy)} + £1,000 ={" "}
          {gbp.format(EX4.taxFreeAmount)}; earnings of{" "}
          {gbp.format(EX4.earningsElements)} taxed through payroll.
          Whether £1,000 is a fair waiver price depends on the
          claims and process, but now the negotiation is about the
          right number — and the statutory-notice point alone moved
          the floor by two weeks&apos; pay.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Payment mechanics: P45, the 0T code and timing
        </h2>
        <p className={bodyClass}>
          How you are paid changes when tax is taken, even when it
          does not change how much tax is finally due. Taxable
          elements go through payroll under PAYE, normally in your
          final payslip. If the termination payment arrives after
          your P45 has been issued, GOV.UK explains that your
          employer must use an 0T tax code, deducting tax as if your
          personal allowance were already used up. The deduction can
          therefore look brutal — 20%, 40% or 45% from the first
          pound — while your final liability for the year, once all
          income is counted, is lower. The difference is reconciled
          through HMRC, a later tax code, or Self Assessment (where
          a termination payment is entered as additional
          information), but reconciliation takes time and the
          cash-flow gap is real if the money was earmarked for a
          mortgage payment. The calculator&apos;s 0T view estimates
          that over-deduction separately from final tax, because
          conflating the two leads people to reject offers for a tax
          bill they will not ultimately owe — or to accept without
          budgeting for the wait. If your code itself looks wrong,
          the{" "}
          <Link href="/hmrc-tax-code-checker" className={linkClass}>
            HMRC tax code checker
          </Link>{" "}
          explains what each code means.
        </p>
        <p className={bodyClass}>
          Timing across tax years is the other lever. A payment made
          in a tax year when your other income is low may be taxed
          at 20% where the same payment stacked on a full
          year&apos;s salary is taxed at 40%, and the
          personal-allowance taper above £100,000 can make the
          effective rate on a slice higher still — the{" "}
          <Link
            href="/adjusted-net-income-calculator"
            className={linkClass}
          >
            adjusted net income calculator
          </Link>{" "}
          shows where that taper bites, and the{" "}
          <Link href="/take-home-pay-calculator" className={linkClass}>
            take-home pay calculator
          </Link>{" "}
          puts any new salary next to the settlement. Leaving date,
          payment date and instalment structure are therefore
          legitimate negotiation topics, with two cautions: the
          £30,000 exemption aggregates across the termination
          however payments are split, and artificial arrangements to
          manufacture tax advantages need advice. Pension
          contributions from the package, where the agreement allows
          them and annual allowance permits, are another structuring
          route your adviser may raise; they are not taxed as
          earnings, but they lock money away, which may or may not
          suit you. Where part of a package goes into a pension
          close to retirement, the{" "}
          <Link href="/annuity-rate-table" className={linkClass}>
            current annuity rates
          </Link>{" "}
          show the guaranteed income that pot could buy.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Negotiating with the numbers in front of you
        </h2>
        <p className={bodyClass}>
          Community discussions among employees who have been through
          this return to the same themes: shock at a short deadline,
          uncertainty whether the first offer is final, confusion
          about what is tax-free, and relief or regret about the
          reference wording afterwards. The calculator is designed
          for that moment. First, separate the floor from the waiver
          price, so you negotiate the ex-gratia element rather than
          re-arguing money already owed. Second, compare like with
          like in net terms: an extra month of ex-gratia inside the
          £30,000 exemption is worth a full month; an extra month
          dressed as notice pay is worth a month minus tax and NI —
          the results table prices both at your income position.
          Third, price the non-cash terms — an agreed reference
          attached to the agreement, a neutral announcement,
          narrowed restrictions, benefits run-off, an increased
          legal-fee contribution if the draft is complex. Fourth,
          use the time Acas guidance allows: 10 calendar days to
          consider formal terms is a general rule, not a favour, and
          pressure to sign faster is itself information your adviser
          will want. Finally, remember what refusal means: the
          agreement is voluntary, tribunal time limits keep running
          while you negotiate, and early conciliation through Acas
          is a separate route that can produce a binding COT3
          without the independent-advice condition. None of that is
          a recommendation to refuse or accept; it is the checklist
          that stops a deadline making the decision for you.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Full and final — and the first offer
        </h2>
        <p className={bodyClass}>
          &ldquo;Full and final settlement&rdquo; means that, once
          you sign after independent advice, the specified claims
          listed in the agreement are settled and generally cannot
          be brought against your employer afterwards. It is not a
          blanket bar on everything forever: the agreement must
          relate to particular complaints, and drafting commonly
          preserves matters such as enforcing the agreement itself
          and accrued pension rights. That is why the list of
          claims, not just the headline figure, needs your
          adviser&apos;s eyes before you sign.
        </p>
        <p className={bodyClass}>
          The same caution applies to the first offer. It is often
          an opening position rather than a final one, and there is
          no obligation to accept it — but an increase is never
          guaranteed either. The strongest counter is arithmetic
          plus evidence: your statutory floor, the loss you can
          show, and the claims you would waive, set against the
          certainty your employer is buying. Use the consideration
          time Acas guidance allows, and keep tribunal time limits
          in view while you negotiate.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Methodology and limitations
        </h2>
        <p className={bodyClass}>
          The calculator builds statutory redundancy year by year
          counting back from the leaving date (half a week under 22,
          one week at 22–40, one and a half weeks at 41-plus, at
          most 20 years, weekly pay capped at £751 in Great Britain
          and £783 in Northern Ireland), takes notice as the longer
          of contract and the statutory minimum, and prices holiday
          at salary divided by 52 times your working days. The
          statutory floor is redundancy plus notice plus holiday
          plus arrears. In itemised mode the cash package is
          redundancy plus ex-gratia plus PILON, holiday, arrears and
          covenant payments; pension and legal-fee contributions are
          shown in the total package but are not cash. In lump-sum
          mode the offer is treated as redundancy plus compensation,
          excluding worked-notice salary and anything paid
          separately through payroll. Where notice is neither worked
          nor paid separately, an estimated PENP slice — weekly
          basic pay times unworked notice weeks, capped at the
          compensation element — is carved out and taxed as
          earnings; the full statutory PENP formula is your
          employer payroll&apos;s job. Qualifying termination
          payments share one £30,000 exemption; the excess is taxed
          with no employee NI and your employer pays Class 1A at 15%
          on it. Income tax is incremental — tax on other income
          plus the taxable settlement, minus tax on other income
          alone — at 2026/27 England, Wales and Northern Ireland
          rates with the personal-allowance taper above £100,000.
          Employee NI is an annualised estimate at 8% and 2%; real
          NI is per pay period. The 0T view applies 20%, 40% and 45%
          from the first pound to the taxable settlement and labels
          any excess over final tax a likely over-deduction.
          Figures are rounded to the penny, so displayed components
          can differ from a displayed total by a penny.
        </p>
        <p className={bodyClass}>
          What this calculator cannot decide is just as important.
          It cannot value your claims: discrimination,
          whistleblowing, personal injury, share schemes,
          restrictive covenants and the strength of evidence all
          need a solicitor who has seen the documents, and
          injury or disability termination payments may be exempt in
          ways this page only flags. It estimates tax on England,
          Wales and Northern Ireland rates (Scotland&apos;s bands
          differ and are flagged; Northern Ireland&apos;s redundancy
          cap differs and is applied). Student loan deductions,
          pension interactions and benefits effects are flagged, not
          modelled. Exact birthdays and service dates can move a
          redundancy year across an age-band edge. Use the result to
          interrogate the offer and brief your independent adviser —
          the advice the law requires before the agreement can bind
          you at all. Sources checked 12 December 2026: GOV.UK
          termination-payments guidance, HMRC PENP guidance, Acas
          settlement guidance, and the 2026/27 redundancy cap, tax
          bands and National Insurance rates.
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

      <RelatedCalculators href="/settlement-agreement-calculator" />
      <ShareButtons />
      <ReviewCard />
      <SubscribeBox />
    </div>
  );
}
