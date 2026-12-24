import type { Metadata } from "next";
import { pageMetadata } from "@/utils/metadata";
import Link from "next/link";
import {
  annuityRatePer100k,
  ANNUITY_RATE_ANCHORS,
} from "@/lib/annuity";
import { AppConfig } from "@/utils/AppConfig";
import SubscribeBox from "@/components/SubscribeBox";
import ReviewCard from "@/components/ReviewCard";
import ShareButtons from "@/components/ShareButtons";
import RelatedCalculators from "@/components/RelatedCalculators";
import RelatedGuides from "@/components/RelatedGuides";

export const metadata: Metadata = pageMetadata(
  "/annuity-rate-table",
  "Annuity Rate Table UK — December 2026 Rates by Age",
  "Annuity rates comparison UK, December 2026: comparing annuities by age, income per £100,000 at 55 to 75, single and joint life, from dated published best-buy tables.",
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

// The table is printed from the same anchored rates the annuity
// calculator runs, so the two can never disagree. Anchors:
// Hargreaves Lansdown best-buy examples generated 10 December 2026
// (age 60 £7,406, age 65 £8,176, age 70 £8,916 per £100,000, single
// life, level); MoneyHelper data correct at 14 December 2026 ranged
// £6,751 to £8,187 at 65; Retirement Line best standard rate at 65
// was £8,560 on 1 December 2026. Option columns apply the typical
// market relationships recorded in src/lib/annuity.ts.
const AGE_ROWS = ANNUITY_RATE_ANCHORS.map(({ age, per100k }) => ({
  age,
  singleLevel: per100k,
  jointLevel: annuityRatePer100k({
    age,
    jointLife: true,
    escalation: "level",
    guaranteeYears: 0,
  }),
  singleRising3: annuityRatePer100k({
    age,
    jointLife: false,
    escalation: "fixed3",
    guaranteeYears: 0,
  }),
  singleRpi: annuityRatePer100k({
    age,
    jointLife: false,
    escalation: "rpi",
    guaranteeYears: 0,
  }),
}));

const FAQS: { question: string; answer: string }[] = [
  {
    question: "What does an annuity rate comparison show in December 2026?",
    answer:
      "An annuity rate comparison in December 2026 shows a wide provider spread for the same person: MoneyHelper data correct at 14 December 2026 put single-life level income at 65 between £6,751 and £8,187 a year per £100,000, Hargreaves Lansdown best-buy examples generated 10 December 2026 put it at £8,176, and Retirement Line recorded £8,560 on 1 December 2026. Comparing like-for-like quotes is worth over £1,400 a year against the lowest quote in that range.",
  },
  {
    question: "Annuity rates comparison: single life or joint life at 65?",
    answer:
      "On this table, £100,000 at 65 buys about £8,176 a year single life and level, against about £7,604 a year joint life with 50% continuing to a partner. The joint-life income starts lower because it can pay for two lifetimes; if a partner has little pension of their own, that lower starting income is usually the safer comparison, not the worse one.",
  },
  {
    question: "What are current annuity rates in the UK?",
    answer:
      "In December 2026 a healthy 65-year-old buying a single-life, level annuity with £100,000 gets about £8,176 a year on Hargreaves Lansdown best-buy examples generated 10 December 2026. MoneyHelper data correct at 14 December 2026 put the provider range at 65 between £6,751 and £8,187 a year, and Retirement Line's best standard rate at 65 was £8,560 on 1 December 2026. That spread is why shopping the open market matters: the worst quote pays roughly a fifth less than the best for the same pot.",
  },
  {
    question: "How much annuity income does £100,000 buy at 65?",
    answer:
      "About £8,176 a year single life and level on December 2026 best-buy examples — but that is £100,000 actually used to buy the annuity. If the £100,000 is your whole pot and you take the usual 25% tax-free cash first, £75,000 buys the annuity and the income is about £6,132 a year, plus £25,000 tax-free in hand. Joint life, rising payments and guarantee periods all start lower, as the table above shows.",
  },
  {
    question: "Do annuity rates rise with age?",
    answer:
      "Yes, steeply. On this table the single-life level income per £100,000 rises from £7,217 at 55 to £7,406 at 60, £8,176 at 65, £8,916 at 70 and £10,699 at 75, because the provider expects to pay for fewer years. Waiting is not free money, though: every year waited is a year of income not received, and rates themselves move with gilt yields, so a later purchase can coincide with lower rates.",
  },
  {
    question: "What is the best annuity rate available?",
    answer:
      "The highest published standard figure found for December 2026 is Retirement Line's £8,560 a year per £100,000 at 65, recorded 1 December 2026, ahead of the £8,187 MoneyHelper best correct at 14 December and Hargreaves Lansdown's £8,176 generated 10 December. Enhanced annuities for smokers and people with health conditions pay more again — Hargreaves Lansdown's December examples put a smoker at £8,684 — which is why disclosing health honestly is worth money, not a risk.",
  },
  {
    question: "How much does a £100,000 annuity pay monthly in the UK?",
    answer:
      "About £681 a month at 65, single life and level, if the full £100,000 buys the annuity: £8,176 a year divided by 12, on Hargreaves Lansdown best-buy examples generated 10 December 2026. If £100,000 is your whole pot and you take 25% tax-free cash first, £75,000 buys about £6,132 a year, roughly £511 a month, plus £25,000 tax-free in hand. Joint life and rising payments start lower each month, as the table above shows.",
  },
  {
    question: "Is 7% a good annuity rate?",
    answer:
      "At 65 in December 2026, 7% is below the best standard rates: £8,176 a year per £100,000 is an 8.18% rate, Retirement Line recorded £8,560 (8.56%) on 1 December 2026, and even the bottom of the MoneyHelper range correct at 14 December 2026, £6,751, is 6.75%. So a 7% quote at 65 single life level is inside the market range but well under the top — shopping around is likely to beat it. At younger ages, or for joint life and rising payments, 7% can be strong, because those start lower by design.",
  },
  {
    question: "What is a good annuity rate at the moment?",
    answer:
      "In December 2026, a good standard rate at 65 is around £8,200 a year per £100,000 single life and level — roughly 8.2% — with the best published figure £8,560 from Retirement Line on 1 December 2026 and Hargreaves Lansdown examples at £8,176 generated 10 December. Judge any quote against those dated figures and against the MoneyHelper provider range of £6,751 to £8,187 correct at 14 December 2026: near the top of that range is good, near the bottom means keep shopping.",
  },
  {
    question: "How often do annuity rates change?",
    answer:
      "Constantly, because they are priced from gilt yields. The 15-year gilt yield was about 5.6% in late October 2026, which is why rates sit near their best levels in over a decade. A table like this one is a dated snapshot — December 2026, sources named — and a real quote is only fixed when a provider issues it, usually guaranteed for a limited window. This page is re-checked against published best-buy tables and re-anchored when it drifts.",
  },
  {
    question: "What is the best way to compare annuities?",
    answer:
      "Compare like-for-like, then compare the spread. Fix the shape first — same age, same pot after tax-free cash, single or joint life, level or rising, guarantee period, payment timing — because changing any one changes the income. Then collect open-market quotes for that exact shape and judge them against a dated benchmark: in December 2026 the MoneyHelper provider range at 65 was £6,751 to £8,187 a year per £100,000, correct at 14 December 2026. A quote near the bottom of that range is not a bad product, it is a bad price for the same product.",
  },
  {
    question: "Is it better to have one annuity or multiple annuities?",
    answer:
      "Often a split beats a single purchase. One annuity covering essential spending, with the rest in drawdown or a fixed term, keeps flexibility while guaranteeing the bills. Buying in stages also spreads timing risk: rates move with gilt yields, and a second purchase at an older age pays a higher rate and may qualify for an enhanced rate if health changes. The costs are complexity and smaller pots per purchase — some providers set minimums — so the split should match a real plan, not just a feeling of safety.",
  },
  {
    question: "What is the best annuity to buy right now?",
    answer:
      "There is no single best annuity, only a best quote for your shape. On dated December 2026 figures, the highest published standard rate at 65 was Retirement Line's £8,560 a year per £100,000 on 1 December 2026, with Hargreaves Lansdown best-buy examples at £8,176 generated 10 December. Enhanced annuities pay more for health conditions and smoking. The best buy for you is the highest like-for-like quote after disclosing health honestly — which is why the comparison matters more than any single name.",
  },
  {
    question: "How do you compare annuities in the UK?",
    answer:
      "Through the open market, not your pension provider's own offer. FCA data for 2024-25, reported by Which? in November 2025, shows 62% of buyers shopped around and bought from a new company, while 38% stayed with their provider. Use a comparison service or collect quotes directly, disclose health and lifestyle in full, keep the shape identical across quotes, and check what each service's panel includes — some comparison services do not quote fixed-term annuities at all. Postcode also moves quotes, so use your real one.",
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

export default function AnnuityRateTablePage() {
  return (
    <div className="space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <section className="space-y-3">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-4xl">
          Annuity Rate Table UK — December 2026
        </h1>
        <p className={bodyClass}>
          In December 2026, £100,000 buys a healthy 65-year-old
          about £8,176 a year for life, single life and level —
          Hargreaves Lansdown best-buy examples generated 10
          December 2026. MoneyHelper data correct at 14 December
          2026 ranged from £6,751 to £8,187 across providers. Put
          your own pot and age through our{" "}
          <Link href="/annuity-calculator" className={linkClass}>
            pension annuity calculator
          </Link>{" "}
          to turn this table into your income.
        </p>
        <p className={bodyClass}>
          PayrollCalc — UK Payroll Calculators — is a free library
          of UK pay, tax and pension calculators published by
          Muhammad Tauseef. This table is printed in full, with its
          sources and dates, because a rate you cannot check is a
          rate you cannot trust.
        </p>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          By Muhammad Tauseef, CEO, PayrollCalc · Rates verified 15
          December 2026 against the published tables named below.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Annuity rates by age: income per £100,000
        </h2>
        <p className={bodyClass}>
          Every figure is the starting yearly income for £100,000
          used to buy the annuity — after any tax-free cash has been
          taken. Single life pays only while you live; joint life
          continues at 50% to a spouse or partner; rising payments
          start lower and climb.
        </p>
        <div className={tableWrapClass}>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800">
                  <th className={thClass}>Age</th>
                  <th className={thClass}>Single life, level</th>
                  <th className={thClass}>Joint life, level</th>
                  <th className={thClass}>Single, rising 3% a year</th>
                  <th className={thClass}>Single, RPI-linked</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {AGE_ROWS.map((row) => (
                  <tr key={row.age}>
                    <td className={tdClass}>{row.age}</td>
                    <td className={tdClass}>{gbp.format(row.singleLevel)}</td>
                    <td className={tdClass}>{gbp.format(row.jointLevel)}</td>
                    <td className={tdClass}>
                      {gbp.format(row.singleRising3)}
                    </td>
                    <td className={tdClass}>{gbp.format(row.singleRpi)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <p className={bodyClass}>
          Two lessons hide in the columns. Age is the biggest lever
          you control: the same £100,000 pays roughly half as much
          again at 75 as at 55. And inflation protection is bought,
          not given — an RPI-linked annuity at 65 starts around
          £5,631 on Hargreaves Lansdown&apos;s December examples,
          roughly a third below the level income, in exchange for
          rising with prices. Our{" "}
          <Link href="/uk-inflation-calculator" className={linkClass}>
            UK inflation calculator
          </Link>{" "}
          shows what a level income loses over 20 years, which is
          the other side of that choice.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          What the December 2026 sources actually say
        </h2>
        <p className={bodyClass}>
          Three published tables anchor this page, and they agree
          closely. Hargreaves Lansdown best-buy examples generated
          10 December 2026: £7,406 a year per £100,000 at 60,
          £8,176 at 65 and £8,916 at 70, single life and level, with
          joint life at £7,616, RPI-linked at £5,631 and a smoker
          rate of £8,684 at 65. MoneyHelper data, correct at 14
          December 2026 and reported by Which?, put the provider
          range at 65 between £6,751 and £8,187. Retirement
          Line&apos;s best standard rate at 65 was £8,560 on 1
          December 2026. The table above sits on the Hargreaves
          Lansdown line — near the top of the MoneyHelper range,
          deliberately not the single best quote in the market,
          because most buyers land inside the range rather than on
          its best line.
        </p>
        <p className={bodyClass}>
          That provider spread is the most valuable number on this
          page. Between £6,751 and £8,187 is over £1,400 a year,
          every year, for the same pot and the same person — the
          difference between accepting a pension provider&apos;s own
          offer and shopping the open market. Our{" "}
          <Link
            href="/blog/pension-annuity-comparison-uk"
            className={linkClass}
          >
            pension annuity comparison guide
          </Link>{" "}
          walks through how to collect competing quotes properly,
          and the{" "}
          <Link href="/annuity-quote-calculator" className={linkClass}>
            annuity quote calculator
          </Link>{" "}
          estimates your quote after tax, including a health uplift.
        </p>
      </section>


      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Comparing annuities: annuity rates comparison in one place
        </h2>
        <p className={bodyClass}>
          This page is our annuity rates comparison hub — the one
          place comparative annuity rates are gathered, dated and
          kept apart by source, so “comparing annuities” starts
          from checkable numbers rather than a sales headline.
          Three different figures get confused in almost every
          comparison. An <strong>average</strong> rate — Legal
          &amp; General put the average at 7.45% on 14 December
          2026, on an average premium of £70,000 at average age
          65 — describes what buyers actually got, across every
          shape of annuity. A <strong>best-buy</strong> rate —
          £8,176 a year per £100,000 at 65 on Hargreaves Lansdown
          examples generated 10 December 2026, £8,560 from
          Retirement Line on 1 December — is the top of the
          standard market for one exact shape. An{" "}
          <strong>enhanced</strong> rate pays more again for
          health conditions and smoking; Which? quotes in June
          2025 found enhanced annuities paying 6% to 15% more
          than standard. Comparing an average against a best-buy
          against an enhanced quote is how buyers mislead
          themselves.
        </p>
        <p className={bodyClass}>
          The like-for-like checklist, before any rate: age and
          pot after tax-free cash; single or joint life, and the
          survivor percentage; level, fixed-rising or RPI-linked;
          guarantee period or value protection; payment timing;
          health and lifestyle disclosed in full; real postcode —
          providers price by postcode, and published comparisons
          show several percent between areas. Hold all of that
          still and the provider spread is pure price: £6,751 to
          £8,187 a year per £100,000 at 65 in the MoneyHelper
          range correct at 14 December 2026, over £1,400 a year
          for the identical product. Our{" "}
          <Link
            href="/blog/pension-annuity-comparison-uk"
            className={linkClass}
          >
            pension annuity comparison guide
          </Link>{" "}
          is the step-by-step companion to this hub, the{" "}
          <Link href="/fixed-term-annuity-comparison" className={linkClass}>
            fixed term annuity comparison
          </Link>{" "}
          covers guaranteed income for a set term with money back,
          and the{" "}
          <Link href="/joint-life-annuity-calculator" className={linkClass}>
            joint life annuity calculator
          </Link>{" "}
          prices the survivor options in the table above on your
          own pot.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Annuity rate history: how the best rate has moved
        </h2>
        <p className={bodyClass}>
          Annuity rates are not fixed prices; they move with gilt
          yields, sometimes week to week. This is the dated record
          behind the table above — every figure is the yearly
          income per £100,000 for a healthy 65-year-old, single
          life and level, from the named published table on the
          named date. Keep the sources apart: each row is only
          comparable with rows from the same source, because
          payment timing and postcode basis differ.
        </p>
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
          Hargreaves Lansdown best-buy examples (paid monthly in
          advance)
        </h3>
        <div className={tableWrapClass}>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800">
                  <th className={thClass}>Date generated</th>
                  <th className={thClass}>
                    Best income per £100,000 at 65
                  </th>
                  <th className={thClass}>Move since previous row</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                <tr>
                  <td className={tdClass}>10 September 2026</td>
                  <td className={tdClass}>£8,081</td>
                  <td className={tdClass}>—</td>
                </tr>
                <tr>
                  <td className={tdClass}>5 November 2026</td>
                  <td className={tdClass}>£8,209</td>
                  <td className={tdClass}>Up £128</td>
                </tr>
                <tr>
                  <td className={tdClass}>19 November 2026</td>
                  <td className={tdClass}>£8,167</td>
                  <td className={tdClass}>Down £42</td>
                </tr>
                <tr>
                  <td className={tdClass}>10 December 2026</td>
                  <td className={tdClass}>£8,176</td>
                  <td className={tdClass}>Up £9</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
          MoneyHelper provider range via Which? (CB23 postcode, paid
          annually in arrears)
        </h3>
        <div className={tableWrapClass}>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800">
                  <th className={thClass}>Data correct at</th>
                  <th className={thClass}>Lowest quote at 65</th>
                  <th className={thClass}>Best quote at 65</th>
                  <th className={thClass}>Spread</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                <tr>
                  <td className={tdClass}>24 November 2026</td>
                  <td className={tdClass}>£6,704</td>
                  <td className={tdClass}>£8,151</td>
                  <td className={tdClass}>£1,447</td>
                </tr>
                <tr>
                  <td className={tdClass}>7 December 2026</td>
                  <td className={tdClass}>£6,723</td>
                  <td className={tdClass}>£8,187</td>
                  <td className={tdClass}>£1,464</td>
                </tr>
                <tr>
                  <td className={tdClass}>14 December 2026</td>
                  <td className={tdClass}>£6,751</td>
                  <td className={tdClass}>£8,187</td>
                  <td className={tdClass}>£1,436</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
          Retirement Line best standard rate at 65 (broker search,
          separate basis)
        </h3>
        <div className={tableWrapClass}>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800">
                  <th className={thClass}>Date</th>
                  <th className={thClass}>
                    Best income per £100,000 at 65
                  </th>
                  <th className={thClass}>Move since previous row</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                <tr>
                  <td className={tdClass}>12 November 2026</td>
                  <td className={tdClass}>£8,520</td>
                  <td className={tdClass}>—</td>
                </tr>
                <tr>
                  <td className={tdClass}>1 December 2026</td>
                  <td className={tdClass}>£8,560</td>
                  <td className={tdClass}>Up £40</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
        <p className={bodyClass}>
          What the record says, plainly: rates climbed into early
          November, peaked around £8,200 on the Hargreaves Lansdown
          line, and have sat broadly flat since — the best
          MoneyHelper quote has held at £8,187 across the 7 and 14
          December snapshots while the lowest quote edged up, so
          the reward for shopping around is still over £1,400 a
          year but no longer widening. Retirement Line&apos;s broker
          best sits above the MoneyHelper range on both its dates;
          that is a different search on a different basis, not proof
          the range above is wrong, and the two should not be
          averaged.
        </p>
        <p className={bodyClass}>
          Cite this page as: UK Payroll Calculators, “Annuity Rate
          Table UK — December 2026”,
          payrollcalc.co.uk/annuity-rate-table, rates as dated in
          the tables above. History last updated 16 December 2026.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Reading the table without fooling yourself
        </h2>
        <p className={bodyClass}>
          First, the £100,000 is the amount annuitised, not the
          whole pot. Take the usual 25% tax-free cash from a
          £100,000 pot and £75,000 buys the annuity: about £6,132 a
          year at 65 on these rates, with £25,000 tax-free in hand.
          Tax-free cash is capped across all your pensions by the
          £268,275 Lump Sum Allowance, and annuity income is taxed
          as earnings — the{" "}
          <Link href="/income-tax-bands" className={linkClass}>
            income tax bands guide
          </Link>{" "}
          shows where it lands.
        </p>
        <p className={bodyClass}>
          Second, health pays. Enhanced annuities price in smoking,
          medication, weight and diagnosed conditions, and the
          December smoker example above — £8,684 against £8,176
          standard — is only the mildest version. Third, this table
          is lifetime income only. If locking in for life feels
          final, the{" "}
          <Link href="/fixed-term-annuity-comparison" className={linkClass}>
            fixed term annuity comparison
          </Link>{" "}
          sets guaranteed income for a set term, with money back at
          the end, against these lifetime rates; and the{" "}
          <Link href="/pension-drawdown-calculator" className={linkClass}>
            pension drawdown calculator
          </Link>{" "}
          shows the flexible, unguaranteed alternative. Care fees
          are a different product again, priced on the{" "}
          <Link
            href="/immediate-needs-annuity-calculator"
            className={linkClass}
          >
            immediate needs annuity calculator
          </Link>
          .
        </p>
        <p className={bodyClass}>
          Finally, make sure the pot is complete before pricing it.
          PensionHunter&apos;s{" "}
          <a
            href="https://pensionhunter.ai/pension-checker?partner=payrollcalc&utm_source=partner-payrollcalc&utm_medium=referral&utm_campaign=affiliate"
            className={linkClass}
            rel="sponsored nofollow"
          >
            pension checker
          </a>{" "}
          traces lost pensions from old jobs — a found pot moves you
          to a different row of this table. Still contributing? The{" "}
          <Link href="/salary-sacrifice-calculator" className={linkClass}>
            salary sacrifice calculator
          </Link>{" "}
          shows how much extra pot a sacrificed salary builds before
          any rate on this page applies to you.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Rate percentage or income in pounds — the same number, two
          costumes
        </h2>
        <p className={bodyClass}>
          An annuity “rate” is just the yearly income divided by
          the amount used to buy it. £8,176 a year per £100,000
          is an 8.18% rate; £5,631 RPI-linked is 5.63%. The
          percentage is useful for comparing quotes on different pot
          sizes, but it is not interest, and it is not a return on
          money you still own — the pot is exchanged for the income.
          A higher percentage at an older age is not a better deal,
          only a shorter expected payment period. Always convert
          back to pounds a month on your real pot before deciding:
          the{" "}
          <Link href="/annuity-calculator" className={linkClass}>
            pension annuity calculator
          </Link>{" "}
          does that conversion with tax-free cash included.
        </p>
        <p className={bodyClass}>
          Joint-life RPI-linked rates are the figure buyers most
          often cannot find, because published tables usually show
          one option at a time. Both options cost income: joint
          life at 65 starts at £7,616 level and single-life
          RPI-linked at £5,631, on Hargreaves Lansdown examples
          generated 10 December 2026. Combined, joint life with
          RPI rises starts lower still — applying this page&apos;s
          published option factors to the £8,176 anchor gives an
          estimate around £5,170 a year per £100,000 at 65,
          rising with inflation and continuing at 50% to a partner.
          That combined figure is an estimate from stated factors,
          not a published quote, because no December 2026 table
          prints it; a provider quote is the only exact number. The{" "}
          <Link href="/annuity-quote-calculator" className={linkClass}>
            annuity quote calculator
          </Link>{" "}
          models joint and rising options together on your pot.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          What happens if you die soon after buying an annuity?
        </h2>
        <p className={bodyClass}>
          With a plain single-life annuity and no guarantee, payments stop
          when you die and nothing is returned — that is the trade behind
          the highest starting income in the table above. A guaranteed
          period, commonly 5 or 10 years, keeps payments going to your
          estate or a nominated person until that period ends. Value
          protection goes further and returns the difference if you die
          before receiving back the amount used to buy the annuity, less
          any tax due. Both features are bought out of starting income, so
          the honest test is three quotes on the same basis: no guarantee,
          a 10-year guarantee, and value protection. If the guarantee
          costs only a small slice of income, many buyers take it for
          peace of mind; if it costs a large slice, ask who the money is
          really for. A partner who depends on the income usually needs
          joint-life cover more than a guarantee period, because joint
          life protects a person while a guarantee protects an estate.
          Our{" "}
          <Link href="/joint-life-annuity-calculator" className={linkClass}>
            joint life annuity calculator
          </Link>{" "}
          shows what 50%, 66% and 100% partner cover do to the starting
          income before you pay for both protections together.
        </p>
        <p className={bodyClass}>
          Two warnings sit above every rate on this page. First, never
          give up a Defined Benefit pension or a Guaranteed Annuity Rate
          inside an old pension policy for a rate in this table without
          regulated advice — a guaranteed rate written into a policy from
          decades ago can pay far more than any December 2026 best-buy
          figure. Second, a table rate is not a quote: a provider quote
          is only fixed when issued, usually guaranteed for a limited
          window, and it moves with your postcode, health answers and the
          exact options chosen. Collect quotes on one fixed basis, check
          the guarantee expiry date on each, and judge them against the
          dated range above rather than against a headline. The{" "}
          <Link href="/annuity-quote-calculator" className={linkClass}>
            annuity quote calculator
          </Link>{" "}
          estimates your own figure after tax, and the{" "}
          <Link href="/fixed-term-annuity-calculator" className={linkClass}>
            fixed term annuity calculator
          </Link>{" "}
          shows the route that keeps a second decision open instead of
          locking in for life today.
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
          Find your age in the table, then put your real pot through
          the{" "}
          <Link href="/annuity-calculator" className={linkClass}>
            pension annuity calculator
          </Link>{" "}
          — it is the next page, and it converts these rates into
          your monthly income after tax-free cash.
        </p>
      </section>

      <RelatedCalculators href="/annuity-rate-table" />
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
