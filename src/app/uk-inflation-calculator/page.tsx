import type { Metadata } from "next";
import { pageMetadata } from "@/utils/metadata";
import Link from "next/link";
import UkInflationCalculator from "@/components/UkInflationCalculator";
import {
  CPI_YEARS,
  calculateUkInflation,
} from "@/lib/uk-inflation";
import { AppConfig } from "@/utils/AppConfig";
import SubscribeBox from "@/components/SubscribeBox";
import ReviewCard from "@/components/ReviewCard";
import ShareButtons from "@/components/ShareButtons";
import RelatedCalculators from "@/components/RelatedCalculators";
import RelatedGuides from "@/components/RelatedGuides";

export const metadata: Metadata = pageMetadata(
  "/uk-inflation-calculator",
  "UK Inflation Calculator | Bank of England CPI Method",
  "UK inflation calculator using the Bank of England method and official ONS CPI data from 1988: what money is worth today and the pay rise needed to keep up.",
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

// Worked examples — computed by the same function the calculator
// runs, so the page can never disagree with itself.
const SALARY_2019 = calculateUkInflation({
  amount: 30000,
  startYear: 2019,
  endYear: 2026,
});
const HUNDRED_2000 = calculateUkInflation({
  amount: 100,
  startYear: 2000,
  endYear: 2026,
});
const HUNDRED_1988 = calculateUkInflation({
  amount: 100,
  startYear: 1988,
  endYear: 2026,
});
const SINCE_2021 = calculateUkInflation({
  amount: 100,
  startYear: 2021,
  endYear: 2026,
});

// £100 in each year, in 2026 money — the long view in one table.
const HUNDRED_ROWS = [1988, 1990, 1995, 2000, 2005, 2010, 2015, 2019, 2021, 2022, 2023, 2024, 2025].map(
  (year) => ({
    year,
    result: calculateUkInflation({ amount: 100, startYear: year, endYear: 2026 }),
  }),
);

const FAQS: { question: string; answer: string }[] = [
  {
    question: "How is UK inflation calculated?",
    answer:
      "The Office for National Statistics (ONS) tracks the prices of a basket of around 700 goods and services that households typically buy, and publishes the Consumer Prices Index (CPI) — an index set to 100 in 2015. The annual inflation rate is the percentage change in that index over 12 months. This calculator uses the ONS calendar-year average index values, the same method as the Bank of England's inflation calculator: amount in year B = amount in year A × (index B ÷ index A).",
  },
  {
    question: "What pay rise do I need to keep up with inflation?",
    answer:
      "Your salary has to rise by the same percentage prices rose over the period. A £30,000 salary in 2019 needs to be about £40,213 in 2026 to buy the same things — a rise of about 34.0% in total, because CPI rose 9.1% in 2022 and 7.3% in 2023 on calendar-year averages. Anything less than the inflation figure for your period is a real-terms pay cut, however it is presented. The calculator above does this for your own salary and start year; the pay rise calculator then shows what a given rise does to take-home pay after tax and National Insurance.",
  },
  {
    question: "What is £100 from 2000 worth today?",
    answer:
      "About £199 in 2026 money. The ONS CPI index averaged 72.7 in 2000 and stood at 144.5 in November 2026, so prices have roughly doubled in 26 years — an average of about 2.7% a year. Put the other way round, £100 today buys roughly what £50 bought in 2000. Cash kept under the mattress since 2000 has lost about half its buying power, which is why savings returns are always quoted against inflation.",
  },
  {
    question: "What is the difference between CPI, CPIH and RPI?",
    answer:
      "CPI is the headline measure and the Bank of England's target: consumer prices excluding most housing costs. CPIH adds owner-occupiers' housing costs and Council Tax, and usually runs close to CPI. RPI is the older measure, includes mortgage interest payments, and tends to run higher; it is no longer a National Statistic but is still used for some index-linked gilts, rail fares and student loan interest. This calculator uses CPI throughout, so its answers match the Bank of England's method rather than an RPI-based figure.",
  },
  {
    question: "Why does my own inflation feel higher than the official rate?",
    answer:
      "Because CPI is an average basket. If more of your spending goes on food, energy, rent or insurance — categories that rose faster than average in recent years — your personal inflation rate is higher than the headline. The ONS basket also assumes you switch to cheaper alternatives when prices rise, which not everyone can do. The calculator gives the official average; treat it as the benchmark for pay and savings decisions, not a measure of your exact household.",
  },
  {
    question: "Is the UK inflation calculator accurate?",
    answer:
      "It is accurate to the ONS CPI series it uses, from 1988 to November 2026 (published 16 December 2026; the next ONS release is 20 January 2027). It measures average prices, so your own inflation can differ, and years before 1988 need the Bank of England calculator instead.",
  },
  {
    question: "Who benefits from inflation?",
    answer:
      "Borrowers with fixed-rate debts benefit most, because they repay in pounds worth less than they borrowed. Cash savers and workers whose pay rises lag behind prices lose purchasing power.",
  },
  {
    question: "Is this the Bank of England inflation calculator?",
    answer:
      "No — this is PayrollCalc's own calculator, not an official Bank of England tool. It uses the same method and the same data for 1988 onwards: ONS Consumer Prices Index figures, calendar-year averages for past years and the latest monthly index for the current year, with the amount scaled by the ratio of the two index values. The Bank of England's own calculator goes much further back, using modelled CPI estimates before 1988, the ONS Composite Price Index to 1750 and older cost-of-living estimates before that. For amounts from 1988 onwards the two give the same answer; before 1988, use the Bank's calculator.",
  },
  {
    question: "What is the current UK inflation rate?",
    answer:
      "CPI inflation was 3.6% in the 12 months to November 2026, unchanged from October (ONS, published 16 December 2026). That is above the Bank of England's 2% target, which is set by the Government for CPI. The 3.6% is a 12-month change, not a monthly one — prices actually fell slightly in November itself. The next ONS release, for December 2026, is due on 20 January 2027.",
  },
  {
    question: "What will £1 million be worth in 30 years?",
    answer:
      "Illustratively, about £552,000 in today's money if inflation averages 2% a year, and about £346,000 if it averages 3.6%, the November 2026 CPI rate. Future inflation is unknown, so treat both as scenarios, not forecasts.",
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
  name: "UK Inflation Calculator",
  url: `${AppConfig.siteUrl}/uk-inflation-calculator`,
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

export default function UkInflationCalculatorPage() {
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
          UK Inflation Calculator — Bank of England Method
        </h1>
        {/* Answer-first intro (40–60 words). */}
        <p className={bodyClass}>
          £100 in 2000 is worth about {gbp.format(HUNDRED_2000.equivalent)}{" "}
          in 2026 — prices have roughly doubled. This UK inflation
          calculator works the same way as the Bank of England
          inflation calculator, on official ONS CPI data back to
          1988, and answers the pay question too: a £30,000 salary
          in 2019 needs {gbp.format(SALARY_2019.equivalent)} today
          just to stand still. It is not an official Bank of
          England tool — the data and method are the Bank&apos;s,
          the pay and savings worked examples are ours.
        </p>
        <p className={bodyClass}>
          PayrollCalc — UK Payroll Calculators — is a free library of
          UK pay, tax and pension calculators published by Muhammad
          Tauseef. Every calculator prints the data and sources
          behind its figures instead of hiding them, and the full
          ONS table this one runs on is printed below.
        </p>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          By Muhammad Tauseef, CEO, PayrollCalc · ONS CPI data checked
          17 December 2026 (latest release: November 2026, published
          16 December 2026).
        </p>
      </section>

      <UkInflationCalculator />

      <p className="max-w-2xl text-sm leading-relaxed text-slate-500 dark:text-slate-400">
        No email, no sign-up: this calculator runs entirely in your
        browser, on the ONS figures printed in the table below.
      </p>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          What pay rise keeps up with inflation?
        </h2>
        <p className={bodyClass}>
          This is the question most inflation calculators do not
          answer, and the one that matters at pay-review time. Prices
          on the ONS calendar-year average rose{" "}
          {SALARY_2019.totalChangePercent.toFixed(1)}% between 2019
          and 2026, driven by 9.1% in 2022 and 7.3% in 2023. So a
          salary of £30,000 in 2019 needs to be{" "}
          {gbp.format(SALARY_2019.equivalent)} in 2026 to buy exactly
          the same basket — a total rise of{" "}
          {gbp.format(SALARY_2019.equivalent - 30000)}. A smaller rise
          over that period, however it was split year by year, is a
          real-terms pay cut. Run your own salary and start year
          through the calculator above, then put the result through
          the{" "}
          <Link href="/pay-rise-calculator" className={linkClass}>
            pay rise calculator
          </Link>{" "}
          to see what it does to take-home pay after tax and National
          Insurance, and the{" "}
          <Link href="/salary-comparison-calculator" className={linkClass}>
            salary comparison calculator
          </Link>{" "}
          to set two offers side by side.
        </p>
        <p className={bodyClass}>
          The recent squeeze in one line: £100 of spending power in
          2021 needed {gbp.format(SINCE_2021.equivalent)} by 2026 — a{" "}
          {SINCE_2021.totalChangePercent.toFixed(1)}% rise in five
          years, after a decade when inflation averaged under 2% a
          year. That is why flat pay since 2021 feels like a cut even
          when the number on the payslip went up, and why the{" "}
          <Link href="/take-home-pay-calculator" className={linkClass}>
            take-home pay calculator
          </Link>{" "}
          figures from a few years ago no longer stretch as far. For
          retirement income the same arithmetic runs in reverse: an
          annuity or drawdown income that does not rise loses buying
          power at exactly this rate, which is why escalation options
          on the{" "}
          <Link href="/annuity-calculator" className={linkClass}>
            annuity calculator
          </Link>{" "}
          and inflation assumptions on the{" "}
          <Link href="/pension-drawdown-calculator" className={linkClass}>
            pension drawdown calculator
          </Link>{" "}
          matter as much as the starting income.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          What is £100 from each year worth in 2026?
        </h2>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>£100 in</th>
                <th className={thClass}>Worth in 2026</th>
                <th className={thClass}>Total price rise since</th>
                <th className={thClass}>Average inflation a year</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {HUNDRED_ROWS.map(({ year, result }) => (
                <tr key={year}>
                  <td
                    className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}
                  >
                    {year}
                  </td>
                  <td className={tdClass}>{gbp.format(result.equivalent)}</td>
                  <td className={tdClass}>
                    {result.totalChangePercent.toFixed(1)}%
                  </td>
                  <td className={tdClass}>
                    {result.averageAnnualPercent.toFixed(2)}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={bodyClass}>
          The long view is the honest one: £100 in 1988, the first
          year of ONS CPI data, is {gbp.format(HUNDRED_1988.equivalent)}{" "}
          in 2026 — prices have close to tripled in 38 years even
          though most individual years felt unremarkable. Compounding
          is quiet. It is also why cash savings need a return above
          inflation to grow in real terms, and why pension pots are
          judged against inflation rather than against zero.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Are your savings actually beating inflation?
        </h2>
        <p className={bodyClass}>
          A savings balance can grow every year and still buy less.
          The test is the real return: divide one plus the interest
          rate you actually keep, after any tax on the interest, by
          one plus inflation, then subtract one. At the latest CPI
          rate of 3.6% in the 12 months to November 2026, an account
          paying 4% tax-free has a real return of about 0.39% a
          year — £10,000 becomes £10,400, but that buys only about
          £10,039 worth of goods in today&apos;s money. An account
          paying 2% turns £10,000 into £10,200, which buys about
          £9,846 in today&apos;s money: the statement shows a gain
          while spending power falls by about 1.5%. That is why the
          headline savings rate alone tells you little — compare
          the after-tax rate with CPI over the same period, and use
          the calculator above with your starting balance and year
          to see what standing still required.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Rent, the State Pension and student loans do not all follow CPI
        </h2>
        <p className={bodyClass}>
          Three of the biggest household figures move on their own
          rules. Private rents rose 3.8% in the 12 months to
          October 2026, to an average of £1,411 a month across the
          UK (ONS Price Index of Private Rents, published 18
          November 2026) — slightly faster than CPI at 3.6%, and
          rent is a far bigger share of a renter&apos;s budget than
          of the average basket. The State Pension rises each April
          under the triple lock — the highest of September CPI,
          average earnings growth, or 2.5% — so for April 2027 the
          3.9% earnings figure beats September 2026 CPI of 3.5%,
          while most other benefits rise by that 3.5% CPI figure
          (government uprating statement, 28 October 2026).
          Student loan interest is different again: it is linked
          to RPI, not CPI, using the March figure — 4.1% for the
          year from 1 September 2026, with Plan 2 and postgraduate
          rates capped at 6% instead of RPI plus 3%. When a bill, a
          pension or a loan balance moves by a different percentage
          from headline inflation, this is usually why.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          The ONS CPI data behind this calculator, printed in full
        </h2>
        <p className={bodyClass}>
          Most inflation calculators hide their data. Here is every
          figure this one uses: the ONS Consumer Prices Index
          (series D7BT, 2015 = 100) as calendar-year averages, with
          the published annual rate (series D7G7) beside it. 2026 is
          the latest monthly index, November 2026, because the 2026
          annual average does not exist until early 2027; CPI rose
          3.6% in the 12 months to November 2026, unchanged from
          October.
        </p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Year</th>
                <th className={thClass}>CPI index (2015 = 100)</th>
                <th className={thClass}>Annual inflation rate</th>
                <th className={thClass}>£100 then, in 2026 money</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {CPI_YEARS.map((row) => (
                <tr key={row.year}>
                  <td
                    className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}
                  >
                    {row.year}
                    {row.year === 2026 ? " (Nov, latest month)" : ""}
                  </td>
                  <td className={tdClass}>{row.index.toFixed(1)}</td>
                  <td className={tdClass}>
                    {row.annualRate === null
                      ? "—"
                      : `${row.annualRate.toFixed(1)}%`}
                  </td>
                  <td className={tdClass}>
                    {gbp.format(
                      calculateUkInflation({
                        amount: 100,
                        startYear: row.year,
                        endYear: 2026,
                      }).equivalent,
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Source: Office for National Statistics, Consumer price
          inflation time series D7BT and D7G7 (dataset MM23), read
          17 December 2026; last published 16 December 2026. Annual
          figures are calendar-year averages, not December to
          December. ONS publishes to one decimal place, so a rate
          recomputed from the rounded index can differ from the
          published rate by about 0.1 percentage points in a single
          year.
        </p>
      </section>

<section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Money before 1988, purchasing power and who benefits from inflation
        </h2>
        <p className={bodyClass}>
          This calculator uses ONS CPI data from 1988, so it answers questions like what £100 in 1990 is worth today — £258.50 in 2026 on the table above — but it cannot price £50 in 1980, six shillings, or £10,000 in 1850. Those need the Bank of England inflation calculator, which stitches together older price series; mixing the two without saying so would give a false sense of precision. The same care applies to a historical salary: put the salary and its year into the calculator, then compare the result with pay today to see whether that job paid more or less in purchasing power, in buying power.
        </p>
        <p className={bodyClass}>
          Inflation quietly transfers purchasing power. Borrowers with fixed-rate debts benefit, because they repay in pounds worth less than the pounds they borrowed; savers holding cash and workers whose pay rises lag prices lose. Looking forward is only ever illustrative: £1 million in 30 years would be worth about £552,000 in today&apos;s money if inflation averaged the Bank of England 2% target, and about £346,000 if it averaged 3.6%, the November 2026 CPI rate. That gap is why pension and savings decisions are judged against inflation, and why our <Link href="/pay-rise-calculator" className={linkClass}>pay rise calculator</Link> compares your rise with prices rather than with zero.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Methodology and limitations
        </h2>
        <p className={bodyClass}>
          The calculator multiplies the amount by the ratio of the
          two years&apos; CPI index values — the same method the Bank
          of England inflation calculator uses, with calendar-year
          averages for past years and the latest monthly index for
          the current year. It covers 1988 onwards, the span of
          genuine ONS CPI data; earlier years on other calculators
          rely on modelled estimates from RPI and older price
          indices, which this page does not reproduce. CPI excludes
          most housing costs (CPIH includes them) and is an average
          basket, so your personal inflation rate will differ. This
          is a measuring tool, not financial advice. Related money
          checks: the <Link href="/monthly-salary-calculator" className={linkClass}>monthly salary calculator</Link>{" "}
          for what a salary pays each month, the{" "}
          <Link href="/minimum-wage-calculator" className={linkClass}>minimum wage calculator</Link>{" "}
          for the legal floor that rises each April, pension saving
          through <Link href="/salary-sacrifice-calculator" className={linkClass}>salary sacrifice</Link>,
          and care-funding income from the{" "}
          <Link href="/immediate-needs-annuity-calculator" className={linkClass}>immediate needs annuity calculator</Link>.
          Household bills that rise faster than CPI are the other half
          of the squeeze: average Band D council tax in England rose
          4.9% for 2026/27, and the{" "}
          <Link href="/council-tax-calculator" className={linkClass}>council tax calculator</Link>{" "}
          shows your own bill by band as a share of monthly take-home
          pay.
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
          Run your salary and its start year through the calculator
          above, then take that figure to the{" "}
          <Link href="/pay-rise-calculator" className={linkClass}>
            pay rise calculator
          </Link>{" "}
          — it shows what a rise that matches inflation does to
          your monthly take-home pay after tax and National
          Insurance.
        </p>
      </section>

      <RelatedCalculators href="/uk-inflation-calculator" />
      <RelatedGuides
        guides={[
          {
            href: "/blog/pension-annuity-comparison-uk",
            title: "Pension Annuity Comparison UK",
            description:
              "How annuity income options — level, rising and inflation-linked — compare, and what inflation does to a fixed income over retirement.",
          },
        ]}
      />
      <ShareButtons />
      <ReviewCard />
      <SubscribeBox />
    </div>
  );
}
