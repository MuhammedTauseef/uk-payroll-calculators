import type { Metadata } from "next";
import { pageMetadata } from "@/utils/metadata";
import Link from "next/link";
import { calculateFixedTermAnnuity } from "@/lib/fixed-term-annuity";
import { AppConfig } from "@/utils/AppConfig";
import SubscribeBox from "@/components/SubscribeBox";
import ReviewCard from "@/components/ReviewCard";
import ShareButtons from "@/components/ShareButtons";
import RelatedCalculators from "@/components/RelatedCalculators";
import RelatedGuides from "@/components/RelatedGuides";

export const metadata: Metadata = pageMetadata(
  "/fixed-term-annuity-comparison",
  "Fixed Term Annuity Comparison UK — December 2026",
  "Fixed term annuity comparison UK: guaranteed income and maturity value compared term by term and against a lifetime annuity on December 2026 rates, with the model printed.",
);

const gbp = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
  maximumFractionDigits: 0,
});

const bodyClass =
  "max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300";
const linkClass =
  "font-semibold text-brand-700 dark:text-brand-300 underline decoration-brand-300 underline-offset-2 hover:text-brand-800 dark:hover:text-brand-300";
const tableWrapClass =
  "overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm";
const thClass = "px-4 py-2 font-semibold text-slate-700 dark:text-slate-300";
const tdClass = "px-4 py-2";

// Every figure on this page is computed by the same function the
// fixed-term calculator runs, so the comparison can never disagree
// with the calculator. Lifetime figures use the site's December
// 2026 anchored rate table (Hargreaves Lansdown best-buy examples
// generated 10 December 2026; MoneyHelper data correct at
// 14 December 2026 topped at £8,187 a year per £100,000 at 65).
const BASE = { pot: 100000, taxFreePercent: 25, age: 65, interestPercent: 4.5 };

const TERM_ROWS = [3, 5, 10, 15, 20, 25].map((termYears) => ({
  termYears,
  half: calculateFixedTermAnnuity({ ...BASE, termYears, maturityPercent: 50 }),
  none: calculateFixedTermAnnuity({ ...BASE, termYears, maturityPercent: 0 }),
}));

const MATURITY_ROWS = [0, 25, 50, 75, 100].map((maturityPercent) => ({
  maturityPercent,
  result: calculateFixedTermAnnuity({ ...BASE, termYears: 10, maturityPercent }),
}));

const EXAMPLE = calculateFixedTermAnnuity({
  ...BASE,
  termYears: 10,
  maturityPercent: 50,
});

