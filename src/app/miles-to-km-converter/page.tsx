import type { Metadata } from "next";
import { pageMetadata } from "@/utils/metadata";
import Link from "next/link";
import MilesToKmConverter from "@/components/MilesToKmConverter";
import { fmt, milesToKm } from "@/lib/converters";
import { AppConfig } from "@/utils/AppConfig";
import SubscribeBox from "@/components/SubscribeBox";
import ReviewCard from "@/components/ReviewCard";
import ShareButtons from "@/components/ShareButtons";
import RelatedCalculators from "@/components/RelatedCalculators";

export const metadata: Metadata = pageMetadata(
  "/miles-to-km-converter",
  "Miles to Km Converter — Miles to Kilometres and Back",
  "Free miles to km converter: convert miles to kilometres and kilometres to miles, with the formula, the 5K, 10K and marathon distances worked out, and a full 1–100 mile conversion table.",
);

const bodyClass =
  "max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300";
const linkClass =
  "font-semibold text-brand-700 dark:text-brand-300 underline decoration-brand-300 underline-offset-2 hover:text-brand-800 dark:hover:text-brand-300";
const tableWrapClass =
  "overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm";
const thClass = "px-4 py-2 font-semibold text-slate-700 dark:text-slate-300";
const tdClass = "px-4 py-2";

// Table and worked examples are computed by the same function the
// converter runs, so the page can never disagree with itself.
const MILE_ROWS = Array.from({ length: 100 }, (_, i) => i + 1).map((mi) => ({
  miles: mi,
  km: milesToKm(mi),
}));
const MARATHON_KM = milesToKm(26.2);
const TEN_MILES_KM = milesToKm(10);
// Speed limits and cruising speeds use the same factor — one mile
// per hour is 1.60934 kilometres per hour.
const SPEED_ROWS = [20, 30, 40, 50, 60, 70, 100].map((mph) => ({
  mph,
  kmh: milesToKm(mph),
}));

// The reverse direction — kilometres back to miles for the
// distances people actually meet (races, European road signs).
const KM_ROWS = [1, 2, 5, 10, 21.1, 42.195, 50, 100].map((km) => ({
  km,
  miles: km / 1.60934,
}));

