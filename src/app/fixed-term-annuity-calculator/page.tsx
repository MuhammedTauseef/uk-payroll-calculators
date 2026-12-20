import type { Metadata } from "next";
import { pageMetadata } from "@/utils/metadata";
import Link from "next/link";
import FixedTermAnnuityCalculator from "@/components/FixedTermAnnuityCalculator";
import { calculateFixedTermAnnuity } from "@/lib/fixed-term-annuity";
import { AppConfig } from "@/utils/AppConfig";
import SubscribeBox from "@/components/SubscribeBox";
import ReviewCard from "@/components/ReviewCard";
import ShareButtons from "@/components/ShareButtons";
import RelatedCalculators from "@/components/RelatedCalculators";
import RelatedGuides from "@/components/RelatedGuides";

export const metadata: Metadata = pageMetadata(
  "/fixed-term-annuity-calculator",
  "Fixed Term Annuity Calculator UK — Income and Maturity Value",
  "UK fixed-term annuity calculator and comparison: guaranteed income for 3 to 25 years plus a guaranteed maturity value, modelled transparently and compared with a lifetime annuity on December 2026 rates.",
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

// Worked examples — computed by the same function the calculator
// runs, so the page can never disagree with itself.
const EXAMPLE = calculateFixedTermAnnuity({
  pot: 100000,
  taxFreePercent: 25,
  age: 65,
  termYears: 10,
  maturityPercent: 50,
  interestPercent: 4.5,
});
const EXAMPLE_NO_MATURITY = calculateFixedTermAnnuity({
  pot: 100000,
  taxFreePercent: 25,
  age: 65,
  termYears: 10,
  maturityPercent: 0,
  interestPercent: 4.5,
});
const EXAMPLE_FULL_MATURITY = calculateFixedTermAnnuity({
  pot: 100000,
  taxFreePercent: 25,
  age: 65,
  termYears: 10,
  maturityPercent: 100,
  interestPercent: 4.5,
});
const EXAMPLE_5_YEAR = calculateFixedTermAnnuity({
  pot: 50000,
  taxFreePercent: 25,
  age: 60,
  termYears: 5,
  maturityPercent: 50,
  interestPercent: 4.5,
});

const FAQS: { question: string; answer: string }[] = [
  {
    question: "What is a fixed term annuity?",
    answer:
      "A fixed-term annuity is a pension product that pays a guaranteed income for a set number of years — typically between 3 and 25 — and then pays a guaranteed lump sum, called the maturity value, at the end of the term. Unlike a lifetime annuity, the decision is not final: when the term ends you choose again, with the maturity value, based on your health, rates and needs at that older age. MoneyHelper lists it among the main ways to take a pension pot, alongside lifetime annuities and drawdown.",
  },
  {
    question: "How much does a £100,000 fixed-term annuity pay in the UK?",
    answer:
      "It depends on the term and the maturity value you choose, because the two trade against each other. On this page's transparent model — £100,000 pot, 25% tax-free cash taken first leaving £75,000, a 10-year term and an assumed 4.5% a year — a 50% maturity value (£37,500 back at the end) pays about £6,427 a year, a 0% maturity value pays about £9,478 a year with nothing back, and a 100% maturity value pays about £3,375 a year with the full £75,000 back. These are modelled estimates, not provider quotes: no UK provider publishes a fixed-term rate table, so only an open-market quote gives your real figure.",
  },
  {
    question: "Which is better, a fixed-term or a lifetime annuity?",
    answer:
      "Neither is better outright — they insure different risks. A lifetime annuity insures living a long time: on December 2026 rates the £75,000 left from a £100,000 pot after tax-free cash buys about £6,132 a year at 65, guaranteed however long you live, but normally nothing is left at the end. A fixed-term annuity insures the next few years and keeps the decision open: similar income over a 10-year term in the example above, plus a guaranteed maturity value to choose again with at 75, when annuity rates are higher and any health change may qualify you for an enhanced rate. If certainty for life is the priority, lifetime wins; if flexibility and a second decision matter more, fixed term wins.",
  },
  {
    question: "What is the downside of a fixed-term annuity?",
    answer:
      "Three downsides matter. First, the income stops at the end of the term — if you live well beyond it and rates have fallen, the maturity value may buy less income than you hoped. Second, the income is usually level, so inflation erodes it over a long term; £6,427 a year buys noticeably less in year ten than in year one. Third, it is still a one-way purchase during the term: you generally cannot cash it in early or change the income, and if you die during the term what your family receives depends on the death benefits you chose at the start, which reduce the income. It is a bridge product, not a complete retirement plan on its own.",
  },
  {
    question: "What happens at the end of a fixed-term annuity?",
    answer:
      "The provider pays the guaranteed maturity value back into a pension arrangement, and you make a fresh decision with it: buy a lifetime annuity (at older-age rates, and possibly an enhanced rate if your health has changed), buy another fixed-term annuity, move into drawdown, or take cash subject to tax. The maturity value is not paid to you as tax-free cash automatically — it stays inside the pension wrapper until you take it, and withdrawals beyond any remaining tax-free allowance are taxed as income.",
  },
  {
    question: "Is fixed-term annuity income taxed?",
    answer:
      "Yes — the income is taxed like a salary through PAYE, in the same way as lifetime annuity income and drawdown withdrawals. The tax-free part is normally taken before the plan starts: up to 25% of the pot, capped across all your pensions by the £268,275 Lump Sum Allowance. The maturity value at the end stays inside the pension, so it is not taxed until you withdraw it.",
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
  name: "Fixed Term Annuity Calculator UK",
  url: `${AppConfig.siteUrl}/fixed-term-annuity-calculator`,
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

export default function FixedTermAnnuityCalculatorPage() {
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
          Fixed Term Annuity Calculator UK
        </h1>
        <p className={bodyClass}>
          A £100,000 pension pot at 65, after the usual 25% tax-free
          cash, buys an estimated {gbp.format(EXAMPLE.annualIncome)} a
          year of guaranteed income for 10 years on a fixed-term
          annuity with a 50% maturity value — then{" "}
          {gbp.format(EXAMPLE.maturityValue)} back at 75 to choose
          again. Compare that with the lifetime income on our{" "}
          <Link href="/annuity-calculator" className={linkClass}>
            pension annuity calculator
          </Link>{" "}
          before deciding.
        </p>
        <p className={bodyClass}>
          PayrollCalc — UK Payroll Calculators — is a free library
          of UK pay, tax and pension calculators published by
          Muhammad Tauseef. Every calculator on the site prints the
          rates, sources and assumptions behind its figures instead
          of hiding them, and this page is written and checked by
          the team that maintains the site&apos;s pension tools.
        </p>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          By Muhammad Tauseef, CEO, PayrollCalc · Lifetime comparison
          rates verified 15 December 2026 against the published
          tables named in the methodology section below.
        </p>
      </section>

      <FixedTermAnnuityCalculator />

      <p className="max-w-2xl text-sm leading-relaxed text-slate-500 dark:text-slate-400">
        No email, no sign-up: this calculator runs entirely in your
        browser. Enter your pot, term and maturity value above and
        the estimate appears on this page — nothing asks for your
        email address or an account before you can use it.
      </p>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          How a fixed-term annuity works
        </h2>
        <p className={bodyClass}>
          You use part or all of a pension pot — after taking any
          tax-free cash — to buy two guarantees from an insurer: a
          regular income for a fixed term of years, and a lump sum
          at the end of that term called the maturity value. Both
          figures are fixed on day one and do not move with the
          stock market. When the term ends, the maturity value goes
          back into a pension and you decide again: a lifetime
          annuity at older-age rates, another fixed term, drawdown,
          or cash.
        </p>
        <p className={bodyClass}>
          The income and the maturity value trade directly against
          each other, and that trade is the whole product. On the
          worked example above — {gbp.format(EXAMPLE.amountUsed)}{" "}
          used over 10 years — choosing no maturity value raises
          the income to {gbp.format(EXAMPLE_NO_MATURITY.annualIncome)}{" "}
          a year but leaves nothing at 75, while guaranteeing the
          full amount back cuts the income to{" "}
          {gbp.format(EXAMPLE_FULL_MATURITY.annualIncome)} a year.
          Most buyers land in between, keeping a maturity value
          large enough to buy a meaningful lifetime annuity later.
          Our{" "}
          <Link
            href="/blog/pension-annuity-comparison-uk"
            className={linkClass}
          >
            pension annuity comparison for December 2026
          </Link>{" "}
          shows how providers and options change the lifetime quote
          you would be choosing between at the end of the term.
        </p>
        <p className={bodyClass}>
          A smaller pot works the same way. A £50,000 pot at 60,
          after 25% tax-free cash, leaves{" "}
          {gbp.format(EXAMPLE_5_YEAR.amountUsed)}; over a 5-year term
          with a 50% maturity value the model estimates{" "}
          {gbp.format(EXAMPLE_5_YEAR.annualIncome)} a year, then{" "}
          {gbp.format(EXAMPLE_5_YEAR.maturityValue)} back at 65 —
          a bridge to State Pension age or to a lifetime decision
          made with five more years of information.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Fixed-term vs lifetime annuity: the comparison
        </h2>
        <p className={bodyClass}>
          The honest comparison is not which pays more this year —
          on the example above they are close — but what each one
          guarantees and what each one gives up. The lifetime
          figures use this site&apos;s December 2026 rate table
          (Hargreaves Lansdown best-buy examples generated 10
          December 2026; MoneyHelper data correct at 14 December
          2026 topped at £8,187 a year per £100,000 at 65).
        </p>
        <div className={tableWrapClass}>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800">
                  <th className={thClass}>Feature</th>
                  <th className={thClass}>Fixed-term annuity</th>
                  <th className={thClass}>Lifetime annuity</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                <tr>
                  <td className={tdClass}>Income lasts</td>
                  <td className={tdClass}>The chosen term, 3–25 years</td>
                  <td className={tdClass}>For life, however long</td>
                </tr>
                <tr>
                  <td className={tdClass}>Example income on £75,000 at 65</td>
                  <td className={tdClass}>
                    {gbp.format(EXAMPLE.annualIncome)} a year for 10 years
                  </td>
                  <td className={tdClass}>
                    {gbp.format(EXAMPLE.lifetimeAnnualIncome)} a year for life
                  </td>
                </tr>
                <tr>
                  <td className={tdClass}>Money back at the end</td>
                  <td className={tdClass}>
                    Guaranteed maturity value — {gbp.format(EXAMPLE.maturityValue)} in the example
                  </td>
                  <td className={tdClass}>Normally none</td>
                </tr>
                <tr>
                  <td className={tdClass}>Decision final?</td>
                  <td className={tdClass}>No — choose again at maturity</td>
                  <td className={tdClass}>Yes — cannot be changed</td>
                </tr>
                <tr>
                  <td className={tdClass}>Main risk</td>
                  <td className={tdClass}>
                    Rates fall before maturity; income stops at term end
                  </td>
                  <td className={tdClass}>
                    Die early and the pot is gone; inflation on level income
                  </td>
                </tr>
                <tr>
                  <td className={tdClass}>Health pricing</td>
                  <td className={tdClass}>
                    Some plans price health in; death benefits are an option
                  </td>
                  <td className={tdClass}>
                    Enhanced rates can pay substantially more
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <p className={bodyClass}>
          Before buying either, get an open-market figure for your
          own pot and health: our{" "}
          <Link href="/annuity-quote-calculator" className={linkClass}>
            annuity quote calculator
          </Link>{" "}
          estimates the lifetime quote after tax, including joint
          life, rising payments and a health uplift, so the
          fixed-term estimate above is compared against your
          numbers, not a generic table.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          When a fixed term makes sense — and when it does not
        </h2>
        <p className={bodyClass}>
          The clearest case is bridging: guaranteed income from
          retiring at 60 or 62 until the State Pension starts, with
          the maturity value preserved for the lifetime decision
          afterwards. The second case is health uncertainty — if
          your health may change, waiting can mean an enhanced
          lifetime rate later that no quote today will match. The
          third is rate timing: annuity rates move with gilt
          yields, and a fixed term lets you take income now without
          locking today&apos;s rate for life.
        </p>
        <p className={bodyClass}>
          It makes less sense as the whole plan. If the maturity
          value is spent rather than re-annuitised, the income
          simply stops; and a level income over a long term loses
          buying power every year — our{" "}
          <Link href="/uk-inflation-calculator" className={linkClass}>
            UK inflation calculator
          </Link>{" "}
          shows what a fixed £6,427 a year is worth after a decade
          of inflation. Keeping part of the pot in{" "}
          <Link href="/pension-drawdown-calculator" className={linkClass}>
            pension drawdown
          </Link>{" "}
          alongside a fixed term is the common middle route:
          guaranteed income for the essentials, flexibility for the
          rest.
        </p>
        <p className={bodyClass}>
          One product this page deliberately does not price is the
          immediate needs annuity — the care fees plan bought when
          care is actually needed, with a lump sum from savings or
          a house sale. The{" "}
          <Link
            href="/immediate-needs-annuity-calculator"
            className={linkClass}
          >
            immediate needs annuity calculator
          </Link>{" "}
          estimates that plan on its own published example prices.
          And if you are still building the pot, the{" "}
          <Link href="/salary-sacrifice-calculator" className={linkClass}>
            salary sacrifice calculator
          </Link>{" "}
          shows how much extra pension a sacrificed salary buys
          before any annuity decision arrives.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Methodology: why this is a model, not a rate table
        </h2>
        <p className={bodyClass}>
          No UK provider publishes a fixed-term annuity comparison
          table — checked in December 2026, MoneyHelper, Standard
          Life, Legal &amp; General and Age Partnership describe the
          product but publish no fixed-term rates. Inventing a rate
          table would be exactly the kind of figure this site
          refuses to print. Instead the calculator models the
          pricing directly: the amount used equals the present
          value of the guaranteed income over the term plus the
          present value of the guaranteed maturity value, solved
          for the income at an assumed interest rate you can change.
        </p>
        <p className={bodyClass}>
          The default assumption is 4.5% a year — below the roughly
          5.6% 15-year gilt yield recorded in late October 2026,
          because a provider prices in expenses, capital costs,
          margin and any death benefits. Move the assumption to
          3.5% or 5.5% in the calculator and the income moves with
          it; that range is the honest shape of the answer until a
          provider quotes. The lifetime comparison is anchored
          differently: Hargreaves Lansdown best-buy examples
          generated 10 December 2026 (£8,176 a year per £100,000 at
          65, single life, level), corroborated by MoneyHelper data
          correct at 14 December 2026 (£8,187 best). Income tax
          treatment follows the usual pension rules — annuity
          income taxed as earnings, tax-free cash normally up to
          25% subject to the £268,275 Lump Sum Allowance — and the{" "}
          <Link href="/income-tax-bands" className={linkClass}>
            income tax bands guide
          </Link>{" "}
          shows where the income lands.
        </p>
        <p className={bodyClass}>
          Before any of this, make sure you have found every pot
          you own — many people lose track of one from an old job.
          PensionHunter&apos;s{" "}
          <a
            href="https://pensionhunter.ai/pension-checker?partner=payrollcalc&utm_source=partner-payrollcalc&utm_medium=referral&utm_campaign=affiliate"
            className={linkClass}
            rel="sponsored nofollow"
          >
            pension checker
          </a>{" "}
          traces lost pensions; a found pot changes every figure
          on this page.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          How sensitive is the estimate to the assumed rate?
        </h2>
        <p className={bodyClass}>
          Because no UK provider publishes a fixed-term rate table, the
          assumed interest rate is the dial that decides how honest this
          calculator is. On the worked example — £75,000 used at 65, a
          10-year term, 50% maturity value — the model pays about £5,822
          a year at an assumed 3.5%, about £6,427 a year at 4.5%, and
          about £7,038 a year at 5.5%. That spread, over £1,200 a year
          between the cautious and optimistic assumptions, is the real
          shape of the answer before a provider quotes your own case:
          health, postcode, death benefits and provider margin all sit
          inside it. Use the calculator to choose the shape — term,
          maturity value, bridge date — then test that exact shape on
          the open market. A quote far below the 3.5% line deserves a
          second quote; a quote near the 5.5% line deserves a careful
          check that the death benefit and escalation basis really
          match what you asked for. The{" "}
          <Link href="/fixed-term-annuity-comparison" className={linkClass}>
            fixed term annuity comparison
          </Link>{" "}
          lays the same trade out term by term and maturity value by
          maturity value.
        </p>
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Death benefits, joint life and rising income: what this
          calculator does not price
        </h2>
        <p className={bodyClass}>
          This calculator prices one shape only: a level income for a
          fixed term plus a guaranteed maturity value. Three common
          options sit outside it, and each one lowers the starting
          income in a real quote. A death benefit decides what your
          family receives if you die during the term — remaining income,
          the maturity value, a lump sum, or a combination — so two
          quotes with different death benefits are different products,
          however close their incomes look. Joint-life cover continues
          income to a partner and is priced on both lives. Rising
          income starts lower and climbs, which only repays the early
          gap over a long term. None of that makes the options wrong; it
          makes like-for-like comparison essential. Price the lifetime
          side of those choices in the{" "}
          <Link href="/joint-life-annuity-calculator" className={linkClass}>
            joint life annuity calculator
          </Link>{" "}
          and the{" "}
          <Link href="/annuity-quote-calculator" className={linkClass}>
            annuity quote calculator
          </Link>
          , and check the dated lifetime rates behind them on the{" "}
          <Link href="/annuity-rate-table" className={linkClass}>
            annuity rate table
          </Link>
          .
        </p>
        <p className={bodyClass}>
          Two final checks before buying anything this calculator
          models. Never give up a Defined Benefit pension or a
          Guaranteed Annuity Rate written into an old policy for a
          fixed-term plan without regulated advice — those guarantees
          can be worth far more than any modelled figure. And match the
          term to a real date in your life: State Pension age, a planned
          lifetime purchase at an older age, or a health change that may
          qualify you for an enhanced rate. A term chosen only because
          its income column looked highest usually ends with the
          maturity value spent and the income stopped. Kept as a bridge
          with a job to do, a fixed term is a clean tool; used as the
          whole retirement plan, it leaves the longest risk — living a
          long time — entirely with you. The{" "}
          <Link href="/pension-drawdown-calculator" className={linkClass}>
            pension drawdown calculator
          </Link>{" "}
          shows the flexible alternative many buyers run alongside it.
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
          Run your own pot, term and maturity value in the
          calculator above, then put the same amount through the{" "}
          <Link href="/annuity-calculator" className={linkClass}>
            pension annuity calculator
          </Link>{" "}
          to see the lifetime income side by side — that single
          comparison, with your real numbers, is the decision this
          page exists to make clear. Term by term and maturity by
          maturity, the same trade is laid out in our{" "}
          <Link href="/fixed-term-annuity-comparison" className={linkClass}>
            fixed term annuity comparison
          </Link>
          , and the lifetime side sits in the{" "}
          <Link href="/annuity-rate-table" className={linkClass}>
            annuity rate table
          </Link>
          .
        </p>
      </section>

      <RelatedCalculators href="/fixed-term-annuity-calculator" />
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
