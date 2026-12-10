import type { Metadata } from "next";
import { pageMetadata } from "@/utils/metadata";
import Link from "next/link";
import P11dCalculator from "@/components/P11dCalculator";
import { AppConfig } from "@/utils/AppConfig";
import SubscribeBox from "@/components/SubscribeBox";
import ReviewCard from "@/components/ReviewCard";
import ShareButtons from "@/components/ShareButtons";
import RelatedCalculators from "@/components/RelatedCalculators";

export const metadata: Metadata = pageMetadata(
  "/p11d-calculator",
  "P11D Calculator — Benefit in Kind Tax & Class 1A for 2026/27",
  "Work out the taxable value of company cars, vans, medical insurance and other benefits in kind, the tax the employee pays, and the employer's total Class 1A National Insurance at the 2026/27 rate of 15%.",
);

const FAQS: { question: string; answer: string }[] = [
  {
    question: "How do I calculate the P11D value of a benefit?",
    answer:
      "Each benefit has its own rule. A company car is its list price multiplied by a percentage based on its CO2 emissions. A van is a flat £4,170 for 2026/27. Medical insurance is the premium the employer paid. Loans are the interest saved against HMRC's official rate. Anything the employee paid towards the benefit — “made good” — comes off. The calculator above applies each rule and adds the benefits together.",
  },
  {
    question: "How much tax will I pay on my P11D?",
    answer:
      "The total value of your benefits is added on top of your salary and taxed at your highest Income Tax rate — 20%, 40% or 45% in England, Wales and Northern Ireland, or the Scottish rates if you pay tax in Scotland. A £9,800 car benefit costs a basic-rate employee £1,960 and a higher-rate employee £3,920. Your employer pays a separate 15% Class 1A charge on the same amount; that part is never yours to pay.",
  },
  {
    question: "Does my employer have to give me a P11D?",
    answer:
      "If you received taxable benefits that were not taxed through payroll, yes — your employer must give you a copy of your P11D information by 6 July after the tax year ends. If every benefit was payrolled, there is no P11D form, but your employer must still tell you the value of the benefits by 1 June. If a P11D looks wrong — a benefit from an employer you left, or a figure you do not recognise — ask the employer to correct it; a wrong P11D can leave you owing HMRC tax you never owed.",
  },
  {
    question: "When are the P11D and P11D(b) deadlines?",
    answer:
      "For 2026/27, employers send P11Ds and the P11D(b) to HMRC by 6 July 2027 and give employees their copies by the same date. The Class 1A National Insurance on the P11D(b) must be paid by 22 July 2027 (19 July by cheque). Paper forms are no longer accepted — everything goes through PAYE Online or payroll software.",
  },
  {
    question: "What is the BIK table for cars in 2026/27?",
    answer:
      "The full table is on this page. The headline figures: an electric car is 4% of its list price, a plug-in hybrid at 1–50 g/km runs from 4% to 16% depending on its electric range, and a petrol car rises from 17% at 51–54 g/km to the maximum 37% at 155 g/km and above. A diesel that does not meet the RDE2 standard adds 4%, capped at 37% in total.",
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
  name: "P11D Calculator",
  url: `${AppConfig.siteUrl}/p11d-calculator`,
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

const CAR_ROWS: [string, string, string][] = [
  ["0", "—", "4%"],
  ["1 to 50", "130 miles and above", "4%"],
  ["1 to 50", "70 to 129 miles", "7%"],
  ["1 to 50", "40 to 69 miles", "10%"],
  ["1 to 50", "30 to 39 miles", "14%"],
  ["1 to 50", "Less than 30 miles", "16%"],
  ["51 to 54", "—", "17%"],
  ["55 to 59", "—", "18%"],
  ["60 to 64", "—", "19%"],
  ["65 to 69", "—", "20%"],
  ["70 to 74", "—", "21%"],
  ["75 to 79", "—", "21%"],
  ["80 to 84", "—", "22%"],
  ["85 to 89", "—", "23%"],
  ["90 to 94", "—", "24%"],
  ["95 to 99", "—", "25%"],
  ["100 to 104", "—", "26%"],
  ["105 to 109", "—", "27%"],
  ["110 to 114", "—", "28%"],
  ["115 to 119", "—", "29%"],
  ["120 to 124", "—", "30%"],
  ["125 to 129", "—", "31%"],
  ["130 to 134", "—", "32%"],
  ["135 to 139", "—", "33%"],
  ["140 to 144", "—", "34%"],
  ["145 to 149", "—", "35%"],
  ["150 to 154", "—", "36%"],
  ["155 and above", "—", "37%"],
];

export default function P11dCalculatorPage() {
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
          P11D Calculator
        </h1>
        {/* Answer-first intro (40–60 words). */}
        <p className={bodyClass}>
          Add up every benefit an employee gets — car, fuel, van,
          medical cover, a cheap loan — and this calculator works out
          each one&apos;s taxable value for 2026/27, the tax the
          employee pays on the total, and the employer&apos;s Class 1A
          National Insurance bill on the P11D(b) at 15%. It covers the
          whole UK; Scottish taxpayers can switch to Scottish rates.
        </p>
        <p className={bodyClass}>
          UK Payroll Calculators is a free UK hub of payroll and tax
          calculators, run on the official HMRC and GOV.UK figures.
          GOV.UK offers no general P11D calculator of its own — this
          page fills that gap, and unlike the car-only tools it totals
          the employer&apos;s Class 1A across all benefits at once.
        </p>
      </section>

      <P11dCalculator />

      <section className="space-y-3">
        <h2 className={h2Class}>How do I calculate the benefit in kind (BIK) on a car?</h2>
        <p className={bodyClass}>
          Take the car&apos;s list price — the price when new,
          including VAT, delivery and accessories, not what your
          employer paid for it — and multiply it by the percentage for
          its CO2 emissions from the table below. A £35,000 petrol car
          at 110 g/km sits in the 110 to 114 band, so the percentage
          is 28% and the taxable value is £9,800 a year. If the
          employer also pays for fuel for private use, that is a
          second benefit: the same percentage applied to the fuel
          multiplier, which is £29,200 for 2026/27 — £8,176 on the
          same car. Anything the employee pays towards the car comes
          off the taxable value, which is why a monthly contribution
          from salary reduces the bill: it is the yearly total of
          those contributions that counts.
        </p>
        <p className={bodyClass}>
          For 2026/27 the Class 1A rate is 15%, per HMRC&apos;s Rates
          and thresholds for employers 2026 to 2027. Class 1A is the
          employer&apos;s National Insurance on benefits — the
          employer pays it, never the employee.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>What are the BIK rates for 2026 and 2027?</h2>
        <p className={bodyClass}>
          These are HMRC&apos;s appropriate percentages for 2026/27,
          from the Employment Income Manual (480: Appendix 2). The
          same table, with each band one point higher for most cars,
          applies in 2027/28 — an electric car rises from 4% to 5%.
          A diesel car that does not meet the RDE2 standard adds 4%
          to its percentage, up to the 37% maximum.
        </p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>CO2 emissions (g/km)</th>
                <th className={thClass}>Electric range</th>
                <th className={thClass}>2026/27 percentage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {CAR_ROWS.map(([co2, range, pct]) => (
                <tr key={`${co2}-${range}`}>
                  <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>{co2}</td>
                  <td className={tdClass}>{range}</td>
                  <td className={tdClass}>{pct}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={bodyClass}>
          Vans work differently — there is no percentage at all. The
          van benefit charge for 2026/27 is £4,170, per GOV.UK&apos;s
          van benefit and fuel benefit charges notice for 2026 to
          2027, with £798 more if the employer pays for private fuel.
          A fully electric van has no benefit charge at all.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>Does the P11D value include VAT?</h2>
        <p className={bodyClass}>
          For a car, yes. The list price used on the P11D is the
          price of the car when new including VAT, car tax, delivery
          charges and the cost of accessories fitted before the
          employee first uses it (and accessories added later if they
          cost £100 or more). That is why the P11D value of a car is
          often higher than the price the employer actually paid after
          discounts — the discount never reduces the taxable figure.
          For most other benefits the taxable value is simply what
          the benefit cost the employer, less anything the employee
          paid towards it.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>Who is responsible for paying P11D tax?</h2>
        <p className={bodyClass}>
          Two different people pay two different charges on the same
          benefits. The employee pays Income Tax on the value of the
          benefits, usually through an adjustment to their tax code —
          the{" "}
          <Link href="/hmrc-tax-code-checker" className={linkClass}>
            tax code checker
          </Link>{" "}
          shows what a changed code means. The employer pays Class 1A
          National Insurance at 15% on the total value, declared on
          the P11D(b) and paid by 22 July. If a benefit was taxed
          through payroll instead, there is no P11D for it, but the
          employer still owes the Class 1A. Employers weighing up the
          full cost of a package can see the salary side in the{" "}
          <Link href="/employer-cost-calculator" className={linkClass}>
            employer cost calculator
          </Link>{" "}
          and the ordinary employer National Insurance in the{" "}
          <Link
            href="/employer-national-insurance-calculator"
            className={linkClass}
          >
            employer National Insurance calculator
          </Link>
          .
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>How much BIK will I pay on a Tesla?</h2>
        <p className={bodyClass}>
          Far less than on a petrol car of the same price. A fully
          electric car has no CO2 emissions, so its percentage is 4%
          for 2026/27. A Tesla with a list price of £45,000 has a
          taxable value of £1,800 a year, which costs a basic-rate
          employee £360 and a higher-rate employee £720. The same
          money spent on a petrol car at 150 g/km would be taxed on
          £16,200. It is also why a benefit arranged through{" "}
          <Link href="/salary-sacrifice-calculator" className={linkClass}>
            salary sacrifice
          </Link>{" "}
          for an electric car is so popular — but check the sacrifice
          does not pull pay below the minimum wage. The{" "}
          <Link href="/salary-sacrifice-car-calculator" className={linkClass}>
            salary sacrifice car calculator
          </Link>{" "}
          runs the sacrifice saving and this BIK tax together to give
          the true net monthly cost.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>A worked example: car and medical cover together</h2>
        <p className={bodyClass}>
          An employee on a £45,000 salary has a petrol company car —
          list price £35,000, 110 g/km — and private medical insurance
          costing the employer £1,200 a year. The car&apos;s taxable
          value is £35,000 × 28% = £9,800. The medical cover adds
          £1,200, so the P11D total is £11,000. The benefits sit on
          top of the salary, taking total income to £56,000: the first
          £5,270 of the benefits is taxed at 20% and the rest at 40%,
          so the employee pays £3,346 in tax on the benefits. The
          employer&apos;s Class 1A is 15% of £11,000 = £1,650, due by
          22 July 2027. Run the same figures in the calculator above
          and it shows each line separately — which is the part most
          tools skip, because they only ever show one benefit at a
          time.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>Mandatory payrolling: what changes from April 2027</h2>
        <p className={bodyClass}>
          The P11D itself is on its way out. From 6 April 2027,
          employers must report company cars and fuel, company vans
          and fuel, and private medical insurance through payroll
          instead — the tax is collected month by month and no P11D
          or P11D(b) is needed for those benefits. From 6 April 2028
          almost everything else follows, except employment-related
          loans and living accommodation. The Class 1A charge does
          not disappear; it is reported and paid through payroll. For
          2026/27 the P11D still rules, so this year&apos;s forms are
          due by 6 July 2027 as normal. Employers preparing for the
          switch need payroll software that handles benefits monthly
          rather than once a year —{" "}
          <a
            href="https://go.zoho.com/tjEU"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            Zoho Payroll
          </a>{" "}
          is one option built for that monthly routine.
        </p>
        <p className="max-w-2xl text-sm leading-relaxed text-slate-500 dark:text-slate-400">
          We may earn a commission from some providers if you sign up
          after visiting them — it never changes the price you pay,
          and providers cannot pay to be ranked or included.
        </p>
        <p className={bodyClass}>
          If benefits push an employee&apos;s income over £100,000,
          the{" "}
          <Link href="/adjusted-net-income-calculator" className={linkClass}>
            adjusted net income calculator
          </Link>{" "}
          shows what that does to their Personal Allowance, and the{" "}
          <Link href="/income-tax-bands" className={linkClass}>
            income tax bands tool
          </Link>{" "}
          shows which band the extra income lands in.
        </p>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Sources: GOV.UK and HMRC — Employment Income Manual 480
          Appendix 2 (company car appropriate percentages, 2026 to
          2027); Budget 2026 Overview of Tax Legislation and Rates,
          Annex A; “Van benefit charge and fuel benefit charges for
          cars and vans for tax year 2026 to 2027”; Rates and
          thresholds for employers 2026 to 2027; “Prepare for
          mandatory payrolling of benefits in kind”. Last verified: 29
          November 2026.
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
          This calculator applies the published 2026/27 rules to the
          figures you enter. It does not cover benefits taxed under a
          PAYE Settlement Agreement, trivial benefits, or the special
          rules for cars unavailable for part of the year — and a
          benefit&apos;s taxable value can depend on details only your
          payroll records hold. Check anything unusual with your
          employer or an accountant before you rely on it.
        </p>
      </section>

      <RelatedCalculators href="/p11d-calculator" />
      <ShareButtons />
      <ReviewCard />
      <SubscribeBox />
    </div>
  );
}
