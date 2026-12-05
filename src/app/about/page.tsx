import Link from "next/link";
import { pageMetadata } from "@/utils/metadata";
import { RATES_LAST_VERIFIED } from "@/lib/rates";

export const metadata = pageMetadata(
  "/about",
  "About UK Payroll Calculators",
  "What UK Payroll Calculators is and how its figures are produced: free UK statutory pay calculators and plain-English guides, built on official GOV.UK rates.",
);

export default function AboutPage() {
  return (
    <div className="space-y-10">
      <section className="space-y-3">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-4xl">
          About UK Payroll Calculators
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          UK Payroll Calculators is a free set of calculators and
          plain-English guides for UK statutory pay — Statutory Sick Pay,
          notice periods, pro-rata salary and employer National Insurance.
          It is made for small employers, payroll staff and employees who
          need a statutory figure worked out properly, with the working
          shown, before it goes anywhere near a payroll run.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Who runs this site
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          The site is run by Muhammad Tauseef, founder and CEO of
          ReplyPilot, who builds the calculators and checks their figures
          against the official rates before they go live. It is an
          independent project, not part of a payroll company or an
          accountancy firm, and it is not affiliated with GOV.UK or HMRC.
          The aim is a simple one: a statutory figure should be worked
          out properly and shown with its working, before it goes
          anywhere near a payroll run.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          What you can work out here
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          The calculators cover the statutory payments an employer is most
          often asked about: how much SSP is payable under the current
          rules (including linked sickness periods), the statutory minimum
          notice for employers and employees, part-time pay and holiday on
          a pro-rata basis, and the full cost of employing someone once
          employer National Insurance and pension contributions are added.
          The guides answer the common questions behind those figures in
          plain English, each one linking to the calculator that works the
          answer out for your own numbers.
        </p>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Beyond statutory pay, the site covers take-home pay after tax,
          National Insurance, pension and student loan, the full cost of
          employing someone, NHS pay by Agenda for Change band, and
          redundancy, holiday and notice calculations. There are more than
          70 free calculators in total, plus guides that answer the
          questions behind the figures. The US tools follow the IRS and
          the Australian tool follows the ATO, so each country&apos;s
          figures come from its own authority.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          How the figures are produced
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Every rate and threshold used on this site comes from the
          official guidance published on GOV.UK. The figures live in one
          place in the site&apos;s code, each calculator shows its working
          step by step from the numbers you enter, and the rates were last
          verified against GOV.UK on {RATES_LAST_VERIFIED}. Statutory
          rates usually change each April; when they do, the site is
          updated and the verified date changes with them.
        </p>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          NHS pay scales come from NHS Employers&apos; published Agenda
          for Change scales; Income Tax bands and National Insurance come
          from HMRC; the US tools use IRS figures and the Australian tool
          uses ATO figures. Every calculator is also checked against
          official worked examples before it goes live, and those same
          examples are kept as automated checks, so a later change to a
          calculator has to pass them again before it is released. The
          full method is set out on the{" "}
          <Link href="/methodology" className="font-medium text-brand-800 dark:text-brand-300 underline">
            methodology page
          </Link>
          .
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          How the site is kept current
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          UK payroll rules change every April, and the rates on this site
          are updated and re-verified when the new official figures are
          published — the verification date in the footer moves with them.
          Articles carry their publication date, and when the facts in an
          article change, the article is updated rather than left out of
          date. If you spot a figure that looks wrong, the contact page
          is the way to report it; every report is checked against the
          official source.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          What this site is — and is not
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          This site provides general guidance only. It is not affiliated
          with GOV.UK or HMRC, and nothing on it is legal, tax or payroll
          advice for a specific situation. Statutory pay has edge cases —
          linked periods, varying work patterns, salary sacrifice — that a
          general calculator cannot settle. Always check the official
          guidance on GOV.UK for your specific circumstances, and take
          professional advice where the amounts matter.
        </p>
      </section>
    </div>
  );
}
