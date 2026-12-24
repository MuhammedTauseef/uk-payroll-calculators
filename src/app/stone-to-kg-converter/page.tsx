import type { Metadata } from "next";
import { pageMetadata } from "@/utils/metadata";
import Link from "next/link";
import StoneToKgConverter from "@/components/StoneToKgConverter";
import {
  decimalStoneToKg,
  fmt,
  kgToStoneParts,
  stoneToKg,
} from "@/lib/converters";
import { AppConfig } from "@/utils/AppConfig";
import SubscribeBox from "@/components/SubscribeBox";
import ReviewCard from "@/components/ReviewCard";
import ShareButtons from "@/components/ShareButtons";
import RelatedCalculators from "@/components/RelatedCalculators";

export const metadata: Metadata = pageMetadata(
  "/stone-to-kg-converter",
  "Stone to Kg Converter — Stones and Pounds to Kilograms",
  "Free stone to kg converter: enter stones and pounds for the exact kilogram figure, with the formula, worked examples and a full conversion table from 1 to 60 stone — including the half-stone combinations.",
);

const bodyClass =
  "max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300";
const linkClass =
  "font-semibold text-brand-700 dark:text-brand-300 underline decoration-brand-300 underline-offset-2 hover:text-brand-800 dark:hover:text-brand-300";
const tableWrapClass =
  "overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm";
const thClass = "px-4 py-2 font-semibold text-slate-700 dark:text-slate-300";
const tdClass = "px-4 py-2";

// Tables and worked examples are computed by the same functions the
// converter runs, so the page can never disagree with itself.
const STONE_ROWS = Array.from({ length: 60 }, (_, i) => i + 1).map((st) => ({
  stone: st,
  kg: stoneToKg(st, 0),
}));
const COMBO_ROWS = Array.from({ length: 14 }, (_, i) => i + 7).flatMap((st) =>
  [0, 7].map((lb) => ({ stone: st, pounds: lb, kg: stoneToKg(st, lb) })),
);
// Every single pound, for the three stones people most often sit
// between: 10, 11 and 12 stone, 0 to 13 lb each.
const FULL_POUND_ROWS = Array.from({ length: 14 }, (_, lb) => ({
  pounds: lb,
  kg10: stoneToKg(10, lb),
  kg11: stoneToKg(11, lb),
  kg12: stoneToKg(12, lb),
}));
const EX_12 = stoneToKg(12, 0);
const EX_10_7 = stoneToKg(10, 7);
const EX_11_5 = decimalStoneToKg(11.5);
const EX_14_6 = stoneToKg(14, 6);
// The kilogram figures people most often want turned back into
// stones and pounds — split by the same reverse function the
// kg to stone converter runs.
const REVERSE_ROWS = [50, 60, 70, 76.3, 80, 90, 100].map((kg) => ({
  kg,
  parts: kgToStoneParts(kg),
}));
const EX_6_2 = kgToStoneParts(6.2);
// The decimal-stone weights people type in exactly as their scale
// or app shows them — half stones included.
const POPULAR_ROWS = [10, 11, 11.5, 12, 12.5, 13, 14].map((st) => ({
  stone: st,
  pounds: st * 14,
  kg: decimalStoneToKg(st),
}));