const FAQS: { question: string; answer: string }[] = [
  {
    question: "How many km is 400 miles?",
    answer:
      "400 miles is 643.74 km. Multiply by 1.60934: 400 × 1.60934 = 643.74 km — about 644 km, roughly the London to Edinburgh road distance a European sat-nav would show.",
  },
  {
    question: "How many km is 43 miles?",
    answer:
      "43 miles is 69.20 km: 43 × 1.60934 = 69.20 km. The rough mental check — multiply by 8, divide by 5 — gives 68.8 km, within half a percent.",
  },
  {
    question: "How many km is 62 miles?",
    answer:
      "62 miles is 99.78 km: 62 × 1.60934 = 99.78 km, just under 100 km. Coming back, 100 km is 62.14 miles.",
  },
  {
    question: "How many km is 54 miles?",
    answer:
      "54 miles is 86.90 km: 54 × 1.60934 = 86.90 km. At motorway speed that is under an hour of driving; in kilometres the same journey reads about 87 km.",
  },
  {
    question: "How many km is a marathon?",
    answer:
      "A marathon is 26.2 miles, which is 42.16 km (26.2 × 1.60934 = 42.1647, so 42.16 km). The official race distance is 42.195 km — the small difference is because the marathon was standardised at 26 miles 385 yards, which is 26.22 miles rather than exactly 26.2.",
  },
  {
    question: "How do I convert miles to km quickly?",
    answer:
      "Multiply by 1.60934 for the exact figure: 10 miles is 16.09 km. For a mental estimate, multiply by 8 and divide by 5 (× 1.6) — 10 miles ≈ 16 km, which is within half a percent and fine for road signs, just not for race results.",
  },
  {
    question: "How many miles is 5K and 10K?",
    answer:
      "5K is 3.11 miles and 10K is 6.21 miles (divide kilometres by 1.60934). A parkrun 5K is therefore just over 3 miles, and a 10K is a little over 6 miles — which is why a 10-minute mile is roughly a 6-minute-13-second kilometre.",
  },
  {
    question: "Why does the UK use miles on road signs?",
    answer:
      "Because the UK never completed metrication for roads: distance signs, speed limits and speedometers stayed in miles and mph by law, while most other measurements went metric. So a UK driver converts constantly — fuel is sold in litres, journeys are measured in miles, and cars report both.",
  },
  {
    question: "Is a kilometre shorter than a mile?",
    answer:
      "Yes — a kilometre is about 62% of a mile. One mile is 1.60934 km, and one kilometre is 0.62137 miles. The table on this page runs to 100 miles (160.93 km); for speeds, the same factor applies — 70 mph is 112.65 km/h.",
  },
  {
    question: "How many miles is 10 km?",
    answer:
      "10 km is 6.21 miles (10 ÷ 1.60934 = 6.2137). The 5K parkrun distance is half of that, 3.11 miles, and 20 km is 12.43 miles — just short of a half marathon, which is 21.1 km or 13.11 miles.",
  },
  {
    question: "How do I convert km to miles without a calculator?",
    answer:
      "Multiply by 5, then divide by 8 — that is × 0.625, within half a percent of the exact 0.62137. So 40 km ≈ 40 × 5 ÷ 8 = 25 miles, against the exact 24.85. Fibonacci numbers work too: 8 km ≈ 5 miles, 13 km ≈ 8 miles, 21 km ≈ 13 miles.",
  },
  {
    question: "What is a nautical mile in km?",
    answer:
      "A nautical mile is exactly 1.852 km — longer than a statute (land) mile at 1.60934 km. So 10 nautical miles is 18.52 km, or about 11.51 statute miles. Speed at sea is measured in knots, one nautical mile per hour, so 20 knots is 37.04 km/h.",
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
  name: "Miles to Km Converter",
  url: `${AppConfig.siteUrl}/miles-to-km-converter`,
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

export default function MilesToKmConverterPage() {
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
          Miles to Km Converter
        </h1>
        <p className={bodyClass}>
          One mile is 1.60934 kilometres. Multiply to go from miles to
          kilometres, divide to come back: 10 miles is{" "}
          {fmt(TEN_MILES_KM, 2)} km, and the marathon distance of 26.2
          miles is {fmt(MARATHON_KM, 2)} km. The converter above works
          in both directions, and the full 1–100 mile table is printed
          below.
        </p>
      </section>

      <MilesToKmConverter />

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          The formula
        </h2>
        <p className="max-w-2xl rounded-xl bg-slate-100 dark:bg-slate-800 px-4 py-3 font-mono text-sm text-slate-800 dark:text-slate-100">
          km = miles × 1.60934 · miles = km ÷ 1.60934
        </p>
        <h3 className="text-base font-semibold text-slate-900 dark:text-slate-50">
          Worked examples — the race distances
        </h3>
        <p className={bodyClass}>
          <strong>5K and 10K.</strong> Races are named in kilometres but
          trained for in miles in the UK. 5 km ÷ 1.60934 = 3.11 miles;
          10 km ÷ 1.60934 = 6.21 miles. A half marathon, 21.1 km, is
          13.11 miles.
        </p>
        <p className={bodyClass}>
          <strong>The marathon.</strong> 26.2 miles × 1.60934 ={" "}
          {fmt(MARATHON_KM, 2)} km. The official distance, 42.195 km,
          comes from 26 miles 385 yards — the extra 385 yards were added
          at the 1908 London Olympics and never taken away.
        </p>
        <p className={bodyClass}>
          <strong>A road journey.</strong> London to Edinburgh by road
          is about 400 miles: 400 × 1.60934 = 643.74 km — the figure a
          European sat-nav or a hire-car trip computer abroad would
          show for the same drive. Distance is not the only imperial
          figure a traveller meets abroad, either: body weight is
          still quoted in stones in the UK, and the{" "}
          <Link href="/stone-to-kg-converter" className={linkClass}>
            stone to kg converter
          </Link>{" "}
          turns stones and pounds into the kilograms a European scale
          or medical form expects.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Miles to km conversion table — 1 to 100 miles
        </h2>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Miles</th>
                <th className={thClass}>Kilometres</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {MILE_ROWS.map((row) => (
                <tr key={row.miles}>
                  <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>
                    {row.miles} miles
                  </td>
                  <td className={tdClass}>{fmt(row.km, 2)} km</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Conversion factor: 1 mile = 1.60934 km (the international
          mile is exactly 1.609344 km; figures here use 1.60934, the
          value in general use, checked 17 November 2026). The same
          factor converts mph to km/h.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Speeds: mph to km/h — the limits you actually drive at
        </h2>
        <p className={bodyClass}>
          Speed converts with the same factor as distance: 1 mph is
          1.60934 km/h. These are the numbers that matter when a UK
          driver meets a European speed limit, or a European driver
          reads a UK speedometer:
        </p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Miles per hour</th>
                <th className={thClass}>Kilometres per hour</th>
                <th className={thClass}>Where you see it</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {SPEED_ROWS.map((r) => (
                <tr key={r.mph}>
                  <td className={tdClass}>{r.mph} mph</td>
                  <td className={tdClass}>{fmt(r.kmh, 2)} km/h</td>
                  <td className={tdClass}>
                    {r.mph === 20
                      ? "UK built-up areas and 20 mph zones"
                      : r.mph === 30
                        ? "The standard UK town limit — 50 km/h abroad"
                        : r.mph === 40
                          ? "UK urban dual carriageways"
                          : r.mph === 50
                            ? "≈ 80 km/h — a common European rural limit"
                            : r.mph === 60
                              ? "UK single-carriageway limit — ≈ 100 km/h abroad"
                              : r.mph === 70
                                ? "UK motorway limit — 130 km/h French autoroutes sit just above it"
                                : "≈ 160 km/h — German autobahn territory"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={bodyClass}>
          <strong>The mental shortcut:</strong> multiply by 8, then
          divide by 5. That is ×1.6, within half a percent of the
          exact 1.60934 — 50 mph → 50 × 8 = 400 → ÷ 5 = 80 km/h,
          against the exact {fmt(milesToKm(50), 2)} km/h. It works
          because the mile-to-km ratio sits close to the Fibonacci
          ratio, which is also why consecutive Fibonacci numbers
          convert almost exactly: 5 miles ≈ 8 km, 8 miles ≈ 13 km,
          13 miles ≈ 21 km. Good enough for any road sign; use the
          converter above for anything that needs to be exact.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Kilometres to miles: the common distances
        </h2>
        <p className={bodyClass}>
          Coming back the other way — a European road sign, a race
          entry, a hire car&apos;s trip computer — divide by
          1.60934. The distances that come up most often:
        </p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Kilometres</th>
                <th className={thClass}>Miles</th>
                <th className={thClass}>Where you see it</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {KM_ROWS.map((r) => (
                <tr key={r.km}>
                  <td
                    className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}
                  >
                    {r.km} km
                  </td>
                  <td className={tdClass}>{fmt(r.miles, 2)} miles</td>
                  <td className={tdClass}>
                    {r.km === 1
                      ? "Just over half a mile"
                      : r.km === 2
                        ? "A short walk — about 25 minutes"
                        : r.km === 5
                          ? "parkrun distance"
                          : r.km === 10
                            ? "The 10K race distance"
                            : r.km === 21.1
                              ? "Half marathon"
                              : r.km === 42.195
                                ? "The official marathon distance"
                                : r.km === 50
                                  ? "A typical European signpost figure"
                                  : "About 1 hour 40 minutes at motorway speed"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={bodyClass}>
          Distance is only one of the conversions a UK traveller
          makes. Height in centimetres becomes feet and inches with
          the{" "}
          <Link href="/cm-to-inches-converter" className={linkClass}>
            cm to inches converter
          </Link>
          , and fuel bought by the litre abroad becomes the gallons
          a UK car&apos;s consumption figure uses with the{" "}
          <Link href="/litres-to-gallons-converter" className={linkClass}>
            litres to gallons converter
          </Link>
          . Put distance and fuel together and the{" "}
          <Link href="/miles-per-gallon-calculator" className={linkClass}>
            miles per gallon calculator
          </Link>{" "}
          works out your real mpg and cost per mile.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          How many miles is that in km? The distances people actually ask about
        </h2>
        <p className={bodyClass}>
          Google will convert a single distance for you, but race entries, European signposts and training plans throw up the same figures again and again. These are the kilometre distances people ask about most, converted at 1 mile = 1.60934 km:
        </p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Kilometres</th>
                <th className={thClass}>Miles</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>1 km</td>
                <td className={tdClass}>0.62 miles</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>2 km</td>
                <td className={tdClass}>1.24 miles</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>3 km</td>
                <td className={tdClass}>1.86 miles</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>5 km</td>
                <td className={tdClass}>3.11 miles</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>7 km</td>
                <td className={tdClass}>4.35 miles</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>10 km</td>
                <td className={tdClass}>6.21 miles</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>12 km</td>
                <td className={tdClass}>7.46 miles</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>13 km</td>
                <td className={tdClass}>8.08 miles</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>14 km</td>
                <td className={tdClass}>8.70 miles</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>15 km</td>
                <td className={tdClass}>9.32 miles</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>20 km</td>
                <td className={tdClass}>12.43 miles</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>25 km</td>
                <td className={tdClass}>15.53 miles</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>30 km</td>
                <td className={tdClass}>18.64 miles</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>40 km</td>
                <td className={tdClass}>24.85 miles</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>50 km</td>
                <td className={tdClass}>31.07 miles</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>60 km</td>
                <td className={tdClass}>37.28 miles</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>70 km</td>
                <td className={tdClass}>43.50 miles</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>80 km</td>
                <td className={tdClass}>49.71 miles</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>90 km</td>
                <td className={tdClass}>55.92 miles</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>100 km</td>
                <td className={tdClass}>62.14 miles</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>200 km</td>
                <td className={tdClass}>124.27 miles</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className={bodyClass}>
          Runners meet the same conversion as pace. A pace per mile divided by 1.60934 gives the pace per kilometre — the figure Strava, Garmin and most race splits use — so a steady 8:00 per mile is 4:58 per km, and a 5:00-per-mile tempo run is 3:06 per km:
        </p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Pace per mile</th>
                <th className={thClass}>Pace per kilometre</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>4:00 per mile</td>
                <td className={tdClass}>2:29 per km</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>4:30 per mile</td>
                <td className={tdClass}>2:48 per km</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>5:00 per mile</td>
                <td className={tdClass}>3:06 per km</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>5:30 per mile</td>
                <td className={tdClass}>3:25 per km</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>6:00 per mile</td>
                <td className={tdClass}>3:43 per km</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>6:30 per mile</td>
                <td className={tdClass}>4:02 per km</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>7:00 per mile</td>
                <td className={tdClass}>4:21 per km</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>8:00 per mile</td>
                <td className={tdClass}>4:58 per km</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className={bodyClass}>
          Treadmills abroad often display km/h where a UK gym shows mph: 10 km/h is 6.21 mph, and a 12 km/h treadmill speed is 7.46 mph. The converter at the top of this page handles any figure in either direction, and the <Link href="/miles-per-gallon-calculator" className={linkClass}>miles per gallon calculator</Link> covers the fuel side of the same journey.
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

      <RelatedCalculators href="/miles-to-km-converter" />
      <ShareButtons />
      <ReviewCard />
      <SubscribeBox />
    </div>
  );
}
