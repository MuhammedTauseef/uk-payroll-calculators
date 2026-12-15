import type { Metadata } from "next";
import { pageMetadata } from "@/utils/metadata";
import Link from "next/link";
import { LabourForecastingCalculator } from "@/components/LabourForecastingCalculator";
import { PAYE_RATES_LABEL, RATES_LAST_VERIFIED } from "@/lib/rates";

export const metadata: Metadata = pageMetadata(
  "/labour-forecasting-calculator",
  "Labour Forecasting Calculator UK — Hours, Staff & Labour Cost %",
  "Free UK labour forecasting calculator: forecast sales in, labour hours, staff needed and labour cost percentage out — including employer on-costs. Plus an SME vs enterprise software comparison.",
);

const linkClass =
  "font-semibold text-brand-700 dark:text-brand-300 underline decoration-brand-300 underline-offset-2 hover:text-brand-800 dark:hover:text-brand-300";
const paraClass =
  "max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300";
const h2Class = "text-xl font-semibold text-slate-900 dark:text-slate-50";

const ROWS = [
  { name: "Deputy", bestFor: "SME hospitality and retail rotas", forecasting: "Scheduling with sales-based labour forecasting in higher plans", price: "Per-user pricing by plan — confirm on the provider site" },
  { name: "Rotageek", bestFor: "UK retail and hospitality chains", forecasting: "Demand forecasting built for UK shift patterns", price: "Quote-based — confirm on the provider site" },
  { name: "Fourth", bestFor: "Hospitality groups", forecasting: "Labour forecasting tied to sales and bookings", price: "Quote-based — confirm on the provider site" },
  { name: "Workforce.com", bestFor: "Mid-size shift-based employers", forecasting: "Exact-match labour forecasting product", price: "Demo-gated pricing — confirm on the provider site" },
  { name: "Zellis", bestFor: "Large UK and Ireland employers", forecasting: "Enterprise workforce forecasting", price: "Quote-based, demo-led — confirm on the provider site" },
  { name: "Workday / Dayforce", bestFor: "Enterprise workforce planning", forecasting: "Labour planning inside a full HR suite", price: "Quote-based enterprise pricing — confirm on the provider site" },
];

