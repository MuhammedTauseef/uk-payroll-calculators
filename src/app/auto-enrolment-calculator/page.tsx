import type { Metadata } from "next";
import { pageMetadata } from "@/utils/metadata";
import Link from "next/link";
import AutoEnrolmentCalculator from "@/components/AutoEnrolmentCalculator";
import { AppConfig } from "@/utils/AppConfig";
import SubscribeBox from "@/components/SubscribeBox";
import ReviewCard from "@/components/ReviewCard";
import ShareButtons from "@/components/ShareButtons";
import RelatedCalculators from "@/components/RelatedCalculators";

export const metadata: Metadata = pageMetadata(
  "/auto-enrolment-calculator",
  "Auto Enrolment Calculator 2026/27: Employer & Employee Pension Contributions",
  "Work out auto-enrolment pension contributions for 2026/27: 8% of qualifying earnings (£6,240–£50,270), at least 3% from your employer. Check eligibility, opt-in, opt-out and tax relief in one place.",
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
    "question": "What is the minimum auto-enrolment contribution in 2026/27?",
    "answer": "8% of qualifying earnings in total, with at least 3% from the employer and 5% from the employee including tax relief. Qualifying earnings in 2026/27 are pay between £6,240 and £50,270 a year."
  },
  {
    "question": "How much pension do I pay on £30,000?",
    "answer": "At the minimum, qualifying earnings are £23,760, so you pay £1,188.00 a year (£99.00 a month) into the pension, costing £950.40 a year (£79.20 a month) from take-home pay under relief at source. Your employer adds at least £712.80 a year."
  },
  {
    "question": "Who gets automatically enrolled?",
    "answer": "Workers who usually work in the UK, are aged 22 to State Pension age, earn over £10,000 a year (£833 a month, £192 a week) with that employer, and are not already in a qualifying scheme. Enrolment can be postponed by up to three months with written notice."
  },
  {
    "question": "Can I join if I earn less than £10,000?",
    "answer": "Yes. If you earn between £6,240 and £10,000 (or are 16–21, or State Pension age to 74, earning over £10,000) you can opt in and your employer must contribute. If you earn £6,240 or less you can ask to join, but the employer does not have to pay in."
  },
  {
    "question": "Is 8% taken from my whole salary?",
    "answer": "No. The 8% applies to qualifying earnings, the slice between £6,240 and £50,270. On £30,000 the minimum total is £1,900.80 a year, which is 6.34% of salary. Some schemes use basic or total pay under certification instead, which produces higher amounts."
  },
  {
    "question": "What is the difference between relief at source and net pay?",
    "answer": "Relief at source takes 80% of your contribution from taxed pay and the provider claims 20% relief, which you get even if you pay no Income Tax. Net pay deducts the gross contribution before tax, giving relief at your marginal rate automatically, but no payroll relief if you earn below the Personal Allowance. For a basic-rate taxpayer on £30,000 both cost £950.40 a year at the minimum."
  },
  {
    "question": "Can I opt out of auto enrolment?",
    "answer": "Yes. Opt out within one month of enrolment for a full refund of contributions; after that, deductions stop but money already paid in usually stays in the pension. Your employer must re-enrol you roughly every three years if you remain eligible, and must not encourage you to opt out."
  },
  {
    "question": "What happens if I have two jobs?",
    "answer": "Each employer assesses you separately on what they pay you. Two £9,000 jobs trigger no automatic enrolment despite £18,000 combined pay, but you can opt in to each and receive employer contributions on qualifying earnings in both."
  },
  {
    "question": "How much does auto enrolment cost an employer?",
    "answer": "At the minimum, 3% of each eligible worker's qualifying earnings: £712.80 a year for an employee on £30,000, £1,320.90 at £50,270 and above. Employer pension contributions do not attract employer National Insurance."
  },
  {
    "question": "Does salary sacrifice change the minimum?",
    "answer": "The pension still receives the same minimum total, but you save employee National Insurance as well as Income Tax, and your employer saves employer National Insurance. Sacrificing the £1,188.00 minimum on £30,000 costs £855.36 a year from take-home pay instead of £950.40, provided pay stays at or above the minimum wage."
  },
  {
    "question": "How is auto enrolment pension calculated?",
    "answer": "Take the slice of pay between £6,240 and £50,270 a year — your qualifying earnings — and apply 8% for the minimum total, at least 3% from the employer and 5% from you including tax relief. On £30,000, qualifying earnings are £23,760, so the minimum total is £1,900.80 a year. Some schemes certify on basic or total pay from the first pound instead, which gives higher amounts."
  },
  {
    "question": "What are qualifying earnings?",
    "answer": "Qualifying earnings are the slice of pay between £6,240 and £50,270 a year (£520 to £4,189 a month) on which minimum auto-enrolment contributions are worked out. They include salary or wages, overtime, bonuses, commission and statutory sick and family pay, in the period they are paid. Pay below £6,240 and above £50,270 does not count towards the statutory minimum."
  },
  {
    "question": "When does auto enrolment start for new employees?",
    "answer": "From the day you first meet the eligibility rules — aged 22 to State Pension age and earning over £10,000 a year with that employer — unless your employer uses postponement. Postponement can delay enrolment by up to three months, but the employer must write to you within six weeks with the end date, and you can ask to join during the delay."
  },
  {
    "question": "How much is auto enrolment per month?",
    "answer": "At the minimum on a £30,000 salary (£2,500 a month), £158.40 a month goes into the pension: £59.40 from the employer (3% of qualifying earnings) and £99.00 from you (5% including tax relief), costing £79.20 from take-home pay under relief at source. Monthly qualifying earnings are pay between £520 and £4,189, so the monthly amount rises and falls with pay in that band."
  },
  {
    "question": "Is auto enrolment compulsory for employers?",
    "answer": "Yes. Every employer must assess staff each pay period, automatically enrol eligible workers (aged 22 to State Pension age, earning over £10,000 a year), pay at least 3% of qualifying earnings, and re-enrol those who opt out roughly every three years. Employees may opt out, but the employer must not encourage or induce them to, and The Pensions Regulator can issue compliance and penalty notices for failures."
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
  name: "Auto Enrolment Calculator UK",
  url: `${AppConfig.siteUrl}/auto-enrolment-calculator`,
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
          Auto enrolment calculator 2026/27
        </h1>
        {/* Answer-first intro. */}
        <p className={bodyClass}>In 2026/27 the minimum workplace pension contribution under automatic enrolment is <strong>8% of qualifying earnings</strong> — pay between <strong>£6,240 and £50,270</strong> a year — with <strong>at least 3% from your employer</strong> and <strong>5% from you including tax relief</strong>. You must be automatically enrolled if you are aged 22 to State Pension age, usually work in the UK, and earn over <strong>£10,000</strong> a year with that employer. On a £30,000 salary, qualifying earnings are £23,760, so the minimum is £712.80 a year from your employer and £1,188.00 from you (£950.40 from take-home pay after basic-rate tax relief), £1,900.80 a year into the pension in total.</p>
        <p className={bodyClass}>PayrollCalc — UK Payroll Calculators — is a free library of UK pay, tax and pension calculators published by Muhammad Tauseef. This calculator serves both sides of automatic enrolment: employees checking how much comes off their pay and how much the employer adds, and employers checking who must be enrolled and what the minimum costs. It shows the statutory percentage and the effective percentage of full salary side by side, because confusing the two is the most common auto-enrolment misunderstanding. To see the pension inside a full payslip, the <Link href="/salary-after-tax-30000" className={linkClass}>£30,000 salary after tax page</Link> works the same minimum through tax and National Insurance.</p>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          By Muhammad Tauseef, CEO, PayrollCalc · Thresholds checked 12 December 2026 against The Pensions Regulator automatic enrolment earnings thresholds 2026–2027, GOV.UK workplace pensions guidance and MoneyHelper. Tax year 6 April 2026 to 5 April 2027.
        </p>
      </section>

      <AutoEnrolmentCalculator />

      <p className="max-w-2xl text-sm leading-relaxed text-slate-500 dark:text-slate-400">
        No email, no sign-up: this calculator runs entirely in your browser. Enter pay and age for an eligibility verdict and the minimum contributions, or raise either percentage to model a scheme that pays more.
      </p>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">Auto enrolment contributions: the short answer</h2>
        <p className={bodyClass}>Automatic enrolment is the law that puts eligible workers into a workplace pension without them having to ask, and requires the employer to pay into it as well. For the 2026/27 tax year (6 April 2026 to 5 April 2027) the minimum total contribution is <strong>8% of qualifying earnings</strong>, of which your employer must pay <strong>at least 3%</strong> and you pay the remaining <strong>5% including tax relief</strong> — in practice 4% from your pay plus 1% added by the government for a basic-rate taxpayer. Qualifying earnings are the slice of pay between <strong>£6,240 and £50,270</strong> a year. The earnings trigger for being enrolled automatically is <strong>£10,000</strong> a year, and the age range is <strong>22 to State Pension age</strong>. All three thresholds are unchanged for 2026/27.</p>
        <p className={bodyClass}>The single most common misunderstanding is in that first sentence, so it is worth stating plainly: 8% is not 8% of your salary. It is 8% of the slice between £6,240 and £50,270. On a £30,000 salary the slice — your qualifying earnings — is £23,760, so the minimum going into the pension is £1,900.80 a year, which is 6.34% of the full salary, not 8%. Your employer's 3% is £712.80 a year, which is 2.38% of salary. Anyone who checks a payslip expecting 8% of gross pay will think they are being underpaid; anyone who budgets employer costs at 3% of gross payroll will overstate the minimum. The calculator above shows both the statutory percentage and the effective percentage of full salary, for exactly this reason.</p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead><tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
              <th className={thClass}>Salary</th>
              <th className={thClass}>Qualifying earnings</th>
              <th className={thClass}>Employer 3% a year</th>
              <th className={thClass}>Employee 5% a year</th>
              <th className={thClass}>Total 8% a year</th>
              <th className={thClass}>Total as % of salary</th>
            </tr></thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>£10,000</td>
                <td className={tdClass}>£3,760</td>
                <td className={tdClass}>£112.80</td>
                <td className={tdClass}>£188.00</td>
                <td className={tdClass}>£300.80</td>
                <td className={tdClass}>3.01%</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>£15,000</td>
                <td className={tdClass}>£8,760</td>
                <td className={tdClass}>£262.80</td>
                <td className={tdClass}>£438.00</td>
                <td className={tdClass}>£700.80</td>
                <td className={tdClass}>4.67%</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>£20,000</td>
                <td className={tdClass}>£13,760</td>
                <td className={tdClass}>£412.80</td>
                <td className={tdClass}>£688.00</td>
                <td className={tdClass}>£1,100.80</td>
                <td className={tdClass}>5.50%</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>£25,000</td>
                <td className={tdClass}>£18,760</td>
                <td className={tdClass}>£562.80</td>
                <td className={tdClass}>£938.00</td>
                <td className={tdClass}>£1,500.80</td>
                <td className={tdClass}>6.00%</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>£30,000</td>
                <td className={tdClass}>£23,760</td>
                <td className={tdClass}>£712.80</td>
                <td className={tdClass}>£1,188.00</td>
                <td className={tdClass}>£1,900.80</td>
                <td className={tdClass}>6.34%</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>£40,000</td>
                <td className={tdClass}>£33,760</td>
                <td className={tdClass}>£1,012.80</td>
                <td className={tdClass}>£1,688.00</td>
                <td className={tdClass}>£2,700.80</td>
                <td className={tdClass}>6.75%</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>£50,270</td>
                <td className={tdClass}>£44,030</td>
                <td className={tdClass}>£1,320.90</td>
                <td className={tdClass}>£2,201.50</td>
                <td className={tdClass}>£3,522.40</td>
                <td className={tdClass}>7.01%</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>£60,000</td>
                <td className={tdClass}>£44,030 (capped)</td>
                <td className={tdClass}>£1,320.90</td>
                <td className={tdClass}>£2,201.50</td>
                <td className={tdClass}>£3,522.40</td>
                <td className={tdClass}>5.87%</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>£80,000</td>
                <td className={tdClass}>£44,030 (capped)</td>
                <td className={tdClass}>£1,320.90</td>
                <td className={tdClass}>£2,201.50</td>
                <td className={tdClass}>£3,522.40</td>
                <td className={tdClass}>4.40%</td>
              </tr>
            </tbody></table></div>
        <p className={bodyClass}>Two patterns in that table matter. First, the minimum stops rising at £50,270: someone on £80,000 has the same qualifying earnings (£44,030) and the same minimum contribution (£3,522.40) as someone on £50,270, because pay above the upper level does not count. Second, the effective rate is lowest at the bottom: at £10,000 the whole minimum is only 3.01% of salary, because £6,240 of the £10,000 is outside the band. The frozen thresholds are the reason — the £10,000 trigger has been £10,000 for over a decade and the £6,240 lower level has not moved with earnings, so each year the band covers a slightly different share of a typical salary. If your employer contributes on full salary or basic pay instead, your figures will be higher than this table; the certification section below shows by how much.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">Who must be enrolled, who can opt in, and who can join</h2>
        <p className={bodyClass}>Eligibility is assessed by each employer separately, on what you earn with them, in each pay reference period. There are three categories, and the category decides your rights.</p>
        <p className={bodyClass}><strong>Eligible jobholders must be enrolled automatically.</strong> You are an eligible jobholder if you usually work in the UK, are aged from 22 up to State Pension age, earn more than £10,000 a year with that employer (more than £833 in a month, £192 in a week, or £768 in four weeks), and are not already in a qualifying pension scheme. Your employer must enrol you, start deductions, and pay their own contribution. They may use postponement — delaying enrolment by up to three months, for example for new starters or seasonal staff — but they must write to you within six weeks explaining the delay and the date it ends, and you can ask to join during postponement.</p>
        <p className={bodyClass}><strong>Non-eligible jobholders can opt in, and the employer must then contribute.</strong> This covers two groups: workers aged 16 to 74 earning between £6,240 and £10,000 a year, and workers aged 16 to 21 or State Pension age to 74 who earn over £10,000. If you opt in, your employer must put you into the scheme and pay at least the minimum employer contribution on your qualifying earnings. On £9,000 a year, qualifying earnings are £2,760, so opting in produces a minimum total of £220.80 a year — £82.80 from the employer and £138.00 from you including tax relief. Small, but the employer money is only available if you ask.</p>
        <p className={bodyClass}><strong>Entitled workers can join, but the employer need not contribute.</strong> If you are aged 16 to 74 and earn £6,240 a year or less with that employer, you can ask to join a pension scheme and your employer must arrange it, but they are not required to pay in. Many employers contribute anyway under their scheme rules; the law simply does not force them to at this level.</p>
        <p className={bodyClass}>Multiple jobs catch people out because each employer looks only at their own payroll. Two jobs paying £9,000 each give combined earnings of £18,000, yet neither employer has to enrol you automatically, because neither job crosses £10,000 on its own. If you opted in to both, qualifying earnings would be £2,760 in each job and the combined minimum would be £441.60 a year; in a single £18,000 job you would be enrolled automatically with qualifying earnings of £11,760 and a minimum total of £940.80 a year — more than double, from the same total pay. Variable pay works the same way period by period: a worker whose overtime pushes one month over £833 crosses the trigger for that period, and assessment follows the pay reference period, not an annual average. Self-employed people and sole directors with no other staff are outside automatic enrolment altogether. The calculator's age and pay-frequency inputs reproduce this assessment; for a full employer cost picture including National Insurance, see the <Link href="/employer-cost-calculator" className={linkClass}>employer cost calculator</Link> and <Link href="/employer-national-insurance-calculator" className={linkClass}>employer National Insurance calculator</Link>.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">How the contribution is calculated, step by step</h2>
        <p className={bodyClass}>Take an employee aged 30 earning £30,000, paid monthly, in a scheme using qualifying earnings at the legal minimum. Gross monthly pay is £2,500. The monthly lower level of qualifying earnings is £520 and the monthly upper level is £4,189, so monthly qualifying earnings are £2,500 − £520 = £1,980. The employee minimum is 5% of £1,980 = £99.00 a month going into the pension. The employer minimum is 3% of £1,980 = £59.40 a month. The total is £158.40 a month, £1,900.80 a year. Under relief at source, £79.20 of the employee's £99.00 is deducted from take-home pay and £19.80 arrives as tax relief claimed by the provider; the payslip pension line usually shows the £79.20, which is why the deduction looks like 4% rather than 5%.</p>
        <p className={bodyClass}>Qualifying earnings include more than basic salary: wages, overtime, bonuses, commission, statutory sick pay and statutory family pay all count as earnings for the band, in the period they are paid. A £2,000 bonus in one month therefore increases that month's qualifying earnings (up to the £4,189 monthly cap) and that month's contributions, even though the annual salary has not changed. This is also why two employees on the same salary can have different annual pension contributions if one earns regular overtime and the other does not, and why checking a single payslip against an annual table can mislead. Annual figures on this page assume steady pay; the calculator's monthly and weekly modes apply the period thresholds directly, using The Pensions Regulator's equivalents: lower level £120 a week / £520 a month, trigger £192 / £833, upper level £967 / £4,189.</p>
        <p className={bodyClass}>Employers may pay more than 3%, and many do — matching structures where the employer increases their contribution when the employee does are common. If the employer pays above the minimum, the employee share needed to reach an 8% total can be lower, provided the total and the employer minimum are both met. Employees can also pay above 5% voluntarily. The statutory figures are a floor, not a recommendation: 8% of qualifying earnings is widely regarded as a starting point rather than a sufficient retirement saving rate, and the calculator lets you raise either percentage to see the effect before asking payroll to change it.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">Tax relief: relief at source, net pay and salary sacrifice</h2>
        <p className={bodyClass}>The same £1,188.00 employee contribution on a £30,000 salary can cost three different amounts from take-home pay, depending on how tax relief is delivered. Understanding which method your scheme uses explains most payslip queries.</p>
        <p className={bodyClass}>Under <strong>relief at source</strong>, your contribution is taken from pay after Income Tax, at 80% of the gross amount, and the pension provider claims basic-rate relief (20%) from HMRC and adds it to your pot. You pay £950.40 a year, £237.60 of relief is added, and £1,188.00 lands in the pension. You get this relief even if you earn too little to pay Income Tax, which makes relief at source the better method for low earners. Higher-rate taxpayers get basic-rate relief automatically and must claim the extra through HMRC or Self Assessment.</p>
        <p className={bodyClass}>Under a <strong>net pay arrangement</strong>, the gross contribution is deducted before Income Tax is calculated, so you get relief at your highest marginal rate automatically with nothing to claim. On £30,000 the £1,188.00 deduction cuts Income Tax by £237.60, so the net cost is again £950.40 — identical to relief at source for a basic-rate taxpayer, with different payslip lines. The catch is at the bottom: if you earn below the £12,570 Personal Allowance and pay no Income Tax, there is no tax to relieve through payroll, so a net pay scheme gives you no relief at the point of deduction. HMRC now pays a top-up to affected low earners after the tax year, but the money arrives later and separately, whereas relief at source adds it to the pot straight away. If you earn under £12,570, asking your employer which method the scheme uses is genuinely worth money.</p>
        <p className={bodyClass}>Under <strong>salary sacrifice</strong>, you agree to reduce your contractual salary and your employer pays the amount into the pension as an employer contribution. Because that slice is no longer pay, you save Income Tax and employee National Insurance (8% between £12,570 and £50,270, 2% above), and your employer saves employer National Insurance at 15% on the sacrificed amount. Sacrificing the £1,188.00 minimum on £30,000 costs £855.36 a year from take-home pay — £95.04 a year less than relief at source for the same pension — and saves the employer £178.20 a year, some or all of which some employers add to the pension. Salary sacrifice must not take your pay below the National Minimum or Living Wage, it changes the salary figure used for things like mortgage applications and statutory payments, and it requires a contractual agreement rather than a simple payroll instruction. Our <Link href="/salary-sacrifice-calculator" className={linkClass}>salary sacrifice calculator</Link> models the saving at any salary, and the <Link href="/take-home-pay-calculator" className={linkClass}>take-home pay calculator</Link> shows the combined payslip effect. Pension tax relief is capped by the annual allowance — £60,000 for most people in 2026/27, or 100% of earnings if lower — which does not constrain minimum contributions at ordinary salaries but matters for large voluntary payments; see the <Link href="/tapered-annual-allowance-calculator" className={linkClass}>tapered annual allowance calculator</Link> if your income is over £200,000.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">Certification: when contributions are not on qualifying earnings</h2>
        <p className={bodyClass}>Not every scheme uses qualifying earnings. Because tracking the band for every worker in every period is administratively awkward, employers may instead certify that their scheme meets one of three alternative quality sets, each trading a wider definition of pensionable pay for a different percentage. Pensionable pay under certification must start from the first pound — there is no £6,240 deduction — which is why the percentages are not directly comparable with the 8% headline.</p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead><tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
              <th className={thClass}>Basis</th>
              <th className={thClass}>Pensionable pay</th>
              <th className={thClass}>Minimum total</th>
              <th className={thClass}>Minimum employer</th>
              <th className={thClass}>Total on £30,000</th>
              <th className={thClass}>Employer on £30,000</th>
            </tr></thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Qualifying earnings</td>
                <td className={tdClass}>£6,240–£50,270 slice (£23,760)</td>
                <td className={tdClass}>8%</td>
                <td className={tdClass}>3%</td>
                <td className={tdClass}>£1,900.80</td>
                <td className={tdClass}>£712.80</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Set 1</td>
                <td className={tdClass}>Basic pay (from £1)</td>
                <td className={tdClass}>9%</td>
                <td className={tdClass}>4%</td>
                <td className={tdClass}>£2,700.00</td>
                <td className={tdClass}>£1,200.00</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Set 2</td>
                <td className={tdClass}>Basic pay, at least 85% of total pay across the workforce</td>
                <td className={tdClass}>8%</td>
                <td className={tdClass}>3%</td>
                <td className={tdClass}>£2,400.00</td>
                <td className={tdClass}>£900.00</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Set 3</td>
                <td className={tdClass}>All earnings (from £1)</td>
                <td className={tdClass}>7%</td>
                <td className={tdClass}>3%</td>
                <td className={tdClass}>£2,100.00</td>
                <td className={tdClass}>£900.00</td>
              </tr>
            </tbody></table></div>
        <p className={bodyClass}>The comparison assumes basic pay equals total pay equals £30,000; where bonuses and overtime are large, the sets diverge because basic pay excludes them and total pay includes them. Even on the simplest case, every certification set puts more into the pension than the qualifying-earnings minimum at £30,000 — Set 3, the lowest, is £199.20 a year more, and Set 1 is £799.20 more. So if your scheme booklet says contributions are a percentage of basic or total pay, do not check it against the qualifying-earnings table and conclude something is wrong; check it against the set your employer has certified. Employers must certify periodically (typically at least every 18 months, and when the scheme or workforce changes) and keep the certificate. For employees, the practical question to ask payroll is one sentence: "Are my contributions on qualifying earnings, basic pay or total pay, and at what percentages?" The calculator's basis selector reproduces all four so the answer can be checked in seconds.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">Opting out, rejoining and re-enrolment</h2>
        <p className={bodyClass}>Enrolment is automatic, but staying in is your choice. If you opt out within one month of being enrolled (or of receiving the enrolment information, if later), contributions already deducted are refunded and you are treated as never having joined. If you leave after that first month, deductions stop going forward but money already paid in generally stays in the pension until you can access it, normally from age 55 rising to 57 in 2028. To opt out you get the form or process from the pension provider, not from your employer — a deliberate safeguard, because employers are forbidden from inducing staff to opt out, whether by offering cash instead, making it a condition of a job, or pressuring individuals. An employer who does so can be fined and named by The Pensions Regulator.</p>
        <p className={bodyClass}>The arithmetic of opting out deserves to be seen whole. At the £30,000 minimum under relief at source, opting out returns £79.20 a month (£950.40 a year) to take-home pay. It also switches off £59.40 a month of employer contribution and £19.80 a month of tax relief, so £158.40 a month (£1,900.80 a year) stops going into the pension. The exchange rate is £1 of take-home pay for £2 of pension, before any investment growth — which is why guidance for people who cannot afford the minimum usually starts with asking about lower contributions, debt advice or benefit checks rather than leaving altogether, and why the employer contribution is best thought of as part of pay that is only paid into a pension. That said, the calculator shows both sides without judgement: if high-interest debt or an emergency makes the £79.20 the priority, the figures above state exactly what the decision costs per year so it can be revisited.</p>
        <p className={bodyClass}>Opting out is not permanent. Roughly every three years your employer must re-enrol eligible workers who have opted out — the re-enrolment date sits in a window around the third anniversary of their duties start date — and complete a re-declaration of compliance. You can opt out again after each re-enrolment. You can also ask to rejoin at any time in writing; if you have opted in and out repeatedly within 12 months the employer may not have to accept you back immediately, but the three-yearly re-enrolment will still apply. Keep the enrolment letters: they state the scheme, the contribution levels and the opt-out deadline, and they are the first thing needed if contributions later look wrong.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">Employer duties, costs and common errors</h2>
        <p className={bodyClass}>For employers, the duties are: assess every worker each pay period; enrol eligible jobholders (postponement up to three months if used correctly, with written notice within six weeks); write to staff explaining their category and rights; deduct and pay over contributions on time — employee deductions must reach the scheme by the 22nd of the following month (19th if paying by cheque) under the usual payment deadlines; process opt-ins, joining requests and opt-outs within the required timescales; re-enrol and re-declare roughly every three years; and keep records, generally for six years (four years for opt-out notices). The Pensions Regulator enforces the duties and can issue compliance and penalty notices; persistent non-payment can lead to escalating fines. If contributions are deducted from pay but not paid into the scheme, that is treated particularly seriously.</p>
        <p className={bodyClass}>Budgeting the minimum is straightforward once the band is understood: employer cost is 3% of qualifying earnings per eligible worker, not 3% of payroll. For one employee on £30,000 that is £712.80 a year (£59.40 a month); for ten such employees, £7,128.00 a year, before any higher scheme promise. Employer pension contributions do not attract employer National Insurance, unlike salary, and salary sacrifice can reduce both employer and employee National Insurance further, as shown above. The <Link href="/employer-cost-calculator" className={linkClass}>employer cost calculator</Link> combines salary, employer National Insurance (15% above the £5,000 secondary threshold in 2026/27), pension and other on-costs into a total cost of employment.</p>
        <p className={bodyClass}>The errors that recur in practice are consistent. Mixing up the £10,000 trigger with the £6,240 lower level — using one figure for both jobs — either enrols people late or calculates contributions on the wrong slice. Applying percentages to full salary in a qualifying-earnings scheme over-deducts from employees. Forgetting that bonuses and overtime are qualifying earnings in the period paid under-deducts in busy months. Assessing annual salary instead of the pay reference period misses variable-pay staff who cross £833 in a single month. Using postponement without the written notice makes the delay non-compliant even if enrolment later happens. And treating an opt-out as permanent misses re-enrolment three years on. Each of these is checkable with the calculator's period modes and eligibility verdict before payroll runs, which is cheaper than correcting arrears with The Pensions Regulator involved. If an employer will not enrol you or contributions are missing, raise it with the employer first, then report concerns to The Pensions Regulator; the Pensions Ombudsman handles unresolved complaints about schemes. MoneyHelper offers free impartial guidance, and its workplace pension contribution calculator is a useful cross-check on the employee figures here.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">Worked examples at a glance</h2>
        <p className={bodyClass}><strong>Example 1 — part-time, £12,000, age 26.</strong> Over the £10,000 trigger and in the age range, so automatically enrolled. Qualifying earnings £5,760. Employee minimum £288.00 a year (£230.40 from pay under relief at source), employer £172.80, total £460.80 a year — 3.84% of salary. Because earnings are below the £12,570 Personal Allowance, relief at source still adds the 20% relief; a net pay scheme would not relieve through payroll.</p>
        <p className={bodyClass}><strong>Example 2 — £25,000, age 35, minimum contributions.</strong> Qualifying earnings £18,760. Employee £938.00 a year (£78.17 a month into the pot, £62.53 a month from pay under relief at source), employer £562.80 (£46.90 a month), total £1,500.80 a year. Opting out would return £750.40 a year to take-home pay and stop £1,500.80 going into the pension.</p>
        <p className={bodyClass}><strong>Example 3 — £45,000 with 5% employee and 5% employer on qualifying earnings.</strong> Qualifying earnings £38,760. Each side pays £1,938.00 a year, total £3,876.00 — £775.20 a year more than the £3,100.80 minimum total (8% of £38,760), because the employer has raised their share from 3% to 5%. Matched increases like this are the fastest way the pot grows without the employee bearing the whole cost.</p>
        <p className={bodyClass}><strong>Example 4 — £60,000 at the minimum.</strong> Qualifying earnings are capped at £44,030, so the minimum is identical to £50,270: employee £2,201.50, employer £1,320.90, total £3,522.40 a year. Above the cap, only voluntary or scheme-rule contributions above the minimum increase the pot, and higher-rate tax relief (40%) makes each £100 of gross contribution cost £60 from take-home pay under net pay, or £60 after claiming the extra relief under relief at source.</p>
        <p className={bodyClass}><strong>Example 5 — two jobs, £9,000 each, age 40.</strong> Neither job crosses the £10,000 trigger, so no automatic enrolment. Opting in to both gives combined qualifying earnings of £5,520 and a combined minimum total of £441.60 a year, including £165.60 of employer contributions that would otherwise be missed entirely. The same £18,000 in one job would be enrolled automatically with a £940.80 minimum total. If you work multiple part-time jobs, opting in is the action that unlocks the employer money.</p>
        <p className={bodyClass}>For retirement-income planning beyond contributions — what the pot might buy, drawdown and annuities — see the <Link href="/pension-drawdown-calculator" className={linkClass}>pension drawdown calculator</Link>, <Link href="/annuity-calculator" className={linkClass}>annuity calculator</Link>, our <Link href="/blog/pension-annuity-comparison-uk" className={linkClass}>pension annuity comparison guide</Link> and <Link href="/adjusted-net-income-calculator" className={linkClass}>adjusted net income calculator</Link>. This page calculates contributions and eligibility; it does not forecast investment returns or give financial advice, and contribution levels that are right for one person depend on debts, other savings and how long the money can stay invested. Rates and thresholds checked 12 December 2026; the Department for Work and Pensions reviews the thresholds each year and this page will be updated and re-dated when they change.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Methodology and limitations
        </h2>
        <p className={bodyClass}>The calculator annualises pay, then applies the 2026/27 automatic enrolment rules. Eligibility follows the three categories: eligible jobholders (22 to State Pension age, earning over the £10,000 trigger — £833 a month, £192 a week) must be enrolled; non-eligible jobholders (16 to 74 earning £6,240 to £10,000, or 16 to 21 and State Pension age to 74 earning over the trigger) can opt in with employer contributions; entitled workers (16 to 74 earning £6,240 or less) can join without a required employer contribution. Qualifying earnings are pay between £6,240 and £50,270, floored at £0; the minimum total is 8% of qualifying earnings with at least 3% from the employer. Certification bases charge from the first pound instead: Set 1 basic pay 9% total and 4% employer, Set 2 basic pay 8% and 3% where pensionable pay is at least 85% of total pay, Set 3 total pay 7% and 3%. Net cost follows the relief method: relief at source adds 20% basic-rate relief even for non-taxpayers (higher-rate relief is claimed from HMRC), net pay relieves at the marginal rate through payroll only, and salary sacrifice also saves employee National Insurance (8% to £50,270, 2% above) and employer National Insurance at 15%.</p>
        <p className={bodyClass}>Sources, checked 12 December 2026: The Pensions Regulator automatic enrolment earnings thresholds 2026–2027 (lower level £6,240, trigger £10,000, upper level £50,270, with weekly and monthly equivalents, unchanged from 2025/26); GOV.UK workplace pensions guidance and MoneyHelper for eligibility categories, postponement, opt-out and re-enrolment; certification set percentages from The Pensions Regulator and DWP guidance. Limitations: annual figures assume steady pay, while assessment and qualifying earnings run per pay reference period and include overtime, bonuses and commission in the period paid; basic pay is assumed to equal total pay in the certification comparison; State Pension age is taken from the age band selected; and the calculator shows contributions and eligibility, not investment returns or financial advice. The Department for Work and Pensions reviews the thresholds each year, and this page will be updated and re-dated when they change.</p>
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

      <RelatedCalculators href="/auto-enrolment-calculator" />
      <ShareButtons />
      <ReviewCard />
      <SubscribeBox />
    </div>
  );
}
