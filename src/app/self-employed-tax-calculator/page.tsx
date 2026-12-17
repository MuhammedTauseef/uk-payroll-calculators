import type { Metadata } from "next";
import { pageMetadata } from "@/utils/metadata";
import Link from "next/link";
import SelfEmployedTaxCalculator from "@/components/SelfEmployedTaxCalculator";
import { AppConfig } from "@/utils/AppConfig";
import SubscribeBox from "@/components/SubscribeBox";
import ReviewCard from "@/components/ReviewCard";
import ShareButtons from "@/components/ShareButtons";
import RelatedCalculators from "@/components/RelatedCalculators";

export const metadata: Metadata = pageMetadata(
  "/self-employed-tax-calculator",
  "Self Employed Tax Calculator — Tax, Class 4 & Payments on Account 2026/27",
  "Enter turnover and expenses to see your 2026/27 Income Tax, Class 4 National Insurance, Class 2 position and student loan — plus the true first-year total with payments on account, and Scottish rates if you pay tax in Scotland.",
);

const FAQS: { question: string; answer: string }[] = [
  {
    question: "How much can I earn before I pay 20% tax?",
    answer:
      "Your first £12,570 of profit is tax-free (the Personal Allowance). The next slice, up to £50,270 of profit, is taxed at 20% in England, Wales and Northern Ireland. Class 4 National Insurance starts at the same £12,570 point, at 6% — so on profit between £12,570 and £50,270 you pay 26p in the pound altogether, even though only 20p of it is called tax.",
  },
  {
    question: "What expenses can I claim as a self-employed person?",
    answer:
      "Costs you incur wholly and exclusively for the work: materials, tools, stock, premises, travel to jobs (not ordinary commuting), phone and software, accountancy, insurance, advertising and a share of home costs if you work from home. Keep records of everything. If your expenses are under £1,000, the trading allowance is simpler and worth more — the calculator can apply it instead. Capital items like vans and machinery go through capital allowances rather than expenses.",
  },
  {
    question: "As a sole trader, how do I pay taxes?",
    answer:
      "You register for Self Assessment by 5 October after the tax year you started, file a return by 31 January, and pay the bill the same day. If the bill is £1,000 or more you also start payments on account — advance instalments towards the next year, due 31 January and 31 July. There is no employer deducting anything as you go, which is why putting a share of every payment aside as it arrives is the habit that saves people.",
  },
  {
    question: "Do self-employed people pay 20% tax?",
    answer:
      "On most of their profit, the Income Tax rate is 20% — but that is not the whole bill. Add Class 4 National Insurance at 6% and the real rate on profit between £12,570 and £50,270 is 26%. Above £50,270 it becomes 40% tax plus 2% Class 4, so 42%. Below £12,570 there is no tax and no Class 4 at all.",
  },
  {
    question: "Can I reduce my payments on account?",
    answer:
      "Yes — if you expect this year's profit to be lower than last year's, you can ask HMRC (online or on form SA303) to reduce the payments. Be careful: if you reduce them too far, HMRC charges interest on the shortfall from the due date, as if you had underpaid. Reducing them because work has genuinely dried up is exactly what the option is for; reducing them to ease cash flow while profits hold up is where people get caught.",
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
  name: "Self Employed Tax Calculator",
  url: `${AppConfig.siteUrl}/self-employed-tax-calculator`,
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

const tableWrapClass =
  "overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm";
const thClass = "px-4 py-2 font-semibold text-slate-700 dark:text-slate-300";
const tdClass = "px-4 py-2";
const bodyClass =
  "max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300";
const linkClass =
  "font-semibold text-brand-700 dark:text-brand-300 underline decoration-brand-300 underline-offset-2 hover:text-brand-800 dark:hover:text-brand-300";
const h2Class = "text-xl font-semibold text-slate-900 dark:text-slate-50";

export default function SelfEmployedTaxCalculatorPage() {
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
          Self Employed Tax Calculator
        </h1>
        {/* Answer-first intro (40–60 words). */}
        <p className={bodyClass}>
          Enter what you took in and what the work cost you, and this
          calculator works out your 2026/27 Income Tax, Class 4 and
          Class 2 National Insurance and any student loan repayment on
          the profit. It then shows the figure most calculators hide:
          your first 31 January payment, with payments on account
          added. Scottish taxpayers get the Scottish bands — the
          calculator asks where you pay tax before it works anything
          out.
        </p>
        <p className={bodyClass}>
          UK Payroll Calculators is a free UK hub of payroll and tax
          calculators built on the official GOV.UK figures. GOV.UK&apos;s
          own estimator still covers 2025/26 only, and the best-known
          private calculators take profit as a single figure with no
          Scotland option. This one starts from turnover and expenses,
          covers both nations, and shows the whole first-year cost.
        </p>
      </section>

      <SelfEmployedTaxCalculator />

      <section className="space-y-3">
        <h2 className={h2Class}>How much tax will I pay for self-employed work?</h2>
        <p className={bodyClass}>
          You are taxed on profit — turnover minus allowable expenses —
          not on everything you take in. For 2026/27 the Class 4
          National Insurance rate is 6% on profits between £12,570 and
          £50,270, and 2% above that, per GOV.UK&apos;s self-employed
          National Insurance rates. Income Tax sits on top: nothing on
          the first £12,570, then 20% up to £50,270 of profit and 40%
          beyond. Class 2 costs nothing at all once profits reach
          £7,105 — the year is treated as paid and counts towards your
          State Pension.
        </p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Profit in 2026/27</th>
                <th className={thClass}>Income Tax</th>
                <th className={thClass}>Class 4 National Insurance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Up to £12,570</td>
                <td className={tdClass}>0%</td>
                <td className={tdClass}>0%</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>£12,571 to £50,270</td>
                <td className={tdClass}>20%</td>
                <td className={tdClass}>6%</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>£50,271 to £125,140</td>
                <td className={tdClass}>40%</td>
                <td className={tdClass}>2%</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Over £125,140</td>
                <td className={tdClass}>45%</td>
                <td className={tdClass}>2%</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className={bodyClass}>
          In Scotland the Income Tax bands are different — six rates
          from 19% to 48% — while Class 4 stays the same UK-wide. Pick
          Scotland in the calculator and every figure switches.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>Why does it feel like I am paying 30% tax?</h2>
        <p className={bodyClass}>
          Because in the band where most sole traders sit, the real
          rate is 26%: 20% Income Tax plus 6% Class 4 National
          Insurance on the same slice of profit. Then January makes it
          feel worse. Your first big payment is not one year&apos;s
          bill — it is the bill plus half of next year&apos;s, as a
          payment on account. Someone whose profit grows from nothing
          to £50,000 owes £9,731.80 for the year, but the cheque they
          write on 31 January is £14,597.70, with another £4,865.90
          due the following July. The advance payments are credited
          against next year&apos;s bill, so it evens out — but only if
          the cash is there. Putting aside roughly a quarter of every
          payment as it arrives is the simple defence, and the{" "}
          <Link href="/side-hustle-tax-calculator-uk" className={linkClass}>
            side hustle tax calculator
          </Link>{" "}
          covers the smaller-scale version of the same sums for people
          trading alongside a job.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>Your first year, step by step</h2>
        <p className={bodyClass}>
          The dates are fixed, and missing the first one is the most
          common early mistake. You register for Self Assessment by 5
          October in the year after the tax year you started trading —
          start in 2026/27 and the deadline is 5 October 2027. You
          file the return and pay the bill by 31 January following
          the tax year. From that first January, payments on account
          begin if the bill is £1,000 or more: half again on the same
          day, half on 31 July. There is one exception worth knowing —
          no payments on account are due if more than 80% of your tax
          was already collected at source, which is why people who
          trade alongside a PAYE job sometimes escape them in the
          first year. Keep every invoice, receipt and bank statement
          as you go: the profit figure is only as good as the records
          behind it, and HMRC can ask to see them.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>A worked example: £50,000 of profit</h2>
        <p className={bodyClass}>
          A sole trader in England takes £60,000 and spends £10,000 on
          materials, travel and software, leaving a profit of £50,000.
          Income Tax: the first £12,570 is covered by the Personal
          Allowance, and the remaining £37,430 is taxed at 20% —
          £7,486. Class 4: 6% of the same £37,430 slice (profits
          between £12,570 and £50,270) — £2,245.80. Class 2: nothing,
          because profits are over £7,105 and the year is treated as
          paid. Total bill £9,731.80, and the trader keeps £40,268.20
          before any student loan. Because the bill is over £1,000,
          payments on account apply: £4,865.90 on top of the bill on
          31 January — £14,597.70 in one day — and £4,865.90 more on
          31 July. The calculator above runs exactly this example if
          you enter £60,000 of turnover and £10,000 of expenses.
        </p>
        <p className={bodyClass}>
          The habit that makes all of this painless is keeping the
          figures as you go rather than rebuilding them in January —
          an accounting app such as{" "}
          <a
            href="https://go.zoho.com/aG2O"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            Zoho Books
          </a>{" "}
          records income and expenses through the year, so the profit
          figure is always there. If you invoice clients, the{" "}
          <Link href="/free-invoice-generator-uk" className={linkClass}>
            free invoice generator
          </Link>{" "}
          keeps the paperwork tidy, and if the work grows into a
          company, the{" "}
          <Link href="/ir35-calculator" className={linkClass}>
            IR35 calculator
          </Link>{" "}
          and{" "}
          <Link href="/day-rate-calculator" className={linkClass}>
            day rate calculator
          </Link>{" "}
          cover the contracting side.
        </p>
        <p className="max-w-2xl text-sm leading-relaxed text-slate-500 dark:text-slate-400">
          We may earn a commission from some providers if you sign up
          after visiting them — it never changes the price you pay,
          and providers cannot pay to be ranked or included.
        </p>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Sources: GOV.UK — “Income Tax rates and Personal
          Allowances” (2026/27 bands); “Self-employed National
          Insurance rates” (Class 4 at 6% and 2%, Class 2 treated as
          paid from £7,105, voluntary Class 2 £3.65 a week);
          “Tax-free allowances on property and trading income” (£1,000
          trading allowance); “Understand your Self Assessment tax
          bill: payments on account”. Last verified: 29 November
          2026.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className={h2Class}>Frequently asked questions</h2>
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
        <p className="max-w-2xl text-sm leading-relaxed text-slate-500 dark:text-slate-400">
          This calculator covers a sole trader&apos;s trading profit
          for 2026/27. It does not cover capital allowances in detail,
          losses, the Construction Industry Scheme, VAT, or a year
          where you also had employment income — those change the
          sums. If your affairs are mixed, an accountant&apos;s first
          check is usually money well spent.
        </p>
      </section>

      <section className="space-y-3">
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Once the bill is worked out, January also carries the first
          advance instalment towards next year. The{" "}
          <Link href="/payment-on-account-calculator" className="font-semibold text-brand-700 dark:text-brand-300 underline decoration-brand-300 underline-offset-2">
            payment on account calculator
          </Link>{" "}
          shows both instalments, the £1,000 and 80% exemptions, and the
          reduction you can claim if income falls.
        </p>
      </section>

      <RelatedCalculators href="/self-employed-tax-calculator" />
      <ShareButtons />
      <ReviewCard />
      <SubscribeBox />
    </div>
  );
}
