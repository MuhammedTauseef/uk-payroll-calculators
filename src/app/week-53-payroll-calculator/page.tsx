import type { Metadata } from "next";
import { pageMetadata } from "@/utils/metadata";
import Link from "next/link";
import Week53PayrollCalculator from "@/components/Week53PayrollCalculator";
import { AppConfig } from "@/utils/AppConfig";
import SubscribeBox from "@/components/SubscribeBox";
import ReviewCard from "@/components/ReviewCard";
import ShareButtons from "@/components/ShareButtons";
import RelatedCalculators from "@/components/RelatedCalculators";

export const metadata: Metadata = pageMetadata(
  "/week-53-payroll-calculator",
  "Week 53 Payroll Calculator UK 2026/27 | Week 54 and 56",
  "Work out week 53, week 54 or week 56 tax, National Insurance, student loan and take-home pay for the extra payday in 2026/27, plus the tax still to pay for the year.",
);

const bodyClass =
  "max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300";
const linkClass =
  "font-semibold text-brand-700 dark:text-brand-300 underline decoration-brand-300 underline-offset-2 hover:text-brand-800 dark:hover:text-brand-300";

const FAQS: { question: string; answer: string }[] = [
  {
    question: "Is there a week 53 in 2026?",
    answer:
      "Yes, in the 2026/27 tax year for paydays that land on Monday 5 April 2027. Weekly pay on a Monday gives 53 paydays in that year. Fortnightly and four-weekly cycles that paid on Monday 6 April 2026 also land on the final day and are reported as week 54 and week 56.",
  },
  {
    question: "Is week 53 this year?",
    answer:
      "For 2026/27, yes if your regular payday is a Monday weekly payday, or a fortnightly or four-weekly cycle landing on 5 April 2027. If you are paid weekly on another weekday, or monthly, there is no extra payday for you in 2026/27. Check the tax week number on your final payslip to confirm.",
  },
  {
    question: "How do you calculate weekly pay?",
    answer:
      "Start with gross pay for the week, take off pension contributions deducted before tax, compare taxable pay with free pay from the tax code, and apply the weekly tax bands. Then work out National Insurance on the week's earnings against the weekly thresholds for your category letter, and any student loan deduction against the weekly threshold for your plan, rounded down to the whole pound. In week 53 the Income Tax step uses one week of free pay and bands for that payment alone.",
  },
  {
    question: "What is weekly 53?",
    answer:
      "Weekly 53, usually called week 53, is the extra weekly payday that falls in tax week 53 when a regular payday lands on 5 April, or on 4 or 5 April in a leap tax year. A tax year has 365 or 366 days, which is 52 weeks plus one or two days, and HMRC treats those leftover days as tax week 53.",
  },
  {
    question: "How does week 53 payroll work?",
    answer:
      "Payroll processes one extra pay run inside the tax year and reports it as tax week 53 for weekly pay, week 54 for fortnightly pay or week 56 for four-weekly pay. Income Tax on that payment is worked out on a non-cumulative, one-period basis under CWG2. National Insurance and student loan deductions use the normal thresholds for that pay period.",
  },
  {
    question: "When is the next week 53 payroll after 2026/27?",
    answer:
      "In 2027/28, which contains 29 February 2028 and ends on Wednesday 5 April 2028. Weekly paydays on a Tuesday or Wednesday give 53 paydays in that year, with the extra payday falling on 4 or 5 April 2028.",
  },
  {
    question: "Why is week 53 tax worked out on a week 1 basis?",
    answer:
      "By week 52 a cumulative tax code has already given the full year of tax-free pay, and the tax tables run only to week 52. HMRC therefore tells employers to tax the extra payment using the week 1 table for weekly pay, week 2 for fortnightly pay or week 4 for four-weekly pay, giving one more period of free pay and bands for that payment alone.",
  },
  {
    question: "Will I owe tax because of week 53?",
    answer:
      "Often a small amount, because the extra payment received an extra period of tax-free pay that the annual tax calculation does not allow. On steady pay of \u00a3600 a week on code 1257L in 2026/27 the estimated shortfall is \u00a350.40. HMRC usually collects it through a P800 calculation and a later tax code. The amount depends on your pay, code and tax rate.",
  },
  {
    question: "Does my tax code change in week 53?",
    answer:
      "No. CWG2 says not to change the final tax code to week 1 just because the week 1 table was used to calculate the week 53 payment. The payment is reported as week 53, 54 or 56, but the code HMRC issued stays as it was.",
  },
  {
    question: "How is National Insurance worked out in week 53?",
    answer:
      "In the normal way for one pay period. The weekly, fortnightly or four-weekly thresholds for your category letter are applied to the extra period pay. There is no cumulative National Insurance calculation and no annual threshold is extended to cover 53 weeks.",
  },
  {
    question: "Is a student loan deducted in week 53?",
    answer:
      "Yes, if pay for the extra period crosses the threshold for that period length. Payroll deducts 9% of the excess for Plan 1, Plan 2, Plan 4 and Plan 5, or 6% for a Postgraduate Loan, rounded down to the whole pound. On \u00a3600 a week in 2026/27 that is \u00a33 on Plan 2, \u00a310 on Plan 5 and \u00a311 on a Postgraduate Loan.",
  },
  {
    question: "Do monthly paid employees have a week 53?",
    answer:
      "No. A tax year always has 12 tax months and month 12 ends on 5 April, so there is never a month 13. Week 53, week 54 and week 56 affect weekly, fortnightly and four-weekly pay only.",
  },
  {
    question: "What if my free pay already covers my total pay for the year?",
    answer:
      "Then no PAYE is deducted from the extra payment. CWG2 tells employers on a cumulative suffix code to check whether total free pay to week 52 equals or exceeds total pay for the year including the extra payday, and to deduct no Income Tax from that payment if it does. National Insurance and student loan are still tested on the period pay.",
  },
  {
    question: "Does an extra payday mean extra salary?",
    answer:
      "Not always. Hourly paid workers usually receive an extra weekly amount in the tax year. For salaried workers it depends on the contract. Some employers divide annual salary by 52 and pay a 53rd amount, while others spread salary over the number of paydays in the year. Check the contract or ask payroll before relying on an extra payment.",
  },
  {
    question: "What should an employer report for the extra payday?",
    answer:
      "Report it on the Full Payment Submission with tax week 53 for weekly pay, 54 for fortnightly pay or 56 for four-weekly pay, using the employee's existing tax code. Employer National Insurance is due on the extra period pay above the secondary threshold for that period, at 15% for category A in 2026/27.",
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
  name: "Week 53 Payroll Calculator UK",
  url: `${AppConfig.siteUrl}/week-53-payroll-calculator`,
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppJsonLd) }} />

      <section className="space-y-3">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-4xl">
          Week 53 Payroll Calculator UK 2026/27
        </h1>
        <p className={bodyClass}>Use this week 53 payroll calculator to work out the tax, National Insurance, student loan deduction and take-home pay on the extra payday that falls at the end of some tax years, and to estimate the small amount of tax that may still be due for the year afterwards. Enter the gross pay for the extra period, how often you are paid, your tax code and, if it applies, your student loan plan. The calculator applies the HMRC week 53 method to your own figures and shows each line of the working, so you can compare the result with the final payslip of the tax year.</p>
        <p className={bodyClass}>In 2026/27 the extra payday is real for a defined group of workers. The tax year runs from Monday 6 April 2026 to Monday 5 April 2027. If you are paid weekly on a Monday, that year contains 53 Monday paydays instead of the usual 52, and the payday on Monday 5 April 2027 is reported as week 53. If you are paid fortnightly or four-weekly on a cycle that paid on Monday 6 April 2026, the same final Monday is your 27th fortnightly payday or your 14th four-weekly payday, reported as week 54 or week 56. Monthly pay is never affected, because a tax year always contains 12 tax months and there is no month 13.</p>
        <p className={bodyClass}>The extra payday is not a bonus and it is not a payroll error. It happens because a tax year is longer than 52 weeks. Fifty-two weeks make 364 days, while a tax year has 365 days, or 366 days when it contains 29 February. HMRC treats the odd day at the end, 5 April, or the odd two days in a leap year, 4 and 5 April, as a whole tax week, tax week 53. Most years that leftover day catches nobody, because no regular payday falls on it. In a year when a regular payday does fall on it, the employer must process one more pay run inside the same tax year, and payroll rules give that run a special tax treatment.</p>
        <p className={bodyClass}>
          PayrollCalc — UK Payroll Calculators — is a free library of UK pay, tax and pension
          calculators published by Muhammad Tauseef. This week 53 payroll calculator exists because the extra payday is taxed by a special one-period method that general salary calculators do not apply, and the small shortfall afterwards depends on your own pay and tax code.
        </p>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          By Muhammad Tauseef, CEO, PayrollCalc · Rules checked 13 December 2026 against HMRC CWG2 section 1.13 and GOV.UK rates and thresholds for employers 2026 to 2027.
        </p>
      </section>

      <Week53PayrollCalculator />

      <p className="max-w-2xl text-sm leading-relaxed text-slate-500 dark:text-slate-400">
        No email, no sign-up: this calculator runs entirely in your browser and nothing you enter
        leaves the page. Related calculations: <Link href="/take-home-pay-calculator" className={linkClass}>take-home pay calculator</Link> for a full year take-home comparison; <Link href="/payslip-generator" className={linkClass}>payslip generator</Link> for the final payslip of the year; <Link href="/monthly-salary-calculator" className={linkClass}>monthly salary calculator</Link> if you are paid monthly and need no week 53 check; <Link href="/payroll-cut-off-date-calculator" className={linkClass}>payroll cut-off date calculator</Link> for the employer payroll calendar; <Link href="/employer-national-insurance-calculator" className={linkClass}>employer National Insurance calculator</Link> for the employer cost of the extra run; <Link href="/student-loan-repayment-calculator" className={linkClass}>student loan repayment calculator</Link> for plan thresholds in a normal period.
      </p>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Week 53 payroll in 2026 and the Monday payday
        </h2>
        <p className={bodyClass}>The 2026/27 tax year started on Monday 6 April 2026 and ends on Monday 5 April 2027. Count the Mondays between those dates, including both ends, and there are 53. A worker paid every Monday therefore receives 53 weekly payments with pay dates inside one tax year. The first falls in tax week 1 and the last falls in tax week 53. A worker paid weekly on any other weekday receives 52 paydays in 2026/27, because the leftover day is a Monday and their payday never lands on it.</p>
        <p className={bodyClass}>Fortnightly and four-weekly pay need one more check, because the weekday alone does not settle it. The cycle must also land on the final day. A fortnightly Monday cycle that paid on 6 April 2026 pays every second Monday from there and reaches 5 April 2027 as its 27th payday. The same fortnightly Monday cycle starting on 13 April 2026 reaches only 26 paydays inside the year, because its next payday after the end of March falls after 5 April. Four-weekly pay works the same way over a longer cycle. Paid four-weekly from 6 April 2026, the 14th payday is 5 April 2027. Paid four-weekly from a later Monday in April 2026, the cycle completes 13 paydays inside the year. That is why the calculator asks for a real payday from your cycle rather than assuming every Monday-paid worker has an extra run.</p>
        <p className={bodyClass}>Bank holidays can move the practical payment date without changing the underlying rule. Monday 6 April 2026 was Easter Monday, and some employers pay early when a payday falls on a bank holiday. What matters for tax is the pay date reported to HMRC on the Full Payment Submission, not the day the work was done and not always the day money reaches a bank account. If an employer paid early in April 2026 and reported that payment in the earlier tax year, the count for 2026/27 can differ from the simple calendar count. The payslip tax week number and the year to date figures are the record to trust. If your final payslip of 2026/27 shows tax week 53, 54 or 56, this calculator is the right check. If it shows week 52, week 52 of a fortnightly cycle or the usual final period, no extra payday fell in your year.</p>
        <p className={bodyClass}>Whether an extra payday means extra pay over the year depends on the contract. An hourly paid worker who is paid for each week worked will usually receive 53 weekly amounts in the tax year, so gross pay reported for the year is higher than in a 52-payday year, even though the hourly rate has not changed. A salaried worker may be in a different position. Some contracts state an annual salary and divide it by 52, which produces a 53rd payment in a week 53 year. Other contracts divide by the number of paydays in the year, or state a weekly amount, so the annual total is spread differently. Payroll tax rules do not decide that question. The contract, staff handbook or a written statement from the employer decides it, and it is worth checking before budgeting for an extra payment that may instead be a smaller share of the same salary.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          How week 53 tax is calculated
        </h2>
        <p className={bodyClass}>Income Tax in the United Kingdom is normally cumulative. On a standard cumulative tax code, payroll looks at total pay since 6 April, total tax-free pay for the same number of weeks or months, and tax already deducted, then works out the tax due to date. That cumulative method smooths out a bonus month, a quiet month or a mid-year pay rise, because each payday corrects the year to date position. By week 52, a cumulative code has given the employee the full year of tax-free pay that the code allows. There is no 53rd slice of allowance left in the code, and the tax tables run only to week 52.</p>
        <p className={bodyClass}>HMRC deals with that problem in the employer guide known as CWG2, section 1.13, payments made in week 53. The extra payday is taxed on a non-cumulative basis using the table for one pay period. For weekly pay that is the week 1 table. For fortnightly pay it is the week 2 table. For four-weekly pay it is the week 4 table. In plain terms, the extra payment is given one more period of tax-free pay and one more period of each tax band, and the calculation looks at that payment alone rather than at pay and tax to date.</p>
        <p className={bodyClass}>Two details in CWG2 matter and are easy to miss in short explanations. First, an employee who is already on a week 1 coding is simply treated as having another week 1 payment, so nothing changes for them in method. Second, for a cumulative suffix code, payroll first checks whether total free pay to date at week 52 already equals or exceeds total pay for the whole year, including the extra payday. If it does, no PAYE is deducted from the extra payment at all. Only if free pay falls short of total pay is tax worked out on the extra period pay less the pay adjustment shown in tax tables A. A calculator that always applies the week 1 table without that check will overstate tax for a low paid worker whose allowance already covers the year.</p>
        <p className={bodyClass}>The tax code itself does not change. CWG2 states that the final tax code must not be changed to week 1 if the only reason the week 1 table was used was to calculate a week 53 payment. That distinction matters on the payslip and on the Full Payment Submission. The payment is reported with tax week 53, 54 or 56, and the tax for that payment is calculated on the one-period basis, but the employee has not been put on an emergency code and the next tax year starts on the normal basis for the code HMRC has issued. If a final payslip shows a week 1 or month 1 marker that was not there before and HMRC has not issued a new code, that is a question to raise with payroll.</p>
        <p className={bodyClass}>K codes follow the same one-period idea in reverse. A K code adds an amount to taxable pay instead of giving tax-free pay, usually because tax on benefits or an earlier underpayment is being collected through pay. For the extra payday, CWG2 says to work out tax by reference to the extra period pay plus the pay adjustment shown in tax tables A, using the week 1, week 2 or week 4 table as appropriate. The regulatory limit still applies, so Income Tax deducted from a payment is capped at 50% of that pay. Flat rate codes such as BR and D0 have no tax-free pay to extend, so the extra payment is taxed at the code rate on the one-period basis, and an NT code deducts no tax. The method is consistent even though the amount differs by code.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          A worked week 53 example on £600 a week
        </h2>
        <p className={bodyClass}>Take a worker paid £600 gross every Monday, on the standard tax code 1257L on a cumulative basis, National Insurance category A, with no pension deduction and no student loan. The figures in this example use England, Wales and Northern Ireland Income Tax rates for 2026/27. In weeks 1 to 52 the worker receives £31,200 of gross pay. Payroll tax tables build free pay for code 1257 at £241.92 a week, which is the code number times £10 plus £9, divided across the year by the HMRC tax table routine and rounded up to the penny. Over 52 weeks that free pay builds to £12,579.84. Taxable pay to week 52 is therefore £18,620 after rounding down to the whole pound, and tax at the 20% basic rate is £3,724.00 deducted across the year.</p>
        <p className={bodyClass}>The week 53 payday on 5 April 2027 is another £600. Under the CWG2 method it is given one week of free pay, £241.92, on its own. Taxable pay for that payment is £600 less £241.92, which is £358.08, rounded down to £358. Tax at 20% is £71.60. Employee National Insurance for the week is 8% of pay between the £242 primary threshold and the £967 upper earnings limit. On £600 that is 8% of £358, which is £28.64. Take-home pay for week 53 is £600 less £71.60 less £28.64, which is £499.76. To the worker, the extra payslip looks much like any other week, which is exactly what the HMRC method is designed to achieve. Take-home pay stays predictable in the week itself.</p>
        <p className={bodyClass}>The year as a whole tells a slightly different story. Fifty-three payments of £600 make £31,800 of gross pay in the tax year. With a Personal Allowance of £12,570, taxable income for the year is £19,230 and tax due at 20% is £3,846.00. Payroll has deducted £3,724.00 in weeks 1 to 52 and £71.60 in week 53, a total of £3,795.60. The difference is £50.40 of tax still to pay for the year. That shortfall exists because the worker received 53 weeks of free pay through the payroll tables in a year whose statutory Personal Allowance covers 52 weeks of the code, and because the table routine free pay itself runs a few pounds above £12,570 across a full year. Neither the employer nor the worker has made an error. The PAYE system deliberately allows the extra period of allowance on the day to protect take-home pay, and the annual assessment does not allow it.</p>
        <p className={bodyClass}>HMRC normally settles that kind of difference after the tax year ends. For an employee in PAYE it is usually shown in a P800 tax calculation and collected by adjusting a later tax code, so a small amount comes off pay across the following year rather than as a single bill, although the exact route depends on the person&apos;s wider tax position. A person who completes a Self Assessment return has the extra allowance clawed back in that calculation instead. CWG2 tells employers approached by an employee who has been advised of an underpayment to confirm that payroll has not made an error and to point the employee to the notes with the calculation. Knowing the estimated figure in advance, which this calculator provides from your own pay, turns a puzzling letter the following year into an expected adjustment.</p>
        <p className={bodyClass}>The shortfall is not the same for everyone. At the basic rate on the standard code it is £50.40 in the steady pay examples in this guide, whether weekly pay is £400, £600 or £900, because the extra week of free pay is the same amount and is taxed at the same 20% rate in each case. The week 53 deduction itself does change with pay. On £400 a week, week 53 tax is £31.60 and employee National Insurance is £12.64, leaving £355.76. On £900 a week, week 53 tax is £131.60 and employee National Insurance is £52.64, leaving £715.76. A higher rate taxpayer gives back more, because the extra free pay sheltered income that would otherwise have been taxed at 40%, and a worker whose free pay already covered total pay may have no week 53 tax and no shortfall of this kind at all. A different tax code changes the free pay figure, so the only reliable shortfall estimate is one worked from the actual code and actual pay, which is what the calculator does.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          National Insurance in week 53, week 54 and week 56
        </h2>
        <p className={bodyClass}>National Insurance does not use the cumulative method, so week 53 needs no special National Insurance rule. For ordinary employees, Class 1 National Insurance is worked out on earnings in each pay period against the thresholds for that period. The extra payday is a separate earnings period, so the usual weekly, fortnightly or four-weekly thresholds are applied to it in the normal way. There is no annual National Insurance threshold to extend to 53 weeks, and the annual figures quoted in general salary calculators, such as a £12,570 primary threshold and a £50,270 upper earnings limit, are not stretched to cover the extra period. The period thresholds are simply used again because another period of pay has been paid.</p>
        <p className={bodyClass}>For 2026/27, the weekly Class 1 thresholds are a lower earnings limit of £129, a primary threshold of £242, a secondary threshold of £96 and an upper earnings limit of £967. A category A employee pays 8% on earnings between the primary threshold and the upper earnings limit and 2% on earnings above the upper earnings limit. Earnings between the lower earnings limit and the primary threshold pay no employee National Insurance but still count towards benefit entitlement. The employer pays 15% on earnings above the secondary threshold, with no upper limit for category A. Fortnightly thresholds are double the weekly amounts, so the primary threshold is £484 and the secondary threshold is £192. Four-weekly thresholds are four times the weekly amounts, so the primary threshold is £968 and the secondary threshold is £384.</p>
        <p className={bodyClass}>That per period treatment cuts both ways. A worker whose extra period pay is below the primary threshold pays no employee National Insurance on it, even if total pay for the year is well above the annual equivalent, because each period stands alone. A worker paid above the upper earnings limit in the extra period pays the lower 2% rate only on the slice above that period&apos;s limit, and the limit is not reduced because earlier periods already used it. There is no year end National Insurance reconciliation of the P800 kind for an ordinary employee to claw back a threshold used in week 53. The extra period thresholds are a normal consequence of an extra period of earnings, unlike the extra Income Tax allowance, which the annual tax assessment does not recognise.</p>
        <p className={bodyClass}>For employers, the extra run has a real cost beyond the gross pay itself. On £500 a week, employer National Insurance for week 53 is 15% of £500 less the £96 secondary threshold, which is £60.60, so the extra payday costs £560.60 before pension contributions and administration. On £600 a week, employer National Insurance is £75.60 and the extra payday costs £675.60 on the same basis. Across a workforce paid weekly on Mondays, a week 53 year means 53 pay runs, 53 Full Payment Submissions and an extra week of employer National Insurance and pension contributions where the contract pays for the extra week. Budgeting for that in advance is the employer side of the same calendar fact, and the calculator shows the employer National Insurance line separately so it is not confused with a deduction from the employee.</p>
        <p className={bodyClass}>Category letter matters. Most employees are category A, but the letter on the payslip decides the rates. A category C employee, who has reached State Pension age, pays no employee National Insurance, while the employer still pays. Reduced rate and deferred categories pay different employee rates, and some categories give the employer a zero rate up to an upper secondary threshold, for example for employees under 21 or certain apprentices and veterans. The week 53 method does not change any of that. The extra period is run with the category letter that applies to the employee on that pay date, at the rates and thresholds in force for 2026/27.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Student loan deductions on the extra payday
        </h2>
        <p className={bodyClass}>Student loan repayments through payroll are also worked out per pay period, so the extra payday is treated like any other period. Payroll compares the pay for that period with the threshold for that period length, deducts 9% of the excess for Plan 1, Plan 2, Plan 4 and Plan 5, or 6% for a Postgraduate Loan, and rounds the deduction down to the whole pound. There is no special week 53 student loan table, no cumulative student loan calculation in payroll, and no extension of an annual threshold to cover 53 weeks. If the extra period pay crosses the period threshold, a deduction is taken. If it does not, no deduction is taken for that period, whatever total pay for the year may be.</p>
        <p className={bodyClass}>The 2026/27 thresholds are Plan 1 at £26,900 a year, Plan 2 at £29,385, Plan 4 at £33,795, Plan 5 at £25,000 and the Postgraduate Loan at £21,000. Payroll uses period equivalents. For weekly pay those are £517.30 for Plan 1, £565.09 for Plan 2, £649.90 for Plan 4, £480.76 for Plan 5 and £403.84 for a Postgraduate Loan. Fortnightly thresholds are the annual amount divided by 26 and four-weekly thresholds are the annual amount divided by 13. A worker can have a student loan plan and a Postgraduate Loan deducted at the same time, in which case both period calculations run on the same extra period pay.</p>
        <p className={bodyClass}>On £600 a week, the week 53 student loan deduction depends entirely on the plan. Plan 2 takes 9% of £600 less £565.09, which is £3.14, rounded down to £3. Plan 5 takes 9% of £600 less £480.76, which is £10.73, rounded down to £10. A Postgraduate Loan takes 6% of £600 less £403.84, which is £11.76, rounded down to £11. Plan 4 takes nothing on £600 a week, because the weekly threshold of £649.90 has not been crossed. Those differences are why a general statement that week 53 has a student loan deduction is not enough. The plan and the period pay decide the amount, and the calculator works it from both.</p>
        <p className={bodyClass}>One student loan point is worth separating from Income Tax. Payroll deductions are based on each period, so a worker with uneven pay can have deductions taken in high periods even if total income for the year ends below the annual threshold. In that situation a refund can be claimed from the Student Loans Company after the year ends, under its rules. That is a different mechanism from the week 53 Income Tax shortfall. The extra payday does not create a student loan underpayment to be collected later. It simply creates one more period in which the normal period test is applied, and the deduction, if any, reduces the loan balance in the usual way.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Week 54 and week 56 worked figures
        </h2>
        <p className={bodyClass}>Fortnightly pay reported as week 54 and four-weekly pay reported as week 56 follow the same rules with longer periods. Take fortnightly pay of £1,200 on code 1257L, category A, no student loan. Free pay for two weeks is £483.84. Taxable pay is £716.16, rounded down to £716, and tax at 20% is £143.20. Employee National Insurance uses the fortnightly primary threshold of £484, so 8% of £716 is £57.28. Take-home pay for the week 54 period is £999.52. Employer National Insurance uses the fortnightly secondary threshold of £192, so 15% of £1,008 is £151.20. If that worker had 27 fortnightly paydays in the year at £1,200, gross pay for the year would be £32,400, and the same annual comparison would show a shortfall from two extra weeks of free pay rather than one.</p>
        <p className={bodyClass}>Four-weekly pay of £2,400 on the same code and category gives a larger single period. Free pay for four weeks is £967.68. Taxable pay is £1,432.32, rounded down to £1,432, and tax at 20% is £286.40. Employee National Insurance uses the four-weekly primary threshold of £968, so 8% of £1,432 is £114.56. Take-home pay for the week 56 period is £1,999.04. Employer National Insurance uses the four-weekly secondary threshold of £384, so 15% of £2,016 is £302.40. A 14th four-weekly payday carries four extra weeks of free pay into the year, so the possible shortfall afterwards is correspondingly larger than for a weekly worker on equivalent pay. That is a reason for four-weekly paid workers in a 14 payday year to check the estimate rather than assume the weekly figure applies to them.</p>
        <p className={bodyClass}>Monthly paid workers sometimes ask whether a long month or a five week month creates the same effect. It does not. Tax months run from the sixth of one month to the fifth of the next, month 12 always ends on 5 April, and there are always 12 of them. A monthly payday on 5 April 2027 is still month 12. The week 53 rules exist only because weekly, fortnightly and four-weekly cycles are counted in sevens from 6 April and the year does not divide exactly into sevens. If you are paid monthly, your final payslip of 2026/27 needs no week 53 check, although a change in pay date around the year end can still move a payment between tax years and is worth checking on its own terms.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          When the next week 53 falls
        </h2>
        <p className={bodyClass}>After 2026/27, the next extra payday arrives quickly, because 2027/28 is a leap tax year containing 29 February 2028. That tax year runs from Tuesday 6 April 2027 to Wednesday 5 April 2028, a total of 366 days. The leftover days at the end are Tuesday 4 April 2028 and Wednesday 5 April 2028, and both are treated as tax week 53. Weekly paydays on a Tuesday or a Wednesday therefore give 53 paydays in 2027/28, with the extra payday reported as week 53. Fortnightly and four-weekly cycles landing on either of those days give week 54 or week 56 in the same way.</p>
        <p className={bodyClass}>That back to back pattern is a useful check on any general claim about week 53 being rare. For a given weekday it may be several years between extra paydays, but across a workforce with different paydays, some group is affected in many years. An employer with Monday weekly pay in 2026/27 and Tuesday or Wednesday weekly pay in another part of the business could face an extra run in two successive tax years. Planning payroll calendars year by year, rather than copying last year&apos;s run count, avoids a missing or duplicated final run.</p>
        <p className={bodyClass}>The calculator is built for 2026/27 figures in this draft. Rates and thresholds change each tax year, and student loan thresholds in particular are reset from 6 April. A result for 2027/28 must use that year&apos;s Personal Allowance, bands, National Insurance thresholds and student loan thresholds once confirmed, not carry 2026/27 figures forward. The calendar method carries forward. The money figures must be rechecked against GOV.UK for the year in question before they are relied on.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          How weekly pay is calculated in a normal week
        </h2>
        <p className={bodyClass}>Understanding the extra payday is easier with the normal weekly calculation in view. Start with gross pay for the week, before deductions. Take off any pension contribution that is deducted before tax under the scheme rules, because that part is not taxable pay for the week, although National Insurance treatment depends on the pension arrangement and salary sacrifice is different again. The remaining taxable pay is compared with free pay from the tax code. On a cumulative code, payroll does that comparison on year to date totals and deducts tax due to date less tax already paid. On a week 1 code, and on the week 53 payment itself, payroll does it for the single period. Taxable pay is rounded down to the whole pound, then the bands for one week are applied. In England, Wales and Northern Ireland for 2026/27 the basic rate is 20%, the higher rate is 40% above the higher rate threshold and the additional rate is 45% above the additional rate threshold, with the Personal Allowance reduced for income over £100,000.</p>
        <p className={bodyClass}>National Insurance is then worked out on the week&apos;s earnings against the weekly thresholds for the employee&apos;s category letter, using the exact percentage method. Student loan deductions are worked out on the week&apos;s pay against the weekly threshold for the plan and rounded down to the whole pound. Pension contributions, attachment orders and other deductions are applied under their own rules and priority order. What remains is net pay. The week 53 calculation changes only the Income Tax step, by using one period of free pay and bands for that payment, and leaves the National Insurance and student loan steps on their normal per period basis. That single change explains both the familiar looking extra payslip and the small shortfall that can follow.</p>
        <p className={bodyClass}>Scotland and Wales need a separate note. Scottish Income Tax bands and rates differ, and a Scottish tax code begins with S. Welsh rates are set separately and a Welsh code begins with C, although in 2026/27 the Welsh rates align with the rest of the United Kingdom rates used in this guide. National Insurance and student loan thresholds do not change with an S or C prefix. A calculator result must state which nation&apos;s bands it used. The worked examples here use England, Wales and Northern Ireland bands, and a Scottish taxpayer should not use those tax figures for a week 53 payment without Scottish bands applied to the same one-period method.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Checking your own final payslip
        </h2>
        <p className={bodyClass}>Start with the tax week number. A weekly extra payday should show week 53, a fortnightly extra payday week 54 and a four-weekly extra payday week 56. Check that gross pay for the period is the amount the contract requires for that period, especially if salary is spread over the number of paydays in the year. Check the tax code shown. It should be the code HMRC issued, without a new week 1 or month 1 marker added only because of the extra payment. Then compare Income Tax with the one-period method. On the standard code at basic rate, tax on the extra weekly payment will usually look like tax in a normal week on the same gross pay. A much larger deduction, close to tax on the full amount with no free pay, suggests the cumulative position was forced into week 53 instead of the CWG2 method, and that is worth querying with payroll promptly, while the year can still be corrected through payroll.</p>
        <p className={bodyClass}>Check National Insurance against the period thresholds and category letter, and any student loan deduction against the period threshold for the plan, rounded down to the whole pound. Check year to date gross pay and tax against the count of paydays. In a 53 payday year, year to date gross pay should include all 53 payments with pay dates in the tax year. If a payment was made early for a bank holiday, check which tax year the reported pay date placed it in. Keep the final payslip and the P60. The P60 totals are what HMRC uses in its reconciliation, and they are the figures needed to check a P800 calculation if one arrives.</p>
        <p className={bodyClass}>Employers should check the payroll calendar before the year end, confirm which cycles land on 5 April 2027, and make sure the software numbers the extra run as week 53, 54 or 56 on the Full Payment Submission. They should also brief affected staff in advance. A short note explaining that there are 53 paydays in the year, that tax on the last one is worked out on a one week basis under HMRC rules, and that a small underpayment may be collected through a later tax code prevents most queries. CWG2 is explicit that an employee advised of an underpayment afterwards should be told payroll has not made an error. Giving that explanation before the event is better than giving it after a P800 arrives.</p>
        <p className={bodyClass}>This calculator is an estimate based on the figures entered and the 2026/27 rules stated on the page. It does not replace payroll software, a payslip or advice on a personal tax position, and it cannot see other income, benefits, a second job, a code change during the year or pension arrangements that change taxable pay. Where the result and a payslip differ, the working lines show which input to check first. Gross pay for the period, tax code and its basis, category letter and student loan plan account for nearly every difference in a week 53 calculation.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Methodology and sources
        </h2>
        <p className={bodyClass}>Sources, checked 13 December 2026: HMRC CWG2, the employer further guide to PAYE and National Insurance contributions, section 1.13 on payments made in week 53; HMRC internal manuals PAYE70015 and EIM42420 on week 53, week 54 and week 56 and the clawback of extra allowances; GOV.UK rates and thresholds for employers 2026 to 2027 for National Insurance and student loan thresholds. Competitor week 53 pages were read for gaps, not copied: one was employer-cost led with no employee take-home result, the other gave no student loan deduction, no week 54 or 56 worked figures and no employer cost.</p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Frequently asked questions
        </h2>
        <div className="space-y-4">
          {FAQS.map((f) => (
            <div key={f.question} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm">
              <h3 className="text-base font-semibold text-slate-900 dark:text-slate-50">{f.question}</h3>
              <p className="mt-1 max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">{f.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <RelatedCalculators href="/week-53-payroll-calculator" />
      <ShareButtons />
      <ReviewCard />
      <SubscribeBox />
    </div>
  );
}
