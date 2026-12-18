import type { Metadata } from "next";
import { pageMetadata } from "@/utils/metadata";
import Link from "next/link";
import DirectorSalaryCalculator from "@/components/DirectorSalaryCalculator";
import {
  calculateDirectorSalary,
  directorSplitFor,
  type DirectorSplit,
} from "@/lib/director-salary";
import { AppConfig } from "@/utils/AppConfig";
import SubscribeBox from "@/components/SubscribeBox";
import ReviewCard from "@/components/ReviewCard";
import ShareButtons from "@/components/ShareButtons";
import RelatedCalculators from "@/components/RelatedCalculators";

export const metadata: Metadata = pageMetadata(
  "/director-salary-calculator",
  "Director Salary & Dividend Calculator UK — Best Salary from Your Company Profit 2026/27",
  "Free director salary calculator for UK limited company directors: enter your company profit and it searches every salary — employer NI, Corporation Tax with Marginal Relief, dividends and personal tax — to find the split that keeps the most, for 2026/27 and 2025/26, with two directors, pension, student loan and Scotland covered.",
);

const linkClass =
  "font-semibold text-brand-700 dark:text-brand-300 underline decoration-brand-300 underline-offset-2 hover:text-brand-800 dark:hover:text-brand-300";

const tableWrapClass =
  "overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm";
const thClass = "px-4 py-2 font-semibold text-slate-700 dark:text-slate-300";
const tdClass = "px-4 py-2";

