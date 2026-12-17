import type { Metadata } from "next";
import { pageMetadata } from "@/utils/metadata";
import Link from "next/link";
import SalaryAfterTax30000Calculator from "@/components/SalaryAfterTax30000Calculator";
import { AppConfig } from "@/utils/AppConfig";
import SubscribeBox from "@/components/SubscribeBox";
import ReviewCard from "@/components/ReviewCard";
import ShareButtons from "@/components/ShareButtons";
import RelatedCalculators from "@/components/RelatedCalculators";

export const metadata: Metadata = pageMetadata(
  "/take-home-salary-35000",
  "Take Home Salary on £35,000 UK 2026/27: £2,393 a Month",
  "Take-home salary on £35,000 is £28,719.60 a year (£2,393.30 a month) after £4,486 tax and £1,794.40 National Insurance in 2026/27. Scotland, pension and student loan figures worked step by step.",
);

const bodyClass =
  "max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300";
const linkClass =
  "font-semibold text-brand-700 dark:text-brand-300 underline decoration-brand-300 underline-offset-2 hover:text-brand-800 dark:hover:text-brand-300";
const tableWrapClass =
  "overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm";
const thClass = "px-4 py-2 font-semibold text-slate-700 dark:text-slate-300";
const tdClass = "px-4 py-2";