const FAQS: { question: string; answer: string }[] = [
  {
    question: "What is 11.5 stone in kg?",
    answer:
      "11.5 stone is 73.03 kg. That is 11 st 7 lb, or 161 lb in total: 11.5 × 6.35029 = 73.03 kg. The .5 is half a stone — 7 lb, because a stone is 14 lb — so 11.5 st is not 11 st 5 lb, which would be 72.12 kg.",
  },
  {
    question: "What is half a stone in kg?",
    answer:
      "Half a stone is 3.18 kg. Half a stone is 7 lb, and 7 × 0.45359237 = 3.18 kg. So losing half a stone means losing about 3.2 kg, and any half-stone weight — 11.5 st, 12.5 st — sits 3.18 kg above the whole stone below it.",
  },
  {
    question: "How much is 12 stone 10 pounds in kg?",
    answer:
      "12 stone 10 pounds is 80.74 kg. Total the pounds first — 12 × 14 + 10 = 178 lb — then multiply by 0.45359237: 178 × 0.45359237 = 80.74 kg.",
  },
  {
    question: "What is 12 and a half stone in kg?",
    answer:
      "12 and a half stone is 79.38 kg. Written as stones and pounds it is 12 st 7 lb, or 175 lb: 12.5 × 6.35029 = 79.38 kg.",
  },
  {
    question: "How many kg is 12 stone?",
    answer:
      "12 stone is 76.20 kg. One stone is 6.35029 kg, so 12 × 6.35029 = 76.2035 kg, which rounds to 76.20 kg. The full table on this page runs from 1 stone (6.35 kg) to 60 stone (381.02 kg).",
  },
  {
    question: "How do I convert stones and pounds to kg?",
    answer:
      "Turn the whole weight into pounds first — stones × 14, plus the extra pounds — then multiply by 0.45359237, the exact number of kilograms in a pound. For 10 st 7 lb: (10 × 14 + 7) = 147 lb, and 147 × 0.45359237 = 66.68 kg.",
  },
  {
    question: "How many pounds are in a stone?",
    answer:
      "14 pounds. The stone is a unit of 14 lb, used almost only in the UK and Ireland for body weight. It sits between the pound and the hundredweight in the old imperial system, which is why it never lines up neatly with kilograms.",
  },
  {
    question: "Why does my weight in kg look different on different converters?",
    answer:
      "Usually rounding. Some converters use a shortened stone of 6.35 kg exactly, others round the answer to whole kilograms. This converter uses the exact international pound (0.45359237 kg) and shows two decimal places, so 12 stone is 76.20 kg here rather than 76 kg or 76.2 kg.",
  },
  {
    question: "Is a stone the same in the UK and the US?",
    answer:
      "The stone is barely used in the US at all — American scales work in pounds only. Where it is used, in the UK and Ireland, it is always 14 lb. If a US source gives a weight in pounds, divide by 14 for stones, or multiply the pounds by 0.45359237 for kilograms.",
  },
  {
    question: "How many kilos is 14 stone?",
    answer:
      "14 stone is 88.90 kg: 14 × 6.35029 = 88.9041 kg, which rounds to 88.90 kg. With pounds added the figure rises by 0.45 kg per pound — 14 st 6 lb is 91.63 kg, worked step by step in the formula section above.",
  },
  {
    question: "What is 76.3 kg in stone?",
    answer:
      "76.3 kg is 12 st 0.2 lb — 12.02 stone in decimal. Divide the kilograms by 6.35029 for the decimal figure (12.02 st), then split what is left over into pounds — here 0.2 lb, a fifth of a pound. It sits a tenth of a kilo above the 12-stone mark of 76.20 kg.",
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
  name: "Stone to Kg Converter",
  url: `${AppConfig.siteUrl}/stone-to-kg-converter`,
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

export default function StoneToKgConverterPage() {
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
          Stone to Kg Converter
        </h1>
        <p className={bodyClass}>
          One stone is 6.35029 kg, so converting is a single
          multiplication — but most weights are stones AND pounds, and
          that is where mistakes creep in. Enter both parts above:
          12 stone is {fmt(EX_12, 2)} kg, and 10 st 7 lb is{" "}
          {fmt(EX_10_7, 2)} kg. The full 1-to-60 stone table is printed
          below.
        </p>
      </section>

      <StoneToKgConverter />

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          The formula
        </h2>
        <p className={bodyClass}>
          A stone is 14 pounds, and a pound is exactly 0.45359237 kg.
          So the whole conversion is:
        </p>
        <p className="max-w-2xl rounded-xl bg-slate-100 dark:bg-slate-800 px-4 py-3 font-mono text-sm text-slate-800 dark:text-slate-100">
          kg = (stones × 14 + pounds) × 0.45359237
        </p>
        <p className={bodyClass}>
          If your weight is already in decimal stone (some smart scales
          show 11.5 st, for example), the shorter version is kg =
          stone × 6.35029. Both routes give the same answer, because
          14 × 0.45359237 = 6.35029.
        </p>
        <h3 className="text-base font-semibold text-slate-900 dark:text-slate-50">
          Worked examples
        </h3>
        <p className={bodyClass}>
          <strong>12 stone.</strong> (12 × 14 + 0) = 168 lb; 168 ×
          0.45359237 = {fmt(EX_12, 2)} kg.
        </p>
        <p className={bodyClass}>
          <strong>10 st 7 lb.</strong> (10 × 14 + 7) = 147 lb; 147 ×
          0.45359237 = {fmt(EX_10_7, 2)} kg. Half-stone weights like
          this one are the most searched-for conversions in the UK,
          which is why the combination table below prints every
          half stone from 7 to 20 stone as well.
        </p>
        <p className={bodyClass}>
          <strong>11.5 stone.</strong> A decimal weight skips the
          pounds step: 11.5 × 6.35029 = {fmt(EX_11_5, 2)} kg. The .5
          is half a stone — 7 lb — so 11.5 st is the same weight as
          11 st 7 lb above, just written the way a smart scale or an
          app shows it. Reading it as 11 st 5 lb is the common
          mistake; that weight would be a full 2 lb lighter.
        </p>
        <p className={bodyClass}>
          <strong>14 st 6 lb.</strong> Both parts filled in, neither
          of them round: (14 × 14 + 6) = 202 lb; 202 × 0.45359237 ={" "}
          {fmt(EX_14_6, 2)} kg. This is the everyday
          change-stones-and-pounds-to-kilos case, and the one worth
          doing in two steps — total the pounds first, then convert
          — rather than converting the stones and the pounds
          separately and adding two rounded answers.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Popular stone to kg conversions
        </h2>
        <p className={bodyClass}>
          The weights people look up most, in the decimal form
          scales and apps display — half stones included, each one
          worked straight from 6.35029 kg per stone:
        </p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Stone</th>
                <th className={thClass}>Pounds</th>
                <th className={thClass}>Kilograms</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {POPULAR_ROWS.map((row) => (
                <tr key={row.stone}>
                  <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>
                    {row.stone} st
                  </td>
                  <td className={tdClass}>{row.pounds} lb</td>
                  <td className={tdClass}>{fmt(row.kg, 2)} kg</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Stone to kg conversion table — 1 to 60 stone
        </h2>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Stone</th>
                <th className={thClass}>Pounds</th>
                <th className={thClass}>Kilograms</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {STONE_ROWS.map((row) => (
                <tr key={row.stone}>
                  <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>
                    {row.stone} st
                  </td>
                  <td className={tdClass}>{row.stone * 14} lb</td>
                  <td className={tdClass}>{fmt(row.kg, 2)} kg</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Stones and pounds to kg — the half-stone combinations
        </h2>
        <p className={bodyClass}>
          Most real weights land between whole stones. These are the
          combinations people look up most — every whole and half stone
          from 7 to 20 stone:
        </p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Weight</th>
                <th className={thClass}>Pounds</th>
                <th className={thClass}>Kilograms</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {COMBO_ROWS.map((row) => (
                <tr key={`${row.stone}-${row.pounds}`}>
                  <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>
                    {row.stone} st {row.pounds} lb
                  </td>
                  <td className={tdClass}>{row.stone * 14 + row.pounds} lb</td>
                  <td className={tdClass}>{fmt(row.kg, 2)} kg</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={bodyClass}>
          Going the other way — a kilogram figure from a medical letter,
          a gym programme or a recipe — use the{" "}
          <Link href="/kg-to-stone-converter" className={linkClass}>
            kg to stone converter
          </Link>
          , which splits kilograms back into stones and pounds.
        </p>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Conversion factors are the exact international definitions:
          1 lb = 0.45359237 kg and 1 stone = 14 lb = 6.35029 kg,
          checked 17 November 2026. Results are rounded to two decimal
          places for display; the underlying calculation is not rounded.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Every pound: 10, 11 and 12 stone, pound by pound
        </h2>
        <p className={bodyClass}>
          Half-stone steps are not fine enough when you are tracking
          a real weight — a pound is 0.45 kg, and the combinations
          in between are the ones that come up. Here are the three
          stones people most often sit between, at every pound:
        </p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Pounds</th>
                <th className={thClass}>10 stone</th>
                <th className={thClass}>11 stone</th>
                <th className={thClass}>12 stone</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {FULL_POUND_ROWS.map((r) => (
                <tr key={r.pounds}>
                  <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>
                    {r.pounds} lb
                  </td>
                  <td className={tdClass}>{fmt(r.kg10, 2)} kg</td>
                  <td className={tdClass}>{fmt(r.kg11, 2)} kg</td>
                  <td className={tdClass}>{fmt(r.kg12, 2)} kg</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={bodyClass}>
          One place the kilogram figure is not optional: the NHS.
          GPs, hospitals and NHS weight programmes record your
          weight in kilograms, and medical letters quote it that
          way — so the number a surgery gives you will be the kg
          column, not the stones you use at home. If a letter&apos;s
          figure needs turning back into stones and pounds, the{" "}
          <Link href="/kg-to-stone-converter" className={linkClass}>
            kg to stone converter
          </Link>{" "}
          does the split for you.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Kg to stone — the reverse figures people look up
        </h2>
        <p className={bodyClass}>
          Searches run in both directions. A kilogram figure from a
          medical letter, a gym programme or a European scale often
          needs turning back into stones and pounds — the reverse
          of the formula above: divide the kilograms by 6.35029 for
          decimal stone, then split the fraction into pounds. The
          figures people look up most:
        </p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Kilograms</th>
                <th className={thClass}>Stones and pounds</th>
                <th className={thClass}>Decimal stone</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {REVERSE_ROWS.map((row) => (
                <tr key={row.kg}>
                  <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>
                    {row.kg} kg
                  </td>
                  <td className={tdClass}>
                    {row.parts.stones} st {fmt(row.parts.pounds, 1)} lb
                  </td>
                  <td className={tdClass}>{fmt(row.parts.totalStone, 2)} st</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={bodyClass}>
          One row deserves a word: 76.3 kg is 12 st 0.2 lb —
          effectively 12 stone. It is the kilogram twin of the
          12-stone worked example at the top of this page
          (76.20 kg), a tenth of a kilo above it, which is why the
          two figures are so often looked up side by side. Small
          weights come up too: 6.2 kg — a baby&apos;s weight on a
          hospital chart — is {EX_6_2.stones} st{" "}
          {fmt(EX_6_2.pounds, 1)} lb, under a stone, so it is
          quoted in pounds alone. For any other kilogram figure,
          the{" "}
          <Link href="/kg-to-stone-converter" className={linkClass}>
            kg to stone converter
          </Link>{" "}
          does the split for you.
        </p>
        <p className={bodyClass}>
          Weight is not the only imperial figure that survives in
          the UK. Road distance is still measured in miles while
          the rest of Europe uses kilometres — the{" "}
          <Link href="/miles-to-km-converter" className={linkClass}>
            miles to kilometres converter
          </Link>{" "}
          turns one into the other, with a 1–100 mile table and
          the mph to km/h speed limits alongside.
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

      <RelatedCalculators href="/stone-to-kg-converter" />
      <ShareButtons />
      <ReviewCard />
      <SubscribeBox />
    </div>
  );
}
