import type { Metadata } from "next";
import { pageMetadata } from "@/utils/metadata";
import Link from "next/link";
import SalarySacrificeCarCalculator from "@/components/SalarySacrificeCarCalculator";
import {
  EV_BIK_BY_YEAR,
  calculateSalarySacrificeCar,
  loanMonthlyPayment,
} from "@/lib/salary-sacrifice-car";
import { AppConfig } from "@/utils/AppConfig";
import SubscribeBox from "@/components/SubscribeBox";
import ReviewCard from "@/components/ReviewCard";
import ShareButtons from "@/components/ShareButtons";
import RelatedCalculators from "@/components/RelatedCalculators";

export const metadata: Metadata = pageMetadata(
  "/salary-sacrifice-car-calculator",
  "Salary Sacrifice Car Calculator UK — True Net Monthly Cost",
  "Free salary sacrifice car calculator for UK employees: tax and National Insurance saved, benefit-in-kind tax added back, true net monthly cost vs a personal lease or car loan, and the minimum wage floor check.",
);

const gbp = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
});
const bodyClass =
  "max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300";
const linkClass =
  "font-semibold text-brand-700 dark:text-brand-300 underline decoration-brand-300 underline-offset-2 hover:text-brand-800 dark:hover:text-brand-300";
const tableWrapClass =
  "overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm";
const thClass = "px-4 py-2 font-semibold text-slate-700 dark:text-slate-300";
const tdClass = "px-4 py-2";

const EV_40K = calculateSalarySacrificeCar({
  grossSalary: 40000, monthlySacrifice: 400, p11dValue: 35000,
  bikPercent: 4, co2: 0, personalLeaseMonthly: 400, hoursPerWeek: 37.5,
});
const EV_60K = calculateSalarySacrificeCar({
  grossSalary: 60000, monthlySacrifice: 400, p11dValue: 35000,
  bikPercent: 4, co2: 0, personalLeaseMonthly: 400, hoursPerWeek: 37.5,
});
const PETROL_40K = calculateSalarySacrificeCar({
  grossSalary: 40000, monthlySacrifice: 400, p11dValue: 30000,
  bikPercent: 32, co2: 130, personalLeaseMonthly: 400, hoursPerWeek: 37.5,
});

// Three-year EV cost as BiK rises 4% → 5% → 7% (lease from 2026/27).
const EV_3YR_BIK_TAX = [4, 5, 7].reduce(
  (sum, bik) =>
    sum +
    calculateSalarySacrificeCar({
      grossSalary: 40000, monthlySacrifice: 400, p11dValue: 35000,
      bikPercent: bik, co2: 0, personalLeaseMonthly: 400, hoursPerWeek: 37.5,
    }).bikTaxAnnual,
  0,
);
const EV_3YR_TOTAL = EV_40K.takeHomeGivenUpAnnual * 3 + EV_3YR_BIK_TAX;

const LOAN_ROWS = [6.1, 9.2, 14].map((apr) => {
  const monthly = loanMonthlyPayment(15000, apr, 36);
  return { apr, monthly, total: monthly * 36, interest: monthly * 36 - 15000 };
});

