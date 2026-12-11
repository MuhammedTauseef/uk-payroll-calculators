import type { Metadata } from "next";
import { pageMetadata } from "@/utils/metadata";
import Link from "next/link";
import CouncilTaxCalculator from "@/components/CouncilTaxCalculator";
import {
  allBands,
  calculateCouncilTax,
  type CouncilTaxInput,
} from "@/lib/council-tax";
import { AppConfig } from "@/utils/AppConfig";
import SubscribeBox from "@/components/SubscribeBox";
import ReviewCard from "@/components/ReviewCard";
import ShareButtons from "@/components/ShareButtons";
import RelatedCalculators from "@/components/RelatedCalculators";

export const metadata: Metadata = pageMetadata(
  "/council-tax-calculator",
  "Council Tax Calculator UK 2026/27 — Monthly Bill, Bands & Discounts",
  "Free council tax calculator UK for 2026/27: enter your band and Band D charge for monthly, weekly and take-home pay figures, discounts and premiums.",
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
// runs, so the page can never disagree with itself. The starting
// point is the 2026/27 England average Band D charge of £2,392
// (MHCLG, March 2026), an average across councils, not one bill.
const BASE: CouncilTaxInput = {
  nation: "england",
  mode: "band-d",
  bandD: 2392,
  currentAnnualBill: 0,
  band: "D",
  household: "two-plus",
  disabledReduction: false,
  propertyStatus: "main",
  secondHomePremiumPercent: 100,
  emptyPremiumPercent: 100,
  councilTaxReductionPercent: 0,
  monthlyTakeHome: 0,
  yearsInHome: 0,
};

const AVG_D = calculateCouncilTax({ ...BASE, yearsInHome: 6 });
const SINGLE_D = calculateCouncilTax({ ...BASE, household: "one" });
const REVERSE_C = calculateCouncilTax({
  ...BASE,
  mode: "current-bill",
  currentAnnualBill: 2126.22,
  band: "C",
});
const DISABLED_D = calculateCouncilTax({ ...BASE, disabledReduction: true });
const DISABLED_A = calculateCouncilTax({
  ...BASE,
  band: "A",
  disabledReduction: true,
});
const STACKED = calculateCouncilTax({
  ...BASE,
  household: "one",
  disabledReduction: true,
  councilTaxReductionPercent: 20,
});
const SECOND_HOME_D = calculateCouncilTax({
  ...BASE,
  propertyStatus: "second",
  secondHomePremiumPercent: 100,
});
const EMPTY_D = calculateCouncilTax({
  ...BASE,
  propertyStatus: "empty",
  emptyPremiumPercent: 200,
});
const FAMILY = calculateCouncilTax({ ...BASE, monthlyTakeHome: 2800 });
const SCOTLAND_H = calculateCouncilTax({
  ...BASE,
  nation: "scotland",
  bandD: 1653,
  band: "H",
});
const WALES_I = calculateCouncilTax({
  ...BASE,
  nation: "wales",
  bandD: 2283,
  band: "I",
});

const ENGLAND_ROWS = allBands(2392, "england");

const FAQS: { question: string; answer: string }[] = [
  {
    question: "Do students pay council tax?",
    answer:
      "A home where every resident is a full-time student is exempt, so the bill is £0 — but the exemption must be claimed from the council with evidence of student status, it is not applied automatically. In a mixed household the students are disregarded, meaning they do not count as adults: one counted adult living with students still gets the 25% single-person discount, and if nobody counts the discount is 50%. Halls of residence are exempt too. Part-time students generally do count, so check the exact course rules with the council before assuming.",
  },
  {
    question: "Can I get a discount for a disability?",
    answer:
      "Yes, through the disabled band reduction. If a disabled person lives in the home and it has been adapted for them — an extra room, bathroom or kitchen they need, or space to use a wheelchair indoors — the home is charged one council tax band lower. The disabled person does not have to be the one who pays the bill. A Band A home is charged below Band A, at 5/9 of Band D in England and Wales. The reduction stacks with the single-person discount and Council Tax Reduction, and it must be claimed from the council.",
  },
  {
    question: "Why is my neighbour's council tax different in the same band?",
    answer:
      "The same band in the same council starts from the same charge, but the bill that lands on the doormat can still differ. A parish or town council precept can add a small amount on one side of a boundary and not the other. One household may have the 25% single-person discount, a disabled band reduction or Council Tax Reduction, while the other pays in full. Premiums for second homes and long-term empty properties also apply property by property. And if the neighbour is in a different council area entirely, their Band D charge is set by that council, so even the starting figure differs.",
  },
  {
    question: "Can I pay council tax over 12 months instead of 10?",
    answer:
      "In England and Wales, yes — you have a legal right to ask your council to spread the bill over 12 monthly instalments instead of the default 10, which usually run from April to January. Ask early in the year: a late request spreads what is left over the remaining months rather than restarting at 12. Spreading over 12 makes each payment smaller but removes the two payment-free months, February and March. In Scotland, 10 instalments is usual and 12 may be available by agreement with the council.",
  },
  {
    question: "What happens if I challenge my council tax band?",
    answer:
      "Challenging is free: in England and Wales you contact the Valuation Office, in Scotland your local Scottish Assessors. First check your band and your neighbours' bands for similar homes — if similar properties nearby are a band lower, that is your strongest evidence. The review can move your band down, leave it unchanged, or move it up, and neighbours' homes may be reviewed too, so only challenge with evidence behind you. Keep paying the current bill while you wait; if the band drops, the refund is backdated to when you became liable or the date the band was wrong.",
  },
  {
    question: "Is council tax per person or per property?",
    answer:
      "Per property. The bill assumes two counted adults: on an average Band D bill of £2,392 a year that is £1,196 each if split equally, a third counted adult adds nothing, and one counted adult living alone pays £1,794 after the 25% single-person discount.",
  },
  {
    question: "What happens if you do not pay council tax?",
    answer:
      "You get a reminder giving 7 days to catch up, then a final notice for the rest of the year, then a court summons and liability order with costs added. The council can then use bailiffs or deductions from earnings or benefits, so contact them early if you are struggling.",
  },
  {
    question: "How much council tax do you pay if you earn over £40,000?",
    answer:
      "The same as anyone in the same band and council — income does not set the band or the bill. Help is means-tested separately through Council Tax Reduction under your council scheme, often claimed alongside Universal Credit.",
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
  name: "Council Tax Calculator UK",
  url: `${AppConfig.siteUrl}/council-tax-calculator`,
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

export default function CouncilTaxCalculatorPage() {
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
          Council Tax Calculator UK
        </h1>
        {/* Answer-first intro (40–60 words). */}
        <p className={bodyClass}>
          Your council tax is your band&apos;s fixed fraction of your
          council&apos;s Band D charge. At the 2026/27 England
          average Band D of {gbp.format(AVG_D.bandD)}, a Band D home
          pays {gbp.format(AVG_D.annualBill)} a year —{" "}
          {gbp.format(AVG_D.monthly10)} a month over 10 instalments,
          or {gbp.format(AVG_D.monthly12)} over 12. This council tax
          calculator works out your exact bill from your band,
          discounts and premiums.
        </p>
        <p className={bodyClass}>
          PayrollCalc — UK Payroll Calculators — is a free library of
          UK pay, tax and pension calculators published by Muhammad
          Tauseef. Council tax is one of the biggest fixed bills
          paid out of take-home pay, so this calculator shows it the
          payroll way as well as the council way: per month, per
          week, per day, and as a share of the money that lands in
          your account.
        </p>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          By Muhammad Tauseef, CEO, PayrollCalc · Council tax figures
          checked 11 December 2026 against GOV.UK and the MHCLG
          2026/27 council tax release.
        </p>
      </section>

      <CouncilTaxCalculator />

      <p className="max-w-2xl text-sm leading-relaxed text-slate-500 dark:text-slate-400">
        No email, no sign-up: this calculator runs entirely in your
        browser. Enter your band and your council&apos;s Band D
        charge — or just your current bill — and the result appears
        on this page.
      </p>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          How is council tax calculated?
        </h2>
        <p className="max-w-2xl rounded-xl bg-slate-100 dark:bg-slate-800 px-4 py-3 font-mono text-sm text-slate-800 dark:text-slate-100">
          Bill = Band D charge × band fraction, then discounts off,
          premiums on, Council Tax Reduction off what is left
        </p>
        <p className={bodyClass}>
          Every council sets one headline figure, its Band D charge,
          and every other band is a fixed fraction of it set in law.
          In England and Wales the fractions are ninths: Band A pays
          6/9 of Band D, Band B 7/9, Band C 8/9, Band D the full
          amount, then Band E 11/9, F 13/9, G 15/9 and H 18/9 —
          double Band D. So a Band C home in a council where Band D
          is {gbp.format(AVG_D.bandD)} pays 8/9 of that, which is{" "}
          {gbp.format(REVERSE_C.annualBill)} a year before any
          discount. The Band D figure itself is built from the
          council&apos;s own charge plus precepts for things like
          policing, fire services and, in many areas, a parish or
          town council — which is why two streets in the same town
          can have slightly different bills in the same band.
        </p>
        <p className={bodyClass}>
          Most people know their own bill but not their
          council&apos;s Band D charge, so the calculator also runs
          backwards. Tell it your current annual bill and your band
          and it divides back through the fraction — and through any
          discount, premium or reduction you select — to derive Band
          D. A Band C bill of {gbp.format(REVERSE_C.annualBill)}{" "}
          divided by 8/9 gives a Band D of{" "}
          {gbp.format(REVERSE_C.bandD)}, and from that one figure
          the calculator prices every band in your nation, which is
          exactly what you need when comparing homes in different
          bands or checking what a move would cost. For the move
          itself, the{" "}
          <Link href="/stamp-duty-calculator" className={linkClass}>
            stamp duty calculator
          </Link>{" "}
          covers the one-off tax on buying, while council tax is the
          bill that follows you every year afterwards.
        </p>
        <p className={bodyClass}>
          One warning on averages: the calculator starts from each
          nation&apos;s 2026/27 average Band D — England{" "}
          {gbp.format(AVG_D.bandD)}, Wales {gbp.format(WALES_I.bandD)}{" "}
          and Scotland {gbp.format(SCOTLAND_H.bandD)} — purely as a
          starting point. Your council&apos;s actual Band D can be
          far from the average, so replace it with the figure on
          your bill for a result you can budget on. England&apos;s
          average rose 4.9% for 2026/27; how that compares with
          general price rises is on the{" "}
          <Link href="/uk-inflation-calculator" className={linkClass}>
            UK inflation calculator
          </Link>
          .
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          What are the council tax bands, and what does each band pay?
        </h2>
        <p className={bodyClass}>
          Your band is based on what your home was worth on a fixed
          date in the past, not what it would sell for now. England
          still uses 1 April 1991 values, so a home worth up to
          £40,000 then is Band A and one worth over £320,000 then is
          Band H — however much prices have moved since. This table
          shows every England band at the 2026/27 average Band D of{" "}
          {gbp.format(AVG_D.bandD)}.
        </p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Band</th>
                <th className={thClass}>Value on 1 April 1991</th>
                <th className={thClass}>Fraction of Band D</th>
                <th className={thClass}>A year at average Band D</th>
                <th className={thClass}>Monthly over 10</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {ENGLAND_ROWS.map((row) => (
                <tr key={row.band}>
                  <td
                    className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}
                  >
                    Band {row.band}
                  </td>
                  <td className={tdClass}>{row.valueRange}</td>
                  <td className={tdClass}>{row.ratioLabel}</td>
                  <td className={tdClass}>{gbp.format(row.annual)}</td>
                  <td className={tdClass}>{gbp.format(row.monthly10)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={bodyClass}>
          Wales and Scotland run their own versions. Wales uses 1
          April 2003 values and has nine bands, A to I, with Band I
          at 21/9 of Band D: at the Welsh average Band D of{" "}
          {gbp.format(WALES_I.bandD)}, a Band I home pays{" "}
          {gbp.format(WALES_I.annualBill)} a year. Scotland also
          uses 1991 values but with lower thresholds — Band D there
          is a home worth £45,001 to £58,000 in 1991 — and since
          April 2017 its fractions load more onto the top bands:
          Band A pays 240/360 of Band D while Band H pays 882/360,
          nearly two and a half times Band D. At the Scottish
          average Band D of {gbp.format(SCOTLAND_H.bandD)}, Band H
          is {gbp.format(SCOTLAND_H.annualBill)} a year, and
          Scottish bills also carry water and sewerage charges on
          top, which this calculator leaves out so the council tax
          element stays visible. If you are weighing a move north,
          the{" "}
          <Link
            href="/salary-calculator-scotland"
            className={linkClass}
          >
            salary calculator for Scotland
          </Link>{" "}
          shows the income tax side of the same decision. Northern
          Ireland has no council tax at all — it has domestic rates
          based on property values instead.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          What council tax discounts and exemptions can you claim?
        </h2>
        <p className={bodyClass}>
          The best-known discount is the 25% single-person discount:
          if only one adult in the home counts for council tax, the
          bill drops by a quarter. At the England average, a Band D
          home falls from {gbp.format(AVG_D.annualBill)} to{" "}
          {gbp.format(SINGLE_D.annualBill)} a year —{" "}
          {gbp.format(SINGLE_D.monthly10)} a month over 10
          instalments or {gbp.format(SINGLE_D.monthly12)} over 12 —
          a saving of {gbp.format(SINGLE_D.savingVsFull)} a year.
          Some residents are &ldquo;disregarded&rdquo; and do not
          count as adults at all: full-time students and student
          nurses, apprentices and youth trainees, people who are
          severely mentally impaired, live-in carers providing at
          least 35 hours of care a week (not a partner or a child
          under 18), people in care homes or hospital long-term,
          most prisoners, diplomats, members of religious
          communities, under-18s and 18 or 19-year-old school
          leavers. If everyone in the home is disregarded the
          discount is 50% — but a home where everyone is a full-time
          student, or everyone is severely mentally impaired, is
          fully exempt and pays nothing. That distinction between
          50% off and exempt is worth real money, so claim the right
          one.
        </p>
        <p className={bodyClass}>
          Two more reductions sit on top. The disabled band
          reduction charges an adapted home one band lower: a Band D
          home is billed as Band C, {gbp.format(DISABLED_D.annualBill)}{" "}
          instead of {gbp.format(AVG_D.annualBill)} at the average,
          saving {gbp.format(DISABLED_D.savingVsFull)} a year, and a
          Band A home is charged below Band A at 5/9 of Band D,{" "}
          {gbp.format(DISABLED_A.annualBill)} at the average.
          Council Tax Reduction then helps low-income households,
          whether working or not and whether they own or rent: in
          England each council runs its own working-age scheme, some
          covering up to 100% of the bill, while pension-age
          households follow national rules with up to 100% help and
          a savings limit of £16,000 unless they receive the
          Guarantee Credit part of Pension Credit. The order
          matters and the calculator follows it: band reduction
          first, then the household discount, then Council Tax
          Reduction on what is left. Stacked together, a single
          person in an adapted Band D home with a 20% reduction
          awarded pays {gbp.format(STACKED.annualBill)} a year
          instead of {gbp.format(AVG_D.annualBill)}. None of this is
          automatic — every discount, exemption and reduction must
          be claimed from the council, and the single-person
          discount applies to a sole or main residence, not a second
          home. Families juggling several claims can check the{" "}
          <Link href="/child-benefit-calculator" className={linkClass}>
            child benefit calculator
          </Link>{" "}
          and the{" "}
          <Link
            href="/council-energy-support-finder"
            className={linkClass}
          >
            council energy support finder
          </Link>{" "}
          alongside this page.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          How much extra do second homes and empty properties pay?
        </h2>
        <p className={bodyClass}>
          A furnished home with nobody living in it as their main
          residence counts as a second home, and since 1 April 2025
          councils in England can add a premium of up to 100% on
          top of the standard bill — in effect doubling it, if the
          council chooses the maximum and gives the required notice.
          At the England average, a Band D second home with a 100%
          premium pays {gbp.format(SECOND_HOME_D.annualBill)} a year
          instead of {gbp.format(AVG_D.annualBill)}. In Wales the
          premium can go up to 300%. Long-term empty properties —
          unoccupied and substantially unfurnished — face their own
          ladder in England: a 100% premium once empty for one to
          five years, 200% at five to ten years and 300% at ten
          years or more, so the longest-empty homes pay four times
          the standard bill. A Band D home empty for six years at
          the average would pay {gbp.format(EMPTY_D.annualBill)} a
          year.
        </p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Property</th>
                <th className={thClass}>Premium (England)</th>
                <th className={thClass}>You pay</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <tr>
                <td
                  className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}
                >
                  Second home
                </td>
                <td className={tdClass}>Up to 100%, council&apos;s choice</td>
                <td className={tdClass}>Up to double the standard bill</td>
              </tr>
              <tr>
                <td
                  className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}
                >
                  Empty 1 to 5 years
                </td>
                <td className={tdClass}>100%</td>
                <td className={tdClass}>Double the standard bill</td>
              </tr>
              <tr>
                <td
                  className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}
                >
                  Empty 5 to 10 years
                </td>
                <td className={tdClass}>200%</td>
                <td className={tdClass}>Three times the standard bill</td>
              </tr>
              <tr>
                <td
                  className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}
                >
                  Empty 10 years or more
                </td>
                <td className={tdClass}>300%</td>
                <td className={tdClass}>Four times the standard bill</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className={bodyClass}>
          Three points cause most of the arguments. First, the
          premium applies to the whole bill including police, fire
          and parish precepts, not just the council&apos;s own
          slice. Second, a home that is rented out is not a second
          home: if tenants live there as their main home, including
          in a house in multiple occupation (HMO), the standard bill
          applies and a second-home premium should not. If a
          premium has been charged anyway, send the council&apos;s
          revenues team the tenancy evidence — the tenancy agreement
          showing the property is the tenants&apos; main home — and
          ask for the premium to be reversed and the bill
          reissued.
          Third, exceptions exist: a property actively marketed for
          sale or let, one going through probate, one undergoing
          major repairs, and job-related or armed-forces
          accommodation can be excepted from premiums, generally for
          up to 12 months. An empty rental between tenants is
          exactly the case the marketed-for-let exception is meant
          for, so keep the listing evidence. Empty properties can
          also be fully exempt in some situations — while probate
          is granted and for a period after, where the owner has
          moved into care, or where occupation is prohibited by law
          — so check exemption before accepting a premium bill.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Should you pay over 10 months or 12 months?
        </h2>
        <p className={bodyClass}>
          The default is 10 monthly instalments, usually April to
          January, leaving February and March with no payment due.
          Those months are not free — the same annual bill is simply
          squeezed into ten larger chunks. At the England average
          Band D, that is {gbp.format(AVG_D.monthly10)} a month for
          ten months against {gbp.format(AVG_D.monthly12)} spread
          over twelve, or {gbp.format(AVG_D.weekly)} a week and{" "}
          {gbp.format(AVG_D.perDay)} a day however you slice it. In
          England and Wales you have a legal right to ask for 12
          instalments; ask early in the year, because a late request
          only spreads the remaining balance over the remaining
          months. In Scotland 10 instalments is usual, with 12
          possible by agreement.
        </p>
        <p className={bodyClass}>
          Which suits you depends on how your pay arrives. Put
          council tax next to take-home pay and the choice sharpens:
          a household taking home £2,800 a month and paying the
          average Band D bill gives{" "}
          {FAMILY.percentOfTakeHome.toFixed(1)}% of that pay to
          council tax on the 12-month spread —{" "}
          {gbp.format(FAMILY.monthly12)} of every £2,800 — but{" "}
          {((FAMILY.monthly10 / 2800) * 100).toFixed(1)}% in each of
          the ten payment months. The smoothing trick is to set
          aside the 12-month figure, {gbp.format(FAMILY.setAsidePerMonth)},
          every month including February and March: the two
          payment-free months then build a small buffer instead of
          being spent and forgotten, and the April restart stops
          feeling like a pay cut. Enter your own take-home pay in
          the calculator for your percentage, or work it out first
          with the{" "}
          <Link
            href="/take-home-pay-calculator"
            className={linkClass}
          >
            take-home pay calculator
          </Link>{" "}
          and the{" "}
          <Link
            href="/monthly-salary-calculator"
            className={linkClass}
          >
            monthly salary calculator
          </Link>
          . If a pay rise is coming, the{" "}
          <Link href="/pay-rise-calculator" className={linkClass}>
            pay rise calculator
          </Link>{" "}
          shows how much of it survives tax — and for hourly-paid
          households, the{" "}
          <Link
            href="/minimum-wage-calculator"
            className={linkClass}
          >
            minimum wage calculator
          </Link>{" "}
          puts the bill against the legal pay floor.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          How do you challenge your council tax band?
        </h2>
        <p className={bodyClass}>
          Start with the neighbours check. Look up your band and the
          bands of similar homes nearby — same size, same type, same
          street — free through GOV.UK in England and Wales, where
          the Valuation Office sets bands, or through your local
          Scottish Assessors in Scotland. If near-identical homes are
          a band lower than yours, you have the beginnings of a
          case; if everyone is in the same band, a challenge is
          unlikely to move anything. Value evidence helps too: what
          similar homes sold for around 1991 in England and Scotland
          (1989 to 1993 sales are the usual window), or around 2003
          in Wales. If you have been liable for the bill for less
          than six months you can make a formal proposal; after that
          you ask for a band review and supply your evidence,
          usually up to five comparable properties.
        </p>
        <p className={bodyClass}>
          The prize is worth pricing before you start. Dropping one
          band at the England average Band D — D down to C — saves{" "}
          {gbp.format(AVG_D.oneBandDownSaving)} a year, and over six
          years in the home that is about{" "}
          {gbp.format(AVG_D.oneBandDownBackdated)} at today&apos;s
          rates; the calculator shows your own figure from your
          band, your Band D and your years in the home. If a band is
          lowered, the refund is backdated, which is where the lump
          sums in success stories come from. But the risk is real
          and must be said plainly: a review can move your band up
          as well as down, and similar neighbours&apos; homes may be
          reviewed and moved too. Challenging is free and you keep
          paying the current bill while it is decided — never stop
          paying on the assumption you will win. Go in with
          comparable evidence, not hope, and the odds are on your
          side; go in blind and you may raise your own bill.
        </p>
      </section>

<section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Is council tax per person or per property — and what happens if you do not pay?
        </h2>
        <p className={bodyClass}>
          Council tax is charged per property, not per person. The bill is set by the home&apos;s band and your council&apos;s Band D charge, and it assumes two counted adults live there. On the 2026/27 England average Band D bill of £2,392 a year, two adults splitting it equally pay £1,196 each; a third counted adult does not raise the bill, while one counted adult living alone pays £1,794 after the 25% single-person discount. Band A is the cheapest band and Band H the highest in England and Scotland (Wales adds Band I); which is higher, band C or band D, is always D, because each band is a fixed fraction of Band D.
        </p>
        <p className={bodyClass}>
          Your income does not set the bill either. Earning over £40,000 does not move you up a band, and earning less does not move you down one — help for low incomes comes separately through Council Tax Reduction, which is means-tested under your own council&apos;s scheme and is commonly claimed alongside Universal Credit. A new-build home is banded by the Valuation Office Agency on what it would have been worth in 1991, and you can check any property&apos;s band by postcode on GOV.UK before you move in.
        </p>
        <p className={bodyClass}>
          If you do not pay, the process is fixed and costs are added as it goes (Citizens Advice, checked 11 December 2026). A reminder usually arrives about two weeks after a missed instalment and gives you 7 days to catch up; miss again and a final notice demands the rest of the year&apos;s bill within 7 days. After that the council can get a court summons and a liability order, adding court costs to the debt, and then enforce it through bailiffs, deductions from earnings or benefits, or a charging order on your home. Prison is a last resort for deliberate non-payment only. If you are struggling, contact the council before the final notice — a payment plan agreed early is far cheaper than the same bill plus court costs, and our <Link href="/monthly-salary-calculator" className={linkClass}>monthly salary calculator</Link> helps you see what instalment your pay can actually carry.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Methodology and limitations
        </h2>
        <p className={bodyClass}>
          The calculator multiplies your council&apos;s Band D
          charge by the legal fraction for your band — ninths in
          England and Wales (Band I 21/9 in Wales only), 360ths in
          Scotland — then applies, in order, the disabled band
          reduction (one band lower; Band A charged 5/9 of Band D in
          England and Wales, and in Scotland derived as 200/360 by
          the same one-step logic from Band A&apos;s 240/360), the
          household discount or exemption, any second-home or
          long-term-empty premium, and Council Tax Reduction on what
          remains. Reverse mode divides a known bill back through
          the same steps to derive Band D. Monthly figures divide
          the annual bill by 10 or 12, weekly by 52 and daily by
          365; the share of take-home pay uses the 12-month spread.
          The one-band-down and backdated figures hold today&apos;s
          rates and your current settings constant, so treat them as
          an illustration of scale, not a promised refund.
        </p>
        <p className={bodyClass}>
          Sources, checked 11 December 2026: the England average
          Band D of {gbp.format(AVG_D.bandD)} for 2026/27, up 4.9%,
          is from the MHCLG council tax release of 25 March 2026 and
          includes adult social care and parish precepts; the Wales
          average of {gbp.format(WALES_I.bandD)} and the Scotland
          average of {gbp.format(SCOTLAND_H.bandD)} excluding water
          and sewerage are the Welsh and Scottish Government 2026/27
          averages. Band fractions, value ranges, discounts,
          exemptions and premium rules follow GOV.UK council tax
          guidance, including the England second-home premium of up
          to 100% from 1 April 2025 and the long-term-empty premium
          tiers. Limitations: averages are starting points only —
          your parish precept, exact instalment dates and first
          instalment can move the bill by pounds and pennies; part-
          year moves are pro-rated by days liable, which the
          calculator does not model; Scottish water and sewerage
          charges are excluded; and Council Tax Reduction depends on
          your council&apos;s scheme and your circumstances, so the
          percentage must come from your award letter. Your bill
          from the council is always the final word.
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

      <RelatedCalculators href="/council-tax-calculator" />
      <ShareButtons />
      <ReviewCard />
      <SubscribeBox />
    </div>
  );
}