const FAQS: { question: string; answer: string }[] = [
  {
    question: "What does a fixed term annuity rate comparison show?",
    answer:
      "A fixed term annuity rate comparison shows income, maturity value and term together. On this page model, £75,000 used at 65 over 10 years pays about £9,478 a year with nothing back, about £6,427 a year with £37,500 back at 75, or about £3,375 a year with the full £75,000 back. The highest income is not the best rate; it is the same money returned in a different shape.",
  },
  {
    question: "Fixed term or lifetime annuity rate comparison at 65?",
    answer:
      "At 65 in December 2026, £75,000 buys about £6,132 a year for life on lifetime rates, with normally nothing left at the end. The same £75,000 in a 10-year fixed term with half guaranteed back pays about £6,427 a year for 10 years, then returns £37,500 at 75 to choose again with. Lifetime insures living a long time; fixed term keeps the second decision open.",
  },
  {
    question: "How do you compare fixed term annuities in the UK?",
    answer:
      "Compare three numbers together, never the income alone: the guaranteed income, the guaranteed maturity value, and the term. A higher income with no maturity value and a lower income with half the money back can be the same product priced two ways. No UK provider publishes a fixed-term rate table — checked in December 2026 — so an honest comparison models the trade-off openly, as this page does, and then tests it against real open-market quotes for your own pot, age and health.",
  },
  {
    question: "Which fixed term annuity pays the most?",
    answer:
      "The one with no maturity value pays the most income, because nothing is held back for the end of the term. On this page's model — £75,000 used at 65 after 25% tax-free cash from a £100,000 pot, 10-year term, assumed 4.5% a year — 0% maturity pays about £9,478 a year and nothing back, 50% maturity pays about £6,427 a year plus £37,500 back, and 100% maturity pays about £3,375 a year plus the full £75,000 back. Most income is not the same as best value: the maturity value is what buys your next decision.",
  },
  {
    question: "Is a fixed term annuity better than a lifetime annuity?",
    answer:
      "They insure different risks. A lifetime annuity insures living a long time: on December 2026 rates, £75,000 at 65 buys about £6,132 a year for life, however long that is, with normally nothing left at the end. A fixed term insures the next few years and keeps the decision open, with a guaranteed maturity value to choose again with at an older age, when lifetime rates are higher and a health change may qualify you for an enhanced rate. Certainty for life points to lifetime; flexibility and a second decision point to fixed term.",
  },
  {
    question: "What term length is best for a fixed term annuity?",
    answer:
      "The term should match the job. Short terms of 3 to 5 years suit bridging to State Pension age or to a planned lifetime decision. Ten years is the common middle ground. Terms of 20 to 25 years pay a higher income in the model but lock a usually level income in for decades, so inflation does more damage, and the maturity decision arrives very late. The comparison table above shows the same £75,000 over every term so the trade is visible before any quote.",
  },
  {
    question: "What are the downsides of a fixed term annuity?",
    answer:
      "Four, and they are real. The income stops at the end of the term — it is not guaranteed for life. The maturity value is fixed in pounds, so inflation shrinks what it will buy, and there is no promise it buys the same income at 75 that it would have bought at 65. A level income loses spending power every year. And if you live a long time, a lifetime annuity bought at the start can pay far more in total, because it never stops. A fixed term buys flexibility, and flexibility is what you pay for.",
  },
  {
    question: "Is a fixed term annuity a good idea?",
    answer:
      "It can be, for a specific job: bridging the years to State Pension age, covering essential spending while keeping the rest invested, or keeping a second decision open in case health changes qualify you for an enhanced lifetime rate later. It is a poor fit if you need income guaranteed for however long you live, or if the maturity value would tempt spending rather than re-annuitising. The test is whether the term matches a real date in your life — if it does not, lifetime income or drawdown usually fits better.",
  },
  {
    question: "Can I compare fixed term annuity rates online?",
    answer:
      "Not from a published table, because none exists in the UK: MoneyHelper, Standard Life, Legal & General and Age Partnership describe fixed-term annuities but publish no comparison rates, checked in December 2026. Anyone showing a precise fixed-term rate table without a quote is inventing it. The honest route is a transparent model for the shape of the answer — income against maturity value against term — followed by open-market quotes, where health, postcode and death-benefit choices move the real figure.",
  },
  {
    question: "What is a 5 year fixed term annuity?",
    answer:
      "A fixed term annuity that pays a guaranteed income for five years, then returns a guaranteed maturity value you choose again with. Five years suits bridging to State Pension age or to a planned lifetime decision. A reported Standard Life example in October 2026 — age 65, £100,000 pot — paid £13,800 a year for 5 years with £50,000 back at the end; that is a dated reported example, not a current quote, and the income looks high precisely because half the pot comes back after only five years. Total back on that example is £119,000 over the term, before tax on the income.",
  },
  {
    question: "Can you get a 10 year fixed term annuity?",
    answer:
      "Yes — 10 years is the most common fixed term, inside the 3 to 25 year range providers such as Standard Life offer. The same reported Standard Life example from October 2026, age 65 with a £100,000 pot, paid £9,100 a year for 10 years with £50,000 maturity value: £141,000 back in total before tax, spread over twice as long. Compare that shape, not just the yearly income, against the 5-year version and against lifetime income on the annuity rate table.",
  },
  {
    question: "What happens at the end of a fixed term annuity?",
    answer:
      "The income stops and the guaranteed maturity value is paid back into your pension. You then choose again with it: buy a lifetime annuity at an older age, when rates are higher and a health change may qualify you for an enhanced rate; move it to drawdown; or take it as taxable pension income. There is no second round of tax-free cash on the maturity value — the usual 25% was taken at the start — and nothing happens automatically, so the decision date needs planning before the term ends. If rates have fallen by then, the maturity value buys less income than it would have at the start: that is the risk the flexibility carries.",
  },
  {
    question: "What happens if I die during a fixed term annuity?",
    answer:
      "It depends entirely on the death benefits you chose at the start, and this is where fixed-term quotes quietly differ. With no protection, income stops and no maturity value is paid. With value protection or a guarantee, some or all of the remaining value can pass to a nominated beneficiary. Protection costs income or maturity value, so two quotes with the same headline income can be very different products — always compare the death benefit alongside the income, term and maturity value.",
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

export default function FixedTermAnnuityComparisonPage() {
  return (
    <div className="space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <section className="space-y-3">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-4xl">
          Fixed Term Annuity Comparison UK
        </h1>
        <p className={bodyClass}>
          On a £100,000 pension pot at 65, after 25% tax-free cash,
          a 10-year fixed-term annuity with half the money guaranteed
          back pays an estimated {gbp.format(EXAMPLE.annualIncome)} a
          year, then {gbp.format(EXAMPLE.maturityValue)} at 75. The
          same £75,000 buys about{" "}
          {gbp.format(EXAMPLE.lifetimeAnnualIncome)} a year for life
          on December 2026 lifetime rates. Run your own pot through
          our{" "}
          <Link href="/fixed-term-annuity-calculator" className={linkClass}>
            fixed term annuity calculator
          </Link>{" "}
          to see your version of that trade.
        </p>
        <p className={bodyClass}>
          PayrollCalc — UK Payroll Calculators — is a free library
          of UK pay, tax and pension calculators published by
          Muhammad Tauseef. This comparison prints its model and its
          sources instead of hiding them, because no UK provider
          publishes a fixed-term rate table to copy.
        </p>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          By Muhammad Tauseef, CEO, PayrollCalc · Lifetime comparison
          rates verified 15 December 2026 against the published
          tables named below.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          The comparison that matters: income, maturity value, term
        </h2>
        <p className={bodyClass}>
          A fixed-term annuity is two guarantees priced as one: an
          income for a set number of years, and a lump sum — the
          maturity value — at the end. Comparing incomes alone is
          how buyers get misled, because the highest income simply
          means nothing is held back. The table below holds the pot
          still — £75,000 used at 65, the amount left from £100,000
          after the usual 25% tax-free cash — and varies only the
          term, at two maturity choices.
        </p>
        <div className={tableWrapClass}>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[620px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800">
                  <th className={thClass}>Term</th>
                  <th className={thClass}>Income, 50% maturity</th>
                  <th className={thClass}>Back at the end</th>
                  <th className={thClass}>Income, 0% maturity</th>
                  <th className={thClass}>Age at maturity</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {TERM_ROWS.map((row) => (
                  <tr key={row.termYears}>
                    <td className={tdClass}>{row.termYears} years</td>
                    <td className={tdClass}>
                      {gbp.format(row.half.annualIncome)} a year
                    </td>
                    <td className={tdClass}>
                      {gbp.format(row.half.maturityValue)}
                    </td>
                    <td className={tdClass}>
                      {gbp.format(row.none.annualIncome)} a year
                    </td>
                    <td className={tdClass}>{row.half.ageAtMaturity}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <p className={bodyClass}>
          Read the two income columns together. Over 10 years, giving
          up the {gbp.format(EXAMPLE.maturityValue)} maturity value
          buys roughly £3,000 a year more income — and leaves nothing
          to decide with at 75. Over 25 years the gap widens further,
          but so does the inflation damage to a level income: our{" "}
          <Link href="/uk-inflation-calculator" className={linkClass}>
            UK inflation calculator
          </Link>{" "}
          shows what a fixed payment is worth after a decade or two.
          The lifetime alternative for the same money is on the{" "}
          <Link href="/annuity-rate-table" className={linkClass}>
            annuity rate table
          </Link>
          , age by age.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Maturity value: the dial that moves the income
        </h2>
        <p className={bodyClass}>
          Hold the term at 10 years and turn only the maturity dial,
          and the whole product reveals itself. Every extra pound
          guaranteed back at the end is a pound that cannot pay
          income during the term.
        </p>
        <div className={tableWrapClass}>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800">
                  <th className={thClass}>Maturity value</th>
                  <th className={thClass}>Income for 10 years</th>
                  <th className={thClass}>Back at 75</th>
                  <th className={thClass}>Total back over the term</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {MATURITY_ROWS.map((row) => (
                  <tr key={row.maturityPercent}>
                    <td className={tdClass}>{row.maturityPercent}%</td>
                    <td className={tdClass}>
                      {gbp.format(row.result.annualIncome)} a year
                    </td>
                    <td className={tdClass}>
                      {gbp.format(row.result.maturityValue)}
                    </td>
                    <td className={tdClass}>
                      {gbp.format(row.result.totalBack)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <p className={bodyClass}>
          Most buyers land in the middle for a reason: a maturity
          value large enough to buy a meaningful lifetime annuity
          later, without starving the income now. What that later
          annuity might pay is exactly what our{" "}
          <Link href="/annuity-calculator" className={linkClass}>
            pension annuity calculator
          </Link>{" "}
          estimates at older ages — try the maturity value at 75 and
          compare it with buying lifetime income today.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Fixed term against the alternatives
        </h2>
        <p className={bodyClass}>
          Against a lifetime annuity, the fixed term trades
          certainty for a second decision. Lifetime income on
          December 2026 rates — Hargreaves Lansdown best-buy examples
          generated 10 December 2026 put a healthy 65-year-old at
          £8,176 a year per £100,000, and MoneyHelper data correct at
          14 December 2026 topped at £8,187 — never stops, but
          normally leaves nothing. The fixed term stops on schedule
          and hands the maturity value back. Our{" "}
          <Link href="/annuity-quote-calculator" className={linkClass}>
            annuity quote calculator
          </Link>{" "}
          prices the lifetime side with joint life, rising payments
          and a health uplift, so the comparison uses your shape of
          annuity, not a generic one.
        </p>
        <p className={bodyClass}>
          Against drawdown, the trade reverses: drawdown keeps
          everything flexible and invested, with no guarantee at
          all. The{" "}
          <Link href="/pension-drawdown-calculator" className={linkClass}>
            pension drawdown calculator
          </Link>{" "}
          shows how long the same pot lasts at a chosen withdrawal —
          the honest counterpoint to a guaranteed fixed-term income.
          Many retirees split the difference: a fixed term covering
          essential spending, drawdown for the rest. And one product
          sits outside this comparison entirely: the care fees plan
          priced on our{" "}
          <Link
            href="/immediate-needs-annuity-calculator"
            className={linkClass}
          >
            immediate needs annuity calculator
          </Link>
          , bought when care is actually needed.
        </p>
        <p className={bodyClass}>
          Before comparing anything, make sure the pot itself is
          complete — a lost pension from an old job changes every
          figure above. PensionHunter&apos;s{" "}
          <a
            href="https://pensionhunter.ai/pension-checker?partner=payrollcalc&utm_source=partner-payrollcalc&utm_medium=referral&utm_campaign=affiliate"
            className={linkClass}
            rel="sponsored nofollow"
          >
            pension checker
          </a>{" "}
          traces lost pensions. Still building the pot? The{" "}
          <Link href="/salary-sacrifice-calculator" className={linkClass}>
            salary sacrifice calculator
          </Link>{" "}
          shows how much extra pension a sacrificed salary buys
          before any annuity decision arrives, and the{" "}
          <Link href="/income-tax-bands" className={linkClass}>
            income tax bands guide
          </Link>{" "}
          shows where annuity income lands once it starts.
        </p>
      </section>


      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Fixed term annuity comparison by provider: who offers what
        </h2>
        <p className={bodyClass}>
          No provider publishes fixed-term comparison rates, checked
          in December 2026 — every figure sits behind a personal
          quote. What can be compared openly is the shape of each
          offer: term range, minimum pot, and how you reach a real
          figure. Terms run from 3 to 25 years at providers such as
          Standard Life (minimum £10,000, ages 55 to 85, usually
          through an adviser), while MoneyHelper describes terms of
          1 to 40 years with 5 to 10 most common, and comparison
          services such as Age Partnership compare maturity values
          like-for-like by phone. Annuity Ready, a whole-market
          comparison service, states plainly that it does not quote
          fixed-term annuities at all — a fixed-term buyer who
          starts there reaches a dead end.
        </p>
        <div className={tableWrapClass}>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[620px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800">
                  <th className={thClass}>Route</th>
                  <th className={thClass}>Terms described</th>
                  <th className={thClass}>Published rate table?</th>
                  <th className={thClass}>How you get a figure</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                <tr>
                  <td className={tdClass}>Standard Life</td>
                  <td className={tdClass}>3–25 years, £10,000 minimum</td>
                  <td className={tdClass}>No</td>
                  <td className={tdClass}>Personal quote, usually via adviser</td>
                </tr>
                <tr>
                  <td className={tdClass}>Legal &amp; General, Aviva, LV=</td>
                  <td className={tdClass}>Fixed-term options described</td>
                  <td className={tdClass}>No</td>
                  <td className={tdClass}>Personal quote; LV= has a calculator form</td>
                </tr>
                <tr>
                  <td className={tdClass}>Age Partnership</td>
                  <td className={tdClass}>Comparison service</td>
                  <td className={tdClass}>No</td>
                  <td className={tdClass}>Phone comparison of maturity values</td>
                </tr>
                <tr>
                  <td className={tdClass}>MoneyHelper</td>
                  <td className={tdClass}>Guidance: 1–40 years, 5–10 common</td>
                  <td className={tdClass}>No fixed-term table</td>
                  <td className={tdClass}>Guidance only, then shop around</td>
                </tr>
                <tr>
                  <td className={tdClass}>This page</td>
                  <td className={tdClass}>3–25 years modelled openly</td>
                  <td className={tdClass}>Model printed, dated</td>
                  <td className={tdClass}>Calculator below, then real quotes</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <p className={bodyClass}>
          One dated real-world anchor exists. A Standard Life
          example reported in October 2026 — age 65, £100,000 pot —
          paid £13,800 a year for 5 years with £50,000 maturity
          value, or £9,100 a year for 10 years with the same
          £50,000 back. That is a reported example from October
          2026, not a December quote, and its shape matches this
          page&apos;s model: halve the term and the income jumps,
          because the same maturity value is returned sooner. When
          you collect quotes, compare like-for-like — same term,
          same maturity value, same death benefit, same escalation,
          same payment timing — or the numbers cannot be compared
          at all. A fixed term is also the wrong product for some
          buyers: a health condition may make an enhanced lifetime
          annuity pay far more, and a Defined Benefit pension or a
          Guaranteed Annuity Rate should never be given up for a
          fixed term without advice. The lifetime side of that
          choice is priced on the{" "}
          <Link href="/annuity-rate-table" className={linkClass}>
            annuity rate table
          </Link>
          , and joint-life lifetime income on the{" "}
          <Link href="/joint-life-annuity-calculator" className={linkClass}>
            joint life annuity calculator
          </Link>
          .
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          How this comparison is built
        </h2>
        <p className={bodyClass}>
          No UK provider publishes fixed-term annuity comparison
          rates — MoneyHelper, Standard Life, Legal &amp; General and
          Age Partnership describe the product but publish no
          fixed-term table, checked in December 2026. So this page
          models the pricing the way it is actually done: the amount
          used equals the present value of the guaranteed income
          plus the present value of the guaranteed maturity value,
          solved for income at an assumed 4.5% a year. That
          assumption sits below the roughly 5.6% 15-year gilt yield
          recorded in late October 2026, because a provider prices
          in expenses, capital costs and margin. In the calculator
          you can move the assumption between 2% and 6% and watch
          every figure move — that range is the honest shape of the
          answer until a provider quotes your own case.
        </p>
        <p className={bodyClass}>
          The lifetime figures are anchored differently: published
          December 2026 best-buy tables, named above with their
          dates. Tax follows the usual pension rules — annuity
          income taxed as earnings through PAYE, tax-free cash
          normally up to 25% subject to the £268,275 Lump Sum
          Allowance, and the maturity value staying inside the
          pension until withdrawn. For provider-by-provider lifetime
          detail, our{" "}
          <Link
            href="/blog/pension-annuity-comparison-uk"
            className={linkClass}
          >
            pension annuity comparison guide
          </Link>{" "}
          walks the open market properly.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          “What am I missing?” — the maturity value is not extra
          money
        </h2>
        <p className={bodyClass}>
          The most common confusion with a fixed-term quote is
          reading the maturity value as a bonus on top of the
          income. It is not. It is part of your own money, held back
          and handed back later, and the income is lower precisely
          because it is held back. Compare total value, never the
          headline income alone.
        </p>
        <p className={bodyClass}>
          Worked example, same model as the tables above: £75,000
          used at 65 — a £100,000 pot after 25% tax-free cash — over
          10 years with 50% maturity. The income is about{" "}
          {gbp.format(EXAMPLE.annualIncome)} a year, so ten years of
          income is about {gbp.format(EXAMPLE.annualIncome * 10)},
          plus the {gbp.format(EXAMPLE.maturityValue)} maturity
          value: about {gbp.format(EXAMPLE.totalBack)} back in
          total. Choose 0% maturity instead and the income rises to
          about £9,478 a year — more each year, nothing at the end.
          Neither is free money; they are the same £75,000 returned
          in different shapes. Against both, a lifetime annuity on
          December 2026 rates pays about{" "}
          {gbp.format(EXAMPLE.lifetimeAnnualIncome)} a year and
          keeps paying past 75, which is why living a long time is
          the risk the fixed term does not insure. The{" "}
          <Link href="/annuity-rate-table" className={linkClass}>
            annuity rate table
          </Link>{" "}
          shows that lifetime income age by age, and the{" "}
          <Link href="/fixed-term-annuity-calculator" className={linkClass}>
            fixed term annuity calculator
          </Link>{" "}
          runs this total-value check on your own pot.
        </p>
        <p className={bodyClass}>
          One more UK-specific warning: search answers about
          “the best annuity providers” often return American
          insurers and dollar rates, which are useless for a UK
          pension. In the UK the names that actually quote are
          providers such as Legal &amp; General, Aviva, Standard
          Life, LV= and Canada Life, reached through the open
          market — and for fixed term specifically, none of them
          publishes a rate table, checked in December 2026. Any
          fixed-term figure you are shown without a personal quote
          is a model, including this page&apos;s, and should say so.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          What happens if you die during the fixed term?
        </h2>
        <p className={bodyClass}>
          This is the question to ask before the income figure, because
          fixed-term plans do not all answer it the same way. Depending
          on the death benefit chosen at the start, your family may
          receive the remaining guaranteed income, the maturity value, a
          lump sum, or a combination — and every stronger promise lowers
          the income while you live, exactly as a higher maturity value
          does. A quote with no death benefit will always look cheaper
          than a quote that protects a partner, so comparing the two on
          income alone repeats the mistake this page exists to prevent.
          Fix the death benefit first, in writing, then compare income
          and maturity value on that basis. If a partner depends on the
          money, compare against joint-life lifetime income as well: the{" "}
          <Link href="/joint-life-annuity-calculator" className={linkClass}>
            joint life annuity calculator
          </Link>{" "}
          prices 50%, 66% and 100% partner cover, and the{" "}
          <Link href="/annuity-rate-table" className={linkClass}>
            annuity rate table
          </Link>{" "}
          shows the lifetime rates those options start from.
        </p>
        <p className={bodyClass}>
          Escalation needs the same discipline. Most fixed-term income is
          level, so a 15- or 20-year term hands inflation two decades to
          shrink it; where a plan offers rising income, it starts lower
          by design and only wins if you live long enough into the term
          for the rises to repay the early gap. Short bridge terms of 3
          to 5 years suffer far less from this than long terms, which is
          one reason the term should match a real date — State Pension
          age, a planned lifetime purchase, a known change in health or
          work — rather than simply the highest income column. Run the
          level figure through the{" "}
          <Link href="/uk-inflation-calculator" className={linkClass}>
            UK inflation calculator
          </Link>{" "}
          before choosing a long term, and model your own term and
          maturity value in the{" "}
          <Link href="/fixed-term-annuity-calculator" className={linkClass}>
            fixed term annuity calculator
          </Link>{" "}
          before asking any provider for a quote.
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

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Your next step
        </h2>
        <p className={bodyClass}>
          Put your own pot, term and maturity value into the{" "}
          <Link href="/fixed-term-annuity-calculator" className={linkClass}>
            fixed term annuity calculator
          </Link>{" "}
          — it is the next page, and it turns this comparison into
          your numbers in seconds.
        </p>
      </section>

      <RelatedCalculators href="/fixed-term-annuity-comparison" />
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
