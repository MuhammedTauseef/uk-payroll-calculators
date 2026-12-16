import type { Metadata } from "next";
import { pageMetadata } from "@/utils/metadata";
import Link from "next/link";
import ImmediateNeedsAnnuityCalculator from "@/components/ImmediateNeedsAnnuityCalculator";
import {
  INA_RATE_ANCHORS,
  INA_EXAMPLE_INCOME,
  inaIncomeForLumpSum,
  calculateImmediateNeedsAnnuity,
} from "@/lib/immediate-needs-annuity";
import { AppConfig } from "@/utils/AppConfig";
import SubscribeBox from "@/components/SubscribeBox";
import ReviewCard from "@/components/ReviewCard";
import ShareButtons from "@/components/ShareButtons";
import RelatedCalculators from "@/components/RelatedCalculators";
import RelatedGuides from "@/components/RelatedGuides";

export const metadata: Metadata = pageMetadata(
  "/immediate-needs-annuity-calculator",
  "Immediate Needs Annuity Calculator UK — Care Fees Annuity Costs",
  "UK immediate needs annuity (care fees annuity) calculator with the example prices printed: what a lump sum pays per month towards care fees, and the lump sum needed to cover a monthly shortfall for life.",
);

const gbp = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
  maximumFractionDigits: 0,
});
const gbpExact = new Intl.NumberFormat("en-GB", {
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

// Worked example — computed by the same functions the calculator
// runs, so the page can never disagree with itself. An 85-year-old
// with £100,000 available, care fees of £4,500 a month and £1,800 a
// month of pension and benefit income: a £2,700 monthly shortfall.
const EXAMPLE = calculateImmediateNeedsAnnuity({
  age: 85,
  lumpSum: 100000,
  monthlyCareCost: 4500,
  monthlyOtherIncome: 1800,
  escalation: "level",
  years: 5,
});
const EXAMPLE_RISING = calculateImmediateNeedsAnnuity({
  age: 85,
  lumpSum: 100000,
  monthlyCareCost: 4500,
  monthlyOtherIncome: 1800,
  escalation: "rising5",
  years: 5,
});
const income100k85 = inaIncomeForLumpSum(100000, 85, "level");

const FAQS: { question: string; answer: string }[] = [
  {
    question: "How much does an immediate needs annuity cost?",
    answer:
      "It is priced backwards from the income you need. On the published provider example prices used here (April 2025), £20,000 a year of level income cost a lump sum of £99,202 at age 75, £92,984 at 80, £81,762 at 85 and £66,576 at 90 — so £1,000 a month of income at 85 costs roughly £49,000 of lump sum on a level basis, and more if the income rises each year. Your own price is set after a medical assessment: poorer health usually means a lower price for the same income, because the insurer expects to pay for a shorter time.",
  },
  {
    question: "Is an immediate needs annuity tax-free?",
    answer:
      "The income is tax-free when it is paid directly to a care provider registered for the care being given — in England, registered with the Care Quality Commission — and the plan was taken out to pay for care that is needed because of a condition expected to be permanent (Income Tax (Trading and Other Income) Act 2005, section 725; HMRC manual IPTM6210). If the income is paid to the person instead — for example because care has ended — it loses that treatment: the part treated as a return of the original lump sum stays tax-free, but the interest part is taxed as savings income.",
  },
  {
    question: "Can an immediate needs annuity pay for care at home?",
    answer:
      "Yes — it can pay towards care in your own home as well as care home fees, as long as the care comes from a registered care provider, which is also the condition for the income to be tax-free. Care arranged by employing a carer directly, rather than through a registered agency, generally does not qualify, so the way the care is arranged has to be settled before the plan is bought, not after.",
  },
  {
    question: "What happens if the person dies soon after buying, or no longer needs care?",
    answer:
      "The income stops at death, and without capital protection the lump sum is gone — that is the central risk of the product, and why the optional capital-protection clause (which returns a chosen share of the lump sum on early death — commonly 25%, 50% or 75% of it — for a higher price) exists. There is usually a cooling-off period of around 30 days after purchase to change your mind; after that the plan normally cannot be cancelled. If care ends and the person no longer needs it, the income can be paid to them instead of the provider, but it then loses its tax-free status.",
  },
  {
    question: "What are the disadvantages of an immediate needs annuity?",
    answer:
      "The lump sum is committed for good: apart from a cooling-off period of usually around 30 days, the plan cannot be cancelled and the money cannot be taken back if circumstances change. If the person dies soon after buying, the plan may pay out far less than the lump sum paid in, unless capital protection was bought at extra cost. A level income also stays fixed while care fees tend to rise, so a shortfall covered today can reopen within a few years. Set against that, the income cannot run out and cannot fall with the stock market — the disadvantage and the advantage are the same feature, certainty bought with the lump sum.",
  },
  {
    question: "How is an immediate needs annuity calculated?",
    answer:
      "The price is worked out backwards from the income needed. On the published example prices used here, £20,000 a year of level income cost £81,762 at age 85 — about £4.09 of lump sum for every £1 of yearly income. Divide a lump sum by that multiple to estimate the income it buys, or multiply the yearly shortfall by it to estimate the lump sum full cover needs. A real quote is then priced on the individual after a medical assessment: poorer health usually lowers the price, because the insurer expects to pay for a shorter time. The calculator at the top of this page does this arithmetic for your own figures.",
  },
  {
    question: "How long does an immediate needs annuity last?",
    answer:
      "For the rest of the person's life — that is the point of the product. There is no term and no pot that runs out: the insurer keeps paying the agreed income, level or rising as chosen, for as long as care is needed and the person is alive, whether that is six months or twenty years. The payments stop at death, which is why the plan is insurance against care lasting longer than the money, rather than a savings account that returns what is left.",
  },
  {
    question:
      "Will an immediate needs annuity affect benefits or council care funding?",
    answer:
      "It can, so check before buying. In England, care funding is means-tested on capital: above £23,250 you normally pay in full, between £14,250 and £23,250 the council contributes with a tariff charge, and below £14,250 capital is ignored (2026/27 limits). Buying a plan spends capital in one go, which changes that assessment, and a large plan income can affect means-tested benefits — MoneyHelper warns to check the benefit position first. Attendance Allowance and NHS Continuing Healthcare are not means-tested, so those are not reduced by the plan. A regulated later-life adviser should run the benefits and funding check as part of the recommendation.",
  },
  {
    question: "What happens if the insurer behind the plan goes bust?",
    answer:
      "Annuities from UK-regulated insurers are protected by the Financial Services Compensation Scheme (FSCS) at 100% of the claim with no upper limit, where the policy qualifies as a contract of long-term insurance — the FSCS gives an annuity as its standard example. So the income does not depend on one insurer staying in business for decades; the protection is deliberately stronger than the £85,000 cap that applies to savings and investments.",
  },
  {
    question:
      "What is the difference between an immediate needs annuity and a pension annuity?",
    answer:
      "A pension annuity is bought with a pension pot, usually at retirement, and its income is taxed like a salary. An immediate needs annuity is bought with any lump sum — savings, investments or the proceeds of a house sale — at the point care is actually needed, is individually priced on the person's health, starts paying immediately, and its income is tax-free when paid straight to a registered care provider. This site's pension annuity calculator estimates the retirement product; this page estimates the care product.",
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
  name: "Immediate Needs Annuity Calculator UK",
  url: `${AppConfig.siteUrl}/immediate-needs-annuity-calculator`,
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

export default function ImmediateNeedsAnnuityCalculatorPage() {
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
          Immediate Needs Annuity Calculator UK
        </h1>
        {/* Answer-first intro (40–60 words). */}
        <p className={bodyClass}>
          On the published provider example prices used here, a
          lump sum of £100,000 buys an 85-year-old about{" "}
          {gbp.format(income100k85)} a year —{" "}
          {gbp.format(income100k85 / 12)} a month — of immediate
          needs annuity income, paid for life towards care fees and
          tax-free when it goes straight to a registered care
          provider. Covering a £2,700 monthly shortfall at 85 takes
          a lump sum of about {gbp.format(EXAMPLE.lumpSumNeeded)}.
        </p>
        <p className={bodyClass}>
          PayrollCalc — UK Payroll Calculators — is a free library
          of UK pay, tax and pension calculators published by
          Muhammad Tauseef. Every calculator on the site prints the
          rates and sources behind its figures instead of hiding
          them, and this page is written and checked by the team
          that maintains the site&apos;s pension tools.
        </p>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          By Muhammad Tauseef, CEO, PayrollCalc · Example prices
          checked 9 December 2026 against the published figures
          named in the methodology section below.
        </p>
      </section>

      <ImmediateNeedsAnnuityCalculator />

      <p className="max-w-2xl text-sm leading-relaxed text-slate-500 dark:text-slate-400">
        No email, no sign-up: this calculator runs entirely in your
        browser. Enter the age, lump sum and care fees above and
        the estimate appears on this page — nothing asks for your
        email address or an account before you can use it.
      </p>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          What is an immediate needs annuity?
        </h2>
        <p className={bodyClass}>
          An immediate needs annuity — also sold as a care fees
          annuity or an immediate care plan — is an insurance
          product for the moment care is actually needed, not a
          retirement product bought years ahead. You hand an
          insurer a one-off lump sum, and in return it pays a
          regular income for the rest of the person&apos;s life,
          starting straight away, to help cover the cost of care.
          MoneyHelper describes its purpose as covering the
          shortfall between the person&apos;s income and the cost
          of their care, for as long as they live.
        </p>
        <p className={bodyClass}>
          Three things make it different from the pension annuity
          most people know. First, the lump sum can come from
          anywhere — savings, investments, or the proceeds of
          selling a house — because it is not bought from a pension
          pot, so there is no 25% tax-free cash step and no pension
          rules attached. Second, the price is individually
          underwritten: the insurer assesses the person&apos;s
          health and life expectancy before quoting, and poorer
          health usually means a cheaper plan, because the insurer
          expects to pay for a shorter time. Third, the income is
          tax-free when it is paid directly to a registered care
          provider — the tax section below sets out the conditions.
        </p>
        <p className={bodyClass}>
          The income does not have to cover the whole care bill,
          and usually should not. The normal pattern is to add up
          the fees, subtract the pensions, benefits and other
          income already coming in, and buy a plan that covers the
          gap — which is why the calculator above starts from the
          shortfall, not the full fee. Our{" "}
          <Link href="/annuity-calculator" className={linkClass}>
            pension annuity calculator
          </Link>{" "}
          estimates the retirement product this one is most often
          confused with, and the{" "}
          <Link
            href="/blog/pension-annuity-comparison-uk"
            className={linkClass}
          >
            pension annuity comparison
          </Link>{" "}
          explains the wider annuity market the care plan sits
          inside.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          What does an immediate needs annuity cost? The example
          prices, printed
        </h2>
        <p className={bodyClass}>
          Most care annuity pages refuse to print any price at all,
          because every real quote is personal. These are the
          published example prices this calculator uses — the lump
          sum one provider&apos;s examples ask for{" "}
          {gbp.format(INA_EXAMPLE_INCOME)} a year of starting
          income, published by MoneyWeek in February 2026 from
          example figures produced in April 2025:
        </p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Age at purchase</th>
                <th className={thClass}>
                  Lump sum for £20,000 a year, level income
                </th>
                <th className={thClass}>
                  Lump sum for £20,000 a year, income rising 5% a year
                </th>
                <th className={thClass}>
                  What £100,000 buys (level), per year
                </th>
                <th className={thClass}>Per month</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {INA_RATE_ANCHORS.map((row) => {
                const per100k = inaIncomeForLumpSum(
                  100000,
                  row.age,
                  "level",
                );
                return (
                  <tr key={row.age}>
                    <td
                      className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}
                    >
                      {row.age}
                    </td>
                    <td className={tdClass}>{gbp.format(row.level)}</td>
                    <td className={tdClass}>{gbp.format(row.rising5)}</td>
                    <td className={tdClass}>{gbp.format(per100k)}</td>
                    <td className={tdClass}>{gbp.format(per100k / 12)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className={bodyClass}>
          Read the table the way the market quotes it: the lump sum
          runs at roughly three to five times the yearly income it
          buys, and MoneyWeek&apos;s own rule of thumb for this
          market is three to four times. Two forces set the price.
          Age works in the buyer&apos;s favour — at 90 the same
          £20,000 a year costs about a third less than at 75,
          because the insurer expects to pay it for fewer years.
          Escalation works the other way: an income rising 5% a
          year costs roughly £10,000–£17,000 more per £20,000 of
          starting income than a level one, because the increases
          have to be paid for out of the early years.
        </p>
        <p className={bodyClass}>
          These are illustrative example prices, not live quotes,
          and no provider is named against a price here because the
          examples were published as one provider&apos;s
          illustrations, not a best-buy table. A personal quote is
          priced after a medical assessment and can be well below
          these figures for a person in poor health — the health
          questions are the price, in this market, in a way they
          never are for a standard pension annuity.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          A worked example: covering a £2,700-a-month shortfall at 85
        </h2>
        <p className={bodyClass}>
          Take an 85-year-old moving into a care home charging{" "}
          {gbp.format(4500)} a month, with {gbp.format(1800)} a
          month already coming in from the State Pension, a small
          occupational pension and Attendance Allowance. The
          shortfall is {gbp.format(EXAMPLE.monthlyGap)} a month —{" "}
          {gbp.format(EXAMPLE.annualGap)} a year — and the family
          has {gbp.format(100000)} available from savings and the
          sale of a flat. Every figure below is produced by the
          calculator above on those inputs, so you can reproduce
          each one.
        </p>
        <p className={bodyClass}>
          On a level income, the {gbp.format(100000)} buys{" "}
          {gbpExact.format(EXAMPLE.annualIncome)} a year —{" "}
          {gbpExact.format(EXAMPLE.monthlyIncome)} a month — at the
          age-85 price of £{EXAMPLE.multiple.toFixed(2)} of lump
          sum per £1 of yearly income. That leaves{" "}
          {gbpExact.format(Math.abs(EXAMPLE.monthlySurplus))} a
          month of the shortfall still to find from other money.
          Covering the whole shortfall for life would take a lump
          sum of {gbpExact.format(EXAMPLE.lumpSumNeeded)} —{" "}
          {gbpExact.format(EXAMPLE.extraLumpSumNeeded)} more than
          the family has. On an income rising 5% a year the same{" "}
          {gbp.format(100000)} starts lower, at{" "}
          {gbpExact.format(EXAMPLE_RISING.annualIncome)} a year,
          and full cover costs{" "}
          {gbpExact.format(EXAMPLE_RISING.lumpSumNeeded)} — the
          price of the increases.
        </p>
        <p className={bodyClass}>
          The comparison that decides it for most families is the
          self-funding line. Paying the £2,700 monthly shortfall
          straight out of the {gbp.format(100000)} of capital, the
          money runs out in about {EXAMPLE.selfFundingYears} years
          — £100,000 divided by the £32,400 yearly shortfall,
          ignoring any interest on the balance. The annuity pays
          for life: over five years it pays{" "}
          {gbpExact.format(EXAMPLE.totalAnnuityOverYears)} in total
          on the level basis, and it keeps paying in year six, ten
          and twenty if care is still needed. That is the whole
          trade in one paragraph — the plan is insurance against
          care lasting longer than the money, bought at the price
          of the lump sum if it does not.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Who does an immediate needs annuity suit — and who does
          it not?
        </h2>
        <p className={bodyClass}>
          <strong>It suits</strong> someone who needs care now and
          is expected to need it permanently, whose fees are
          clearly above their income, and whose family&apos;s real
          fear is the money running out before the care does. It
          also suits people who want the care bill settled and
          predictable — one payment, made by the insurer straight
          to the provider, that cannot fall with the stock market
          and cannot run out.
        </p>
        <p className={bodyClass}>
          <strong>It does not suit</strong> someone whose care need
          may be temporary or short — respite care, or recovery
          after an operation — because the lump sum is committed
          whether care lasts six months or sixteen years. It does
          not suit anyone who needs the capital for something else,
          or whose fees are already covered by their income, or who
          qualifies for fully funded NHS Continuing Healthcare, in
          which case there is no shortfall to insure. And it should
          never be bought before checking whether the local
          authority should be contributing: money spent on a plan
          cannot be unspent if a funding assessment later goes the
          other way.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          How is an immediate needs annuity taxed?
        </h2>
        <p className={bodyClass}>
          This is the product&apos;s best-known feature, and it is
          real: when the income is paid directly to a registered
          care provider, it is free of income tax. The legal basis
          is section 725 of the Income Tax (Trading and Other
          Income) Act 2005, set out in HMRC&apos;s Insurance
          Policyholder Taxation Manual at IPTM6210, and MoneyHelper
          states the same rule in plain English. The conditions
          matter: the plan must be a purchased life annuity taken
          out to pay for personal or nursing care; the care must be
          needed because of a condition expected to be permanent;
          and the payment must go to a care provider registered for
          that care — in England, registered with the Care Quality
          Commission — or to a local authority.
        </p>
        <p className={bodyClass}>
          Two consequences follow. Care at home qualifies on the
          same basis as a care home, but only when the care comes
          from a registered provider or agency; paying a carer you
          employ directly generally does not meet the registration
          condition, so the arrangement has to be structured before
          the plan is bought. And if the income is ever paid to the
          person rather than the provider — because care has ended,
          for instance — the tax-free treatment goes with it: the
          part of each payment treated as a return of the original
          lump sum stays tax-free, but the interest part is taxed
          as savings income. Contrast the pension annuity, where
          every pound of income is taxed like a salary from the
          first payment.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          What are the risks — and what are the alternatives?
        </h2>
        <p className={bodyClass}>
          <strong>The lump sum is gone.</strong> Apart from a
          cooling-off period — usually around 30 days — the plan
          cannot be cancelled and the money cannot be taken back
          for a house repair, a family emergency or a change of
          mind. Optional capital protection returns part of the
          lump sum if the person dies early, but it is bought with
          a lower income or a higher price.
        </p>
        <p className={bodyClass}>
          <strong>Die soon after buying and the plan pays little.</strong>{" "}
          If care is needed for only a year, a year&apos;s income is
          all the plan returns on a much larger lump sum. That is
          not a flaw in the arithmetic — it is how insurance works,
          the mirror image of the person whose care lasts fifteen
          years — but it is the outcome families find hardest, and
          it is why the decision should never be rushed in the
          first weeks of a care crisis.
        </p>
        <p className={bodyClass}>
          <strong>Fees can outrun a level income.</strong> Care fees
          have a long record of rising faster than general
          inflation. A level plan fixes the income while the bill
          grows, so a shortfall that is fully covered today can
          reopen within a few years; the rising-income version
          costs more at the start precisely because it guards
          against that.
        </p>
        <p className={bodyClass}>
          The alternatives, named factually.{" "}
          <strong>Self-funding</strong> — paying the fees from
          savings and investments as they fall due — keeps the
          capital reachable and anything unspent stays in the
          estate, but the money can run out, which is the risk the
          annuity exists to remove. A <strong>deferred care plan</strong>{" "}
          is the same product with the income starting one to five
          years later: cheaper for the same income, because the
          insurer may never have to pay, with the fees in the
          waiting period met from other money. A{" "}
          <strong>deferred payment agreement</strong> with the
          local authority is a loan against the person&apos;s home
          that defers care home fees until the home is sold —
          available only for care home fees and only where the
          person qualifies. <strong>Equity release</strong> raises a
          lump sum against the home; MoneyHelper&apos;s position is
          that it is only likely to be useful for care in the
          person&apos;s own home, because a lifetime mortgage
          normally has to be repaid if the borrower moves
          permanently into a care home. None of these is a
          recommendation — MoneyHelper advises taking advice from a
          specialist care fees adviser, ideally one accredited by
          the Society of Later Life Advisers (SOLLA), before buying
          any plan.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          How does this calculator work — and what can it not do?
        </h2>
        <p className={bodyClass}>
          The method is deliberately simple, and every part of it
          is printed on this page. The published provider examples
          set the lump sum asked for £20,000 a year of income at
          four anchor ages — 75, 80, 85 and 90 — separately for a
          level income and an income rising 5% a year. Dividing by
          £20,000 gives the price per £1 of yearly income at each
          anchor; ages in between are interpolated in a straight
          line, and ages outside 75–90 are clamped to the nearest
          anchor. Your lump sum divided by that price is the
          estimated income; your yearly shortfall multiplied by it
          is the lump sum full cover would need. The projection
          grows care fees at 5% a year under both options — fees
          rising is a fact of the care market, not a feature of the
          plan — holds other income flat, and ignores interest on
          capital not yet spent; the self-funding line is the lump
          sum divided by the yearly shortfall, on the same basis.
        </p>
        <p className={bodyClass}>
          Sources: MoneyWeek, “What is a care fees annuity and how
          much does it cost?”, 19 February 2026 (example figures
          produced by an annuity provider, April 2025) · MoneyHelper,{" "}
          <a
            href="https://www.moneyhelper.org.uk/en/family-and-care/long-term-care/immediate-needs-annuity"
            className={linkClass}
            target="_blank"
            rel="noreferrer"
          >
            immediate needs annuity
          </a>{" "}
          guide, for what the product is, who it suits and the
          advice recommendation · Income Tax (Trading and Other
          Income) Act 2005, section 725, and HMRC Insurance
          Policyholder Taxation Manual IPTM6210, for the tax-free
          conditions. The figures were checked on 9 December 2026.
        </p>
        <p className={bodyClass}>
          The limitations, plainly: this is an estimating tool, not
          a quote and not financial advice. A real immediate needs
          annuity is priced on one person after a medical
          assessment, and the estimate cannot do that — treat the
          answer as the published-example price for the age and
          options entered, knowing an individual quote is often
          lower for a person in poor health. It does not model
          inflation-linked (RPI) escalation or capital protection,
          because no published example table was available to
          anchor them and this site does not invent rates. It also
          cannot tell you whether buying a plan is right: that
          turns on the care assessment, any local authority or NHS
          funding, and the family&apos;s wider position, which is
          why the specialist-advice recommendation above is part of
          the method, not a disclaimer.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          How is an immediate needs annuity calculated — and how
          long does it last?
        </h2>
        <p className={bodyClass}>
          The calculation runs backwards from the income. Start
          with the monthly shortfall — care fees minus the pensions
          and benefits already coming in — multiply it by twelve
          for the yearly income needed, then multiply by the price
          per £1 of income at the person&apos;s age. On the
          published examples printed above, that price at 85 is
          about £4.09 of lump sum per £1 a year of level income, so
          covering a £2,700 monthly shortfall (£32,400 a year)
          takes a lump sum of roughly £132,000 — the worked example
          above shows the exact figure the calculator produces.
          The same arithmetic in reverse turns any lump sum into
          the income it buys: divide by the multiple.
        </p>
        <p className={bodyClass}>
          And it lasts for life. There is no fixed term and no
          balance that empties: the insurer pays the agreed income
          for as long as the person lives and needs care, which is
          precisely the risk a family cannot budget for on its own.
          If you are comparing this with the retirement products,
          the{" "}
          <Link href="/annuity-rate-table" className={linkClass}>
            annuity rate table
          </Link>{" "}
          prints current pension annuity rates by age, the{" "}
          <Link
            href="/joint-life-annuity-calculator"
            className={linkClass}
          >
            joint life annuity calculator
          </Link>{" "}
          prices an income that continues to a partner, the{" "}
          <Link
            href="/fixed-term-annuity-comparison"
            className={linkClass}
          >
            fixed term annuity comparison
          </Link>{" "}
          covers guaranteed income for a set number of years, and
          the{" "}
          <Link href="/annuity-quote-calculator" className={linkClass}>
            annuity quote calculator
          </Link>{" "}
          estimates a pension annuity quote after tax.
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

      <RelatedCalculators href="/immediate-needs-annuity-calculator" />
      <RelatedGuides
        guides={[
          {
            href: "/blog/pension-annuity-comparison-uk",
            title: "Pension Annuity Comparison UK",
            description:
              "Our full guide to comparing annuity providers and options — what changes the quote, and how to shop the open market properly.",
          },
        ]}
      />
      <ShareButtons />
      <ReviewCard />
      <SubscribeBox />
    </div>
  );
}
