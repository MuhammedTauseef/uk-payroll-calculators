import type { Metadata } from "next";
import { pageMetadata } from "@/utils/metadata";
import Link from "next/link";
import PersonalContractPurchaseCalculator from "@/components/PersonalContractPurchaseCalculator";
import {
  calculatePcp,
  voluntaryTerminationTopUp,
  type PcpInput,
} from "@/lib/personal-contract-purchase";
import { AppConfig } from "@/utils/AppConfig";
import SubscribeBox from "@/components/SubscribeBox";
import ReviewCard from "@/components/ReviewCard";
import ShareButtons from "@/components/ShareButtons";
import RelatedCalculators from "@/components/RelatedCalculators";

export const metadata: Metadata = pageMetadata(
  "/personal-contract-purchase-calculator",
  "Personal Contract Purchase Calculator UK — PCP Monthly, Balloon & Total Cost",
  "Free personal contract purchase calculator UK: PCP monthly payment, balloon (GFV), total cost to own or hand back, excess mileage, plus HP and loan comparison.",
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

// Worked example — computed by the same functions the calculator
// runs, so the page can never disagree with itself. The 8.9% APR
// is an illustrative December 2026 mainstream figure, not a quote.
const EXAMPLE_INPUT: PcpInput = {
  carPrice: 25000,
  deposit: 3000,
  termMonths: 48,
  aprPercent: 8.9,
  balloon: 11000,
  loanAprPercent: 6.9,
  annualMileageAllowance: 10000,
  expectedAnnualMiles: 10000,
  excessChargePencePerMile: 10,
  expectedEndValue: 11000,
  optionFee: 0,
  monthlyTakeHome: 0,
};
const EXAMPLE = calculatePcp(EXAMPLE_INPUT);
const VT_TOP_UP_MONTH_24 = voluntaryTerminationTopUp(EXAMPLE_INPUT, 24);

// Sensitivity: what a different APR or deposit does to the same
// deal. No competitor calculator we checked shows this.
const APR_ROWS = [-2, -1, 0, 1, 2].map((delta) => {
  const aprPercent = EXAMPLE_INPUT.aprPercent + delta;
  const result = calculatePcp({ ...EXAMPLE_INPUT, aprPercent });
  return { aprPercent, monthly: result.pcpMonthly, total: result.totalToOwn };
});
const DEPOSIT_ROWS = [0, 3000, 6000].map((deposit) => {
  const result = calculatePcp({ ...EXAMPLE_INPUT, deposit });
  return { deposit, monthly: result.pcpMonthly, total: result.totalToOwn };
});

// Equity scenarios against the £11,000 guaranteed future value.
const EQUITY_ROWS = [9000, 11000, 13000].map((endValue) => {
  const result = calculatePcp({
    ...EXAMPLE_INPUT,
    expectedEndValue: endValue,
  });
  return { endValue, equity: result.equity };
});

const FAQS: { question: string; answer: string }[] = [
  {
    question: "Do I have to pay the balloon payment at the end of a PCP deal?",
    answer: `No. The balloon — ${gbp.format(EXAMPLE_INPUT.balloon)} in the worked example on this page — is optional. At the end of the term you can hand the car back and pay nothing more, provided you are within the mileage allowance and the car is in fair condition, or part-exchange it. You only pay the balloon, plus any option-to-purchase fee, if you want to own the car. Some people refinance the balloon with a new loan instead of paying it from savings, but that means more interest on a car that is already several years old. Tell the lender your choice before the term ends rather than letting the agreement roll to its default.`,
  },
  {
    question: "What is a guaranteed minimum future value (GMFV)?",
    answer: `The GMFV, also called the guaranteed future value (GFV) or optional final payment, is the finance company's estimate, set at the start, of what the car will be worth at the end of the term. It is based on the model, the term and the mileage you agree, using trade valuation guides. It becomes your balloon payment: in the worked example it is ${gbp.format(EXAMPLE_INPUT.balloon)}, which is ${EXAMPLE.balloonPercentOfPrice.toFixed(0)}% of the ${gbp.format(EXAMPLE_INPUT.carPrice)} price. The guarantee protects you on hand-back — if the car is worth less, the lender takes the loss — and if it is worth more, the difference is equity you can put towards your next car.`,
  },
  {
    question: "Why does PCP cost more interest than hire purchase at the same APR?",
    answer: `Because the balance never falls below the balloon. Interest is charged on the whole amount financed, balloon included, for the whole term, but your monthlies only pay down the gap between the amount financed and the balloon. With hire purchase every payment reduces the balance towards zero. In the worked example both are at 8.9% APR over 48 months: PCP is ${gbp.format(EXAMPLE.pcpMonthly)} a month against ${gbp.format(EXAMPLE.hpMonthly)} for HP, yet keeping the car costs ${gbp.format(EXAMPLE.pcpExtraInterestVsHp)} more in interest on PCP. The lower monthly payment is deferral, not a discount.`,
  },
  {
    question: "Can I settle a PCP agreement early?",
    answer: `Yes. You can ask the lender for a settlement figure at any time; it is the outstanding balance with a statutory rebate of future interest, and there may be an admin fee. Early in the term the settlement figure can be more than the car is worth, because the car depreciates fastest at the start while the balance falls slowly — that gap is negative equity, and you would have to cover it to sell or part-exchange. Separately, voluntary termination lets you hand the car back once you have paid half the total amount payable, balloon included, which on PCP usually comes late in the term.`,
  },
  {
    question: "How much deposit should I put down on PCP?",
    answer: `Deposits are usually around 10% of the car price, and on new cars manufacturers sometimes add a deposit contribution of £500 to £2,000 or more if you take their finance. A bigger deposit cuts the monthly payment and the total interest, but it is cash tied up in a depreciating car, and if the car is written off early you may not get it back. The sensitivity table on this page shows the trade-off on the worked example: no deposit means ${gbp.format(DEPOSIT_ROWS[0].monthly)} a month, the ${gbp.format(EXAMPLE_INPUT.deposit)} deposit means ${gbp.format(DEPOSIT_ROWS[1].monthly)}, and ${gbp.format(DEPOSIT_ROWS[2].deposit)} means ${gbp.format(DEPOSIT_ROWS[2].monthly)}. Keep an emergency fund first; a deposit you cannot afford to lose is too big.`,
  },
  {
    question: "Can you sell a car on PCP?",
    answer:
      "Only once the finance is settled, because the finance company owns the car until the balloon payment is made. Get a settlement figure, then settle it yourself or let a dealer settle it as part of the sale and keep any equity.",
  },
  {
    question: "What credit score do you need for PCP?",
    answer:
      "There is no single required score. Lenders run their own credit and affordability checks, and your credit mainly changes the APR offered — the representative APR only has to be given to 51% of accepted applicants.",
  },
  {
    question: "Is £250 a month good for PCP?",
    answer:
      "Only in context: £250 a month over 48 months with a £3,000 deposit is £15,000 paid before the balloon, so judge the APR, deposit, mileage limit and total cost to own, not the monthly figure alone. Illustrative figures, December 2026.",
  },
  {
    question: "Is it better to lease or PCP?",
    answer:
      "Leasing is usually a lower monthly payment but you never own the car and must hand it back. PCP costs a little more for the option to buy at the end, so PCP suits drivers who may keep the car; leasing suits drivers who always change.",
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
  name: "Personal Contract Purchase Calculator UK",
  url: `${AppConfig.siteUrl}/personal-contract-purchase-calculator`,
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

export default function PersonalContractPurchaseCalculatorPage() {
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
          Personal Contract Purchase Calculator UK
        </h1>
        {/* Answer-first intro (40–60 words). */}
        <p className={bodyClass}>
          On a {gbp.format(EXAMPLE_INPUT.carPrice)} car with a{" "}
          {gbp.format(EXAMPLE_INPUT.deposit)} deposit, 48 months at
          8.9% APR and an {gbp.format(EXAMPLE_INPUT.balloon)}{" "}
          balloon, PCP costs {gbp.format(EXAMPLE.pcpMonthly)} a
          month. Handing the car back costs{" "}
          {gbp.format(EXAMPLE.totalHandBack)} in total; paying the
          balloon to own it costs {gbp.format(EXAMPLE.totalToOwn)}.
          This personal contract purchase calculator shows both
          totals, plus HP and personal loan comparisons.
        </p>
        <p className={bodyClass}>
          PayrollCalc — UK Payroll Calculators — is a free library of
          UK pay, tax and pension calculators published by Muhammad
          Tauseef, and its car finance tools follow the same rule as
          the payroll ones: the formula is printed on the page and
          every figure is computed from it, so the worked example
          can be checked by hand.
        </p>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          By Muhammad Tauseef, CEO, PayrollCalc · Car finance figures
          checked 11 December 2026 against MoneyHelper, MoneySavingExpert
          and FCA guidance.
        </p>
      </section>

      <PersonalContractPurchaseCalculator />

      <p className="max-w-2xl text-sm leading-relaxed text-slate-500 dark:text-slate-400">
        No email, no sign-up: this calculator runs entirely in your
        browser. Enter your car price, deposit, APR and balloon
        above and the monthly payment and both end-of-term totals
        appear on this page.
      </p>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          How does PCP car finance work?
        </h2>
        <p className={bodyClass}>
          Personal contract purchase splits the cost of a car into
          three parts: a deposit, a run of monthly payments, and an
          optional final balloon payment, also called the guaranteed
          future value (GFV or GMFV). The deposit is usually about
          10% of the price, in cash, part-exchange, or a
          manufacturer deposit contribution. The term is typically
          24 to 48 months, sometimes up to 60. During the agreement
          the finance company owns the car and you are the
          registered keeper, responsible for insurance, fuel,
          servicing and any tickets. You own the car only if you pay
          the balloon at the end, and you cannot sell it before then
          without settling the finance.
        </p>
        <p className={bodyClass}>
          The monthly payment is low because it only pays down the
          gap between the amount financed and the balloon — the
          depreciation, roughly speaking. The point most explanations
          get wrong is the interest: it is charged on the whole
          amount financed, balloon included, for the whole term. You
          pay interest on the balloon every month without reducing
          it, which is exactly why PCP costs more interest than hire
          purchase at the same APR if you keep the car. If your
          employer offers a car through salary sacrifice instead,
          compare the net pay cost on the{" "}
          <Link
            href="/salary-sacrifice-car-calculator"
            className={linkClass}
          >
            salary sacrifice car calculator
          </Link>{" "}
          before signing either deal.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          How is a PCP monthly payment calculated?
        </h2>
        <p className="max-w-2xl rounded-xl bg-slate-100 dark:bg-slate-800 px-4 py-3 font-mono text-sm text-slate-800 dark:text-slate-100">
          Monthly = (L − B ÷ (1+r)^n) × r ÷ (1 − (1+r)^−n)
        </p>
        <p className={bodyClass}>
          L is the amount financed (price minus deposit), B is the
          balloon, n is the term in months, and r is the monthly
          rate. This calculator converts APR to a monthly rate the
          effective way, r = (1 + APR)^(1/12) − 1, because APR is an
          effective annual rate. At 8.9% APR that gives r ={" "}
          {EXAMPLE.monthlyRatePercent.toFixed(5)}% a month. Some
          lenders and calculators simply divide APR by 12, so a
          lender quote may differ by a few pounds a month — compare
          the total amount payable on the quote itself, not just the
          monthly figure.
        </p>
        <p className={bodyClass}>
          Worked through: a {gbp.format(EXAMPLE_INPUT.carPrice)} car
          with a {gbp.format(EXAMPLE_INPUT.deposit)} deposit finances{" "}
          {gbp.format(EXAMPLE.amountFinanced)} over 48 months, with an{" "}
          {gbp.format(EXAMPLE_INPUT.balloon)} balloon —{" "}
          {EXAMPLE.balloonPercentOfPrice.toFixed(0)}% of the price.
          The formula gives {gbp.format(EXAMPLE.pcpMonthly)} a month.
          Forty-eight payments plus the deposit come to{" "}
          {gbp.format(EXAMPLE.totalHandBack)} if you hand the car
          back and own nothing; add the balloon and owning it costs{" "}
          {gbp.format(EXAMPLE.totalToOwn)}, of which{" "}
          {gbp.format(EXAMPLE.costOfCredit)} is the cost of credit
          over the cash price. Judge affordability against the pay
          that reaches your account, not your gross salary — the{" "}
          <Link href="/take-home-pay-calculator" className={linkClass}>
            take-home pay calculator
          </Link>{" "}
          works that out, and the calculator above can show the
          payment as a percentage of it.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          PCP vs HP vs personal loan — which is cheaper?
        </h2>
        <p className={bodyClass}>
          On the same car, deposit and term, hire purchase at the
          same 8.9% APR is {gbp.format(EXAMPLE.hpMonthly)} a month
          and {gbp.format(EXAMPLE.hpTotal)} in total. A personal
          loan borrowing the same {gbp.format(EXAMPLE.amountFinanced)}{" "}
          at an illustrative 6.9% APR is{" "}
          {gbp.format(EXAMPLE.loanMonthly)} a month and{" "}
          {gbp.format(EXAMPLE.loanTotal)} in total, and you own the
          car from day one with no mileage limit. PCP has the lowest
          monthly payment of the three and the highest total cost to
          own: {gbp.format(EXAMPLE.pcpExtraInterestVsHp)} more
          interest than HP, purely because the balloon sits there
          accruing interest for four years.
        </p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Route</th>
                <th className={thClass}>Monthly</th>
                <th className={thClass}>Total to own</th>
                <th className={thClass}>Interest</th>
                <th className={thClass}>Own the car</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>
                  PCP at 8.9% APR
                </td>
                <td className={tdClass}>{gbp.format(EXAMPLE.pcpMonthly)}</td>
                <td className={tdClass}>{gbp.format(EXAMPLE.totalToOwn)}</td>
                <td className={tdClass}>{gbp.format(EXAMPLE.costOfCredit)}</td>
                <td className={tdClass}>
                  Only after the {gbp.format(EXAMPLE_INPUT.balloon)}{" "}
                  balloon
                </td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>
                  Hire purchase at 8.9% APR
                </td>
                <td className={tdClass}>{gbp.format(EXAMPLE.hpMonthly)}</td>
                <td className={tdClass}>{gbp.format(EXAMPLE.hpTotal)}</td>
                <td className={tdClass}>{gbp.format(EXAMPLE.hpInterest)}</td>
                <td className={tdClass}>After the final payment</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>
                  Personal loan at 6.9% APR
                </td>
                <td className={tdClass}>{gbp.format(EXAMPLE.loanMonthly)}</td>
                <td className={tdClass}>{gbp.format(EXAMPLE.loanTotal)}</td>
                <td className={tdClass}>{gbp.format(EXAMPLE.loanInterest)}</td>
                <td className={tdClass}>From day one</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className={bodyClass}>
          The honest test of PCP is the sinking fund. If you intend
          to own the car, you need the{" "}
          {gbp.format(EXAMPLE_INPUT.balloon)} balloon ready at the
          end: saving for it alongside, before any savings interest,
          is {gbp.format(EXAMPLE.sinkingFundMonthly)} a month. PCP
          plus that saving is{" "}
          {gbp.format(EXAMPLE.pcpPlusSinkingMonthly)} a month — more
          than the HP payment of {gbp.format(EXAMPLE.hpMonthly)}.
          PCP only wins on monthly cost if you genuinely plan to
          hand the car back or part-exchange it. The car loan
          comparison on the{" "}
          <Link
            href="/salary-sacrifice-car-calculator"
            className={linkClass}
          >
            salary sacrifice car page
          </Link>{" "}
          makes the same point for employer schemes: compare totals,
          not monthlies.
        </p>
        <p className={bodyClass}>
          Small changes move the payment a lot, which is why the
          APR on your actual quote matters more than the advertised
          one. On the worked example, each extra point of APR adds
          roughly £13 to £14 a month:
        </p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>APR</th>
                <th className={thClass}>PCP monthly</th>
                <th className={thClass}>Total to own</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {APR_ROWS.map((row) => (
                <tr key={row.aprPercent}>
                  <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>
                    {row.aprPercent.toFixed(1)}%
                    {row.aprPercent === EXAMPLE_INPUT.aprPercent
                      ? " (worked example)"
                      : ""}
                  </td>
                  <td className={tdClass}>{gbp.format(row.monthly)}</td>
                  <td className={tdClass}>{gbp.format(row.total)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={bodyClass}>
          The balloon is not PCP&apos;s only downside against HP
          and a loan. Mileage and condition stipulations police how
          you use a car you do not yet own, the halfway exit point
          arrives much later, and a personal loan at a lower APR
          often costs far less interest in total —{" "}
          {gbp.format(EXAMPLE.loanInterest)} against{" "}
          {gbp.format(EXAMPLE.costOfCredit)} here — while leaving
          you free to sell the car whenever you like.
        </p>
        <p className={bodyClass}>
          Deposit works the same way in reverse: no deposit is{" "}
          {gbp.format(DEPOSIT_ROWS[0].monthly)} a month and{" "}
          {gbp.format(DEPOSIT_ROWS[0].total)} to own, while{" "}
          {gbp.format(DEPOSIT_ROWS[2].deposit)} down is{" "}
          {gbp.format(DEPOSIT_ROWS[2].monthly)} a month and{" "}
          {gbp.format(DEPOSIT_ROWS[2].total)} to own.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          What happens at the end of a PCP deal?
        </h2>
        <p className={bodyClass}>
          You have three options, and the right one depends on what
          the car is actually worth against the{" "}
          {gbp.format(EXAMPLE_INPUT.balloon)} guaranteed future
          value. Pay the balloon, plus any option-to-purchase fee of
          roughly £10 to £500, and the car is yours. Hand it back
          and, within the mileage allowance and fair wear and tear,
          you owe nothing more even if the car is worth less than
          the balloon — that shortfall is the lender&apos;s loss,
          and it is the real protection PCP sells. To be clear:
          there is no shortfall bill for handing back a car worth
          less than its guaranteed future value — the guarantee is
          the point of the GFV. The only hand-back charges are
          excess mileage and damage beyond fair wear and tear. Or
          part-exchange
          it: value above the balloon is equity towards the next
          car&apos;s deposit, and another dealer may settle the
          finance for you, so you are not tied to the same brand.
          Refinancing the balloon is a fourth practical route, but
          it means paying interest for longer on an older car.
        </p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Car worth at the end</th>
                <th className={thClass}>Against the balloon</th>
                <th className={thClass}>Sensible move</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>
                  {gbp.format(EQUITY_ROWS[0].endValue)}
                </td>
                <td className={tdClass}>
                  {gbp.format(Math.abs(EQUITY_ROWS[0].equity))} below
                </td>
                <td className={tdClass}>
                  Hand it back — the lender absorbs the shortfall
                </td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>
                  {gbp.format(EQUITY_ROWS[1].endValue)}
                </td>
                <td className={tdClass}>Exactly the balloon</td>
                <td className={tdClass}>
                  Any option costs the same; choose on whether you
                  want the car
                </td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>
                  {gbp.format(EQUITY_ROWS[2].endValue)}
                </td>
                <td className={tdClass}>
                  {gbp.format(EQUITY_ROWS[2].equity)} of equity
                </td>
                <td className={tdClass}>
                  Part-exchange it, or pay the balloon and sell it
                  yourself
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className={bodyClass}>
          Do not budget on equity. The guaranteed value is set so
          the lender expects the car to be worth about that much;
          equity is a possible bonus, not a savings plan. If you are
          saving for the balloon, remember it is a fixed cash sum
          due in four years — the{" "}
          <Link href="/uk-inflation-calculator" className={linkClass}>
            UK inflation calculator
          </Link>{" "}
          shows what that sum is worth in today&apos;s money, which
          cuts both ways: inflation shrinks the real burden of the
          balloon, but it also shrinks idle savings set aside for
          it. Tell the lender your end-of-term choice in advance
          rather than letting the agreement default to collecting
          the balloon.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          What are PCP mileage limits and excess charges?
        </h2>
        <p className={bodyClass}>
          Every PCP agreement sets an annual mileage allowance,
          commonly 8,000 to 12,000 miles a year, and the guaranteed
          future value assumes you stick to it. A higher allowance
          means a lower balloon and higher monthlies, so the
          allowance is a price lever, not a formality. Miles over
          the total allowance are charged per mile if you hand the
          car back or part-exchange: typically 5p to 15p a mile on
          mainstream cars, more for premium models, and some quotes
          add VAT on top. The arithmetic is unforgiving — 5,000
          miles over at 10p is £500, and 12,000 miles over at 8p is
          £960, due at the exact moment you are also finding a
          deposit for the next car. There is no excess charge if you
          pay the balloon and keep the car.
        </p>
        <p className={bodyClass}>
          Set the allowance from your real driving, not your hopes.
          The calculator above takes your expected miles and the
          pence-per-mile charge and adds the result to the hand-back
          total, so you can see the cost before you sign. If your
          odometer or trip records are in kilometres, convert them
          with the{" "}
          <Link href="/miles-to-km-converter" className={linkClass}>
            miles to km converter
          </Link>{" "}
          first. Mileage also drives your running costs: the{" "}
          <Link href="/miles-per-gallon-calculator" className={linkClass}>
            miles per gallon calculator
          </Link>{" "}
          turns the same annual miles into a fuel bill, and the{" "}
          <Link href="/litres-to-gallons-converter" className={linkClass}>
            litres to gallons converter
          </Link>{" "}
          handles the pump-price side. Damage beyond fair wear and
          tear is charged on hand-back too — ask for the
          lender&apos;s fair wear and tear policy at the start, not
          at the inspection.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Can you hand the car back early?
        </h2>
        <p className={bodyClass}>
          Yes, through voluntary termination. Most PCP agreements
          are a form of hire purchase, so sections 99 and 100 of the
          Consumer Credit Act 1974 give you the right to end the
          agreement before the final payment falls due, with your
          liability capped at half the total amount payable — deposit,
          all monthlies, interest, fees and the balloon included —
          less what you have already paid. That last part is the
          catch: because the balloon counts in the total, the
          halfway point on PCP arrives late. On the worked example
          half of {gbp.format(EXAMPLE.totalToOwn)} is{" "}
          {gbp.format(EXAMPLE.vtHalf)}, and deposit plus monthlies
          only reach it at month {EXAMPLE.vtMonthReached} of 48. At
          month 24 you would need a top-up of{" "}
          {gbp.format(VT_TOP_UP_MONTH_24)} to terminate. The same car
          on hire purchase reaches its halfway point far earlier,
          because there is no balloon inflating the total.
        </p>
        <p className={bodyClass}>
          Mid-term negative equity is the shock behind many early
          exits: in the first years the car usually depreciates
          faster than the balance falls, so a settlement figure can
          exceed what the car is worth, and part-exchanging early
          means covering that gap yourself or rolling it into the
          next deal. Voluntary termination is a legal right, not a
          default, but
          it is recorded on your credit file, and arrears or charges
          for damage and excess mileage are still owed. It is
          different from voluntary surrender, where you hand the car
          back before paying half and still owe the shortfall. It
          does not apply to lease (PCH) agreements or personal
          loans. Treat it as an emergency exit for a genuine change
          in circumstances — a job loss, a car that no longer fits
          your life — rather than a plan. If the payment itself is
          the problem, check it against your{" "}
          <Link href="/monthly-salary-calculator" className={linkClass}>
            monthly salary
          </Link>{" "}
          and take-home pay before signing, while changing your mind
          is still free.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Is PCP worth it?
        </h2>
        <p className={bodyClass}>
          PCP suits drivers who want a newer car every few years,
          value the hand-back guarantee, drive a predictable mileage
          within the allowance, and would rather keep cash back than
          tie it up in a car. It suits you badly if you drive high
          or unpredictable miles, want to own the car outright at
          the lowest total cost, keep cars for many years, or would
          struggle to find the balloon or the next deposit at the
          end. The monthly payment is the marketing number; the
          decision numbers are the total to own, the total to hand
          back, and what happens if the car is worth less than the
          balloon.
        </p>
        <p className={bodyClass}>
          Rates decide a lot of it. As illustrative December 2026
          figures, checked against MoneySavingExpert, MoneyHelper
          and FCA material on 11 December 2026: manufacturer-subsidised
          new-car deals ran from 0% to about 3.9% APR, mainstream
          dealer and broker representative APRs were roughly 7.6% to
          9.9%, weaker credit could mean 12% or more, and good-credit
          personal loans started from about 5.9%. A subsidised 0%
          PCP with a deposit contribution can beat every alternative;
          a 12% PCP on a used car rarely does. Remember what
          representative APR means: the lender reasonably expects at
          least 51% of customers from that promotion to get that rate
          or lower, so up to 49% can be offered more. Your quote,
          after the credit check, is the only rate that counts. If a
          company car is the alternative, the{" "}
          <Link href="/p11d-calculator" className={linkClass}>
            P11D calculator
          </Link>{" "}
          covers the benefit-in-kind tax side of that comparison.
        </p>
      </section>

<section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Can you sell or trade in a PCP car early — and what credit score do you need?
        </h2>
        <p className={bodyClass}>
          Not until the finance is settled, because on PCP the finance company owns the car until the balloon payment is made — you are the keeper, not the owner. Selling or trading in early is still possible: ask the lender for a settlement figure (it includes the balloon), and either settle it yourself or let a dealer settle it as part of the deal. Worked example, illustrative December 2026: if the settlement figure is £18,000 and the car is worth £19,500, you have £1,500 of equity to keep or put towards the next car; if the car is worth £16,500, there is a £1,500 shortfall to find in cash. Selling the car privately without settling first is not a legal shortcut.
        </p>
        <p className={bodyClass}>
          There is no single credit score that unlocks PCP. Lenders run their own credit and affordability checks, and the score mainly moves the APR you are offered: strong credit can reach subsidised rates, while weaker credit is priced higher, which is why the representative APR only has to be given to 51% of accepted applicants. PCP also affects your credit file like any credit agreement — on-time payments help, missed payments harm — and the full balloon-inclusive balance can count when other lenders assess affordability, for example for a mortgage.
        </p>
        <p className={bodyClass}>
          PCP on a used car, even a 7-year-old one, is offered by many lenders, but age and mileage limits vary and the guaranteed future value is lower, so monthly payments are not automatically cheap. Compare the total cost to own and the APR against hire purchase and a personal loan above, not the monthly figure alone — and if you expect to change cars every few years, compare leasing too: a lease (personal contract hire) is usually a lower monthly payment with no option to buy at the end, while PCP keeps that option open. Our <Link href="/salary-sacrifice-car-calculator" className={linkClass}>salary sacrifice car calculator</Link> covers the other route many employees now compare against PCP.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Methodology and limitations
        </h2>
        <p className={bodyClass}>
          The calculator solves the present-value identity L = monthly
          payments plus the discounted balloon, converting APR to an
          effective monthly rate, r = (1 + APR)^(1/12) − 1. Hire
          purchase and the personal loan are the same formula with a
          balloon of zero. Excess mileage is miles over the allowance,
          scaled by the term, times the pence-per-mile charge, and is
          added to the hand-back total only. The voluntary termination
          figure is half the total amount payable including the
          balloon and any option fee, excluding arrears and damage
          charges. APRs on this page (8.9% PCP, 6.9% loan, and the
          ranges quoted) are illustrative December 2026 figures from
          MoneySavingExpert, MoneyHelper and FCA material checked 11
          December 2026 — they are not quotes, and your rate depends
          on the lender, the car and your credit file. Lender figures
          may differ by a few pounds a month because of fees, payment
          dates and rate convention, so check the total amount payable
          on your own quote. This page is general information, not
          financial advice.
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

      <RelatedCalculators href="/personal-contract-purchase-calculator" />
      <ShareButtons />
      <ReviewCard />
      <SubscribeBox />
    </div>
  );
}
