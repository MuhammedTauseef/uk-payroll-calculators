import type { Metadata } from "next";
import { pageMetadata } from "@/utils/metadata";
import Link from "next/link";
import AnnuityQuoteCalculator from "@/components/AnnuityQuoteCalculator";
import {
  calculateAnnuityQuote,
  ANNUITY_TABLE,
  ANNUITY_TABLE_AGES,
  ANNUITY_QUOTE_RATES_DATE,
  type AnnuityQuoteInput,
} from "@/lib/annuity-quote";
import { DRAWDOWN_CONSTANTS } from "@/lib/pension-drawdown";
import { AppConfig } from "@/utils/AppConfig";
import SubscribeBox from "@/components/SubscribeBox";
import ReviewCard from "@/components/ReviewCard";
import ShareButtons from "@/components/ShareButtons";
import RelatedCalculators from "@/components/RelatedCalculators";

export const metadata: Metadata = pageMetadata(
  "/annuity-quote-calculator",
  "Annuity Quote Calculator UK — Instant Quote & Best-Buy Rates",
  "Free annuity quote calculator and annuity rates calculator in one: an instant estimate for your own pot — single or joint life, level, 3% or RPI-linked, guarantee periods, health uplift, after tax — priced from the dated Hargreaves Lansdown best-buy rates table, printed in full on the page. No email, no sign-up.",
);

const gbp = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
  maximumFractionDigits: 0,
});

const linkClass =
  "font-semibold text-brand-700 dark:text-brand-300 underline decoration-brand-300 underline-offset-2 hover:text-brand-800 dark:hover:text-brand-300";

const tableWrapClass =
  "overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm";
const thClass = "px-4 py-2 font-semibold text-slate-700 dark:text-slate-300";
const tdClass = "px-4 py-2";

const quoteBase: AnnuityQuoteInput = {
  pot: 100000,
  taxFreePercent: 0,
  age: 65,
  lifeType: "single",
  escalation: "level",
  guaranteeYears: 0,
  enhanced: false,
  inflationPercent: 2.5,
  statePensionAnnual: 0,
  otherIncomeAnnual: 0,
  taxRegion: "rUK",
};

// Worked examples — computed by the same engine the calculator
// runs, from the same published table, so the page can never
// disagree with itself.
const ex200Level = calculateAnnuityQuote({ ...quoteBase, pot: 200000 });
const ex200Joint = calculateAnnuityQuote({
  ...quoteBase,
  pot: 200000,
  lifeType: "joint",
  partnerAge: 62,
  survivorPercent: 50,
});
const ex200Rpi = calculateAnnuityQuote({
  ...quoteBase,
  pot: 200000,
  escalation: "rpi",
  guaranteeYears: 5,
});
const ex100Tf = calculateAnnuityQuote({ ...quoteBase, taxFreePercent: 25 });
const ex300 = calculateAnnuityQuote({ ...quoteBase, pot: 300000 });
const ex100 = calculateAnnuityQuote(quoteBase);
const ex100Joint = calculateAnnuityQuote({
  ...quoteBase,
  lifeType: "joint",
  partnerAge: 62,
  survivorPercent: 50,
});
const fullStatePension = DRAWDOWN_CONSTANTS.fullNewStatePension;

const EXAMPLE_ROWS = [
  {
    label: "Single life, level, no guarantee",
    result: ex200Level,
    note: "The headline basis — the highest starting income, and the one that never rises.",
  },
  {
    label: "Joint life 50%, level, no guarantee (partner aged 62)",
    result: ex200Joint,
    note: "Half the income continues to the surviving partner for the rest of their life.",
  },
  {
    label: "Single life, RPI-linked, 5-year guarantee",
    result: ex200Rpi,
    note: "Starts lower, rises with inflation, and is paid for at least 5 years.",
  },
];

