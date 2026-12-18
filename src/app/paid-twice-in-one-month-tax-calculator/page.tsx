import type { Metadata } from "next";
import { pageMetadata } from "@/utils/metadata";
import Link from "next/link";
import PaidTwiceTaxCalculator from "@/components/PaidTwiceTaxCalculator";
import { AppConfig } from "@/utils/AppConfig";
import SubscribeBox from "@/components/SubscribeBox";
import ReviewCard from "@/components/ReviewCard";
import ShareButtons from "@/components/ShareButtons";
import RelatedCalculators from "@/components/RelatedCalculators";

export const metadata: Metadata = pageMetadata(
  "/paid-twice-in-one-month-tax-calculator",
  "Paid Twice in One Month Tax Calculator UK | Spike and Refund",
  "Two wages in one tax month? Work out the Income Tax spike, the lower tax or refund expected on the next payment, and the permanent National Insurance and student loan effects.",
);

const bodyClass =
  "max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300";
const linkClass =
  "font-semibold text-brand-700 dark:text-brand-300 underline decoration-brand-300 underline-offset-2 hover:text-brand-800 dark:hover:text-brand-300";

const FAQS: { question: string; answer: string }[] = [
  {
    question: "How to calculate twice a month pay?",
    answer:
      "Divide the annual salary by 24 to get gross pay for each semi-monthly payment. Then remember that Income Tax allowance and bands are monthly or annual, not doubled because there are two payments. A \u00a336,000 salary paid twice a month is \u00a31,500 each time before deductions. Across the month it is still \u00a33,000 of gross pay, with one month of Personal Allowance and one month of basic-rate band covering both payments together. National Insurance and student loan treatment depends on the earnings period payroll uses, so check whether each payment is treated separately or the month is combined.",
  },
  {
    question: "How to calculate tax for one month?",
    answer:
      "For a normal cumulative code, do not tax the month in isolation if you have year-to-date figures. Add the month taxable pay to pay since 6 April, subtract free pay built up to that tax month, apply the tax bands built up to that tax month, then subtract tax already paid. On 1257L with steady \u00a33,000 monthly pay and no pension, a normal month in the worked example takes about \u00a3390.40 of Income Tax. A single-month estimate using one month of allowance gives a similar figure only when pay has been steady and the code is standard.",
  },
  {
    question: "How much tax will I pay on my paycheck?",
    answer:
      "It depends on gross pay, tax code, tax month, pay and tax already recorded this year, pension type, country bands and whether the code is cumulative or Month 1. In the \u00a33,000-a-month example, normal Income Tax is \u00a3390.40, National Insurance is \u00a3156.16 on a monthly period basis, and Plan 2 student loan repayment is \u00a349 if that plan applies. In a double \u00a36,000 tax month, Income Tax rises to \u00a3990.40 in the example, National Insurance is \u00a3287.50 combined, and Plan 2 repayment is \u00a3319. Your paycheck may differ if any input differs.",
  },
  {
    question: "Do I pay 40% tax on second job in UK?",
    answer:
      "Not automatically. A second job is often put on BR, which taxes that job at 20% with no Personal Allowance, because the allowance is used in the main job. It is put on D0 at 40% when HMRC expects total income to exceed the higher-rate threshold, which is \u00a350,270 in 2026/27 for England, Wales and Northern Ireland with a standard allowance. The question is total income across jobs and the code HMRC issues, not simply the existence of a second job.",
  },
  {
    question: "What happens if I am paid twice in one month?",
    answer:
      "Payroll may combine the wages in one tax period, tax the combined amount through cumulative PAYE, and take a larger deduction that month. If the second wage was early rather than extra and you are on a cumulative code, the next payment usually takes less tax or includes a refund. National Insurance and student loan deductions are period-based and may not reverse. Universal Credit may count both wages in one assessment period unless the monthly-pay reallocation applies.",
  },
  {
    question: "How does tax work if I am paid twice in one month?",
    answer:
      "Income Tax looks at the running total since 6 April. The double month pushes pay ahead of the allowance and bands built up so far, so tax due to date jumps. Later payments let allowance and bands catch up, so the deduction falls. On a Week 1 or Month 1 code, each period is taxed alone and that catch-up does not happen inside payroll. Two separate employers each run their own calculation, which can overtax the combined month until HMRC or the year-end check reconciles it.",
  },
  {
    question: "Will I get a refund after a double-pay month?",
    answer:
      "On a cumulative code with the same employer and a later payment in the same tax year, the refund usually appears inside payroll as lower tax or a negative tax figure rather than as a separate HMRC payment. In the \u00a34,500 example the next normal payslip carries a \u00a3295.47 refund element. If there is no later payment, if the double month is at year end, or if two employers were involved, the correction may wait for a revised code, a P45 used by a new employer, or a P800 after 5 April.",
  },
  {
    question: "Why did my double wage show 40% tax when my salary is under \u00a350,270?",
    answer:
      "It may not have done. In the \u00a33,000-a-month example the double month extra tax is exactly 20% of the second wage, because cumulative pay remains inside the cumulative basic-rate band. If 40% did appear on a salary normally below the threshold, check for a Month 1 basis annualising the double month, a D0 code on a second job, a reduced tax code, benefits, or cumulative pay running ahead of the band early in the tax year. The payslip code and tax month usually explain it.",
  },
  {
    question: "Does National Insurance get refunded next month like tax?",
    answer:
      "For a normal employee, no. National Insurance is charged period by period. Combining two \u00a3900 wages into one \u00a31,800 period can create \u00a360.16 of National Insurance where two separate months would have created none, and the empty month does not repay it. Combining larger wages can save National Insurance because more pay falls above the upper earnings limit at 2%. Directors are different because their National Insurance uses an annual earnings period.",
  },
  {
    question: "Why did my student loan deduction jump so much?",
    answer:
      "Because the period threshold was used once on the combined wage instead of twice on two wages. On Plan 2, two \u00a33,000 months repay \u00a349 each. One \u00a36,000 month repays \u00a3319. The extra \u00a3221 reduces the loan balance and is not automatically returned when Income Tax normalises. If your annual income ends below your plan threshold, ask the Student Loans Company whether a refund is due and keep your P60 and payslips as evidence.",
  },
  {
    question: "I was paid early for Christmas. Will Universal Credit stop?",
    answer:
      "It can fall or stop for one assessment period if two monthly wages are counted together and none are counted in the next period. For monthly pay where the payday moved, DWP guidance says the award will usually be adjusted automatically to the usual amount, and employers should report the normal payday on the Full Payment Submission when paying early. Check your statement anyway. If both wages were counted in one period, message your journal with the pay dates and payslips and ask for one payment to be treated in a different assessment period.",
  },
  {
    question: "I am paid every four weeks. Why is one month always difficult?",
    answer:
      "Four-weekly pay gives 13 paydays in a year. Universal Credit has 12 monthly assessment periods, so once a year two four-weekly paydays fall in one assessment period. That period counts double net earnings with one work allowance, so Universal Credit falls or stops, then rises when only one payday is counted again. Unlike a moved monthly payday, four-weekly pay is not reallocated. Map the double period in advance and keep part of the double wage back for the following month.",
  },
  {
    question: "My employer paid me twice by mistake. Is the second payment mine?",
    answer:
      "Do not assume so. A clear duplicate wage is normally recoverable by the employer, and payroll may reverse it or deduct it from later pay while correcting tax reporting. Contact payroll in writing, keep the payslips and bank evidence, and do not spend the money until the employer confirms the position. If recovery from later pay would cause hardship, ask about a repayment schedule rather than ignoring the overpayment.",
  },
  {
    question: "Is it illegal to keep overpaid wages in the UK?",
    answer:
      "Keeping money you know was paid by mistake is not a windfall you can safely spend. A duplicate wage remains the employer's money and they can recover it, including by deduction from later pay where the contract allows or by a civil claim. Deliberately hiding a clear duplicate can also become a conduct issue at work. The safe route is to tell payroll in writing as soon as you spot it, keep the money aside, and agree repayment in instalments if a single deduction would cause hardship. Our salary overpayment repayment calculator works out a fair instalment plan.",
  },
  {
    question: "Can my employer take back a duplicate payment without my consent?",
    answer:
      "For a genuine overpayment of wages, yes in most cases: the Employment Rights Act 1996 allows deductions to recover an overpayment of wages without the written consent normally needed for other deductions, provided the amount is correct. That does not give payroll a blank cheque — the deduction must match the overpayment, you should be told in advance, and taking the whole amount from one payslip when it leaves you unable to meet essential bills is poor practice you can challenge. Ask for the calculation in writing and propose instalments if needed.",
  },
  {
    question: "When should I contact HMRC instead of payroll?",
    answer:
      "Contact payroll first about pay dates, tax periods, year-to-date figures and whether a correction is expected next payment. Contact HMRC, or use the Personal Tax Account or app, when the tax code itself is wrong, an old employment is still shown as current, your allowance is split incorrectly, or the tax year has ended and a P800 or Simple Assessment does not match your P60. Payroll generally must apply the code HMRC issues, so payroll cannot fix a wrong code by choosing another one.",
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
  name: "Paid Twice in One Month Tax Calculator UK",
  url: `${AppConfig.siteUrl}/paid-twice-in-one-month-tax-calculator`,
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
          Paid Twice in One Month Tax Calculator
        </h1>
        <p className={bodyClass}>Use this paid twice in one month tax calculator UK page when two wages land close together and the tax line looks wrong. It separates three things that are often lumped together as double tax. First, it works out the Income Tax spike in the double-pay month and the lower tax or refund expected on the next payment if you are on a cumulative tax code. Second, it checks National Insurance and student loan repayments, which for most employees are worked out on each pay period and do not automatically correct themselves. Third, it warns you about Universal Credit, which uses its own monthly assessment period and can fall sharply when two paydays are counted together even if your tax later normalises.</p>
        <p className={bodyClass}>The short answer is that two paydays do not usually double your tax bill for the year. They can double the gross pay in one payslip, and payroll may take much more tax from that payslip than you are used to. What happens next depends on why the two payments arrived, whether they fall in the same tax period, what tax code you are on, and whether the second payment is extra money or simply next month money arriving early. A worker paid £3,000 a month who receives £6,000 in one tax month may see £990.40 of Income Tax instead of the usual £390.40, then only £180.60 on the next normal payment after an empty month. A worker paid £4,500 a month who receives £9,000 in one tax month may see £2,552.47 of tax, then a £295.47 refund element inside the next normal payslip. Those figures are worked examples, not promises, and the calculator exists because your own year-to-date pay and tax decide which pattern you are in.</p>
        <p className={bodyClass}>
          PayrollCalc — UK Payroll Calculators — is a free library of UK pay, tax and pension
          calculators published by Muhammad Tauseef. This paid twice in one month tax calculator exists because general explanations say tax usually corrects itself but cannot say by how much on your payslip: that depends on your pay, your tax month, your code basis and what happens next.
        </p>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          By Muhammad Tauseef, CEO, PayrollCalc · Rules checked 13 December 2026 against GOV.UK tax code guidance and 2026/27 rates and thresholds for employers.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          What happens if payroll pays me twice?
        </h2>
        <p className={bodyClass}>
          If payroll pays you twice in the UK, three things happen. First,
          the combined wage is taxed in one tax period, so Income Tax
          spikes on that payslip — on a cumulative code it usually corrects
          itself on the next payment as lower tax or a refund. Second,
          National Insurance and student loan deductions are worked out per
          pay period and do not automatically reverse. Third, if the second
          payment was a duplicate made by mistake, it is not yours to keep:
          tell payroll in writing, keep the money aside, and agree how it
          is repaid — our{" "}
          <Link href="/salary-overpayment-repayment-calculator" className={linkClass}>
            salary overpayment repayment calculator
          </Link>{" "}
          works out instalments, and the calculator below shows the tax
          spike and refund on your own figures.
        </p>
      </section>

      <PaidTwiceTaxCalculator />

      <p className="max-w-2xl text-sm leading-relaxed text-slate-500 dark:text-slate-400">
        No email, no sign-up: this calculator runs entirely in your browser and nothing you enter
        leaves the page. Related calculations: <Link href="/take-home-pay-calculator" className={linkClass}>take-home pay calculator</Link> for a normal month comparison; <Link href="/payslip-calculator" className={linkClass}>payslip calculator</Link> to check each payslip line by line; <Link href="/monthly-salary-calculator" className={linkClass}>monthly salary calculator</Link> for monthly pay worked out in full; <Link href="/hmrc-tax-code-checker" className={linkClass}>tax code checker</Link> to check what your code means; <Link href="/second-job-tax-calculator" className={linkClass}>second job tax calculator</Link> where two employers are involved; <Link href="/student-loan-repayment-calculator" className={linkClass}>student loan repayment calculator</Link> for the loan threshold effect.
      </p>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          First, work out which paid twice problem you have
        </h2>
        <p className={bodyClass}>People use the same words for at least six different payroll events, and each one is taxed differently. The first event is a timing shift. Your employer pays December wages early for Christmas, a bank holiday moves payday, or a late timesheet is processed with the next one, so two monthly wages fall in one tax month and the following tax month has no wage. Your annual pay has not risen. Only the dates have moved. This is the classic case where cumulative PAYE spikes and then normalises. A payday fixed on the 31st creates a smaller version of the same calendar squeeze every February, as our <Link href="/blog/paid-on-31st-what-happens-in-february" className={linkClass}>paid on the 31st guide</Link> explains.</p>
        <p className={bodyClass}>The second event is extra money. Backpay, a bonus, overtime, a leaving payment or a correction for underpaid hours arrives on top of a normal wage. Here annual pay really has risen, so some of the extra tax may stay. The calculator still shows the spike, but it should not tell you to expect a full refund next month if next month returns to normal and the extra money remains part of your annual income. Cumulative PAYE will spread the allowance and bands correctly across the year, yet tax on genuinely extra income is still tax due.</p>
        <p className={bodyClass}>The third event is two paydays in one calendar month that are not in the same tax period. Tax months run from the 6th of one month to the 5th of the next. A payday on 4 December and another on 31 December feel like two December wages, but they sit in different tax months. Four-weekly pay creates a similar effect because 13 four-weekly paydays fall across 12 calendar months, so once a year a calendar month contains two paydays even though each payday has its own four-weekly period. In that case each payslip may be taxed quite normally for its own period, and the shock is budgeting and Universal Credit rather than a PAYE spike.</p>
        <p className={bodyClass}>The fourth event is two employers paying in the same month. You leave one job, start another, and final pay from the old employer lands in the same month as first pay from the new employer. Each employer runs its own payroll. Your Personal Allowance normally sits with one job, while the other job may be on BR, D0 or an emergency code until HMRC sorts the records out. This is one of the common reasons GOV.UK gives for paying too much tax in a year, alongside a wrong tax code and starting a pension or benefit. The correction may come through a revised code, through the new employer if a P45 is used correctly, or after the tax year through a P800 calculation.</p>
        <p className={bodyClass}>The fifth event is regular twice-a-month pay. Some employers pay half the monthly salary twice a month. That is not the same as being paid twice by accident. The annual salary is divided by 24 payments, but the monthly tax allowance and bands are not doubled. Payroll still has to account for the month as a whole. If you are trying to work out a semi-monthly payslip, start from the annual salary, divide gross pay by 24 for each payment, and remember that one month of Personal Allowance has to cover both payments together.</p>
        <p className={bodyClass}>The sixth event is a duplicate payment that should not have been made at all. If your employer paid the same wage twice in error, the issue is repayment of wages, not a tax planning opportunity. Payroll may reverse the payment, recover it from later pay, or correct the reporting to HMRC. Do not spend a clear duplicate until payroll confirms whether it is yours. Tax deducted on a payment that is later recovered also has to be corrected through payroll records, which is another reason to speak to the employer before contacting HMRC.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          How cumulative PAYE creates the spike and the correction
        </h2>
        <p className={bodyClass}>PAYE is the system employers use to collect Income Tax and National Insurance before pay reaches you. For Income Tax, the normal method is cumulative. GOV.UK describes it simply: usually your tax is worked out based on your total income so far in that tax year. Payroll keeps running totals of pay and tax since 6 April. Each payday it adds the new gross taxable pay to the running total, works out how much free pay you have built up by that tax month, applies the tax bands built up by that tax month, calculates the total tax due so far, and deducts only the difference between that total and the tax already taken.</p>
        <p className={bodyClass}>That method is why a double month looks harsh and then repairs itself. In the double month, your running total of pay jumps two months forward, but your free pay and basic-rate band have only moved one month forward. Payroll therefore treats you, for that moment, as if you are earning at a faster annual rate. More of your pay sits above the free pay built up so far, and for higher earners more of it sits above the basic-rate band built up so far. The deduction is large because it is catching the running total up to the tax due on pay received early.</p>
        <p className={bodyClass}>In the next payment, the running total of pay moves by only one normal wage, while free pay and bands move forward again. If there was an empty month in between, free pay and bands have moved forward twice since the double payment while pay has moved once. Tax due to date can fall, or rise by much less than usual. Payroll then deducts a small amount or adds a refund. A negative tax figure on a payslip is not a mistake by itself. It is the cumulative system returning tax that was taken early once the calendar catches up with the pay.</p>
        <p className={bodyClass}>The £3,000 example shows the gentle version. The double month takes £990.40 instead of £390.40. The extra £600 is 20% of the second £3,000 wage. No higher-rate tax appears because cumulative taxable pay is still inside the cumulative basic-rate band. After an empty month and a normal payment, tax falls to £180.60. Across the double month, the empty month and the next normal month, total tax is £1,171.00, exactly the same as three normal months. The pain was timing and cash flow, not a higher annual bill.</p>
        <p className={bodyClass}>The £4,500 example shows the sharper version. Normal annual pay of £54,000 is already above the £50,270 higher-rate threshold, so each normal month already contains some 40% tax. When £9,000 lands in one tax month, cumulative pay runs far ahead of the cumulative basic-rate band and the payslip takes £2,552.47. When normal pay resumes after an empty month, cumulative tax due is lower than tax already paid, so the payslip carries a £295.47 refund element. Again the three-month total matches three normal months. Seeing 40% on part of a double wage does not prove that your annual income has permanently crossed into a new band. It may only prove that pay arrived before the band had time to build up.</p>
        <p className={bodyClass}>There are limits to the correction. If the double payment happens in tax month 12, there is no next payment in the same tax year from that employer to carry the refund. If you leave the job after the double month, the correction depends on the P45, the next employer, or HMRC after the year end. If the second payment was extra income rather than early income, only the timing part reverses. If your tax code changes at the same time, the next payslip reflects both the cumulative correction and the new code. The calculator therefore asks what happens next instead of assuming a normal wage always follows.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Emergency codes, BR and second jobs
        </h2>
        <p className={bodyClass}>A cumulative correction needs a cumulative code. If your code ends W1, M1, X or NONCUM, payroll is using the emergency or non-cumulative basis. GOV.UK says tax is then worked out on what you are paid in that week or month only, as if you were paid that amount every week or month of the year. A double wage on a Month 1 basis is taxed as one very large month with one month of allowance and one month of bands, and earlier months are ignored. The next normal wage is also taxed on its own. There is no automatic refund of the double-month excess inside the next payslip while that basis remains in place.</p>
        <p className={bodyClass}>Emergency codes often appear when a new employer does not have a P45 or HMRC does not yet have the full picture. They are meant to be temporary, but temporary can still cover the exact month when two wages arrive. Check the code printed on the payslip before you blame the double payday alone. If the code is wrong, the employer generally cannot simply choose a nicer code. HMRC issues the code, the employer applies it, and corrections flow once HMRC updates the record. Your Personal Tax Account or the HMRC app can show the code HMRC holds and the employments it knows about. A closed job still shown as current can split your allowance or keep a second job on a flat-rate code longer than it should.</p>
        <p className={bodyClass}>BR means all pay from that job is taxed at the basic rate, currently 20%, with no Personal Allowance in that payroll. D0 means all pay from that job is taxed at the higher rate, currently 40% in England, Wales and Northern Ireland. Neither code automatically means a second job is taxed at 40%. If your main job uses your Personal Allowance and your total income stays within the basic-rate band, a second job on BR is taxed at 20% from the first pound in that job. If HMRC expects your total income to exceed the higher-rate threshold, the second job may be put on D0 so that 40% is collected there. The rate follows your total income and the code HMRC issues, not the mere fact that a job is second.</p>
        <p className={bodyClass}>Two employers in one month also break the neat single-payroll correction. The old employer does not know what the new employer paid, and the new employer may not yet know the final pay and tax from the old job. Each payroll can be internally correct while the combined result overtaxes you for the month. That is why final pay overlapping first pay is a known overpayment pattern. Keep both payslips, the P45 if one is issued, and the P60 at year end. If the year has ended and HMRC sends a P800 showing a refund, follow the claim instructions on that letter rather than paying a third party to claim money HMRC already says is yours.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          National Insurance does not follow the tax correction
        </h2>
        <p className={bodyClass}>National Insurance is the part many paid-twice explanations miss. For a normal employee, Class 1 National Insurance is charged on earnings in each earnings period against that period thresholds. It is not cumulative in the way Income Tax is. In 2026/27, monthly category A thresholds are £1,048 primary threshold and £4,189 upper earnings limit. You pay 8% on the slice between them and 2% above the upper earnings limit. If two monthly wages are combined into one monthly earnings period, you get those thresholds once for the combined amount. If the same wages fall in two separate periods, you get them twice.</p>
        <p className={bodyClass}>Whether combining helps or hurts depends on pay level. At lower pay, losing one primary threshold can cost money. Suppose each wage is £900. In two separate months, neither wage reaches £1,048, so employee National Insurance is £0 in both months. Combined into £1,800 in one period, National Insurance is 8% of £752, which is £60.16, and the empty next month does not give it back. That is a real permanent cost of combining, even though Income Tax may later normalise. At £3,000 a month the effect reverses. Two separate months cost £312.32 in National Insurance, while one combined £6,000 period costs £287.50, saving £24.82 because a larger slice is charged at 2% above the upper earnings limit. At £4,500 a month the saving grows to £167.50. A calculator that only shows Income Tax would call the double month fully corrected. A complete calculator shows that National Insurance may have permanently changed in either direction.</p>
        <p className={bodyClass}>Directors are the exception that proves the period rule. A company director has an annual earnings period for National Insurance, so timing salary or a bonus inside the year does not change the annual National Insurance in the same way. Payroll may use the standard annual method through the year or the alternative method with a correction in the final payment. If you are a director, do not use the normal employee National Insurance comparison without flagging director status. The same caution applies to unusual National Insurance letters, apprentices, under-21s, veterans and other categories where employer rates or thresholds differ, even when the employee deduction looks familiar.</p>
        <p className={bodyClass}>Pension type also matters. A net-pay pension contribution reduces taxable pay for Income Tax but does not reduce National Insurance pay. Salary sacrifice reduces both taxable pay and National Insurance pay because the salary itself is lower. Relief-at-source pension contributions are taken after tax in payroll and basic-rate relief is added by the pension provider. Two wages in one month may also mean two pension contributions in one month, which can soften the Income Tax spike under net-pay or salary sacrifice while changing take-home pay in a way that looks like extra tax if you only read the net figure. The calculator separates pension from tax so the spike is not misread.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Student loan repayments use the threshold once
        </h2>
        <p className={bodyClass}>Student loan repayments through PAYE are also worked out per pay period. You repay 9% of pay above your plan threshold for Plan 1, Plan 2, Plan 4 and Plan 5, and 6% above the threshold for a Postgraduate Loan. In 2026/27 the annual thresholds are £26,900 for Plan 1, £29,385 for Plan 2, £33,795 for Plan 4, £25,000 for Plan 5 and £21,000 for a Postgraduate Loan. Payroll converts the annual threshold into a weekly or monthly figure, applies it to that period pay, and rounds the deduction down to the nearest pound.</p>
        <p className={bodyClass}>Combining two wages into one period therefore uses the threshold once instead of twice. On Plan 2 at £3,000 a month, two separate months repay £49 each, £98 in total. One combined £6,000 month repays £319. The extra £221 is not a tax penalty and it is not refunded automatically when Income Tax normalises. It is a larger loan repayment that reduces the balance. For some borrowers that is harmless or even useful. For someone close to write-off, close to clearing the balance, or budgeting tightly in the double month, it is still cash gone from that payslip and it should be shown separately.</p>
        <p className={bodyClass}>The opposite pattern can happen with two jobs. Each employer applies the student loan threshold to the pay it pays, without adding the other job. Two part-time jobs can each sit below the monthly threshold and produce no repayment, even if combined annual income exceeds the annual threshold. That is a feature of per-employer, per-period deduction, not a calculator error. If annual income ends below the threshold but a bonus or double month triggered repayments, ask the Student Loans Company about a refund rather than assuming payroll will reverse it. Keep the P60 and payslips, because the question turns on annual income and amounts deducted.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Universal Credit counts the assessment period, not the tax month
        </h2>
        <p className={bodyClass}>Universal Credit can turn a harmless tax timing shift into a serious budgeting problem. Universal Credit is assessed in monthly assessment periods that start on the date the claim began. Earnings counted are generally the net earnings reported through HMRC Real Time Information for that assessment period. If two monthly wages are reported in one assessment period and none in the next, the first period can produce much lower Universal Credit or none at all, while the next period produces a higher award because no wages are counted. The total over two periods may not match two normal periods, because only one work allowance is applied in the double period and because Universal Credit cannot fall below zero.</p>
        <p className={bodyClass}>A simple illustration shows the work allowance effect. Take net earnings of £2,000 in each of two assessment periods and a work allowance of £427, the 2026/27 figure where Universal Credit includes housing costs in the sources checked. In each normal period, earnings above the work allowance are £1,573. At the 55p taper, the reduction is £865.15 per period, or £1,730.30 across two periods, assuming Universal Credit stays payable. If both wages are counted in one period, earnings are £4,000, earnings above one work allowance are £3,573, and the reduction is £1,965.15. The difference is £234.85, which is 55% of the lost second work allowance. If the double period takes the award to nil, the arithmetic changes again, and very high earnings can raise surplus earnings questions. The tax calculator must not pretend to calculate the full award from gross pay alone.</p>
        <p className={bodyClass}>Pay frequency decides whether DWP will move a wage. If you are paid monthly and your payday moves for a weekend, bank holiday or Christmas early pay, DWP guidance says Universal Credit will usually be adjusted automatically so you receive the usual amount, and the regulations allow one of two monthly payments reported in the same assessment period to be treated as belonging to a different period to maintain a regular pattern. Usually is not always. Check the statement, compare the earnings used with your payslips and pay dates, and message the journal promptly if both wages have been counted together. Employers paying early for Christmas should report the normal or contractual payday on the Full Payment Submission, not simply the early date money left the bank, precisely so benefits and tax records are not distorted.</p>
        <p className={bodyClass}>Four-weekly pay is different. Thirteen four-weekly paydays across twelve assessment periods mean one assessment period each year contains two paydays. Weekly pay produces five paydays in an assessment period four times a year, and fortnightly pay produces three paydays twice a year. Those extra-payday periods are built into the pattern and are not reallocated like a moved monthly payday. The practical defence is to map paydays against assessment periods for the year ahead, identify the double period before it arrives, and keep money back from the double wage for the low Universal Credit month that follows. If a nil award closes or threatens the claim, get welfare-rights advice before assuming you must reclaim from scratch, because entitlement can restart in some circumstances when earnings fall.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          How to check your own payslip in ten minutes
        </h2>
        <p className={bodyClass}>Start with dates, not amounts. Write down the two payday dates, the tax month shown on each payslip, and whether there is one combined payslip or two separate payslips. Convert calendar dates into tax months running from the 6th to the 5th. Many arguments with payroll end here, because two wages in one calendar month may be in two tax months, while two wages that feel a month apart may share one tax month after a payday move.</p>
        <p className={bodyClass}>Next, copy the year-to-date figures from the payslip before the double month: taxable pay to date and Income Tax to date. Add the double gross taxable pay. Apply free pay to date for the tax month and the basic-rate band to date. That gives tax due to date. Subtract tax already paid. The result should be close to the tax deducted in the double month, allowing for pension type, benefits, code changes and rounding. Then run the same calculation for the next expected payment. If tax due to date falls below tax already paid, expect a refund element. If it rises by less than your normal deduction, expect a small tax line.</p>
        <p className={bodyClass}>Then check the code. A code ending W1, M1, X or NONCUM explains the absence of a correction. BR explains tax from the first pound in that job. D0 explains 40% from the first pound in that job. A lower-than-expected number, such as a code well below 1257, means HMRC has reduced free pay for benefits, other income, tax owed or another adjustment. A K code adds to taxable pay instead of giving free pay, and the deduction in one period is capped at half of pre-tax pay. Do not compare a K-code double month with a standard-code example.</p>
        <p className={bodyClass}>After tax, check National Insurance as a period calculation. For monthly category A pay, ask whether the combined wage received one £1,048 primary threshold and one £4,189 upper earnings limit, or whether two periods each received them. Check the student loan line the same way, with one period threshold or two. Finally, if you claim Universal Credit, ignore the tax month for a moment and place both paydays inside your assessment periods. The statement dates, not the payslip month name, decide that part of the problem.</p>
        <p className={bodyClass}>If the figures still do not agree, contact payroll with the specific running totals rather than a general complaint about double tax. Ask which tax period each payment was reported in, what pay and tax year to date payroll held before the double month, what code and basis were applied, and whether the next payment is expected to carry a cumulative correction. If the code itself is wrong, update HMRC through the Personal Tax Account or app, or contact HMRC, because payroll must use the code issued. If the tax year has ended, check for a P800 or Simple Assessment and compare it with the P60 before claiming or paying anything.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          What this calculator does not do
        </h2>
        <p className={bodyClass}>This page estimates PAYE deductions for the situations described. It does not replace payroll software, HMRC records or advice on your own tax position. Scottish Income Tax bands differ and must be selected separately. Benefits in kind, payrolled benefits, car and fuel benefits, high income over £100,000 where the Personal Allowance tapers, marriage allowance transfers, blind person allowance, gift aid, pension annual allowance issues, child benefit charge, termination payments, statutory payments, attachment orders and student loan balance or write-off dates can all change the result. A double payment that crosses 5 April can split tax across two tax years. A payment reported late by an employer can land in a different period from the date money reached your bank. Universal Credit, Council Tax Reduction and other benefits have their own earnings rules and should be checked on their own statements.</p>
        <p className={bodyClass}>The value of the calculator is narrower and more useful than a general promise. It takes the two pay amounts, the tax month, your year-to-date position and the deductions that apply to you, and it shows the spike now, the normalisation next, and the parts that do not normalise at all. That is the answer needed before deciding whether to wait for the next payslip, contact payroll, update HMRC, message the Universal Credit journal, or set money aside for a low month.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Methodology and sources
        </h2>
        <p className={bodyClass}>Sources, checked 13 December 2026: GOV.UK tax code guidance, for cumulative tax and Week 1 or Month 1 emergency codes; GOV.UK rates and thresholds for employers 2026 to 2027, for the Personal Allowance, tax bands, National Insurance thresholds and student loan thresholds; GOV.UK and DWP Universal Credit guidance, for assessment periods and the moved monthly payday reallocation. Competitor guides were read for gaps, not copied: none combined the tax spike, the next-pay normalisation, National Insurance, student loan and Universal Credit in one personal result.</p>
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

      <RelatedCalculators href="/paid-twice-in-one-month-tax-calculator" />
      <ShareButtons />
      <ReviewCard />
      <SubscribeBox />
    </div>
  );
}
