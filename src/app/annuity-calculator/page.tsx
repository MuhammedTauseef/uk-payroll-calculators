import type { Metadata } from "next";
import { pageMetadata } from "@/utils/metadata";
import Link from "next/link";
import AnnuityCalculator from "@/components/AnnuityCalculator";
import {
  annuityRatePer100k,
  calculateAnnuity,
  ANNUITY_RATE_ANCHORS,
  LUMP_SUM_ALLOWANCE,
} from "@/lib/annuity";
import { AppConfig } from "@/utils/AppConfig";
import SubscribeBox from "@/components/SubscribeBox";
import ReviewCard from "@/components/ReviewCard";
import ShareButtons from "@/components/ShareButtons";
import RelatedCalculators from "@/components/RelatedCalculators";
import RelatedGuides from "@/components/RelatedGuides";

export const metadata: Metadata = pageMetadata(
  "/annuity-calculator",
  "Lump Sum Annuity Calculator UK — Pension Annuity Rates",
  "UK lump sum annuity calculator with the full rate table printed: what a £50,000 or £100,000 pension lump sum pays a year at 55–75, single or joint life, level or rising, after tax-free cash.",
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
function potExample(pot: number) {
  return calculateAnnuity({
    pot,
    taxFreePercent: 25,
    age: 65,
    jointLife: false,
    escalation: "level",
    guaranteeYears: 0,
  });
}
const POT_ROWS = [40000, 50000, 60000, 100000, 150000, 200000, 300000].map(
  (pot) => ({
    pot,
    result: potExample(pot),
  }),
);

const exHeadline = calculateAnnuity({
  pot: 100000,
  taxFreePercent: 0,
  age: 65,
  jointLife: false,
  escalation: "level",
  guaranteeYears: 0,
});
const exAfterCash = potExample(100000);

// Larger pots on the headline basis — exactly the same basis as
// the £100,000 headline example (exHeadline): the whole pot
// annuitised with NO tax-free cash taken, age 65, single life,
// level payments, no guarantee period. Computed by the same
// engine, so these rows scale the headline £8,100 per £100,000.
const LARGE_POT_ROWS = [
  200000, 300000, 400000, 500000, 600000, 750000, 1000000,
].map(
  (pot) => ({
    pot,
    result: calculateAnnuity({
      pot,
      taxFreePercent: 0,
      age: 65,
      jointLife: false,
      escalation: "level",
      guaranteeYears: 0,
    }),
  }),
);

// Level vs 3%-escalating crossover at 65, worked from the same rates
// the calculator uses: the year the rising payment first passes the
// level payment, and the year the total received catches up.
const rateLevel65 = annuityRatePer100k({
  age: 65,
  jointLife: false,
  escalation: "level",
  guaranteeYears: 0,
});
const rateEsc65 = annuityRatePer100k({
  age: 65,
  jointLife: false,
  escalation: "fixed3",
  guaranteeYears: 0,
});
function escalationCrossover() {
  let cumLevel = 0;
  let cumEsc = 0;
  let paymentYear = 0;
  let totalYear = 0;
  for (let n = 1; n <= 40; n++) {
    const payment = rateEsc65 * Math.pow(1.03, n - 1);
    cumLevel += rateLevel65;
    cumEsc += payment;
    if (!paymentYear && payment >= rateLevel65) paymentYear = n;
    if (!totalYear && cumEsc >= cumLevel) totalYear = n;
  }
  return { paymentYear, totalYear };
}
const crossover = escalationCrossover();
// What a level £8,100 a year is worth in today's money after 20
// years of 3% inflation.
const eroded20 = Math.round(rateLevel65 / Math.pow(1.03, 20));

// Tax illustration (2026/27, England/Wales/NI rates): the headline
// annuity on top of the full new State Pension (£12,547.60 a year).
const STATE_PENSION_ANNUAL = 12547.6;
const PERSONAL_ALLOWANCE = 12570;
const taxOnHeadlinePlusState = Math.round(
  Math.max(0, exHeadline.annualIncome + STATE_PENSION_ANNUAL - PERSONAL_ALLOWANCE) *
    0.2,
);

const FAQS: { question: string; answer: string }[] = [
  {
    question: "How much does a £100,000 annuity pay?",
    answer:
      "On typical December 2026 market rates, about £8,176 a year for a healthy 65-year-old buying a single-life, level annuity with no guarantee period — £681 a month. The best quote in the Which? best-buy table (MoneyHelper figures, correct at 14 December 2026) was £8,187 and the best open-market rate published by Retirement Line on 1 December 2026 was £8,560, so a personal quote can be higher — or lower, if you take your own provider's first offer. Take the usual 25% tax-free cash first and £75,000 is left, buying about £6,132 a year.",
  },
  {
    question: "Can I take 25% tax-free cash and buy an annuity with the rest?",
    answer:
      "Yes — that is the usual order, and it is how this calculator works. The tax-free cash (normally up to 25% of the pot, and capped across all your pensions by the £268,275 Lump Sum Allowance) comes off first, and only the remainder buys the annuity. On a £100,000 pot that means £25,000 of tax-free cash and an annuity bought with £75,000, paying about £6,075 a year at 65 on the rates used here. Taking the cash always reduces the income, so the real choice is a bigger lump sum now against a bigger guaranteed income for life.",
  },
  {
    question: "Annuity or drawdown — which is better?",
    answer:
      "They do different jobs. An annuity swaps the pot for a guaranteed income for life: it can never run out and never falls with the stock market, but it usually dies with you (or your spouse, on a joint-life policy) and cannot be changed later. Drawdown keeps the money invested and flexible — you choose what to take and what is left can be passed on — but the income is not guaranteed and a bad run of returns can shrink the pot. Many people mix the two: an annuity for the essential bills, drawdown for the rest. This calculator estimates the annuity side; the drawdown calculator on this site models the other side.",
  },
  {
    question: "Can my wife inherit my annuity?",
    answer:
      "Only if you buy that protection at the start — it cannot be added later. A single-life annuity stops at your death, whenever that is, and your wife or partner gets nothing more from it. A joint-life annuity keeps paying a chosen share of the income to your spouse or partner for the rest of their life: on the rates used here, a 50% joint-life annuity at 65 pays about £7,604 a year per £100,000 while you are alive — about £572 a year less than the single-life rate — and half of it, about £3,802 a year, continues to your partner after your death. A guarantee period or value protection can pass something on too, but only joint life pays a partner an income for life.",
  },
  {
    question: "What is an enhanced annuity?",
    answer:
      "An annuity that pays more because the buyer's life expectancy is shorter — for example because of a medical condition, or because they smoke or have high blood pressure. Providers ask health and lifestyle questions when they quote, and an honest, complete answer can raise the income substantially above the standard rate; published smoker tables pay up to roughly a quarter more at older ages. The rates in this calculator assume good health, so treat the result as the standard-rate estimate. Also check your pension paperwork for a guaranteed annuity rate (GAR) before you move any pot: some older pensions promise a rate well above today's market, and it is usually lost if you transfer away.",
  },
];

const LUMP_SUM_FAQS: { question: string; answer: string }[] = [
  {
    question: "What is a lump sum annuity?",
    answer:
      "A lump sum annuity is what most people simply call an annuity: you hand an insurer one lump sum — usually your pension pot, after taking any tax-free cash — and it pays you a guaranteed income for the rest of your life. The lump sum is the purchase price, not a balance you draw from: once bought, the income is fixed by the options chosen (single or joint life, level or rising, guarantee period) and cannot normally be changed or cashed in. This calculator works exactly that way — enter the lump sum and it estimates the income it buys.",
  },
  {
    question: "How do you calculate a lump sum annuity?",
    answer:
      "Divide the lump sum by £100,000 and multiply by the rate per £100,000 for your age and options. On the December 2026 rates used here, a healthy 65-year-old buying a single-life, level annuity gets about £8,176 a year per £100,000, so a £75,000 lump sum (a £100,000 pot after 25% tax-free cash) buys about £6,132 a year, and a £150,000 lump sum buys about £12,264 a year. Joint life, rising payments and guarantee periods each lower the starting rate; the rate table on this page prints the figure for every combination.",
  },
  {
    question: "How much income does a £50,000 annuity pay?",
    answer:
      "At 65, on the rates used here, a £50,000 lump sum used in full buys about £4,088 a year — about £341 a month — as a single-life, level annuity. If the £50,000 is a pension pot and you take the usual 25% tax-free cash first, £37,500 is left to buy the annuity and the income is about £3,066 a year. Buying later pays more per pound: the same £50,000 at 75 buys about £5,350 a year on these rates, because the insurer expects to pay it for fewer years.",
  },
  {
    question: "Does a lump sum annuity run out, and what if I die early?",
    answer:
      "The income never runs out — it is paid for life, however long that is, which is the difference from drawdown, where the pot can be emptied. The other side of the bargain is dying early: a plain single-life annuity with no guarantee stops at death, so the insurer keeps whatever of the lump sum has not been paid back. On the rates used here, £100,000 at 65 paying about £8,176 a year takes roughly 12 years of payments to return the lump sum in cash terms — live well past that and the annuity pays back more than was put in; die well before it and it pays back less. A guarantee period, joint life cover or value protection each soften the early-death side, at the cost of a lower starting income.",
  },
  {
    question: "What happens to my annuity if the insurer goes bust?",
    answer:
      "An annuity from a UK-regulated insurer is protected by the Financial Services Compensation Scheme (FSCS) at 100% of the claim with no upper limit, where it qualifies as a contract of long-term insurance — an annuity is the FSCS's own standard example. That is stronger protection than the £85,000 cap on savings and investments, and it is why an annuity income does not stand or fall with one company's fortunes over a 30-year retirement.",
  },
];
FAQS.push(...LUMP_SUM_FAQS);

// Direct answers to the exact pot-size questions searchers ask,
// on the same basis as every table on this page: age 65, single
// life, level payments, no guarantee, good health, December 2026
// rates (£8,176 a year per £100,000 annuitised). Whole-pot figure
// first, then the figure after the usual 25% tax-free cash.
const POT_SIZE_FAQS: { question: string; answer: string }[] = [
  {
    question: "What is an annuity in the UK?",
    answer:
      "An annuity is a guaranteed income you buy from an insurer with some or all of your pension pot: you hand over a lump sum and the insurer pays you a set income for the rest of your life, however long you live. You can normally take up to 25% of the pot as tax-free cash first, then buy the annuity with the rest, and the income is taxed like a salary. On the December 2026 rates used on this page, £100,000 used to buy an annuity at 65 pays about £8,176 a year — £681 a month — single life and level.",
  },
  {
    question: "How much annuity does £40,000 buy in the UK?",
    answer:
      "About £3,270 a year — £273 a month — at 65 on the December 2026 rates used here, if the whole £40,000 buys a single-life, level annuity. If £40,000 is your pension pot and you take the usual 25% tax-free cash first, £30,000 is left and the income is about £2,453 a year, or £204 a month, before tax.",
  },
  {
    question: "How much does a £60,000 annuity pay per month?",
    answer:
      "About £409 a month — £4,906 a year — at 65 on the December 2026 rates used here, if the whole £60,000 buys a single-life, level annuity. Take the usual 25% tax-free cash first and £45,000 is left, paying about £307 a month, or £3,679 a year, before tax.",
  },
  {
    question: "How much will a £500k annuity pay in the UK?",
    answer:
      "About £40,880 a year — £3,407 a month — at 65 on the December 2026 rates used here, if the whole £500,000 buys a single-life, level annuity. Take the usual 25% tax-free cash first and £375,000 is left, paying about £30,660 a year, or £2,555 a month, before tax. Provider quotes vary widely: MoneyHelper figures correct at 14 December 2026 put the same purchase between about £33,755 and £40,935 a year, which is why shopping around matters more than any single estimate.",
  },
  {
    question: "What annuity will £600,000 buy in the UK?",
    answer:
      "About £49,056 a year — £4,088 a month — at 65 on the December 2026 rates used here, if the whole £600,000 buys a single-life, level annuity. Take the usual 25% tax-free cash first (subject to the £268,275 Lump Sum Allowance) and £450,000 is left, paying about £36,792 a year, or £3,066 a month, before tax. Income at this size is taxed at 40% and above on the top slice, so many buyers annuitise a pot this large in stages rather than all at once.",
  },
];
FAQS.push(...POT_SIZE_FAQS);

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
  name: "Pension Annuity Calculator UK",
  url: `${AppConfig.siteUrl}/annuity-calculator`,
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

export default function AnnuityCalculatorPage() {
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
          Lump Sum Annuity Calculator UK
        </h1>
        {/* Answer-first intro (40–60 words). */}
        <p className={bodyClass}>
          On typical December 2026 rates, a healthy 65-year-old buying
          a single-life, level annuity gets about{" "}
          {gbp.format(exHeadline.annualIncome)} a year for every
          £100,000 of pension pot — guaranteed for life. Joint life,
          rising payments and guarantee periods all lower the starting
          income; the full rate table is printed below so you can
          check every figure. To see providers side by side, read
          our{" "}
          <Link href="/blog/pension-annuity-comparison-uk" className={linkClass}>
            pension annuity comparison for December 2026
          </Link>
          .
        </p>
        <p className={bodyClass}>
          PayrollCalc — UK Payroll Calculators — is a free library of
          UK pay, tax and pension calculators published by Muhammad
          Tauseef. Every calculator on the site prints the rates and
          sources behind its figures instead of hiding them, and this
          page is written and checked by the team that maintains the
          site&apos;s pension tools.
        </p>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          By Muhammad Tauseef, CEO, PayrollCalc · Annuity rates
          verified 15 December 2026 against the published tables named
          in the methodology section below.
        </p>
      </section>

      <AnnuityCalculator />

      <p className="max-w-2xl text-sm leading-relaxed text-slate-500 dark:text-slate-400">
        No email, no sign-up: this calculator runs entirely in your
        browser. Enter your pot and options above and the estimate
        appears on this page — nothing asks for your email address
        or an account before you can use it.
      </p>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          What does a £100,000 annuity pay in December 2026?
        </h2>
        <p className={bodyClass}>
          Most annuity calculators hide their rates behind a quote
          form. These are the rates this calculator uses — estimated
          yearly income per £100,000 used to buy the annuity (after
          any tax-free cash), for a buyer in good health:
        </p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Age at purchase</th>
                <th className={thClass}>Single life, level</th>
                <th className={thClass}>Joint life (50%), level</th>
                <th className={thClass}>Single, rising 3% a year</th>
                <th className={thClass}>Single, rising with RPI</th>
                <th className={thClass}>Single, level, 10-year guarantee</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {ANNUITY_RATE_ANCHORS.map(({ age }) => (
                <tr key={age}>
                  <td
                    className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}
                  >
                    {age}
                  </td>
                  <td className={tdClass}>
                    {gbp.format(
                      annuityRatePer100k({
                        age,
                        jointLife: false,
                        escalation: "level",
                        guaranteeYears: 0,
                      }),
                    )}
                  </td>
                  <td className={tdClass}>
                    {gbp.format(
                      annuityRatePer100k({
                        age,
                        jointLife: true,
                        escalation: "level",
                        guaranteeYears: 0,
                      }),
                    )}
                  </td>
                  <td className={tdClass}>
                    {gbp.format(
                      annuityRatePer100k({
                        age,
                        jointLife: false,
                        escalation: "fixed3",
                        guaranteeYears: 0,
                      }),
                    )}
                  </td>
                  <td className={tdClass}>
                    {gbp.format(
                      annuityRatePer100k({
                        age,
                        jointLife: false,
                        escalation: "rpi",
                        guaranteeYears: 0,
                      }),
                    )}
                  </td>
                  <td className={tdClass}>
                    {gbp.format(
                      annuityRatePer100k({
                        age,
                        jointLife: false,
                        escalation: "level",
                        guaranteeYears: 10,
                      }),
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={bodyClass}>
          The table is anchored on typical market levels, not the
          single best quote available. In the Which? best-buy table
          (figures from the MoneyHelper annuity calculator, correct
          at 14 December 2026), the same £100,000 at 65 was quoted
          between £6,751 and £8,187 a year depending on the provider
          — a spread of more than £1,400 a year, every year, for
          life, on identical options. Retirement Line&apos;s best
          standard rate on 1 December 2026 was higher again, at
          £8,560. That spread is the single most
          important fact on this page: the provider you choose changes
          the answer more than any option you can tick. Our{" "}
          <Link href="/blog/pension-annuity-comparison-uk" className={linkClass}>
            pension annuity comparison
          </Link>{" "}
          walks through the providers and option combinations in
          full.
        </p>
        <p className={bodyClass}>
          These are illustrative rates based on typical market levels
          in December 2026, not live quotes. Real quotes are priced
          for one person on one day: your health, postcode, the
          provider&apos;s own pricing and gilt yields on the day all
          move the figure, and an enhanced annuity for a buyer in poor
          health can pay considerably more than the standard rate.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          How much annuity does a pension pot buy?
        </h2>
        <p className={bodyClass}>
          The pot is not the annuity. The usual route takes the
          tax-free cash first — normally up to 25% of the pot, with
          the total tax-free cash across all your pensions capped by
          the {gbp.format(LUMP_SUM_ALLOWANCE)} Lump Sum Allowance —
          and buys the annuity with what is left. At 65, single life,
          level payments, no guarantee, the standard examples look
          like this:
        </p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Pension pot</th>
                <th className={thClass}>Tax-free cash (25%)</th>
                <th className={thClass}>Left to buy the annuity</th>
                <th className={thClass}>Income per year</th>
                <th className={thClass}>Income per month</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {POT_ROWS.map(({ pot, result }) => (
                <tr key={pot}>
                  <td
                    className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}
                  >
                    {gbp.format(pot)}
                  </td>
                  <td className={tdClass}>{gbp.format(result.taxFreeCash)}</td>
                  <td className={tdClass}>
                    {gbp.format(result.annuitisedPot)}
                  </td>
                  <td className={tdClass}>{gbp.format(result.annualIncome)}</td>
                  <td className={tdClass}>
                    {gbp.format(result.monthlyIncome)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={bodyClass}>
          Nothing forces you to annuitise the whole pot, or to buy at
          all. Money you do not annuitise can stay invested in
          drawdown, stay untouched inside the pension, or be taken as
          taxable lump sums — each with different tax results. The{" "}
          <Link href="/pension-drawdown-calculator" className={linkClass}>
            pension drawdown calculator
          </Link>{" "}
          shows how long the same pot lasts if you keep it invested
          instead, which is the comparison most buyers actually need
          before they commit.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          What does a larger pot pay — £200,000 to £1 million?
        </h2>
        <p className={bodyClass}>
          The table above stops at £300,000 and takes the 25%
          tax-free cash first. This table runs the other way: bigger
          pots on exactly the same basis as the £100,000 headline
          example at the top of this page — the whole pot annuitised
          with no tax-free cash taken, bought at 65, single life,
          level payments, no guarantee period, buyer in good health,
          on the December 2026 rates printed on this page. Because
          the rate is a straight percentage of the pot annuitised,
          each row is simply the headline{" "}
          {gbp.format(exHeadline.annualIncome)} per £100,000 scaled
          up:
        </p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Pension pot (all of it annuitised)</th>
                <th className={thClass}>Estimated income per year</th>
                <th className={thClass}>Estimated income per month</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {LARGE_POT_ROWS.map(({ pot, result }) => (
                <tr key={pot}>
                  <td
                    className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}
                  >
                    {gbp.format(pot)}
                  </td>
                  <td className={tdClass}>{gbp.format(result.annualIncome)}</td>
                  <td className={tdClass}>
                    {gbp.format(result.monthlyIncome)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={bodyClass}>
          Two cautions before you plan around these rows. First,
          almost nobody annuitises a large pot in one go with no
          tax-free cash: the 25% tax-free lump sum (capped by the{" "}
          {gbp.format(LUMP_SUM_ALLOWANCE)} Lump Sum Allowance) usually
          comes off first, which cuts the income by a quarter — use
          the calculator above for that version. Second, a £1 million
          annuity pays £81,000 a year before tax, and income that
          size is taxed hard: most of it sits in the 40% band and the
          top slice in the 45% band, which is why large pots are
          often annuitised in stages or split with drawdown rather
          than bought in a single purchase.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          What are the disadvantages of an annuity?
        </h2>
        <p className={bodyClass}>
          The guarantee is the selling point; these are the costs
          that come with it, stated plainly:
        </p>
        <p className={bodyClass}>
          <strong>Inflation shrinks a level income.</strong> Most
          annuities pay the same amount every year. That feels safe
          at 65 and much less safe at 85: at 3% inflation, a level{" "}
          {gbp.format(rateLevel65)} a year buys what{" "}
          {gbp.format(eroded20)} buys today after 20 years. Only an
          escalating or index-linked annuity protects against this —
          and it starts roughly a quarter to a third lower, so you
          pay for the protection out of your early retirement.
        </p>
        <p className={bodyClass}>
          <strong>The pot is gone.</strong> Once you buy, the money
          belongs to the insurer. You cannot take a lump sum for a
          house repair, help a child onto the property ladder, or
          change your mind if your circumstances change. What stays
          in drawdown stays reachable; what is annuitised does not.
        </p>
        <p className={bodyClass}>
          <strong>Die early and the money can die with you.</strong>{" "}
          A single-life annuity with no guarantee period stops at
          your death, however soon that comes — buy at 65, die at
          67, and the insurer keeps the rest. A guarantee period,
          joint life or value protection softens this, but each one
          is paid for with a lower income from day one.
        </p>
        <p className={bodyClass}>
          <strong>Your rate is locked on the day you buy.</strong>{" "}
          The income is set by the rate you are offered at purchase,
          and that is the rate for life. Buy when gilt yields — and
          therefore annuity rates — are low, and you carry that low
          rate for decades; there is no re-pricing later if rates
          rise. The decision is also effectively irreversible: apart
          from a short cancellation window at the start, you cannot
          unwind an annuity.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          What is the best age to buy an annuity?
        </h2>
        <p className={bodyClass}>
          There is no single best age, because two things pull in
          opposite directions. Rates rise with age — on the rates
          used here, a single-life, level annuity pays about{" "}
          {gbp.format(
            annuityRatePer100k({
              age: 55,
              jointLife: false,
              escalation: "level",
              guaranteeYears: 0,
            }),
          )}{" "}
          per £100,000 at 55,{" "}
          {gbp.format(
            annuityRatePer100k({
              age: 65,
              jointLife: false,
              escalation: "level",
              guaranteeYears: 0,
            }),
          )}{" "}
          at 65 and{" "}
          {gbp.format(
            annuityRatePer100k({
              age: 75,
              jointLife: false,
              escalation: "level",
              guaranteeYears: 0,
            }),
          )}{" "}
          at 75 — because the insurer expects to pay a later buyer
          for fewer years. But waiting has a price of its own: every
          year you delay is a year of income you never receive, and
          the higher rate later has to earn that back before you are
          ahead in total. Waiting from 65 to 70 means giving up five
          years at the 65 rate to gain a rate that is higher by a
          much smaller amount each year — the catch-up takes a long
          time, and it only pays off if you live long enough to
          collect it.
        </p>
        <p className={bodyClass}>
          In practice, most people buy somewhere between 65 and 75,
          and the sensible trigger is usually not an age but a need:
          when you stop work and want essential spending covered
          whatever markets do, or when your health changes — a
          health condition can qualify you for an enhanced annuity
          paying more than the standard rates here at any age. Two
          risks sit on the waiting side of the fence: annuity rates
          themselves can fall while you wait, because they follow
          gilt yields, and your health can change in ways that cut
          either way. A common middle course is to buy in stages —
          annuitise part of the pot at retirement and more later —
          so no single day&apos;s rate decides the whole income.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Which annuity options change your income — and by how much?
        </h2>
        <p className={bodyClass}>
          Every option is a trade between income now, income later
          and protection for someone else. On a £100,000 purchase at
          65, the choices move the starting income like this:
        </p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Choice</th>
                <th className={thClass}>Starting income per £100,000</th>
                <th className={thClass}>What you get for it</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>
                  Single life, level
                </td>
                <td className={tdClass}>
                  {gbp.format(
                    annuityRatePer100k({
                      age: 65,
                      jointLife: false,
                      escalation: "level",
                      guaranteeYears: 0,
                    }),
                  )}
                </td>
                <td className={tdClass}>
                  The highest starting income — but payments stop at
                  your death and inflation erodes them every year.
                </td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>
                  Joint life (50%)
                </td>
                <td className={tdClass}>
                  {gbp.format(
                    annuityRatePer100k({
                      age: 65,
                      jointLife: true,
                      escalation: "level",
                      guaranteeYears: 0,
                    }),
                  )}
                </td>
                <td className={tdClass}>
                  Half the income continues to a spouse or partner for
                  their lifetime after your death.
                </td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>
                  Rising 3% a year
                </td>
                <td className={tdClass}>
                  {gbp.format(
                    annuityRatePer100k({
                      age: 65,
                      jointLife: false,
                      escalation: "fixed3",
                      guaranteeYears: 0,
                    }),
                  )}
                </td>
                <td className={tdClass}>
                  Payments grow every year; on these rates the yearly
                  amount passes the level annuity&apos;s at about age{" "}
                  {65 + crossover.paymentYear - 1}, and the total
                  received catches up at about age{" "}
                  {65 + crossover.totalYear - 1} — if you live that
                  long.
                </td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>
                  10-year guarantee
                </td>
                <td className={tdClass}>
                  {gbp.format(
                    annuityRatePer100k({
                      age: 65,
                      jointLife: false,
                      escalation: "level",
                      guaranteeYears: 10,
                    }),
                  )}
                </td>
                <td className={tdClass}>
                  If you die within ten years, payments continue to
                  your estate for the rest of the period — protection
                  that costs less income than most buyers expect.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className={bodyClass}>
          Two further options appear on real quote forms but are not
          modelled here, and the page is clearer for saying so. Value
          protection returns some or all of the unused purchase price
          to your estate if you die before a set age, in exchange for
          a lower income. A fixed-term annuity pays for a chosen
          number of years and then hands back a maturity amount,
          rather than guaranteeing income for life. Both are
          legitimate choices; both need a personal quote rather than
          an estimate, because their pricing turns on the exact term
          and your circumstances.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Compare annuities: best-buy rates at 65
        </h2>
        <p className={bodyClass}>
          The tables above use typical market rates, so the
          calculator stays honest when no provider is named. This
          table is the other half of the comparison: what the best
          quote in the market actually paid on one fixed date — the
          Hargreaves Lansdown best-buy table of 10 December 2026,
          standard health, per £100,000 used to buy the annuity at
          65:
        </p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Annuity type at 65</th>
                <th className={thClass}>Best-buy income a year</th>
                <th className={thClass}>Per month</th>
                <th className={thClass}>The trade in one line</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <tr>
                <td
                  className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}
                >
                  Single life, level
                </td>
                <td className={tdClass}>{gbp.format(8176)}</td>
                <td className={tdClass}>{gbp.format(681)}</td>
                <td className={tdClass}>
                  The highest starting income — but fixed for life,
                  so inflation erodes it every year.
                </td>
              </tr>
              <tr>
                <td
                  className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}
                >
                  Joint life (50%), level
                </td>
                <td className={tdClass}>{gbp.format(7616)}</td>
                <td className={tdClass}>{gbp.format(635)}</td>
                <td className={tdClass}>
                  £560 a year less while both partners live; half
                  the income then continues to the survivor for
                  life.
                </td>
              </tr>
              <tr>
                <td
                  className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}
                >
                  Single life, RPI-linked
                </td>
                <td className={tdClass}>{gbp.format(5631)}</td>
                <td className={tdClass}>{gbp.format(469)}</td>
                <td className={tdClass}>
                  Starts £2,545 a year lower, then rises with
                  inflation every year.
                </td>
              </tr>
              <tr>
                <td
                  className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}
                >
                  Single life, level — smoker
                </td>
                <td className={tdClass}>{gbp.format(8684)}</td>
                <td className={tdClass}>{gbp.format(724)}</td>
                <td className={tdClass}>
                  The enhanced end of the table: £508 a year more
                  than the standard-health profile.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className={bodyClass}>
          Read across the rows and the comparison buyers actually
          face appears. Level against RPI: the RPI-linked income
          starts £2,545 a year behind, and if inflation averages 3%
          a year its yearly payment does not pass the level payment
          until about age 78 — and the total received does not
          catch up until about age 90. Single against joint: £560 a
          year is the whole price of knowing a partner keeps an
          income for life. And health is worth money in this
          direction: the table&apos;s smoker profile is paid £508 a
          year more than its standard profile, which is why the
          health questions on a quote form are never a formality.
        </p>
        <p className={bodyClass}>
          One question this table settles: is a 7% annuity rate
          good? {gbp.format(8176)} a year per £100,000 is a payout
          rate of about 8.2% — so at 65, in standard health, a 7%
          quote sits below the best in the market and is worth
          shopping around on. The payout rate is not an interest
          rate: it hands your own capital back alongside the
          insurer&apos;s return, which is why it can sit above
          anything a savings account pays.
        </p>
        <p className={bodyClass}>
          Scale the table up and it answers the larger-pot
          questions too: £200,000 buys twice the £100,000 rows —{" "}
          {gbp.format(16352)} a year ({gbp.format(1363)} a month)
          as a single-life, level annuity at 65 on the same
          best-buy basis. What it cannot tell you is the best rate
          today: best-buy tables are republished as gilt yields
          move, and a real quote is only guaranteed for the short
          window the provider states on it. The{" "}
          <Link href="/annuity-quote-calculator" className={linkClass}>
            annuity quote calculator
          </Link>{" "}
          prices your own pot, age and options from this same
          best-buy table and shows the after-tax figure, and the{" "}
          <Link href="/pension-drawdown-calculator" className={linkClass}>
            pension drawdown calculator
          </Link>{" "}
          shows the same money kept invested instead — the two
          comparisons worth running before any quote is accepted.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Annuity or drawdown: which one fits your retirement?
        </h2>
        <p className={bodyClass}>
          The alternative to an annuity is flexi-access drawdown:
          the pot stays invested and you take income from it as you
          choose. Drawdown offers flexibility, growth potential and
          money left over for your family if you die early — but the
          income can fall, the pot can run out, and you carry the
          investment risk yourself. An annuity hands all of that to
          the insurer: the income is guaranteed for life, however
          long you live and whatever markets do, but the decision is
          effectively permanent and the pot is gone.
        </p>
        <p className={bodyClass}>
          Neither is compulsory, and they combine: a common pattern
          is to annuitise enough to cover essential spending
          alongside the State Pension, and leave the rest in
          drawdown. Annuity rates also improve with age, so some
          buyers draw down through their sixties and buy later, when
          each £100,000 buys more — accepting the risk that rates
          could fall in the meantime. Model both sides before you
          decide: the{" "}
          <Link href="/pension-drawdown-calculator" className={linkClass}>
            pension drawdown calculator
          </Link>{" "}
          runs the same pot year by year with tax and the State
          Pension included, and the{" "}
          <Link href="/blog/pension-annuity-comparison-uk" className={linkClass}>
            annuity comparison guide
          </Link>{" "}
          sets the annuity options side by side. GOV.UK&apos;s{" "}
          <a
            href="https://www.gov.uk/plan-retirement-income"
            className={linkClass}
            target="_blank"
            rel="noreferrer"
          >
            plan your retirement income
          </a>{" "}
          guidance walks through the options in order, and Pension
          Wise — the government-backed service run by MoneyHelper —
          offers free guidance appointments from age 50.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          How is annuity income taxed?
        </h2>
        <p className={bodyClass}>
          Annuity income is taxed as income, in the same way as a
          salary — every figure on this page is before tax. What
          lands in your account depends on your total income for the
          year, including the State Pension. Two worked examples on
          2026/27 rates (England, Wales and Northern Ireland;
          Scottish rates differ) show how it plays out for the
          headline £100,000 purchase at 65. With no other income,
          {gbp.format(exHeadline.annualIncome)} of annuity income
          sits inside the {gbp.format(PERSONAL_ALLOWANCE)} personal
          allowance, so no tax is due at all. Add the full new State
          Pension of {gbp.format(STATE_PENSION_ANNUAL)} a year and
          the total is{" "}
          {gbp.format(exHeadline.annualIncome + STATE_PENSION_ANNUAL)},
          of which {gbp.format(taxOnHeadlinePlusState)} goes in tax
          — leaving the annuity worth about{" "}
          {gbp.format(exHeadline.annualIncome - taxOnHeadlinePlusState)}{" "}
          a year after tax. Larger annuities, or other income on top,
          push into the 40% band sooner than many buyers expect. The{" "}
          <Link href="/40k-after-tax-uk" className={linkClass}>
            take-home pay calculator
          </Link>{" "}
          shows exactly how any gross income is taxed, band by band.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          What mistakes do annuity buyers make?
        </h2>
        <p className={bodyClass}>
          <strong>Accepting their own provider&apos;s first quote.</strong>{" "}
          You do not have to buy from the provider that held the pot,
          and the December 2026 Which? table shows why it matters:
          identical £100,000 purchases at 65 were quoted from £6,704
          to £8,151 a year. Exercising the open market option is the
          closest thing to free money in retirement planning.
        </p>
        <p className={bodyClass}>
          <strong>Hiding their health.</strong> Quote forms ask about
          medical conditions, medication, smoking and weight because
          the answers raise the price the provider pays you, not
          lower it. Enhanced annuities exist precisely because a
          shorter life expectancy means fewer payments; published
          smoker tables pay up to about a quarter more than standard
          rates at older ages. Skipping the health questions leaves
          that money unclaimed.
        </p>
        <p className={bodyClass}>
          <strong>Transferring away a guaranteed annuity rate.</strong>{" "}
          Some pensions built up in the 1980s and 1990s carry a
          guaranteed annuity rate (GAR) that can be far above
          anything the open market offers today. It normally applies
          only if you buy the annuity from that provider, on that
          scheme&apos;s terms — and it is usually lost for good if
          you transfer the pot elsewhere first. Check the paperwork
          before anything moves.
        </p>
        <p className={bodyClass}>
          <strong>Ignoring inflation on a level annuity.</strong> A
          level {gbp.format(rateLevel65)} a year sounds solid at 65.
          At 3% inflation it buys what {gbp.format(eroded20)} buys
          today by age 85 — roughly half the spending power. That is
          the honest price of the highest starting income, and it is
          why the escalating options in the table above exist.
        </p>
        <p className={bodyClass}>
          <strong>Buying single life by default.</strong> If a
          partner depends on the income, a single-life annuity leaves
          them with nothing from the pot at the first death. Joint
          life costs about 7% of the starting income on these rates —
          usually cheap insurance against a much larger loss. And if
          you are still working, remember that pension contributions
          through{" "}
          <Link href="/salary-sacrifice-calculator" className={linkClass}>
            salary sacrifice
          </Link>{" "}
          can still be growing the pot this annuity will one day be
          bought from.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          How does this calculator work — and what can it not do?
        </h2>
        <p className={bodyClass}>
          The method is deliberately simple, and every part of it is
          printed on this page. A base rate — the single-life, level,
          no-guarantee income per £100,000 — is set at five anchor
          ages (55, 60, 65, 70 and 75) from the published November
          2026 tables named below, and ages in between are
          interpolated in a straight line. Your options then adjust
          the base rate by fixed factors drawn from the same tables:
          joint life ×0.93, payments rising 3% a year ×0.74, payments
          rising with RPI ×0.68, a 5-year guarantee ×0.99 and a
          10-year guarantee ×0.95. Tax-free cash comes off the pot
          first, and the remaining pot is multiplied by the adjusted
          rate. The estimate for the standard case — £100,000 at 65 —
          was tested against the market before publication: the
          calculator gives {gbp.format(exHeadline.annualIncome)},
          against £8,187 in the Which? best-buy table and £8,560 for
          Retirement Line&apos;s best rate, a difference of under 5%
          in both cases.
        </p>
        <p className={bodyClass}>
          Sources: Which? best-buy annuity tables (figures from the
          MoneyHelper annuity calculator, correct at 14 December
          2026) · Retirement Line best standard annuity rates,
          1 December 2026 · Hargreaves Lansdown best-buy annuity
          table, 10 December 2026 (the comparison table above) · MoneyHelper and
          GOV.UK for the 25% tax-free cash rules and
          the {gbp.format(LUMP_SUM_ALLOWANCE)} Lump Sum Allowance ·
          2026/27 Income Tax bands and the State Pension rate for
          the tax examples. Annuity rates track gilt yields — the
          15-year gilt yield stood at about 5.6% in late October
          2026, which is why rates are near their best levels in over
          a decade — and this table is re-checked against the
          published tables and re-anchored when it drifts.
        </p>
        <p className={bodyClass}>
          The limitations, plainly: this is an estimating tool, not a
          quote and not financial advice. It assumes good health, so
          it cannot price an enhanced annuity; it does not model
          value protection, fixed-term annuities or a guaranteed
          annuity rate in an existing pension; it uses typical market
          rates rather than any one provider&apos;s live pricing, and
          providers also differ in detail — payment timing, for
          example — that moves a real quote by a few percent either
          way. An annuity purchase is usually irreversible, so take
          real quotes on the open market, and regulated advice or a
          free Pension Wise appointment, before you buy. MoneyHelper&apos;s{" "}
          <a
            href="https://www.moneyhelper.org.uk/en/pensions-and-retirement/taking-your-pension/guaranteed-retirement-income-annuities-explained"
            className={linkClass}
            target="_blank"
            rel="noreferrer"
          >
            guide to guaranteed retirement income
          </a>{" "}
          is the official starting point.
        </p>
        <p className={bodyClass}>
          One annuity this calculator deliberately does not price
          is the immediate needs annuity — the care fees annuity
          bought at the point care is needed, with a lump sum from
          savings or a house sale rather than a pension pot, and
          priced on the buyer&apos;s health. The{" "}
          <Link
            href="/immediate-needs-annuity-calculator"
            className={linkClass}
          >
            immediate needs annuity calculator
          </Link>{" "}
          estimates that plan on its own published example prices,
          including the lump sum needed to cover a monthly care
          fees shortfall for life.
        </p>
        <p className={bodyClass}>
          Not ready to lock in for life? A fixed-term annuity pays
          a guaranteed income for a set number of years, then a
          guaranteed maturity value to choose again with. Our{" "}
          <Link
            href="/fixed-term-annuity-calculator"
            className={linkClass}
          >
            fixed term annuity calculator
          </Link>{" "}
          models the income and maturity value trade-off and
          compares it with the lifetime income above on the same
          December 2026 rates.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Lump sum annuity calculator: what a lump sum buys at 65
        </h2>
        <p className={bodyClass}>
          An annuity is bought with a lump sum, so the honest way
          to read any rate is per lump sum handed over. The table
          below uses this calculator&apos;s December 2026 rates for
          a healthy 65-year-old, single life, level payments, no
          guarantee — first with the whole lump sum used to buy the
          annuity, then after the usual 25% tax-free cash comes
          off a pension pot of that size. Every figure is produced
          by the calculator above, so you can reproduce each row.
        </p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Lump sum</th>
                <th className={thClass}>Income a year, whole lump sum used</th>
                <th className={thClass}>Per month</th>
                <th className={thClass}>
                  Income a year after 25% tax-free cash
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {[50000, 75000, 100000, 150000, 200000].map((lump) => {
                const whole = calculateAnnuity({
                  pot: lump,
                  taxFreePercent: 0,
                  age: 65,
                  jointLife: false,
                  escalation: "level",
                  guaranteeYears: 0,
                });
                const afterCash = calculateAnnuity({
                  pot: lump,
                  taxFreePercent: 25,
                  age: 65,
                  jointLife: false,
                  escalation: "level",
                  guaranteeYears: 0,
                });
                return (
                  <tr key={lump}>
                    <td
                      className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}
                    >
                      {gbp.format(lump)}
                    </td>
                    <td className={tdClass}>
                      {gbp.format(whole.annualIncome)}
                    </td>
                    <td className={tdClass}>
                      {gbp.format(whole.monthlyIncome)}
                    </td>
                    <td className={tdClass}>
                      {gbp.format(afterCash.annualIncome)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className={bodyClass}>
          Two warnings belong with any lump sum table. First, the
          lump sum is gone once the annuity is bought — the income
          is guaranteed, but the capital cannot be taken back, so
          money you may need for something else should not be in
          the pot you annuitise. Second, a lump sum held outside a
          pension — savings or a house sale — buys a different
          product: for care fees that is the{" "}
          <Link
            href="/immediate-needs-annuity-calculator"
            className={linkClass}
          >
            immediate needs annuity
          </Link>
          , whose income is tax-free when paid straight to a
          registered care provider. And if the income must continue
          to a partner after your death, price that option properly
          on the{" "}
          <Link
            href="/joint-life-annuity-calculator"
            className={linkClass}
          >
            joint life annuity calculator
          </Link>{" "}
          — 50%, 66% or 100% to the survivor, each costed against
          the single-life rate.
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
          The rates behind this calculator
        </h2>
        <p className={bodyClass}>
          Every figure above comes from our{" "}
          <Link href="/annuity-rate-table" className={linkClass}>
            annuity rate table for December 2026
          </Link>
          , printed age by age with its sources and dates. If
          locking in for life feels final, the{" "}
          <Link href="/fixed-term-annuity-comparison" className={linkClass}>
            fixed term annuity comparison
          </Link>{" "}
          sets a guaranteed term income, with money back at the end,
          against these lifetime rates.
        </p>
      </section>

      <RelatedCalculators href="/annuity-calculator" />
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
