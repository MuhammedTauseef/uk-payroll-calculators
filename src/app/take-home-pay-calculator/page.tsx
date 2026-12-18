import type { Metadata } from "next";
import { pageMetadata } from "@/utils/metadata";
import Link from "next/link";
import TakeHomePayCalculator from "@/components/TakeHomePayCalculator";
import { calculateTakeHome } from "@/lib/takehome";
import { calculatePayslipBreakdown } from "@/lib/payslip-calculator";
import {
  EMPLOYEE_NI,
  INCOME_TAX,
  PAYE_RATES_LABEL,
  RATES_LAST_VERIFIED,
} from "@/lib/rates";
import { AppConfig } from "@/utils/AppConfig";
import SubscribeBox from "@/components/SubscribeBox";
import ReviewCard from "@/components/ReviewCard";
import ShareButtons from "@/components/ShareButtons";
import RelatedCalculators from "@/components/RelatedCalculators";

export const metadata: Metadata = pageMetadata(
  "/take-home-pay-calculator",
  "Take-Home Pay Calculator — UK Salary After Tax 2026/27",
  "Take-home pay calculator for 2026/27: enter your salary, tax code, pension contribution and student loan plan to see your net pay per year, month and week after Income Tax and National Insurance. On £40,000 you take home £32,319.60 a year.",
);

const gbp = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
});

const at40k = calculateTakeHome({ annualSalary: 40000 });
const salaryTable = [
  20000, 25000, 30000, 35000, 40000, 45000, 50000, 60000, 75000, 100000,
].map((s) => ({ salary: s, result: calculateTakeHome({ annualSalary: s }) }));

// Worked example — computed by the same payslip engine the
// calculator runs: a £52,000 salary with a 5% net-pay pension
// contribution and a Plan 2 student loan.
const worked = calculatePayslipBreakdown({
  annualSalary: 52000,
  taxCode: "1257L",
  pensionPercent: 5,
  studentLoanPlan: "plan2",
  postgraduateLoanToo: false,
});
const workedPlain = calculateTakeHome({ annualSalary: 52000 });

