import type { Metadata } from "next";
import { pageMetadata } from "@/utils/metadata";
import Link from "next/link";
import ChildBenefitCalculator from "@/components/ChildBenefitCalculator";
import { AppConfig } from "@/utils/AppConfig";
import SubscribeBox from "@/components/SubscribeBox";
import ReviewCard from "@/components/ReviewCard";
import ShareButtons from "@/components/ShareButtons";
import RelatedCalculators from "@/components/RelatedCalculators";

export const metadata: Metadata = pageMetadata(
  "/child-benefit-calculator",
  "Child Benefit Calculator — Amount & High Income Charge (HICBC)",
  "Work out how much Child Benefit your family gets per week, month and year, and the High Income Child Benefit Charge at incomes between £60,000 and £80,000 — with both partners' incomes, pension and Gift Aid deductions, and the claim or opt-out choice compared.",
);

const FAQS: { question: string; answer: string }[] = [
  {
    question: "What salary is too high for Child Benefit?",
    answer:
      "There is no salary that stops you claiming. The clawback starts when one partner's income passes £60,000 and grows by 1% of the benefit for every £200 over that. At £80,000 the charge takes back 100% — you can still claim, and there are good reasons to (see the National Insurance credits point), but you would repay every penny through the charge.",
  },
  {
    question: "Whose income counts for the charge — mine or my partner's?",
    answer:
      "The higher earner's income, whoever claims the benefit. A couple where one earns £70,000 and the other £25,000 faces the charge on the £70,000 income even if the lower earner is the claimant. It is individual income, not household income — two partners earning £55,000 each (£110,000 between them) pay no charge at all.",
  },
  {
    question: "How can I check my Child Benefit payments?",
    answer:
      "Payments go in every 4 weeks (weekly for single parents and some families on benefits) and show on your bank statement from HMRC. If a payment looks wrong, check the number of children and rates first — £27.05 a week for the eldest child and £17.90 for each other child — then contact the Child Benefit Office. A child turning 16 only stops payments if they leave approved education or training.",
  },
  {
    question: "What happens to my Child Benefit if I earn over £60,000?",
    answer:
      "The payments keep coming unless you stop them. What changes is that the higher earner owes the High Income Child Benefit Charge, collected through Self Assessment (or the tax code for charges of £500 or less). The charge is 1% of the benefit for every £200 of income over £60,000. Failing to tell HMRC is where the fines come from — the charge applies whether or not you knew about it.",
  },
  {
    question: "Should I stop Child Benefit if I earn over £80,000?",
    answer:
      "Stop the payments if you like — at £80,000 the charge takes back everything anyway — but do not cancel the claim itself. Keeping the claim live, with payments stopped, protects the National Insurance credits of the parent who is at home or earning less, and credits count towards the State Pension. Registering the claim costs nothing and the payments can be restarted if your income drops.",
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
  name: "Child Benefit Calculator",
  url: `${AppConfig.siteUrl}/child-benefit-calculator`,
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

export default function ChildBenefitCalculatorPage() {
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
          Child Benefit Calculator
        </h1>
        {/* Answer-first intro (40–60 words). */}
        <p className={bodyClass}>
          Enter your children and both partners&apos; incomes, and
          this calculator shows your Child Benefit per week, per
          payment and per year, then works out the High Income Child
          Benefit Charge on the higher earner&apos;s income after
          pension contributions and Gift Aid. It also compares
          claiming, stopping the payments, and not claiming, so the
          State Pension credits are not lost by mistake. Child Benefit
          is the same across the whole UK.
        </p>
        <p className={bodyClass}>
          UK Payroll Calculators is a free UK hub of payroll and tax
          calculators built on the official GOV.UK figures. GOV.UK&apos;s
          own Child Benefit calculator takes one income at a time and
          leaves you to work out your adjusted net income yourself.
          This one walks through the deductions for both partners and
          states its method, so you can see exactly where the number
          came from.
        </p>
      </section>

      <ChildBenefitCalculator />

      <section className="space-y-3">
        <h2 className={h2Class}>How much is Child Benefit per child per month?</h2>
        <p className={bodyClass}>
          Child Benefit is £27.05 a week for the eldest or only
          child and £17.90 a week for each additional child, per
          GOV.UK&apos;s Child Benefit rates. It is paid every 4 weeks,
          so a family with two children receives £179.80 per payment,
          which works out at £194.78 a month and £2,337.40 a year. A
          family with three children gets £62.85 a week — £251.40
          every 4 weeks and £3,268.20 a year. There is no limit on
          how many children you can claim for.
        </p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Children</th>
                <th className={thClass}>Per week</th>
                <th className={thClass}>Every 4 weeks</th>
                <th className={thClass}>Per year (weekly × 52)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>1</td>
                <td className={tdClass}>£27.05</td>
                <td className={tdClass}>£108.20</td>
                <td className={tdClass}>£1,406.60</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>2</td>
                <td className={tdClass}>£44.95</td>
                <td className={tdClass}>£179.80</td>
                <td className={tdClass}>£2,337.40</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>3</td>
                <td className={tdClass}>£62.85</td>
                <td className={tdClass}>£251.40</td>
                <td className={tdClass}>£3,268.20</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>4</td>
                <td className={tdClass}>£80.75</td>
                <td className={tdClass}>£323.00</td>
                <td className={tdClass}>£4,199.00</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className={bodyClass}>
          A note on method, because calculators disagree: our yearly
          figure is the weekly rate × 52. GOV.UK&apos;s own calculator
          annualises the same two-child case to £2,382.35, which makes
          its charge £1,191 against our £1,168.70 — a difference of
          exactly one week&apos;s benefit. The weekly and 4-weekly
          amounts, the ones that reach your bank account, are the
          same either way; we state our method so you can follow the
          arithmetic.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>Can I get Child Benefit if I earn £70,000?</h2>
        <p className={bodyClass}>
          Yes — and you keep half of it. At an income of £70,000 you
          are £10,000 over the £60,000 line, which is 50 steps of
          £200, so the charge takes back 50% of the benefit. For two
          children that is a charge of £1,168.70 on a benefit of
          £2,337.40, leaving £1,168.70 in your pocket. The charge is
          paid by the higher earner through Self Assessment, even if
          the other partner is the one who claims. What catches
          families out is not knowing: the benefit arrives, nobody
          files, and the charge plus penalties surfaces years later.
          The{" "}
          <Link href="/adjusted-net-income-calculator" className={linkClass}>
            adjusted net income calculator
          </Link>{" "}
          shows the same income figure the charge is based on, in
          full.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>
          How pension contributions bring the charge down
        </h2>
        <p className={bodyClass}>
          The charge is based on adjusted net income — your income
          after pension contributions and Gift Aid donations are taken
          off (using the full amounts, including the tax relief added
          on top). That gives a real lever. The higher earner on
          £70,000 who pays £10,000 into a pension across the year
          brings their adjusted net income to £60,000 and the charge
          falls to nothing: the family keeps the whole £2,337.40, and
          the £10,000 is in a pension rather than lost. The calculator
          above has boxes for both partners&apos; pension and Gift Aid
          figures so you can test the effect before the tax year ends.
          The{" "}
          <Link href="/pension-drawdown-calculator" className={linkClass}>
            pension drawdown calculator
          </Link>{" "}
          and the{" "}
          <Link href="/salary-sacrifice-calculator" className={linkClass}>
            salary sacrifice calculator
          </Link>{" "}
          cover the pension side in more depth, and families with
          childcare costs should check the{" "}
          <Link href="/childcare-calculator" className={linkClass}>
            childcare calculator
          </Link>{" "}
          too — the same £100,000 line that removes the Personal
          Allowance also ends Tax-Free Childcare.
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
        <h2 className={h2Class}>Is Child Benefit paid every 4 weeks or monthly?</h2>
        <p className={bodyClass}>
          Every 4 weeks, into the claimant&apos;s bank account —
          13 payments a year, which is why the monthly figure on this
          page is the yearly amount divided by 12 rather than a real
          payment. Single parents and families receiving certain
          benefits can ask to be paid weekly instead. Payments usually
          start a few weeks after the claim is registered, and a
          claim can be backdated by up to 3 months, so registering a
          new baby promptly is worth money as well as pension credits.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>What age does Child Benefit stop?</h2>
        <p className={bodyClass}>
          Payments stop on the 31 August after your child&apos;s 16th
          birthday — unless they stay in approved education or
          training (A-levels, GCSEs, many college courses, but not
          university), in which case they can continue until the age
          of 20. HMRC writes to ask about your child&apos;s plans
          before they turn 16; reply, or the payments stop by default
          even when your child is staying on. Separated parents working
          out the wider picture can also use the{" "}
          <Link href="/cms-calculator" className={linkClass}>
            CMS calculator
          </Link>{" "}
          for child maintenance, and the{" "}
          <Link href="/council-energy-support-finder" className={linkClass}>
            council energy support finder
          </Link>{" "}
          if energy costs are part of the pressure.
        </p>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Sources: GOV.UK — “Child Benefit: What you&apos;ll get”
          (rates of £27.05 and £17.90 a week, read 29 November 2026)
          and “High Income Child Benefit Charge” (£60,000 start, 1%
          per £200, full clawback at £80,000, higher earner pays).
          Last verified: 29 November 2026.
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
          This calculator uses the published rates and the standard
          adjusted net income definition. Income from every source
          counts towards the £60,000 line, and some cases — partners
          who separated during the year, income from abroad — have
          extra rules. If your charge is large or your circumstances
          changed mid-year, check with HMRC or an accountant.
        </p>
      </section>

      <RelatedCalculators href="/child-benefit-calculator" />
      <ShareButtons />
      <ReviewCard />
      <SubscribeBox />
    </div>
  );
}