const FAQS: { question: string; answer: string }[] = [
  {
    question: "Is an electric car salary sacrifice scheme worth it?",
    answer:
      "Usually yes if the gross quote is competitive, because you save Income Tax and employee National Insurance on the sacrificed salary and pay benefit-in-kind tax at only 4% of list price in 2026/27. On a £40,000 salary sacrificing £400 a month for a £35,000 electric car, the true net cost is about £311 a month — roughly £89 a month less than paying £400 from net pay. It stops being worth it when the scheme quote is inflated against personal lease prices, when you are a basic-rate taxpayer with a cheap car already, or when early-exit terms would hurt. Compare the net cost figure, not the headline saving.",
  },
  {
    question: "Why do higher-rate taxpayers save more on the same car?",
    answer:
      "Because the relief is worth your marginal rate. A basic-rate taxpayer saves 20% tax plus 8% National Insurance — 28p per £1 sacrificed. A higher-rate taxpayer saves 40% tax plus 2% National Insurance — 42p per £1 — although their benefit-in-kind tax is also charged at 40% instead of 20%. On the same £400-a-month electric car, the net cost is about £311 a month at a £40,000 salary and about £279 a month at £60,000. The structure genuinely favours higher earners; basic-rate drivers should check the numbers hardest and compare against keeping or buying a cheaper car.",
  },
  {
    question: "What happens if I leave my job during a salary sacrifice car lease?",
    answer:
      "This is the biggest risk in these schemes and it varies by employer and provider. Common outcomes are an early termination charge (often a few months of payments), having to keep paying until the lease ends, or the car being returned with condition and excess-mileage charges. Maternity, paternity, long-term sick leave and redundancy are handled differently again — some schemes pause payments, others do not. Read the early-exit clause before signing and ask what happens in each case in writing; the tax saving is small compared with a termination bill.",
  },
  {
    question: "Does a salary sacrifice car affect my pension, student loan or mortgage?",
    answer:
      "It can. Your contractual salary is lower, so pension contributions based on actual pay fall unless your employer uses a notional pre-sacrifice salary — ask which yours does, especially in defined-benefit schemes. Student loan repayments are worked out on post-sacrifice cash pay, so they fall slightly and the loan lasts longer. Mortgage lenders usually assess affordability on the reduced salary, which can cut the amount you can borrow. The same lower salary can affect statutory maternity or sick pay and redundancy calculations. None of this makes a scheme a bad deal by itself, but it belongs in the decision.",
  },
  {
    question: "Can I get a petrol or hybrid car on salary sacrifice?",
    answer:
      "You can, but the tax usually kills it. For cars over 75g/km CO2, the optional remuneration rules tax you on the higher of the salary given up and the benefit-in-kind value, and petrol benefit-in-kind rates run from about 21% to the 37% maximum of list price. A £30,000 petrol car at 130g/km (32% in 2026/27) on a £40,000 salary costs about £448 a month net for a £400 sacrifice — more than paying from net pay. Plug-in hybrids at 75g/km or less keep the advantage for now, but their rates jump to a flat 18% from April 2028.",
  },
  {
    question: "Do you own the car after salary sacrifice?",
    answer:
      "No. The car is leased through your employer scheme and normally handed back at the end of the term, although some schemes offer a purchase option at market value. You never build equity in the car during the lease.",
  },
  {
    question: "Is salary sacrifice car cheaper than leasing?",
    answer:
      "Usually yes for the same car, because the lease cost comes from gross salary and saves income tax and National Insurance, especially on an electric car with low Benefit in Kind tax. A personal lease can still win if the scheme pricing is poor, so compare net monthly cost.",
  },
  {
    question: "What is the downside of a salary sacrifice car?",
    answer:
      "Your contractual salary falls, which can affect pension contributions, mortgage affordability, statutory pay and life cover based on salary, and leaving your job early can trigger exit charges. You also do not own the car, and Benefit in Kind tax on electric cars rises over the coming years.",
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
  name: "Salary Sacrifice Car Calculator UK",
  url: `${AppConfig.siteUrl}/salary-sacrifice-car-calculator`,
  applicationCategory: "FinanceApplication",
  operatingSystem: "Any",
  browserRequirements: "Requires JavaScript",
  offers: { "@type": "Offer", price: "0", priceCurrency: "GBP" },
  publisher: { "@type": "Organization", name: AppConfig.name, url: AppConfig.siteUrl },
};

export default function SalarySacrificeCarCalculatorPage() {
  return (
    <div className="space-y-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppJsonLd) }} />

      <section className="space-y-3">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-4xl">
          Salary Sacrifice Car Calculator UK
        </h1>
        <p className={bodyClass}>
          Sacrificing £400 a month on a £40,000 salary for a £35,000
          electric car costs {gbp.format(EV_40K.netCostMonthly)} a month
          in take-home pay once benefit-in-kind tax is added back — a
          saving of {gbp.format(EV_40K.savingVsNetPayMonthly)} a month.
          This salary sacrifice car calculator shows that true net cost
          for UK employees, not the headline quote.
        </p>
        <p className={bodyClass}>
          PayrollCalc — UK Payroll Calculators — is a free library of UK
          pay, tax and pension calculators published by Muhammad
          Tauseef. This tool is the car companion to the pension{" "}
          <Link href="/salary-sacrifice-calculator" className={linkClass}>
            salary sacrifice calculator
          </Link>
          : same mechanism, different benefit, with the car tax charged
          honestly on top.
        </p>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          By Muhammad Tauseef, CEO, PayrollCalc · 2026/27 rates checked
          against GOV.UK/HMRC on 10 December 2026.
        </p>
      </section>

      <SalarySacrificeCarCalculator />

      <p className="max-w-2xl text-sm leading-relaxed text-slate-500 dark:text-slate-400">
        No email, no sign-up: this calculator runs entirely in your
        browser. England, Wales and Northern Ireland tax bands —
        Scotland has different income tax rates, so Scottish results
        will differ.
      </p>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          How does a salary sacrifice car actually save tax?
        </h2>
        <p className="max-w-2xl rounded-xl bg-slate-100 dark:bg-slate-800 px-4 py-3 font-mono text-sm text-slate-800 dark:text-slate-100">
          Net cost = take-home given up + benefit-in-kind tax
        </p>
        <p className={bodyClass}>
          Your contract is rewritten: gross salary falls by the
          sacrifice, your employer leases the car, and the sacrificed
          amount escapes Income Tax and employee National Insurance.
          In exchange the car is a taxable benefit, charged on its
          P11D list price multiplied by a percentage set by CO2
          emissions. The <Link href="/p11d-calculator" className={linkClass}>P11D calculator</Link>{" "}
          covers that benefit charge on its own; here it is run together
          with the sacrifice, which is the only way to see the real
          price. Check the salary side against the{" "}
          <Link href="/take-home-pay-calculator" className={linkClass}>take-home pay calculator</Link>{" "}
          and the <Link href="/income-tax-bands" className={linkClass}>income tax bands</Link>{" "}
          if you want to see which band your sacrifice comes out of.
        </p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Same £400/month sacrifice</th>
                <th className={thClass}>£40,000 salary, EV</th>
                <th className={thClass}>£60,000 salary, EV</th>
                <th className={thClass}>£40,000 salary, petrol</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <tr><td className={tdClass}>Income Tax saved</td><td className={tdClass}>{gbp.format(EV_40K.incomeTaxSaved)}/yr</td><td className={tdClass}>{gbp.format(EV_60K.incomeTaxSaved)}/yr</td><td className={tdClass}>{gbp.format(PETROL_40K.incomeTaxSaved)}/yr</td></tr>
              <tr><td className={tdClass}>Employee NI saved</td><td className={tdClass}>{gbp.format(EV_40K.employeeNiSaved)}/yr</td><td className={tdClass}>{gbp.format(EV_60K.employeeNiSaved)}/yr</td><td className={tdClass}>{gbp.format(PETROL_40K.employeeNiSaved)}/yr</td></tr>
              <tr><td className={tdClass}>Taxable benefit</td><td className={tdClass}>{gbp.format(EV_40K.taxableBenefit)}/yr</td><td className={tdClass}>{gbp.format(EV_60K.taxableBenefit)}/yr</td><td className={tdClass}>{gbp.format(PETROL_40K.taxableBenefit)}/yr</td></tr>
              <tr><td className={tdClass}>Benefit-in-kind tax</td><td className={tdClass}>{gbp.format(EV_40K.bikTaxAnnual)}/yr</td><td className={tdClass}>{gbp.format(EV_60K.bikTaxAnnual)}/yr</td><td className={tdClass}>{gbp.format(PETROL_40K.bikTaxAnnual)}/yr</td></tr>
              <tr><td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>True net cost</td><td className={tdClass}>{gbp.format(EV_40K.netCostMonthly)}/month</td><td className={tdClass}>{gbp.format(EV_60K.netCostMonthly)}/month</td><td className={tdClass}>{gbp.format(PETROL_40K.netCostMonthly)}/month</td></tr>
            </tbody>
          </table>
        </div>
        <p className={bodyClass}>
          Read the petrol column carefully: a £30,000 petrol car at
          130g/km carries a 32% benefit rate in 2026/27, and because it
          is over 75g/km the optional remuneration rules tax the higher
          of salary given up and benefit value. The result costs more
          than the £400 sacrificed. That 75g/km line is the whole reason
          schemes push electric cars — at or below it, tax is charged
          only on the small benefit value and the sacrifice saving
          survives. Directors weighing salary against dividends should
          also run the <Link href="/director-salary-calculator" className={linkClass}>director salary calculator</Link>{" "}
          and the <Link href="/employer-national-insurance-calculator" className={linkClass}>employer National Insurance calculator</Link>,
          because the employer saves 15% NI on sacrificed salary and
          pays Class 1A on the benefit instead.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          What happens to the cost as electric car tax rises?
        </h2>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Tax year</th>
                <th className={thClass}>Electric car BiK rate</th>
                <th className={thClass}>BiK tax on £35,000 car at 20%</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {EV_BIK_BY_YEAR.map((row) => (
                <tr key={row.taxYear}>
                  <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>{row.taxYear}</td>
                  <td className={tdClass}>{row.percent}% of list price</td>
                  <td className={tdClass}>{gbp.format(35000 * (row.percent / 100) * 0.2)}/yr</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={bodyClass}>
          A three-year lease starting in 2026/27 crosses three rates —
          4%, 5% then 7% — so the worked example above costs{" "}
          {gbp.format(EV_3YR_TOTAL)} in total over three years, not
          simply the first year multiplied by three. Plug-in hybrids
          face a cliff: their electric-range bands are abolished from
          April 2028 and every 1–50g/km car jumps to a flat 18% (19% in
          2029/30), which can more than double a hybrid&apos;s benefit
          tax mid-lease. Ask for the year-by-year figures before
          signing a four-year hybrid deal. Running costs matter too —
          the <Link href="/miles-per-gallon-calculator" className={linkClass}>miles per gallon calculator</Link>{" "}
          prices petrol and diesel per mile for comparison with home
          charging.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Salary sacrifice vs car loan — which costs less?
        </h2>
        <p className={bodyClass}>
          Most comparisons stop at personal leasing, but many drivers
          would otherwise take a car loan and buy — often a cheaper used
          car. The two routes are not identical: sacrifice normally
          bundles insurance, servicing and breakdown cover and leaves
          you with no car at the end, while a loan leaves you owning a
          car you can sell, but you pay insurance and maintenance
          yourself and carry the repair risk. In December 2026 the
          cheapest representative APRs for borrowing £7,500–£25,000 were
          around 6.1%, but that is a best-buy rate only about half of
          successful applicants receive; average car-loan APRs were
          materially higher, around 9.2% on November 2026 enquiry data.
          Treat both figures as illustrative, not a quote.
        </p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>£15,000 loan over 3 years</th>
                <th className={thClass}>Monthly payment</th>
                <th className={thClass}>Total repaid</th>
                <th className={thClass}>Interest</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {LOAN_ROWS.map((row) => (
                <tr key={row.apr}>
                  <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>{row.apr}% APR</td>
                  <td className={tdClass}>{gbp.format(row.monthly)}</td>
                  <td className={tdClass}>{gbp.format(row.total)}</td>
                  <td className={tdClass}>{gbp.format(row.interest)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={bodyClass}>
          Set that against the sacrifice example: {gbp.format(EV_3YR_TOTAL)}{" "}
          over three years for a new £35,000 electric car with the
          bundle included and nothing owned at the end, versus{" "}
          {gbp.format(LOAN_ROWS[1].total)} repaid on a £15,000 loan at
          9.2% APR for a used car you then own outright — plus insurance,
          servicing, tyres and any repairs, plus an upfront home charger
          if you go electric either way. For a higher-rate taxpayer who
          wants a new car anyway, sacrifice usually wins clearly. For a
          basic-rate taxpayer happy with a reliable used car, the loan
          route often wins despite the interest, because the car itself
          is so much cheaper. A subsidised 0% PCP deal can beat both —
          compare total payable over the term, never APR alone. And if
          you already own an old car outright, compare against its real
          running cost, not against a new-car payment: keeping it is
          frequently the cheapest option of all. If PCP is the route
          you are pricing, the{" "}
          <Link href="/personal-contract-purchase-calculator" className={linkClass}>
            personal contract purchase calculator
          </Link>{" "}
          models the deposit, monthly payments and balloon together —
          total to own, total if you hand the car back, excess-mileage
          charges and the hire-purchase comparison on the same figures.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          What else does salary sacrifice change?
        </h2>
        <p className={bodyClass}>
          The minimum wage floor is a hard limit: sacrifice must not
          take cash earnings below National Minimum Wage — £12.71 an
          hour for age 21+ in 2026/27, rising to an announced £13.21
          from April 2027 — which is why the calculator checks your
          hours; the <Link href="/minimum-wage-calculator" className={linkClass}>minimum wage calculator</Link>{" "}
          has the full rates. Lower contractual salary can also reduce
          pension contributions unless your employer uses notional pay,
          cut <Link href="/student-loan-repayment-calculator" className={linkClass}>student loan repayments</Link>{" "}
          slightly, restore Personal Allowance in the £100,000–£125,140
          taper (see the <Link href="/adjusted-net-income-calculator" className={linkClass}>adjusted net income calculator</Link>),
          reduce the <Link href="/child-benefit-calculator" className={linkClass}>Child Benefit charge</Link>{" "}
          between £60,000 and £80,000, and lower the salary a mortgage
          lender will assess. What is included in the monthly figure —
          insurance, servicing, tyres, breakdown, a charger — and what
          is not — charging, excess mileage, damage — decides whether
          two quotes are comparable at all, so get the bundle in
          writing.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Who can get a salary sacrifice car — and who else can drive it?
        </h2>
        <p className={bodyClass}>
          Only employees whose employer runs a scheme. You cannot set
          one up yourself, and the self-employed have no employer to
          sacrifice salary to, so the first question is whether your
          employer offers it at all — if not, asking HR is the only
          route in. Employers set their own eligibility on top of the
          tax rules: a permanent contract, probation completed or a
          minimum length of service are common conditions, the choice
          of cars may be restricted, and terms usually run 24 to 48
          months with an agreed annual mileage. Choose that mileage
          honestly, because changing it mid-lease can cost money and
          exceeding it is charged per mile at the end. You must also
          meet the insurer&apos;s eligibility — age limits, licence
          points and past claims can all rule a driver out or raise
          the excess — and cash pay after the sacrifice and any other
          salary sacrifice deductions must stay above the minimum
          wage floor described above.
        </p>
        <p className={bodyClass}>
          A spouse or partner can normally be added as a named driver,
          often at no extra cost on a fleet policy, but nobody who is
          not named may drive the car, and additional drivers are
          usually covered for social and commuting use rather than
          their own business travel. Adding a driver does not change
          the tax: benefit-in-kind tax is charged once, on you as the
          employee. Two insurance details catch people out. The
          policy excess after a claim, plus fines and excess-mileage
          charges, are not in the monthly sacrifice and are usually
          recovered from net pay. And because the cover is a fleet
          policy rather than a personal one, you may not build up a
          personal no-claims bonus during the lease, and an existing
          bonus can lapse if you go two years without your own policy
          — ask the provider for a claim-history letter when you
          leave, which many insurers accept as proof of claim-free
          driving.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          What happens at the end of a salary sacrifice car lease?
        </h2>
        <p className={bodyClass}>
          In most schemes you hand the car back. It is collected and
          inspected against the industry fair wear and tear standard:
          light marks from normal use are accepted, but damage beyond
          that — kerbed wheels, dents, deep scratches, stained
          upholstery — is charged, as are excess miles over your
          contract total, missing keys, charging cables or service
          records, and servicing that was not done to schedule. There
          is normally no refund if you drive fewer miles than agreed,
          so an over-generous mileage allowance is money given away.
          Charges are typically invoiced to your employer and
          recovered from you, often through payroll, so check how
          yours handles them before collection day rather than after.
        </p>
        <p className={bodyClass}>
          Your options are usually to return the car and order a
          replacement under a new agreement, return it and leave the
          scheme, or sometimes extend for a few months by agreement.
          Buying the car at the end is not a standard right — some
          providers will quote a purchase price on request and others
          will not sell it at all, so never sign assuming you can
          keep it. When the agreement ends your gross salary returns
          to its full contractual level, although take-home pay rises
          by less than the sacrifice because the restored pay is
          taxed, and benefit-in-kind tax stops from the day the car
          is no longer available to you. Check your tax code is
          updated, because a code still carrying the car benefit
          will over-tax you until it is corrected.
        </p>
      </section>

<section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          The 60% tax trap — when salary sacrifice saves the most
        </h2>
        <p className={bodyClass}>
          Between £100,000 and £125,140 of income, your personal allowance is withdrawn at £1 for every £2 earned, which creates an effective 60% income tax rate on that slice. Salary sacrifice that brings your income back to £100,000 is therefore the most tax-efficient sacrifice most employees can make. Worked example: on a £110,000 salary, sacrificing £10,000 a year for a car restores £5,000 of personal allowance, saving £4,000 of higher-rate tax on the sacrifice itself plus £2,000 of tax on the restored allowance — £6,000 of income tax, plus £200 of National Insurance at the 2% main rate above the upper earnings limit. That is £6,200 saved on a £10,000 sacrifice before Benefit in Kind tax on the car is counted.
        </p>
        <p className={bodyClass}>
          The same maths applies to pension salary sacrifice: £200 a month into a pension while you are in the trap saves £120 of income tax and £4 of National Insurance, so £200 lands in the pension for about £76 of take-home pay given up. Above £125,140 the allowance is already gone and the marginal saving falls back to 45% tax plus 2% National Insurance; below £100,000 it is the usual 40% or 20% plus National Insurance shown in the calculator above. Check your adjusted net income, not just your headline salary, before deciding how much to sacrifice — our <Link href="/take-home-pay-calculator" className={linkClass}>take-home pay calculator</Link> shows where your pay sits.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Methodology and limitations
        </h2>
        <p className={bodyClass}>
          The calculator runs the full 2026/27 take-home calculation
          before and after sacrifice (England, Wales and Northern
          Ireland), then adds benefit-in-kind tax as the extra Income
          Tax from the taxable benefit on top of reduced salary,
          capturing band edges and the Personal Allowance taper. BiK
          percentages, the 75g/km optional remuneration rule, minimum
          wage floor and employer NI/Class 1A rates were verified
          against GOV.UK/HMRC on 10 December 2026. It does not model
          pension contribution changes, student loan or Child Benefit
          amounts, Scottish tax, fuel or charging costs, excess-mileage
          or early-termination charges, or employer NI pass-through —
          some employers share their NI saving, which would improve
          your figure. This is a comparison tool, not financial advice.
        </p>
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

      <RelatedCalculators href="/salary-sacrifice-car-calculator" />
      <ShareButtons />
      <ReviewCard />
      <SubscribeBox />
    </div>
  );
}
