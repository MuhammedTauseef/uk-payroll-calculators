import type { Metadata } from "next";
import { pageMetadata } from "@/utils/metadata";
import Link from "next/link";
import LitresToGallonsConverter from "@/components/LitresToGallonsConverter";
import {
  fmt,
  imperialGallonsToLitres,
  litresToImperialGallons,
  litresToUsGallons,
  usGallonsToLitres,
} from "@/lib/converters";
import { AppConfig } from "@/utils/AppConfig";
import SubscribeBox from "@/components/SubscribeBox";
import ReviewCard from "@/components/ReviewCard";
import ShareButtons from "@/components/ShareButtons";
import RelatedCalculators from "@/components/RelatedCalculators";

export const metadata: Metadata = pageMetadata(
  "/litres-to-gallons-converter",
  "Litres to Gallons Converter — UK Imperial Gallons (US Shown Too)",
  "Free litres to gallons converter using the UK imperial gallon (4.54609 litres), with US gallons shown separately, the formula, worked examples and a full 1–100 litre conversion table.",
);

const bodyClass =
  "max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300";
const linkClass =
  "font-semibold text-brand-700 dark:text-brand-300 underline decoration-brand-300 underline-offset-2 hover:text-brand-800 dark:hover:text-brand-300";
const tableWrapClass =
  "overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm";
const thClass = "px-4 py-2 font-semibold text-slate-700 dark:text-slate-300";
const tdClass = "px-4 py-2";

// Table and worked examples are computed by the same functions the
// converter runs, so the page can never disagree with itself.
const LITRE_ROWS = Array.from({ length: 100 }, (_, i) => i + 1).map((l) => ({
  litres: l,
  imperial: litresToImperialGallons(l),
  us: litresToUsGallons(l),
}));
const TANK_50_IMP = litresToImperialGallons(50);
const TANK_50_US = litresToUsGallons(50);
// The reverse direction, for the headline answers below: whole
// gallons back into litres, both systems side by side.
const GALLON_ROWS = [1, 2, 5, 10].map((g) => ({
  gallons: g,
  imperialLitres: imperialGallonsToLitres(g),
  usLitres: usGallonsToLitres(g),
}));