const FAQS: { question: string; answer: string }[] = [
  {
    question: "How much will a £100,000 annuity pay in the UK?",
    answer: `On the best-buy rates of ${ANNUITY_QUOTE_RATES_DATE}, £100,000 used to buy an annuity at 65, single life, level payments, no guarantee, pays ${gbp.format(ex100.annualIncome)} a year — ${gbp.format(ex100.monthlyIncome)} a month — for life. Age moves it more than anything: the same £100,000 pays ${gbp.format(calculateAnnuityQuote({ ...quoteBase, age: 60 }).annualIncome)} a year at 60 and ${gbp.format(calculateAnnuityQuote({ ...quoteBase, age: 75 }).annualIncome)} at 75. Take the usual 25% tax-free cash first and £75,000 is left to buy, paying ${gbp.format(ex100Tf.annualIncome)} a year. Every option you add — a partner's income after your death, inflation protection, a guarantee period — lowers the starting figure in exchange for the protection, and the rates themselves move weekly with gilt yields.`,
  },
  {
    question: "Is 7% a good annuity rate?",
    answer: `It depends on your age and the options in the quote. The best-buy single-life level rate at 65 on ${ANNUITY_QUOTE_RATES_DATE} was 8.18% — ${gbp.format(ex100.annualIncome)} a year per £100,000 — so a 7% quote at 65 is below the best in the market and worth shopping around on: the gap between the best and worst quotes at 65 was about £1,500 a year per £100,000 in October 2026 MoneyHelper-table figures. At 60 the best-buy rate was 7.41%, so 7% there is respectable. And for a joint-life or inflation-linked annuity, which start lower by design, a genuine 7% would be unusually strong. The rate alone is never the whole answer — a lower rate that rises with inflation can pay more over a long retirement than a higher level rate.`,
  },
  {
    question: "Can my wife or husband inherit my annuity?",
    answer:
      "Only if you buy that protection at the start — it cannot be added later. A single-life annuity stops when you die, whenever that is, and nothing passes on. Two options change that. A joint-life annuity keeps paying your partner after your death — 50% of the income is the common choice, 100% is available and costs more; on £100,000 at 65 the 50% version pays £7,617 a year instead of £8,177, about 7% less, and then pays half of that to the survivor for life. A guarantee period is the other route: the income is paid for at least 5 or 10 years even if you die inside the term, with the remaining payments going to your estate or a named beneficiary. What you cannot do is leave the annuity itself as an asset — once bought, the pot is exchanged for the income.",
  },
  {
    question: "What is the best annuity rate right now?",
    answer: `The rates on this page are Hargreaves Lansdown's best-buy table of ${ANNUITY_QUOTE_RATES_DATE}: at 65, ${gbp.format(ex100.annualIncome)} a year per £100,000 for single life, level, no guarantee — an 8.18% rate — rising to £10,209 per £100,000 at 75 and £8,753 at 65 for the table's smoker profile. Best-buy tables are republished weekly because annuity prices follow gilt yields, so the honest answer to "right now" is always a dated one — which is why the date is printed next to every figure here. A personal best rate also depends on your health, postcode and options: the government-backed MoneyHelper comparison tool gathers real quotes from every provider once you answer its health questions.`,
  },
  {
    question: "What is a better option than an annuity?",
    answer:
      "For some people, drawdown — and for many, a blend of the two. Drawdown keeps the pot invested and flexible: on a cautious footing the same £100,000 supports roughly £3,500–£4,000 a year of withdrawals, far less than the annuity's £8,177, but the money stays yours, withdrawals can rise or pause, and what is left can pass to your family. The annuity pays more because the capital is given up and the risk of living long is pooled across everyone who buys one. The middle route is an underpin: cover the essentials — bills, food, housing — with the State Pension plus an annuity bought with part of the pot, and keep the rest in drawdown for the flexible years. There is no universally better option; there is only the better fit for which risk worries you more — running out, or giving the money up.",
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
  name: "Annuity Quote Calculator UK",
  url: `${AppConfig.siteUrl}/annuity-quote-calculator`,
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

export default function AnnuityQuoteCalculatorPage() {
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
          Annuity Quote Calculator UK
        </h1>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          An instant annuity quote for your own pot — not a range, not
          a callback, and no email address demanded before you see a
          number. Set the pot, your age and the options that change
          the price — single or joint life, level, 3% or RPI-linked
          payments, a guarantee period, a health uplift — and the
          estimate is worked out on the page from Hargreaves
          Lansdown&apos;s published best-buy rates of{" "}
          {ANNUITY_QUOTE_RATES_DATE}, with the tax on the income shown
          alongside. The full rates table is printed below, so you
          can check every figure yourself.
        </p>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          This is an estimate, not a quote: real quotes are priced
          live by each provider on your health and postcode, and are
          usually guaranteed for around 14 days once issued. What this
          page gives you is the honest shape of the answer — enough to
          know what a fair quote looks like before anyone asks for
          your phone number.
        </p>
      </section>

      <AnnuityQuoteCalculator />

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          A worked example: £200,000 at 65
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          The pot size readers ask about most, on the rates of{" "}
          {ANNUITY_QUOTE_RATES_DATE}, with the whole £200,000 used to
          buy and no tax-free cash taken first. Three versions of the
          same purchase show what each option costs:
        </p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>£200,000 bought at 65</th>
                <th className={thClass}>Income a year</th>
                <th className={thClass}>Income a month</th>
                <th className={thClass}>What the option does</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {EXAMPLE_ROWS.map((row) => (
                <tr key={row.label}>
                  <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>
                    {row.label}
                  </td>
                  <td className={tdClass}>{gbp.format(row.result.annualIncome)}</td>
                  <td className={tdClass}>{gbp.format(row.result.monthlyIncome)}</td>
                  <td className={tdClass}>{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Two more shapes worth seeing. Take the 25% tax-free cash
          first from a £100,000 pot and the remaining £75,000 buys{" "}
          {gbp.format(ex100Tf.annualIncome)} a year — which, added to
          the full new State Pension of {gbp.format(fullStatePension)},
          makes {gbp.format(fullStatePension + ex100Tf.annualIncome)}{" "}
          a year of guaranteed income with £25,000 already in hand.
          And the £300,000 question: at 65, single life and level, it
          pays {gbp.format(ex300.annualIncome)} a year —{" "}
          {gbp.format(ex300.monthlyIncome)} a month. Every one of
          these figures is the calculator above on the same inputs,
          so they cannot drift apart.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Annuity rates calculator: the best-buy rates behind every quote
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Every estimate on this page is priced from this table —
          Hargreaves Lansdown&apos;s best-buy annuity rates of{" "}
          {ANNUITY_QUOTE_RATES_DATE}, the weekly table the independent
          sector works from. The figures are the yearly income a
          £100,000 purchase buys, paid monthly in advance, for an
          average postcode; joint life assumes a partner three years
          younger. The table is refreshed weekly as new best-buy
          rates are published — the date above is the one to check.
        </p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Annuity type (per £100,000)</th>
                {ANNUITY_TABLE_AGES.map((age) => (
                  <th key={age} className={thClass}>Age {age}</th>
                ))}
                <th className={thClass}>Age 65, smoker</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {ANNUITY_TABLE.map((row) => (
                <tr key={row.key}>
                  <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>
                    {row.label}
                  </td>
                  {row.per100k.map((value) => (
                    <td key={value} className={tdClass}>{gbp.format(value)}</td>
                  ))}
                  <td className={tdClass}>{gbp.format(row.smokerAt65)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Read the table the way the market prices it. Joint life
          costs about 7% of the starting income at 65 — £7,617
          against £8,177 per £100,000 — because the provider expects
          to pay for longer. Inflation protection costs about 31% at
          the start: the RPI-linked row pays £5,632 where the level
          row with the same guarantee pays £8,113. A smoker is quoted
          about 7% more at 65 (£8,753 against £8,177), because
          enhanced annuities price shorter lives with higher incomes.
          And age is the biggest lever of all: £7,407 at 60, £8,177
          at 65, £10,209 at 75. Two cells the table does not publish
          — a 100% survivor&apos;s pension and RPI-linked joint life —
          are the ones couples ask for most; the calculator prices
          them from the table&apos;s own steps and labels them
          estimates where it does.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Joint annuity calculator: a quote for two lives
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          A joint life annuity — the same product as a joint annuity —
          keeps paying after the first of you dies, at the share you
          choose today: 50% and 100% are the usual options. On
          £100,000 at 65 the published 50% rate is{" "}
          {gbp.format(ex100Joint.annualIncome)} a year against{" "}
          {gbp.format(ex100.annualIncome)} single life —{" "}
          {gbp.format(ex100.annualIncome - ex100Joint.annualIncome)}{" "}
          a year given up so that{" "}
          {gbp.format(ex100Joint.annualIncome / 2)} a year continues to
          the survivor for the rest of their life. Whether that is
          cheap or dear depends on the gap it fills: if the State
          Pension and a partner&apos;s own pensions already cover the
          essentials, the survivor may need little; if this annuity
          is the household&apos;s main income, 50% may not be enough
          and the 100% option — priced here from the table&apos;s own
          joint-life step and labelled an estimate — is the honest
          comparison to make. What happens if your partner dies
          first? Nothing changes: the full income keeps paying while
          you live. The income only steps down on the first death,
          whichever of you it is.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Level or inflation-linked? The trade in plain numbers
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          The level annuity&apos;s weakness is invisible in the
          headline quote: the payment never rises, so inflation
          spends it for you. At 2.5% inflation, £8,177 a year buys
          what about £6,390 buys today after 10 years, what about
          £4,990 buys today after 20, and under £3,900 after 30 — a
          retirement bought at 65 can easily run that long. The
          RPI-linked annuity starts at £5,632 per £100,000 precisely
          because it does not have that leak: its payments rise with
          inflation, so the starting figure is roughly what it still
          buys in 20 years&apos; time. The 3% fixed escalation sits
          between the two — it rises whether inflation cooperates or
          not. Neither is the right answer for everyone: a level
          income front-loads money into the active early years, when
          most people spend most; an inflation-linked income protects
          the frailer later years, when other income has usually
          thinned. The calculator shows your chosen income in
          today&apos;s money at year 20 and 30 so the trade is a
          number, not a slogan.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          The tax on annuity income
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Annuity income is pension income, taxed through PAYE at
          your marginal rate — there is no National Insurance on it.
          The figure that surprises people is how little of the
          personal allowance is usually left: the full new State
          Pension of {gbp.format(fullStatePension)} a year uses up
          all but £22 of the £12,570 allowance, so almost every pound
          of annuity income on top is taxed at 20% until total income
          passes £50,270, and at 40% beyond it. On the headline
          example — £8,177 a year at 65 on top of the full State
          Pension — the tax on the annuity slice is £1,631 a year,
          leaving £6,546. The calculator works this out for your own
          figures, Scotland included. One date to know: from April
          2027 the full new State Pension is expected to pass the
          frozen personal allowance altogether, so even small annuity
          incomes will be taxed from the first pound.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Annuity or drawdown?
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          The annuity is a swap: the pot for an income that cannot
          run out. Drawdown is the opposite trade — the pot stays
          invested, withdrawals flex, what is left can be inherited,
          and nothing is guaranteed. Per £100,000 at 65 the swap pays
          about £8,177 a year for life; cautious drawdown at 3.5–4%
          pays £3,500–£4,000 a year with the pot intact. The gap is
          the price of the guarantee, and it is also why the hybrid
          is so common: an annuity sized to cover the essentials —
          the underpin — with the rest left in drawdown. Run the same
          pot through our{" "}
          <Link href="/pension-drawdown-calculator" className={linkClass}>
            pension drawdown calculator
          </Link>{" "}
          for the year-by-year drawdown view with tax, try our{" "}
          <Link href="/annuity-calculator" className={linkClass}>
            annuity calculator
          </Link>{" "}
          for a simpler single-table estimate, and read our{" "}
          <Link href="/blog/pension-annuity-comparison-uk" className={linkClass}>
            guide to comparing annuity providers and rates
          </Link>{" "}
          for the side-by-side detail.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Before you buy: your own provider is rarely the best quote
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          You never have to buy from the company that holds your
          pension — the open market option lets any provider quote,
          and the spread is wide: in October 2026 MoneyHelper-table
          figures, the best level quote at 65 was £8,237 per £100,000
          and the lowest £6,703 — about £1,500 a year, for life, lost
          by not shopping around. Health answers move quotes as much
          as shopping around does: around 1,500 medical conditions
          can qualify for an enhanced annuity, and providers weigh
          them differently. When you are ready for real quotes, the
          government-backed{" "}
          <a
            href="https://www.moneyhelper.org.uk/guaranteed-income"
            className={linkClass}
            target="_blank"
            rel="noopener noreferrer"
          >
            MoneyHelper annuity comparison tool
          </a>{" "}
          gathers them from every provider without selling your
          details. A lifetime annuity is effectively irreversible
          once the cooling-off period passes, so the comparison is
          worth the hour it takes.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          How this calculator works
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          The engine prices your options from the published table
          above — nothing else. Where your exact combination is a
          published row, that row is used, scaled to your pot. Ages
          between the published points are interpolated in a straight
          line, the same treatment our drawdown calculator gives the
          same table. Three things the table does not publish are
          derived from its own steps and labelled estimates wherever
          they appear: the 100% survivor&apos;s pension (the 50%
          joint-life cost, doubled), the 10-year guarantee (the
          5-year cost, doubled), and the health uplift (the
          table&apos;s age-65 smoker uplift for the nearest matching
          annuity type, applied at every age). A partner who is not
          three years younger — the table&apos;s basis — shifts the
          lookup along the table&apos;s own age slope. Tax is the
          shared 2026/27 engine the rest of this site uses, so the
          after-tax figure here can never disagree with the drawdown
          calculator&apos;s. If a figure matters to a decision, treat
          this page as the rehearsal and a live quote as the
          performance.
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
          advice and not a quote. Estimates are scaled from Hargreaves
          Lansdown&apos;s published best-buy table of{" "}
          {ANNUITY_QUOTE_RATES_DATE}; annuity rates move weekly with
          gilt yields, and your own quotes will differ with your
          health, postcode and provider. Tax uses 2026/27 bands.
          Buying an annuity is usually irreversible after the
          cooling-off period — decisions of this size deserve
          regulated advice, and Pension Wise offers free guidance to
          the over-50s.
        </p>
      </section>

      <RelatedCalculators href="/annuity-quote-calculator" />
      <ShareButtons />
      <ReviewCard />
      <SubscribeBox />
    </div>
  );
}
