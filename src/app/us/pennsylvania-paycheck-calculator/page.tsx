import type { Metadata } from "next";
import { pageMetadata } from "@/utils/metadata";
import UsPaycheckCalculator from "@/components/UsPaycheckCalculator";
import {
  calculateUsPaycheck,
  PA_UC_RATE,
  PHILLY_RESIDENT_RATE,
  PHILLY_NONRESIDENT_RATE,
  PA_TAX_RATE,
  PAY_FREQUENCIES,
  SOCIAL_SECURITY_WAGE_BASE,
  TAX_YEAR,
  type UsPaycheckInput,
} from "@/lib/us-paycheck";
import { AppConfig } from "@/utils/AppConfig";
import SubscribeBox from "@/components/SubscribeBox";
import ReviewCard from "@/components/ReviewCard";
import ShareButtons from "@/components/ShareButtons";
import RelatedCalculators from "@/components/RelatedCalculators";
import StatePaycheckCluster from "@/components/StatePaycheckCluster";
import RelatedGuides from "@/components/RelatedGuides";

export const metadata: Metadata = pageMetadata(
  "/us/pennsylvania-paycheck-calculator",
  "Free Pennsylvania Paycheck Calculator 2026 | 3.07% Tax",
  "Pennsylvania state tax is 3.07% in 2026, plus local EIT and 0.07% UC. Free calculator shows $100,000 salary take-home pay, every line. See every line.",
  true,
"en_US",
);

const usd = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

function fmt(n: number): string {
  return usd.format(n);
}

const BASE_INPUT: UsPaycheckInput = {
  state: "PA",
  payType: "salary",
  annualSalary: 75000,
  hourlyRate: 0,
  hoursPerWeek: 0,
  overtimeHoursPerWeek: 0,
  frequency: "biweekly",
  filingStatus: "single",
  dependentsCreditAnnual: 0,
  preTax401kPercent: 0,
  healthPremiumPerPeriod: 0,
  extraWithholdingPerPeriod: 0,
  postTaxDeductionsPerPeriod: 0,
  cityRatePercent: 0,
  schoolRatePercent: 0,
  paEitRatePercent: 1,
};

// Worked-example figures — computed by the same calculator function
// the tool above runs, so the page can never disagree with itself.
const ex75 = calculateUsPaycheck(BASE_INPUT);
const ex75NoLocal = calculateUsPaycheck({ ...BASE_INPUT, paEitRatePercent: 0 });
const exPhilly = calculateUsPaycheck({ ...BASE_INPUT, paPhilly: "resident" });
const exMfj = calculateUsPaycheck({
  ...BASE_INPUT,
  annualSalary: 100000,
  filingStatus: "mfj",
  preTax401kPercent: 5,
});
const frequencyRows = PAY_FREQUENCIES.map((f) => ({
  frequency: f,
  result: calculateUsPaycheck({ ...BASE_INPUT, frequency: f.id }),
}));
const salaryRows = [40000, 50000, 60000, 75000, 90000, 100000, 125000, 150000, 200000].map(
  (s) => ({
    salary: s,
    result: calculateUsPaycheck({ ...BASE_INPUT, annualSalary: s }),
  }),
);
const phillyRows = [40000, 50000, 60000, 75000, 90000, 100000, 125000, 150000].map(
  (s) => ({
    salary: s,
    result: calculateUsPaycheck({ ...BASE_INPUT, annualSalary: s, paPhilly: "resident" }),
  }),
);
// The commuter side of the same table: living outside Philadelphia
// and working in it, at the non-resident wage-tax rate.
const exPhillyNonres = calculateUsPaycheck({
  ...BASE_INPUT,
  paPhilly: "nonresident",
});
const phillyNonresRows = [40000, 50000, 60000, 75000, 90000, 100000, 125000, 150000].map(
  (s) => ({
    salary: s,
    result: calculateUsPaycheck({ ...BASE_INPUT, annualSalary: s, paPhilly: "nonresident" }),
  }),
);
// Hourly worked example: $27 an hour, 40 hours a week, with the
// default 1% local EIT — the calculator's hourly mode annualizes
// it to $56,160 and runs the same Pennsylvania maths.
const exHourly = calculateUsPaycheck({
  ...BASE_INPUT,
  payType: "hourly",
  hourlyRate: 27,
  hoursPerWeek: 40,
  overtimeHoursPerWeek: 0,
});
const exHourlyLocal = exHourly.extraLines.find((l) => l.id === "pa-local")!;
const exHourlyUc = exHourly.extraLines.find((l) => l.id === "pa-uc")!;

const ex75Local = ex75.extraLines.find((l) => l.id === "pa-local")!;
const ex75Uc = ex75.extraLines.find((l) => l.id === "pa-uc")!;
const exPhillyLocal = exPhilly.extraLines.find((l) => l.id === "pa-local")!;
const exPhillyNonresLocal = exPhillyNonres.extraLines.find(
  (l) => l.id === "pa-local",
)!;
const exMfjLocal = exMfj.extraLines.find((l) => l.id === "pa-local")!;


// $60k / $70k / $100k percentage table — the exact salaries people
// search for ("70k salary after taxes"), computed by the same
// calculator function the tool above runs.
const pctRows = [60000, 70000, 100000].map((s) => ({
  salary: s,
  result: calculateUsPaycheck({ ...BASE_INPUT, annualSalary: s }),
}));
const exPct60 = pctRows[0].result;
const exPct70 = pctRows[1].result;
const exPct100 = pctRows[2].result;