const FAQS = [
  {
    question: "How do you forecast labour demand?",
    answer:
      "Start from demand, not from last week's rota. Forecast sales (or bookings, covers, footfall or units) for the week, decide the sales per labour hour you can realistically achieve, and divide: forecast sales ÷ sales per labour hour = labour hours needed. Then split those hours across days using your trading pattern — most businesses do 60–70% of weekly sales across Friday to Sunday — and check each day against minimum staffing for opening, closing and legal breaks. The calculator above does the weekly maths; the day split is where local knowledge earns its keep.",
  },
  {
    question: "How do you calculate labour demand in hours and staff?",
    answer:
      "Hours first: £20,000 of forecast sales at £65 of sales per labour hour needs about 308 labour hours. Staff second: 308 hours at an average of 30 hours per person is roughly 10.3 people — so a team of 11 with some part-time flexibility, not 10 people stretched. Always round staff up and hours to whole shifts; a forecast that needs 3.4 people on a Tuesday means 4 people or a shorter trading day, and pretending otherwise is how service collapses at peak.",
  },
  {
    question: "Can Excel be used for labour forecasting?",
    answer:
      "Yes — and for a single site it is often enough. A simple sheet with forecast sales by day, sales per labour hour, hours needed, average rate and on-costs does everything the calculator above does, and you can keep history to improve the forecast. Excel breaks down when several managers edit rotas, when you need demand by hour rather than by day, or when absence and holiday cover must feed in automatically. That is the point where forecasting software starts paying for itself.",
  },
  {
    question: "What is a good labour cost percentage?",
    answer:
      "It depends on the sector: hospitality often targets 25–35% of sales including on-costs, retail commonly runs lower, and care or cleaning contracts can run far higher because labour is the product. The useful comparison is against your own history at the same sales level, not a universal benchmark. What matters is that the percentage includes employer National Insurance, pension and holiday accrual — a wage-only percentage flatters the rota by roughly a fifth.",
  },
  {
    question: "What on-cost percentage should I add to wages?",
    answer:
      "For most UK employers, 20–25% on top of gross wages is a realistic planning figure: employer National Insurance at 15% above the £5,000 secondary threshold, minimum pension contributions of 3% of qualifying earnings, and holiday accrual of 12.07% for irregular-hours staff (or the cost of covering salaried staff holidays). Your exact figure depends on pay levels and pension scheme — our employer cost calculator works it out per employee, and you can put that percentage into the forecasting calculator above.",
  },
  {
    question: "How accurate is a sales-based labour forecast?",
    answer:
      "Within about 10% on hours for a stable business, if the sales forecast itself is honest. The two big error sources are an optimistic sales forecast and a sales-per-labour-hour target borrowed from a busier site. Track forecast versus actual sales and hours every week for a month and your own ratio will beat any industry average. Weather, local events and payday weekends move hospitality and retail demand more than most models admit — note them in the sheet.",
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

export default function LabourForecastingCalculatorPage() {
  return (
    <div className="space-y-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <section className="space-y-3">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-4xl">
          Labour Forecasting Calculator UK
        </h1>
        <p className={paraClass}>
          Labour forecasting software is mostly enterprise-priced and
          demo-gated, but the maths underneath it is simple: forecast sales
          divided by sales per labour hour gives the hours you need, and
          hours at your average rate plus employer on-costs gives the true
          labour cost. This free calculator does that for a UK employer —
          including National Insurance, pension and holiday on-costs — and
          the guide below compares when a spreadsheet is enough and when
          software earns its fee. Cost a single employee first with our{" "}
          <Link href="/employer-cost-calculator" className={linkClass}>employer cost calculator</Link>,
          then forecast the week here.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>Forecast your labour hours and cost</h2>
        <p className={paraClass}>
          The default figures are a worked example: £20,000 of weekly sales
          at £65 per labour hour needs about 308 hours, roughly 10 staff at
          30 hours each, and at the April 2026 National Living Wage of
          £12.71 with 22% on-costs the labour bill is about £4,780 — 23.9%
          of sales. Change any figure to your own trading reality and save
          the result as an image or PDF for the rota meeting.
        </p>
        <LabourForecastingCalculator />
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>The method, step by step</h2>
        <p className={paraClass}>
          First, forecast demand in money or units: last year&apos;s same
          week, adjusted for price changes, local events and trend, is
          usually a better starting point than last week. Second, set sales
          per labour hour from your own till and rota history — divide a
          normal week&apos;s sales by the hours actually worked, including
          managers on shift. Third, convert hours to people using realistic
          contracted hours, and check minimum cover: opening, closing,
          breaks and any lone-working rules set a floor no forecast can go
          below. Fourth, cost it with on-costs, not wages alone. Finally,
          compare forecast to actual every week; a forecast nobody checks
          drifts into fiction within a month.
        </p>
        <p className={paraClass}>
          Two UK specifics catch people out. Holiday accrual for
          irregular-hours and part-year workers is 12.07% of hours worked
          for leave years from April 2024, so a zero-hours-heavy rota
          carries that cost whether you budget it or not — our{" "}
          <Link href="/holiday-pay-calculator" className={linkClass}>holiday pay calculator</Link>{" "}
          shows the per-person figure. And employer National Insurance is
          15% above a £5,000 secondary threshold per employee, which makes
          several part-timers cheaper in NI than one full-timer on the same
          total hours — the{" "}
          <Link href="/employer-national-insurance-calculator" className={linkClass}>employer National Insurance calculator</Link>{" "}
          proves it on your own numbers.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>SME tools vs enterprise software</h2>
        <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
          <table className="w-full min-w-[640px] text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className="px-4 py-2 font-semibold text-slate-700 dark:text-slate-300">Product</th>
                <th className="px-4 py-2 font-semibold text-slate-700 dark:text-slate-300">Best for</th>
                <th className="px-4 py-2 font-semibold text-slate-700 dark:text-slate-300">Forecasting</th>
                <th className="px-4 py-2 font-semibold text-slate-700 dark:text-slate-300">UK price</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {ROWS.map((r) => (
                <tr key={r.name}>
                  <td className="px-4 py-2 font-medium text-slate-900 dark:text-slate-50">{r.name}</td>
                  <td className="px-4 py-2">{r.bestFor}</td>
                  <td className="px-4 py-2">{r.forecasting}</td>
                  <td className="px-4 py-2">{r.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={paraClass}>
          Notice what the table cannot show: almost nobody publishes a
          price. Forecasting is sold by demo to chains, which is why a
          single-site employer ends up doing the same maths in a spreadsheet
          or with the calculator above. Buy software when you need
          hour-by-hour demand curves, multi-site rotas, absence cover built
          in, or till/POS integration — not for the weekly hours calculation
          itself. If absence cover is your real pain, our{" "}
          <Link href="/sickness-absence-management-software" className={linkClass}>sickness absence management software guide</Link>{" "}
          covers that shortlist, and the wider HR tools sit in the{" "}
          <Link href="/best-hr-software-for-small-business-uk" className={linkClass}>best HR software for small business guide</Link>.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>How this guide is put together</h2>
        <p className={paraClass}>
          UK Payroll Calculators is a free calculator site for UK employers
          and employees. Product descriptions come from each provider&apos;s
          own published pages, checked in December 2026; where pricing is
          quote-based or demo-gated the table says so rather than inventing
          a figure, and this page carries no links to providers&apos;
          websites. Rates used in the worked example are the April 2026
          National Living Wage (£12.71 for workers 21 and over) and the
          2026/27 employer National Insurance rules — check your own pay
          mix against our{" "}
          <Link href="/minimum-wage-calculator" className={linkClass}>minimum wage calculator</Link>{" "}
          before locking a rota.
        </p>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Guide checked: {RATES_LAST_VERIFIED}. Calculator rates on this site: {PAYE_RATES_LABEL}.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className={h2Class}>Frequently asked questions</h2>
        <div className="space-y-4">
          {FAQS.map((f) => (
            <div key={f.question} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm">
              <h3 className="text-base font-semibold text-slate-900 dark:text-slate-50">{f.question}</h3>
              <p className="mt-1 max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">{f.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <h2 className={h2Class}>Related calculators and guides</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Link href="/employer-cost-calculator" className="group block rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-300 dark:hover:border-brand-700 hover:shadow-md">
            <h3 className="text-base font-semibold text-slate-900 dark:text-slate-50">Employer Cost Calculator</h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">The true cost of one employee — salary, employer NI, pension and holiday — to set your on-cost percentage.</p>
            <span className="mt-2 inline-block text-sm font-semibold text-brand-700 dark:text-brand-300">Open the calculator →</span>
          </Link>
          <Link href="/best-hr-software-for-small-business-uk" className="group block rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-brand-300 dark:hover:border-brand-700 hover:shadow-md">
            <h3 className="text-base font-semibold text-slate-900 dark:text-slate-50">Best HR Software for Small Business UK</h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">The wider HR shortlist — rotas, absence, documents and payroll — compared for UK small employers.</p>
            <span className="mt-2 inline-block text-sm font-semibold text-brand-700 dark:text-brand-300">Read the guide →</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
