import type { Metadata } from "next";
import { pageMetadata } from "@/utils/metadata";
import Link from "next/link";
import IncomeTaxBandsTool from "@/components/IncomeTaxBandsTool";
import { AppConfig } from "@/utils/AppConfig";
import SubscribeBox from "@/components/SubscribeBox";
import ReviewCard from "@/components/ReviewCard";
import ShareButtons from "@/components/ShareButtons";
import RelatedCalculators from "@/components/RelatedCalculators";

export const metadata: Metadata = pageMetadata(
  "/income-tax-bands",
  "Income Tax Bands UK 2026/27 — Which Band Am I In?",
  "See exactly which UK income tax band you are in for 2026/27: enter your income and watch it split across the bands, with the full England and Scotland tables, the £100,000 Personal Allowance taper and the 60% tax trap on your own figures.",
);

const FAQS: { question: string; answer: string }[] = [
  {
    question: "How much can I earn before I have to pay 40% tax?",
    answer:
      "In England, Wales and Northern Ireland the 40% rate starts at £50,270 of income in 2026/27 — £12,570 of Personal Allowance plus £37,700 taxed at 20%. In Scotland the higher rate is 42% and starts at £43,662, with a 21% intermediate rate below it. Remember only the slice above the line is taxed at 40% — earning £1 over does not put your whole income in the higher band.",
  },
  {
    question: "Is it better to earn £50,000 or £55,000 in the UK?",
    answer:
      "£55,000 leaves you better off — a pay rise always does. The extra £5,000 crosses into the 40% band for part of it: the tax on £50,000 is £7,486 and on £55,000 it is £9,432, so you keep £3,054 of the rise before National Insurance. The idea that crossing a band can make you worse off is a myth — bands only ever apply to the slice inside them.",
  },
  {
    question: "Is £50,000 the worst salary to earn in the UK?",
    answer:
      "No — the harshest stretch of the whole system is £100,000 to £125,140, where the Personal Allowance is withdrawn and the effective rate hits 60% in England (higher still in Scotland). At £50,000 your top rate steps from 28% (20% tax + 8% National Insurance) to 42% (40% tax + 2% National Insurance), which is noticeable but nowhere near the 60% zone.",
  },
  {
    question: "How can I avoid paying 40% tax?",
    answer:
      "You cannot switch the bands off, but pension contributions move income out of them: a contribution takes the money out of your taxed pay (or extends your basic-rate band), so income that would have been taxed at 40% is taxed later, in retirement, usually at a lower rate. Salary sacrifice through an employer does the same before tax is worked out. The adjusted net income calculator shows the effect on the £100,000 line as well.",
  },
  {
    question: "How much can a pensioner earn before paying tax in the UK?",
    answer:
      "The same as everyone else: the Personal Allowance is £12,570 in 2026/27, and the State Pension counts towards it. A full new State Pension is £241.30 a week in 2026/27 — £12,547.60 a year, only £22.40 below the allowance — so even a small private pension or part-time income can bring a tax bill, usually collected through a tax code on the private pension. The bands above £12,570 are identical for pension income and earnings.",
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
  name: "Income Tax Bands Tool",
  url: `${AppConfig.siteUrl}/income-tax-bands`,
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

const ENGLAND_ROWS: [string, string, string][] = [
  ["Personal Allowance", "Up to £12,570", "0%"],
  ["Basic rate", "£12,571 to £50,270", "20%"],
  ["Higher rate", "£50,271 to £125,140", "40%"],
  ["Additional rate", "Over £125,140", "45%"],
];

const SCOTLAND_ROWS: [string, string, string][] = [
  ["Personal Allowance", "Up to £12,570", "0%"],
  ["Starter rate", "£12,571 to £16,537", "19%"],
  ["Basic rate", "£16,538 to £29,526", "20%"],
  ["Intermediate rate", "£29,527 to £43,662", "21%"],
  ["Higher rate", "£43,663 to £75,000", "42%"],
  ["Advanced rate", "£75,001 to £125,140", "45%"],
  ["Top rate", "Over £125,140", "48%"],
];

function BandTable({ rows }: { rows: [string, string, string][] }) {
  return (
    <div className={tableWrapClass}>
      <table className="w-full text-left text-sm table-stack">
        <thead>
          <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
            <th className={thClass}>Band</th>
            <th className={thClass}>Income in 2026/27</th>
            <th className={thClass}>Rate</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
          {rows.map(([band, range, rate]) => (
            <tr key={band}>
              <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>{band}</td>
              <td className={tdClass}>{range}</td>
              <td className={tdClass}>{rate}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function IncomeTaxBandsPage() {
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
          Income Tax Bands UK 2026/27 — Which Band Am I In?
        </h1>
        {/* Answer-first intro (40–60 words). */}
        <p className={bodyClass}>
          Type in your income and this tool splits it across the
          2026/27 tax bands, slice by slice, so you can see which band
          you are really in and what each slice costs you. It covers
          England, Wales and Northern Ireland and — with its own six
          bands — Scotland, and it shows the £100,000 Personal
          Allowance taper, the 60% tax trap, on your own figures
          rather than in the abstract.
        </p>
        <p className={bodyClass}>
          UK Payroll Calculators is a free UK hub of payroll and tax
          calculators built on the official GOV.UK figures. Most tax
          band pages are a static table — some even round £12,570 to
          “£13K”, and many leave Scotland out of the main table
          altogether. This page gives you both full tables and a tool
          that puts your own income through them.
        </p>
      </section>

      <IncomeTaxBandsTool />

      <section className="space-y-3">
        <h2 className={h2Class}>
          The 2026/27 bands: England, Wales and Northern Ireland
        </h2>
        <p className={bodyClass}>
          For 2026/27 the Personal Allowance is £12,570 and the basic
          rate is 20% on the next £37,700, per GOV.UK&apos;s Income
          Tax rates and Personal Allowances. Only the slice of income
          inside a band is taxed at that band&apos;s rate — nobody
          pays 40% on everything the moment they cross £50,270.
        </p>
        <BandTable rows={ENGLAND_ROWS} />
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>The 2026/27 bands: Scotland</h2>
        <p className={bodyClass}>
          Scottish taxpayers pay Scottish rates on their earnings and
          pension income, set by the Scottish Parliament — six bands
          instead of three, starting lower and ending higher. Savings
          and dividend income still use the UK-wide rates even in
          Scotland. On an income of £110,000 the Scottish split comes
          to £37,482.05 of tax against £33,432.00 in England — a
          difference of £4,050.05 a year, which is why the tool above
          asks where you pay tax before it shows you a single figure.
          Directors in Scotland live the split directly — Scottish
          bands on the salary, UK-wide rates on the dividends — which
          the{" "}
          <Link href="/director-salary-calculator" className={linkClass}>
            director salary &amp; dividend calculator
          </Link>{" "}
          models as one calculation.
        </p>
        <BandTable rows={SCOTLAND_ROWS} />
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>What is the 60% tax trap?</h2>
        <p className={bodyClass}>
          Between £100,000 and £125,140, your Personal Allowance is
          taken away at £1 for every £2 you earn over £100,000. So an
          extra £100 of income in that zone does not just get taxed —
          it also removes £50 of tax-free allowance, which is then
          taxed too. At the 40% rate the maths is £100 × 40% plus
          £50 × 40% = £60 of tax on £100 of income: an effective rate
          of 60%, higher than the 45% additional rate that applies
          once the allowance is gone. In Scotland the same trap bites
          at the 42% and 45% rates, giving effective rates of 63% and
          67.5%. Try £110,000 in the tool: the tax is £33,432 in
          England, the allowance has already shrunk to £7,570, and the
          next £100 is taxed at 60%. The standard escape is a pension
          contribution, which brings adjusted net income back down —
          the{" "}
          <Link href="/adjusted-net-income-calculator" className={linkClass}>
            adjusted net income calculator
          </Link>{" "}
          works out how much would restore your allowance in full,
          and the{" "}
          <Link href="/salary-sacrifice-calculator" className={linkClass}>
            salary sacrifice calculator
          </Link>{" "}
          shows the same trick arranged through an employer.
        </p>
        <p className={bodyClass}>
          Partner tip: before you pay more into a pension, it is
          worth checking you have found every pot you already own —
          many people lose track of one from an old job. PensionHunter
          offers a free check, and paid reports that show where
          pensions from past jobs may be held.{" "}
          <a
            href="https://pensionhunter.ai/pension-checker?partner=payrollcalc&utm_source=partner-payrollcalc&utm_medium=referral&utm_campaign=affiliate"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            Run the free pension check
          </a>{" "}
          (affiliate link — we may earn a commission at no extra cost
          to you).
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>Are the tax bands changing in 2027?</h2>
        <p className={bodyClass}>
          No. GOV.UK&apos;s published rates show the same bands for
          2027/28 as for 2026/27 — a Personal Allowance of £12,570 and
          a basic-rate band of £37,700 in both years. Frozen bands
          are why the question “which band am I in?” changes its
          answer even when the bands do not move: a pay rise that
          merely matches inflation still pushes more of your income
          over the £50,270 line, so a little more of you is taxed at
          40% each year. It is also worth adding National Insurance to
          the picture, because the two together set your real top
          rate: in the basic band you pay 20% tax plus 8% National
          Insurance (28% in total), in the higher band 40% plus 2%
          (42%), and over the additional threshold 45% plus 2% (47%)
          — except inside the £100,000 taper zone, where the
          allowance withdrawal lifts the tax part alone to 60%.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>Worked examples</h2>
        <p className={bodyClass}>
          <strong>£50,000 in England.</strong> Personal Allowance
          £12,570, then £37,430 at 20% — total tax £7,486. Everything
          sits in the basic band, but only just: the next £270 of
          income is still at 20%, and everything after that is at 40%.
        </p>
        <p className={bodyClass}>
          <strong>£110,000 in England.</strong> The allowance has
          shrunk to £7,570. The split is £7,570 at 0%, £37,700 at 20%
          (£7,540) and £64,730 at 40% (£25,892) — £33,432 in total.
          The same income in Scotland is £37,482.05, because the
          Scottish higher rate is 42% and starts at £43,662 rather
          than £50,270. The{" "}
          <Link href="/salary-calculator-scotland" className={linkClass}>
            Scotland salary calculator
          </Link>{" "}
          takes the comparison further, into take-home pay after
          National Insurance.
        </p>
        <p className={bodyClass}>
          Once you know your band, the{" "}
          <Link href="/payslip-calculator" className={linkClass}>
            payslip calculator
          </Link>{" "}
          shows the month-by-month version with National Insurance
          included, the{" "}
          <Link href="/40k-after-tax-uk" className={linkClass}>
            take-home pay calculator
          </Link>{" "}
          gives the yearly net figure, and if the income is from your
          own business the{" "}
          <Link href="/self-employed-tax-calculator" className={linkClass}>
            self employed tax calculator
          </Link>{" "}
          runs the same bands on profit instead of salary.
        </p>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Sources: GOV.UK — “Income Tax rates and Personal
          Allowances: current rates and allowances” (2026/27:
          Personal Allowance £12,570, basic-rate limit £50,270,
          additional-rate threshold £125,140, taper of £1 per £2 over
          £100,000) and “Income Tax in Scotland: current rates”
          (2026/27 Scottish bands). Last verified: 29 November 2026.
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
          The split uses the standard Personal Allowance with its
          taper and the main rates for earnings and pension income.
          Savings and dividend income have their own allowances and
          rates, and things like the Marriage Allowance, Gift Aid and
          pension contributions change the picture — the linked
          calculators cover those cases.
        </p>
      </section>

      <RelatedCalculators href="/income-tax-bands" />
      <ShareButtons />
      <ReviewCard />
      <SubscribeBox />
    </div>
  );
}
