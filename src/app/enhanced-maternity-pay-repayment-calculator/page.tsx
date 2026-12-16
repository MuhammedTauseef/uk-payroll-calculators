import type { Metadata } from "next";
import { pageMetadata } from "@/utils/metadata";
import Link from "next/link";
import { EnhancedMaternityRepaymentCalculator } from "@/components/EnhancedMaternityRepaymentCalculator";
import { PAYE_RATES_LABEL, RATES_LAST_VERIFIED } from "@/lib/rates";

export const metadata: Metadata = pageMetadata(
  "/enhanced-maternity-pay-repayment-calculator",
  "Enhanced Maternity Pay Repayment Calculator UK",
  "Work out how much enhanced maternity pay you would have to repay if you leave — enhancement only, never SMP — by clause type, return period and whether annual leave counts.",
);

const linkClass =
  "font-semibold text-brand-700 dark:text-brand-300 underline decoration-brand-300 underline-offset-2 hover:text-brand-800 dark:hover:text-brand-300";
const paraClass =
  "max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300";
const h2Class = "text-xl font-semibold text-slate-900 dark:text-slate-50";

const FAQS = [
  {
    question: "How do you calculate maternity pay repayment?",
    answer:
      "In three steps. First, work out what Statutory Maternity Pay alone would have paid: 90% of average weekly earnings for six weeks, then £194.32 a week or 90% of earnings if lower for 33 weeks in 2026/27. Second, subtract that from what your employer's scheme actually paid — the difference is the enhancement, and only the enhancement can ever be repayable. Third, apply your clause: all-or-nothing, sliding month by month, or repay only if you do not return at all. The calculator above does all three steps with your figures.",
  },
  {
    question: "Do you have to repay enhanced maternity pay if you don't return to work?",
    answer:
      "Only if your contract or maternity policy contains a written return-to-work condition agreed before your leave. There is no general legal duty to repay enhanced maternity pay, and Statutory Maternity Pay is never repayable, even if you never return. Acas guidance makes the same point: repayment of some or all of the enhanced element depends on clear written terms. If your policy has no repayment clause, there is nothing to enforce.",
  },
  {
    question: "How much maternity pay do I need to pay back?",
    answer:
      "The maximum is the enhancement — what you were paid above SMP — never the whole maternity pay and never SMP itself. How much of that maximum you actually repay depends on the clause shape and how much of the return period you complete. On a sliding clause the amount falls month by month; on an all-or-nothing clause leaving one week early can mean repaying the full enhancement. Enter your salary, scheme weeks and months back above to see your figure both ways.",
  },
  {
    question: "Is there a calculator for maternity pay repayment?",
    answer:
      "For SMP itself, yes — GOV.UK and our maternity pay calculator work out statutory pay. For enhanced-pay repayment, general UK calculators have been missing: existing tools calculate pay received, or warn in text that repayment may apply, but do not calculate the repayable amount by clause type, return period and annual leave. That gap is why this calculator exists.",
  },
  {
    question: "Does annual leave count as returning to work after maternity leave?",
    answer:
      "Often yes, but your policy wording decides. Citizens Advice says holiday taken straight after maternity leave is classed as being back at work and can reduce how long you need to spend back. Some policies require a period of actual service instead, in which case annual leave may not count. This calculator shows both outcomes side by side; get HR's interpretation in writing before you resign. Our annual leave and enhanced maternity pay repayment guide explains the wording to look for.",
  },
  {
    question: "How long do you have to go back for to avoid repayment?",
    answer:
      "Whatever your policy says — there is no statutory return period, because enhanced pay and its conditions are contractual. Three months is common in NHS and local government schemes, six months appears in many private schemes, and sliding examples run longer. Read the clause itself rather than relying on what a colleague remembers, and check whether your notice period counts inside the return period.",
  },
  {
    question: "Can my employer deduct the repayment from my final pay?",
    answer:
      "Deductions from wages generally need your written agreement or a clear contract term allowing them — an employer cannot simply take the money because it is owed. Ask which clause any deduction relies on, in writing, and whether the figure is gross or net of tax and National Insurance already deducted, because repaying a gross figure out of taxed income can leave you worse off than the clause intended.",
  },
  {
    question: "What happens if I am made redundant instead of resigning?",
    answer:
      "Repayment clauses are much harder for an employer to enforce fairly where returning was not genuinely possible, and some policies waive repayment on redundancy. If you are made redundant, or your job changes so much that returning is not realistic, take advice from Acas or Citizens Advice before paying anything.",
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

export default function EnhancedMaternityRepaymentPage() {
  return (
    <div className="space-y-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <section className="space-y-3">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-4xl">
          Enhanced Maternity Pay Repayment Calculator
        </h1>
        <p className={paraClass}>
          If your employer paid enhanced maternity pay with a return-to-work
          clause, leaving early can mean repaying part of it — but only the
          enhanced part above Statutory Maternity Pay, never SMP itself, and
          only if a written clause you agreed to says so. This calculator
          works out the enhancement from your salary and scheme, then applies
          your clause type and months back, with annual leave counted both
          ways. Start from what your pay was made of with our{" "}
          <Link href="/maternity-pay-calculator" className={linkClass}>maternity pay calculator</Link>,
          then read the wording guide:{" "}
          <Link href="/blog/enhanced-maternity-pay-repayment-annual-leave" className={linkClass}>does annual leave count as returning to work?</Link>
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>Calculate your repayable amount</h2>
        <EnhancedMaternityRepaymentCalculator />
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>How the repayment figure is built</h2>
        <p className={paraClass}>
          SMP in 2026/27 pays 90% of average weekly earnings for the first
          six weeks, then £194.32 a week, or 90% of earnings if lower, for
          the next 33 weeks — 39 paid weeks inside 52 weeks of leave, as
          explained in our{" "}
          <Link href="/blog/how-is-maternity-pay-calculated" className={linkClass}>guide to how maternity pay is calculated</Link>.
          Anything your employer paid above that floor is enhancement. Common
          schemes pay full salary for a set number of weeks, then half, then
          SMP; NHS staff have their own occupational scheme, covered by our{" "}
          <Link href="/nhs-maternity-pay-calculator" className={linkClass}>NHS maternity pay calculator</Link>.
          The calculator compares your scheme with SMP week by week, because
          in the first six weeks SMP at 90% is already close to full pay, so
          the enhancement there is small; the at-risk money mostly builds up
          in the full-pay and half-pay weeks after week six.
        </p>
        <p className={paraClass}>
          Worked example, with round illustrative figures: a £36,000 salary
          is £692.31 a week. On a scheme of 18 weeks full pay then 8 weeks
          half pay, the enhancement is £69.23 a week for weeks 1 to 6,
          £497.99 a week for weeks 7 to 18, and £151.83 a week for weeks 19
          to 26 — £7,605.90 in total. That, not the roughly £17,000 received
          overall, is the maximum a clause could reach. On a sliding
          six-month clause each month back removes about £1,267.65, so
          leaving after three months back means repaying about £3,802.95.
          Five weeks of accrued annual leave taken on return — estimate your
          accrual with the{" "}
          <Link href="/annual-leave-calculator" className={linkClass}>annual leave calculator</Link>{" "}
          — either counts inside those six months or it does not, and the
          calculator shows the difference in pounds rather than asking you to
          guess.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>Clause shapes, notice periods and tax</h2>
        <p className={paraClass}>
          Repayment clauses usually take three shapes. All-or-nothing:
          complete the full return period or repay the whole enhancement.
          Sliding: the amount falls month by month, sometimes in steps such
          as 100%, then 75%, then 50%. Short window: repay only if you do
          not return at all. Which shape you have changes the maths
          completely, so read the clause itself. Two further questions decide
          real cases: whether your notice period counts inside the return
          period — you remain employed during notice, which is why handing
          in notice on your first day back sometimes works — and whether
          accrued but untaken holiday is paid in lieu when you leave, which
          our{" "}
          <Link href="/pro-rata-holiday-calculator" className={linkClass}>pro-rata holiday calculator</Link>{" "}
          and{" "}
          <Link href="/holiday-pay-calculator" className={linkClass}>holiday pay calculator</Link>{" "}
          can estimate. The two amounts are legally separate, but in
          practice holiday pay owed can offset part of a repayment.
        </p>
        <p className={paraClass}>
          Tax is the detail employers' letters often get wrong. Enhanced
          maternity pay was taxed as earnings when paid. If you repay later,
          ask payroll in writing whether the figure quoted is gross or net of
          tax and National Insurance already deducted, and how the repayment
          will be processed. Deductions from final pay need your written
          agreement or a clear contract term; a disputed clawback is a debt
          argument, not a payroll shortcut. If childcare costs are driving
          the decision to leave, price them first with the{" "}
          <Link href="/childcare-calculator" className={linkClass}>childcare calculator</Link>{" "}
          and{" "}
          <Link href="/child-benefit-calculator" className={linkClass}>child benefit calculator</Link>,
          and if your partner is planning leave too, the{" "}
          <Link href="/shared-parental-leave-calculator" className={linkClass}>shared parental leave calculator</Link>{" "}
          and{" "}
          <Link href="/paternity-pay-calculator" className={linkClass}>paternity pay calculator</Link>{" "}
          cover that side. Official guidance sits with{" "}
          <a href="https://www.acas.org.uk/maternity-leave-and-pay" target="_blank" rel="noopener noreferrer" className={linkClass}>Acas (maternity leave and pay)</a>{" "}
          and{" "}
          <a href="https://www.gov.uk/maternity-pay-leave" target="_blank" rel="noopener noreferrer" className={linkClass}>GOV.UK (maternity pay and leave)</a>.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>How this calculator works</h2>
        <p className={paraClass}>
          UK Payroll Calculators is a free calculator site for UK employees
          and employers. This tool applies the 2026/27 SMP rates to your
          salary and scheme weeks, isolates the enhancement, and applies the
          clause shape and return period you enter. It is general guidance,
          not legal advice: your contract, handbook and maternity policy
          decide your case, and Acas and Citizens Advice offer free advice.
          Rules checked December 2026.
        </p>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Guide checked: {RATES_LAST_VERIFIED}. Calculator rates on this site: {PAYE_RATES_LABEL}.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className={h2Class}>Frequently asked questions</h2>
        <div className="space-y-4">
          {FAQS.map((f) => (
            <div key={f.question} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm">
              <h3 className="text-base font-semibold text-slate-900 dark:text-slate-50">{f.question}</h3>
              <p className="mt-1 max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">{f.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className={h2Class}>Related calculators and guides</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Link href="/maternity-pay-calculator" className="group block rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-300 dark:hover:border-brand-700 hover:shadow-md">
            <h3 className="text-base font-semibold text-slate-900 dark:text-slate-50">Maternity Pay Calculator</h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">Statutory Maternity Pay week by week — the floor your enhancement sits above.</p>
            <span className="mt-2 inline-block text-sm font-semibold text-brand-700 dark:text-brand-300">Open the calculator →</span>
          </Link>
          <Link href="/blog/enhanced-maternity-pay-repayment-annual-leave" className="group block rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-300 dark:hover:border-brand-700 hover:shadow-md">
            <h3 className="text-base font-semibold text-slate-900 dark:text-slate-50">Does Annual Leave Count as Returning to Work?</h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">The contract wording that decides whether annual leave counts towards your return period.</p>
            <span className="mt-2 inline-block text-sm font-semibold text-brand-700 dark:text-brand-300">Read the guide →</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
