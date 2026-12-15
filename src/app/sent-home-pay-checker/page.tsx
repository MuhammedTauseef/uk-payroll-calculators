import type { Metadata } from "next";
import { pageMetadata } from "@/utils/metadata";
import Link from "next/link";
import { SentHomePayChecker } from "@/components/SentHomePayChecker";
import { PAYE_RATES_LABEL, RATES_LAST_VERIFIED } from "@/lib/rates";

export const metadata: Metadata = pageMetadata(
  "/sent-home-pay-checker",
  "Do I Get Paid If I Am Sent Home From Work? UK Checker",
  "Sent home from work early, sick, or because it was quiet? Check whether you should be paid — by contract type and reason — with SSP figures and the UK rules on lay-off, guarantee pay and suspension.",
);

const linkClass =
  "font-semibold text-brand-700 dark:text-brand-300 underline decoration-brand-300 underline-offset-2 hover:text-brand-800 dark:hover:text-brand-300";
const paraClass =
  "max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300";
const h2Class = "text-xl font-semibold text-slate-900 dark:text-slate-50";

const FAQS = [
  {
    question: "Do you get paid if you're sent home from work early?",
    answer:
      "It depends on your contract. Salaried staff are normally paid for the full day. Hourly staff with guaranteed hours should be paid for the rostered shift unless a lay-off or short-time clause in the contract allows unpaid time, in which case statutory guarantee pay may apply. Zero-hours staff are usually paid only for hours worked, unless the contract promises a minimum shift or cancellation pay. The checker above applies your contract type and reason to your own hours.",
  },
  {
    question: "Can my employer send me home without pay in the UK?",
    answer:
      "Only if your contract allows it. Deducting pay for rostered hours you were ready to work needs a clear contractual right — a lay-off clause, a short-time clause, or zero-hours terms with no guaranteed hours. Without one, unpaid sent-home hours can be an unlawful deduction from wages. Check the lay-off, short-time and deductions clauses in your contract and handbook, and keep a note of the date, rostered hours and who sent you home.",
  },
  {
    question: "Do you get paid if you go home sick from work?",
    answer:
      "The hours you worked are paid at your normal rate; the rest of the day falls under sick pay. Under the April 2026 rules, Statutory Sick Pay is the lower of £123.25 a week or 80% of average weekly earnings, paid from the first day of sickness for up to 28 weeks. If your employer offers contractual sick pay, that usually pays more — your contract states the amount and how long it lasts. You can self-certify for seven calendar days before a fit note is needed.",
  },
  {
    question: "What is guarantee pay when there is no work?",
    answer:
      "Statutory guarantee pay is a capped daily payment for workless days when your employer lays you off or puts you on short time under a contract clause that allows it. It is payable for up to five days in any three-month period, at a daily cap set by the government each April — check the current rate on GOV.UK before claiming. You generally need a month's continuous service and must be available for work. Many contracts pay more than the statutory floor; the contract wins if it does.",
  },
  {
    question: "Am I paid while suspended from work?",
    answer:
      "Usually yes. Suspension during an investigation should normally be on full pay, kept as brief as possible, and not used as a punishment — that is the Acas position. Unpaid suspension needs a clear clause in your contract allowing it, and even then it is risky for the employer. If you are suspended without pay and your contract has no such clause, raise it in writing and take advice from Acas or your union.",
  },
  {
    question: "What should I do if my pay is short after being sent home?",
    answer:
      "Check the payslip against your roster first, then ask payroll in writing which contract clause the deduction relies on. Keep the roster, timesheets and any message sending you home. If the deduction has no contractual basis, it may be an unlawful deduction from wages, and employment tribunal claims generally must be started within three months less a day of the deduction, after Acas early conciliation. Our payslip calculator helps you check each line before you raise it.",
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

export default function SentHomePayCheckerPage() {
  return (
    <div className="space-y-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <section className="space-y-3">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-4xl">
          Do I Get Paid If I Am Sent Home From Work?
        </h1>
        <p className={paraClass}>
          Sometimes — and the answer is decided by two things: your contract
          type and the reason you were sent home. Salaried staff are usually
          paid in full; hourly staff with guaranteed hours are paid unless a
          lay-off clause applies; zero-hours staff are usually paid only for
          hours worked; and if you went home sick, sick pay rules take over
          from normal pay. Answer four questions below and the checker
          applies the UK rules to your shift — then check the result against
          your payslip with our{" "}
          <Link href="/ssp-calculator" className={linkClass}>SSP calculator</Link>{" "}
          if sickness is involved.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>Check your sent-home pay</h2>
        <SentHomePayChecker />
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>Why the reason matters more than the hours</h2>
        <p className={paraClass}>
          Sent home because it was quiet is a contract question: does your
          employer have the right to cut paid hours, or only the right to
          send you home? Those are different things. A salaried contract
          buys the day; a guaranteed-hours contract buys the rostered shift;
          a zero-hours contract buys only the hours worked. Lay-off and
          short-time clauses are the exception that lets an employer pause
          pay when work dries up, and statutory guarantee pay is the floor
          under those clauses — a capped daily amount for up to five
          workless days in three months.
        </p>
        <p className={paraClass}>
          Sent home sick is a sick-pay question. Hours already worked stay
          at normal pay; the rest of the absence is SSP or contractual sick
          pay. Under the April 2026 rules SSP starts on day one at the
          lower of £123.25 a week or 80% of average weekly earnings — our{" "}
          <Link href="/how-much-is-statutory-sick-pay" className={linkClass}>statutory sick pay guide</Link>{" "}
          and{" "}
          <Link href="/how-is-ssp-calculated" className={linkClass}>how SSP is calculated</Link>{" "}
          explain qualifying days and linked periods. Sent home suspended is
          different again: suspension is normally on full pay, and unpaid
          suspension without a contract clause is a deduction looking for a
          legal basis it usually does not have.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>Worked examples</h2>
        <p className={paraClass}>
          Example one: an hourly-paid shop worker on guaranteed hours is
          rostered for 8 hours at £12.71, works 3, and is sent home because
          the shop is quiet. Hours worked are £38.13; the 5 cut hours are
          £63.55. If the contract has no lay-off clause, the full £101.68
          shift is owed. With a lay-off clause, guarantee pay may cover part
          of the workless time instead. Example two: the same worker on a
          zero-hours contract gets the £38.13 for hours worked, and the cut
          hours are paid only if the contract promises a minimum shift.
          Example three: a salaried worker sent home at lunch on a quiet
          day loses nothing — the salary covers the day, and making the
          time up later needs a contract clause or agreement.
        </p>
        <p className={paraClass}>
          If money is deducted and you cannot find the clause that allows
          it, treat it as a payslip problem first: check every line with the{" "}
          <Link href="/take-home-pay-calculator" className={linkClass}>take-home pay calculator</Link>,
          then ask payroll in writing which clause they relied on. Deductions
          without a contractual or legal basis can be unlawful deductions
          from wages, and the same care applies when payroll overpays you —
          see the{" "}
          <Link href="/paid-twice-in-one-month-tax-calculator" className={linkClass}>paid twice in one month guide</Link>{" "}
          for the mirror-image problem. Official guidance sits with{" "}
          <a href="https://www.acas.org.uk/managing-staff-absence" target="_blank" rel="noopener noreferrer" className={linkClass}>Acas (managing staff absence)</a>{" "}
          and{" "}
          <a href="https://www.gov.uk/employers-sick-pay" target="_blank" rel="noopener noreferrer" className={linkClass}>GOV.UK (Statutory Sick Pay)</a>.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>How this checker works</h2>
        <p className={paraClass}>
          UK Payroll Calculators is a free calculator site for UK employers
          and employees. This checker applies the general UK position —
          contract type, reason sent home, rostered versus worked hours and
          the April 2026 SSP rules — to your figures. It is general
          guidance, not legal advice: your contract, handbook and any
          collective agreement decide your case, and Acas offers free advice
          if you are unsure. Rules checked December 2026.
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
          <Link href="/ssp-calculator" className="group block rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-300 dark:hover:border-brand-700 hover:shadow-md">
            <h3 className="text-base font-semibold text-slate-900 dark:text-slate-50">SSP Calculator</h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">Statutory Sick Pay under the April 2026 rules — weekly rate, daily rate and the 28-week cap.</p>
            <span className="mt-2 inline-block text-sm font-semibold text-brand-700 dark:text-brand-300">Open the calculator →</span>
          </Link>
          <Link href="/sickness-absence-management-software" className="group block rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-300 dark:hover:border-brand-700 hover:shadow-md">
            <h3 className="text-base font-semibold text-slate-900 dark:text-slate-50">Sickness Absence Management Software</h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">The employer side: Bradford Factor triggers, fit notes, SSP tracking and return-to-work workflow.</p>
            <span className="mt-2 inline-block text-sm font-semibold text-brand-700 dark:text-brand-300">Read the guide →</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
