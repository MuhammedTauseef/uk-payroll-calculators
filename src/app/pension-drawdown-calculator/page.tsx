import type { Metadata } from "next";
import { pageMetadata } from "@/utils/metadata";
import Link from "next/link";
import PensionDrawdownCalculator from "@/components/PensionDrawdownCalculator";
import {
  calculateDrawdown,
  sustainableWithdrawal,
  ANNUITY_RATES_PER_100K,
  ANNUITY_RATES_DATE,
  DRAWDOWN_CONSTANTS,
} from "@/lib/pension-drawdown";
import { AppConfig } from "@/utils/AppConfig";
import SubscribeBox from "@/components/SubscribeBox";
import ReviewCard from "@/components/ReviewCard";
import ShareButtons from "@/components/ShareButtons";
import RelatedCalculators from "@/components/RelatedCalculators";

export const metadata: Metadata = pageMetadata(
  "/pension-drawdown-calculator",
  "Pension Drawdown Calculator UK — How Long Will Your Pot Last?",
  "Free UK pension drawdown calculator: how long your pot lasts, year by year, with real 2026/27 income tax (England, Wales, NI or Scotland), both tax-free cash routes, the State Pension alongside, results in today's money, market stress tests and the annuity the same pot could buy. No sign-up.",
);

const gbp = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
  maximumFractionDigits: 0,
});

const linkClass =
  "font-semibold text-brand-700 dark:text-brand-300 underline decoration-brand-300 underline-offset-2 hover:text-brand-800 dark:hover:text-brand-300";

const exampleInput = {
  currentAge: 60,
  pot: 400000,
  taxFreeMode: "pcls" as const,
  taxFreeCashNow: 100000,
  annualWithdrawal: 12000,
  indexWithdrawals: true,
  growthPercent: 5,
  chargesPercent: 0,
  inflationPercent: 2.5,
  statePensionAnnual: DRAWDOWN_CONSTANTS.fullNewStatePension,
  statePensionAge: 67,
  otherIncomeAnnual: 0,
  planToAge: 95,
  taxRegion: "rUK" as const,
};
const example = calculateDrawdown(exampleInput);
const exampleSustainable = sustainableWithdrawal(exampleInput);

// The £100,000 pot example below — the size readers ask about most.
// Same assumptions as the £400,000 example (60, 5% growth, 2.5%
// inflation, withdrawals rising with inflation, plan to 95), at the
// 4% rule's £4,000 starting withdrawal, at 5%, and with no State
// Pension, so the three can be compared line by line. No lump sum is
// taken up front here: the 25% tax-free amount rides on each
// withdrawal instead (UFPLS).
const pot100Base = {
  currentAge: 60,
  pot: 100000,
  taxFreeMode: "ufpls" as const,
  taxFreeCashNow: 0,
  annualWithdrawal: 4000,
  indexWithdrawals: true,
  growthPercent: 5,
  chargesPercent: 0,
  inflationPercent: 2.5,
  statePensionAnnual: DRAWDOWN_CONSTANTS.fullNewStatePension,
  statePensionAge: 67,
  otherIncomeAnnual: 0,
  planToAge: 95,
  taxRegion: "rUK" as const,
};
const pot100at4 = calculateDrawdown(pot100Base);
const pot100at5 = calculateDrawdown({ ...pot100Base, annualWithdrawal: 5000 });
const pot100NoState = calculateDrawdown({ ...pot100Base, statePensionAnnual: 0 });
const pot100Sustainable = sustainableWithdrawal(pot100Base);

const POT100_ROWS = [
  {
    label: "£4,000 a year (the 4% rule), full State Pension from 67",
    result: pot100at4,
  },
  {
    label: "£5,000 a year (5%), full State Pension from 67",
    result: pot100at5,
  },
  {
    label: "£4,000 a year, no State Pension",
    result: pot100NoState,
  },
];