const FAQS: { question: string; answer: string }[] = [
  {
    question: "How many gallons is 50 litres?",
    answer:
      "50 litres is 11.00 UK (imperial) gallons — 50 ÷ 4.54609 = 10.998, so 11.00 to two decimal places. In US gallons it is 13.21, because the US gallon is smaller. A typical family-car fuel tank holds about 50 litres, so roughly 11 UK gallons.",
  },
  {
    question: "How many litres are in a UK gallon?",
    answer:
      "4.54609 litres. The imperial gallon used in the UK is defined as exactly 4.54609 litres. The US gallon is different — 3.78541 litres — which is why any converter that does not say WHICH gallon it means is not worth trusting.",
  },
  {
    question: "Why are UK and US gallons different?",
    answer:
      "History. Britain redefined its gallon in 1824 (the imperial gallon, based on 10 lb of water); the US kept the older, smaller wine gallon it had inherited. Both countries then built their pints and fluid ounces on different gallons, so almost every imperial volume unit differs across the Atlantic.",
  },
  {
    question: "How do I work out mpg from litres?",
    answer:
      "Divide the litres you used by 4.54609 to get UK gallons, then divide the miles you drove by those gallons. Example: 300 miles on 40 litres — 40 ÷ 4.54609 = 8.80 gallons, and 300 ÷ 8.80 = 34.1 mpg. Use the US gallon by mistake and the same journey reads 28.4 mpg — which is why US fuel-economy figures always look worse than UK ones for the same car.",
  },
  {
    question: "How many litres is a gallon of petrol in the UK?",
    answer:
      "4.54609 litres — the same imperial gallon as for any other liquid. Petrol is sold by the litre at UK pumps, but fuel-economy figures are quoted in miles per gallon, so the conversion between the two is one UK drivers use constantly.",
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
  name: "Litres to Gallons Converter",
  url: `${AppConfig.siteUrl}/litres-to-gallons-converter`,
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

export default function LitresToGallonsConverterPage() {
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
          Litres to Gallons Converter
        </h1>
        <p className={bodyClass}>
          In the UK a gallon is the imperial gallon — exactly 4.54609
          litres — so divide litres by 4.54609: 50 litres is{" "}
          {fmt(TANK_50_IMP, 2)} UK gallons. The US gallon is smaller
          (3.78541 litres), so the same 50 litres is{" "}
          {fmt(TANK_50_US, 2)} US gallons; both figures are shown
          everywhere on this page so they can never be mixed up.
        </p>
      </section>

      <LitresToGallonsConverter />

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          The formula
        </h2>
        <p className="max-w-2xl rounded-xl bg-slate-100 dark:bg-slate-800 px-4 py-3 font-mono text-sm text-slate-800 dark:text-slate-100">
          UK gallons = litres ÷ 4.54609 · US gallons = litres ÷ 3.78541
        </p>
        <h3 className="text-base font-semibold text-slate-900 dark:text-slate-50">
          Worked examples
        </h3>
        <p className={bodyClass}>
          <strong>A 50-litre fuel tank.</strong> 50 ÷ 4.54609 ={" "}
          {fmt(TANK_50_IMP, 2)} imperial gallons. Fill that tank at a
          pump price of £1.45 a litre and the fill costs £72.50 — or,
          in the per-gallon terms older price boards used, £6.59 a
          gallon (4.54609 × £1.45).
        </p>
        <p className={bodyClass}>
          <strong>Fuel economy.</strong> A car that uses 40 litres over
          300 miles has used 40 ÷ 4.54609 = 8.80 UK gallons, so it
          returned 300 ÷ 8.80 = 34.1 mpg. Run the same numbers with
          the US gallon and you would get 28.4 mpg — the same car and
          the same journey, but a smaller gallon, so a smaller number.
          That gap is why US and UK fuel-economy figures are never
          directly comparable. The distance half of that calculation is
          on the{" "}
          <Link href="/miles-to-km-converter" className={linkClass}>
            miles to km converter
          </Link>
          , and the whole calculation — mpg, cost per mile and annual
          fuel bill from your own miles and litres — is on the{" "}
          <Link href="/miles-per-gallon-calculator" className={linkClass}>
            miles per gallon calculator
          </Link>
          .
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Litres to gallons conversion table — 1 to 100 litres
        </h2>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Litres</th>
                <th className={thClass}>UK gallons (imperial)</th>
                <th className={thClass}>US gallons</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {LITRE_ROWS.map((row) => (
                <tr key={row.litres}>
                  <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>
                    {row.litres} L
                  </td>
                  <td className={tdClass}>{fmt(row.imperial, 2)} gal</td>
                  <td className={tdClass}>{fmt(row.us, 2)} gal</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Conversion factors: 1 imperial gallon = 4.54609 litres
          exactly; 1 US gallon = 3.78541 litres. Checked
          17 November 2026. UK figures on this site always mean the
          imperial gallon unless a US figure is labelled as such.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Why are there two different gallons?
        </h2>
        <p className={bodyClass}>
          Because Britain changed its mind after America had kept
          the old measure. Before 1824, England used several
          gallons at once — a wine gallon of 231 cubic inches, a
          larger ale gallon, a corn gallon. The American colonies
          used the wine gallon, and the United States kept it: to
          this day the US gallon is exactly 231 cubic inches,{" "}
          {fmt(usGallonsToLitres(1), 3)} litres.
        </p>
        <p className={bodyClass}>
          In 1824 the British Weights and Measures Act replaced all
          of them with a single imperial gallon, defined by physics
          rather than by a vessel: the volume occupied by 10 pounds
          of distilled water at 62 °F. That works out to{" "}
          {fmt(imperialGallonsToLitres(1), 5)} litres exactly —
          about 20% bigger than the American gallon, which is why
          the same 50-litre tank is 11 UK gallons but 13.21 US
          gallons. Canada, Australia and most other former imperial
          countries have since gone fully metric, so in practice
          the two-gallon problem is now a UK–US problem.
        </p>
        <p className={bodyClass}>
          The difference runs all the way down the measures. An
          imperial gallon is 8 imperial pints of 20 fluid ounces
          each; a US gallon is 8 US pints of 16 fluid ounces — and
          the fluid ounces differ slightly too (28.41 ml imperial
          against 29.57 ml US), so an imperial pint is about 20%
          more beer, in a glass built from a slightly smaller
          ounce. Whenever a recipe, a fuel-economy figure or a
          tank size crosses the Atlantic, the first question is
          always: whose gallon?
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Gallons back into litres: the headline answers
        </h2>
        <p className={bodyClass}>
          <strong>1 UK gallon = {fmt(imperialGallonsToLitres(1), 3)}{" "}
          litres. 1 US gallon = {fmt(usGallonsToLitres(1), 3)}{" "}
          litres.</strong> The common round numbers, both ways
          round:
        </p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Gallons</th>
                <th className={thClass}>UK gallons → litres</th>
                <th className={thClass}>US gallons → litres</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {GALLON_ROWS.map((r) => (
                <tr key={r.gallons}>
                  <td className={tdClass}>{r.gallons}</td>
                  <td className={tdClass}>{fmt(r.imperialLitres, 2)} L</td>
                  <td className={tdClass}>{fmt(r.usLitres, 2)} L</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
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

      <RelatedCalculators href="/litres-to-gallons-converter" />
      <ShareButtons />
      <ReviewCard />
      <SubscribeBox />
    </div>
  );
}
