import type { Metadata } from "next";
import { pageMetadata } from "@/utils/metadata";
import Link from "next/link";
import ChildcareCalculator from "@/components/ChildcareCalculator";
import { calculateChildcare } from "@/lib/childcare";
import { AppConfig } from "@/utils/AppConfig";
import SubscribeBox from "@/components/SubscribeBox";
import ReviewCard from "@/components/ReviewCard";
import ShareButtons from "@/components/ShareButtons";
import RelatedCalculators from "@/components/RelatedCalculators";

export const metadata: Metadata = pageMetadata(
  "/childcare-calculator",
  "Tax-Free Childcare Calculator UK — Top-Up & Eligibility",
  "Free tax-free childcare calculator: work out your top-up — £2 for every £8, up to £2,000 a year per child (£4,000 if disabled) — plus the £100,000 check.",
);

const gbp = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
});

const example = calculateChildcare({
  children: [{ monthlyCost: 1000, disabled: false }],
  household: "couple",
  parent1Income: 35000,
  parent2Income: 30000,
  parentAgeBand: "21+",
});
const exampleChild = example.perChild[0];

const FAQS: { question: string; answer: string }[] = [
  {
    question: "How much does the government add in Tax-Free Childcare?",
    answer:
      "For every £8 you pay into your childcare account, the government adds £2 — it covers 20% of your bill. The top-up is capped at £500 per child every 3 months (£2,000 a year), or £1,000 every 3 months (£4,000 a year) for a disabled child.",
  },
  {
    question: "What is the £100,000 rule for Tax-Free Childcare?",
    answer:
      "Each parent's expected adjusted net income must be £100,000 or less. It is a cliff edge, not a taper: if either parent expects £100,001, the whole entitlement stops, and the 30 hours of free childcare usually goes with it. Pension contributions and salary sacrifice reduce adjusted net income, which is why a contribution in March can rescue a claim for the whole year.",
  },
  {
    question: "How much do I need to earn to qualify for Tax-Free Childcare?",
    answer:
      "Each parent must usually expect to earn at least the National Minimum Wage for 16 hours a week over the next 3 months — £2,643.68 per quarter for someone aged 21 or over at April 2026 rates. Exceptions apply, for example on parental leave, or if a parent cannot work and the other does.",
  },
  {
    question: "Can I get Tax-Free Childcare and Universal Credit together?",
    answer:
      "No. You cannot claim Tax-Free Childcare while you get Universal Credit (or the old childcare vouchers or Working Tax Credit). Universal Credit can cover up to 85% of childcare costs and suits many lower-income households better; Tax-Free Childcare usually wins once household income is too high for Universal Credit. Compare both before you switch, because leaving Universal Credit is not easily reversed.",
  },
  {
    question: "How does the £500 quarterly cap work over a full year?",
    answer:
      "The top-up is assessed in 3-month blocks, each capped at £500 per child — so four full blocks make the £2,000 yearly maximum (£1,000 a block and £4,000 a year for a disabled child). What matters is the total bill inside each block, not the monthly pattern, and cap one block does not use never rolls into the next: a £3,000 term-time bill in one block earns the full £500, while a block under £2,500 of bills leaves some allowance behind. The quarter-by-quarter tracker in the results above shows each of your four blocks separately.",
  },
  {
    question: "How do I work out how much to pay in?",
    answer:
      "Multiply your bill by 0.8 if you have full cap remaining: a £250 bill needs a £200 deposit and attracts £50. If you have already received some top-up this entitlement period, subtract that from your £500 (or £1,000) cap first — paying £2,500 into a quarter where you have already received £400 of top-up earns only £100 more, not £625.",
  },
  {
    question: "What happens if my bill is more than the top-up limit?",
    answer:
      "You pay the rest yourself. On a £3,000 quarterly bill with no top-up yet used, you deposit £2,500 and the government adds the £500 maximum. The unused part of the bill does not create extra cap next quarter, and above about £833 a month for a standard child your effective discount falls below 20%.",
  },
  {
    question: "My partner's bonus will take them over £100,000. Do we lose everything?",
    answer:
      "If either parent's expected adjusted net income exceeds £100,000 for the tax year, the household is ineligible — the whole top-up, not a tapered amount, and funded hours in England usually go too. Pension contributions and Gift Aid reduce adjusted net income, so the gross amount needed to return to £100,000 is simply the excess; whether contributing is right for you depends on pension allowances and cash flow, and HMRC decides on your declaration.",
  },
  {
    question: "I am on maternity leave or sick leave. Am I still eligible?",
    answer:
      "Usually yes. Maternity, paternity, shared parental and adoption leave, statutory neonatal care pay, bereaved partner's paternity leave, sick leave and annual leave all count as working for Tax-Free Childcare, so older children's top-ups continue while you are on leave for a new baby. You must still reconfirm every 3 months and still meet the income rules.",
  },
  {
    question: "I missed my reconfirmation deadline. Is the money gone?",
    answer:
      "Sign in and reconfirm as soon as possible — top-ups stop while you are unconfirmed, and a missed quarter's unused cap does not roll over. Money already in the account, including top-up earned while eligible, can still pay your provider. Set a reminder two weeks before each deadline; the reconfirmation window opens ahead of the date.",
  },
  {
    question: "Can I pay in early to use a quiet quarter's cap?",
    answer:
      "Yes. Deposits earn top-up in the entitlement period they are made, and the balance can stay in the account for a later bill. If a later quarter will breach the cap, pre-depositing in an earlier quiet quarter can rescue top-up that would otherwise expire. You must stay eligible, reconfirm on time, and leave the money in the account; withdrawing it forfeits the related top-up.",
  },
  {
    question: "Does Tax-Free Childcare work with funded hours?",
    answer:
      "Yes. Funded hours cover core sessions where you are entitled, and Tax-Free Childcare can pay for extra hours, meals and wraparound care. Run the calculator on the bill left after funded hours are deducted, not the nursery's headline fee, or you will overstate your top-up.",
  },
  {
    question: "How does the tax-free childcare calculator work?",
    answer:
      "Enter each child's bill and how often you pay it, plus both parents' expected incomes, and the calculator applies the 20% top-up child by child, caps it at £500 per child per 3 months (£1,000 for a disabled child), and flags the minimum-earnings and £100,000 eligibility rules. It shows what you pay in, what the government adds, and how each quarterly cap is used across the year.",
  },
  {
    question: "How much is £1,000 of tax-free childcare?",
    answer:
      "On a £1,000 bill you pay in £800 and the government adds £200, provided you have at least £200 of quarterly cap left. If £1,000 is your monthly bill, the £500 cap per 3 months bites instead: the top-up is £500 a quarter, so you pay in £2,500 a quarter (£833.33 a month on average), not £800 a month.",
  },
  {
    question: "What is the maximum tax-free childcare per month?",
    answer:
      "There is no monthly cap — the maximum is £500 per child every 3 months, which averages £166.67 a month (£1,000 every 3 months, averaging £333.33 a month, for a disabled child). You can receive the full £500 in a single month if you pay in £2,000 that month and none of the quarter's cap has been used.",
  },
  {
    question: "How much do I pay into tax-free childcare if the bill is £800?",
    answer:
      "You pay in £640 and the government adds £160, making up the £800 bill. That holds whether the £800 is a one-off bill or a monthly bill, because £800 a month (£2,400 a quarter) stays under the £2,500 quarterly bill that reaches the cap.",
  },
  {
    question: "How much tax-free childcare can I get per child?",
    answer:
      "Up to £2,000 a year per child — £500 every 3 months — or up to £4,000 a year (£1,000 every 3 months) for a disabled child. Each child has their own account and their own cap, so two children can each receive the full amount, but unused cap for one child cannot be transferred to another.",
  },
  {
    question: "How much do I need to pay into tax-free childcare to get £500?",
    answer:
      "Pay in £2,000 within one 3-month entitlement period and the government adds the full £500, giving £2,500 to pay your provider. That assumes none of the quarter's cap has been used yet; for a disabled child's full £1,000 quarterly top-up, the pay-in is £4,000.",
  },
  {
    question: "Is this an official government calculator?",
    answer:
      "No. This is an independent calculator using GOV.UK rules checked on 12 December 2026. You apply for, reconfirm and manage Tax-Free Childcare only through GOV.UK, and HMRC decides eligibility on your actual declaration.",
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
  name: "Tax-Free Childcare Calculator UK",
  url: `${AppConfig.siteUrl}/childcare-calculator`,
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

export default function ChildcareCalculatorPage() {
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
          Tax-Free Childcare Calculator UK
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Use this childcare calculator to work out how much Tax-Free
          Childcare adds to your bill: £2 for every £8 you pay in, up
          to £2,000 per child per year (£4,000 for a disabled child).
          Enter each child&apos;s bill per week, per month or per
          quarter; the calculator checks every child separately, tracks
          the £500 quarterly cap across the year, and flags the
          £100,000 eligibility cliff and the minimum-earnings rule.
        </p>
      </section>

      <ChildcareCalculator />

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          How Tax-Free Childcare works
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          You open a childcare account on GOV.UK for each child, pay
          money in, and the government tops it up by 25% of your deposit
          — the £2 for every £8 — which is 20% of the total your provider
          receives. You then pay the provider from the account. The
          top-up is capped per child in 3-month blocks: £500 a quarter
          (£2,000 a year), doubled for a disabled child. A worked example
          makes the cap concrete: a nursery bill of{" "}
          {gbp.format(exampleChild.monthlyCost)} a month is{" "}
          {gbp.format(exampleChild.quarterlyBill)} a quarter, which would
          earn {gbp.format(exampleChild.quarterlyBill * 0.2)} of top-up
          before the cap — the cap cuts it to{" "}
          {gbp.format(exampleChild.quarterlyTopUp)} a quarter,{" "}
          {gbp.format(exampleChild.annualTopUp)} a year, and you pay in{" "}
          {gbp.format(exampleChild.quarterlyDeposit)} a quarter yourself.
        </p>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Two consequences follow. First, once your quarterly bill passes
          £2,500 per child (£5,000 for a disabled child), extra spending
          earns no extra top-up — the scheme pays a flat fifth of a
          typical full-time nursery bill and no more. Second, because the
          cap is quarterly, uneven bills waste allowance: a quiet quarter
          cannot lend its unused cap to a busy one.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          How much should I put in?
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Work backwards from the top-up you want. The government adds
          £2 for every £8 you pay in, so the deposit that earns the
          full £500 quarterly top-up is £2,000 in the quarter — a
          £2,500 quarterly bill, split £2,000 from you and £500 from
          the government. Pay in less and the top-up falls in
          proportion: £800 paid in earns £200. For a disabled child
          the cap doubles, so the full £1,000 quarterly top-up needs a
          £4,000 deposit in the quarter (a £5,000 bill). Over a full
          year that is £8,000 of deposits for the £2,000 maximum, or
          £16,000 for the £4,000 disabled-child maximum — per child,
          because every child has their own account and their own cap.
        </p>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          There is no benefit in paying in more than the bill needs:
          money above the cap earns no extra top-up, and the top-up
          itself can only be spent on approved childcare. The results
          above show the deposit for your own figures — the quarterly
          deposit line is the amount to pay in each 3-month block to
          cover the bill and collect every pound of top-up it earns.
        </p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Childcare bill</th>
                <th className={thClass}>You pay in (80%)</th>
                <th className={thClass}>Government adds (20%)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <tr><td className={tdClass}>£100</td><td className={tdClass}>£80</td><td className={tdClass}>£20</td></tr>
              <tr><td className={tdClass}>£500</td><td className={tdClass}>£400</td><td className={tdClass}>£100</td></tr>
              <tr><td className={tdClass}>£800</td><td className={tdClass}>£640</td><td className={tdClass}>£160</td></tr>
              <tr><td className={tdClass}>£1,000</td><td className={tdClass}>£800</td><td className={tdClass}>£200</td></tr>
            </tbody>
          </table>
        </div>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          The table assumes enough of the quarter&apos;s £500 cap
          remains. A £1,000 bill every month goes over that cap, so
          the top-up stops at £500 a quarter and you pay in £2,500 a
          quarter instead of £800 a month.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Who can claim: the eligibility rules
        </h2>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Rule</th>
                <th className={thClass}>What it means</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Working parents</td>
                <td className={tdClass}>Each parent must usually be working — employed, self-employed, or on parental or sick leave from a job.</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Minimum earnings</td>
                <td className={tdClass}>Each parent must expect to earn at least 16 hours a week at National Minimum Wage over the next 3 months — £2,643.68 a quarter at 21+ (April 2026 rates).</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>£100,000 limit</td>
                <td className={tdClass}>Each parent&apos;s expected adjusted net income must be £100,000 or less. One pound over, for either parent, stops the whole claim.</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Child&apos;s age</td>
                <td className={tdClass}>Covered until 1 September after the 11th birthday, or the 16th birthday if disabled.</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Reconfirm</td>
                <td className={tdClass}>Eligibility must be reconfirmed every 3 months in the account; miss it and top-ups pause.</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Not with other support</td>
                <td className={tdClass}>Cannot be claimed alongside Universal Credit, Working Tax Credit or employer childcare vouchers.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          The £100,000 line is the rule that catches growing families
          out, because adjusted net income is not the same as salary: it
          is income after pension contributions and salary sacrifice.
          A parent heading for £105,000 who puts £5,001 into a pension
          is back under the line and keeps up to £2,000 per child of
          top-up plus, in England, the funded hours. Our{" "}
          <Link
            href="/salary-sacrifice-calculator"
            className="font-semibold text-brand-700 dark:text-brand-300 underline decoration-brand-300 underline-offset-2 hover:text-brand-800 dark:hover:text-brand-300"
          >
            salary sacrifice calculator
          </Link>{" "}
          shows what an exchange does to take-home pay, and the{" "}
          <Link
            href="/40k-after-tax-uk"
            className="font-semibold text-brand-700 dark:text-brand-300 underline decoration-brand-300 underline-offset-2 hover:text-brand-800 dark:hover:text-brand-300"
          >
            take-home pay calculator
          </Link>{" "}
          shows the full picture at any salary.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Tax-Free Childcare, free hours or Universal Credit?
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          The three schemes stack and clash in specific ways. In England,
          working parents can also get funded hours — 30 hours a week for
          children from 9 months to school age, on the same £100,000 and
          minimum-earnings conditions — and funded hours and Tax-Free
          Childcare can be used together, the top-up covering the hours
          and extras the funding does not. Scotland funds 1,140 hours a
          year for 3 and 4 year olds (and eligible 2 year olds), and
          Wales runs its own Childcare Offer; Tax-Free Childcare itself
          is UK-wide and works the same in all four nations.
        </p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Scheme</th>
                <th className={thClass}>What it pays</th>
                <th className={thClass}>Usually suits</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Tax-Free Childcare</td>
                <td className={tdClass}>20% of the bill, up to £2,000 per child a year (£4,000 disabled)</td>
                <td className={tdClass}>Working parents not on Universal Credit, including the self-employed</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Universal Credit childcare</td>
                <td className={tdClass}>Up to 85% of the bill, subject to monthly caps, paid in arrears</td>
                <td className={tdClass}>Lower-income working households already claiming Universal Credit</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Funded hours (England)</td>
                <td className={tdClass}>30 hours a week of funded childcare, term-time basis, from 9 months</td>
                <td className={tdClass}>Almost every working family — and it can run alongside Tax-Free Childcare</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Childcare vouchers (closed)</td>
                <td className={tdClass}>Up to £243 a month of salary sacrificed free of tax and NI</td>
                <td className={tdClass}>Only parents who joined before October 2018 and stayed with the same employer</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Parents returning from leave hit these rules at the worst
          possible time. If you are working out what leave itself pays,
          the{" "}
          <Link
            href="/nhs-maternity-pay-calculator"
            className="font-semibold text-brand-700 dark:text-brand-300 underline decoration-brand-300 underline-offset-2 hover:text-brand-800 dark:hover:text-brand-300"
          >
            NHS maternity pay calculator
          </Link>{" "}
          and{" "}
          <Link
            href="/paternity-pay-calculator"
            className="font-semibold text-brand-700 dark:text-brand-300 underline decoration-brand-300 underline-offset-2 hover:text-brand-800 dark:hover:text-brand-300"
          >
            paternity pay calculator
          </Link>{" "}
          cover the two most common schemes, and the{" "}
          <Link
            href="/pro-rata-salary-calculator"
            className="font-semibold text-brand-700 dark:text-brand-300 underline decoration-brand-300 underline-offset-2 hover:text-brand-800 dark:hover:text-brand-300"
          >
            pro-rata salary calculator
          </Link>{" "}
          shows what a move to part-time hours does to pay when you go back.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Scotland and Northern Ireland: same top-up, different funded
          hours
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Tax-Free Childcare itself is UK-wide — the account, the £2
          for every £8 and the caps in this calculator work identically
          in Scotland and Northern Ireland. What differs is the funded
          hours alongside it, because early-years funding is devolved.
          Scotland funds 1,140 hours a year of early learning and
          childcare for all 3 and 4 year olds, and for eligible 2 year
          olds. Northern Ireland has no equivalent of England&apos;s
          30-hours scheme: its funded offer is a pre-school place in
          the final year before primary school, usually 12.5 hours a
          week (2.5 hours a day) over the school year. In both nations
          the Tax-Free Childcare top-up can still cover the hours and
          costs the funding does not — but check the funded offer where
          you live before assuming the English 30 hours applies.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          For employers: childcare support runs through payroll
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Employers no longer run Tax-Free Childcare — parents claim it
          themselves — but payroll still carries the older voucher
          schemes for staff who stayed in them, the salary-sacrifice
          arrangements parents use to stay under the £100,000 line, and
          the workplace-nursery benefits some firms offer instead.
          Payroll software that handles sacrifice and benefits cleanly,
          such as{" "}
          <a
            href="https://go.zoho.com/tjEU"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-brand-700 dark:text-brand-300 underline decoration-brand-300 underline-offset-2 hover:text-brand-800 dark:hover:text-brand-300"
          >
            Zoho Payroll
          </a>
          , keeps those deductions and their pension knock-ons in one
          place instead of a spreadsheet per employee.
        </p>
        <p className="max-w-2xl text-sm leading-relaxed text-slate-500 dark:text-slate-400">
          We may earn a commission from some providers if you sign up
          after visiting them — it never changes the price you pay, and
          providers cannot pay to be ranked or included.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          The numbers that matter in 2026/27
        </h2>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Figure</th>
                <th className={thClass}>Standard child</th>
                <th className={thClass}>Disabled child</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Government share of bill</td>
                <td className={tdClass}>20% (£2 per £8 you pay in)</td>
                <td className={tdClass}>20% (£2 per £8 you pay in)</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Top-up cap every 3 months</td>
                <td className={tdClass}>£500</td>
                <td className={tdClass}>£1,000</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Top-up cap per year</td>
                <td className={tdClass}>£2,000</td>
                <td className={tdClass}>£4,000</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Quarterly bill that reaches the cap</td>
                <td className={tdClass}>£2,500</td>
                <td className={tdClass}>£5,000</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Monthly bill that reaches the cap</td>
                <td className={tdClass}>£833.33</td>
                <td className={tdClass}>£1,666.67</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Your deposit to earn the full cap</td>
                <td className={tdClass}>£2,000 per quarter</td>
                <td className={tdClass}>£4,000 per quarter</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Eligible until</td>
                <td className={tdClass}>September after 11th birthday</td>
                <td className={tdClass}>September after 16th birthday</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Read the monthly row carefully, because it is where most
          families&apos; expectations break. Once your bill for one
          child passes about £833 a month, every extra pound of
          childcare is paid entirely by you. A £1,200 monthly bill
          does not attract £240 a month of top-up; it attracts £500
          a quarter, which is £166.67 a month on average, an
          effective discount of about 13.9% rather than 20%. The
          disabled-child cap is not a general additional-needs
          uplift either: GOV.UK ties it to specific awards —
          Disability Living Allowance, Personal Independence
          Payment, Armed Forces Independence Payment, Child
          Disability Payment or Adult Disability Payment in
          Scotland, or certification as blind or severely
          sight-impaired. If none of those applies, the standard cap
          applies however high your costs are.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Eligibility in full: child, work, earnings and the ceiling
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Your child must usually live with you, and you cannot claim
          for a child you foster. Support runs until the September
          after their 11th birthday — so a child who turns 11 in
          October keeps Tax-Free Childcare for almost another year,
          while a child who turns 11 in August keeps it for only a
          few weeks. If you are separated and jointly responsible,
          only one of you can hold the account for that child; if you
          cannot agree, both apply and HMRC decides. On work, you
          and your partner usually need to be employed or
          self-employed, or on sick leave, annual leave or parental
          leave from a job — maternity, paternity, shared parental
          and adoption leave all keep you eligible, which matters
          for older siblings when a new baby arrives. If you are
          starting or re-starting work you can apply ahead of your
          start date: start between 1 May and 30 September and you
          can apply from 1 April; between 1 October and 31 January,
          from 1 September; between 1 February and 30 April, from 1
          January. If one partner is not working, the household can
          still qualify if that partner receives Incapacity Benefit,
          Severe Disablement Allowance, Carer&apos;s Allowance
          (Carer Support Payment in Scotland), contribution-based
          Employment and Support Allowance, or National Insurance
          credits. What leave itself pays is covered by the{" "}
          <Link
            href="/maternity-pay-calculator"
            className="font-semibold text-brand-700 dark:text-brand-300 underline decoration-brand-300 underline-offset-2 hover:text-brand-800 dark:hover:text-brand-300"
          >
            maternity pay calculator
          </Link>{" "}
          and the{" "}
          <Link
            href="/shared-parental-leave-calculator"
            className="font-semibold text-brand-700 dark:text-brand-300 underline decoration-brand-300 underline-offset-2 hover:text-brand-800 dark:hover:text-brand-300"
          >
            shared parental leave calculator
          </Link>
          .
        </p>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Minimum earnings are tested per parent: each of you must
          expect to earn, over the next 3 months, at least the
          equivalent of 16 hours a week at the National Minimum Wage
          or National Living Wage for your age. At April 2026 rates
          GOV.UK puts that at £2,643.68 before tax if you are 21 or
          over (£203.36 a week), £2,256.80 if you are 18 to 20
          (£173.60 a week), and £1,664 if you are under 18 or an
          apprentice (£128 a week) — older pages still showing
          £2,379 are using a previous year&apos;s minimum wage, and
          the{" "}
          <Link
            href="/minimum-wage-calculator"
            className="font-semibold text-brand-700 dark:text-brand-300 underline decoration-brand-300 underline-offset-2 hover:text-brand-800 dark:hover:text-brand-300"
          >
            minimum wage calculator
          </Link>{" "}
          shows the current hourly rates. Two flexibilities help
          irregular earners: if you work all year but are paid
          unevenly, or you are self-employed and expect a lean
          quarter, you can average expected earnings over the tax
          year (£10,574.72 a year at 21 or over passes the same test
          on average), and if you started self-employment less than
          12 months ago there is no minimum at all during that
          start-up year. Earnings from multiple jobs can be added
          together, but dividends, interest, property income and
          pension income do not count towards the minimum — a
          director taking only dividends can fail this test while
          earning well.
        </p>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          The £100,000 ceiling is the mirror image: if you or your
          partner expects adjusted net income over £100,000 in the
          current tax year, including foreign income, neither of you
          can claim, for any child. Exactly £100,000 is eligible;
          £100,001 is not, and the loss is the whole top-up. Adjusted
          net income is not salary — it is taxable income after
          pension contributions and Gift Aid, so the gross pension
          contribution or Gift Aid needed to return to the line is
          simply the excess over £100,000, a figure worth checking
          before a bonus lands rather than after. The{" "}
          <Link
            href="/adjusted-net-income-calculator"
            className="font-semibold text-brand-700 dark:text-brand-300 underline decoration-brand-300 underline-offset-2 hover:text-brand-800 dark:hover:text-brand-300"
          >
            adjusted net income calculator
          </Link>{" "}
          works out where you stand, and the{" "}
          <Link
            href="/child-benefit-calculator"
            className="font-semibold text-brand-700 dark:text-brand-300 underline decoration-brand-300 underline-offset-2 hover:text-brand-800 dark:hover:text-brand-300"
          >
            child benefit calculator
          </Link>{" "}
          covers the adjacent family support that has its own
          £60,000-plus charge. You also need a National Insurance
          number and British or Irish citizenship, settled or
          pre-settled status (or a pending application), or
          permission to access public funds; your partner needs a
          National Insurance number too. And sequencing matters with
          Universal Credit: GOV.UK advises waiting for a decision on
          your Tax-Free Childcare application before cancelling
          Universal Credit, because opening the account can end the
          Universal Credit claim entirely, not just its childcare
          element. For childcare vouchers, you and your partner must
          tell your employers within 90 days of applying to stop
          them, and HMRC may ask for evidence that you have left the
          scheme.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          What you can pay for — and the provider trap
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          The account can pay childminders, nurseries and nannies,
          after-school, breakfast and holiday clubs, and extras your
          provider supplies such as nappies, meals and trips. But
          the provider must be approved and signed up to the scheme:
          a registered childminder, nanny, playscheme, nursery or
          club; a childminder or nanny through a registered agency;
          a registered school; or a home care worker from a
          registered home care agency. An unregistered neighbour,
          however trusted, cannot be paid from the account, and
          neither can compulsory school education or private lessons
          during school hours. Relatives are a common trap: in
          England, Scotland and Wales a grandparent can only be paid
          if they are a registered childminder caring for your child
          outside your home, and a partner&apos;s care never counts
          as approved childcare. Before you deposit a large sum,
          confirm your provider is signed up — money paid in earns
          top-up, but it can only leave the account to a signed-up
          provider or back to you with the top-up clawed back. Run
          the calculator on the bill you actually pay after funded
          hours are deducted, not the nursery&apos;s headline fee:
          parents who enter the full fee overstate their top-up and
          then wonder why the account never matches.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Worked examples with the arithmetic shown
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          <strong>One child, £950 a month.</strong> Quarterly bill
          £950 × 3 = £2,850. Uncapped top-up would be 20% × £2,850 =
          £570, but the cap is £500, so the government adds £500 and
          you pay in £2,350 per quarter. Over a year: bill £11,400,
          top-up £2,000, you pay £9,400 — an effective discount of
          17.5%, not 20%, because £950 a month is above the £833.33
          threshold.
        </p>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          <strong>Two children, very different bills.</strong> Child
          A costs £1,200 a month and hits the cap: £500 a quarter,
          £2,000 a year, you pay £12,400. Child B&apos;s after-school
          club costs £300 a month and stays under it: 20% × £3,600 =
          £720 a year, you pay £2,880. Household top-up is £2,720 on
          £18,000 of bills — and Child B&apos;s unused cap (£320 a
          quarter) cannot be transferred to Child A. Each
          child&apos;s account and cap are separate, which is why a
          single combined family bill overstates the answer whenever
          one child is over the cap and another is under it.
        </p>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          <strong>A disabled child at £1,400 a month.</strong>{" "}
          Quarterly bill £4,200; uncapped top-up 20% × £4,200 = £840,
          under the £1,000 disabled cap, so the full £840 is paid
          each quarter: £3,360 a year, you pay £13,440 of the £16,800
          bill, and the full 20% discount holds. The cap would only
          bite above £1,666.67 a month.
        </p>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          <strong>The wasted quarter, and rescuing it.</strong>{" "}
          Suppose one child&apos;s bills are £3,000 in quarters 1, 2
          and 4 but nothing in quarter 3: £9,000 for the year. Paying
          each bill as it falls due gives top-ups of £500 + £500 + £0
          + £500 = £1,500, because quarter 3&apos;s cap expires
          unused. Pre-deposit in quarter 3 instead: pay £2,000 in
          during quarter 3, earning the full £500 top-up and leaving
          a £2,500 balance; in quarter 4 deposit a further £400,
          earning £100, giving £3,000 to pay the bill. Total top-up
          £1,600 — £100 rescued by moving a deposit earlier, with no
          change to the childcare itself. You must stay eligible and
          reconfirm on time, the money must remain in the account
          until it pays the provider, and you need the cash a quarter
          early.
        </p>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          <strong>The £100,000 cliff in cash terms.</strong> One
          parent expects adjusted net income of £108,000, the other
          earns £30,000, and two children are in nursery with bills
          high enough to use the full cap. As things stand the
          household gets £0. A gross pension contribution of £8,000
          by the higher earner brings adjusted net income to exactly
          £100,000 and restores eligibility worth up to £4,000 a year
          in top-ups alone — before counting the tax saved in the
          personal-allowance taper zone. Pension annual allowance,
          employer scheme rules and cash flow all need checking; this
          page quantifies the gap, it does not advise you to
          contribute.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Top-up by monthly bill: the ready reckoner
        </h2>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Monthly bill (one child)</th>
                <th className={thClass}>Top-up per year</th>
                <th className={thClass}>You pay per year</th>
                <th className={thClass}>Effective discount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <tr><td className={tdClass}>£200</td><td className={tdClass}>£480</td><td className={tdClass}>£1,920</td><td className={tdClass}>20.0%</td></tr>
              <tr><td className={tdClass}>£400</td><td className={tdClass}>£960</td><td className={tdClass}>£3,840</td><td className={tdClass}>20.0%</td></tr>
              <tr><td className={tdClass}>£600</td><td className={tdClass}>£1,440</td><td className={tdClass}>£5,760</td><td className={tdClass}>20.0%</td></tr>
              <tr><td className={tdClass}>£800</td><td className={tdClass}>£1,920</td><td className={tdClass}>£7,680</td><td className={tdClass}>20.0%</td></tr>
              <tr><td className={tdClass}>£833.33</td><td className={tdClass}>£2,000</td><td className={tdClass}>£8,000</td><td className={tdClass}>20.0%</td></tr>
              <tr><td className={tdClass}>£1,000</td><td className={tdClass}>£2,000</td><td className={tdClass}>£10,000</td><td className={tdClass}>16.7%</td></tr>
              <tr><td className={tdClass}>£1,200</td><td className={tdClass}>£2,000</td><td className={tdClass}>£12,400</td><td className={tdClass}>13.9%</td></tr>
              <tr><td className={tdClass}>£1,500</td><td className={tdClass}>£2,000</td><td className={tdClass}>£16,000</td><td className={tdClass}>11.1%</td></tr>
            </tbody>
          </table>
        </div>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Two warnings about tables like this, including this one.
          First, it assumes even bills. Term-time-only childcare,
          holiday clubs in August, or a child starting nursery
          mid-year all produce uneven quarters, and uneven quarters
          are exactly where cap gets wasted — the quarterly
          calculation is the one to trust. Second, it assumes
          eligibility all year. A parent crossing £100,000, dropping
          below the minimum-earnings threshold, or missing a
          reconfirmation turns a quarter&apos;s top-up to zero, which
          no annual table can show.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Reconfirmation, applying and paying in
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Opening the account is the easy part. Keeping the top-up
          requires signing in every 3 months to confirm your details
          are still up to date; if you do not, GOV.UK is blunt — your
          Tax-Free Childcare will stop. Entitlement periods run from
          your approval date, not from calendar quarters, so your
          deadline is personal to you and easy to lose track of,
          especially when it drifts away from nursery term dates and
          paydays. Parents describe the same failure repeatedly: a
          reminder email buried in an inbox, a window missed during
          a house move or a new baby, and a quarter&apos;s top-up
          gone while the nursery bill stayed the same. Note your
          entitlement-period start date, set a reminder two weeks
          before each deadline, and reconfirm as soon as the window
          opens rather than on the last day. If your circumstances
          genuinely change — a job ends, a partner&apos;s income
          crosses £100,000, you move onto Universal Credit — declare
          it at reconfirmation; top-ups paid on declarations that
          turn out to be wrong can be recovered.
        </p>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Apply through GOV.UK with your National Insurance number
          (and your partner&apos;s), your Unique Taxpayer Reference
          if self-employed, your child&apos;s UK birth certificate
          reference number if you have one, and the date you started
          or will start work. Most people hear immediately; extra
          checks can take around 10 days, occasionally longer, and
          company directors should expect evidence requests — wage
          slips, bank statements, an accountant&apos;s statement or
          invoices — because HMRC checks minimum income against PAYE
          records. Once approved, pay in by Direct Debit, standing
          order or bank transfer; money usually appears within one
          working day with the top-up added at the same time, so
          deposit a few days before the provider&apos;s due date
          rather than on it. A standing order set a few days ahead of
          the nursery&apos;s payment date, at 80% of the usual bill,
          is the pattern experienced parents recommend — adjusted
          down in months where the cap has already been reached,
          otherwise you are lending the account money interest-free.
          The expensive mistakes are rarely about the 20% itself:
          entering a combined family bill and assuming one cap,
          assuming £2,000 a year is guaranteed regardless of
          quarterly timing, forgetting a partner&apos;s income counts
          for both the minimum and the £100,000 maximum, treating
          salary as adjusted net income, opening an account while on
          Universal Credit, paying an unregistered provider or
          relative, and missing reconfirmation. This tool estimates
          top-ups from the figures you enter and the GOV.UK rules
          checked on 12 December 2026; only HMRC can confirm
          eligibility, and near £100,000, near the minimum-earnings
          threshold, separating, fostering, or switching from
          Universal Credit or vouchers, check GOV.UK before you act.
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

      <section className="space-y-3">
        <p className="max-w-2xl text-sm leading-relaxed text-slate-500 dark:text-slate-400">
          This calculator applies the Tax-Free Childcare rules as
          published by GOV.UK for 2026/27 and is a guide, not advice on
          your claim. Eligibility is decided by HMRC on your actual
          circumstances — check the Childcare Choices service before you
          rely on a figure, especially near the £100,000 line.
        </p>
      </section>

      <RelatedCalculators href="/childcare-calculator" />
      <ShareButtons />
      <ReviewCard />
      <SubscribeBox />
    </div>
  );
}