const FAQS: { question: string; answer: string }[] = [
  {
    question: "How much tax comes out of a $75,000 paycheck in Pennsylvania?",
    answer: `On a $75,000 salary, single, with a 1% local earned income tax and paid every 2 weeks in ${TAX_YEAR}: ${fmt(ex75.federalAnnual)} federal, ${fmt(ex75.socialSecurityAnnual)} Social Security, ${fmt(ex75.medicareAnnual)} Medicare, ${fmt(ex75.stateAnnual)} Pennsylvania, ${fmt(ex75Local.annual)} local EIT and ${fmt(ex75Uc.annual)} employee UC — net pay of ${fmt(ex75.netAnnual)} a year, ${fmt(ex75.netPerPeriod)} every 2 weeks. In Philadelphia, the same salary nets ${fmt(exPhilly.netAnnual)} — the wage tax costs ${fmt(exPhillyLocal.annual - ex75Local.annual)} a year more than a 1% EIT.`,
  },
  {
    question: "Why does Pennsylvania tax my 401(k) contributions?",
    answer:
      "Pennsylvania never adopted the federal deferral: the Department of Revenue's PIT Guide lists employee contributions to a retirement or deferred-compensation plan as always taxable PA compensation, so your W-2 Box 16 is bigger than Box 1. You pay 3.07% (plus local EIT) on the way in — $153.50 a year of extra PA tax on a 5% deferral from $100,000 — and in exchange, qualifying retirement distributions after retirement age are PA-exempt. It is the mirror image of the federal system. A §125 health premium, by contrast, does reduce the PA base.",
  },
  {
    question: "What is the local Earned Income Tax, and why does my residence's PSD code matter?",
    answer:
      "Your municipality and school district levy a combined earned income tax (usually 1% in total) under Act 511, and Act 32 collects it by PSD code — the six-digit code for your home municipality and school district that you put on your Residency Certification Form. Your employer withholds the higher of your home rate or your workplace's non-resident rate. Find your code in the DCED Municipal Statistics address search, and enter your combined rate in the calculator above.",
  },
  {
    question: "What is the Philadelphia wage tax?",
    answer: `A city tax of ${(PHILLY_RESIDENT_RATE * 100).toFixed(3)}% for residents (on all pay, wherever earned) and ${(PHILLY_NONRESIDENT_RATE * 100).toFixed(3)}% for non-residents working in the city, effective July 1, 2026 (3.74% and 3.43% before). It replaces the local EIT entirely, it is charged on gross pay with no 401(k) or cafeteria-plan exclusion, and Philadelphia charges no Local Services Tax on top. On a $75,000 salary it comes to ${fmt(exPhillyLocal.annual)} a year.`,
  },
  {
    question: "What is the 0.07% “PA SUI” line on my pay stub?",
    answer:
      "Pennsylvania is one of only three states where employees fund unemployment compensation too: 0.07% of all gross wages, with no cap — $52.50 a year on a $75,000 salary. Your employer pays a separate, larger UC contribution on your first $10,000 of wages; the 0.07% is your share, not the whole cost.",
  },
  {
    question: "What is the $52 Local Services Tax?",
    answer:
      "Many Pennsylvania municipalities charge a flat Local Services Tax of up to $52 a year for working there — about $2 per biweekly check — withheld by your employer. You are exempt in a municipality where you earn under $12,000 a year. This calculator leaves it out (it is at most $52 a year, and Philadelphia does not charge it), but your stub may show it.",
  },
  {
    question: "Does Pennsylvania have a standard deduction or a state W-4?",
    answer:
      "Neither. Pennsylvania withholds a flat 3.07% of compensation from the first dollar regardless of filing status or family size — the only common pay items that reduce the PA base are §125 health premiums and HSA contributions made through the cafeteria plan. Your filing status changes only your federal line, which is why a married couple and a single filer on the same Pennsylvania salary pay identical PA tax.",
  },
  {
    question: "How much is $27 an hour in Pennsylvania after tax?",
    answer: `At $27 an hour for 40 hours a week, gross pay is ${fmt(exHourly.grossAnnual)} a year. Single, paid every 2 weeks, with a 1% local earned income tax, in ${TAX_YEAR}: ${fmt(exHourly.federalAnnual)} of federal tax, ${fmt(exHourly.socialSecurityAnnual + exHourly.medicareAnnual)} of Social Security and Medicare, ${fmt(exHourly.stateAnnual)} of Pennsylvania tax at the flat 3.07%, ${fmt(exHourlyLocal.annual)} of local EIT and ${fmt(exHourlyUc.annual)} of employee unemployment contribution — leaving ${fmt(exHourly.netPerPeriod)} a paycheck, ${fmt(exHourly.netAnnual)} a year. The calculator above runs hourly pay directly: choose "An hourly rate" and it annualizes your rate and hours, overtime at 1.5 times the rate included. In Philadelphia, pick the resident or non-resident preset instead of the EIT — the wage tax replaces it.`,
  },
  {
    question: "I live in Pennsylvania but work in Philadelphia — do I pay both my local EIT and the Philadelphia wage tax?",
    answer:
      "Usually not in full. Your employer withholds Pennsylvania tax at 3.07% plus the Philadelphia non-resident wage tax, 3.425% from 1 July 2026. Under Act 511 your home municipality must credit the Philadelphia tax against your home earned income tax, so extra home tax is due only if your home rate is higher than 3.425%. Any Philadelphia tax above your home rate is not refunded.",
  },
  {
    question: "What do PA SIT, EIT and PHL CITY mean on my pay stub?",
    answer:
      "PA SIT is Pennsylvania state income tax at the flat 3.07% rate. EIT is your local earned income tax, typically 1% combined for municipality and school district, set by your home and work address. PHL CITY is the Philadelphia wage tax: 3.735% for residents and 3.425% for non-residents from 1 July 2026. If the resident rate appears on a non-resident stub, or the old 3.74% rate appears after July 2026, ask payroll to check it.",
  },
  {
    question: "I work from home outside Philadelphia — can I get the wage tax back?",
    answer:
      "Only if your employer required you to work outside the city. Philadelphia's requirement-of-employment rule means days worked at home for your own convenience stay taxable even with employer permission, while days your employer required you to be elsewhere can be refunded with an employer letter and dates. Philadelphia residents owe the wage tax wherever they work.",
  },
  {
    question: "How much tax is taken out of a paycheck in PA?",
    answer: `On a $70,000 salary, single, with a 1% local earned income tax, total tax in ${TAX_YEAR} is ${fmt(70000 - exPct70.netAnnual)} a year — ${fmt(exPct70.federalAnnual)} federal, ${fmt(exPct70.socialSecurityAnnual + exPct70.medicareAnnual)} Social Security and Medicare, ${fmt(exPct70.stateAnnual)} Pennsylvania at the flat 3.07%, plus local EIT and the 0.07% employee UC contribution. That is ${exPct70.effectiveTaxRatePercent.toFixed(1)}% of gross pay, leaving ${fmt(exPct70.netPerPeriod)} on a biweekly paycheck.`,
  },
  {
    question: "What is the PA state tax rate for 2026?",
    answer:
      "Pennsylvania's state income tax rate for 2026 is a flat 3.07% of compensation, with no standard deduction and no personal exemption — the same rate for every filing status and income level. On top of it most workers pay a local earned income tax (usually 1% combined) or the Philadelphia wage tax, and every Pennsylvania employee pays the 0.07% unemployment compensation contribution.",
  },
  {
    question: "How do I calculate my paycheck in Pennsylvania?",
    answer:
      "Start with gross pay. Subtract federal income tax (2026 brackets after the standard deduction), Social Security at 6.2% up to $184,500 of wages, Medicare at 1.45%, Pennsylvania tax at a flat 3.07% of compensation, your local earned income tax or Philadelphia wage tax, and the 0.07% employee UC contribution. Remember a 401(k) lowers only the federal line in Pennsylvania, while a §125 health premium lowers both. The calculator above does every line for your salary or hourly rate.",
  },
  {
    question: "What percentage of my paycheck goes to taxes in Pennsylvania?",
    answer: `About ${exPct70.effectiveTaxRatePercent.toFixed(1)}% on a $70,000 salary, single, with a 1% local earned income tax, in ${TAX_YEAR}. The share is ${exPct60.effectiveTaxRatePercent.toFixed(1)}% on $60,000 and ${exPct100.effectiveTaxRatePercent.toFixed(1)}% on $100,000, because federal brackets rise with income while Pennsylvania's 3.07% stays flat. In Philadelphia the wage tax replaces the 1% EIT, so the percentage is higher.`,
  },
  {
    question: "How much tax will I pay on $1000 in PA?",
    answer: `Pennsylvania tax itself is $30.70 on $1,000 of compensation — the flat 3.07% — plus $0.70 of employee UC contribution and, at a typical 1% local rate, $10 of local earned income tax. Federal income tax and FICA come on top and depend on your total annual pay: FICA alone is $76.50 per $1,000 below the Social Security wage base.`,
  },
  {
    question: "How to calculate paycheck per week?",
    answer: `Work out the annual figures first, then divide by 52. On a $70,000 Pennsylvania salary, single with a 1% local EIT, annual take-home pay is ${fmt(exPct70.netAnnual)}, so a weekly paycheck is about ${fmt(exPct70.netAnnual / 52)} before any 401(k) or health premium. Choose the weekly frequency in the calculator above and every line is sliced the same way.`,
  },
  {
    question: "Is it cheaper to live in PA or FL?",
    answer:
      "On income tax alone, Florida: Florida has no state income tax, while Pennsylvania charges a flat 3.07% plus a local earned income tax (usually 1%) or the Philadelphia wage tax, and the 0.07% employee UC contribution. On a $70,000 salary that Pennsylvania layer is roughly $2,900 a year. Housing, insurance and property tax can outweigh the income-tax gap, so compare the whole cost, not just the paycheck.",
  },
  {
    question: "What income is not taxed in PA?",
    answer:
      "Pennsylvania does not tax Social Security benefits, and qualifying retirement distributions after retirement age are exempt — the mirror image of the 401(k) rule, where contributions are taxed going in. Health premiums and HSA contributions paid through a §125 cafeteria plan are also excluded from Pennsylvania compensation. Wages, bonuses and 401(k) contributions are taxed at the flat 3.07% from the first dollar.",
  },
  {
    question: "How much is $100k taxed in PA?",
    answer: `On a $100,000 salary, single, with a 1% local earned income tax, total tax in ${TAX_YEAR} is ${fmt(100000 - exPct100.netAnnual)} — ${exPct100.effectiveTaxRatePercent.toFixed(1)}% of gross pay — leaving take-home pay of ${fmt(exPct100.netAnnual)} a year, ${fmt(exPct100.netPerPeriod)} every 2 weeks. Pennsylvania tax alone is ${fmt(exPct100.stateAnnual)}, the flat 3.07% of the full $100,000.`,
  },
  {
    question: "What are the payroll taxes in PA?",
    answer:
      "Four layers come out of a Pennsylvania paycheck: federal income tax, Social Security at 6.2% up to $184,500 of wages and Medicare at 1.45%; Pennsylvania income tax at a flat 3.07% of compensation; a local earned income tax, usually 1% combined, or the Philadelphia wage tax (3.735% residents, 3.425% non-residents from 1 July 2026); and the employee unemployment compensation contribution of 0.07% of all gross wages. Many municipalities also charge a Local Services Tax of up to $52 a year.",
  },
  {
    question: "How do I calculate monthly income?",
    answer: `Divide annual take-home pay by 12. On a $70,000 Pennsylvania salary, single with a 1% local EIT, take-home pay is ${fmt(exPct70.netAnnual)} a year, about ${fmt(exPct70.netAnnual / 12)} a month. If you are paid every 2 weeks you get 26 paychecks, so two months a year carry three checks — monthly income from biweekly pay is the paycheck multiplied by 26 and divided by 12, not simply two checks.`,
  },
  {
    question: "How much tax is taken off each paycheck?",
    answer: `On a $70,000 Pennsylvania salary paid every 2 weeks, single with a 1% local earned income tax, tax taken off each paycheck in ${TAX_YEAR} is ${fmt((70000 - exPct70.netAnnual) / 26)} of the ${fmt(70000 / 26)} gross check — federal, FICA, Pennsylvania, local EIT and UC combined — leaving ${fmt(exPct70.netPerPeriod)}. A 401(k) or health premium comes off on top of the tax.`,
  },
  {
    question: "How much is a paycheck in PA in 2026?",
    answer: `It depends on the salary: on $60,000, single with a 1% local EIT, a biweekly paycheck in ${TAX_YEAR} is ${fmt(exPct60.netPerPeriod)}; on $70,000 it is ${fmt(exPct70.netPerPeriod)}; on $100,000 it is ${fmt(exPct100.netPerPeriod)}. Enter your own salary or hourly rate in the calculator above for your exact lines, including Philadelphia if you live or work there.`,
  },
  {
    question: "What is the take home pay for $60k?",
    answer: `In Pennsylvania, a $60,000 salary, single with a 1% local earned income tax, takes home ${fmt(exPct60.netAnnual)} a year in ${TAX_YEAR} — ${fmt(exPct60.netPerPeriod)} every 2 weeks. Total tax is ${fmt(60000 - exPct60.netAnnual)}, about ${exPct60.effectiveTaxRatePercent.toFixed(1)}% of gross pay.`,
  },
  {
    question: "What is the take home pay for $60k in PA?",
    answer: `Take-home pay on $60,000 in Pennsylvania is ${fmt(exPct60.netAnnual)} a year for a single filer with a 1% local earned income tax in ${TAX_YEAR}: ${fmt(exPct60.federalAnnual)} federal, ${fmt(exPct60.socialSecurityAnnual + exPct60.medicareAnnual)} Social Security and Medicare, ${fmt(exPct60.stateAnnual)} Pennsylvania tax at 3.07%, plus local EIT and the 0.07% UC contribution. In Philadelphia the wage tax replaces the EIT and take-home pay is lower — use the Philadelphia preset above.`,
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
  name: "Pennsylvania Paycheck Calculator",
  url: `${AppConfig.siteUrl}/us/pennsylvania-paycheck-calculator`,
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  browserRequirements: "Requires JavaScript",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  publisher: {
    "@type": "Organization",
    name: AppConfig.name,
    url: AppConfig.siteUrl,
  },
};

const linkClass =
  "font-semibold text-brand-700 dark:text-brand-300 underline decoration-brand-300 underline-offset-2 hover:text-brand-800 dark:hover:text-brand-300";
const tableWrapClass =
  "overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm";
const thClass = "px-4 py-2 font-semibold text-slate-700 dark:text-slate-300";
const tdClass = "px-4 py-2";

export default function PennsylvaniaPaycheckCalculatorPage() {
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
          Pennsylvania Paycheck Calculator
        </h1>
        {/* Answer-first intro (40–60 words). */}
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          A Pennsylvania paycheck is taxed four ways most states never
          combine: federal tax and FICA, a flat 3.07% state tax with no
          standard deduction, a local earned income tax — 1% in most
          municipalities — and a 0.07% employee unemployment
          contribution. On $75,000, single, with a 1% local tax,
          take-home pay is{" "}
          <strong>{fmt(ex75.netAnnual)} a year</strong>.
        </p>
      </section>

      <UsPaycheckCalculator state="PA" />

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Worked example: $75,000 in Pennsylvania, line by line
        </h2>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <tr>
                <td className={tdClass}>Gross pay (every 2 weeks)</td>
                <td className={tdClass}>{fmt(ex75.grossPerPeriod)}</td>
              </tr>
              <tr>
                <td className={tdClass}>Federal income tax</td>
                <td className={tdClass}>−{fmt(ex75.federalPerPeriod)}</td>
              </tr>
              <tr>
                <td className={tdClass}>Social Security at 6.2%</td>
                <td className={tdClass}>
                  −{fmt(ex75.socialSecurityPerPeriod)}
                </td>
              </tr>
              <tr>
                <td className={tdClass}>Medicare at 1.45%</td>
                <td className={tdClass}>−{fmt(ex75.medicarePerPeriod)}</td>
              </tr>
              <tr>
                <td className={tdClass}>Pennsylvania tax at 3.07%</td>
                <td className={tdClass}>−{fmt(ex75.statePerPeriod)}</td>
              </tr>
              <tr>
                <td className={tdClass}>Local earned income tax at 1%</td>
                <td className={tdClass}>−{fmt(ex75Local.perPeriod)}</td>
              </tr>
              <tr>
                <td className={tdClass}>
                  PA employee unemployment contribution at 0.07%
                </td>
                <td className={tdClass}>−{fmt(ex75Uc.perPeriod)}</td>
              </tr>
              <tr className="bg-slate-50 dark:bg-slate-800 font-semibold text-slate-900 dark:text-slate-50">
                <td className={tdClass}>Net pay</td>
                <td className={tdClass}>
                  {fmt(ex75.netPerPeriod)} every 2 weeks ·{" "}
                  {fmt(ex75.netAnnual)} a year
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Seven lines, and the local one is the one most calculators
          skip: dropping the 1% EIT alone would overstate this
          paycheck by {fmt(ex75Local.annual)} a year (net{" "}
          {fmt(ex75NoLocal.netAnnual)} instead of {fmt(ex75.netAnnual)}
          ). Two more cases from the same calculator: the same $75,000
          under the Philadelphia resident wage tax of{" "}
          {(PHILLY_RESIDENT_RATE * 100).toFixed(3)}% on gross pay
          nets {fmt(exPhilly.netAnnual)} —{" "}
          {fmt(ex75.netAnnual - exPhilly.netAnnual)} a year less than
          the 1% EIT version. And a married couple on $100,000
          deferring 5% into a 401(k) still pays PA tax of{" "}
          {fmt(exMfj.stateAnnual)} — on the full $100,000, because
          Pennsylvania taxes the deferral — plus{" "}
          {fmt(exMfjLocal.annual)} of EIT, keeping{" "}
          {fmt(exMfj.netAnnual)}.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          The same $75,000 salary at every pay frequency
        </h2>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Pay frequency</th>
                <th className={thClass}>Gross per period</th>
                <th className={thClass}>Federal tax</th>
                <th className={thClass}>FICA</th>
                <th className={thClass}>PA tax</th>
                <th className={thClass}>Local EIT 1%</th>
                <th className={thClass}>Net per period</th>
                <th className={thClass}>Net per year</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {frequencyRows.map(({ frequency, result }) => (
                <tr
                  key={frequency.id}
                  className={
                    frequency.id === "biweekly"
                      ? "bg-brand-50 dark:bg-brand-900/30 font-semibold text-slate-900 dark:text-slate-50"
                      : undefined
                  }
                >
                  <td className={tdClass}>
                    {frequency.label} ({frequency.periodsPerYear}× a year)
                  </td>
                  <td className={tdClass}>{fmt(result.grossPerPeriod)}</td>
                  <td className={tdClass}>−{fmt(result.federalPerPeriod)}</td>
                  <td className={tdClass}>
                    −
                    {fmt(
                      result.socialSecurityPerPeriod +
                        result.medicarePerPeriod,
                    )}
                  </td>
                  <td className={tdClass}>−{fmt(result.statePerPeriod)}</td>
                  <td className={tdClass}>
                    −
                    {fmt(
                      result.extraLines.find((l) => l.id === "pa-local")
                        ?.perPeriod ?? 0,
                    )}
                  </td>
                  <td className={tdClass}>{fmt(result.netPerPeriod)}</td>
                  <td className={tdClass}>{fmt(result.netAnnual)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          The annual tax is identical however often you are paid — only
          the slicing changes. Compare offers on the per-year column,
          not on the size of one check.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Take-home pay at common Pennsylvania salaries (1% local EIT)
        </h2>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Salary</th>
                <th className={thClass}>Federal tax / year</th>
                <th className={thClass}>FICA / year</th>
                <th className={thClass}>PA tax / year</th>
                <th className={thClass}>Local EIT / year</th>
                <th className={thClass}>Net / paycheck</th>
                <th className={thClass}>Net / year</th>
                <th className={thClass}>Effective rate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {salaryRows.map(({ salary, result }) => (
                <tr
                  key={salary}
                  className={
                    salary === 75000
                      ? "bg-brand-50 dark:bg-brand-900/30 font-semibold text-slate-900 dark:text-slate-50"
                      : undefined
                  }
                >
                  <td className={tdClass}>{fmt(salary)}</td>
                  <td className={tdClass}>{fmt(result.federalAnnual)}</td>
                  <td className={tdClass}>
                    {fmt(
                      result.socialSecurityAnnual + result.medicareAnnual,
                    )}
                  </td>
                  <td className={tdClass}>{fmt(result.stateAnnual)}</td>
                  <td className={tdClass}>
                    {fmt(
                      result.extraLines.find((l) => l.id === "pa-local")
                        ?.annual ?? 0,
                    )}
                  </td>
                  <td className={tdClass}>{fmt(result.netPerPeriod)}</td>
                  <td className={tdClass}>{fmt(result.netAnnual)}</td>
                  <td className={tdClass}>
                    {result.effectiveTaxRatePercent.toFixed(2)}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Single, paid every 2 weeks, 1% local EIT and the 0.07%
          employee UC included in every row, {TAX_YEAR} rates.
          Pennsylvania&apos;s combined take is almost perfectly flat:
          state, local and UC together run at a constant{" "}
          {(PA_TAX_RATE * 100 + 1 + PA_UC_RATE * 100).toFixed(2)}%
          of salary at every level, because none of the three has a
          deduction or a bracket.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Paid by the hour? $27 an hour, worked through
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          The calculator above takes hourly pay directly: choose
          &quot;An hourly rate&quot;, enter the rate and your hours,
          and it annualizes the pay (rate × hours × 52 weeks) and
          runs the same Pennsylvania calculation — flat 3.07% state
          tax, your local EIT and the 0.07% unemployment
          contribution. At $27 an hour for 40 hours a week, with a
          1% local EIT, that is {fmt(exHourly.grossAnnual)} a year:
        </p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <tr>
                <td className={tdClass}>Gross pay (every 2 weeks)</td>
                <td className={tdClass}>{fmt(exHourly.grossPerPeriod)}</td>
              </tr>
              <tr>
                <td className={tdClass}>Federal income tax</td>
                <td className={tdClass}>−{fmt(exHourly.federalPerPeriod)}</td>
              </tr>
              <tr>
                <td className={tdClass}>Social Security at 6.2%</td>
                <td className={tdClass}>
                  −{fmt(exHourly.socialSecurityPerPeriod)}
                </td>
              </tr>
              <tr>
                <td className={tdClass}>Medicare at 1.45%</td>
                <td className={tdClass}>−{fmt(exHourly.medicarePerPeriod)}</td>
              </tr>
              <tr>
                <td className={tdClass}>Pennsylvania tax at 3.07%</td>
                <td className={tdClass}>−{fmt(exHourly.statePerPeriod)}</td>
              </tr>
              <tr>
                <td className={tdClass}>Local EIT at 1%</td>
                <td className={tdClass}>−{fmt(exHourlyLocal.perPeriod)}</td>
              </tr>
              <tr>
                <td className={tdClass}>
                  Unemployment contribution at 0.07%
                </td>
                <td className={tdClass}>−{fmt(exHourlyUc.perPeriod)}</td>
              </tr>
              <tr className="bg-slate-50 dark:bg-slate-800 font-semibold text-slate-900 dark:text-slate-50">
                <td className={tdClass}>Net pay</td>
                <td className={tdClass}>
                  {fmt(exHourly.netPerPeriod)} every 2 weeks ·{" "}
                  {fmt(exHourly.netAnnual)} a year
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Overtime hours are figured at 1.5 times the rate and
          taxed like any other Pennsylvania wages — the flat rates
          do not change with the kind of pay, only the 401(k) rule
          does: a deferral never shrinks the Pennsylvania lines,
          hourly or salaried.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          The same salaries in Philadelphia (resident wage tax)
        </h2>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Salary</th>
                <th className={thClass}>PA tax / year</th>
                <th className={thClass}>Philadelphia wage tax / year</th>
                <th className={thClass}>Net / paycheck</th>
                <th className={thClass}>Net / year</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {phillyRows.map(({ salary, result }) => (
                <tr
                  key={salary}
                  className={
                    salary === 75000
                      ? "bg-brand-50 dark:bg-brand-900/30 font-semibold text-slate-900 dark:text-slate-50"
                      : undefined
                  }
                >
                  <td className={tdClass}>{fmt(salary)}</td>
                  <td className={tdClass}>{fmt(result.stateAnnual)}</td>
                  <td className={tdClass}>
                    {fmt(
                      result.extraLines.find((l) => l.id === "pa-local")
                        ?.annual ?? 0,
                    )}
                  </td>
                  <td className={tdClass}>{fmt(result.netPerPeriod)}</td>
                  <td className={tdClass}>{fmt(result.netAnnual)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Philadelphia residents pay the wage tax at{" "}
          {(PHILLY_RESIDENT_RATE * 100).toFixed(3)}% on gross pay
          instead of an EIT — at $75,000 that is{" "}
          {fmt(exPhillyLocal.annual)} a year,{" "}
          {fmt(exPhillyLocal.annual - ex75Local.annual)} more than a 1%
          EIT costs. Non-residents who work in the city pay{" "}
          {(PHILLY_NONRESIDENT_RATE * 100).toFixed(3)}% — choose
          that preset in the calculator.
        </p>
        <h3 className="text-base font-semibold text-slate-900 dark:text-slate-50">
          Living outside the city: the non-resident rate, in figures
        </h3>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Commuters are not a footnote in Philadelphia — the wage
          tax reaches everyone who works there. A non-resident pays{" "}
          {(PHILLY_NONRESIDENT_RATE * 100).toFixed(3)}% (the rate in
          force from July 1, 2026, per the City of Philadelphia
          Department of Revenue) on pay for work done in the city,
          instead of the resident{" "}
          {(PHILLY_RESIDENT_RATE * 100).toFixed(3)}%: at $75,000 that
          is {fmt(exPhillyNonresLocal.annual)} a year against the
          resident&apos;s {fmt(exPhillyLocal.annual)} — a saving of{" "}
          {fmt(exPhillyLocal.annual - exPhillyNonresLocal.annual)},
          and the reason the calculator keeps the two presets
          separate. The same salaries, commuted in:
        </p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Salary</th>
                <th className={thClass}>PA tax / year</th>
                <th className={thClass}>Philadelphia wage tax (non-resident) / year</th>
                <th className={thClass}>Net / paycheck</th>
                <th className={thClass}>Net / year</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {phillyNonresRows.map(({ salary, result }) => (
                <tr
                  key={salary}
                  className={
                    salary === 75000
                      ? "bg-brand-50 dark:bg-brand-900/30 font-semibold text-slate-900 dark:text-slate-50"
                      : undefined
                  }
                >
                  <td className={tdClass}>{fmt(salary)}</td>
                  <td className={tdClass}>{fmt(result.stateAnnual)}</td>
                  <td className={tdClass}>
                    {fmt(
                      result.extraLines.find((l) => l.id === "pa-local")
                        ?.annual ?? 0,
                    )}
                  </td>
                  <td className={tdClass}>{fmt(result.netPerPeriod)}</td>
                  <td className={tdClass}>{fmt(result.netAnnual)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Two boundaries matter. Residents owe the resident rate on
          all of their pay, wherever the work happens; non-residents
          owe the non-resident rate only on pay for work performed
          in Philadelphia — days worked from home or elsewhere
          outside the city are not Philadelphia wages, and
          non-residents can claim a refund of tax withheld on them
          through the Philadelphia Tax Center. And unlike the Act 32
          EIT everywhere else in Pennsylvania, the Philadelphia tax
          is charged on full gross pay: a 401(k) deferral does not
          shrink it.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Four taxes, four different wage bases
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Pennsylvania is the state where “pre-tax” stops meaning one
          thing. Whether a deduction shrinks your tax depends on which
          tax you mean:
        </p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Pay item</th>
                <th className={thClass}>Federal tax</th>
                <th className={thClass}>FICA</th>
                <th className={thClass}>PA tax + EIT</th>
                <th className={thClass}>Philadelphia + UC</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <tr>
                <td className={tdClass}>401(k) / 403(b) / 457 deferral</td>
                <td className={tdClass}>Subtracts</td>
                <td className={tdClass}>No</td>
                <td className={tdClass}>No — always taxable</td>
                <td className={tdClass}>No</td>
              </tr>
              <tr>
                <td className={tdClass}>§125 health premium</td>
                <td className={tdClass}>Subtracts</td>
                <td className={tdClass}>Subtracts</td>
                <td className={tdClass}>Subtracts</td>
                <td className={tdClass}>Philadelphia: no · UC: subtracts</td>
              </tr>
              <tr>
                <td className={tdClass}>HSA through the §125 plan</td>
                <td className={tdClass}>Subtracts</td>
                <td className={tdClass}>Subtracts</td>
                <td className={tdClass}>Subtracts</td>
                <td className={tdClass}>Philadelphia: no · UC: subtracts</td>
              </tr>
            </tbody>
          </table>
        </div>
        <h3 className="text-base font-semibold text-slate-900 dark:text-slate-50">
          Local tax is the real Pennsylvania tax
        </h3>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          The state rate has been 3.07% since 2004 (72 P.S. §7302), but
          where you live decides the rest. Under Act 32 your
          municipality and school district levy a combined EIT —
          1% in most places, more in home-rule towns (Pittsburgh&apos;s
          combined rate is 3%) — collected by your PSD code, and your
          employer withholds the higher of your home rate or your
          workplace&apos;s non-resident rate. Add the flat Local
          Services Tax of up to $52 a year for working in a
          municipality (exempt under $12,000 of earnings there), and
          Philadelphia as a separate world entirely: a Sterling Act
          wage tax on gross pay, stepped down most years, at{" "}
          {(PHILLY_RESIDENT_RATE * 100).toFixed(3)}% resident /{" "}
          {(PHILLY_NONRESIDENT_RATE * 100).toFixed(3)}% non-resident
          from July 1, 2026. Look up your own PSD code and rate in the{" "}
          <a
            href="https://dced.pa.gov/local-government/municipal-statistics/"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            DCED Municipal Statistics search
          </a>
          .
        </p>
        <h3 className="text-base font-semibold text-slate-900 dark:text-slate-50">
          Why your W-2 Box 16 is bigger than Box 1
        </h3>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Because Pennsylvania taxes the 401(k) deferral going in, the
          state wages in Box 16 exceed the federal wages in Box 1 by
          exactly your deferral — and the deal completes at the other
          end, when qualifying retirement distributions are PA-exempt.
          One border note: Pennsylvania has reciprocal agreements with
          New Jersey, Ohio, Indiana, Maryland, Virginia and West
          Virginia — commuters from those states can exempt themselves
          from PA withholding with Form REV-419 and pay their home
          state instead. This calculator models a Pennsylvania
          resident working in Pennsylvania.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Paying a team in Pennsylvania?
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Running the payroll is the other side of this page: four
          different wage bases, a PSD code per employee, and a city tax
          with its own gross base.{" "}
          <a
            href="https://go.zoho.com/tjEU"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            Zoho Payroll
          </a>{" "}
          applies the 3.07%, each employee&apos;s local rate and the
          Philadelphia wage tax on every run and files the federal and
          Pennsylvania returns from the same figures.
        </p>
        <p className="max-w-2xl text-sm leading-relaxed text-slate-500 dark:text-slate-400">
          We may earn a commission from some providers if you sign up
          after visiting them — it never changes the price you pay, and
          providers cannot pay to be ranked or included.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Methodology and sources
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          The calculator annualizes: it works out each tax on a full
          year of pay and divides by your pay periods. Pennsylvania
          state tax is 3.07% of PA-taxable compensation with no
          standard deduction or exemption; employee 401(k), 403(b)
          and 457 deferrals do not reduce that base, while premiums
          for health coverage paid through a federally qualified §125
          cafeteria plan — and HSA contributions made through that
          plan, per PA DOR letter ruling PIT-06-005 — do. The local
          earned income tax you enter is applied to that same PA
          base; the Philadelphia presets (
          {(PHILLY_RESIDENT_RATE * 100).toFixed(3)}% resident /{" "}
          {(PHILLY_NONRESIDENT_RATE * 100).toFixed(3)}%
          non-resident, from July 1, 2026) are applied to gross pay,
          as the city requires. The employee unemployment contribution
          is 0.07% of gross wages with no cap. Federal tax uses the{" "}
          {TAX_YEAR} IRS brackets and standard deductions on wages
          after all pre-tax deductions; FICA uses the {TAX_YEAR}{" "}
          Social Security wage base of {fmt(SOCIAL_SECURITY_WAGE_BASE)}.
        </p>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Sources: PA Department of Revenue — Tax Rates and Employer
          Withholding (3.07%, 72 P.S. §7302); PA Personal Income Tax
          Guide (401(k) always taxable; §125 exclusion, 72 P.S.
          §7301(d)(vi)); letter ruling PIT-06-005; PA Department of
          Labor &amp; Industry (employee UC 0.07% of gross wages); PA
          DCED CLGS-32-1 and Local Withholding Tax FAQs (EIT bases and
          the higher-of rule); City of Philadelphia Department of
          Revenue (wage tax{" "}
          {(PHILLY_RESIDENT_RATE * 100).toFixed(3)}% /{" "}
          {(PHILLY_NONRESIDENT_RATE * 100).toFixed(3)}% from July
          1, 2026); IRS Revenue Procedure 2025-32; Social Security
          Administration ({TAX_YEAR} wage base{" "}
          {fmt(SOCIAL_SECURITY_WAGE_BASE)}). Tax rules verified 22
          November 2026. This calculator is an estimate, not tax
          advice — your employer&apos;s payroll and your PA-40 are
          the final word.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Assumptions and limits
        </h2>
        <ul className="max-w-2xl list-disc space-y-1.5 pl-5 text-base leading-relaxed text-slate-700 dark:text-slate-300">
          <li>
            A full year in one Pennsylvania job, as a Pennsylvania
            resident working in Pennsylvania. Reciprocal-state
            commuters (NJ/OH/IN/MD/VA/WV, Form REV-419) are not
            modelled.
          </li>
          <li>
            The local rate is the single combined municipal +
            school-district rate you enter, or a Philadelphia preset;
            making the Act 32 higher-of comparison between home and
            workplace rates is yours and your employer&apos;s to make
            — the DCED lookup is linked above.
          </li>
          <li>
            The Local Services Tax (up to $52 a year) is excluded, as
            stated; your stub may show it.
          </li>
          <li>
            The Philadelphia presets use the rates in force from July
            1, 2026; pay earned in January–June 2026 was withheld at
            3.74% / 3.43%.
          </li>
          <li>
            PA Tax Forgiveness (Schedule SP), Schedule UE unreimbursed
            employee expenses, and Schedule O deductions other than a
            payroll HSA are return-level items, not withholding — not
            modelled.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          I live in Pennsylvania but work in Philadelphia — do I pay both?
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          How do I calculate local payroll taxes for an employee who lives in Pennsylvania and works in Philadelphia? Work through the lines in order. First, Pennsylvania state tax is a flat 3.07% of Pennsylvania taxable pay, with no standard deduction. Second, Philadelphia charges non-residents who work in the city a wage tax of 3.425% from 1 July 2026, after 3.43% in the first half of 2026; residents pay 3.735% wherever they work. Third, employee unemployment compensation adds 0.07%. Together the state, city and UC lines take 6.565% of a non-resident commuter's pay before federal tax and FICA.
        </p>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          The home earned income tax is where people expect a second full charge, but Act 511 requires your home municipality to credit Philadelphia wage tax paid on income earned in the city against your home EIT. Because the typical combined home EIT is 1% and the Philadelphia non-resident rate is 3.425%, the credit usually wipes out the home tax completely, and the excess Philadelphia tax is not refunded. Extra home tax appears only where the home rate beats 3.425%. Philadelphia also charges no Local Services Tax, while many other Pennsylvania workplaces charge up to $52 a year, about $2.00 on a biweekly check.
        </p>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Remote days need care. Philadelphia refunds non-resident wage tax only for days your employer required you to work outside the city; working from home for your own convenience stays taxable even if your employer allowed it. Keep the employer letter and the dates if you claim. Sources: Pennsylvania Department of Revenue personal income tax rates, City of Philadelphia wage tax pages and DCED local withholding guidance, checked December 2026.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          What percentage of taxes are taken out of a paycheck in PA?
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          On a $70,000 salary in Pennsylvania, single with no pre-tax
          deductions, about {" "}
          <strong>{exPct70.effectiveTaxRatePercent.toFixed(1)}% of gross pay</strong> goes
          in tax in {TAX_YEAR} — federal income tax, Social Security,
          Medicare and Pennsylvania tax, local earned income tax and the UC contribution combined — leaving 
          {fmt(exPct70.netAnnual)} a year, {fmt(exPct70.netPerPeriod)} on a
          biweekly paycheck. The percentage rises with salary because
          federal brackets are graduated. This calculator opens already
          set to Pennsylvania: unlike generic paycheck widgets that default
          to California and a $75,000 salary whatever state you searched
          for, every figure here starts from Pennsylvania rules. Paid hourly in Pennsylvania? Choose the hourly rate option above — overtime hours are paid at 1.5 times your rate, and Pennsylvania tax, local EIT and UC apply to the overtime too.
        </p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800">
                <th className={thClass}>Salary</th>
                <th className={thClass}>Total tax a year</th>
                <th className={thClass}>% of pay taken</th>
                <th className={thClass}>Take-home a year</th>
                <th className={thClass}>Biweekly paycheck</th>
              </tr>
            </thead>
            <tbody className="text-slate-700 dark:text-slate-300">
              {pctRows.map((row) => (
                <tr
                  key={row.salary}
                  className="border-b border-slate-100 dark:border-slate-800"
                >
                  <td className={tdClass}>{fmt(row.salary)}</td>
                  <td className={tdClass}>
                    {fmt(row.salary - row.result.netAnnual)}
                  </td>
                  <td className={tdClass}>
                    {row.result.effectiveTaxRatePercent.toFixed(1)}%
                  </td>
                  <td className={tdClass}>{fmt(row.result.netAnnual)}</td>
                  <td className={tdClass}>{fmt(row.result.netPerPeriod)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Single filer, no 401(k) or health premium, paid every 2 weeks.
          Add your own deductions in the calculator above and the
          percentage moves with them — a pre-tax 401(k) lowers the
          federal line{" "}
          but not the Pennsylvania line, because Pennsylvania taxes 401(k) contributions; the table includes a 1% local earned income tax and the 0.07% employee UC contribution.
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

      <StatePaycheckCluster state="PA" />
      <RelatedCalculators href="/us/pennsylvania-paycheck-calculator" />
      <RelatedGuides
        guides={[
          {
            href: "/blog/take-home-pay",
            title: "Take-Home Pay, Explained",
            description:
              "Our in-depth guide to how take-home pay is figured — what comes off before an employee is paid, and how to check a payslip line by line.",
          },
        ]}
      />
      <ShareButtons />
      <ReviewCard />
      <SubscribeBox />
    </div>
  );
}
