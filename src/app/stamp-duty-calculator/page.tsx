import type { Metadata } from "next";
import { pageMetadata } from "@/utils/metadata";
import Link from "next/link";
import StampDutyCalculator from "@/components/StampDutyCalculator";
import {
  calculateSdlt,
  SDLT_LAST_VERIFIED,
  SDLT_RATES_LABEL,
  SDLT_SOURCE_URL,
  SDLT_STANDARD_BANDS,
} from "@/lib/stamp-duty";
import { AppConfig } from "@/utils/AppConfig";
import SubscribeBox from "@/components/SubscribeBox";
import ReviewCard from "@/components/ReviewCard";
import ShareButtons from "@/components/ShareButtons";
import RelatedCalculators from "@/components/RelatedCalculators";

export const metadata: Metadata = pageMetadata(
  "/stamp-duty-calculator",
  "Stamp Duty Calculator — SDLT on a UK Property Purchase",
  "Work out Stamp Duty Land Tax on a residential property in England or Northern Ireland: standard rates, first-time buyers' relief to £500,000 and the 5% additional-property surcharge, slice by slice. On £350,000 the standard bill is £7,500.",
);

const gbp = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
});

const std = (price: number) =>
  calculateSdlt({ price, buyerType: "standard" });
const ftb = (price: number) =>
  calculateSdlt({ price, buyerType: "first-time-buyer" });
const addl = (price: number) =>
  calculateSdlt({ price, buyerType: "additional-property" });

const example295 = std(295_000); // GOV.UK's own worked example: £4,750.
const examplePrices = [250_000, 350_000, 500_000, 750_000, 1_000_000];

