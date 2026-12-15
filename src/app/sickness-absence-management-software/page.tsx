import type { Metadata } from "next";
import { pageMetadata } from "@/utils/metadata";
import Link from "next/link";
import {
  BradfordFactorCalculator,
  SspCostCalculator,
} from "@/components/SicknessAbsenceTools";
import { PAYE_RATES_LABEL, RATES_LAST_VERIFIED } from "@/lib/rates";

export const metadata: Metadata = pageMetadata(
  "/sickness-absence-management-software",
  "Sickness Absence Management Software UK — Bradford Factor & SSP Tools",
  "Sickness absence management software for UK employers compared: Bradford Factor triggers, fit notes, SSP tracking and return-to-work workflow — with free Bradford Factor and SSP cost calculators.",
);

const linkClass =
  "font-semibold text-brand-700 dark:text-brand-300 underline decoration-brand-300 underline-offset-2 hover:text-brand-800 dark:hover:text-brand-300";
const paraClass =
  "max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300";
const h2Class = "text-xl font-semibold text-slate-900 dark:text-slate-50";

interface Row {
  name: string;
  bestFor: string;
  sickness: string;
  price: string;
}

const ROWS: Row[] = [
  {
    name: "Sage HR",
    bestFor: "Small employers already on Sage payroll",
    sickness:
      "Absence recording with Bradford Factor reporting in the HR modules",
    price: "From £5 per employee per month (Sage, checked December 2026)",
  },
  {
    name: "Breathe HR",
    bestFor: "Small teams wanting simple sickness recording",
    sickness:
      "Sickness spells, fit-note uploads and absence reports without enterprise menus",
    price: "Per-employee pricing by headcount band — confirm on the provider site",
  },
  {
    name: "Access PeopleHR",
    bestFor: "Larger employers (typically 500+ staff)",
    sickness:
      "Bradford Factor triggers, return-to-work workflows and absence analytics",
    price: "Quote-based, demo-led — confirm on the provider site",
  },
  {
    name: "Factorial",
    bestFor: "Growing companies wanting HR and absence in one system",
    sickness:
      "Absence calendar, document storage for fit notes and manager approvals",
    price: "Per-employee pricing by plan — confirm on the provider site",
  },
  {
    name: "myhrtoolkit",
    bestFor: "SMEs wanting absence tracking plus HR documents",
    sickness:
      "Sickness recording, absence history per employee and manager alerts",
    price: "Per-employee pricing by headcount band — confirm on the provider site",
  },
  {
    name: "GoodShape",
    bestFor: "Employers wanting a managed sickness-absence service",
    sickness:
      "24/7 absence reporting line with nurse-led triage, not just software",
    price: "Quote-based service pricing — confirm on the provider site",
  },
];

