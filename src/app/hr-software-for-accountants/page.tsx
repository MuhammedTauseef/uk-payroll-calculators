import type { Metadata } from "next";
import { pageMetadata } from "@/utils/metadata";
import Link from "next/link";
import { PAYE_RATES_LABEL, RATES_LAST_VERIFIED } from "@/lib/rates";

export const metadata: Metadata = pageMetadata(
  "/hr-software-for-accountants",
  "HR Software for Accountants UK — Practice HR vs Client Bureau Software",
  "HR software for UK accountants means two different things: HR for your own practice staff, and bureau software to run client payroll. Both shortlists compared, with UK prices, HMRC RTI and pension auto-enrolment.",
);

const linkClass =
  "font-semibold text-brand-700 dark:text-brand-300 underline decoration-brand-300 underline-offset-2 hover:text-brand-800 dark:hover:text-brand-300";
const paraClass =
  "max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300";
const h2Class = "text-xl font-semibold text-slate-900 dark:text-slate-50";

interface Row {
  name: string;
  side: string;
  bestFor: string;
  price: string;
}

const ROWS: Row[] = [
  {
    name: "Sage HR",
    side: "Your practice",
    bestFor: "Practices already on Sage accounts or payroll",
    price: "From £5 per employee per month (Sage, checked December 2026)",
  },
  {
    name: "Breathe HR",
    side: "Your practice",
    bestFor: "Small practices wanting simple holiday, absence and records",
    price: "Per-employee pricing by headcount band — confirm on the provider site",
  },
  {
    name: "PeopleHR",
    side: "Your practice",
    bestFor: "Growing practices wanting recruitment and performance tools too",
    price: "From £4 per employee per month (checked November 2026)",
  },
  {
    name: "BrightPay",
    side: "Client bureau",
    bestFor: "Bureaus running many client payrolls with pension filing built in",
    price: "Licence by employer count — confirm on the provider site",
  },
  {
    name: "IRIS Staffology Bureau",
    side: "Client bureau",
    bestFor: "Practices standardising client payroll in the IRIS suite",
    price: "Quote-based bureau pricing — confirm on the provider site",
  },
  {
    name: "Moneysoft Payroll Manager",
    side: "Client bureau",
    bestFor: "Small bureaus wanting a low fixed annual licence",
    price: "£190 / £285 licence tiers (checked December 2026)",
  },
];