const FAQS: { question: string; answer: string }[] = [
  {
    question: "How much is stamp duty on a £350,000 house?",
    answer: `At the standard rates, a £350,000 purchase in England or Northern Ireland costs ${gbp.format(std(350_000).totalTax)} in SDLT: nothing on the first £125,000, 2% on the next £125,000 (£2,500) and 5% on the remaining £100,000 (£5,000). A first-time buyer pays ${gbp.format(ftb(350_000).totalTax)} thanks to first-time buyers' relief, and an additional property costs ${gbp.format(addl(350_000).totalTax)} because of the 5% surcharge.`,
  },
  {
    question: "Do first-time buyers pay stamp duty?",
    answer:
      "Not on the first £300,000. First-time buyers' relief charges 0% up to £300,000 and 5% on the slice from £300,001 to £500,000 — so a £400,000 first home costs £5,000. The relief is lost entirely if the price is over £500,000: the standard rates then apply to the whole price, which is why a £500,001 purchase costs £5,000.05 more tax than one at £500,000. Every buyer must be a first-time buyer to claim it.",
  },
  {
    question: "How much stamp duty do you pay on a second home or buy-to-let?",
    answer: `You pay the standard rates plus 5 percentage points on every slice if the purchase leaves you owning more than one residential property. On a £350,000 additional property that is ${gbp.format(addl(350_000).totalTax)} instead of ${gbp.format(std(350_000).totalTax)} — the surcharge alone is 5% of the whole price. Replacing your main residence does not count as an additional property if your previous home was sold within 36 months.`,
  },
  {
    question: "When do you pay stamp duty?",
    answer:
      "The SDLT return must be filed and the tax paid within 14 days of completion. In practice your solicitor or conveyancer usually files the return and pays HMRC on the day of completion, adding the tax to the funds you give them beforehand — so the money needs to be in place before you complete, not after.",
  },
  {
    question: "Can you get a refund of the additional-property surcharge?",
    answer:
      "Yes, if you sell your previous main residence within 36 months of completing on the new one. You pay the higher rates at completion because you own two properties on that day, then reclaim the 5% surcharge from HMRC once the old home is sold. On a £350,000 purchase that refund is the difference between the two figures in the calculator — £17,500.",
  },
  {
    question: "Is stamp duty the same in Scotland and Wales?",
    answer:
      "No. SDLT applies only in England and Northern Ireland. Scotland charges Land and Buildings Transaction Tax (LBTT) and Wales charges Land Transaction Tax (LTT), each with its own bands, thresholds and first-time-buyer rules — so this calculator's figures do not apply to a purchase in Edinburgh or Cardiff.",
  },
  {
    question: "What is the stamp duty threshold?",
    answer:
      "For a standard residential purchase, SDLT starts at £125,000: you pay nothing below that price. For first-time buyers claiming relief, the tax-free threshold is £300,000. Remember the tax is charged in slices — only the part of the price inside each band pays that band's rate, never the whole price at the top rate.",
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
  name: "Stamp Duty Calculator",
  url: `${AppConfig.siteUrl}/stamp-duty-calculator`,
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
const linkClass =
  "font-semibold text-brand-700 dark:text-brand-300 underline decoration-brand-300 underline-offset-2 hover:text-brand-800 dark:hover:text-brand-300";

export default function StampDutyCalculatorPage() {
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
          Stamp Duty Calculator
        </h1>
        {/* Answer-first intro (40–60 words). */}
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Stamp Duty Land Tax (SDLT) is charged in slices on a property
          purchase in England or Northern Ireland: 0% to £125,000, then
          2%, 5%, 10% and 12%. Enter the price below and say whether you
          are a first-time buyer or buying an additional property, and
          the calculator shows the bill slice by slice.
        </p>
      </section>

      <StampDutyCalculator />

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          How stamp duty is worked out
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          SDLT is a slice tax, like Income Tax: each band rate applies
          only to the part of the price inside that band, never to the
          whole price. Crossing into a higher band does not suddenly tax
          everything at the higher rate. GOV.UK&apos;s own example makes
          the point — a house bought for £295,000:
        </p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Slice of the £295,000 price</th>
                <th className={thClass}>Rate</th>
                <th className={thClass}>Tax</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {example295.slices.map((slice) => (
                <tr key={slice.from}>
                  <td className={tdClass}>
                    {gbp.format(slice.amount)} (
                    {gbp.format(slice.from + (slice.from === 0 ? 0 : 1))} –{" "}
                    {gbp.format(slice.to)})
                  </td>
                  <td className={tdClass}>
                    {Math.round(slice.rate * 100)}%
                  </td>
                  <td className={tdClass}>{gbp.format(slice.tax)}</td>
                </tr>
              ))}
              <tr className="bg-slate-50 dark:bg-slate-800 font-semibold text-slate-900 dark:text-slate-50">
                <td className={tdClass}>Total SDLT</td>
                <td className={tdClass} />
                <td className={tdClass}>{gbp.format(example295.totalTax)}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          The bill is {gbp.format(example295.totalTax)} — an effective
          rate of {example295.effectiveRatePercent}% of the price, even
          though the top slice is charged at 5%. That gap between the
          headline rate and the effective rate is why two calculators
          can both be &ldquo;right&rdquo; while sounding different: one
          quotes the top slice, the other the average.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          The standard SDLT rates
        </h2>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Portion of the price</th>
                <th className={thClass}>SDLT rate</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {SDLT_STANDARD_BANDS.map((band, i) => (
                <tr key={band.upTo}>
                  <td className={tdClass}>
                    {i === 0
                      ? `Up to ${gbp.format(band.upTo)}`
                      : band.upTo === Infinity
                        ? `Above ${gbp.format(SDLT_STANDARD_BANDS[i - 1].upTo)}`
                        : `${gbp.format(SDLT_STANDARD_BANDS[i - 1].upTo + 1)} to ${gbp.format(band.upTo)}`}
                  </td>
                  <td className={tdClass}>
                    {band.rate === 0 ? "0% (no tax)" : `${Math.round(band.rate * 100)}%`}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Source: {SDLT_RATES_LABEL} —{" "}
          <a
            href={SDLT_SOURCE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-slate-700 dark:hover:text-slate-200"
          >
            gov.uk
          </a>
          . Last verified: {SDLT_LAST_VERIFIED}. These rates apply when
          the property will be your only residential property; the two
          sections below cover the first-time-buyer relief and the
          additional-property surcharge.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          First-time buyers: relief to £500,000 — and the cliff edge
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          If you — and anyone buying with you — have never owned a home,
          first-time buyers&apos; relief replaces the standard bands:
          0% on the first £300,000 and 5% on the slice from £300,001 to
          £500,000. On a £400,000 first home the bill is{" "}
          {gbp.format(ftb(400_000).totalTax)} instead of{" "}
          {gbp.format(std(400_000).totalTax)} at the standard rates — a
          saving of {gbp.format(std(400_000).totalTax - ftb(400_000).totalTax)}.
        </p>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          The relief has a hard edge. At exactly £500,000 the bill is{" "}
          {gbp.format(ftb(500_000).totalTax)}; at £500,001 the relief is
          lost completely and the standard rates apply to the whole
          price, giving {gbp.format(std(500_001).totalTax)} — one extra
          pound of price costs{" "}
          {gbp.format(std(500_001).totalTax - ftb(500_000).totalTax)} of
          extra tax. If you are negotiating near that line, the SDLT
          difference belongs in the negotiation alongside the price
          itself.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Additional properties: the 5% surcharge
        </h2>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          If completing the purchase leaves you owning more than one
          residential property — a buy-to-let, a holiday home, or a new
          home bought before the old one is sold — every band rate rises
          by 5 percentage points. The surcharge is 5% of the whole
          price, so on £350,000 it adds{" "}
          {gbp.format(addl(350_000).totalTax - std(350_000).totalTax)},
          taking the bill from {gbp.format(std(350_000).totalTax)} to{" "}
          {gbp.format(addl(350_000).totalTax)}.
        </p>
        <ul className="max-w-2xl list-disc space-y-2 pl-5 text-base leading-relaxed text-slate-700 dark:text-slate-300">
          <li>
            <strong>Replacing your main residence:</strong> no surcharge
            if your previous main home was sold within 36 months of the
            new purchase.
          </li>
          <li>
            <strong>Sold after you complete:</strong> you pay the higher
            rates on the day, then reclaim the surcharge from HMRC once
            the old home sells — as long as it sells within 36 months.
          </li>
          <li>
            <strong>Non-UK residents:</strong> a separate 2% surcharge
            applies if you were outside the UK for 183 days or more in
            the 12 months before the purchase. It stacks on top of the
            additional-property surcharge where both apply.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Stamp duty at common prices
        </h2>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Price</th>
                <th className={thClass}>Standard</th>
                <th className={thClass}>First-time buyer</th>
                <th className={thClass}>Additional property</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {examplePrices.map((price) => (
                <tr key={price}>
                  <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>
                    {gbp.format(price)}
                  </td>
                  <td className={tdClass}>{gbp.format(std(price).totalTax)}</td>
                  <td className={tdClass}>
                    {price > 500_000
                      ? `${gbp.format(ftb(price).totalTax)} (relief lost)`
                      : gbp.format(ftb(price).totalTax)}
                  </td>
                  <td className={tdClass}>{gbp.format(addl(price).totalTax)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Every figure in this table is produced by the calculator at
          the top of this page, so the table and the tool can never
          disagree. Buying with a deposit and a mortgage does not change
          the tax — SDLT is charged on the full price, not the amount
          you borrow. When you later sell a property that is not your
          main home, the{" "}
          <Link href="/capital-gains-tax-calculator" className={linkClass}>
            capital gains tax calculator
          </Link>{" "}
          covers the tax on the gain.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          What this calculator does not cover
        </h2>
        <ul className="max-w-2xl list-disc space-y-2 pl-5 text-base leading-relaxed text-slate-700 dark:text-slate-300">
          <li>
            <strong>Scotland and Wales:</strong> purchases there pay Land
            and Buildings Transaction Tax (LBTT) or Land Transaction Tax
            (LTT) instead, with different bands.
          </li>
          <li>
            <strong>Leasehold rent:</strong> a new lease can also attract
            SDLT on the rent over the lease&apos;s life (its net present
            value) — this calculator covers the price (the lease
            premium) only.
          </li>
          <li>
            <strong>Non-residential and mixed-use property:</strong>{" "}
            shops, offices and part-commercial property use a different
            rate table starting at £150,000.
          </li>
          <li>
            <strong>Shared ownership, linked purchases and companies:</strong>{" "}
            each has its own rules and elections on GOV.UK.
          </li>
        </ul>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          The SDLT return must be filed and the tax paid within 14 days
          of completion; your solicitor or conveyancer normally handles
          both on the day. If you are working out what a new salary
          leaves you each month towards a deposit, the{" "}
          <Link href="/take-home-pay-calculator" className={linkClass}>
            take-home pay calculator
          </Link>{" "}
          shows the monthly figure after tax and National Insurance.
        </p>
        <p className="max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
          Stamp duty is the one-off cost of buying; council tax is the
          bill that follows you into the new home every year, set by
          the property&apos;s band and your council&apos;s Band D charge.
          Before you commit, run the new address through the{" "}
          <Link href="/council-tax-calculator" className={linkClass}>
            council tax calculator
          </Link>{" "}
          to see the annual and monthly cost by band, with the
          single-person discount and second-home premium where they
          apply.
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

      <RelatedCalculators href="/stamp-duty-calculator" />
      <ShareButtons />
      <ReviewCard />
      <SubscribeBox />
    </div>
  );
}
