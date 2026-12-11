import type { Metadata } from "next";
import { pageMetadata } from "@/utils/metadata";
import Link from "next/link";
import MilesPerGallonCalculator from "@/components/MilesPerGallonCalculator";
import {
  calculateMpg,
  litresForJourney,
} from "@/lib/miles-per-gallon";
import { AppConfig } from "@/utils/AppConfig";
import SubscribeBox from "@/components/SubscribeBox";
import ReviewCard from "@/components/ReviewCard";
import ShareButtons from "@/components/ShareButtons";
import RelatedCalculators from "@/components/RelatedCalculators";

export const metadata: Metadata = pageMetadata(
  "/miles-per-gallon-calculator",
  "Miles Per Gallon Calculator UK — Real MPG & Cost Per Mile",
  "Free miles per gallon calculator for UK drivers: your real mpg on the imperial gallon from miles and litres, plus litres per 100 km, cost per mile and your annual fuel bill.",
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

// Worked examples — computed by the same functions the calculator
// runs, so the page can never disagree with itself.
const EXAMPLE = calculateMpg({
  miles: 350,
  litres: 40,
  pricePerLitrePence: 140,
  annualMiles: 8000,
});
const EXAMPLE_PETROL = calculateMpg({
  miles: 420,
  litres: 45,
  pricePerLitrePence: 140,
  annualMiles: 8000,
});
const EXAMPLE_DIESEL = calculateMpg({
  miles: 560,
  litres: 45,
  pricePerLitrePence: 148,
  annualMiles: 12000,
});

// What common mpg figures cost: litres and pounds for 100 miles
// and for a year of driving, at an illustrative £1.40 a litre.
const MPG_ROWS = [25, 30, 35, 40, 45, 50, 55, 60].map((mpg) => {
  const litres100 = litresForJourney(100, mpg);
  const litresYear = litresForJourney(8000, mpg);
  return {
    mpg,
    litres100,
    cost100: (litres100 * 140) / 100,
    costPerMilePence: (litres100 * 140) / 100,
    litresYear,
    costYear: (litresYear * 140) / 100,
  };
});

const FAQS: { question: string; answer: string }[] = [
  {
    question: "How do I calculate miles per gallon?",
    answer:
      "Fill the tank to the first click, reset the trip meter, drive as normal, then refill to the first click and note the litres. Divide litres by 4.54609 to get UK gallons, then divide miles by gallons. For example, 350 miles on 40 litres is 40 ÷ 4.54609 = 8.80 UK gallons, and 350 ÷ 8.80 = 39.8 mpg. Average two or three tanks — how full 'full' is varies by pump, so one tank is a rough measure.",
  },
  {
    question: "What is a good mpg for a car in the UK?",
    answer:
      "It depends on the car and the driving. As a rough guide on the UK gallon: small petrol cars typically return 45–55 mpg, family petrol cars 35–45 mpg, diesels 50–65 mpg on longer runs, and large SUVs 25–35 mpg. Short town trips, cold weather and heavy loads pull any car well below its official figure. The official WLTP figure is a laboratory result, so treat it as a comparison between cars rather than a promise for yours.",
  },
  {
    question: "Why is my mpg lower than the official figure?",
    answer:
      "Official figures come from the WLTP laboratory cycle — a set speed pattern on a rolling road, not real roads. Real driving adds cold starts, hills, traffic, roof boxes, under-inflated tyres and winter fuel, all of which burn more. A gap of 10–25% below the official figure is common and does not by itself mean anything is wrong with the car. A sudden drop from your own usual mpg is the signal worth checking — tyre pressures first, then servicing items like air filters and spark plugs.",
  },
  {
    question: "Is UK mpg the same as US mpg?",
    answer:
      "No — the gallons differ. The UK imperial gallon is 4.54609 litres; the US gallon is 3.78541 litres, about a fifth smaller. The same car therefore shows a higher mpg number in the UK: 40 mpg on the US gallon is about 48 mpg on the UK gallon. Most online calculators and American car reviews use the US gallon without saying so, which makes UK cars look thirstier than they are. This calculator uses the UK gallon and shows the US figure alongside so the two are never mixed up.",
  },
  {
    question: "How much does fuel cost per mile?",
    answer:
      "Divide the price of a gallon by your mpg. At £1.40 a litre a UK gallon costs £6.36, so a car doing 40 mpg costs about 15.9p a mile in fuel, and 8,000 miles a year costs about £1,272. At 30 mpg the same driving costs about 21.2p a mile and £1,697 a year — the difference between a thirsty car and an economical one is hundreds of pounds a year at average mileage, which is why the calculator shows cost per mile next to the mpg figure.",
  },
  {
    question: "What is average mpg in the UK?",
    answer:
      "There is no single official real-world average, because official test figures run higher than road use. As an illustrative guide, a family petrol car returning 35 to 45 mpg in real driving is typical, so 40 mpg is good and 50 mpg is very good.",
  },
  {
    question: "Is 50 mpg good?",
    answer:
      "Yes, 50 mpg is very good for a petrol car in real UK driving and equals 11.00 miles per litre. At an illustrative 140p a litre it costs about 12.7p a mile in fuel.",
  },
  {
    question: "How can I get more mpg?",
    answer:
      "Drive smoothly, keep tyres at the correct pressure, remove roof boxes and excess weight, service the car on schedule and avoid short cold journeys where possible. Speed matters most on motorways: easing off is usually the single biggest saving.",
  },
  {
    question: "What does REG mean on an mpg calculator?",
    answer:
      "REG means registration plate. Some calculators ask for your number plate to look up the car model and estimate its official mpg; that is an estimate from test data, not your real mpg, which only the fill-up method measures.",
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
  name: "Miles Per Gallon Calculator UK",
  url: `${AppConfig.siteUrl}/miles-per-gallon-calculator`,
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

export default function MilesPerGallonCalculatorPage() {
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
          Miles Per Gallon Calculator UK
        </h1>
        {/* Answer-first intro (40–60 words). */}
        <p className={bodyClass}>
          Divide miles driven by UK gallons used: 350 miles on 40
          litres is {EXAMPLE.mpgUk.toFixed(1)} mpg, because 40 litres
          is {EXAMPLE.ukGallons.toFixed(2)} imperial gallons. This
          miles per gallon calculator uses the UK gallon of 4.54609
          litres — not the smaller US gallon — and shows cost per
          mile alongside.
        </p>
        <p className={bodyClass}>
          PayrollCalc — UK Payroll Calculators — is a free library of
          UK pay, tax and pension calculators published by Muhammad
          Tauseef, and its converter tools follow the same rule as
          the payroll ones: the formula and the constants are printed
          on the page, so every figure can be checked by hand.
        </p>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          By Muhammad Tauseef, CEO, PayrollCalc · Conversion factors
          checked 10 December 2026.
        </p>
      </section>

      <MilesPerGallonCalculator />

      <p className="max-w-2xl text-sm leading-relaxed text-slate-500 dark:text-slate-400">
        No email, no sign-up: this calculator runs entirely in your
        browser. Enter your miles and litres above and the result
        appears on this page.
      </p>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          How do you work out mpg from litres?
        </h2>
        <p className="max-w-2xl rounded-xl bg-slate-100 dark:bg-slate-800 px-4 py-3 font-mono text-sm text-slate-800 dark:text-slate-100">
          UK gallons = litres ÷ 4.54609 · mpg = miles ÷ UK gallons
        </p>
        <p className={bodyClass}>
          UK pumps sell fuel by the litre, but mpg is measured in
          gallons, so there is always one conversion in the middle.
          The imperial gallon is exactly 4.54609 litres. Worked
          through: a family petrol car covers 420 miles and takes 45
          litres to refill. That is {EXAMPLE_PETROL.ukGallons.toFixed(2)}{" "}
          UK gallons, so 420 ÷ {EXAMPLE_PETROL.ukGallons.toFixed(2)} ={" "}
          {EXAMPLE_PETROL.mpgUk.toFixed(1)} mpg, or{" "}
          {EXAMPLE_PETROL.litresPer100Km.toFixed(1)} litres per 100
          km. At £1.40 a litre the fuel cost{" "}
          {gbp.format(EXAMPLE_PETROL.fuelCost)} —{" "}
          {EXAMPLE_PETROL.costPerMilePence.toFixed(1)}p a mile. The
          litres-to-gallons step on its own is on the{" "}
          <Link href="/litres-to-gallons-converter" className={linkClass}>
            litres to gallons converter
          </Link>
          , and if your trip meter reads in kilometres, convert the
          distance first with the{" "}
          <Link href="/miles-to-km-converter" className={linkClass}>
            miles to km converter
          </Link>
          .
        </p>
        <p className={bodyClass}>
          A diesel on longer runs shows why fuel type matters as much
          as the car: 560 miles on the same 45 litres is{" "}
          {EXAMPLE_DIESEL.mpgUk.toFixed(1)} mpg. Even at a higher pump
          price of £1.48 a litre, that is{" "}
          {EXAMPLE_DIESEL.costPerMilePence.toFixed(1)}p a mile against
          the petrol car&apos;s{" "}
          {EXAMPLE_PETROL.costPerMilePence.toFixed(1)}p — and over
          12,000 miles a year the diesel&apos;s fuel bill is{" "}
          {gbp.format(EXAMPLE_DIESEL.annualFuelCost)}. If you are
          choosing between cars through work, the same running-cost
          thinking applies to the{" "}
          <Link
            href="/salary-sacrifice-car-calculator"
            className={linkClass}
          >
            salary sacrifice car calculator
          </Link>
          , where the tax saving usually dwarfs the fuel difference.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          What does each mpg figure cost you?
        </h2>
        <p className={bodyClass}>
          Mpg on its own is abstract; pounds are not. This table
          turns common mpg figures into litres and money at an
          illustrative £1.40 a litre — change the price in the
          calculator above for your own pump price.
        </p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Fuel economy</th>
                <th className={thClass}>Litres per 100 miles</th>
                <th className={thClass}>Cost per 100 miles</th>
                <th className={thClass}>Cost per mile</th>
                <th className={thClass}>Fuel for 8,000 miles a year</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {MPG_ROWS.map((row) => (
                <tr key={row.mpg}>
                  <td
                    className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}
                  >
                    {row.mpg} mpg
                  </td>
                  <td className={tdClass}>{row.litres100.toFixed(1)} L</td>
                  <td className={tdClass}>{gbp.format(row.cost100)}</td>
                  <td className={tdClass}>
                    {row.costPerMilePence.toFixed(1)}p
                  </td>
                  <td className={tdClass}>
                    {row.litresYear.toFixed(0)} L —{" "}
                    {gbp.format(row.costYear)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={bodyClass}>
          Read the ends of the table against each other: at 25 mpg,
          8,000 miles burns about{" "}
          {MPG_ROWS[0].litresYear.toFixed(0)} litres; at 60 mpg the
          same year takes about {MPG_ROWS[7].litresYear.toFixed(0)}{" "}
          litres. The saving is roughly{" "}
          {gbp.format(MPG_ROWS[0].costYear - MPG_ROWS[7].costYear)} a
          year at £1.40 a litre — before insurance, servicing and
          depreciation, which usually cost more than fuel. For
          work mileage, compare the fuel-only cost per mile with the
          HMRC approved mileage rate your employer pays; the
          difference is taxable or reclaimable depending on which is
          higher, and the{" "}
          <Link href="/p11d-calculator" className={linkClass}>
            P11D calculator
          </Link>{" "}
          covers the benefit-in-kind side of company cars.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          UK gallon or US gallon — why the numbers differ
        </h2>
        <p className={bodyClass}>
          The single biggest source of confusion in online mpg
          figures is the gallon itself. The UK imperial gallon is
          4.54609 litres; the US gallon is 3.78541 litres. A car
          returning {EXAMPLE.mpgUk.toFixed(1)} mpg on the UK gallon
          shows {EXAMPLE.mpgUs.toFixed(1)} mpg on the US gallon —
          identical driving, a number about a fifth smaller. American
          reviews, American calculators and many apps default to the
          US gallon without labelling it, so a UK driver comparing
          their car with a US figure can think something is wrong
          when nothing is. Every mpg figure on this page is UK
          imperial unless it is labelled US, the same convention as
          the{" "}
          <Link href="/litres-to-gallons-converter" className={linkClass}>
            litres to gallons converter
          </Link>
          . The other converters on the site —{" "}
          <Link href="/stone-to-kg-converter" className={linkClass}>
            stone to kg
          </Link>{" "}
          and{" "}
          <Link href="/cm-to-inches-converter" className={linkClass}>
            cm to inches
          </Link>{" "}
          — follow the same print-the-constant rule.
        </p>
        <p className={bodyClass}>
          Litres per 100 km, shown in the calculator, is the measure
          most of Europe uses and the one printed alongside mpg in UK
          car brochures. Lower is better: {EXAMPLE.litresPer100Km.toFixed(1)}{" "}
          L/100km is the same economy as {EXAMPLE.mpgUk.toFixed(1)}{" "}
          mpg. If you drive abroad and buy fuel by the litre over
          kilometre distances, L/100km needs no conversion at all.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          How to measure your real mpg properly
        </h2>
        <p className={bodyClass}>
          The brim-to-brim method is the only one that measures your
          car rather than its dashboard estimate. Fill to the first
          click of the pump nozzle, reset the trip meter, drive
          normally, then refill at the same pump if you can and note
          the litres and miles. Repeat for two or three tanks and
          average them: a single fill can be out by a litre or more
          depending on the pump, the angle of the forecourt and fuel
          temperature, which on a 40-litre fill moves the result by
          about 1 mpg. The trip computer in most cars is optimistic
          by 5–10%, so use it for trends between journeys, not as
          the record.
        </p>
        <p className={bodyClass}>
          Journey pattern matters more than most drivers expect.
          Repeated short trips from cold — school runs, a two-mile
          commute — can halve the mpg of the same car on a steady
          motorway run, because the engine spends much of the trip
          warming up. Measure a motorway tank and a town tank
          separately before concluding the car has a problem, and
          check the simple things first: tyre pressures, a roof box
          left on, and overdue servicing. If your employer pays a
          mileage rate, keep the same records — they are also the
          evidence for any{" "}
          <Link href="/take-home-pay-calculator" className={linkClass}>
            take-home pay
          </Link>{" "}
          adjustment when the rate paid differs from the HMRC
          approved rate. Fuel is only one line of the true monthly cost
          of a car: if the car itself is on finance, add the payment
          from the{" "}
          <Link
            href="/personal-contract-purchase-calculator"
            className={linkClass}
          >
            personal contract purchase calculator
          </Link>{" "}
          — monthly payment, balloon and excess-mileage charges
          included — before deciding what the car really costs you
          each month.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          What if you only know what you spent, or what a journey
          will cost?
        </h2>
        <p className={bodyClass}>
          A receipt total is enough, as long as you also know the
          price per litre: litres = pounds spent ÷ price per litre.
          Spending £56.00 at £1.40 a litre bought exactly 40 litres,
          so 350 miles on that fill is the same{" "}
          {EXAMPLE.mpgUk.toFixed(1)} mpg as the example at the top of
          this page. The sum runs the other way for a journey you
          have not driven yet: litres needed = miles ÷ mpg ×
          4.54609, and the cost is those litres times the price per
          litre. A 240-mile round trip in a car doing 40 mpg needs
          240 ÷ 40 = 6 UK gallons, which is 27.3 litres — £38.19 at
          £1.40 a litre, or the 15.9p a mile from the table above
          multiplied by 240. Use your measured mpg, not the brochure
          figure, and double the distance for a return trip before
          you start, not after.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Hybrid, plug-in hybrid and electric cars — what mpg means
          there
        </h2>
        <p className={bodyClass}>
          A self-charging hybrid is still a petrol car for this
          calculation: it never plugs in, so brim-to-brim litres and
          miles give its mpg exactly as above, and 50–65 mpg in
          mixed driving is a realistic range, with town driving
          often its strongest ground because braking energy is
          recovered instead of wasted. A plug-in hybrid is
          different. Its official figure is a weighted blend that
          assumes a large share of driving on a charged battery,
          which is how three-figure mpg claims arise; drive it
          rarely charged, or mostly on long motorway runs after the
          battery is empty, and it behaves like a heavy petrol
          hybrid, far below the claim. Measuring one brim-to-brim
          counts only the petrol — the electricity from the wall is
          a separate cost that has to be added before comparing it
          with a petrol car.
        </p>
        <p className={bodyClass}>
          A fully electric car has no mpg at all; its equivalent
          figure is miles per kWh, typically around 3–4.5 in UK
          driving. Compare it on cost per mile, the one unit both
          sides share: at an illustrative 25p per kWh, a car doing
          3.5 miles per kWh costs about 7.1p a mile, against 15.9p
          for a 40 mpg petrol car at £1.40 a litre. At an
          illustrative 75p per kWh on a public rapid charger the
          same electric car costs about 21.4p a mile — more than
          the petrol car. Where you charge matters as much as the
          car, so any single &quot;equivalent mpg&quot; for an
          electric car hides the number that decides it.
        </p>
      </section>

<section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          MPG conversions people ask for — litres, miles per litre and litres per 100km
        </h2>
        <p className={bodyClass}>
          Using the UK gallon of 4.54609 litres: 10 litres is 2.20 gallons and 50 litres is 11.00 gallons. To convert litres per 100km to mpg, divide 282.48 by the litres figure, so 7 litres per 100km is 40.4 mpg. To convert mpg to miles per litre, divide by 4.54609: 40 mpg is 8.80 miles per litre and 50 mpg is 11.00 miles per litre. At 40 mpg, 100 miles uses 2.50 gallons or 11.36 litres, which costs £15.91 at an illustrative 140p a litre (December 2026); at 70 mpg the same 100 miles uses just 6.49 litres.
        </p>
        <p className={bodyClass}>
          Higher mpg is always better, but the savings shrink as mpg rises: improving from 30 to 40 mpg saves 3.79 litres every 100 miles, while improving from 50 to 60 mpg saves only 1.52 litres. That is why 40 mpg is a good real-world figure for a family petrol car and 50 mpg is very good, while chasing beyond 60 mpg matters less than the miles you drive. There is no single official real-world average mpg for UK cars — official test figures run higher than road use — so treat any average as illustrative and measure your own with the fill-up method above. Our <Link href="/litres-to-gallons-converter" className={linkClass}>litres to gallons converter</Link> handles the unit sums on their own.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Methodology and limitations
        </h2>
        <p className={bodyClass}>
          The calculator divides miles by imperial gallons (litres ÷
          4.54609 exactly), converts to litres per 100 km using
          1 mile = 1.609344 km, and prices fuel at the pence-per-litre
          figure entered. Annual and journey figures assume the same
          mpg throughout, which real driving never quite does. Fuel
          prices in the examples (£1.40 and £1.48 a litre) are
          illustrative round numbers, not a live price check — enter
          your own pump price for your figures. Conversion factors
          checked 10 December 2026.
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

      <RelatedCalculators href="/miles-per-gallon-calculator" />
      <ShareButtons />
      <ReviewCard />
      <SubscribeBox />
    </div>
  );
}
