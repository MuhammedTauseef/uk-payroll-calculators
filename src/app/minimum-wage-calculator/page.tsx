import type { Metadata } from "next";
import { pageMetadata } from "@/utils/metadata";
import Link from "next/link";
import MinimumWageCalculator from "@/components/MinimumWageCalculator";
import { AppConfig } from "@/utils/AppConfig";
import SubscribeBox from "@/components/SubscribeBox";
import ReviewCard from "@/components/ReviewCard";
import ShareButtons from "@/components/ShareButtons";
import RelatedCalculators from "@/components/RelatedCalculators";

export const metadata: Metadata = pageMetadata(
  "/minimum-wage-calculator",
  "Minimum Wage Calculator UK — Check Pay for Workers & Employers",
  "Check hourly pay or a salary against the April 2026 minimum wage rates, including deductions, salary sacrifice and the accommodation offset — with the shortfall, arrears owed, and the employer's full top-up cost.",
);

const FAQS: { question: string; answer: string }[] = [
  {
    question: "What is the minimum wage rate in 2026?",
    answer:
      "From April 2026 the National Living Wage for workers aged 21 and over is £12.71 an hour. Workers aged 18 to 20 must be paid at least £10.85, and under-18s and eligible apprentices at least £8.00. The rates change every April — the April 2027 figures are already published: £13.21, £11.27 and £8.31.",
  },
  {
    question: "Can my employer deduct the cost of my uniform from my pay?",
    answer:
      "They can make the deduction, but if it pulls the pay that counts below the minimum wage for your age, they are breaking the law — even if you agreed to it in your contract. The same applies to tools, equipment, till shortages and training costs the employer requires. Deductions for things like tax, National Insurance and pension contributions you chose do not count against you in the same way; the checker above has a box for the deductions that do.",
  },
  {
    question: "Does my employer have to pay me for training time?",
    answer:
      "Yes, if the training is required for the job. Time spent on training, travelling between assignments, waiting at work to start, and arriving early because the job needs it all counts as working time. If those hours are unpaid, they drag your real hourly rate down — a common way salaried and hourly staff end up underpaid without either side noticing.",
  },
  {
    question: "What should I do if I am being underpaid?",
    answer:
      "Work out the shortfall first — the checker above gives you the hourly gap and the arrears for the weeks it has been happening. Then raise it with your employer; most cases are a payroll mistake and are put right. If they refuse, you can report it to HMRC, which investigates minimum wage complaints and can order arrears to be paid, or take the claim to an employment tribunal. Keep payslips and records of the hours you actually worked, including the unpaid ones.",
  },
  {
    question: "What happens to an employer who underpays?",
    answer:
      "HMRC can order the arrears to be paid in full and add a penalty of up to 200% of the underpayment. Employers are also publicly named. On top of the arrears themselves, the employer owes National Insurance and pension contributions on the top-up — the employer view in the checker above shows the full cost of putting it right, which is why fixing a mistake early is always cheaper.",
  },
  {
    question: "Do tips count towards the minimum wage?",
    answer:
      "No. Tips, gratuities and service charges never count towards the National Minimum Wage or National Living Wage, however they reach you — cash, card, through the payroll or shared out through a tronc. The rate your employer pays must reach the minimum for your age before any tips are added; if your pay only gets there once tips are included, you are being underpaid and the shortfall is arrears. You do still pay Income Tax on tips, and may have to pay National Insurance on them.",
  },
  {
    question: "Can I legally be paid less than the minimum wage?",
    answer:
      "Only in narrow cases. The lower rates already cover them: 18 to 20-year-olds (£10.85 from April 2026), under-18s and eligible apprentices (£8.00). Beyond that, the main lawful reductions are the accommodation offset where your employer provides housing, and genuine salary-sacrifice arrangements you have chosen. Deductions for uniform, tools or training that pull pay below your age rate are unlawful even if your contract allows them, and being paid a salary does not exempt you — the salary is divided by the hours actually worked.",
  },
  {
    question: "What is a Living Wage — and how is it different from the minimum wage?",
    answer:
      "Two different things share the name. The National Living Wage (£12.71 from April 2026, age 21 and over) is the government's legal minimum. The real Living Wage (£13.45 UK, £14.80 London for 2025–26) is a voluntary rate set by the Living Wage Foundation from the cost of living, paid by accredited employers who choose to go beyond the legal floor. Your employer must pay the first; nobody is legally required to pay the second.",
  },
  {
    question: "What is the minimum wage salary for 37.5 hours a week?",
    answer:
      "At the April 2026 National Living Wage of £12.71, 37.5 hours a week is £476.63 a week, £2,065.38 a month and £24,784.50 a year before tax. At the 18-to-20 rate of £10.85 it is £406.88 a week and £21,157.50 a year. From April 2027, when the rate rises to £13.21, the same 37.5 hours becomes £495.38 a week and £25,759.50 a year.",
  },
];