const FAQS: { question: string; answer: string }[] = [
  {
    question: "What software do most accountants use?",
    answer:
      "Most UK practices run a core accounts package (Sage, Xero or QuickBooks), a payroll bureau tool for client pay runs (BrightPay, IRIS or Moneysoft are the common names), and — if they have their own staff to manage — a separate HR tool such as Sage HR, Breathe HR or PeopleHR. There is no single product that does all three jobs well, which is why the practice-HR and client-bureau decisions should be made separately.",
  },
  {
    question: "What is the best payroll software for accountants in the UK?",
    answer:
      "For client payroll, BrightPay and IRIS Staffology Bureau are the usual shortlist for practices with many employers, because both handle HMRC RTI filing, pension auto-enrolment assessment and multi-client permissions in one place. Moneysoft Payroll Manager suits smaller bureaus that want a low fixed licence (£190 / £285 tiers when we checked in December 2026) instead of per-employee pricing. The right pick depends on your client count and how much pension filing you do.",
  },
  {
    question: "Is Sage free for accountants?",
    answer:
      "No. Sage HR is a paid product — listed from £5 per employee per month when we checked in December 2026, with paid add-ons for extra modules. Sage does run partner programmes for accountancy practices, which can change what the practice itself pays for client-facing products, but there is no free Sage HR tier for accountants to use for their own staff.",
  },
  {
    question: "Which free payroll software is approved by HMRC?",
    answer:
      "HMRC publishes a list of recognised payroll software, and a small number of products on it are free for very small employers — HMRC's own Basic PAYE Tools is the best-known free option, though it is basic and does not calculate pension auto-enrolment for you. Always check the current HMRC recognised-software list before relying on a free product, because recognition and free tiers change.",
  },
  {
    question: "Which is better, Xero or Sage?",
    answer:
      "For an accountancy practice it depends on where your clients already sit. Xero is usually the smoother cloud bookkeeping experience and its payroll add-on covers straightforward client payrolls inside the same ledger. Sage tends to win where clients are already on Sage, or where the practice wants HR, payroll and accounts from one supplier. Neither replaces a dedicated bureau tool once client payroll volume and pension filing grow.",
  },
  {
    question: "Do I need HR software as well as bureau payroll software?",
    answer:
      "Only if you employ your own staff and people admin is eating time — holiday and absence tracking, contracts and documents, onboarding and performance reviews. Bureau payroll software runs client pay; it does not manage your own team's leave or records. Many small practices start with the bureau tool, then add a simple HR tool such as Breathe HR or Sage HR once headcount passes a handful.",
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

export default function HrSoftwareForAccountantsPage() {
  return (
    <div className="space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      <section className="space-y-3">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-4xl">
          HR Software for Accountants UK
        </h1>
        <p className={paraClass}>
          &ldquo;HR software for accountants&rdquo; is really two different
          purchases. For your own practice staff, shortlist Sage HR, Breathe
          HR or PeopleHR. For running client payroll, shortlist BrightPay,
          IRIS Staffology Bureau or Moneysoft. Most comparison pages mix the
          two lists together — this page keeps them apart, so you buy the
          right tool for the right job. If you are costing your own team
          first, our{" "}
          <Link href="/employer-cost-calculator" className={linkClass}>
            employer cost calculator
          </Link>{" "}
          shows what each employee really costs on top of salary.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>The two shortlists at a glance</h2>
        <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
          <table className="w-full min-w-[640px] text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className="px-4 py-2 font-semibold text-slate-700 dark:text-slate-300">
                  Product
                </th>
                <th className="px-4 py-2 font-semibold text-slate-700 dark:text-slate-300">
                  Which job
                </th>
                <th className="px-4 py-2 font-semibold text-slate-700 dark:text-slate-300">
                  Best for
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
                  <td className="px-4 py-2">{r.side}</td>
                  <td className="px-4 py-2">{r.bestFor}</td>
                  <td className="px-4 py-2">{r.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={paraClass}>
          Prices are each provider&apos;s published UK pricing as checked on
          the dates shown. Where a provider prices by quote or by employer
          count, the table says so rather than guessing a figure — confirm
          the current price on the provider&apos;s site before you commit.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>
          Side one: HR software for your own practice
        </h2>
        <p className={paraClass}>
          This is ordinary small-business HR, with one twist: your staff are
          accountants, so busy-season leave rules, study leave and training
          records matter more than shift rotas. Sage HR fits practices
          already living in Sage — listed from £5 per employee per month
          when we checked in December 2026, with modules as paid add-ons.
          Breathe HR is the simplest first step for a small practice that
          wants holiday, absence and document records without enterprise
          menus. PeopleHR suits a growing practice that also wants
          recruitment tracking and performance management, from £4 per
          employee per month when we checked in November 2026.
        </p>
        <p className={paraClass}>
          None of these three runs client payroll, and they are not meant
          to. If your practice is small and the real question is simply
          which HR tool suits a small team, our guide to the{" "}
          <Link
            href="/best-hr-software-for-small-business-uk"
            className={linkClass}
          >
            best HR software for small business in the UK
          </Link>{" "}
          compares the same names in more depth, and the wider{" "}
          <Link href="/blog/hr-software-uk" className={linkClass}>
            HR software UK guide
          </Link>{" "}
          covers the broader market.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>
          Side two: bureau software for client payroll and HR
        </h2>
        <p className={paraClass}>
          Client work is a different job entirely. The software has to file
          Full Payment Submissions and Employer Payment Summaries to HMRC
          under RTI, assess every worker for pension auto-enrolment each
          pay period, send pension files to each client&apos;s provider,
          and keep every client&apos;s data walled off with multi-client
          permissions so a junior can run one payroll without seeing
          another. BrightPay and IRIS Staffology Bureau are built for
          exactly this and are the usual bureau shortlist. Moneysoft
          Payroll Manager is the budget end of the same job — a fixed
          annual licence (£190 / £285 tiers when we checked in December
          2026) rather than per-employee pricing, which suits a small
          bureau with a stable client list.
        </p>
        <p className={paraClass}>
          Check three limits before you sign: how many employers (clients)
          the licence covers, how many employees per employer, and whether
          pension filing for your clients&apos; providers is included or a
          paid extra. Then check the integrations your practice actually
          uses — journals into Xero, QuickBooks or Sage, and pension
          provider links — because re-keying journals is where bureau time
          quietly leaks away. Our{" "}
          <Link href="/auto-enrolment-calculator" className={linkClass}>
            auto enrolment calculator
          </Link>{" "}
          shows the minimum pension contributions your bureau software will
          be assessing every period, and the{" "}
          <Link
            href="/employer-national-insurance-calculator"
            className={linkClass}
          >
            employer National Insurance calculator
          </Link>{" "}
          covers the NICs side of every client pay run.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>
          What about offering HR services to clients?
        </h2>
        <p className={paraClass}>
          Some practices go further and sell HR support alongside payroll —
          contracts, handbooks, absence management. If that is the plan,
          the software question changes again: you need client-facing HR
          records with the same multi-client permissions as the bureau
          payroll, not your own practice HR tool stretched across clients.
          Start from the bureau shortlist, ask each provider what
          client-HR modules exist, and price the service before you
          promise it. The deeper comparison of full HR platforms in our{" "}
          <Link href="/blog/best-hr-systems-uk" className={linkClass}>
            best HR systems UK guide
          </Link>{" "}
          is the place to check what a client-facing system needs to do.
        </p>
        <p className={paraClass}>
          Sickness absence is usually the first HR problem clients bring
          to their accountant. Knowing the SSP rules cold helps: our{" "}
          <Link href="/how-much-is-statutory-sick-pay" className={linkClass}>
            statutory sick pay guide
          </Link>{" "}
          and{" "}
          <Link href="/how-is-ssp-calculated" className={linkClass}>
            how SSP is calculated
          </Link>{" "}
          pages cover the rates and the maths your software should be
          doing for you.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>How to choose, in order</h2>
        <p className={paraClass}>
          First, name the job: your practice, your clients&apos; payroll,
          or an HR service you plan to sell. Second, count: your own
          headcount for practice HR; client employers and total employees
          for bureau software. Third, check the non-negotiables — HMRC RTI
          filing and pension auto-enrolment on the bureau side, leave and
          document records on the practice side. Fourth, trial with real
          data: one real client payroll end to end, journals included,
          before you migrate everyone. Software that demos well and files
          badly costs more than it saves.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>How this guide is put together</h2>
        <p className={paraClass}>
          UK Payroll Calculators is a free calculator site for UK employers
          and employees. This guide is based on each provider&apos;s own
          published product and pricing pages, checked in November and
          December 2026 as dated in the table; prices and features change,
          so confirm them on the provider&apos;s site before you buy.
          Providers cannot pay to be ranked or included, and this page
          carries no links to the providers&apos; own websites.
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
            href="/best-hr-software-for-small-business-uk"
            className="group block rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-300 dark:hover:border-brand-700 hover:shadow-md"
          >
            <h3 className="text-base font-semibold text-slate-900 dark:text-slate-50">
              Best HR Software for Small Business UK
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              The practice-side shortlist in depth — Breathe HR, PeopleHR,
              Sage HR and Ciphr compared for small teams.
            </p>
            <span className="mt-2 inline-block text-sm font-semibold text-brand-700 dark:text-brand-300 group-hover:text-brand-800 dark:hover:text-brand-300">
              Read the guide →
            </span>
          </Link>
          <Link
            href="/employer-cost-calculator"
            className="group block rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-300 dark:hover:border-brand-700 hover:shadow-md"
          >
            <h3 className="text-base font-semibold text-slate-900 dark:text-slate-50">
              Employer Cost Calculator
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              The full cost of employing someone in your practice — salary,
              employer NICs, pension and the Employment Allowance.
            </p>
            <span className="mt-2 inline-block text-sm font-semibold text-brand-700 dark:text-brand-300 group-hover:text-brand-800 dark:hover:text-brand-300">
              Open the calculator →
            </span>
          </Link>
        </div>
      </section>
    </div>
  );
}