const FAQS: { question: string; answer: string }[] = [
  {
    question: "How much tax do I pay if I draw down my pension?",
    answer:
      "Each withdrawal is taxed as income in the year you take it, stacked on top of your State Pension and any other income. The tax-free part (25% as a lump sum, or 25% of each UFPLS payment, up to the £268,275 Lump Sum Allowance) pays nothing; the rest is taxed at 2026/27 rates — nothing on the first £12,570, then 20% up to £50,270, 40% to £125,140 and 45% above in England, Wales and Northern Ireland, with different bands in Scotland. So a £20,000 withdrawal with no other income costs £1,486 in tax, while the same withdrawal on top of the full State Pension costs more, because the State Pension has already used up most of the personal allowance. One warning: the first taxable payment is usually taxed on an emergency month-1 code, so too much is deducted at first — it is reclaimable on form P55, P53Z or P50Z.",
  },
  {
    question: "Is income drawdown better than an annuity?",
    answer:
      "They pay differently, so the honest answer is a comparison, not a verdict. At 65, £100,000 buys about £8,177 a year of annuity income, guaranteed for life (Hargreaves Lansdown best-buy rates, 26 November 2026) — but the money is gone, and the income stops at death unless you pay extra for joint life or a guarantee. The same £100,000 in drawdown from 65, growing at 5%, supports roughly £4,620 a year to age 95 on this calculator — less income, but the pot stays invested, flexible and inheritable, and you can raise or lower withdrawals. Drawdown wins on control and what is left behind; the annuity wins on certainty. Many people blend the two, and the calculator above shows the annuity your own pot could buy next to the drawdown result.",
  },
  {
    question: "What are the disadvantages of a drawdown pension?",
    answer:
      "Four, mainly. The income is not guaranteed: a bad run of markets early in retirement does lasting damage, because you are selling investments to fund withdrawals while prices are down. The pot can run out — take too much, or live longer than the plan, and income falls back to the State Pension alone. The tax takes managing: one large withdrawal can drag a whole year into the 40% band, and the first payment is usually emergency-taxed. And taking taxable income triggers the Money Purchase Annual Allowance, cutting what you can pay into pensions afterwards from £60,000 to £10,000 a year — a nasty surprise if you are still working.",
  },
  {
    question: "What is the average return on a drawdown pension?",
    answer:
      "There is no single average — it depends entirely on what the pot is invested in, from near-cash funds at one end to global equities at the other. Mixed investment funds holding shares and bonds have historically returned roughly 4–6% a year before charges over long periods, but individual years swing widely, and a 20% fall in year one does far more damage than the same fall a decade in — the stress tests in the calculator show exactly that. That is why the calculator asks for your growth figure and your charges separately: test 3%, 5% and 7% and plan on the answer still working at the lower end.",
  },
  {
    question: "How long will a £100,000 pension pot last in drawdown?",
    answer: `It depends mainly on the withdrawal — and on the growth you assume. On this page's assumptions — start at 60, 5% growth, withdrawals rising with 2.5% inflation, the full State Pension from 67 — £4,000 a year ${pot100at4.lastsToPlanAge ? `lasts to 95 with ${gbp.format(pot100at4.potAtPlanAge)} still invested` : `runs out at ${pot100at4.depletionAge}`}, £5,000 a year ${pot100at5.lastsToPlanAge ? "also lasts to 95" : `runs out at ${pot100at5.depletionAge}`}, and the same £4,000 without any State Pension ${pot100NoState.lastsToPlanAge ? "still lasts to 95" : `runs out at ${pot100NoState.depletionAge}`} — in this calculator the State Pension changes the tax on the plan, not the pot's path, because the withdrawal is the amount you choose to take. The sustainable withdrawal the calculator solves for on these inputs is about ${gbp.format(pot100Sustainable)} a year. Change the growth to 3% and every one of those answers gets worse — the pot size alone never decides it.`,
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
  name: "Pension Drawdown Calculator UK",
  url: `${AppConfig.siteUrl}/pension-drawdown-calculator`,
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

export default function PensionDrawdownCalculatorPage() {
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
          Pension Drawdown Calculator UK
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          See how long your pension pot lasts in drawdown, year by year:
          your withdrawals, the real tax on them at 2026/27 rates —
          England, Wales and Northern Ireland, or Scotland — the 25%
          tax-free amount taken as a lump sum or in slices, and the
          State Pension arriving alongside. Results are shown in
          today&apos;s money, stress-tested against a market fall, and
          set next to the annuity the same pot could buy. Free, with no
          sign-up: your numbers never leave your browser.
        </p>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          You can normally start from age 55 — but from 6 April 2028
          the minimum pension age rises to 57, so a plan that starts at
          55 or 56 has a closing window.
        </p>
      </section>

      <PensionDrawdownCalculator />

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          A worked example: £400,000 at 60
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Take a pot of £400,000 at age 60. The plan takes £100,000 as
          tax-free cash at the start, then withdraws £12,000 a year
          rising with inflation at 2.5%, with the pot growing at 5% a
          year and the full new State Pension of{" "}
          {gbp.format(DRAWDOWN_CONSTANTS.fullNewStatePension)} a year
          starting at 67. On those figures the pot{" "}
          {example.lastsToPlanAge
            ? `lasts past age 95 with ${gbp.format(example.potAtPlanAge)} still invested`
            : `runs out at age ${example.depletionAge}`}
          , total tax across the plan comes to{" "}
          {gbp.format(example.totalTaxReal)} in today&apos;s money, and
          the largest withdrawal that still lasts to 95 is about{" "}
          {gbp.format(exampleSustainable)} a year. Push the withdrawal
          up to £20,000 a year instead and the same plan runs out at
          age 79 — the difference between a comfortable plan and a
          failed one is often just the withdrawal rate. Change any
          assumption — growth of 3% instead of 5%, or withdrawals of
          £25,000 — and the picture shifts by years, which is exactly
          the sensitivity a drawdown plan has to be managed against.
        </p>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Two features of the example are easy to miss. First, the early
          years are the expensive ones: before the State Pension starts,
          the pot carries the whole withdrawal, so a market fall at 61
          does far more damage than the same fall at 75 — the stress
          tests above exist to show that spread. Second, tax is not a
          fixed percentage of the withdrawal: once the State Pension
          starts it fills the personal allowance first, and more of
          each withdrawal lands in the 40% band.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          A worked example: £100,000 at 60
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Most pots are nearer £100,000 than £400,000, so here is the
          same machinery on that figure: start at 60, no tax-free lump
          sum taken up front (the 25% tax-free amount comes out of
          each withdrawal instead), growth of 5%, inflation of 2.5%
          with withdrawals rising to match, and a plan that has to
          last to 95. Three versions of the plan show what actually
          decides the answer:
        </p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Plan (£100,000 pot at 60)</th>
                <th className={thClass}>Outcome</th>
                <th className={thClass}>Total tax over the plan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {POT100_ROWS.map((row) => (
                <tr key={row.label}>
                  <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>
                    {row.label}
                  </td>
                  <td className={tdClass}>
                    {row.result.lastsToPlanAge
                      ? `Lasts to 95, with ${gbp.format(row.result.potAtPlanAge)} left`
                      : `Runs out at age ${row.result.depletionAge}`}
                  </td>
                  <td className={tdClass}>{gbp.format(row.result.totalTaxReal)} (today&apos;s money)</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Two lessons in that table. The first is how close the line
          is: the same pot, on the same assumptions, lasts to 95 at
          £4,000 a year and runs out at 87 at £5,000 — a £1,000
          difference in the starting withdrawal is worth eight years
          of income. The second is what the State Pension does and
          does not do here. Rows one and three end with exactly the
          same pot, because the withdrawal is the amount you choose
          to take from the pot in both, and the State Pension is paid
          on top of it, not into it. What the State Pension changes
          in this model is the tax: with it filling your personal
          allowance from 67, far more of each withdrawal is taxed. In
          real planning the State Pension extends a pot a different
          way: it is income you no longer need to draw, so you can set
          a lower withdrawal after 67 — run the calculator with a
          smaller withdrawal and the pot&apos;s life stretches with
          it. Inflation is the quieter force in every row: because
          withdrawals rise at 2.5% a year, the £4,000 first-year
          withdrawal is over £6,000 in cash terms by the mid-70s and
          still climbing, which is why a pot that looks comfortable
          at 65 can be under pressure at 85. On these inputs the
          calculator&apos;s sustainable withdrawal — the most you can
          take, rising with inflation, and still have the pot standing
          at 95 — is about {gbp.format(pot100Sustainable)} a year.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          What is the 4% rule — and does it work in the UK?
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          The 4% rule is the most quoted number in drawdown: withdraw
          4% of the pot in year one — £4,000 from £100,000 — then
          increase the amount by inflation each year, and history says
          the pot survives. The history is specific, though. It comes
          from 1990s US research (William Bengen&apos;s work, later
          the Trinity study) on US stock and bond returns over a
          30-year retirement, before tax. Three of its assumptions do
          not survive the crossing to the UK. Tax: UK withdrawals are
          income, so part of every payment leaves as tax — the rule
          spends gross. Horizon: retiring at 60 and planning to 95 is
          35 years, not 30, and the extra five years are the expensive
          ones. And the State Pension: a UK plan is really two plans —
          the pot alone until State Pension age, then the pot topping
          up a guaranteed income — a shape the US rule never had to
          model. None of that makes 4% useless: as a first guess it
          lands in the right area, and on the UK example above the
          calculator&apos;s solved sustainable figure of about{" "}
          {gbp.format(pot100Sustainable)} a year is not far from it.
          But it is a guess calibrated on another country&apos;s
          markets and tax system — while a single point more of
          withdrawal, 5%, breaks the same plan eight years early. Your
          own growth, tax and State Pension inputs move the answer by
          more than the rule&apos;s precision is worth.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Two ways to take your tax-free cash
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          The 25% tax-free amount is not per pot — it is 25% of what
          you take, across all your pensions combined, and the total
          tax-free cash is capped at the £268,275 Lump Sum Allowance.
          You can take it two ways, and the calculator models both.
          As a lump sum at the start (a pension commencement lump sum,
          the usual flexi-access drawdown route): the cash comes out
          in one go, and every withdrawal after that is fully taxable.
          Or in slices (UFPLS): each withdrawal is 25% tax-free and
          75% taxed, so the tax-free amount drips out over the whole
          retirement. The end result is similar if you take the same
          total — what differs is the timing, and with it the tax
          bills: slices keep early withdrawals smaller for tax, while
          a lump sum gets money out of the pension wrapper entirely,
          which matters more since unused pension funds are due to
          count towards your estate for inheritance tax from April
          2027.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          The two traps: emergency tax and the MPAA
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          The first taxable withdrawal is usually taxed as if it were
          the first of twelve monthly payments — the emergency
          month-1 tax code — because the provider has no current tax
          code for you. On a £20,000 first withdrawal that can mean
          several thousand pounds too much tax deducted. It is not
          lost: reclaim it in-year on form P55 (part of the pot
          taken), P53Z (whole pot taken, other income exists) or P50Z
          (whole pot, no other income), or it is corrected after the
          tax year. The second trap is quieter. The moment you take
          taxable income — not tax-free cash alone — the Money
          Purchase Annual Allowance switches on, and tax-relieved
          contributions to money-purchase pensions are capped at
          £10,000 a year instead of £60,000, for good. If you are
          still working and contributing, that trigger can cost more
          than the withdrawal is worth — check before the first
          taxable payment, not after.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          The tax rules inside the calculator
        </h2>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Rule (2026/27)</th>
                <th className={thClass}>Figure</th>
                <th className={thClass}>Why it matters</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Tax-free cash</td>
                <td className={tdClass}>25% of each UFPLS withdrawal, or a lump sum up front</td>
                <td className={tdClass}>Capped by the Lump Sum Allowance across all your pensions</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Lump Sum Allowance</td>
                <td className={tdClass}>£268,275</td>
                <td className={tdClass}>Once used, later withdrawals are fully taxable</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Personal allowance</td>
                <td className={tdClass}>£12,570, tapered over £100,000</td>
                <td className={tdClass}>The State Pension uses most of it before withdrawals are taxed</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Basic rate band</td>
                <td className={tdClass}>20% up to £50,270</td>
                <td className={tdClass}>Keeping a year&apos;s total income inside it is the main tax lever in drawdown</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Higher / additional</td>
                <td className={tdClass}>40% to £125,140, then 45%</td>
                <td className={tdClass}>One large withdrawal can drag a year&apos;s income through both</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Scotland</td>
                <td className={tdClass}>19% starter to 48% top, six bands</td>
                <td className={tdClass}>Scottish taxpayers can pick Scottish bands in the calculator — the tax differs by hundreds of pounds a year on the same plan</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Full new State Pension</td>
                <td className={tdClass}>£12,547.60 a year (£241.30 a week)</td>
                <td className={tdClass}>Starts at State Pension age — 66 to 68 depending on birth year</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          The bands are held at their 2026/27 values for the whole
          projection — the England, Wales and Northern Ireland
          thresholds are legislated to stay frozen until April 2031 in
          any case. If you are still building the pot rather than
          drawing it, pension contributions remain the most efficient
          way in: the{" "}
          <Link href="/salary-sacrifice-calculator" className={linkClass}>
            salary sacrifice calculator
          </Link>{" "}
          shows the tax and National Insurance saved on the way in, and
          the{" "}
          <Link href="/40k-after-tax-uk" className={linkClass}>
            take-home pay calculator
          </Link>{" "}
          shows how the same bands treat a salary.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Drawdown or annuity?
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Drawdown is a bet you manage yourself: the pot stays invested,
          withdrawals flex with your life, and what is left can pass to
          your family — but nothing is guaranteed, and the plan on this
          page is only as good as its growth assumption. An annuity is
          the opposite trade: the pot is exchanged for an income that
          cannot run out and cannot fall, at the cost of flexibility and
          any inheritance from that pot. Here is the trade in numbers,
          from Hargreaves Lansdown&apos;s best-buy annuity rates of{" "}
          {ANNUITY_RATES_DATE} — the yearly income a £100,000 purchase
          buys, single life, level payments, no guarantee:
        </p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Age you buy</th>
                <th className={thClass}>Annuity income per £100,000</th>
                <th className={thClass}>As a rate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {ANNUITY_RATES_PER_100K.map((row) => (
                <tr key={row.age}>
                  <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>{row.age}</td>
                  <td className={tdClass}>{gbp.format(row.income)} a year for life</td>
                  <td className={tdClass}>{(row.income / 1000).toFixed(2)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Set that against drawdown on the same money: £100,000 in
          drawdown from 65, growing at 5%, supports about £4,620 a year
          to 95 on this calculator — less than the annuity&apos;s
          £8,177, because the annuity spends the capital and pools the
          risk of living long, while drawdown keeps the pot yours. A
          bigger pot shows the same shape: £187,500 left after taking
          tax-free cash from a £250,000 pot at 65 buys about £15,332 a
          year of level annuity income, or about £10,560 a year rising
          with inflation. The gap between the two columns is the price
          of the guarantee — and for many people the right answer is
          both: drawdown through the active early years, an annuity
          later when a year of life buys more income. Run the same pot
          through our{" "}
          <Link href="/annuity-calculator" className={linkClass}>
            annuity calculator
          </Link>{" "}
          for the joint-life, escalation and guarantee options, and
          read our{" "}
          <Link href="/blog/pension-annuity-comparison-uk" className={linkClass}>
            pension annuity comparison UK guide
          </Link>{" "}
          for the side-by-side detail. The rates behind that table
          move with gilt yields, so check the{" "}
          <Link href="/annuity-rate-table" className={linkClass}>
            current annuity rate table
          </Link>{" "}
          before treating any figure here as today&apos;s quote. If
          you die with money still in
          drawdown, it can normally pass to your beneficiaries — but
          from 6 April 2027 most unused pension funds count towards
          your estate for inheritance tax, which makes the
          drawdown-versus-annuity choice a tax question as well as an
          income one.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          The middle way: a guaranteed floor, drawdown for the rest
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Most couples do not actually choose one or the other — and
          nothing says you have to. The version people land on most
          often is an underpin: work out what the essentials cost —
          housing, bills, food, the car — and cover that floor with
          income that cannot run out: the State Pension first, then an
          annuity bought with part of the pot if the floor is not yet
          covered. Everything above the floor stays in drawdown, where
          it can flex with your life, keep growing, and pass to your
          family. The floor removes the fear from the plan: a market
          fall can shrink the flexible part, but it can never touch
          the essentials. The calculator above is built for exactly
          this split — run it on the part of the pot you would keep in
          drawdown, and use the annuity comparison alongside it to size
          the part you would swap for certainty.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Pension investment calculator: what could your contributions grow to?
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Drawdown starts with a pot; this is how the pot gets built.
          Paying £300 a month into a pension — the gross amount landing
          in the pot, including tax relief and any employer
          contribution — from age 35 to 67 at an assumed 5% a year
          growth after charges builds about £283,000, of which
          £115,200 is money paid in and the rest is investment growth.
          Start the same £300 a month at 45 instead and the pot at 67
          is about £144,000 from £79,200 paid in: ten years&apos; delay
          roughly halves the outcome, and catching up from 45 takes
          about £591 a month. Starting at 25, the same £300 a month
          reaches about £513,000. In today&apos;s money, allowing for
          2.5% inflation, those pots are worth roughly £129,000,
          £84,000 and £182,000 — the <Link href="/uk-inflation-calculator" className={linkClass}>UK inflation calculator</Link>{" "}
          shows what inflation does to any figure over your own period.
          Growth is assumed, never guaranteed, and charges come out of
          it: 0.75% a year in charges instead of 0.35% quietly removes
          tens of thousands over a working life, so the charge is worth
          checking as carefully as the contribution.
        </p>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Tax relief is the part most calculators hide. Under relief at
          source your provider claims basic-rate relief for you: pay in
          £80 and £100 lands in the pot. Higher-rate taxpayers claim
          the extra relief themselves through Self Assessment, so £100
          in the pot effectively costs £60, and £55 at the additional
          rate — but only on income actually taxed at that rate, and
          only if claimed. Contributions get relief up to 100% of
          earnings, inside the £60,000 annual allowance for 2026/27
          across all your pensions. Auto-enrolment minimums are 8% of
          qualifying earnings — the £6,240 to £50,270 slice of salary,
          not the whole salary — so on £30,000 the minimum total is
          £1,901 a year, not £2,400. Paying through{" "}
          <Link href="/salary-sacrifice-calculator" className={linkClass}>salary sacrifice</Link>{" "}
          saves National Insurance on top of tax relief. Once the pot
          exists, the choice on this page — drawdown, an{" "}
          <Link href="/annuity-calculator" className={linkClass}>annuity</Link>,
          or an <Link href="/immediate-needs-annuity-calculator" className={linkClass}>immediate needs annuity</Link>{" "}
          for care costs — decides what it pays. Rules checked against
          GOV.UK and MoneyHelper on 10 December 2026; this is an
          illustration, not financial advice.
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
          This calculator is a planning illustration, not financial
          advice and not a forecast. It assumes one pot, one person,
          smooth investment growth at the rate you set (the simulation
          varies it), 2026/27 tax bands held flat, and charges at the
          rate you set. Annuity figures are estimates scaled from
          Hargreaves Lansdown&apos;s published best-buy table of{" "}
          {ANNUITY_RATES_DATE}; your own quotes will differ. Real
          drawdown decisions — especially taking tax-free cash or
          triggering the Money Purchase Annual Allowance — deserve
          regulated advice; Pension Wise offers free guidance to the
          over-50s.
        </p>
      </section>

      <RelatedCalculators href="/pension-drawdown-calculator" />
      <ShareButtons />
      <ReviewCard />
      <SubscribeBox />
    </div>
  );
}
