import type { Metadata } from "next";
import { pageMetadata } from "@/utils/metadata";
import Link from "next/link";
import { PaymentOnAccountCalculator } from "@/components/PaymentOnAccountCalculator";
import { AppConfig } from "@/utils/AppConfig";
import SubscribeBox from "@/components/SubscribeBox";
import ReviewCard from "@/components/ReviewCard";
import ShareButtons from "@/components/ShareButtons";
import RelatedCalculators from "@/components/RelatedCalculators";

export const metadata: Metadata = pageMetadata(
  "/payment-on-account-calculator",
  "Payment on Account Calculator UK: 31 Jan & 31 July",
  "Each payment on account is half of last year's Self Assessment bill, due 31 January and 31 July. Check the £1,000 and 80% exemptions and work out a reduction claim if your income has fallen.",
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
    question: "How to calculate payment on account?",
    answer:
      "Take last year's Self Assessment bill — Income Tax plus Class 4 National Insurance, after tax already deducted at source — and halve it. A £6,000 bill means two payments of £3,000, due by midnight on 31 January and 31 July. Capital Gains Tax and student loan repayments are left out of the figure.",
  },
  {
    question: "What is the payment on account rule?",
    answer:
      "Payments on account are advance payments towards next year's Self Assessment bill, so the cost is spread over two instalments instead of one January shock. You must make them unless last year's bill was under £1,000 or more than 80% of last year's tax was already collected at source.",
  },
  {
    question: "What is the 80% rule for payments on account?",
    answer:
      "If more than 80% of last year's total Income Tax and Class 4 National Insurance was collected outside Self Assessment — through PAYE on a salary or pension, for example — you do not make payments on account at all. At exactly 80% you still pay; the exemption starts above 80%.",
  },
  {
    question: "How do I reduce payments on account with HMRC?",
    answer:
      "Sign in to your HMRC online account, view your latest Self Assessment return and select 'Reduce payments on account', giving the bill you now expect. By post, send form SA303 to your tax office. Each reduced payment is half of your expected bill. If the final bill turns out higher, HMRC charges interest on the difference from the original due dates.",
  },
  {
    question: "Can I avoid payments on account?",
    answer:
      "Only through the two exemptions: a bill under £1,000, or more than 80% of tax collected at source. Otherwise the payments are compulsory, but you can reduce them if this year's income will be lower, and HMRC offers a Budget Payment Plan to spread the cost monthly.",
  },
  {
    question: "Why is my first Self Assessment bill so high?",
    answer:
      "Because January carries two things at once: the balancing payment for the year just filed, plus the first payment on account towards next year. A first bill of £4,000 means £6,000 due on 31 January (£4,000 plus £2,000), then £2,000 on 31 July. The extra is an advance, credited against next year's bill.",
  },
  {
    question: "What happens if I overpay payments on account?",
    answer:
      "The payments are deducted from your next bill. If they cover more than you owe, the excess reduces the following January payment or can be refunded. You never pay the same tax twice — the balancing payment is simply the total owed minus payments already made.",
  },
  {
    question: "Do payments on account include student loan repayments?",
    answer:
      "No. Payments on account cover Income Tax and Class 4 National Insurance only. Student loan repayments and Capital Gains Tax are settled in the balancing payment each January, even though they appear on the same tax return.",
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
  name: "Payment on Account Calculator UK",
  url: `${AppConfig.siteUrl}/payment-on-account-calculator`,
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
          Payment on account calculator UK
        </h1>
        <p className={bodyClass}>
          Each payment on account is <strong>half of last year&apos;s Self
          Assessment bill</strong> — Income Tax plus Class 4 National Insurance,
          after tax deducted at source — due by midnight on{" "}
          <strong>31 January</strong> and <strong>31 July</strong>. A £6,000
          bill means two payments of £3,000. You skip them entirely if last
          year&apos;s bill was under £1,000 or more than 80% of your tax was
          already collected through PAYE. Enter your figures below; if this
          year&apos;s income has fallen, the calculator also works out the
          reduced payment you can claim from HMRC. Start from your expected
          bill with the{" "}
          <Link href="/self-employed-tax-calculator" className={linkClass}>
            self-employed tax calculator
          </Link>
          .
        </p>
      </section>

      <PaymentOnAccountCalculator />

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          How payments on account work, with real figures
        </h2>
        <p className={bodyClass}>
          HMRC assumes next year looks like last year. So after you file, it
          asks for two advance instalments towards the coming bill, each one
          half of what you just owed. When the next return is filed, those
          payments come off the total and you settle the difference as a
          balancing payment the following January — or get money back if you
          overpaid.
        </p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800">
                <th className={thClass}>Last year&apos;s bill</th>
                <th className={thClass}>Each payment on account</th>
                <th className={thClass}>Due 31 January (bill + first payment)</th>
                <th className={thClass}>Due 31 July</th>
              </tr>
            </thead>
            <tbody className="text-slate-700 dark:text-slate-300">
              <tr className="border-b border-slate-100 dark:border-slate-800">
                <td className={tdClass}>£900</td>
                <td className={tdClass}>None — under £1,000</td>
                <td className={tdClass}>£900</td>
                <td className={tdClass}>£0</td>
              </tr>
              <tr className="border-b border-slate-100 dark:border-slate-800">
                <td className={tdClass}>£2,400</td>
                <td className={tdClass}>£1,200</td>
                <td className={tdClass}>£3,600</td>
                <td className={tdClass}>£1,200</td>
              </tr>
              <tr className="border-b border-slate-100 dark:border-slate-800">
                <td className={tdClass}>£4,000</td>
                <td className={tdClass}>£2,000</td>
                <td className={tdClass}>£6,000</td>
                <td className={tdClass}>£2,000</td>
              </tr>
              <tr className="border-b border-slate-100 dark:border-slate-800">
                <td className={tdClass}>£6,000</td>
                <td className={tdClass}>£3,000</td>
                <td className={tdClass}>£9,000</td>
                <td className={tdClass}>£3,000</td>
              </tr>
              <tr>
                <td className={tdClass}>£12,000</td>
                <td className={tdClass}>£6,000</td>
                <td className={tdClass}>£18,000</td>
                <td className={tdClass}>£6,000</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className={bodyClass}>
          The January column is the one that catches people. A first bill of
          £4,000 feels like £4,000 until the statement shows £6,000 leaving
          the account. Nothing extra is being charged — £2,000 of it is next
          year paid early — but the cash has to be there. If you earn through
          a side income as well as a job, the{" "}
          <Link href="/side-hustle-tax-calculator-uk" className={linkClass}>
            side hustle tax calculator
          </Link>{" "}
          estimates whether that income pushes you over the £1,000 line.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          The two exemptions: £1,000 and 80%
        </h2>
        <p className={bodyClass}>
          You do not make payments on account if either test is met. First,
          last year&apos;s Self Assessment bill — after tax deducted at source
          — was <strong>less than £1,000</strong>. Second,{" "}
          <strong>more than 80%</strong> of last year&apos;s total Income Tax
          and Class 4 National Insurance was collected outside Self Assessment,
          for example through PAYE on a salary or pension, or tax taken from
          savings interest.
        </p>
        <p className={bodyClass}>
          A worked case: total tax liability £10,000, of which £8,500 came
          through PAYE and £1,500 through Self Assessment. That is 85%
          collected at source, so no payments on account, even though the
          £1,500 bill clears £1,000. Drop the PAYE share to £7,900 and the
          picture flips: 79% at source, a £2,100 bill, and two payments of
          £1,050. The boundary is sharp, which is why the calculator asks for
          the at-source figure separately. Dividend income often decides which
          side you land on; the{" "}
          <Link href="/dividend-tax-calculator" className={linkClass}>
            dividend tax calculator
          </Link>{" "}
          shows how much of a bill dividends create outside PAYE.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Reducing payments when income falls
        </h2>
        <p className={bodyClass}>
          Payments on account look backwards, so a quieter year leaves you
          lending HMRC money. If profits have dropped, you have stopped
          trading, taken a salaried job, or a one-off gain will not repeat,
          claim a reduction: sign in to your HMRC online account, view your
          latest return and choose &quot;Reduce payments on account&quot;, or
          post form SA303. You state the bill you now expect, and each payment
          becomes half of that estimate.
        </p>
        <p className={bodyClass}>
          Example: last year&apos;s bill was £6,000, so payments are £3,000
          each. This year you expect £4,000. A claim cuts each payment to
          £2,000 and keeps £2,000 in your account across the year. The risk is
          real, though. If the final bill comes back at £6,000, HMRC charges
          interest on the £1,000 shortfall in each payment, counted from the
          original 31 January and 31 July dates. At an illustrative 8% a year,
          six months on £1,000 is about £40 per payment — small, but it grows
          with the gap. Reduce to a figure you can defend, keep records of why,
          and revisit the estimate before the July payment. Pension
          contributions are a common reason a bill falls; the{" "}
          <Link href="/salary-sacrifice-calculator" className={linkClass}>
            salary sacrifice calculator
          </Link>{" "}
          and{" "}
          <Link href="/adjusted-net-income-calculator" className={linkClass}>
            adjusted net income calculator
          </Link>{" "}
          show how contributions change the tax picture.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          What payments on account leave out
        </h2>
        <p className={bodyClass}>
          Only Income Tax and Class 4 National Insurance count. Capital Gains
          Tax and student loan repayments sit outside the calculation and are
          settled in the January balancing payment, so a large gain last year
          does not inflate this year&apos;s instalments. Class 2 National
          Insurance, where it still applies, is also settled through the
          return rather than the instalments. If a student loan is part of
          your January bill, the{" "}
          <Link href="/student-loan-repayment-calculator" className={linkClass}>
            student loan repayment calculator
          </Link>{" "}
          separates that slice. Directors mixing salary and dividends can model
          the split with the{" "}
          <Link href="/director-salary-calculator" className={linkClass}>
            director salary calculator
          </Link>
          , and anyone checking which band their income falls in can use the{" "}
          <Link href="/income-tax-bands" className={linkClass}>
            income tax bands
          </Link>{" "}
          page.
        </p>
        <p className={bodyClass}>
          Rules checked against GOV.UK, &quot;Understand your Self Assessment
          tax bill&quot;, on 17 December 2026. This page is general guidance,
          not tax advice; your HMRC statement is the figure that counts.
        </p>
        <p className={bodyClass}>
          Next step: work out the bill itself before the instalments — the{" "}
          <Link href="/self-employed-tax-calculator" className={linkClass}>
            self-employed tax calculator
          </Link>{" "}
          turns this year&apos;s profit into the tax and Class 4 National
          Insurance figure these payments are based on.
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

      <RelatedCalculators href="/payment-on-account-calculator" />
      <ShareButtons />
      <ReviewCard />
      <SubscribeBox />
    </div>
  );
}