const FAQS: { question: string; answer: string }[] = [
  {
    question: "What is £35k a year after tax?",
    answer:
      "£28,719.60 a year in England, Wales or Northern Ireland in 2026/27 with the standard 1257L tax code, no pension and no student loan: £35,000 minus £4,486.00 Income Tax minus £1,794.40 National Insurance. In Scotland it is £28,704.53 a year.",
  },
  {
    question: "How much is 35k a year monthly UK?",
    answer:
      "£2,393.30 a month take-home from £2,916.67 gross in the rest of the UK, or £2,392.04 in Scotland. With the minimum workplace pension it is £2,297.43 a month; a Plan 2 student loan on top brings it to about £2,255.31.",
  },
  {
    question: "What is 35k salary per hour UK?",
    answer:
      "At 37.5 hours a week, £17.95 an hour gross and £14.73 an hour after tax and National Insurance. At 40 hours, £16.83 gross and £13.81 net. Annual take-home pay is the same either way.",
  },
  {
    question: "How much tax would I pay on 35k?",
    answer:
      "Income Tax is £4,486.00 a year (20% of the £22,430 above the £12,570 Personal Allowance) and employee National Insurance is £1,794.40 (8% of the same slice). Together that is £6,280.40, or 17.9% of gross pay.",
  },
  {
    question: "Do I pay more tax in Scotland on £35,000?",
    answer:
      "Yes, slightly more in 2026/27. Scottish Income Tax on £35,000 is £4,501.07 versus £4,486.00 in the rest of the UK, because the 21% intermediate rate now covers £5,474 of salary and outweighs the 19% starter saving. Take-home pay is £15.07 a year lower in Scotland.",
  },
  {
    question: "How much student loan do I repay on £35,000?",
    answer:
      "Plan 1: £729.00 a year. Plan 2: £505.35 a year. Plan 4: £108.45 a year. Plan 5: £900.00 a year. Postgraduate Loan: £840.00 a year, charged on top of an undergraduate plan.",
  },
  {
    question: "What does the minimum pension cost on £35,000?",
    answer:
      "Qualifying earnings are £28,760, so your 5% minimum is £1,438.00 a year into the pension. Under relief at source or net pay it costs £1,150.40 a year (£95.87 a month) from take-home pay; by salary sacrifice it costs £1,035.36 a year. Your employer adds at least £862.80 a year.",
  },
  {
    question: "How much of a pay rise do I keep at £35,000?",
    answer:
      "72p of every extra £1 in England, Wales and Northern Ireland (20% tax + 8% National Insurance), so a £1,000 rise adds £720 a year or £60 a month. In Scotland you keep 71p, because the next pound falls in the 21% intermediate band.",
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
  name: "Take Home Salary on £35,000 Calculator UK",
  url: `${AppConfig.siteUrl}/take-home-salary-35000`,
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  browserRequirements: "Requires JavaScript",
  offers: { "@type": "Offer", price: "0", priceCurrency: "GBP" },
  publisher: {
    "@type": "Organization",
    name: AppConfig.name,
    url: AppConfig.siteUrl,
  },
};

export default function Page() {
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
          Take home salary on £35,000 in the UK, 2026/27
        </h1>
        <p className={bodyClass}>
          On £35,000 in England, Wales or Northern Ireland in 2026/27, with
          the standard 1257L tax code and no pension or student loan, you pay
          £4,486.00 Income Tax and £1,794.40 employee National Insurance.
          Take-home pay is{" "}
          <strong>£28,719.60 a year, £2,393.30 a month, £552.30 a week</strong>.
          In Scotland the same salary leaves £28,704.53 a year (£2,392.04 a
          month). A workplace pension and a student loan move the monthly
          figure far more than the tax year does; both are worked out below.
          For any other salary, the{" "}
          <Link href="/take-home-pay-calculator" className={linkClass}>
            take-home pay calculator
          </Link>{" "}
          runs the same calculation.
        </p>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          By Muhammad Tauseef, CEO, PayrollCalc · Rates checked 17 December
          2026 against GOV.UK / HMRC rates and thresholds for employers 2026
          to 2027 and the Scottish Government 2026/27 rates. Tax year 6 April
          2026 to 5 April 2027.
        </p>
      </section>

      <SalaryAfterTax30000Calculator
        defaultAmount="35000"
        salaryLabel="£35,000"
      />

      <p className="max-w-2xl text-sm leading-relaxed text-slate-500 dark:text-slate-400">
        No email, no sign-up: this calculator runs entirely in your browser.
        It is pre-filled at £35,000 — change the salary, pension or student
        loan and the result updates on this page. Save image and Save PDF
        keep the result for your records.
      </p>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          £35,000 after tax: the short answer
        </h2>
        <p className={bodyClass}>
          A £35,000 salary in 2026/27 leaves{" "}
          <strong>£28,719.60 a year</strong> after Income Tax and employee
          National Insurance in England, Wales or Northern Ireland, with the
          standard 1257L code and no pension or student loan. That is{" "}
          <strong>£2,393.30 a month</strong>,{" "}
          <strong>£2,209.20 every four weeks</strong>, or{" "}
          <strong>£552.30 a week</strong>. You keep about 82.1p of every £1;
          tax and National Insurance together take 17.9% of gross pay.
        </p>
        <p className={bodyClass}>
          Real payslips rarely match that clean figure exactly. Most employees
          on £35,000 pay into a workplace pension, many repay a student loan,
          and Scottish taxpayers use different Income Tax bands. Each version
          is worked through below with the arithmetic shown, so you can find
          the row that matches your payslip. Nearby salaries are covered too:{" "}
          <Link href="/salary-after-tax-30000" className={linkClass}>
            £30,000 salary after tax
          </Link>{" "}
          and{" "}
          <Link href="/40k-after-tax-uk" className={linkClass}>
            £40k after tax UK
          </Link>
          .
        </p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Per</th>
                <th className={thClass}>Gross pay</th>
                <th className={thClass}>Income Tax</th>
                <th className={thClass}>National Insurance</th>
                <th className={thClass}>Take-home pay</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Year</td>
                <td className={tdClass}>£35,000.00</td>
                <td className={tdClass}>£4,486.00</td>
                <td className={tdClass}>£1,794.40</td>
                <td className={tdClass}>£28,719.60</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Month</td>
                <td className={tdClass}>£2,916.67</td>
                <td className={tdClass}>£373.83</td>
                <td className={tdClass}>£149.53</td>
                <td className={tdClass}>£2,393.30</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>4 weeks</td>
                <td className={tdClass}>£2,692.31</td>
                <td className={tdClass}>£345.08</td>
                <td className={tdClass}>£138.03</td>
                <td className={tdClass}>£2,209.20</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Week</td>
                <td className={tdClass}>£673.08</td>
                <td className={tdClass}>£86.27</td>
                <td className={tdClass}>£34.51</td>
                <td className={tdClass}>£552.30</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Working day (260 days)</td>
                <td className={tdClass}>£134.62</td>
                <td className={tdClass}>£17.25</td>
                <td className={tdClass}>£6.90</td>
                <td className={tdClass}>£110.46</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className={bodyClass}>
          Monthly, weekly and daily figures divide the annual amounts evenly
          (12 months, 52 weeks, 260 working days), which suits budgeting.
          Payroll charges National Insurance per pay period using monthly
          (£1,048) or weekly (£242) thresholds, so one payslip can differ by
          pence. A difference of pounds points to pension, student loan, tax
          code or benefits. The{" "}
          <Link href="/monthly-salary-calculator" className={linkClass}>
            monthly salary calculator
          </Link>{" "}
          converts other pay patterns.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          How the £35,000 calculation works, step by step
        </h2>
        <p className={bodyClass}>
          <strong>Step 1 — Personal Allowance.</strong> The first £12,570 is
          tax-free in 2026/27. The allowance has been frozen since 2021/22
          and only shrinks once adjusted net income passes £100,000, so at
          £35,000 you keep all of it with the standard 1257L code.
        </p>
        <p className={bodyClass}>
          <strong>Step 2 — Income Tax at 20%.</strong> Taxable pay is £35,000
          − £12,570 = £22,430. The basic rate covers taxable income up to
          £37,700 (total income £50,270), so all £22,430 is taxed at 20%:{" "}
          <strong>£4,486.00 a year</strong>, £373.83 a month. You still have
          £15,270 of basic-rate band unused before the 40% rate begins. Our{" "}
          <Link href="/income-tax-bands" className={linkClass}>
            income tax bands guide
          </Link>{" "}
          lists every band.
        </p>
        <p className={bodyClass}>
          <strong>Step 3 — National Insurance at 8%.</strong> Employee Class 1
          National Insurance is 8% between £12,570 and £50,270, UK-wide. On
          the same £22,430 slice that is <strong>£1,794.40 a year</strong>,
          £149.53 a month annualised.
        </p>
        <p className={bodyClass}>
          <strong>Step 4 — take-home pay.</strong> £35,000.00 − £4,486.00 −
          £1,794.40 = <strong>£28,719.60 a year</strong>. Your effective rate
          is 17.9%; your marginal rate on the next pound is 28% (20% tax +
          8% National Insurance), so a £1,000 rise adds £720 a year. The{" "}
          <Link href="/pay-rise-calculator" className={linkClass}>
            pay rise calculator
          </Link>{" "}
          and{" "}
          <Link href="/bonus-tax-calculator" className={linkClass}>
            bonus tax calculator
          </Link>{" "}
          put exact figures on rises and one-off payments.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          £35,000 after tax in Scotland: £15.07 a year less
        </h2>
        <p className={bodyClass}>
          Scotland sets its own Income Tax bands; the Personal Allowance and
          National Insurance stay UK-wide. For 2026/27: starter 19% from
          £12,571 to £16,537; basic 20% to £29,526; intermediate 21% to
          £43,662; higher 42% to £75,000. On £35,000 the slices are £3,967 at
          19% (£753.73), £12,989 at 20% (£2,597.80) and £5,474 at 21%
          (£1,149.54). Total Scottish Income Tax is{" "}
          <strong>£4,501.07</strong> — £15.07 more than the rest of the UK,
          because the intermediate band has grown large enough to outweigh
          the starter saving. At £30,000 Scotland still pays slightly less;
          the crossover sits between the two salaries.
        </p>
        <p className={bodyClass}>
          Scottish take-home pay on £35,000 is{" "}
          <strong>£28,704.53 a year, £2,392.04 a month, £552.01 a week</strong>
          . The next pound earned is taxed at 21% plus 8% National Insurance,
          a 29% marginal rate. Scottish tax codes start with S, for example
          S1257L. Our{" "}
          <Link href="/salary-calculator-scotland" className={linkClass}>
            salary calculator for Scotland
          </Link>{" "}
          applies the Scottish bands to any salary.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          £35,000 with a workplace pension
        </h2>
        <p className={bodyClass}>
          Under automatic enrolment the minimum total contribution is 8% of
          qualifying earnings — pay between £6,240 and £50,270 — with at
          least 3% from the employer and 5% from you including tax relief. On
          £35,000, qualifying earnings are £28,760. Your 5% is £1,438.00 a
          year into the pension; your employer adds at least £862.80, so
          £2,300.80 a year goes into the pot.
        </p>
        <ul className="max-w-2xl list-disc space-y-2 pl-5 text-base leading-relaxed text-slate-700 dark:text-slate-300">
          <li>
            <strong>Relief at source or net pay:</strong> the minimum costs
            £1,150.40 a year (£95.87 a month) from take-home pay, leaving{" "}
            <strong>£2,297.43 a month</strong>.
          </li>
          <li>
            <strong>Salary sacrifice:</strong> you also save 8% National
            Insurance on the contribution, so the cost falls to £1,035.36 a
            year and take-home pay is <strong>£2,307.02 a month</strong> —
            £115.04 a year better off for the same pension.
          </li>
          <li>
            <strong>5% of full salary</strong> (£1,750 into the pot) leaves
            £2,276.63 a month under relief at source;{" "}
            <strong>10% of full salary</strong> leaves £2,159.97.
          </li>
        </ul>
        <p className={bodyClass}>
          Opting out returns the £95.87 a month but switches off the
          employer's £71.90 a month and the tax relief. Every £1 of
          take-home pay given up at the minimum buys £2 into the pot. Our{" "}
          <Link href="/auto-enrolment-calculator" className={linkClass}>
            auto enrolment calculator
          </Link>{" "}
          and{" "}
          <Link href="/salary-sacrifice-calculator" className={linkClass}>
            salary sacrifice calculator
          </Link>{" "}
          model each method.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          £35,000 with a student loan
        </h2>
        <p className={bodyClass}>
          Repayments are 9% of earnings above your plan threshold (6% for a
          Postgraduate Loan). The 2026/27 thresholds are Plan 1 £26,900, Plan
          2 £29,385, Plan 4 £33,795, Plan 5 £25,000 and Postgraduate £21,000.
          At £35,000 every plan collects something, including Plan 4, which
          collects nothing at £30,000.
        </p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Student loan on £35,000</th>
                <th className={thClass}>2026/27 threshold</th>
                <th className={thClass}>Repayment a year</th>
                <th className={thClass}>Take-home a month (no pension)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Plan 1</td>
                <td className={tdClass}>£26,900</td>
                <td className={tdClass}>£729.00</td>
                <td className={tdClass}>£2,332.55</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Plan 2</td>
                <td className={tdClass}>£29,385</td>
                <td className={tdClass}>£505.35</td>
                <td className={tdClass}>£2,351.19</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Plan 4 (Scotland)</td>
                <td className={tdClass}>£33,795</td>
                <td className={tdClass}>£108.45</td>
                <td className={tdClass}>£2,384.26 (£2,383.00 with Scottish tax)</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Plan 5</td>
                <td className={tdClass}>£25,000</td>
                <td className={tdClass}>£900.00</td>
                <td className={tdClass}>£2,318.30</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Postgraduate Loan</td>
                <td className={tdClass}>£21,000</td>
                <td className={tdClass}>£840.00</td>
                <td className={tdClass}>£2,323.30</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className={bodyClass}>
          Combine the common cases: minimum pension plus Plan 2 leaves about
          £2,255.31 a month; minimum pension plus Plan 5 leaves £2,222.43.
          When an advert says £35,000, the bank figure usually sits between
          £2,222 and £2,393. Check another salary with the{" "}
          <Link href="/student-loan-repayment-calculator" className={linkClass}>
            student loan repayment calculator
          </Link>
          .
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          £35,000 as an hourly, daily and weekly wage
        </h2>
        <p className={bodyClass}>
          At 37.5 hours a week, £35,000 is <strong>£17.95 an hour gross</strong>{" "}
          and £14.73 an hour after tax and National Insurance. At 40 hours it
          is £16.83 gross and £13.81 net; at 35 hours, £19.23 gross and
          £15.78 net. Annual take-home pay stays £28,719.60 in each case —
          tax follows annual pay, so only the value of your time changes. A
          £35,000 job at 40 hours asks for 130 more hours a year than one at
          37.5 hours for the same money.
        </p>
        <p className={bodyClass}>
          Weekly pay is £673.08 gross and £552.30 net. Four-weekly pay is
          £2,692.31 gross and £2,209.20 net, with 13 paydays a year. The{" "}
          <Link href="/hourly-rate-converter" className={linkClass}>
            hourly rate converter
          </Link>{" "}
          and{" "}
          <Link href="/pro-rata-salary-calculator" className={linkClass}>
            pro-rata salary calculator
          </Link>{" "}
          handle part-time and term-time versions.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Tax codes, Marriage Allowance and second jobs at £35,000
        </h2>
        <p className={bodyClass}>
          Marriage Allowance transfers £1,260 of Personal Allowance from a
          partner earning below the allowance, saving a basic-rate taxpayer
          £252.00 a year and lifting take-home pay to £28,971.60 (£2,414.30 a
          month). A BR code on your only job taxes every pound at 20% with no
          allowance: Income Tax becomes £7,000.00 and take-home pay falls to
          £26,205.60 (£2,183.80 a month), £209.50 a month less than standard —
          usually a sign HMRC has not allocated your allowance yet. Check
          yours with the{" "}
          <Link href="/hmrc-tax-code-checker" className={linkClass}>
            HMRC tax code checker
          </Link>{" "}
          and{" "}
          <Link href="/marriage-allowance-calculator" className={linkClass}>
            marriage allowance calculator
          </Link>
          . Two jobs split the allowance and National Insurance thresholds;
          the{" "}
          <Link href="/second-job-tax-calculator" className={linkClass}>
            second job tax calculator
          </Link>{" "}
          models that split, and the{" "}
          <Link href="/payslip-calculator" className={linkClass}>
            payslip calculator
          </Link>{" "}
          reconciles a single payslip line by line.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          What this calculation leaves out
        </h2>
        <p className={bodyClass}>
          This page covers an employee paid a steady £35,000 through PAYE for
          a full tax year, National Insurance category A. Self-employment,
          director salary-and-dividends, benefits in kind, reduced National
          Insurance categories and being over State Pension age all change
          the answer. Figures are estimates for guidance, not tax advice;
          your payslip and HMRC Personal Tax Account are the record that
          counts. Rates checked 17 December 2026 against GOV.UK / HMRC rates
          and thresholds for employers 2026 to 2027, the Scottish Government
          2026/27 bands, and GOV.UK workplace pension guidance (qualifying
          earnings £6,240 to £50,270).
        </p>
        <p className={bodyClass}>
          Next step: compare this salary with the one above it —{" "}
          <Link href="/40k-after-tax-uk" className={linkClass}>
            £40k after tax UK
          </Link>{" "}
          shows what the next £5,000 is worth after tax.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Frequently asked questions
        </h2>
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

      <RelatedCalculators href="/take-home-salary-35000" />
      <ShareButtons />
      <ReviewCard />
      <SubscribeBox />
    </div>
  );
}
