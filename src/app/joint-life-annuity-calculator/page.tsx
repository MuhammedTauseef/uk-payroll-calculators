import type { Metadata } from "next";
import { pageMetadata } from "@/utils/metadata";
import Link from "next/link";
import JointLifeAnnuityCalculator from "@/components/JointLifeAnnuityCalculator";
import {
  calculateAnnuityQuote,
  ANNUITY_QUOTE_RATES_DATE,
  type SurvivorPercent,
} from "@/lib/annuity-quote";
import { AppConfig } from "@/utils/AppConfig";
import SubscribeBox from "@/components/SubscribeBox";
import ReviewCard from "@/components/ReviewCard";
import ShareButtons from "@/components/ShareButtons";
import RelatedCalculators from "@/components/RelatedCalculators";
import RelatedGuides from "@/components/RelatedGuides";

export const metadata: Metadata = pageMetadata(
  "/joint-life-annuity-calculator",
  "Joint Life Annuity Calculator UK — 50%, 66% or 100% to a Partner",
  "UK joint life annuity calculator: what a pension pot pays while you are alive and what 50%, 66% or 100% survivor income continues to your partner, priced from dated published best-buy rates.",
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

// Worked examples — computed by the same engine the calculator
// runs (Hargreaves Lansdown best-buy table, 26 November 2026), so
// the page can never disagree with itself. Whole £100,000 used to
// buy the annuity, level payments, no guarantee, partner three
// years younger — the published table's own basis.
function example(age: number, survivor: SurvivorPercent | "single") {
  return calculateAnnuityQuote({
    pot: 100000,
    taxFreePercent: 0,
    age,
    lifeType: survivor === "single" ? "single" : "joint",
    partnerAge: age - 3,
    survivorPercent: survivor === "single" ? 50 : survivor,
    escalation: "level",
    guaranteeYears: 0,
    enhanced: false,
    inflationPercent: 3,
    statePensionAnnual: 0,
    otherIncomeAnnual: 0,
    taxRegion: "rUK",
  });
}
const single65 = example(65, "single");
const joint50at65 = example(65, 50);
const joint66at65 = example(65, 66);
const joint100at65 = example(65, 100);

const FAQS: { question: string; answer: string }[] = [
  {
    question: "How much does a joint life annuity pay?",
    answer:
      "On Hargreaves Lansdown's published best-buy rates of 26 November 2026, £100,000 used in full at 65 (partner aged 62, level payments, no guarantee) pays £7,617 a year with 50% continuing to the survivor, against £8,177 a year single life. The 66% and 100% options are not published in that table; priced from its own 50% step, as this calculator does and labels an estimate, they pay about £7,438 and £7,057 a year on the same basis. Take 25% tax-free cash first and only £75,000 buys the annuity, so each figure falls by a quarter.",
  },
  {
    question: "What are the disadvantages of a joint life annuity?",
    answer:
      "The income while you are both alive is lower than a single-life annuity on the same pot — at 65, about £560 a year less per £100,000 for the 50% option on the published rates used here — and if your partner dies before you, that lower income is what you keep, with nothing extra to show for the protection bought. Like every annuity, the decision is normally irreversible once bought, the pot cannot be taken back, and a level income loses buying power to inflation over a long retirement. The protection is also only as good as the share chosen: 50% of the annuity may not cover a survivor's bills if this pension is the household's main income.",
  },
  {
    question: "What percentage is a joint life annuity?",
    answer:
      "The percentage is the share of your annuity income that continues to your spouse or partner after your death, for the rest of their life. The usual choices are 50% (half), 66% (two-thirds) and 100% (the full income). You choose it when you buy and it cannot normally be changed later. A bigger percentage means a lower income while you are alive, because the insurer expects to pay more, for longer: on the rates used here at 65, moving from 50% to 100% costs roughly a further £560 a year per £100,000 of starting income.",
  },
  {
    question:
      "What is the difference between single life and joint life annuities?",
    answer:
      "A single-life annuity pays you, and only you: the highest starting income, and it stops at your death whenever that comes. A joint-life annuity pays a lower income while you are alive and then continues a chosen share — 50%, 66% or 100% — to your partner for the rest of their life. On £100,000 at 65 in the published table used here, single life pays £8,177 a year and joint life with 50% to a partner pays £7,617: the £560 a year difference is the price of the survivor income. Single life suits someone with no partner to protect, or a partner with enough pension of their own; joint life suits a household that would struggle on one income.",
  },
  {
    question: "Who can be the second person on a joint life annuity?",
    answer:
      "Usually your spouse or civil partner, named when you buy — some providers also offer an 'any spouse' basis, covering whoever you are married to when you die, at a lower income. An unmarried partner can often be covered as a financial dependant, but they may have to prove they were financially dependent on you, and the provider's terms decide. A child can sometimes be named where the provider allows it, though a large age gap can make providers refuse or price it steeply. Both people's age and health feed the quote, so a partner in poor health can raise the income, not just lower it.",
  },
  {
    question: "How long a guarantee period can I add to a joint life annuity?",
    answer:
      "This calculator offers the common 0, 5 and 10 year guarantees — payments continue for at least that long even if both of you die early. Some providers sell much longer guarantees, up to 30 years, which protect more of the pot for the family but cut the starting income further. A guarantee and a survivor share solve different problems: the guarantee pays for a fixed term whoever is alive, the survivor share pays your partner for life. Many couples price both before deciding.",
  },
  {
    question: "Can I add joint life to an annuity later?",
    answer:
      "No — the survivor share is set when the annuity is bought and cannot be added or increased afterwards, which is why the choice matters even for couples who feel the partner will be fine. If you already hold a single-life annuity, the options are limited to what was bought at the start, such as any guarantee period. The time to price 50%, 66% and 100% against each other is before purchase, which is what the calculator above is for.",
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
  name: "Joint Life Annuity Calculator UK",
  url: `${AppConfig.siteUrl}/joint-life-annuity-calculator`,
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

export default function JointLifeAnnuityCalculatorPage() {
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
          Joint Life Annuity Calculator UK
        </h1>
        {/* Answer-first intro. */}
        <p className={bodyClass}>
          On published best-buy rates of {ANNUITY_QUOTE_RATES_DATE},{" "}
          £100,000 used in full at 65 (partner aged 62) pays{" "}
          {gbp.format(joint50at65.annualIncome)} a year with 50%
          continuing to your partner after your death, against{" "}
          {gbp.format(single65.annualIncome)} a year single life —
          the partner protection costs about{" "}
          {gbp.format(single65.annualIncome - joint50at65.annualIncome)}{" "}
          a year. This calculator prices 50%, 66% and 100% survivor
          shares for your own pot and ages.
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
          By Muhammad Tauseef, CEO, PayrollCalc · Rates: Hargreaves
          Lansdown best-buy annuity table, {ANNUITY_QUOTE_RATES_DATE},
          as printed in the methodology section below.
        </p>
      </section>

      <JointLifeAnnuityCalculator />

      <p className="max-w-2xl text-sm leading-relaxed text-slate-500 dark:text-slate-400">
        No email, no sign-up: this calculator runs entirely in your
        browser. Enter your pot, both ages and the survivor share
        above and the estimate appears on this page — nothing asks
        for your email address or an account before you can use it.
      </p>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          What does a joint life annuity pay at each age?
        </h2>
        <p className={bodyClass}>
          The table below is priced from the same published table
          the calculator runs — Hargreaves Lansdown&apos;s best-buy
          rates of {ANNUITY_QUOTE_RATES_DATE} — for £100,000 used in
          full, level payments, no guarantee period, and a partner
          three years younger, which is the published table&apos;s
          own basis. The 50% column is the published rate. No
          provider publishes 66% or 100% in that table, so those
          columns are derived from the table&apos;s own 50% step
          and are estimates, labelled as such wherever they appear.
        </p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Age at purchase</th>
                <th className={thClass}>Single life</th>
                <th className={thClass}>Joint life, 50% to partner</th>
                <th className={thClass}>
                  Joint life, 66% to partner (estimate)
                </th>
                <th className={thClass}>
                  Joint life, 100% to partner (estimate)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {[55, 60, 65, 70, 75].map((age) => (
                <tr key={age}>
                  <td
                    className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}
                  >
                    {age}
                  </td>
                  <td className={tdClass}>
                    {gbp.format(example(age, "single").annualIncome)}
                  </td>
                  <td className={tdClass}>
                    {gbp.format(example(age, 50).annualIncome)}
                  </td>
                  <td className={tdClass}>
                    {gbp.format(example(age, 66).annualIncome)}
                  </td>
                  <td className={tdClass}>
                    {gbp.format(example(age, 100).annualIncome)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={bodyClass}>
          Read the 65 row as the trade in full:{" "}
          {gbp.format(single65.annualIncome)} a year single life,{" "}
          {gbp.format(joint50at65.annualIncome)} with half
          continuing, about {gbp.format(joint66at65.annualIncome)}{" "}
          with two-thirds continuing and about{" "}
          {gbp.format(joint100at65.annualIncome)} with the full
          income continuing. Each step of protection is bought with
          starting income, and the steps get dearer at older ages,
          because the survivor income is more likely to be paid and
          paid for longer. The wider rate picture — rising
          payments, guarantee periods, enhanced rates — is printed
          on the{" "}
          <Link href="/annuity-rate-table" className={linkClass}>
            annuity rate table
          </Link>
          .
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Single life or joint life — which one fits your household?
        </h2>
        <p className={bodyClass}>
          Start from the survivor&apos;s budget, not from the
          headline rate. Add up what your partner would still
          receive without this annuity — their own State Pension
          and any pension of their own, remembering that a partner
          may also inherit some State Pension and that defined
          benefit pensions usually pay a spouse&apos;s pension of
          their own — and set it against the bills that do not halve
          when one of you dies: housing, council tax, heating,
          insurance. The gap, if there is one, is what the survivor
          share has to fill, and it is often smaller than couples
          fear — or, where this pot is the household&apos;s main
          private income, larger than the default 50% covers.
        </p>
        <p className={bodyClass}>
          <strong>Joint life earns its cost</strong> when this
          annuity is a main income and your partner has little
          pension of their own, is younger than you, or is in
          better health — the survivor income is then likely to be
          paid, and paid for a long time.{" "}
          <strong>Single life can be the honest choice</strong>{" "}
          when your partner has a good pension of their own, when
          there is no partner to protect, or when a guarantee
          period or value protection already covers the early-death
          years you are worried about. What does not work is
          drifting into single life because the first quote showed
          the biggest number: the survivor share cannot be added
          later, at any price. The{" "}
          <Link href="/annuity-calculator" className={linkClass}>
            lump sum annuity calculator
          </Link>{" "}
          prices the single-life side on the same pot, and our{" "}
          <Link
            href="/blog/pension-annuity-comparison-uk"
            className={linkClass}
          >
            pension annuity comparison
          </Link>{" "}
          walks through providers and options side by side.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          What are the disadvantages of a joint life annuity?
        </h2>
        <p className={bodyClass}>
          <strong>The starting income is lower, for certain.</strong>{" "}
          The protection is paid for every year you are both alive,
          whether or not it is ever used. If your partner dies
          first, you keep the lower joint-life income for the rest
          of your life — the mirror image of the outcome the
          product exists for, and the one couples should look at
          squarely before buying.
        </p>
        <p className={bodyClass}>
          <strong>It cannot be changed.</strong> The survivor
          percentage, the escalation and the guarantee are fixed at
          purchase. A couple who later divorce, or whose
          circumstances change, generally cannot unwind a joint
          life annuity or redirect the survivor income.
        </p>
        <p className={bodyClass}>
          <strong>Half may not be enough.</strong> The default 50%
          share is a market convention, not a needs calculation. If
          this annuity pays the mortgage or rent, a survivor on
          half of it plus one State Pension can still face a
          shortfall — which is why this calculator prices 66% and
          100% alongside the default, and why the survivor&apos;s
          budget, worked out above, should choose the percentage.
        </p>
        <p className={bodyClass}>
          The alternatives, named factually. A{" "}
          <strong>single-life annuity with a guarantee period</strong>{" "}
          keeps paying your estate for 5 or 10 years if you die
          early, but pays a partner nothing for life beyond that.{" "}
          <strong>Drawdown</strong> keeps the pot invested and
          inheritable, so a partner can keep drawing from it, but
          the income is not guaranteed and a bad run of returns can
          shrink the pot. A{" "}
          <strong>fixed term annuity</strong> guarantees income for
          a set number of years with a maturity value at the end —
          see the{" "}
          <Link
            href="/fixed-term-annuity-comparison"
            className={linkClass}
          >
            fixed term annuity comparison
          </Link>{" "}
          — but it does not promise a partner an income for life.
          Only joint life does that, which is the whole case for
          its lower starting income.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          How does this calculator work — and what can it not do?
        </h2>
        <p className={bodyClass}>
          Every figure is priced from one published source:
          Hargreaves Lansdown&apos;s best-buy annuity table of{" "}
          {ANNUITY_QUOTE_RATES_DATE} — yearly income per £100,000,
          paid monthly in advance, average postcode, joint life
          assuming a partner three years younger. The published
          single-life and joint-life 50% rows are used exactly as
          printed, with ages between the published points (55–75)
          interpolated in a straight line. A partner who is not
          three years younger shifts the lookup along the
          table&apos;s own age slope, and the calculator says so
          when it does it. Escalation and guarantee options are
          priced by chaining the table&apos;s own differentials, so
          every published cell is reproduced exactly.
        </p>
        <p className={bodyClass}>
          Two options have no published row and are derived, then
          labelled estimates wherever they appear: the 66% and 100%
          survivor shares, priced by scaling the percentage cost of
          the published 50% joint-life step at the same age (100%
          doubles that cost; 66% applies 1.32 times it), and the
          10-year guarantee, priced by doubling the published
          5-year guarantee&apos;s cost. Tax-free cash comes off
          first — up to 25% of the pot, capped by the £268,275 Lump
          Sum Allowance — and only the remainder buys income.
        </p>
        <p className={bodyClass}>
          The limitations, plainly: this is an estimating tool, not
          a quote and not financial advice. A real joint life quote
          is priced on both partners — ages, health, postcode,
          smoking, medical conditions — and an enhanced annuity for
          a buyer in poor health can pay considerably more than
          these standard rates. Annuity income is taxed as income
          in the hands of whoever receives it, so the survivor
          income is taxed on your partner, not on you. Shop the
          open market before buying: the spread between providers
          on identical options is regularly more than £1,000 a year
          per £100,000, every year, for two lifetimes.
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

      <RelatedCalculators href="/joint-life-annuity-calculator" />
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