function fmtMoney(n: number): string {
  return `£${n.toLocaleString("en-GB", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

// The worked examples further down the page — every one computed
// by the same engine the calculator above runs, so the page can
// never disagree with itself.
const WE1 = directorSplitFor({ taxYear: "2026/27", profit: 50000 }, 12570);
const WE_50K = calculateDirectorSalary({
  taxYear: "2026/27",
  profit: 50000,
  salaryMode: "auto",
});
const WE3 = directorSplitFor({ taxYear: "2026/27", profit: 100000 }, 12570);
const WE4 = directorSplitFor({ taxYear: "2025/26", profit: 50000 }, 12570);
const WE_TWO = directorSplitFor(
  {
    taxYear: "2026/27",
    profit: 100000,
    directors: 2,
    employmentAllowance: true,
  },
  12570,
);
const WE_LOAN = directorSplitFor(
  { taxYear: "2026/27", profit: 50000, undergraduatePlan: "plan2" },
  12570,
);

function SplitTable({
  title,
  split,
  profit,
}: {
  title: string;
  split: DirectorSplit;
  profit: number;
}) {
  const rows: { label: string; value: string; strong?: boolean }[] = [
    { label: "Company profit", value: fmtMoney(profit) },
    {
      label:
        split.directors > 1
          ? `Salary (${split.directors} × ${fmtMoney(split.salaryPerDirector)})`
          : "Salary",
      value: fmtMoney(split.salaryPerDirector * split.directors),
    },
    {
      label:
        split.employmentAllowanceUsed > 0
          ? `Employer National Insurance (after ${fmtMoney(split.employmentAllowanceUsed)} of Employment Allowance)`
          : "Employer National Insurance",
      value: fmtMoney(split.employerNi),
    },
    ...(split.employerPension > 0
      ? [
          {
            label: "Employer pension contributions",
            value: fmtMoney(split.employerPension),
          },
        ]
      : []),
    { label: "Taxable profit", value: fmtMoney(split.taxableProfit) },
    {
      label:
        split.corporationTaxRegime === "marginal"
          ? `Corporation Tax (25% less Marginal Relief of ${fmtMoney(split.marginalRelief)})`
          : "Corporation Tax",
      value: fmtMoney(split.corporationTax),
    },
    { label: "Dividends", value: fmtMoney(split.dividendsTotal) },
    {
      label:
        split.directors > 1
          ? "Income Tax on the salary (each director)"
          : "Income Tax on the salary",
      value: fmtMoney(split.personal.incomeTax),
    },
    {
      label:
        split.directors > 1
          ? "Dividend tax (each director)"
          : "Dividend tax",
      value: fmtMoney(split.personal.dividendTax),
    },
    {
      label:
        split.directors > 1
          ? "Employee National Insurance (each director)"
          : "Employee National Insurance",
      value: fmtMoney(split.personal.employeeNi),
    },
    ...(split.personal.studentLoan > 0
      ? [
          {
            label:
              split.directors > 1
                ? "Student loan (each director)"
                : "Student loan (on the total income)",
            value: fmtMoney(split.personal.studentLoan),
          },
        ]
      : []),
    {
      label: split.directors > 1 ? "You keep (both directors)" : "You keep",
      value: fmtMoney(split.keep),
      strong: true,
    },
    { label: "You keep, a month", value: fmtMoney(split.keepMonthly) },
    {
      label: "Set aside for Self Assessment",
      value: `${fmtMoney(split.setAsideAnnual)} a year · ${fmtMoney(split.setAsideMonthly)} a month`,
    },
  ];
  return (
    <div className="space-y-3">
      <h3 className="text-base font-semibold text-slate-900 dark:text-slate-50">
        {title}
      </h3>
      <div className={tableWrapClass}>
        <table className="w-full text-left text-sm table-stack">
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {rows.map((row) => (
              <tr key={row.label}>
                <td
                  className={
                    row.strong
                      ? `${tdClass} font-semibold text-slate-900 dark:text-slate-50`
                      : tdClass
                  }
                >
                  {row.label}
                </td>
                <td
                  className={
                    row.strong
                      ? `${tdClass} font-semibold text-slate-900 dark:text-slate-50`
                      : tdClass
                  }
                >
                  {row.value}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const FAQS: { question: string; answer: string }[] = [
  {
    question: "What is the best director salary for 2026/27?",
    answer:
      "For most sole directors with no other income, £12,570 — the full Personal Allowance. The salary itself pays no Income Tax and no employee National Insurance, it banks a State Pension qualifying year, and although the company pays £1,135.50 of employer NI on it, the salary and that NI are both deductible against Corporation Tax, while the dividend the salary replaces would have borne Corporation Tax and then 10.75% dividend tax. On £50,000 of profit it keeps £38,861.95 — £358 more than a £6,708 salary and £463 more than a £5,000 one. The margin is hundreds, not thousands, and it moves: with the Employment Allowance available, with other income using the allowance first, or with a complete National Insurance record, the calculator above finds a different winner, which is why it searches rather than asserts.",
  },
  {
    question: "Why does my company pay National Insurance on my salary when I don't?",
    answer:
      "Because the two sides of Class 1 National Insurance start at different thresholds. Your own (employee) NI starts at the Primary Threshold — £12,570 a year — so a salary at or below that level carries no employee NI at all. The company's (employer) NI starts much lower, at the Secondary Threshold of £5,000 a year, and is charged at 15% on everything above it, with no upper limit. So a £12,570 salary costs the company (£12,570 − £5,000) × 15% = £1,135.50 of employer NI while costing you nothing. The two thresholds have different jobs: the £5,000 line is where the state's charge on employing someone begins, and the £12,570 line is where the charge on being employed begins — and a director sits on both sides of the desk.",
  },
  {
    question: "Can a one-director company claim the Employment Allowance?",
    answer:
      "No. The Employment Allowance is worth £10,500 a year off the company's employer NI bill, but a company whose only employee liable for secondary Class 1 National Insurance is a director cannot claim it — the rule exists precisely to stop one-person companies wiping out the employer NI on the director's own salary. The position changes the moment a second person is paid £5,000 or more on the same payroll: a spouse, a second director, any employee over the Secondary Threshold. Then the Allowance can be claimed against the whole bill, which is one reason two-director companies so often come out ahead — in the two-director example on this page it wipes out £2,271 of employer NI completely.",
  },
  {
    question: "Does my salary count towards my State Pension if I pay no NI on it?",
    answer:
      "Yes — provided it reaches the Lower Earnings Limit: £6,708 a year in 2026/27 (£6,500 in 2025/26). Earnings between that limit and the £12,570 Primary Threshold are treated as if National Insurance had been paid on them, so a salary of £6,708 or £12,570 banks a full qualifying year towards the State Pension even though the employee NI bill is £0. Below £6,708 the year does not count at all — which is the hidden cost of the £5,000 salary some directors take to avoid employer NI. Dividends never earn National Insurance credits, however large they are, so a dividends-only director is adding nothing to their record.",
  },
  {
    question: "I have a student loan — is it charged on my dividends too?",
    answer:
      "Yes. Through Self Assessment the loan is charged on your total income — salary plus dividends plus anything else — above your plan's threshold (Plan 2: £29,385 in 2026/27), at 9%. PAYE only ever sees the salary, so nothing is deducted from the dividends as they are paid and the whole amount arrives as part of the January bill; on a £12,570 salary with £29,398.54 of dividends, a Plan 2 loan adds £1,132.52 to it. One common misconception: taking a lower salary barely helps, because the loan follows the total, not the split — what changes the bill is how much you take out altogether, not the shape of it.",
  },
  {
    question: "What is the £500 dividend allowance?",
    answer:
      "A 0% band for dividends: the first £500 of dividends each year is taxed at 0%. It is not an extra allowance on top of your tax bands — the £500 still sits inside the bands and uses up basic-rate room, pushing the dividends after it up the stack sooner. It is per person, not per company, so two director-shareholders get £500 each. Dividends covered by your Personal Allowance do not use it, and dividends inside an ISA never touch it. It has been £500 since April 2024, in both 2025/26 and 2026/27.",
  },
  {
    question: "Does my salary reduce the company's Corporation Tax?",
    answer:
      "Yes. Your salary is a cost of the business, so it comes off the company's profit before Corporation Tax — and so does the employer National Insurance on it, and any employer pension contributions. Dividends are the opposite: they are a distribution of profit that has already been taxed, so they get no deduction. That asymmetry is the engine of the whole salary-versus-dividend question: every £1 of salary saves 19p to 26.5p of Corporation Tax but can attract employer NI and personal tax, while every £1 of dividends saves no Corporation Tax but carries no National Insurance and lower personal rates.",
  },
  {
    question: "What happens if my income goes over £100,000?",
    answer:
      "Your Personal Allowance is withdrawn at £1 for every £2 of income over £100,000, and it is gone completely at £125,140. Dividends count in full towards the total, so a director can be pushed into the zone by the dividends alone: income between £100,000 and £125,140 carries an effective 60% Income Tax rate on the salary slice once the lost allowance is counted, and dividends in the zone drag taxed income up behind them. The levers that genuinely change the picture are a company pension contribution (which reduces the profit extracted and is deductible for the company) and leaving profit in the company for a later year — the calculator shows the warning whenever a split crosses the line.",
  },
  {
    question: "What salary should I pay myself as a director?",
    answer:
      "For most sole directors with no other income, £12,570 a year — the full Personal Allowance — with the rest as dividends. It pays no Income Tax and no employee National Insurance, banks a State Pension qualifying year, and on £50,000 of profit in 2026/27 keeps £38,861.95, a few hundred pounds more than the £6,708 or £5,000 alternatives. Other income, a second employee unlocking the Employment Allowance, or a mortgage application can each change the winner, which is why the calculator above searches every salary instead of asserting one.",
  },
  {
    question: "How much is a director's salary in the UK?",
    answer:
      "There is no set director salary: a director of their own limited company chooses it, and most sole directors choose £12,570 for the tax reasons on this page, topping up with dividends. That is a tax-planning figure, not a market wage — an employed managing director hired by someone else's company is paid a commercial salary, often well into six figures, and none of the optimum-salary logic applies to them.",
  },
  {
    question: "Does a director's salary count as a company loan or benefit?",
    answer:
      "No. Salary is pay through PAYE, taxed and reported like any employee's. Money taken from the company outside salary and dividends is a director's loan, which has its own rules: an overdrawn loan not repaid within nine months of the company year end triggers a 33.75% tax charge on the company (section 455), and a loan over £10,000 is a taxable benefit. Keeping salary, dividends and loans separate is what keeps each taxed at its own, lower rate.",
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
  name: "Director Salary & Dividend Calculator UK",
  url: `${AppConfig.siteUrl}/director-salary-calculator`,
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

export default function DirectorSalaryCalculatorPage() {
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

      <section className="space-y-3 print:hidden">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-4xl">
          Director Salary &amp; Dividend Calculator UK
        </h1>
        <div className="max-w-2xl rounded-2xl border border-brand-200 bg-brand-50 p-5 dark:border-slate-700 dark:bg-slate-800/60">
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-50">
            The short answer
          </h2>
          {/* Answer-first summary (40–60 words). */}
          <p className="mt-1 text-base leading-relaxed text-slate-700 dark:text-slate-300">
            Most sole directors keep the most with a salary of £12,570
            and the rest of the profit as dividends — on £50,000 of
            profit that keeps £38,861.95 in 2026/27. But the right
            salary is a calculation, not a slogan: it moves with your
            profit, other income, student loan, pension and whether a
            second person is on the payroll. This calculator searches
            it on your own figures.
          </p>
        </div>
      </section>

      <DirectorSalaryCalculator />

      <section className="space-y-3 print:hidden">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          How to use this director salary calculator
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Start from the company&apos;s profit — the figure before
          your own pay comes out of it. The calculator runs the whole
          loop for each candidate salary: salary and employer NI out
          of the profit, Corporation Tax on what is left (Marginal
          Relief included), the rest paid to you as dividends, then
          your personal tax on the pair, stacked the way HMRC stacks
          it. Add the things that move the answer — other income, a
          second director, the Employment Allowance, company pension
          contributions, a student loan, Scotland, associated
          companies — and switch between 2026/27 and 2025/26 to see
          what the April 2026 dividend rise did to the same split.
        </p>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          This page answers the question before the money moves: what
          should I take? If the salary and dividends are already
          decided and you want the tax on that pair, the{" "}
          <Link href="/dividend-tax-calculator" className={linkClass}>
            dividend tax calculator
          </Link>{" "}
          works the personal side on its own; the{" "}
          <Link href="/corporation-tax-calculator" className={linkClass}>
            corporation tax calculator
          </Link>{" "}
          works the company side, including building taxable profit
          from the accounts figure. This calculator is for one or two
          directors of a limited company taking salary, dividends and
          pension contributions — not for sole traders, and not for
          investment dividends held outside a company.
        </p>
      </section>

      <section className="space-y-3 print:hidden">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          The three salary levels for 2026/27 — and why each exists
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Almost every director&apos;s salary you will see recommended
          is one of three numbers. Each is a threshold in the National
          Insurance rules, and each trades something different away:
        </p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Salary</th>
                <th className={thClass}>What it is</th>
                <th className={thClass}>Employer NI</th>
                <th className={thClass}>The catch</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>£5,000</td>
                <td className={tdClass}>The Secondary Threshold — the highest salary with no employer NI at all.</td>
                <td className={tdClass}>£0</td>
                <td className={tdClass}>Below the Lower Earnings Limit, so the year does not count towards the State Pension, and most of the Personal Allowance is left for the dividends to use instead.</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>£6,708</td>
                <td className={tdClass}>The Lower Earnings Limit (£6,500 in 2025/26) — the lowest salary that still banks a State Pension qualifying year.</td>
                <td className={tdClass}>£256.20</td>
                <td className={tdClass}>The protect-the-pension compromise: a small employer NI bill, and £5,862 of Personal Allowance left over for the dividends.</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>£12,570</td>
                <td className={tdClass}>The Personal Allowance and Primary Threshold together — no Income Tax and no employee NI on the salary, qualifying year secured.</td>
                <td className={tdClass}>£1,135.50</td>
                <td className={tdClass}>The employer NI is real money — but it is deductible against Corporation Tax, and at every profit level in the examples below this level still leaves the most in the director&apos;s pocket.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          One figure from older advice to ignore: £9,100. That was the
          Secondary Threshold before April 2025, when it fell to
          £5,000 and the employer rate rose to 15%. Any page still
          recommending £9,100 is working from out-of-date rules.
        </p>
      </section>

      <section className="space-y-3 print:hidden">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Why £12,570 usually wins — and the four times it doesn&apos;t
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          The logic is one line: the extra salary between £6,708 and
          £12,570 is taxed at 0% personally and saves Corporation Tax
          at 19% to 26.5%, while the dividend it replaces would have
          borne Corporation Tax first and 10.75% dividend tax after
          it. The employer NI is the only friction — and it is itself
          deductible. Worked in full on £50,000 of profit, the three
          levels finish like this:
        </p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Salary</th>
                <th className={thClass}>Employer NI</th>
                <th className={thClass}>Corporation Tax</th>
                <th className={thClass}>Dividends</th>
                <th className={thClass}>Dividend tax</th>
                <th className={thClass}>You keep</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {WE_50K.comparison
                .filter((row) =>
                  [5000, 6708, 12570].includes(row.salaryPerDirector),
                )
                .map((row) => (
                  <tr
                    key={row.salaryPerDirector}
                    className={
                      row.salaryPerDirector === 12570
                        ? "font-semibold text-slate-900 dark:text-slate-50"
                        : undefined
                    }
                  >
                    <td className={tdClass}>
                      {fmtMoney(row.salaryPerDirector)}
                      {row.salaryPerDirector === 12570 ? " — best" : ""}
                      {row.belowLel ? (
                        <span className="block text-xs font-normal text-amber-700 dark:text-amber-400">
                          Loses the State Pension year
                        </span>
                      ) : null}
                    </td>
                    <td className={tdClass}>{fmtMoney(row.employerNi)}</td>
                    <td className={tdClass}>{fmtMoney(row.corporationTax)}</td>
                    <td className={tdClass}>{fmtMoney(row.dividendsTotal)}</td>
                    <td className={tdClass}>{fmtMoney(row.personal.dividendTax)}</td>
                    <td className={tdClass}>{fmtMoney(row.keep)}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          The margin is honest: a few hundred pounds, not the
          thousands the slogans imply. And there are four situations
          where £12,570 is not the winner. First, the Employment
          Allowance: once a second person is on the payroll, the
          employer NI that was the only cost of the higher salary can
          be covered by the Allowance, and the higher salary wins by
          more. Second, other income: a PAYE job or rental profit
          uses the Personal Allowance first, so the salary is taxed
          from the first pound and a lower salary can win. Third, a
          complete National Insurance record: a director with 35
          qualifying years already banked gets nothing from the
          qualifying year, and the £5,000 salary&apos;s saving becomes
          real. Fourth, high profit: inside the Corporation Tax
          Marginal Relief band, and again in the £100,000 allowance
          taper zone, the arithmetic tightens and the winner can move
          off £12,570 — the calculator searches those levels rather
          than assuming.
        </p>
      </section>

      <section className="space-y-5 print:hidden">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Worked example: £50,000 of profit, the standard package
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          The commonest case in the country: one director, £50,000 of
          company profit, no other income, 2026/27. The salary and the
          employer NI on it come out first; what is left bears
          Corporation Tax at the 19% small profits rate; the rest is
          dividends, of which £500 is sheltered by the dividend
          allowance and the remaining{" "}
          {fmtMoney(WE1.dividendsTotal - 500)} is taxed at 10.75%.
        </p>
        <SplitTable
          title="£50,000 profit — salary £12,570, rest as dividends (2026/27)"
          split={WE1}
          profit={50000}
        />
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Of the £50,000, {fmtMoney(WE1.corporationTax)} goes in
          Corporation Tax and {fmtMoney(WE1.personal.dividendTax)} in
          dividend tax — and the director keeps{" "}
          {fmtMoney(WE1.keep)}, or {fmtMoney(WE1.keepMonthly)} a
          month. The dividend tax is not deducted anywhere along the
          way, so {fmtMoney(WE1.setAsideMonthly)} a month set aside
          covers the Self Assessment bill when it lands.
        </p>
      </section>

      <section className="space-y-5 print:hidden">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Worked example: £100,000 of profit and the Marginal Relief band
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Between £50,000 and £250,000 of taxable profit, Corporation
          Tax is not 19% or 25% but a blend: the main rate is charged
          and Marginal Relief handed back, which works out at a 26.5%
          marginal rate inside the band. At £100,000 of profit the
          relief is worth {fmtMoney(WE3.marginalRelief)}, and the
          dividends are large enough to reach the higher dividend
          rate — the first slice at 10.75%, the rest at 35.75%.
        </p>
        <SplitTable
          title="£100,000 profit — salary £12,570, rest as dividends (2026/27)"
          split={WE3}
          profit={100000}
        />
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          The keep is {fmtMoney(WE3.keep)} — and notice what the
          higher-rate dividends do to it: {fmtMoney(WE3.dividendsTotal)}{" "}
          of dividends carries {fmtMoney(WE3.personal.dividendTax)} of
          dividend tax. This is the profit level where the levers in
          the calculator start to matter most — a company pension
          contribution, a second director&apos;s allowances, or
          leaving profit in the company for a year in a lower band.
          The{" "}
          <Link href="/employer-national-insurance-calculator" className={linkClass}>
            employer NI calculator
          </Link>{" "}
          shows the company&apos;s National Insurance side of the same
          payroll in isolation.
        </p>
      </section>

      <section className="space-y-3 print:hidden">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Your State Pension year: the line at £6,708
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          A qualifying year for the State Pension needs earnings at or
          above the Lower Earnings Limit — £6,708 in 2026/27, £6,500
          in 2025/26. Between that limit and the £12,570 Primary
          Threshold you pay no employee National Insurance, but the
          year is treated as if you had: it counts in full. That is
          why £6,708 exists as a salary level at all.
        </p>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Below the limit, nothing counts — and dividends, however
          large, never count. Directors who took a £5,000 salary, or
          no salary, sometimes discover the gap years later when they
          check their National Insurance record and find the years
          missing. A year can matter even if you expect to reach 35
          qualifying years without it: records have a way of being
          shorter than people remember, and a year bought for £256.20
          of employer NI is cheap insurance next to a voluntary Class
          3 contribution later. The exceptions are directors whose
          record is genuinely complete, and those collecting credits
          another way — through a PAYE job, or Child Benefit claims —
          who can take the £5,000 level with their eyes open.
        </p>
      </section>

      <section className="space-y-5 print:hidden">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Student loan? Dividends count too
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          The student loan is the charge directors most often meet by
          surprise. PAYE deducts repayments from a salary, but nothing
          is ever deducted from a dividend — so directors assume the
          loan does not touch dividends. Through Self Assessment it
          does: the loan is charged at 9% on total income above the
          plan threshold, salary and dividends together. The standard
          £50,000 package with a Plan 2 loan:
        </p>
        <SplitTable
          title="£50,000 profit — salary £12,570, Plan 2 loan (2026/27)"
          split={WE_LOAN}
          profit={50000}
        />
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          The loan takes {fmtMoney(WE_LOAN.personal.studentLoan)} of
          the {fmtMoney(WE_LOAN.keep + WE_LOAN.personal.studentLoan)}{" "}
          the same package would otherwise keep, and it lands in the
          same January bill as the dividend tax — the set-aside line
          in the calculator covers both. Two things follow. First,
          changing the salary barely changes the loan, because the
          loan follows the total you extract, not its shape. Second,
          leaving profit in the company is the one reliable way to
          keep the year&apos;s total income — and therefore the loan
          — down. The{" "}
          <Link href="/student-loan-repayment-calculator" className={linkClass}>
            student loan repayment calculator
          </Link>{" "}
          works through the plans and thresholds on a single income
          in more depth.
        </p>
      </section>

      <section className="space-y-3 print:hidden">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Company pension contributions — the third route out of the profit
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Salary and dividends are not the only ways money leaves a
          company. An employer pension contribution is deducted from
          profit before Corporation Tax, like the salary — but it
          carries no employer NI, no employee NI and no Income Tax on
          the way in. Per £100 of profit in the basic band, a dividend
          route leaves about £72 in your hand after Corporation Tax
          and dividend tax, a salary at £12,570-plus leaves less once
          NI is counted, and a pension contribution puts the full
          £100 (less the Corporation Tax it already saved) into the
          pension. Since the April 2026 dividend rise widened that
          gap, the pension route has moved from a footnote to a real
          third option — the calculator takes a pension figure as an
          input and shows it in the total value extracted.
        </p>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          The limits: the annual allowance is £60,000 (tapering away
          for very high incomes), unused allowance from the previous
          three years can often be carried forward, and the money is
          locked until pension age — which is the honest trade. It is
          also the lever that pulls total income back under £100,000
          and restores a tapered Personal Allowance. Employee-side
          sacrifice is a different mechanism: the{" "}
          <Link href="/salary-sacrifice-calculator" className={linkClass}>
            salary sacrifice calculator
          </Link>{" "}
          covers giving up salary into a pension instead. And when
          that pension eventually turns into income, our{" "}
          <Link href="/blog/pension-annuity-comparison-uk" className={linkClass}>
            guide to what an annuity pays for each £100,000 of pot
          </Link>{" "}
          shows the rates providers are quoting now. To turn a
          specific pot into an income figure, run it through the{" "}
          <Link href="/annuity-calculator" className={linkClass}>
            lump sum annuity calculator
          </Link>
          .
        </p>
      </section>

      <section className="space-y-5 print:hidden">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Two directors: two allowances, and the Employment Allowance unlocks
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          A second director-shareholder on the payroll changes the
          arithmetic three ways: a second Personal Allowance, a
          second £500 dividend allowance, and — because there is now
          someone else paid over the Secondary Threshold — the
          Employment Allowance becomes claimable against the combined
          employer NI bill. On £100,000 of profit, two directors
          taking £12,570 each:
        </p>
        <SplitTable
          title="£100,000 profit — two directors at £12,570 each, Employment Allowance claimed (2026/27)"
          split={WE_TWO}
          profit={100000}
        />
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          The Allowance wipes out the whole{" "}
          {fmtMoney(WE_TWO.employerNiGross)} employer NI bill, and the
          household keeps {fmtMoney(WE_TWO.keep)} — against{" "}
          {fmtMoney(WE3.keep)} for one director taking the same profit
          alone. The split does not have to be even in real life —
          different shareholdings and different other income pull it
          around — but the calculator&apos;s two-director mode, which
          splits evenly, shows the size of the prize before you refine
          it.
        </p>
      </section>

      <section className="space-y-3 print:hidden">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Taking a salary for a mortgage: what lenders actually count
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          The classic director&apos;s mortgage problem: the payslip
          says £12,570, and the bank&apos;s first look says that is
          your income. In practice most lenders who deal with company
          directors assess salary plus dividends drawn — usually the
          lower of the latest year or the average of the last two,
          evidenced by SA302s and the company accounts. A minority of
          specialist lenders will use salary plus your share of the
          company&apos;s net profit, which rewards profit left in the
          business instead of drawn.
        </p>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Two consequences worth planning around. Raising the salary
          for a year before applying usually matters less than drawing
          the dividends, because the dividends are already in the
          assessment for most lenders — the expensive mistake is the
          opposite one, leaving everything in the company with a
          lender who only counts what was drawn. And the evidence is
          the tax returns, not the intention: dividends that were
          never formally declared do not show on an SA302. If a
          mortgage is a year or two away, run the calculator with the
          application in mind, not just the tax bill.
        </p>
      </section>

      <section className="space-y-5 print:hidden">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          What the April 2026 dividend rise costs you
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          On 6 April 2026 the basic dividend rate rose from 8.75% to
          10.75% and the higher rate from 33.75% to 35.75%; the
          additional rate and the £500 allowance did not change, and
          neither did any of the National Insurance or Corporation Tax
          figures. So the whole cost of the rise lands on the dividend
          slice. The standard £50,000 package, run under the old
          year&apos;s rules:
        </p>
        <SplitTable
          title="£50,000 profit — salary £12,570, rest as dividends (2025/26)"
          split={WE4}
          profit={50000}
        />
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Same profit, same salary, same dividends — the 2025/26
          version kept {fmtMoney(WE4.keep)} against{" "}
          {fmtMoney(WE1.keep)} in 2026/27. The rise costs{" "}
          {fmtMoney(WE4.keep - WE1.keep)} on this package, and more
          the further the dividends reach into the higher band. The
          tax-year toggle in the calculator runs any split both ways,
          so you can price the rise on your own figures rather than
          the standard package.
        </p>
      </section>

      <section className="space-y-3 print:hidden">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Dividends only, no salary — when it is fine and when it bites
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          There is no general legal duty to pay yourself a salary as
          a director, and dividends only is a legitimate choice — for
          a director whose National Insurance record is already
          complete, or who earns credits through another job, it can
          even be the right one. But it is the choice with the most
          hidden costs. No qualifying year is added to the State
          Pension record. The Personal Allowance is used by the
          dividends instead of the salary, which is fine, but the
          salary pound — deductible for the company, taxed at 0% up to
          £12,570 — is the most efficient pound in the whole system,
          and dividends-only gives it up. Mortgage evidence gets
          thinner. And dividends can only be paid from distributable
          profits: a dividend paid when the profits are not there is
          unlawful and repayable.
        </p>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          The related trap is taking money out informally and letting
          it sit in a director&apos;s loan account: an overdrawn loan
          account has its own tax charge (the s455 charge) and, if it
          is not repaid or written off properly, benefit-in-kind and
          personal tax consequences on top — our{" "}
          <Link href="/blog/s455-tax" className={linkClass}>
            guide to s455 tax on directors&apos; loans
          </Link>{" "}
          works through how it bites. Formal salary and declared
          dividends, in the open, are almost always cheaper than the
          informal route.
        </p>
      </section>

      <section className="space-y-3 print:hidden">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          The rates behind the calculator — 2026/27 and 2025/26
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Every figure the calculator uses, checked against GOV.UK.
          The only personal-tax change between the two years is the
          dividend rates; the Scottish bands on the salary also moved,
          and the Lower Earnings Limit rose from £6,500 to £6,708.
        </p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Item</th>
                <th className={thClass}>2025/26</th>
                <th className={thClass}>2026/27</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <tr>
                <td className={tdClass}>Personal Allowance (tapers over £100,000)</td>
                <td className={tdClass}>£12,570</td>
                <td className={tdClass}>£12,570</td>
              </tr>
              <tr>
                <td className={tdClass}>Dividend allowance</td>
                <td className={tdClass}>£500</td>
                <td className={tdClass}>£500</td>
              </tr>
              <tr>
                <td className={tdClass}>Dividend rates (basic / higher / additional)</td>
                <td className={tdClass}>8.75% / 33.75% / 39.35%</td>
                <td className={tdClass}>10.75% / 35.75% / 39.35%</td>
              </tr>
              <tr>
                <td className={tdClass}>Salary rates (basic / higher / additional)</td>
                <td className={tdClass}>20% / 40% / 45%</td>
                <td className={tdClass}>20% / 40% / 45%</td>
              </tr>
              <tr>
                <td className={tdClass}>Employer NI (over the £5,000 Secondary Threshold)</td>
                <td className={tdClass}>15%</td>
                <td className={tdClass}>15%</td>
              </tr>
              <tr>
                <td className={tdClass}>Employee NI (£12,570 to £50,270, then above)</td>
                <td className={tdClass}>8%, then 2%</td>
                <td className={tdClass}>8%, then 2%</td>
              </tr>
              <tr>
                <td className={tdClass}>Lower Earnings Limit (State Pension year)</td>
                <td className={tdClass}>£6,500</td>
                <td className={tdClass}>£6,708</td>
              </tr>
              <tr>
                <td className={tdClass}>Employment Allowance</td>
                <td className={tdClass}>£10,500</td>
                <td className={tdClass}>£10,500</td>
              </tr>
              <tr>
                <td className={tdClass}>Corporation Tax (small profits / main rate, Marginal Relief between)</td>
                <td className={tdClass}>19% / 25%</td>
                <td className={tdClass}>19% / 25%</td>
              </tr>
              <tr>
                <td className={tdClass}>Student loan thresholds (Plan 1 / 2 / 4 / 5 / Postgraduate)</td>
                <td className={tdClass}>£26,065 / £28,470 / £32,745 / — / £21,000</td>
                <td className={tdClass}>£26,900 / £29,385 / £33,795 / £25,000 / £21,000</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Scotland: the salary is taxed on Scotland&apos;s own bands
          (19% starter, 20% basic, 21% intermediate, 42% higher, 45%
          advanced, 48% top, over the same Personal Allowance) when
          the Scotland option is picked; dividend tax, National
          Insurance and Corporation Tax are UK-wide. Directors&apos;
          National Insurance is charged on an annual earnings period.
          The calculator assumes a 12-month accounting period aligned
          to the tax year chosen, no franked investment income, and
          all after-tax profit paid out as dividends in the same year.
        </p>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Facts and rates on this page checked against GOV.UK on
          4 December 2026 — the dividend allowance and rates and the
          stacking order from &ldquo;Tax on dividends&rdquo;; the
          Personal Allowance, its taper and the income tax bands from
          the Budget 2026 Overview of Tax Legislation and Rates,
          Annex A; the National Insurance thresholds, the Lower
          Earnings Limit and the Employment Allowance rules from
          HMRC&apos;s rates and allowances and &ldquo;Rates and
          thresholds for employers 2026 to 2027&rdquo;; the
          Corporation Tax rates and the Marginal Relief fraction from
          &ldquo;Corporation Tax rates and allowances&rdquo; and the
          Company Taxation Manual; the student loan thresholds from
          &ldquo;Repaying your student loan&rdquo;; the Scottish bands
          from the Scottish Government&apos;s Scottish Income Tax
          technical factsheet. This page is a working tool and a
          guide, not tax or financial advice — a director&apos;s best
          split depends on their full position, and an accountant
          should confirm it before the payroll is set.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          The optimum director salary for 2026/27, 2025/26 and 2024/25
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          The optimum salary barely moves between tax years, because the numbers it hangs on have been frozen: the Personal Allowance and the employee National Insurance Primary Threshold both sit at £12,570, and the employer Secondary Threshold at £5,000 with a 15% rate above it. That is why the answer for 2024/25, 2025/26 and 2026/27 is the same for most sole directors with no other income — a salary of £12,570, with the rest taken as dividends. The salary pays no Income Tax and no employee National Insurance, banks a State Pension qualifying year (the Lower Earnings Limit is £6,708 in 2026/27 and £6,500 in 2025/26), and the £1,135.50 of employer National Insurance it triggers is deductible against Corporation Tax, as is the salary itself.
        </p>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Worked example: on £50,000 of company profit in 2026/27, the £12,570 salary plus dividends keeps £38,861.95 — £358 more than a £6,708 salary and £463 more than a £5,000 one. The margin is hundreds of pounds, not thousands, and it flips when the Employment Allowance is available (a second employee paid £5,000 or more unlocks it), when other income uses the Personal Allowance first, or when a mortgage application needs a higher salary on paper. Figures checked against GOV.UK rates for 2025/26 and 2026/27, 11 December 2026. The <Link href="/dividend-tax-calculator" className={linkClass}>dividend tax calculator</Link> prices the dividend side on its own, and the <Link href="/corporation-tax-calculator" className={linkClass}>corporation tax calculator</Link> shows what the company pays before anything reaches you.
        </p>

      </section>

      <section className="space-y-4 print:hidden">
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

      <RelatedCalculators href="/director-salary-calculator" />
      <div className="print:hidden">
        <ShareButtons />
        <ReviewCard />
        <SubscribeBox />
      </div>
    </div>
  );
}