// Weekly and monthly pay at the April 2026 rates, by hours
// worked — plain multiplication of the GOV.UK rates in the
// table above (monthly = weekly x 52 / 12).
const HOURS_ROWS = [16, 20, 24, 30, 37.5, 40].map((hours) => ({
  hours,
  livingWeekly: hours * 12.71,
  livingMonthly: (hours * 12.71 * 52) / 12,
  youngWeekly: hours * 10.85,
  apprenticeWeekly: hours * 8.0,
}));
const gbp2 = (n: number) =>
  n.toLocaleString("en-GB", {
    style: "currency",
    currency: "GBP",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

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
  name: "Minimum Wage Calculator UK",
  url: `${AppConfig.siteUrl}/minimum-wage-calculator`,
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
const bodyClass =
  "max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300";
const linkClass =
  "font-semibold text-brand-700 dark:text-brand-300 underline decoration-brand-300 underline-offset-2 hover:text-brand-800 dark:hover:text-brand-300";
const h2Class = "text-xl font-semibold text-slate-900 dark:text-slate-50";

export default function MinimumWageCalculatorPage() {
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
          Minimum Wage Calculator UK
        </h1>
        {/* Answer-first intro (40–60 words). */}
        <p className={bodyClass}>
          Enter the pay and the real hours worked, and this checker
          compares the pay that counts against the April 2026 minimum
          wage for the worker&apos;s age. It allows for deductions,
          salary sacrifice and accommodation, then shows any shortfall,
          the arrears owed, and — for employers — the full cost of
          putting it right. It covers the whole UK; the rates are the
          same in all four nations.
        </p>
        <p className={bodyClass}>
          UK Payroll Calculators is a free UK hub of payroll and tax
          calculators built on the official GOV.UK figures. Most
          minimum wage checkers stop at pass or fail for the worker.
          This one also shows the employer&apos;s side — the top-up,
          the National Insurance and pension on it, and the arrears —
          because that is the number that decides what happens next.
        </p>
      </section>

      <MinimumWageCalculator />

      <section className="space-y-3">
        <h2 className={h2Class}>What is the UK minimum wage in 2026?</h2>
        <p className={bodyClass}>
          The rates below are the legal minimums per hour from 1
          April 2026, published by GOV.UK. For 2026/27 the National
          Living Wage is £12.71 an hour for workers aged 21 and over,
          per GOV.UK&apos;s National Minimum Wage and National Living
          Wage rates page. The April 2027 rates are already published
          too, and the checker above can use either set.
        </p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Age band</th>
                <th className={thClass}>From April 2026</th>
                <th className={thClass}>From April 2027</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>21 and over (National Living Wage)</td>
                <td className={tdClass}>£12.71</td>
                <td className={tdClass}>£13.21</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>18 to 20</td>
                <td className={tdClass}>£10.85</td>
                <td className={tdClass}>£11.27</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Under 18</td>
                <td className={tdClass}>£8.00</td>
                <td className={tdClass}>£8.31</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Apprentice*</td>
                <td className={tdClass}>£8.00</td>
                <td className={tdClass}>£8.31</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className={bodyClass}>
          *The apprentice rate only applies to apprentices under 19,
          or aged 19 and over in the first year of their
          apprenticeship. Everyone else gets the rate for their age.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>
          How much is 40 hours a week minimum wage in the UK?
        </h2>
        <p className={bodyClass}>
          For a worker aged 21 or over, 40 hours at £12.71 is £508.40
          a week, £2,203.07 a month and £26,436.80 a year before tax.
          At 37.5 hours the same rate gives £476.63 a week and
          £24,784.50 a year. At the same 40 hours, the floor for a
          worker aged 18 to 20 is £434.00 a week — £1,880.67 a
          month, £22,568.00 a year — and for an under-18 or an
          eligible apprentice it is £320.00 a week, £1,386.67 a
          month and £16,640.00 a year. Those are the gross
          figures — the{" "}
          <Link href="/payslip-calculator" className={linkClass}>
            payslip calculator
          </Link>{" "}
          shows what is left after tax and National Insurance, and the{" "}
          <Link href="/hourly-rate-converter" className={linkClass}>
            hourly rate converter
          </Link>{" "}
          turns any salary into its hourly rate the same way.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>Is a £25,000 salary below minimum wage in the UK?</h2>
        <p className={bodyClass}>
          It depends entirely on the hours. Spread over 37.5 hours a
          week, £25,000 is £12.82 an hour — just above the £12.71
          Living Wage. Spread over 40 hours it is £12.02 an hour,
          which is below the line for anyone 21 or over. At 45 hours
          it falls to £10.68. This is the trap for salaried staff: the
          contract hours may look fine, but every unpaid extra hour —
          staying late, opening up, the weekly meeting before the
          shift — pulls the real rate down. Once a salaried worker has
          used up their basic annual hours, the employer must pay at
          least the minimum wage for the extra hours on top. If you
          work part-time or your hours vary, the{" "}
          <Link href="/pro-rata-salary-calculator" className={linkClass}>
            pro-rata salary calculator
          </Link>{" "}
          works out the part-time equivalent first.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>What pulls pay below the minimum wage?</h2>
        <p className={bodyClass}>
          Four things catch people out, and the checker above has a
          box for each. <strong>Deductions</strong> for uniforms,
          tools or till shortages come off the pay that counts.{" "}
          <strong>Salary sacrifice</strong> — pension contributions or
          a cycle scheme swapped for pay — also comes off, and a
          sacrifice arrangement must never take cash pay below the
          minimum wage; the{" "}
          <Link href="/salary-sacrifice-calculator" className={linkClass}>
            salary sacrifice calculator
          </Link>{" "}
          shows the pay left after a sacrifice.{" "}
          <strong>Accommodation</strong> is the one benefit that
          counts: the offset is £11.10 a day for April 2026, per
          GOV.UK&apos;s accommodation guidance. Charge a live-in
          worker more than that and the excess comes off their pay;
          provide it free and the offset is added to their pay
          instead. And <strong>unpaid working time</strong> — training,
          travel between jobs, waiting to start — counts as hours
          worked whether it is paid or not. Sleep-in shifts are the
          exception: after the 2021 Supreme Court cases, only the
          time spent awake and working counts.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>Is the minimum wage going up in 2027 in the UK?</h2>
        <p className={bodyClass}>
          Yes — the April 2027 rates are already published, and the
          checker above can use them today. The Living Wage for 21 and
          over rises from £12.71 to £13.21, the 18 to 20 rate from
          £10.85 to £11.27, and the under-18 and apprentice rates from
          £8.00 to £8.31. At 37.5 hours a week that is another £975
          a year of pay per person, plus the employer National
          Insurance and pension on top. Employers who set
          next year&apos;s pay budgets now — and workers checking a
          pay offer that starts after April — should run the 2027
          setting rather than the current one, because a rate that is
          legal in March can be an underpayment in April without
          anyone&apos;s pay changing.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>
          Minimum wage by hours worked: weekly and monthly pay
        </h2>
        <p className={bodyClass}>
          Part-time hours are where minimum wage mistakes hide,
          because the weekly figure is small enough that a shortfall
          of a few pounds goes unnoticed. At the April 2026 rates,
          the legal floor for the common working patterns is:
        </p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Hours a week</th>
                <th className={thClass}>21 and over — weekly</th>
                <th className={thClass}>21 and over — monthly</th>
                <th className={thClass}>18 to 20 — weekly</th>
                <th className={thClass}>Under 18 / apprentice — weekly</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {HOURS_ROWS.map((r) => (
                <tr key={r.hours}>
                  <td
                    className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}
                  >
                    {r.hours} hours
                  </td>
                  <td className={tdClass}>{gbp2(r.livingWeekly)}</td>
                  <td className={tdClass}>{gbp2(r.livingMonthly)}</td>
                  <td className={tdClass}>{gbp2(r.youngWeekly)}</td>
                  <td className={tdClass}>{gbp2(r.apprenticeWeekly)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={bodyClass}>
          These are gross figures before tax and National Insurance,
          and they assume every hour is paid at the flat rate. Hours
          beyond the contract change the picture twice over: they
          must still clear the minimum wage floor, and many
          contracts pay them at a premium — the{" "}
          <Link href="/overtime-calculator" className={linkClass}>
            overtime calculator
          </Link>{" "}
          prices time-and-a-half and double time on the same hourly
          rate. And because the monthly column is an average
          (weekly × 52 ÷ 12), the amount on any one payslip varies
          with the pay days in the month; the{" "}
          <Link href="/monthly-salary-calculator" className={linkClass}>
            monthly salary calculator
          </Link>{" "}
          shows the take-home figure for a steady monthly salary.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>A worked example: the shortfall and the arrears</h2>
        <p className={bodyClass}>
          A care worker aged 23 is paid £10.50 an hour for 37.5 hours
          a week. Her legal minimum from April 2026 is £12.71, so she
          is short by £2.21 an hour — £82.88 a week, £4,309.50 over a
          year. If the rate has been wrong for a full year, the
          arrears owed to her are £4,309.50. Her employer&apos;s real
          cost of putting it right is higher: the arrears plus 15%
          employer National Insurance (£646.43) and 3% pension
          (£129.29) on the top-up — £5,085.21 in total, before any
          HMRC penalty. That employer figure is the one no other
          checker shows, and it is why the{" "}
          <Link href="/employer-cost-calculator" className={linkClass}>
            employer cost calculator
          </Link>{" "}
          matters when a business sets pay rates for the year ahead.
          Employers who run every payroll through software that checks
          rates against hours —{" "}
          <a
            href="https://go.zoho.com/tjEU"
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            Zoho Payroll
          </a>{" "}
          is one — catch this in the first month, not the twelfth.
        </p>
        <p className="max-w-2xl text-sm leading-relaxed text-slate-500 dark:text-slate-400">
          We may earn a commission from some providers if you sign up
          after visiting them — it never changes the price you pay,
          and providers cannot pay to be ranked or included.
        </p>
      </section>

      <section className="space-y-3">
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Sources: GOV.UK — “National Minimum Wage and National
          Living Wage rates” (April 2026 and April 2027 rates);
          “National Minimum Wage and Living Wage: accommodation”
          (offset of £11.10 a day from April 2026); “Calculating the
          minimum wage” (hours that count, salaried workers&apos;
          excess hours); “Salary sacrifice for employers”; “Tips
          at work” (tips never count towards the minimum wage).
          Last verified: 29 November 2026; the rates, the
          accommodation offset and the tips rule were re-verified
          against GOV.UK on 4 December 2026.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>Is £13.50 an hour minimum wage?</h2>
        <p className={bodyClass}>
          £13.50 an hour is above the legal minimum, but not by as much as it sounds. From April 2026 the National Living Wage for workers aged 21 and over is £12.71, so £13.50 clears it by 79p an hour. At 37.5 hours a week, £13.50 is £506.25 a week, £2,193.75 a month and £26,325 a year before tax — against £476.63 a week and £24,784.50 a year at the £12.71 minimum itself. From April 2027 the minimum rises to £13.21, which cuts the gap to 29p an hour, so a job advertised at £13.50 today is barely above the floor within a year.
        </p>
        <p className={bodyClass}>
          It is also just above the voluntary real Living Wage: £13.45 an hour across the UK and £14.80 in London for 2025–26 (Living Wage Foundation, announced 22 October 2025). The real Living Wage is not law — accredited employers choose to pay it — while the National Living Wage is the legal floor every employer must meet. So £13.50 beats the legal minimum everywhere, beats the real Living Wage outside London by 5p, and falls £1.30 short of it in London. Rates checked 11 December 2026; the <Link href="/take-home-pay-calculator" className={linkClass}>take-home pay calculator</Link> turns any of these hourly rates into monthly pay after tax and National Insurance.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className={h2Class}>Frequently asked questions</h2>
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
          This checker follows the published rules on the figures you
          enter. Some pay arrangements — piece work, task-and-finish,
          some sleep-in and on-call patterns — have their own rules,
          and a real dispute turns on contracts and records as well as
          arithmetic. If the amount matters, take the figures to HMRC
          or an employment adviser.
        </p>
      </section>

      <RelatedCalculators href="/minimum-wage-calculator" />
      <ShareButtons />
      <ReviewCard />
      <SubscribeBox />
    </div>
  );
}