const FAQS: { question: string; answer: string }[] = [
  {
    question: "What are the Bradford Factor trigger points?",
    answer:
      "There is no legal Bradford Factor threshold — each employer sets its own triggers in its absence policy. The pattern most UK policies use is a first review around 50 points, a formal absence review around 100–200, and a serious-case process at 400 or more. Whatever triggers you choose, apply them consistently and check for an underlying health condition before treating repeated absence as a conduct issue.",
  },
  {
    question: "How do you calculate the Bradford Factor?",
    answer:
      "Bradford Factor = S² × D, where S is the number of separate sickness spells in a rolling 52 weeks and D is the total number of days absent in those spells. Four spells totalling eight days scores 4² × 8 = 128 points, while one eight-day spell scores just 8 — the formula deliberately weights frequent short absences far more heavily than one long absence. Use the calculator above to test your own figures.",
  },
  {
    question: "What is a good Bradford score?",
    answer:
      "Under 50 is generally treated as a good score — it usually means no absence, or one or two short spells in a year. A single one-week spell scores 5 points (1² × 5). Scores climb fast with repetition: six one-day spells score 216, even though only six days were lost. That is why a good score is really about few spells, not just few days.",
  },
  {
    question: "What is the best way to manage sickness absence?",
    answer:
      "Record every spell the same way, hold a short return-to-work conversation after each one, and watch the pattern rather than single days. Acas guidance is to keep in touch during longer absences, get a fit note after seven calendar days, consider adjustments that help someone return, and only move to formal steps when absence stays high despite support. Software helps by making the recording, triggers and fit-note storage automatic instead of spreadsheet-dependent.",
  },
  {
    question: "How do you track employee absences?",
    answer:
      "For each spell, record the first and last day, the reason given, whether a fit note was provided, SSP paid, and the return-to-work date. Sickness absence software does this per employee and rolls it into Bradford Factor scores and team reports; a spreadsheet can work for a handful of staff but breaks down once managers need alerts and payroll needs SSP figures. Our SSP cost calculator above shows the statutory amount each spell should trigger.",
  },
  {
    question: "Does sickness absence software calculate SSP?",
    answer:
      "It should at least track the inputs — qualifying days, spell dates and linked periods — and the better systems pass SSP figures to payroll. Under the April 2026 rules SSP is the lower of £123.25 a week or 80% of average weekly earnings, paid from the first day of sickness for up to 28 weeks. Check whether SSP calculation is included or whether the software only records absence and leaves the maths to payroll.",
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

export default function SicknessAbsenceManagementSoftwarePage() {
  return (
    <div className="space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <section className="space-y-3">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-4xl">
          Sickness Absence Management Software UK
        </h1>
        <p className={paraClass}>
          Sickness absence software earns its keep in three places: recording
          every spell the same way, flagging patterns with Bradford Factor
          triggers before they become a problem, and feeding correct SSP
          figures to payroll. For a small UK employer, Sage HR (from £5 per
          employee per month when we checked in December 2026), Breathe HR or
          myhrtoolkit cover those jobs without enterprise pricing; larger
          employers shortlist Access PeopleHR or Factorial. Start by checking
          what a spell actually costs with our{" "}
          <Link href="/ssp-calculator" className={linkClass}>
            SSP calculator
          </Link>
          , then use the two tools on this page.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>Bradford Factor calculator</h2>
        <p className={paraClass}>
          The Bradford Factor (S² × D) is the trigger most absence software
          reports on. Enter an employee&apos;s spells and days over a rolling
          52 weeks to see the score and where it sits against the trigger
          points UK policies commonly use.
        </p>
        <BradfordFactorCalculator />
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>SSP entitlement and cost calculator</h2>
        <p className={paraClass}>
          Every sickness spell has a statutory cost. Under the April 2026
          rules, SSP is the lower of £123.25 a week or 80% of average weekly
          earnings, from day one, for up to 28 weeks — the full rules are in
          our{" "}
          <Link href="/how-much-is-statutory-sick-pay" className={linkClass}>
            statutory sick pay guide
          </Link>{" "}
          and{" "}
          <Link href="/how-is-ssp-calculated" className={linkClass}>
            how SSP is calculated
          </Link>
          . This calculator uses the same engine as our main SSP tool.
        </p>
        <SspCostCalculator />
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>The shortlist at a glance</h2>
        <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
          <table className="w-full min-w-[640px] text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className="px-4 py-2 font-semibold text-slate-700 dark:text-slate-300">
                  Product
                </th>
                <th className="px-4 py-2 font-semibold text-slate-700 dark:text-slate-300">
                  Best for
                </th>
                <th className="px-4 py-2 font-semibold text-slate-700 dark:text-slate-300">
                  Sickness-absence strengths
                </th>
                <th className="px-4 py-2 font-semibold text-slate-700 dark:text-slate-300">
                  UK price (sourced, dated)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {ROWS.map((r) => (
                <tr key={r.name}>
                  <td className="px-4 py-2 font-medium text-slate-900 dark:text-slate-50">
                    {r.name}
                  </td>
                  <td className="px-4 py-2">{r.bestFor}</td>
                  <td className="px-4 py-2">{r.sickness}</td>
                  <td className="px-4 py-2">{r.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={paraClass}>
          Where a provider prices by quote or headcount band, the table says
          so rather than guessing a figure — confirm the current price on
          the provider&apos;s site. This page is sickness-specific; for
          holiday and general absence tools, see our wider{" "}
          <Link
            href="/blog/best-absence-management-software"
            className={linkClass}
          >
            best absence management software guide
          </Link>
          .
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>
          What the software has to handle in the UK
        </h2>
        <p className={paraClass}>
          Four things separate a sickness tool from a holiday calendar.
          First, fit notes: an employee can self-certify for the first seven
          calendar days, after which a fit note is needed — the software
          should store it against the spell and remind managers when it
          expires. Second, SSP tracking: qualifying days, linked periods
          (spells eight weeks or less apart share one 28-week entitlement)
          and the April 2026 rate rules, passed cleanly to payroll. Third,
          return-to-work workflow: a prompt for the conversation, any
          adjustments agreed, and a record that it happened. Fourth,
          Bradford Factor triggers with alerts, so a pattern is spotted at
          50 points, not at the disciplinary hearing.
        </p>
        <p className={paraClass}>
          The official rules behind all four are published by{" "}
          <a
            href="https://www.gov.uk/employers-sick-pay"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            GOV.UK (Statutory Sick Pay for employers)
          </a>{" "}
          and{" "}
          <a
            href="https://www.acas.org.uk/managing-staff-absence"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            Acas (managing staff absence)
          </a>
          . If the software cannot show you how it handles fit notes, linked
          SSP periods and return-to-work records, it is a holiday tracker
          with a sickness label.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>Choosing for a small team</h2>
        <p className={paraClass}>
          Under about 50 staff, simplicity wins: Breathe HR or myhrtoolkit
          record sickness, store fit notes and report Bradford scores without
          an implementation project, and Sage HR makes sense if payroll already
          lives in Sage. Factorial suits a growing company that wants absence
          inside a broader HR system. Access PeopleHR and GoodShape are
          bigger-employer territory — Access for analytics at scale,
          GoodShape if you want a managed reporting line rather than software
          alone. Whichever you pick, cost the whole picture first: our{" "}
          <Link href="/employer-cost-calculator" className={linkClass}>
            employer cost calculator
          </Link>{" "}
          shows what absence cover sits on top of, and the{" "}
          <Link
            href="/best-hr-software-for-small-business-uk"
            className={linkClass}
          >
            best HR software for small business guide
          </Link>{" "}
          compares the wider HR shortlist these tools sit inside.
        </p>
        <p className={paraClass}>
          One warning from the Bradford maths above: triggers punish
          frequency, so they can penalise employees with genuine recurring
          conditions. Use the score as a prompt for a conversation and
          possible adjustments — Acas is clear that absence management starts
          with support — not as an automatic disciplinary line.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>How this guide is put together</h2>
        <p className={paraClass}>
          UK Payroll Calculators is a free calculator site for UK employers
          and employees. This guide is based on each provider&apos;s own
          published product and pricing pages, checked in December 2026 as
          dated in the table; prices and features change, so confirm them on
          the provider&apos;s site before you buy. Providers cannot pay to be
          ranked or included, and this page carries no links to the
          providers&apos; own websites — only to GOV.UK and Acas.
        </p>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Guide checked: {RATES_LAST_VERIFIED}. Calculator rates on this
          site: {PAYE_RATES_LABEL}.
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

      <section className="space-y-4">
        <h2 className={h2Class}>Related calculators and guides</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Link
            href="/ssp-calculator"
            className="group block rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-300 dark:hover:border-brand-700 hover:shadow-md"
          >
            <h3 className="text-base font-semibold text-slate-900 dark:text-slate-50">
              SSP Calculator
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              The full Statutory Sick Pay calculator, including linked
              sickness periods and the 28-week cap.
            </p>
            <span className="mt-2 inline-block text-sm font-semibold text-brand-700 dark:text-brand-300 group-hover:text-brand-800 dark:hover:text-brand-300">
              Open the calculator →
            </span>
          </Link>
          <Link
            href="/blog/best-absence-management-software"
            className="group block rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-300 dark:hover:border-brand-700 hover:shadow-md"
          >
            <h3 className="text-base font-semibold text-slate-900 dark:text-slate-50">
              Best Absence Management Software
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              The wider absence shortlist — holiday, leave and general
              absence tools beyond sickness recording.
            </p>
            <span className="mt-2 inline-block text-sm font-semibold text-brand-700 dark:text-brand-300 group-hover:text-brand-800 dark:hover:text-brand-300">
              Read the guide →
            </span>
          </Link>
        </div>
      </section>
    </div>
  );
}