const FAQS: { question: string; answer: string }[] = [
  {
    question: "How much do I take home on £40,000 a year?",
    answer: `In 2026/27 a £40,000 salary leaves ${gbp.format(at40k.netAnnual)} a year — ${gbp.format(at40k.netMonthly)} a month — after ${gbp.format(at40k.incomeTax)} of Income Tax and ${gbp.format(at40k.employeeNationalInsurance)} of National Insurance, before pension contributions or student loan repayments. That is keeping ${at40k.effectiveKeepPercent}% of your gross pay.`,
  },
  {
    question: "How is take-home pay calculated?",
    answer:
      "Start with your gross salary. Take off any pension contribution your scheme deducts before tax, then your Personal Allowance (£12,570 for most people) to get taxable income. Income Tax is 20% on the first £37,700 of taxable income, 40% up to £125,140 and 45% above. National Insurance is separate: 8% of earnings between £12,570 and £50,270, then 2%. Student loan repayments, if you have one, come off last. What remains is your take-home pay.",
  },
  {
    question: "Why is my take-home pay different from the calculator?",
    answer:
      "The usual reasons are a non-standard tax code (BR, D0, 0T or a K code), pension contributions, a student loan, or pay that varies month to month — National Insurance is worked out per pay period and never balanced across the year, so a bonus month keeps less than the annual maths suggests. Scottish taxpayers also pay different income tax rates. Set your own tax code, pension and loan plan in the calculator above and the figure should land on your payslip.",
  },
  {
    question: "Does this calculator include pension and student loan deductions?",
    answer:
      "Yes — set them and they are included. The pension field models a net-pay arrangement (the usual workplace scheme): your contribution comes off before Income Tax, so it cuts your tax bill, but National Insurance is still charged on your full salary. Student loan repayments are worked out on the monthly thresholds payroll uses, at 9% above the threshold for Plans 1, 2, 4 and 5 and 6% for the Postgraduate Loan. Leave both at the defaults and the result is tax and NI only.",
  },
  {
    question: "How much do I take home on £50,000 a year?",
    answer: `A £50,000 salary leaves ${gbp.format(calculateTakeHome({ annualSalary: 50000 }).netAnnual)} a year — ${gbp.format(calculateTakeHome({ annualSalary: 50000 }).netMonthly)} a month — after Income Tax and National Insurance in 2026/27. Just above £50,270 the picture changes: Income Tax rises to 40% while National Insurance falls to 2%, so each extra £1,000 of salary brings about £580 more take-home.`,
  },
  {
    question: "What tax code should I enter?",
    answer:
      "The code on your most recent payslip. For most employees in 2026/27 it is 1257L, which gives the standard £12,570 Personal Allowance. A BR code means all your pay from that job is taxed at 20% with no allowance, D0 means 40% throughout, and a W1 or M1 ending means the code is being applied on a non-cumulative (emergency) basis. Our tax code checker explains each code and what it does to your pay.",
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
  name: "Take-Home Pay Calculator",
  url: `${AppConfig.siteUrl}/take-home-pay-calculator`,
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
const linkClass =
  "font-semibold text-brand-700 dark:text-brand-300 underline decoration-brand-300 underline-offset-2 hover:text-brand-800 dark:hover:text-brand-300";

export default function TakeHomePayCalculatorPage() {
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
          Take-Home Pay Calculator
        </h1>
        {/* Answer-first intro (40–60 words). */}
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          This take-home pay calculator works out your net salary for
          2026/27 after Income Tax and National Insurance — with your own
          tax code, pension contribution and student loan plan included.
          On £40,000 you take home {gbp.format(at40k.netAnnual)} a year
          before pension and loan deductions; enter your own figures
          below for your own number. Directors of limited companies
          should not read this page as the whole answer — your
          take-home is set by the salary you choose against the
          company&apos;s profit, which the{" "}
          <Link href="/director-salary-calculator" className={linkClass}>
            director salary &amp; dividend calculator
          </Link>{" "}
          searches for you.
        </p>
      </section>

      <TakeHomePayCalculator />

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Take-home pay at common salaries
        </h2>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Salary</th>
                <th className={thClass}>Income Tax</th>
                <th className={thClass}>National Insurance</th>
                <th className={thClass}>Take-home / year</th>
                <th className={thClass}>Take-home / month</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {salaryTable.map(({ salary, result }) => (
                <tr key={salary}>
                  <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>
                    {gbp.format(salary)}
                  </td>
                  <td className={tdClass}>{gbp.format(result.incomeTax)}</td>
                  <td className={tdClass}>
                    {gbp.format(result.employeeNationalInsurance)}
                  </td>
                  <td className={tdClass}>{gbp.format(result.netAnnual)}</td>
                  <td className={tdClass}>{gbp.format(result.netMonthly)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          The table uses the standard tax code with no pension or student
          loan, and every figure is produced by the same engine as the
          calculator above. Two lines in it catch people out. The jump
          from £50,000 to £60,000 keeps only about 58p of each extra
          pound, because the 40% band starts at £50,270. And at £100,000
          the Personal Allowance taper begins — by £125,140 it is gone
          entirely, which is why the £100,000 line keeps just{" "}
          {calculateTakeHome({ annualSalary: 100000 }).effectiveKeepPercent}%
          of gross pay. The worked guide behind this table is our{" "}
          <Link href="/blog/take-home-pay" className={linkClass}>
            take-home pay guide
          </Link>
          , which walks through the bands salary by salary. One
          floor sits underneath every line of the table: at 40
          hours a week the National Living Wage from April 2026
          comes to £26,436.80 a year before tax, and the legal
          floor for younger workers is lower. If you are paid by
          the hour, the{" "}
          <Link href="/minimum-wage-calculator" className={linkClass}>
            minimum wage calculator
          </Link>{" "}
          checks your rate against the minimum for your age —
          including the deductions and unpaid hours that can
          quietly pull it below the line.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          How take-home pay is worked out
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Your employer deducts everything through PAYE before your pay
          reaches you, in a fixed order. Pension contributions under a
          net-pay arrangement come off first, which is why they reduce
          your Income Tax. Your Personal Allowance — £12,570 at the
          standard code — is then set against what is left, and the bands
          apply to the remainder. National Insurance ignores all of that:
          it is charged on your full gross pay between its own
          thresholds. Student loan repayments sit on top, charged on
          monthly pay above your plan&apos;s threshold.
        </p>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          <strong>Worked example.</strong> Priya earns{" "}
          {gbp.format(52000)} and pays 5% into her workplace pension,
          with a Plan 2 student loan. Her pension contribution is{" "}
          {gbp.format(worked.pensionAnnual)} a year, which cuts her
          Income Tax from {gbp.format(workedPlain.incomeTax)} to{" "}
          {gbp.format(worked.incomeTaxAnnual)}. Her National Insurance
          stays at {gbp.format(worked.employeeNiAnnual)} — a net-pay
          pension does not reduce it — and her Plan 2 repayment is{" "}
          {gbp.format(worked.studentLoanAnnual)} a year (
          {gbp.format(worked.studentLoanMonthly)} a month). Her
          take-home is {gbp.format(worked.netAnnual)} a year,{" "}
          {gbp.format(worked.netMonthly)} a month. Run the same figures
          in the calculator above and you will get the same answer to
          the penny — the example is produced by the calculator&apos;s
          own engine. The month-by-month view of the same calculation
          is on the{" "}
          <Link href="/payslip-calculator" className={linkClass}>
            payslip calculator
          </Link>
          .
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Why your payslip may differ
        </h2>
        <ul className="max-w-2xl list-disc space-y-2 pl-5 text-base leading-relaxed text-slate-700 dark:text-slate-300">
          <li>
            <strong>Your tax code is not 1257L.</strong> A second job is
            usually coded BR or D0; a K code means you owe tax on
            benefits or an underpayment. Check yours with the{" "}
            <Link href="/hmrc-tax-code-checker" className={linkClass}>
              tax code checker
            </Link>
            .
          </li>
          <li>
            <strong>Your pension is salary sacrifice, not net pay.</strong>{" "}
            Sacrifice reduces National Insurance as well as tax, so your
            take-home is slightly higher than this calculator shows. The{" "}
            <Link href="/salary-sacrifice-calculator" className={linkClass}>
              salary sacrifice calculator
            </Link>{" "}
            prices that arrangement exactly.
          </li>
          <li>
            <strong>Your pay varies.</strong> Income Tax under PAYE is
            cumulative and self-corrects across the year; National
            Insurance is not, so an overtime or bonus month is charged NI
            on the higher figure with no later balancing. A{" "}
            <Link href="/bonus-tax-calculator" className={linkClass}>
              bonus
            </Link>{" "}
            has its own calculator for that reason.
          </li>
          <li>
            <strong>You pay Scottish income tax.</strong> Scotland sets
            its own bands — more of them, starting at 19%. Use the{" "}
            <Link href="/salary-calculator-scotland" className={linkClass}>
              Scotland salary calculator
            </Link>{" "}
            for the Scottish figure.
          </li>
        </ul>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          One salary, looked at three ways: if you need the gross salary
          that produces a target take-home, the{" "}
          <Link href="/reverse-salary-calculator" className={linkClass}>
            required salary calculator
          </Link>{" "}
          works backwards; if you are weighing a move, the{" "}
          <Link href="/salary-comparison-calculator" className={linkClass}>
            salary comparison calculator
          </Link>{" "}
          puts two salaries side by side after tax. The £40,000 case in
          full — including what a pension or a Plan 2 loan does to it —
          is on the{" "}
          <Link href="/40k-after-tax-uk" className={linkClass}>
            £40k after tax page
          </Link>
          , and the £35,000 case is on the{" "}
          <Link href="/take-home-salary-35000" className={linkClass}>
            take home salary on £35,000 page
          </Link>
          . Two checks sit behind the monthly figure itself: whether
          pay rises are keeping up with prices, which the{" "}
          <Link href="/uk-inflation-calculator" className={linkClass}>
            inflation calculator
          </Link>{" "}
          measures, and what happens to a monthly payday that falls
          on the 31st when February arrives, covered in our{" "}
          <Link
            href="/blog/paid-on-31st-what-happens-in-february"
            className={linkClass}
          >
            paid on the 31st guide
          </Link>
          .
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Rates used by this calculator
        </h2>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Rate</th>
                <th className={thClass}>Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <tr>
                <td className={tdClass}>Personal Allowance</td>
                <td className={tdClass}>
                  {gbp.format(INCOME_TAX.personalAllowance)} (reduced by £1
                  per £2 of income over{" "}
                  {gbp.format(INCOME_TAX.allowanceTaperThreshold)})
                </td>
              </tr>
              <tr>
                <td className={tdClass}>Basic rate</td>
                <td className={tdClass}>
                  20% on the first {gbp.format(INCOME_TAX.basicRateBand)} of
                  taxable income
                </td>
              </tr>
              <tr>
                <td className={tdClass}>Higher rate</td>
                <td className={tdClass}>
                  40% up to {gbp.format(INCOME_TAX.additionalRateThreshold)}{" "}
                  of income
                </td>
              </tr>
              <tr>
                <td className={tdClass}>Additional rate</td>
                <td className={tdClass}>
                  45% on income over{" "}
                  {gbp.format(INCOME_TAX.additionalRateThreshold)}
                </td>
              </tr>
              <tr>
                <td className={tdClass}>Employee National Insurance</td>
                <td className={tdClass}>
                  8% from {gbp.format(EMPLOYEE_NI.primaryThresholdAnnual)} to{" "}
                  {gbp.format(EMPLOYEE_NI.upperEarningsLimitAnnual)}, then 2%
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Rates: {PAYE_RATES_LABEL} (England, Wales and Northern Ireland).
          Last verified: {RATES_LAST_VERIFIED}. The full band-by-band
          picture is on the{" "}
          <Link href="/income-tax-bands" className={linkClass}>
            income tax bands
          </Link>{" "}
          page.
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

      <RelatedCalculators href="/take-home-pay-calculator" />
      <ShareButtons />
      <ReviewCard />
      <SubscribeBox />
    </div>
  );
}
