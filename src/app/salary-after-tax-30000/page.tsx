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
  "/salary-after-tax-30000",
  "£30,000 Salary After Tax UK 2026/27: £2,093 a Month Take-Home",
  "A £30,000 salary leaves £25,119.60 a year (£2,093.30 a month) after tax and National Insurance in 2026/27. See the Scotland, pension and student loan figures, worked step by step.",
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
    "question": "How much is £30,000 a year after tax in the UK in 2026/27?",
    "answer": "£25,119.60 a year in England, Wales or Northern Ireland with the standard 1257L tax code, no pension and no student loan: £30,000 minus £3,486.00 Income Tax minus £1,394.40 National Insurance. In Scotland it is £25,154.53 a year."
  },
  {
    "question": "What is £30,000 a year monthly after tax?",
    "answer": "£2,093.30 a month take-home from £2,500.00 gross in the rest of the UK, or £2,096.21 in Scotland. With the minimum workplace pension it is £2,014.10 a month; a Plan 2 student loan on top brings it to about £2,009.49."
  },
  {
    "question": "How much tax do I pay on £30,000?",
    "answer": "Income Tax is £3,486.00 a year (20% of the £17,430 above the £12,570 Personal Allowance) and employee National Insurance is £1,394.40 (8% of the same slice). Together that is £4,880.40, or 16.3% of gross pay."
  },
  {
    "question": "What is £30,000 a year hourly?",
    "answer": "At 37.5 hours a week, £15.38 an hour gross and £12.88 an hour after tax and National Insurance. At 40 hours, £14.42 gross and £12.08 net. Annual take-home pay is the same either way."
  },
  {
    "question": "Do I pay more tax in Scotland on £30,000?",
    "answer": "No — slightly less in 2026/27. Scottish Income Tax on £30,000 is £3,451.07 versus £3,486.00 in the rest of the UK, because the 19% starter rate saves more than the 21% intermediate rate costs at this salary. Take-home pay is £34.93 a year higher in Scotland, although the next pound earned is taxed at 29% including National Insurance, versus 28% elsewhere."
  },
  {
    "question": "How much student loan do I repay on £30,000?",
    "answer": "Plan 1: £279.00 a year. Plan 2: £55.35 a year (about £4 a month through payroll). Plan 4: nothing, as £30,000 is below the £33,795 threshold. Plan 5: £450.00 a year. Postgraduate Loan: £540.00 a year, charged on top of an undergraduate plan."
  },
  {
    "question": "What does the minimum pension cost on £30,000?",
    "answer": "Qualifying earnings are £23,760, so your 5% minimum is £1,188.00 a year into the pension. Under relief at source or net pay it costs £950.40 a year (£79.20 a month) from take-home pay; by salary sacrifice it costs £855.36 a year. Your employer adds at least £712.80 a year."
  },
  {
    "question": "Why is my payslip a few pence different from £2,093.30?",
    "answer": "Payroll charges National Insurance using monthly (£1,048) or weekly (£242) thresholds rather than annualising, which changes the year by pence — monthly payroll gives £2,093.34. Differences of pounds point to pension, student loan, tax code or benefits, not rounding."
  },
  {
    "question": "What tax code should I be on at £30,000?",
    "answer": "1257L for a single job with the standard Personal Allowance (S1257L in Scotland). BR on your only job usually means HMRC has not yet allocated your allowance and you are overpaying by about £209.50 a month until it is corrected."
  },
  {
    "question": "How much of a pay rise do I keep at £30,000?",
    "answer": "72p of every extra £1 in England, Wales and Northern Ireland (20% tax + 8% National Insurance), so a £1,000 rise adds £720 a year or £60 a month. In Scotland you keep 71p, because the next pound falls in the 21% intermediate band."
  },
  {
    "question": "Is £30,000 a good salary in the UK?",
    "answer": "It depends mainly on where you live and what housing costs you: £30,000 is £2,093.30 a month take-home before pension and student loan deductions (£2,014.10 with the minimum workplace pension), so judge it against your rent or mortgage, hours and commute rather than the headline alone. A £30,000 offer with a pension above the minimum, or salary sacrifice, is worth materially more than the same salary at the bare minimum."
  },
  {
    "question": "Is £30,000 middle class in the UK?",
    "answer": "There is no official UK income threshold for \"middle class\", so a £30,000 salary cannot be classified from the salary alone. What can be measured is the take-home pay — £25,119.60 a year (£2,093.30 a month) before pension and student loan deductions in England, Wales and Northern Ireland — and household income, housing costs and savings matter more to how comfortable that feels than any label."
  },
  {
    "question": "How much house can I buy on a £30,000 salary?",
    "answer": "As a rough guide, lenders commonly lend around 4 to 4.5 times income, so on £30,000 that suggests roughly £120,000 to £135,000 of mortgage borrowing, plus whatever deposit you have — a typical lender range, not a guarantee. The actual amount depends on your deposit, credit history, debts and committed spending, and the monthly repayment has to fit within take-home pay of £2,093.30 a month before pension and student loan deductions."
  },
  {
    "question": "What is the minimum salary to live comfortably in the UK?",
    "answer": "There is no single official figure, because comfort depends mostly on rent or mortgage costs, area, household size and debts — the same salary stretches very differently in different places. Use take-home pay as the test: £30,000 gives £2,093.30 a month before pension and student loan deductions (£2,014.10 with the minimum pension), so if housing, essentials and some saving fit inside that with a buffer, it is workable; if rent alone takes most of it, a higher salary is needed."
  },
  {
    "question": "Is £500 a week good pay in the UK?",
    "answer": "£500 a week is £26,000 a year gross (£500 × 52), so it is below a £30,000 salary, which is £576.92 a week gross. On standard 2026/27 rates in England, Wales and Northern Ireland, £26,000 leaves about £22,239.60 a year after tax and National Insurance — £427.68 a week or £1,853.30 a month before pension and student loan deductions — compared with £483.07 a week net on £30,000."
  }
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
  name: "Salary After Tax \u00a330,000 Calculator UK",
  url: `${AppConfig.siteUrl}/salary-after-tax-30000`,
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
          £30,000 salary after tax in the UK, 2026/27
        </h1>
        {/* Answer-first intro. */}
        <p className={bodyClass}>On £30,000 in England, Wales or Northern Ireland in 2026/27, with the standard 1257L tax code and no pension or student loan, you pay £3,486.00 Income Tax and £1,394.40 employee National Insurance. Take-home pay is <strong>£25,119.60 a year, £2,093.30 a month, £483.07 a week</strong>. In Scotland the same salary leaves £25,154.53 a year (£2,096.21 a month) — £34.93 a year more. A minimum workplace pension and a student loan change the monthly figure more than the tax year does; both are worked out in full below.</p>
        <p className={bodyClass}>PayrollCalc — UK Payroll Calculators — is a free library of UK pay, tax and pension calculators published by Muhammad Tauseef. This page answers one salary exactly: £30,000 after tax in 2026/27, in every common version — Scotland, workplace pension, each student loan plan and the tax codes that move the figure — with the arithmetic shown so each row can be checked against a real payslip. For any other salary, the <Link href="/take-home-pay-calculator" className={linkClass}>take-home pay calculator</Link> runs the same calculation.</p>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          By Muhammad Tauseef, CEO, PayrollCalc · Rates checked 12 December 2026 against GOV.UK / HMRC rates and thresholds for employers 2026 to 2027 and the Scottish Government 2026/27 rates. Tax year 6 April 2026 to 5 April 2027.
        </p>
      </section>

      <SalaryAfterTax30000Calculator />

      <p className="max-w-2xl text-sm leading-relaxed text-slate-500 dark:text-slate-400">
        No email, no sign-up: this calculator runs entirely in your browser. It is pre-filled at £30,000 — change the salary, pension or student loan and the result updates on this page.
      </p>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">£30,000 after tax: the short answer</h2>
        <p className={bodyClass}>A £30,000 salary in the 2026/27 tax year (6 April 2026 to 5 April 2027) leaves you <strong>£25,119.60 a year</strong> after Income Tax and employee National Insurance if you live in England, Wales or Northern Ireland, use the standard 1257L tax code, and have no workplace pension or student loan deductions. That is <strong>£2,093.30 a month</strong>, <strong>£1,932.28 every four weeks</strong>, or <strong>£483.07 a week</strong>. You keep about 83.7p of every £1 you earn; tax and National Insurance together take 16.3% of the gross salary.</p>
        <p className={bodyClass}>Those three numbers — £25,119.60, £2,093.30 and £483.07 — are the clean starting point, but they are rarely the exact figure on a real payslip. Most employees on £30,000 are also paying into a workplace pension, many are repaying a student loan, and Scottish taxpayers use different Income Tax bands. Each of those changes the monthly amount by far more than any rounding difference between calculators. This page works through every version step by step, with the arithmetic shown, so you can find the row that matches your own payslip and check it line by line. If your salary is not exactly £30,000, use the calculator above — it is pre-filled with £30,000 and every figure below comes from the same calculation.</p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead><tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
              <th className={thClass}>Per</th>
              <th className={thClass}>Gross pay</th>
              <th className={thClass}>Income Tax</th>
              <th className={thClass}>National Insurance</th>
              <th className={thClass}>Take-home pay</th>
            </tr></thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Year</td>
                <td className={tdClass}>£30,000.00</td>
                <td className={tdClass}>£3,486.00</td>
                <td className={tdClass}>£1,394.40</td>
                <td className={tdClass}>£25,119.60</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Month</td>
                <td className={tdClass}>£2,500.00</td>
                <td className={tdClass}>£290.50</td>
                <td className={tdClass}>£116.20</td>
                <td className={tdClass}>£2,093.30</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>4 weeks</td>
                <td className={tdClass}>£2,307.69</td>
                <td className={tdClass}>£268.15</td>
                <td className={tdClass}>£107.26</td>
                <td className={tdClass}>£1,932.28</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Week</td>
                <td className={tdClass}>£576.92</td>
                <td className={tdClass}>£67.04</td>
                <td className={tdClass}>£26.82</td>
                <td className={tdClass}>£483.07</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Working day (260 days)</td>
                <td className={tdClass}>£115.38</td>
                <td className={tdClass}>£13.41</td>
                <td className={tdClass}>£5.36</td>
                <td className={tdClass}>£96.61</td>
              </tr>
            </tbody></table></div>
        <p className={bodyClass}>Monthly, weekly and daily figures in this table are the annual amounts divided evenly (12 months, 52 weeks, 260 working days), which is how you should budget. Your employer's payroll works each pay period out separately using weekly or monthly thresholds, so an individual payslip can differ by a few pence — the section "Why calculators disagree by a pound or two" below reconciles the exact differences, because at £30,000 several well-known calculators publish slightly different answers and all of them can be right.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">How the £30,000 calculation works, step by step</h2>
        <p className={bodyClass}>Two deductions come off a £30,000 salary before anything optional: Income Tax and employee Class 1 National Insurance. In 2026/27 both happen to start at the same point, £12,570, which makes £30,000 an unusually tidy example. Here is the whole calculation.</p>
        <p className={bodyClass}><strong>Step 1 — the tax-free Personal Allowance.</strong> Almost everyone gets a Personal Allowance of £12,570 in 2026/27. It has been frozen at that level since 2021/22 and remains frozen for 2026/27, so the first £12,570 of your salary is charged at 0% Income Tax. The standard tax code 1257L is simply that allowance written into your payroll record. The allowance only starts to shrink if your adjusted net income passes £100,000 — it falls by £1 for every £2 above £100,000 and disappears entirely at £125,140 — so at £30,000 you keep the full amount unless your tax code says otherwise.</p>
        <p className={bodyClass}><strong>Step 2 — Income Tax at 20%.</strong> Taxable pay is £30,000 − £12,570 = £17,430. In England, Wales and Northern Ireland the basic rate is 20% on taxable income up to £37,700, which means total income up to £50,270 with the standard allowance. All £17,430 sits inside the basic-rate band, so Income Tax is £17,430 × 20% = <strong>£3,486.00 a year</strong>, or £290.50 a month. You are a basic-rate taxpayer, with £20,270 of basic-rate band still unused before the 40% higher rate would begin at £50,271.</p>
        <p className={bodyClass}><strong>Step 3 — National Insurance at 8%.</strong> Employee Class 1 National Insurance in 2026/27 is charged at 8% on earnings between the Primary Threshold (£12,570 a year, £1,048 a month, £242 a week) and the Upper Earnings Limit (£50,270 a year), then 2% above that. National Insurance is UK-wide, so this step is identical in Scotland. On £30,000 the chargeable slice is again £17,430, and £17,430 × 8% = <strong>£1,394.40 a year</strong>, or £116.20 a month on an annualised basis.</p>
        <p className={bodyClass}><strong>Step 4 — take-home pay.</strong> £30,000.00 − £3,486.00 − £1,394.40 = <strong>£25,119.60 a year</strong>. Divide by 12 for the monthly figure most people budget with: £2,093.30. Divide by 52 for weekly pay: £483.07.</p>
        <p className={bodyClass}>Two rates are worth knowing alongside the headline. Your <strong>effective rate</strong> — total tax and National Insurance as a share of the whole salary — is £4,880.40 ÷ £30,000 = 16.3%. Your <strong>marginal rate</strong> — what comes off the next pound you earn — is 28%: 20% Income Tax plus 8% National Insurance. That is why a £1,000 pay rise at this level adds £720 a year (£60 a month) to take-home pay, not £1,000, and why overtime, bonuses and commission all keep 72p in the pound until your salary approaches £50,270. A rise to £31,000 takes monthly take-home to £2,153.30; a rise to £33,000 takes it to £2,273.30, before pension and student loan effects.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">£30,000 after tax in Scotland: £34.93 a year more</h2>
        <p className={bodyClass}>Scotland sets its own Income Tax rates and bands for earnings, while the Personal Allowance and National Insurance stay UK-wide. For 2026/27 the Scottish bands (with the standard £12,570 allowance) are: starter rate 19% from £12,571 to £16,537; basic rate 20% from £16,538 to £29,526; intermediate rate 21% from £29,527 to £43,662; higher rate 42% from £43,663 to £75,000; advanced rate 45% from £75,001 to £125,140; and top rate 48% above £125,140. The starter and basic bands were widened for 2026/27, which is why the comparison at £30,000 surprises many people.</p>
        <p className={bodyClass}>Worked through on £30,000, taxable pay is the same £17,430, but it is sliced three ways. The first £3,967 of taxable pay (income £12,571–£16,537) is charged at 19%, which is £753.73. The next £12,989 (income £16,538–£29,526) is charged at 20%, which is £2,597.80. Only the last £474 of salary (income £29,527–£30,000) reaches the 21% intermediate rate, which is £99.54. Total Scottish Income Tax is £753.73 + £2,597.80 + £99.54 = <strong>£3,451.07</strong>, which is £34.93 less than the £3,486.00 charged in the rest of the UK. National Insurance is unchanged at £1,394.40, so Scottish take-home pay is <strong>£25,154.53 a year, £2,096.21 a month, £483.74 a week</strong>.</p>
        <p className={bodyClass}>The reason is simple once the slices are visible: the 19% starter rate saves 1% on £3,967 (£39.67), while the 21% intermediate rate costs an extra 1% on only £474 (£4.74). At £30,000 the saving wins. That balance flips as salary rises — the intermediate band grows and the starter saving stays fixed — so higher earners generally pay more Income Tax in Scotland, while someone on exactly £30,000 pays slightly less. One more Scottish detail matters for pay rises: because £30,000 already sits inside the intermediate band, the next pound earned in Scotland is taxed at 21% plus 8% National Insurance, a 29% marginal rate, so a £1,000 rise keeps £710 rather than £720. If you are a Scottish taxpayer your tax code starts with S, for example S1257L; if it does not, tell HMRC, because payroll will otherwise use rest-of-UK bands. Our <Link href="/salary-calculator-scotland" className={linkClass}>salary calculator for Scotland</Link> applies the Scottish bands to any salary.</p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead><tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
              <th className={thClass}>£30,000 in 2026/27</th>
              <th className={thClass}>England, Wales & NI</th>
              <th className={thClass}>Scotland</th>
              <th className={thClass}>Difference</th>
            </tr></thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Gross salary</td>
                <td className={tdClass}>£30,000.00</td>
                <td className={tdClass}>£30,000.00</td>
                <td className={tdClass}>—</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Income Tax</td>
                <td className={tdClass}>£3,486.00</td>
                <td className={tdClass}>£3,451.07</td>
                <td className={tdClass}>Scotland pays £34.93 less</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>National Insurance</td>
                <td className={tdClass}>£1,394.40</td>
                <td className={tdClass}>£1,394.40</td>
                <td className={tdClass}>Same</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Take-home a year</td>
                <td className={tdClass}>£25,119.60</td>
                <td className={tdClass}>£25,154.53</td>
                <td className={tdClass}>Scotland keeps £34.93 more</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Take-home a month</td>
                <td className={tdClass}>£2,093.30</td>
                <td className={tdClass}>£2,096.21</td>
                <td className={tdClass}>£2.91 a month</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Marginal rate on next £1</td>
                <td className={tdClass}>28%</td>
                <td className={tdClass}>29%</td>
                <td className={tdClass}>—</td>
              </tr>
            </tbody></table></div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">£30,000 with a workplace pension</h2>
        <p className={bodyClass}>For most employees the biggest difference between the headline £2,093.30 and a real payslip is the workplace pension. Under automatic enrolment, an eligible worker — aged 22 to State Pension age and earning over £10,000 a year with that employer — is put into a pension scheme unless they opt out. The legal minimum total contribution is 8% of <strong>qualifying earnings</strong>, the slice of pay between £6,240 and £50,270 in 2026/27, with at least 3% from the employer and 5% from the employee including tax relief. Note the trap in that sentence: 8% is charged on the slice, not on the whole salary.</p>
        <p className={bodyClass}>On £30,000, qualifying earnings are £30,000 − £6,240 = £23,760. The employee minimum is 5% of £23,760 = £1,188.00 a year (£99.00 a month) going into the pension, and the employer minimum is 3% of £23,760 = £712.80 a year (£59.40 a month), so £1,900.80 a year goes into the pot in total. How much that costs you from take-home pay depends on how tax relief is given, and this is where payslips confuse people:</p>
        <ul className="max-w-2xl list-disc space-y-2 pl-5 text-base leading-relaxed text-slate-700 dark:text-slate-300">
          <li><strong>Relief at source:</strong> 4% of qualifying earnings (£950.40 a year, £79.20 a month) is taken from your pay after tax, and the pension provider claims the other 1% (£237.60) from the government and adds it to your pot. Income Tax and National Insurance are unchanged. Take-home pay becomes £25,119.60 − £950.40 = <strong>£24,169.20 a year, £2,014.10 a month</strong>.</li>
          <li><strong>Net pay arrangement:</strong> the full £1,188.00 is taken from pay before Income Tax is worked out, so taxable pay falls and Income Tax drops by 20% of £1,188 (£237.60), from £3,486.00 to £3,248.40. National Insurance is still charged on the full salary. The net cost is again £950.40 a year and take-home pay is the same <strong>£2,014.10 a month</strong> — the payslip lines look different, the bank transfer does not.</li>
          <li><strong>Salary sacrifice:</strong> you agree to a lower contractual salary and your employer pays the £1,188.00 into the pension instead. Because that slice is no longer pay, you save 20% Income Tax and 8% National Insurance on it. The net cost is £1,188.00 × 72% = £855.36 a year, take-home pay is <strong>£24,264.24 a year, £2,022.02 a month</strong>, and you are £95.04 a year better off than under relief at source for exactly the same £1,900.80 going into the pension. Your employer also saves employer National Insurance on the sacrificed amount, and some employers pass part of that saving into the pension — ask, because it is not automatic.</li>
        </ul>
        <p className={bodyClass}>Many schemes charge contributions on full salary rather than qualifying earnings, or set higher percentages, so check your scheme booklet before comparing. For scale: 5% of the full £30,000 salary is £1,500.00 into the pension; under relief at source that costs £1,200.00 a year from pay (£100.00 a month) and leaves take-home pay of £23,919.60 a year (£1,993.30 a month), while salary sacrifice leaves £24,039.60 (£2,003.30 a month). Paying 10% of full salary (£3,000.00 into the pot) leaves £1,893.30 a month under relief at source or £1,913.30 by salary sacrifice. Our <Link href="/auto-enrolment-calculator" className={linkClass}>auto enrolment calculator</Link> and <Link href="/salary-sacrifice-calculator" className={linkClass}>salary sacrifice calculator</Link> model each method, and the pension section of the calculator above uses the same figures as this table.</p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead><tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
              <th className={thClass}>Pension on £30,000 (rest of UK, no student loan)</th>
              <th className={thClass}>Into pension a year</th>
              <th className={thClass}>Cost from take-home a year</th>
              <th className={thClass}>Take-home a month</th>
            </tr></thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>No pension</td>
                <td className={tdClass}>£0</td>
                <td className={tdClass}>£0</td>
                <td className={tdClass}>£2,093.30</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Auto-enrolment minimum, relief at source or net pay</td>
                <td className={tdClass}>£1,900.80 incl. employer £712.80</td>
                <td className={tdClass}>£950.40</td>
                <td className={tdClass}>£2,014.10</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Auto-enrolment minimum, salary sacrifice</td>
                <td className={tdClass}>£1,900.80 incl. employer £712.80</td>
                <td className={tdClass}>£855.36</td>
                <td className={tdClass}>£2,022.02</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>5% of full salary, relief at source</td>
                <td className={tdClass}>£1,500.00 employee only shown</td>
                <td className={tdClass}>£1,200.00</td>
                <td className={tdClass}>£1,993.30</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>5% of full salary, salary sacrifice</td>
                <td className={tdClass}>£1,500.00 employee only shown</td>
                <td className={tdClass}>£1,080.00</td>
                <td className={tdClass}>£2,003.30</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>10% of full salary, relief at source</td>
                <td className={tdClass}>£3,000.00 employee only shown</td>
                <td className={tdClass}>£2,400.00</td>
                <td className={tdClass}>£1,893.30</td>
              </tr>
            </tbody></table></div>
        <p className={bodyClass}>Opting out of the pension would put the £79.20 a month back into take-home pay under relief at source, but it also switches off the employer's £59.40 a month and the £19.80 a month of tax relief. In exchange-rate terms, every £1 of take-home pay given up at the minimum buys £2 into the pension pot (£950.40 given up, £1,900.80 in). That does not make opting out wrong for everyone — debt repayments and emergencies are real — but the decision should be made with both sides of the exchange visible, not just the payslip deduction.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">£30,000 with a student loan</h2>
        <p className={bodyClass}>Student loan repayments are charged at 9% of earnings above your plan's threshold (6% for a Postgraduate Loan), taken through payroll like tax. At £30,000 the plans are far enough apart that two colleagues on identical salaries can be £450 a year apart, and one plan collects nothing at all. The 2026/27 thresholds are: Plan 1 (England and Wales courses started before September 2012, and Northern Ireland) £26,900; Plan 2 (England September 2012 to July 2023, Wales from September 2012) £29,385; Plan 4 (Scotland) £33,795; Plan 5 (England courses from August 2023) £25,000; Postgraduate Loan £21,000.</p>
        <p className={bodyClass}>Applied to £30,000: Plan 1 charges 9% of (£30,000 − £26,900) = 9% of £3,100 = <strong>£279.00 a year</strong> (£23.25 a month). Plan 2 charges 9% of £615 = <strong>£55.35 a year</strong> (£4.61 a month on an annualised basis; payroll works to monthly thresholds and rounds down to whole pounds, so a real Plan 2 deduction at this salary is typically £4 a month). Plan 4 charges <strong>nothing</strong>, because £30,000 is below the £33,795 threshold. Plan 5 charges 9% of £5,000 = <strong>£450.00 a year</strong> (£37.50 a month). A Postgraduate Loan charges 6% of £9,000 = <strong>£540.00 a year</strong> (£45.00 a month), and it stacks on top of an undergraduate plan — Plan 2 plus Postgraduate together take £595.35 a year. None of these change Income Tax or National Insurance; they come off after both.</p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead><tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
              <th className={thClass}>Student loan on £30,000</th>
              <th className={thClass}>2026/27 threshold</th>
              <th className={thClass}>Repayment a year</th>
              <th className={thClass}>Take-home a month (no pension)</th>
            </tr></thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Plan 1</td>
                <td className={tdClass}>£26,900</td>
                <td className={tdClass}>£279.00</td>
                <td className={tdClass}>£2,070.05</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Plan 2</td>
                <td className={tdClass}>£29,385</td>
                <td className={tdClass}>£55.35</td>
                <td className={tdClass}>£2,088.69</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Plan 4 (Scotland)</td>
                <td className={tdClass}>£33,795</td>
                <td className={tdClass}>£0</td>
                <td className={tdClass}>£2,093.30 (£2,096.21 with Scottish tax)</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Plan 5</td>
                <td className={tdClass}>£25,000</td>
                <td className={tdClass}>£450.00</td>
                <td className={tdClass}>£2,055.80</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Postgraduate Loan</td>
                <td className={tdClass}>£21,000</td>
                <td className={tdClass}>£540.00</td>
                <td className={tdClass}>£2,048.30</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Plan 2 + Postgraduate</td>
                <td className={tdClass}>£29,385 / £21,000</td>
                <td className={tdClass}>£595.35</td>
                <td className={tdClass}>£2,043.69</td>
              </tr>
            </tbody></table></div>
        <p className={bodyClass}>Combine the common cases and the realistic monthly range on £30,000 becomes clear. No pension and no loan: £2,093.30. Minimum pension only: £2,014.10. Minimum pension plus Plan 2: about £2,009.49. Minimum pension plus Plan 5: £1,976.60. Minimum pension plus Plan 1: £1,990.85. When a job advert says £30,000, the figure that reaches your bank is usually somewhere in that £1,977–£2,093 band, and which end of it you land on is decided by pension and loan, not by tax. Use our <Link href="/student-loan-repayment-calculator" className={linkClass}>student loan repayment calculator</Link> to check a different salary or plan, and remember repayments stop when the loan is cleared or written off — extra voluntary repayments do not reduce the payroll deduction until the balance is gone.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">£30,000 as an hourly, daily and weekly wage</h2>
        <p className={bodyClass}>Salary figures hide the hours behind them, so here is £30,000 converted at the working patterns employers actually use. Gross hourly pay is £30,000 divided by hours per week times 52. At 37.5 hours a week that is £15.38 an hour before tax and £12.88 an hour after tax and National Insurance. At 40 hours it is £14.42 gross and £12.08 net. At 35 hours it is £16.48 gross and £13.80 net. The annual take-home is identical in all three cases — £25,119.60 — because tax is charged on annual pay, not on the hourly rate; only the value of your time changes. That distinction matters when comparing a £30,000 job at 37.5 hours with one at 40 hours: the second asks for 130 more hours a year for the same money, a difference worth about £1,950 at the first job's gross hourly rate.</p>
        <p className={bodyClass}>Weekly-paid staff on £30,000 gross £576.92 a week and take home £483.07 a week on an annualised basis. Four-weekly pay is £2,307.69 gross and £1,932.28 net, which produces 13 paydays a year rather than 12 — budget for that thirteenth payday rather than treating every four-weekly payment as a month, or rent and direct debits set monthly will drift. Daily pay over 260 working days (52 five-day weeks) is £115.38 gross and £96.61 net. If you are paid for fewer days — term-time, part-year or a four-day week on a pro-rata salary — the annual salary itself changes, so use the <Link href="/pro-rata-salary-calculator" className={linkClass}>pro-rata salary calculator</Link> first and then apply tax to the reduced annual figure. Part-time earnings also interact with the Personal Allowance in your favour: someone working half of a £30,000 full-time role earns £15,000, pays tax and National Insurance only on £2,430 above the allowance, and keeps a much higher share of gross pay. Our <Link href="/hourly-rate-converter" className={linkClass}>hourly rate converter</Link> and <Link href="/monthly-salary-calculator" className={linkClass}>monthly salary calculator</Link> handle those conversions directly.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">Why calculators disagree by a pound or two</h2>
        <p className={bodyClass}>Search for £30,000 after tax and you will find £25,119.60, £25,120.08, £25,121.40 and £25,122.08 all published for the same tax year. None of those pages is necessarily wrong; they are using different payroll conventions, and knowing which one your employer uses explains the gap between a calculator and a payslip.</p>
        <p className={bodyClass}>The first convention is annual versus pay-period thresholds. This page annualises: National Insurance is 8% of (£30,000 − £12,570) = £1,394.40. Payroll, however, charges National Insurance per pay period and does not average it over the year. The monthly Primary Threshold is £1,048, so on £2,500 a month the charge is 8% of (£2,500 − £1,048) = £116.16, which over 12 months is £1,393.92 — 48p a year less, giving take-home pay of £25,120.08 and £2,093.34 a month. Weekly payroll uses a £242 threshold and gives yet another few pence. Income Tax behaves differently again: PAYE is cumulative, so monthly tax on a steady £2,500 is £290.50 and corrects itself over the year.</p>
        <p className={bodyClass}>The second convention is the tax code. Code 1257L covers a Personal Allowance in the range £12,570–£12,579, and some calculators apply £12,579, which removes £9 of taxable pay and £1.80 of tax, producing £25,121.40. The third is plain rounding to whole pounds in tables. Add the conventions together and the spread is about £2.48 a year — real, but roughly 20p a month. If your payslip differs from this page by pounds rather than pence, the cause is almost never rounding: look for a pension deduction, a student loan, a different tax code, benefits in kind taxed through the code, or a part-month first payment. The <Link href="/payslip-calculator" className={linkClass}>payslip calculator</Link> and <Link href="/hmrc-tax-code-checker" className={linkClass}>HMRC tax code checker</Link> help isolate which line moved.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">Tax codes, Marriage Allowance and second jobs at £30,000</h2>
        <p className={bodyClass}>Everything above assumes the standard 1257L code and one job. Three common variations move the figure materially. First, <strong>Marriage Allowance</strong>: if your spouse or civil partner earns below the Personal Allowance and transfers £1,260 of allowance to you, your tax-free amount rises and Income Tax falls by 20% of £1,260 = £252.00 a year. Take-home pay becomes £25,371.60 a year, £2,114.30 a month. You must be a basic-rate taxpayer to receive it, which £30,000 is, and it can be backdated up to four tax years. Our <Link href="/marriage-allowance-calculator" className={linkClass}>marriage allowance calculator</Link> checks eligibility.</p>
        <p className={bodyClass}>Second, a <strong>BR tax code</strong>, often applied to a second job or while HMRC sorts out a new starter's records, taxes every pound at 20% with no Personal Allowance. Income Tax becomes £6,000.00 and take-home pay falls to £22,605.60 a year (£1,883.80 a month) — £209.50 a month less than the standard code. If BR is on your only job, it is usually temporary or wrong; check your Personal Tax Account and ask HMRC to correct it, because overpaid tax through PAYE is normally refunded through payroll once the code is fixed. A K-code, by contrast, adds taxable income for benefits such as a company car or untaxed income, and reduces take-home pay by 20% of the coded amount plus any National Insurance effects on the benefit itself.</p>
        <p className={bodyClass}>Third, <strong>two jobs</strong>: the Personal Allowance normally sits with one employer, and National Insurance is charged per job, not on combined earnings. Two jobs paying £15,000 each produce less National Insurance than one £30,000 job, because each job gets its own £12,570 Primary Threshold, while Income Tax on the combined £30,000 is broadly the same once codes are allocated correctly. The trade-off is pension enrolment: each employer assesses the £10,000 auto-enrolment trigger separately, so two £9,000 jobs trigger no automatic enrolment at all even though combined pay is £18,000. The <Link href="/second-job-tax-calculator" className={linkClass}>second job tax calculator</Link> models the split.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">£30,000 next to nearby salaries, and what a pay rise is worth</h2>
        <p className={bodyClass}>Context helps when £30,000 is an offer rather than a current salary. The table below uses the same rest-of-UK, no-pension, no-loan basis, so the differences are pure tax and National Insurance. Every extra £1,000 of gross pay in this range adds £720 a year (£60 a month) to take-home pay, because the 28% marginal rate applies throughout the basic-rate band. That steady 72% keep-rate continues until £50,270, where Income Tax rises to 40% but National Insurance falls to 2%, making the marginal rate 42% and the keep-rate 58p in the pound.</p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead><tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
              <th className={thClass}>Gross salary</th>
              <th className={thClass}>Income Tax</th>
              <th className={thClass}>National Insurance</th>
              <th className={thClass}>Take-home a year</th>
              <th className={thClass}>Take-home a month</th>
            </tr></thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>£25,000</td>
                <td className={tdClass}>£2,486.00</td>
                <td className={tdClass}>£994.40</td>
                <td className={tdClass}>£21,519.60</td>
                <td className={tdClass}>£1,793.30</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>£28,000</td>
                <td className={tdClass}>£3,086.00</td>
                <td className={tdClass}>£1,234.40</td>
                <td className={tdClass}>£23,679.60</td>
                <td className={tdClass}>£1,973.30</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}><strong>£30,000</strong></td>
                <td className={tdClass}><strong>£3,486.00</strong></td>
                <td className={tdClass}><strong>£1,394.40</strong></td>
                <td className={tdClass}><strong>£25,119.60</strong></td>
                <td className={tdClass}><strong>£2,093.30</strong></td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>£32,000</td>
                <td className={tdClass}>£3,886.00</td>
                <td className={tdClass}>£1,554.40</td>
                <td className={tdClass}>£26,559.60</td>
                <td className={tdClass}>£2,213.30</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>£35,000</td>
                <td className={tdClass}>£4,486.00</td>
                <td className={tdClass}>£1,794.40</td>
                <td className={tdClass}>£28,719.60</td>
                <td className={tdClass}>£2,393.30</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>£40,000</td>
                <td className={tdClass}>£5,486.00</td>
                <td className={tdClass}>£2,194.40</td>
                <td className={tdClass}>£32,319.60</td>
                <td className={tdClass}>£2,693.30</td>
              </tr>
            </tbody></table></div>
        <p className={bodyClass}>Negotiating from £30,000 to £32,000 is therefore worth £120.00 a month before pension effects; if pension contributions are a percentage of pay, part of the rise also goes into the pension, which is not lost money but is not spendable either. A bonus behaves the same way in the month it is paid, with one payroll quirk: a large one-off payment can temporarily push monthly pay into a higher National Insurance or student loan slice, and while Income Tax corrects cumulatively, National Insurance and student loan deductions are per-period and are not automatically refunded if annual pay stays basic-rate. The <Link href="/bonus-tax-calculator" className={linkClass}>bonus tax calculator</Link>, <Link href="/pay-rise-calculator" className={linkClass}>pay rise calculator</Link> and <Link href="/salary-comparison-calculator" className={linkClass}>salary comparison calculator</Link> put exact figures on those cases. For the £35,000 comparison specifically, see <Link href="/take-home-salary-35000" className={linkClass}>take home salary on £35,000</Link>, and for £40,000 see <Link href="/40k-after-tax-uk" className={linkClass}>£40k after tax UK</Link>.</p>
        <p className={bodyClass}>Is £30,000 a good salary? Tax maths cannot answer that alone — it depends on hours, location, housing costs and pension generosity — but the take-home figure frames it: £2,093.30 a month before pension and loan deductions, £2,014.10 with a minimum pension. An employer offering £30,000 with a pension well above the minimum, or salary sacrifice, is offering a materially better package than £30,000 with the bare minimum, even though the headline salary and the tax bill are identical. Compare offers on take-home pay plus employer pension contributions, not on gross salary alone.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">Is £30,000 enough to live on, and how much mortgage might it support?</h2>
        <p className={bodyClass}>Whether £30,000 counts as a good salary, a comfortable salary or a middle-class salary has no official answer — there is no UK income threshold for any of those labels, and housing costs decide most of it. The measurable figure is take-home pay: <strong>£2,093.30 a month</strong> before pension and student loan deductions, or £2,014.10 with the minimum workplace pension. If rent or mortgage, bills, food, transport and some saving fit inside that with a buffer left over, £30,000 is workable where you live; if housing alone takes most of it, the same salary will feel tight regardless of the label attached to it.</p>
        <p className={bodyClass}>For buying, lenders commonly lend around 4 to 4.5 times income as a typical range, so a £30,000 salary suggests roughly <strong>£120,000 to £135,000 of mortgage borrowing</strong>, plus whatever deposit you have saved. That multiple is only a starting guide, not a guarantee: lenders also test affordability against your debts, committed spending and credit history, and the repayment itself has to fit the monthly take-home figures above. A larger deposit, a second household income or lower committed spending can all move the amount a lender will offer.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">What this calculation leaves out</h2>
        <p className={bodyClass}>This page covers an employee paid a steady £30,000 through PAYE for a full tax year. It does not cover self-employment (Class 4 National Insurance on profit instead — see the <Link href="/self-employed-tax-calculator" className={linkClass}>self-employed tax calculator</Link>), company directors paid by salary and dividends, benefits in kind, salary-sacrifice arrangements other than pension, child benefit charges (which begin above £60,000 of adjusted net income and do not affect £30,000), or the High Income Child Benefit Charge and Personal Allowance taper, neither of which bites at this salary. It assumes National Insurance category A; reduced-rate categories, deferment, and being over State Pension age (when employee National Insurance stops) all change the NI line. Starting or leaving a job part-way through the tax year changes cumulative PAYE in early payslips, sometimes producing a refund month. Figures are estimates for guidance, not tax advice; your payslip and HMRC Personal Tax Account are the record that counts. Rates checked 12 December 2026; if thresholds change in a future Budget, this page and the calculator will be updated and re-dated.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Methodology and limitations
        </h2>
        <p className={bodyClass}>The calculator annualises pay, then applies the 2026/27 rules in payslip order. The Personal Allowance is £12,570 unless the tax code says otherwise (BR and 0T give no allowance, a K-code adds taxable income, Marriage Allowance adds £1,260 and Blind Person's Allowance £3,250; the allowance tapers £1 per £2 of adjusted net income above £100,000). Income Tax is 20% on taxable income to £37,700, 40% to £125,140 of income and 45% above in England, Wales and Northern Ireland; Scotland charges 19%, 20%, 21%, 42%, 45% and 48% across its six bands. Employee Class 1 National Insurance is 8% between £12,570 and £50,270 and 2% above, UK-wide. Student loans are 9% above the plan threshold (£26,900 Plan 1, £29,385 Plan 2, £33,795 Plan 4, £25,000 Plan 5) with the Postgraduate Loan at 6% above £21,000 on top. Pension relief follows the method selected: relief at source takes 80% of the gross contribution from taxed pay, net pay deducts the gross contribution before Income Tax, and salary sacrifice reduces contractual pay for tax, National Insurance and student loan earnings alike.</p>
        <p className={bodyClass}>Sources, checked 12 December 2026: GOV.UK / HMRC rates and thresholds for employers 2026 to 2027 for the Personal Allowance, rest-of-UK bands, National Insurance thresholds and student loan thresholds; the Scottish Government 2026/27 rates and bands; GOV.UK workplace pensions guidance and The Pensions Regulator earnings thresholds for the auto-enrolment minimum (qualifying earnings £6,240 to £50,270). Limitations: figures are annualised estimates for a steady salary paid through PAYE for a full tax year — payroll charges National Insurance and student loans per pay period, so a single payslip can differ by pence, and part-year starters, benefits in kind, reduced National Insurance categories and being over State Pension age are not modelled. This page is guidance, not tax advice; your payslip and HMRC Personal Tax Account are the record that counts.</p>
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

      <RelatedCalculators href="/salary-after-tax-30000" />
      <ShareButtons />
      <ReviewCard />
      <SubscribeBox />
    </div>
  );
}
