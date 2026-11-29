import type { Metadata } from "next";
import { pageMetadata } from "@/utils/metadata";
import Link from "next/link";
import SmallEmployersReliefCalculator from "@/components/SmallEmployersReliefCalculator";
import { AppConfig } from "@/utils/AppConfig";
import SubscribeBox from "@/components/SubscribeBox";
import ReviewCard from "@/components/ReviewCard";
import ShareButtons from "@/components/ShareButtons";
import RelatedCalculators from "@/components/RelatedCalculators";

export const metadata: Metadata = pageMetadata(
  "/small-employers-relief-calculator",
  "Small Employers' Relief Calculator — Do You Qualify for 109% Reclaim?",
  "Run the £45,000 National Insurance test and see what you reclaim on maternity, paternity, adoption, shared parental, bereavement and neonatal pay — 109% if you qualify, 92% if not, in pounds, with the advance funding route explained.",
);

const FAQS: { question: string; answer: string }[] = [
  {
    question: "What is the National Insurance rebate for small companies?",
    answer:
      "That is how Small Employers' Relief is often described. If your total Class 1 National Insurance was £45,000 or less in the relevant year, you reclaim 109% of statutory pay — the payment back in full, plus 9% compensation towards your own National Insurance costs and covering the absence. Bigger employers reclaim 92%. For 2026/27 the rate is 109%; the 103% figure in older guides is out of date.",
  },
  {
    question: "My payroll shows a reclaim of 100%. Is that right?",
    answer:
      "No — not if you qualify. A reclaim of exactly 100% means the relief rate has not been applied: it should be 109% for a qualifying employer in 2026/27 (or 92% for a larger one). Check the employer's settings in your payroll software — the small employers' relief option is often a tick-box set when the payroll was first created, and it does not switch itself on when you grow or shrink.",
  },
  {
    question: "Can I claim the Employment Allowance and Small Employers' Relief together?",
    answer:
      "Yes. They are separate schemes: the Employment Allowance takes up to £10,500 off your employer National Insurance bill, and Small Employers' Relief sets the percentage of statutory pay you reclaim. When you run the £45,000 qualification test, you ignore the Employment Allowance — use your National Insurance total before the allowance was deducted.",
  },
  {
    question: "When do I actually get the money back?",
    answer:
      "Through your payroll, month by month: the reclaim is entered on the Employer Payment Summary (EPS) and set against the PAYE you owe HMRC, so you simply pay HMRC less. If the reclaim is bigger than that month's PAYE bill, the excess carries forward — and if cash flow is the problem, you can apply to HMRC for the money in advance instead, up to 4 weeks before the first payment is due.",
  },
  {
    question: "Who pays the 90% maternity pay — the employer or the government?",
    answer:
      "The employer pays it, through payroll, like normal wages: 90% of average weekly earnings for the first 6 weeks, then the lower of £194.32 a week or 90% of earnings for the next 33 weeks (2026/27 rates). The government funds it indirectly — the employer reclaims 92%, or 109% if they qualify for Small Employers' Relief, through the EPS. An employer cannot refuse to pay SMP because the business cannot afford it; advance funding exists for exactly that case.",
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
  name: "Small Employers' Relief Calculator",
  url: `${AppConfig.siteUrl}/small-employers-relief-calculator`,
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

export default function SmallEmployersReliefCalculatorPage() {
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
          Small Employers&apos; Relief Calculator
        </h1>
        {/* Answer-first intro (40–60 words). */}
        <p className={bodyClass}>
          Enter your total Class 1 National Insurance for last year
          and the statutory pay you are paying out, and this
          calculator runs the £45,000 test for Small Employers&apos;
          Relief, then shows your reclaim in pounds: 109% of the
          statutory pay if you qualify, 92% if you do not — and the
          difference between the two, which on a full maternity leave
          runs to well over a thousand pounds. The rules are the same
          across the whole UK.
        </p>
        <p className={bodyClass}>
          UK Payroll Calculators is a free UK hub of payroll and tax
          calculators built on the official GOV.UK figures. Until now
          there has been no standalone calculator for this relief at
          all: GOV.UK explains the rule and tells you to use your
          payroll software, and the payroll providers keep the
          calculation inside their paid products. If you do not have
          payroll software — or yours is set to the wrong rate — this
          page runs the test for you.
        </p>
      </section>

      <SmallEmployersReliefCalculator />

      <section className="space-y-3">
        <h2 className={h2Class}>Who qualifies for Small Employers&apos; Relief?</h2>
        <p className={bodyClass}>
          You qualify if the total Class 1 National Insurance your
          business paid in the last complete tax year before the
          relevant week was £45,000 or less, per GOV.UK&apos;s
          guidance on getting financial help with statutory pay. Two
          details decide borderline cases. First, the total is
          employees&apos; contributions and employer&apos;s
          contributions added together — not just the employer&apos;s
          share. Second, you work it out before any Employment
          Allowance reduction: an employer whose bill was £47,000 but
          who paid £36,500 after the allowance does not qualify. The
          relevant week is usually the 15th week before the
          baby&apos;s due date for maternity pay, with matching rules
          for the other payments.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>How much is Small Employers&apos; Relief?</h2>
        <p className={bodyClass}>
          For 2026/27 a qualifying employer reclaims 109% of the
          statutory payments — 100% back plus 9% compensation — per
          HMRC&apos;s Rates and thresholds for employers 2026 to
          2027. The relief covers Statutory Maternity, Paternity,
          Adoption, Shared Parental, Parental Bereavement and
          Neonatal Care Pay.
        </p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Your Class 1 National Insurance last year</th>
                <th className={thClass}>Reclaim rate</th>
                <th className={thClass}>On £8,500 of statutory pay</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>£45,000 or less — you qualify</td>
                <td className={tdClass}>109%</td>
                <td className={tdClass}>£9,265.00</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Over £45,000</td>
                <td className={tdClass}>92%</td>
                <td className={tdClass}>£7,820.00</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className={bodyClass}>
          The gap between the two rows — £1,445 on that one leave — is
          why the setting matters. Employers regularly find their
          software reclaiming 100%, or the old 103% rate, because the
          relief was never switched on or never updated.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>
          What is the difference between Small Employers&apos; Relief and the Employment Allowance?
        </h2>
        <p className={bodyClass}>
          They do different jobs and you can have both. The
          Employment Allowance is a flat reduction of up to £10,500 a
          year off your employer National Insurance bill. Small
          Employers&apos; Relief is a percentage applied to statutory
          pay when you reclaim it. The two meet at one point only: the
          £45,000 test ignores the allowance, so a business can claim
          the allowance, pay a smaller bill, and still not qualify for
          the relief — or qualify for both. The{" "}
          <Link
            href="/employer-national-insurance-calculator"
            className={linkClass}
          >
            employer National Insurance calculator
          </Link>{" "}
          shows the allowance against a salary bill, and the{" "}
          <Link href="/employer-cost-calculator" className={linkClass}>
            employer cost calculator
          </Link>{" "}
          shows the full cost of employing someone.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>Can businesses claim back SMP?</h2>
        <p className={bodyClass}>
          Yes — that is exactly what this relief is. The employer pays
          Statutory Maternity Pay through payroll (the{" "}
          <Link href="/maternity-pay-calculator" className={linkClass}>
            maternity pay calculator
          </Link>{" "}
          works out the amounts), then reclaims it through the
          Employer Payment Summary, the EPS, setting it against the
          PAYE owed to HMRC. The same route covers{" "}
          <Link href="/paternity-pay-calculator" className={linkClass}>
            paternity pay
          </Link>
          ,{" "}
          <Link
            href="/shared-parental-leave-calculator"
            className={linkClass}
          >
            shared parental pay
          </Link>{" "}
          and{" "}
          <Link
            href="/neonatal-care-pay-calculator"
            className={linkClass}
          >
            neonatal care pay
          </Link>
          . Payroll software normally does the reclaim arithmetic for
          you —{" "}
          <a
            href="https://go.zoho.com/tjEU"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            Zoho Payroll
          </a>{" "}
          handles the EPS as part of the monthly run — but the 109%
          only appears if the small employers&apos; relief setting is
          on, which is the thing to check after running the test
          above.
        </p>
        <p className="max-w-2xl text-sm leading-relaxed text-slate-500 dark:text-slate-400">
          We may earn a commission from some providers if you sign up
          after visiting them — it never changes the price you pay,
          and providers cannot pay to be ranked or included.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>
          Cannot afford the payments? HMRC can fund them in advance
        </h2>
        <p className={bodyClass}>
          A small employer whose only employee is about to take
          maternity leave faces a real cash problem: the pay goes out
          monthly, the reclaim comes back through PAYE, and a tiny
          payroll may not owe enough PAYE to absorb it. For that case
          you can apply to HMRC to be paid in advance — online for
          maternity, paternity, adoption and shared parental pay, up
          to 4 weeks before you want the first payment. You still send
          an EPS for every period, and any advance left over at the
          end is settled against what you owe. Take the application
          seriously: incorrect information on it can bring a penalty
          of up to £3,000 per employee per tax year. What you cannot
          do is refuse to pay the statutory pay itself because the
          business cannot afford it — cash flow is not one of the
          permitted reasons, and advance funding is the route HMRC
          built instead.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>A worked example: one maternity leave, two outcomes</h2>
        <p className={bodyClass}>
          A five-person firm paid £38,000 of Class 1 National
          Insurance last year — under the £45,000 line, so it
          qualifies. One employee takes maternity leave and the SMP
          across 39 weeks comes to £8,500. At 109% the firm reclaims
          £9,265: every penny of the SMP back, plus £765 towards its
          own National Insurance and the cost of covering her work.
          Had its National Insurance been £46,000 instead, the reclaim
          would be 92% — £7,820 — and the firm would be £680 out of
          pocket on the leave. Same employee, same leave, a £1,445
          difference decided by one line in last year&apos;s payroll.
        </p>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Sources: GOV.UK — “Get financial help with statutory pay”
          (£45,000 test, advance funding) and “Rates and thresholds
          for employers 2026 to 2027” (reclaim of 109% at or under
          £45,000 of Class 1 National Insurance, 92% above; statutory
          weekly rate £194.32 for 2026/27). Last verified: 29 November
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
          This calculator applies the published test and rates to the
          figures you enter. Connected employers (companies in a
          group) have their National Insurance combined for the test,
          and the relevant week differs by payment type — if your case
          sits near the £45,000 line, confirm it against your payroll
          year-end figures or with HMRC before you rely on the rate.
        </p>
      </section>

      <RelatedCalculators href="/small-employers-relief-calculator" />
      <ShareButtons />
      <ReviewCard />
      <SubscribeBox />
    </div>
  );
}
