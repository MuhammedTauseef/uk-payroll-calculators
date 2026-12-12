import type { Metadata } from "next";
import { pageMetadata } from "@/utils/metadata";
import Link from "next/link";
import GiftAidCalculator from "@/components/GiftAidCalculator";
import {
  SCOTLAND_RATES,
  calculateGiftAid,
  giftAidTable,
  type GiftAidInput,
} from "@/lib/gift-aid";
import { AppConfig } from "@/utils/AppConfig";
import SubscribeBox from "@/components/SubscribeBox";
import ReviewCard from "@/components/ReviewCard";
import ShareButtons from "@/components/ShareButtons";
import RelatedCalculators from "@/components/RelatedCalculators";

export const metadata: Metadata = pageMetadata(
  "/gift-aid-calculator",
  "Gift Aid Calculator UK | What the Charity Gets & What You Claim Back",
  "Enter your donation and tax rate to see the 25p-per-£1 Gift Aid top-up, your higher-rate relief, your real net cost, and whether you have paid enough tax to cover it.",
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

// Worked examples — computed by the same functions the
// calculator runs, so the page can never disagree with itself.
const BASE: GiftAidInput = {
  mode: "donor",
  amount: 100,
  amountIsTarget: false,
  frequency: "one-off",
  ratePercent: 20,
  hasTaxPaid: false,
  taxPaid: 0,
  smallDonations: 0,
  giftAidDonationsClaimed: 0,
};

const HUNDRED_40 = calculateGiftAid({ ...BASE, ratePercent: 40 });
const HUNDRED_45 = calculateGiftAid({ ...BASE, ratePercent: 45 });
const MONTHLY_25 = calculateGiftAid({
  ...BASE,
  amount: 25,
  frequency: "monthly",
  ratePercent: 40,
});
const PRIYA = calculateGiftAid({
  ...BASE,
  amount: 20,
  frequency: "monthly",
});
const DANIEL = calculateGiftAid({
  ...BASE,
  amount: 1000,
  ratePercent: 40,
});
const DANIEL_45 = calculateGiftAid({
  ...BASE,
  amount: 1000,
  ratePercent: 45,
});
const SHORTFALL = calculateGiftAid({
  ...BASE,
  amount: 2400,
  hasTaxPaid: true,
  taxPaid: 250,
});
const GASDS_EXAMPLE = calculateGiftAid({
  ...BASE,
  mode: "charity",
  smallDonations: 5000,
  giftAidDonationsClaimed: 400,
});
const DONATION_ROWS = giftAidTable([10, 20, 50, 100, 240, 1000]);
const SCOTLAND_ROWS = SCOTLAND_RATES.map((o) => ({
  ...o,
  result: calculateGiftAid({ ...BASE, ratePercent: o.rate }),
}));

const FAQS: { question: string; answer: string }[] = [
  {
    question: "How much does Gift Aid add to a donation?",
    answer:
      "25p for every £1 you give. A £10 donation becomes £12.50 for the charity, £20 becomes £25, and £100 becomes £125, at no extra cost to you, provided you have made a Gift Aid declaration and paid enough tax.",
  },
  {
    question: "How much can a higher-rate taxpayer claim back?",
    answer:
      "The difference between your rate and the 20% basic rate, on the grossed-up donation. At 40% that is £25 back on a £100 gift; at 45% it is £31.25. You claim through your Self Assessment return or by asking HMRC to amend your tax code — it is never paid automatically.",
  },
  {
    question: "What if I do not pay tax — can I still tick Gift Aid?",
    answer:
      "No. Your donations in a tax year must not exceed four times the Income Tax and Capital Gains Tax you paid that year. If charities reclaim more than you paid, HMRC may ask you to pay the difference, so tell charities to stop claiming for any year you have not paid enough tax.",
  },
  {
    question: "Does Gift Aid work the same in Scotland?",
    answer:
      "The charity still claims 25p per £1, based on the UK basic rate. Your personal relief follows Scottish rates: £1.25 back on a £100 gift at the 21% intermediate rate, £27.50 at 42%, and £35 at the 48% top rate.",
  },
  {
    question: "How do I claim if I do not file a tax return?",
    answer:
      "Contact HMRC and ask for your tax code to be amended. Under current GOV.UK guidance, claims of £5,000 or less can be made by phone and larger claims in writing; for donations of £10,000 or more you must also give the date and recipient.",
  },
  {
    question:
      "Can I claim relief on donations I make this year in last year's return?",
    answer:
      "Yes, if you file by the deadline — 31 January online or 31 October on paper — you can treat current-year donations made up to the filing date as made in the previous year. Donations from both years together must still be within four times the tax you paid in the previous year.",
  },
  {
    question: "What is the Gift Aid Small Donations Scheme?",
    answer:
      "A scheme letting eligible charities claim a 25% top-up on cash, contactless and chip-and-pin donations of £30 or less without a declaration, on up to £8,000 of donations a year (maximum £2,000), and no more than 10 times their Gift Aid donations claimed that year.",
  },
  {
    question: "Is Payroll Giving better than Gift Aid?",
    answer:
      "For basic-rate taxpayers they are worth the same. Payroll Giving gives higher-rate relief automatically through your pay, so it suits people who would not claim; Gift Aid is more flexible and allows the carry-back timing option, but higher-rate relief must be claimed.",
  },
  {
    question:
      "Can Gift Aid reduce my Child Benefit charge or restore my Personal Allowance?",
    answer:
      "Yes. Gross Gift Aid donations reduce adjusted net income, which drives both the High Income Child Benefit Charge taper (£60,000–£80,000) and the Personal Allowance taper above £100,000, so effective relief in those zones can be well above your headline rate.",
  },
  {
    question: "How long should I keep donation records?",
    answer:
      "Keep the date, amount and charity for each gift. GOV.UK says records normally need keeping for at least 22 months from the end of the tax year, and you should keep them longer if you are in Self Assessment.",
  },
  {
    question:
      "How much Gift Aid can be claimed on £100, and how much on £1,000?",
    answer:
      "On a £100 donation the charity claims £25 and receives £125 in total; on £1,000 it claims £250 and receives £1,250. That 25p-per-£1 claim is the charity's, not money back to you — a 40% taxpayer can separately claim £25 back on the £100 gift, or £250 on the £1,000 gift, through Self Assessment or a tax code change.",
  },
  {
    question: "How do you calculate Gift Aid?",
    answer:
      "Multiply your donation by 1.25 to get what the charity receives, so the Gift Aid itself is 25% of the amount you give. This grosses your gift up at the 20% basic rate — £100 is 80% of the £125 gross gift — and if you pay tax above the basic rate, your extra relief is the gross gift multiplied by your rate minus 20%.",
  },
  {
    question: "What is the Gift Aid calculator?",
    answer:
      "It is a tool that works out both sides of a UK charity donation from the amount, frequency and your tax rate, including Scottish rates. It shows what the charity receives, the Gift Aid it can claim from HMRC, any higher-rate relief you can claim back, your real net cost, and whether you have paid enough tax to cover the claim.",
  },
  {
    question: "How does HMRC check Gift Aid?",
    answer:
      "Charities must hold a valid Gift Aid declaration from you and keep records of each claim, which HMRC can check against the amounts they reclaim. On your side, the total reclaimed must not exceed the Income Tax and Capital Gains Tax you paid that year, and HMRC may ask you to repay the difference if it does.",
  },
  {
    question: "What is the downside of Gift Aid?",
    answer:
      "The main risk is signing a declaration when you have not paid enough tax to cover it, because HMRC may ask you to repay the excess the charity claimed. Higher-rate and additional-rate relief is also never automatic, so it is lost if you do not claim it, and each charity needs its own declaration from you.",
  },
  {
    question:
      "What is the most tax-efficient way to give to charity?",
    answer:
      "For most donors it is giving under a Gift Aid declaration and, if you pay tax above the basic rate, claiming the extra relief through Self Assessment or your tax code. Payroll Giving is worth the same and gives higher-rate relief automatically if your employer runs a scheme, while donors in the Child Benefit charge or Personal Allowance taper zones should check the timing and size of a large gift, as effective relief there can be higher.",
  },
  {
    question: "Do I need to declare Gift Aid on my tax return?",
    answer:
      "Not if you only pay basic-rate tax — the charity makes the claim and there is no extra relief for you to declare. If you pay tax above the basic rate and file a Self Assessment return, enter your total Gift Aid donations for the year to get your extra relief; if you do not file a return, ask HMRC to amend your tax code instead.",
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
  name: "Gift Aid Calculator UK",
  url: `${AppConfig.siteUrl}/gift-aid-calculator`,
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

export default function GiftAidCalculatorPage() {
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
          Gift Aid Calculator
        </h1>
        {/* Answer-first intro. */}
        <p className={bodyClass}>
          Gift Aid adds 25p to every £1 you give to a UK charity or
          community amateur sports club, at no extra cost to you —
          so a £100 donation becomes £125. If you pay tax above the
          basic rate, you can also claim relief back yourself: £25
          on that £100 gift at 40%, or £31.25 at 45%.
        </p>
        <p className={bodyClass}>
          PayrollCalc — UK Payroll Calculators — is a free library of
          UK pay, tax and pension calculators published by Muhammad
          Tauseef. This gift aid calculator shows both sides of a
          donation in one place: what the charity receives, what
          you can claim back, your real net cost, whether you have
          paid enough tax for the claim to be valid, and — in
          charity mode — the Small Donations Scheme top-up with its
          caps applied.
        </p>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          By Muhammad Tauseef, CEO, PayrollCalc · Gift Aid figures
          checked 12 December 2026 against GOV.UK and HMRC
          guidance.
        </p>
      </section>

      <GiftAidCalculator />

      <p className="max-w-2xl text-sm leading-relaxed text-slate-500 dark:text-slate-400">
        No email, no sign-up: this calculator runs entirely in your
        browser. Enter your donation and tax rate and the result
        appears on this page.
      </p>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          How Gift Aid works, in one minute
        </h2>
        <p className="max-w-2xl rounded-xl bg-slate-100 dark:bg-slate-800 px-4 py-3 font-mono text-sm text-slate-800 dark:text-slate-100">
          Charity receives = donation × 1.25 · You claim back =
          gross gift × (your rate − 20%)
        </p>
        <p className={bodyClass}>
          Gift Aid is the UK scheme that lets a charity or community
          amateur sports club (CASC) reclaim the basic-rate Income
          Tax you have already paid on the money you give. For every
          £1 you donate, the charity can claim an extra 25p from
          HMRC. It costs you nothing extra: a £20 gift becomes £25
          in the charity&apos;s hands, and a £100 gift becomes £125.
        </p>
        <p className={bodyClass}>
          The 25p figure is not arbitrary. Your donation is treated
          as if it came out of income that had already been taxed at
          the 20% basic rate. If you hand over £80, HMRC treats that
          as a £100 gift from which £20 of tax was deducted — and
          the charity reclaims that £20. £20 is 25% of £80, which is
          exactly where &ldquo;25p for every £1&rdquo; comes from.
          Run it the other way and the same maths holds: give £100
          and the grossed-up gift is £125, of which £25 is the tax
          the charity gets back.
        </p>
        <p className={bodyClass}>
          Two conditions make the claim valid. First, you must make a
          Gift Aid declaration to the charity — the tick-box or
          short form saying you are a UK taxpayer and want Gift Aid
          applied. You need a separate declaration for each charity,
          though one declaration can cover current and future
          donations and donations from the previous four years.
          Second, you must have paid enough tax: your donations in a
          tax year (6 April to 5 April) must not be more than four
          times the Income Tax and Capital Gains Tax you paid in
          that year. That second condition is the one people trip
          over, and this calculator checks it for you if you enter
          the tax you have paid.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          What your donation is worth at each tax rate
        </h2>
        <p className={bodyClass}>
          The charity&apos;s claim never changes with your tax rate —
          it is always 25p per £1, including for Scottish taxpayers,
          because the reclaim is based on the UK basic rate. What
          changes is what you can claim back. If you pay tax above
          the basic rate, you can reclaim the difference between
          your rate and 20%, calculated on the grossed-up donation.
        </p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>You give</th>
                <th className={thClass}>Charity receives</th>
                <th className={thClass}>Gift Aid claimed</th>
                <th className={thClass}>You claim at 40%</th>
                <th className={thClass}>You claim at 45%</th>
                <th className={thClass}>Net cost at 40%</th>
                <th className={thClass}>Net cost at 45%</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {DONATION_ROWS.map((row) => (
                <tr key={row.donation}>
                  <td
                    className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}
                  >
                    {gbp.format(row.donation)}
                  </td>
                  <td className={tdClass}>
                    {gbp.format(row.charityReceives)}
                  </td>
                  <td className={tdClass}>
                    {gbp.format(row.charityClaim)}
                  </td>
                  <td className={tdClass}>{gbp.format(row.reliefAt40)}</td>
                  <td className={tdClass}>{gbp.format(row.reliefAt45)}</td>
                  <td className={tdClass}>{gbp.format(row.netCostAt40)}</td>
                  <td className={tdClass}>{gbp.format(row.netCostAt45)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={bodyClass}>
          Read the £100 row slowly, because it is the whole scheme in
          one line. You give £100. The charity receives{" "}
          {gbp.format(HUNDRED_40.charityReceivesPerPeriod)}. If you
          pay 40% tax, you claim{" "}
          {gbp.format(HUNDRED_40.donorReliefPerPeriod)} back
          yourself, so the gift has cost you{" "}
          {gbp.format(HUNDRED_40.netCostPerPeriod)} while the
          charity holds {gbp.format(HUNDRED_40.charityReceivesPerPeriod)}.
          If you pay 45%, you claim{" "}
          {gbp.format(HUNDRED_45.donorReliefPerPeriod)} and your net
          cost is {gbp.format(HUNDRED_45.netCostPerPeriod)}. A
          basic-rate taxpayer claims nothing back personally — the
          25% top-up for the charity is the whole benefit, and the
          gift costs the full £100.
        </p>
        <p className={bodyClass}>
          A regular gift scales the same way. Give £25 a month and
          over a tax year you have given{" "}
          {gbp.format(MONTHLY_25.donationPerYear)}; the charity
          receives {gbp.format(MONTHLY_25.charityReceivesPerYear)}{" "}
          after claiming {gbp.format(MONTHLY_25.charityClaimPerYear)}{" "}
          of Gift Aid; and a 40% taxpayer claims{" "}
          {gbp.format(MONTHLY_25.donorReliefPerYear)} back, bringing
          the year&apos;s real cost down to{" "}
          {gbp.format(MONTHLY_25.netCostPerYear)}. Standing orders
          are where Gift Aid quietly does its biggest work,
          precisely because nobody has to remember to do anything
          each month — except the higher-rate donor, who does have
          to remember to claim. Which rate you actually pay on the
          top slice of your income is on the{" "}
          <Link href="/income-tax-bands" className={linkClass}>
            income tax bands
          </Link>{" "}
          page.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Scotland: same 25p for the charity, different relief for you
        </h2>
        <p className={bodyClass}>
          Scotland sets its own Income Tax rates, but Gift Aid
          itself is UK-wide. The charity still claims 25p per £1
          whatever rate you pay. Your personal relief, though,
          follows your Scottish rate: the difference between your
          rate and the 20% basic rate, applied to the gross gift.
        </p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Scottish rate</th>
                <th className={thClass}>
                  Extra relief on a £100 gift (gross £125)
                </th>
                <th className={thClass}>Your net cost</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {SCOTLAND_ROWS.map((row) => (
                <tr key={row.rate}>
                  <td
                    className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}
                  >
                    {row.label}
                  </td>
                  <td className={tdClass}>
                    {gbp.format(row.result.donorReliefPerPeriod)}
                  </td>
                  <td className={tdClass}>
                    {gbp.format(row.result.netCostPerPeriod)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={bodyClass}>
          Two things surprise Scottish donors. An intermediate-rate
          taxpayer at 21% does have extra relief to claim — only
          £1.25 on a £100 gift, but it is real and it is claimable.
          And a top-rate taxpayer at 48% gets the most generous
          relief in the UK: £35 back on a £100 gift, a net cost of
          £65 for £125 reaching the charity. Select Scotland in the
          calculator and it applies these rates automatically.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          The rule that catches people out: you must have paid enough
          tax
        </h2>
        <p className={bodyClass}>
          Gift Aid is a reclaim of tax you have actually paid. If the
          charities you support reclaim more tax than you paid in
          the tax year, HMRC can ask you — not the charity — to pay
          the difference. GOV.UK puts the test this way: your
          donations qualify as long as they are not more than four
          times what you have paid in tax that year. The tax can be
          Income Tax or Capital Gains Tax, and the year runs from 6
          April to 5 April.
        </p>
        <p className={bodyClass}>
          Worked example, with the arithmetic shown. Suppose you give
          £2,400 under Gift Aid in a year but paid only £250 of
          Income Tax. The charities reclaim 25% of £2,400, which is{" "}
          {gbp.format(SHORTFALL.charityClaimPerYear)}. You only paid
          £250, so there is a {gbp.format(SHORTFALL.taxShortfall)}{" "}
          shortfall HMRC may ask you to make good. Put the other way
          round, £250 of tax supports at most{" "}
          {gbp.format(SHORTFALL.maxDonationsCovered)} of Gift Aid
          donations (4 × £250), because £1,000 × 25% = £250 of
          reclaim.
        </p>
        <p className={bodyClass}>
          Who is at risk? Anyone whose income has dropped but whose
          standing orders have not: someone who has retired, gone on
          parental leave, lost work part-way through the year, or
          whose income is mostly covered by the Personal Allowance
          or by savings and dividend allowances so little tax is
          actually due. A pensioner with income below the Personal
          Allowance who ticks every Gift Aid box out of habit is the
          classic case. The fix is simple and penalty-free if done
          in time: tell the charities to stop claiming Gift Aid on
          your gifts for any year you have not paid enough tax, and
          only sign declarations you can cover. This is why the
          calculator asks for tax paid — a two-second check now is
          cheaper than a letter from HMRC later.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          How to claim your extra relief
        </h2>
        <p className={bodyClass}>
          Higher-rate relief is never automatic under Gift Aid. You
          have to ask for it, by one of two routes.
        </p>
        <ul className="max-w-2xl list-disc space-y-2 pl-5 text-base leading-relaxed text-slate-700 dark:text-slate-300">
          <li>
            <strong>Self Assessment tax return.</strong> Enter your
            total Gift Aid donations for the year in the charitable
            giving section. HMRC extends your basic-rate band by the
            grossed-up amount, which moves that slice of your income
            from 40% (or 45%) down to 20%, and the difference comes
            off your bill or back as a repayment. Keep records of the
            date, amount and charity for each gift; GOV.UK says
            records normally need keeping for at least 22 months
            from the end of the tax year, and longer if you are in
            Self Assessment.
          </li>
          <li>
            <strong>Tax code amendment.</strong> If you do not file a
            return, contact HMRC and ask them to amend your tax code
            so the relief is spread through your pay. GOV.UK&apos;s
            current guidance: claims of £5,000 or less can be made
            by phone, more than £5,000 in writing; and if you are
            claiming on donations of £10,000 or more you also need to
            give the date and the recipient of each donation. Check
            what your code means with our{" "}
            <Link href="/hmrc-tax-code-checker" className={linkClass}>
              HMRC tax code checker
            </Link>
            .
          </li>
        </ul>
        <p className={bodyClass}>
          There is also a timing option worth knowing. On your tax
          return you can claim relief on donations made in the
          current tax year, up to the date you send the return,
          treating them as if made in the previous year. People use
          this to get relief sooner, or because they paid
          higher-rate tax last year but will not this year. The
          conditions: you must file by the deadline (31 January
          online, 31 October on paper), and donations from both
          years together must still not exceed four times the tax
          you paid in the previous year.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Worked examples
        </h2>
        <p className={bodyClass}>
          <strong>Example 1 — basic-rate donor, monthly gift.</strong>{" "}
          Priya earns a salary taxed at 20% and gives £20 a month to
          a hospice, with a Gift Aid declaration. Over the year she
          gives {gbp.format(PRIYA.donationPerYear)}. The hospice
          claims {gbp.format(PRIYA.charityClaimPerYear)}, so it
          receives {gbp.format(PRIYA.charityReceivesPerYear)}. Priya
          claims nothing back — at the basic rate there is nothing
          extra to claim — and her cost is the{" "}
          {gbp.format(PRIYA.netCostPerYear)} she gave. Her tax paid
          easily covers the {gbp.format(PRIYA.charityClaimPerYear)}{" "}
          reclaim, so the declaration is valid.
        </p>
        <p className={bodyClass}>
          <strong>Example 2 — higher-rate donor, one-off gift.</strong>{" "}
          Daniel pays 40% tax and gives £1,000 to a food-bank
          charity. The charity claims{" "}
          {gbp.format(DANIEL.charityClaimPerPeriod)} and receives{" "}
          {gbp.format(DANIEL.charityReceivesPerPeriod)}. Daniel
          claims {gbp.format(DANIEL.donorReliefPerPeriod)} back
          through his tax return (20% of the £1,250 gross gift). His
          net cost is {gbp.format(DANIEL.netCostPerPeriod)} for{" "}
          {gbp.format(DANIEL.charityReceivesPerPeriod)} delivered. If
          Daniel forgets to put the gift on his return, he has simply
          donated an extra £250 to HMRC — the charity is unaffected
          either way, which is why this relief is so often left
          unclaimed.
        </p>
        <p className={bodyClass}>
          <strong>Example 3 — additional-rate donor.</strong> At 45%,
          the same £1,000 gift still delivers{" "}
          {gbp.format(DANIEL_45.charityReceivesPerPeriod)} to the
          charity, but the donor claims{" "}
          {gbp.format(DANIEL_45.donorReliefPerPeriod)} (25% of
          £1,250), for a net cost of{" "}
          {gbp.format(DANIEL_45.netCostPerPeriod)}.
        </p>
        <p className={bodyClass}>
          <strong>Example 4 — the £100,000 taper.</strong> Gift Aid
          donations reduce your adjusted net income, and adjusted net
          income is what decides how much Personal Allowance you keep
          above £100,000 (you lose £1 of allowance for every £2
          over). Suppose your income is £110,000, so you have lost
          £5,000 of allowance. Give £8,000 under Gift Aid and the
          gross donation is £10,000, bringing adjusted net income to
          £100,000 and restoring the full allowance. The restored
          £5,000 of allowance saves tax at 40%, which is £2,000, and
          the higher-rate relief on the gross gift is another £2,000
          (20% of £10,000). Total relief £4,000 on an £8,000 gift —
          an effective 50% — while the charity receives £10,000.
          This calculator flags the taper zone rather than baking it
          into the headline figure, because the exact result depends
          on your full income; use our{" "}
          <Link
            href="/adjusted-net-income-calculator"
            className={linkClass}
          >
            adjusted net income calculator
          </Link>{" "}
          to model it.
        </p>
        <p className={bodyClass}>
          <strong>Example 5 — Child Benefit charge.</strong> The High
          Income Child Benefit Charge also runs off adjusted net
          income, tapering between £60,000 and £80,000. A gross Gift
          Aid donation of £5,000 (a £4,000 gift) by someone on
          £70,000 brings adjusted net income to £65,000, halving the
          charge, on top of the normal higher-rate relief. Model
          your position with our{" "}
          <Link href="/child-benefit-calculator" className={linkClass}>
            child benefit calculator
          </Link>{" "}
          before giving.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Gift Aid or Payroll Giving — which is better?
        </h2>
        <p className={bodyClass}>
          Payroll Giving (Give As You Earn) takes the donation from
          your pay before Income Tax, so relief at your highest rate
          is automatic and there is nothing to claim. To donate £1
          through Payroll Giving you pay 80p at the basic rate, 60p
          at the higher rate and 55p at the additional rate; in
          Scotland the figures are 81p (starter), 80p (basic), 79p
          (intermediate), 58p (higher) and 52p (top). You still pay
          National Insurance on the donated amount, you cannot give
          to a CASC through Payroll Giving, and your employer or
          pension provider has to run a scheme.
        </p>
        <p className={bodyClass}>
          For a basic-rate taxpayer the two routes are worth the same
          to the charity and cost the same. For a higher-rate
          taxpayer who reliably claims, Gift Aid and Payroll Giving
          also end in the same place — the difference is effort and
          timing. Payroll Giving wins on convenience; Gift Aid wins
          on flexibility, because you can give to any charity at any
          time, vary amounts, and use the carry-back timing option.
          The honest summary: if your employer offers Payroll Giving
          and you know you would never get round to claiming, use
          Payroll Giving and the relief happens by itself. If you
          already file a tax return, Gift Aid costs you one extra
          box. See how deductions show on your payslip with our{" "}
          <Link href="/payslip-calculator" className={linkClass}>
            payslip calculator
          </Link>
          , and compare take-home effects with the{" "}
          <Link href="/take-home-pay-calculator" className={linkClass}>
            take-home pay calculator
          </Link>
          .
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          For charities: the Small Donations Scheme (GASDS)
        </h2>
        <p className={bodyClass}>
          Bucket collections, church plates and contactless taps
          rarely come with a signed declaration. The Gift Aid Small
          Donations Scheme lets eligible charities and CASCs claim a
          Gift-Aid-style top-up on small cash, contactless and
          chip-and-pin donations of £30 or less, with no declaration
          and no donor details. The top-up is calculated like Gift
          Aid — 25% at the current basic rate — but it is public
          spending, not tax relief, so donors cannot claim personal
          relief on GASDS gifts.
        </p>
        <p className={bodyClass}>
          The caps matter. In general a charity can claim on up to
          £8,000 of small donations per tax year, a maximum top-up of
          £2,000; charities running charitable activities in
          community buildings can claim per building instead, but not
          both. The claim is also limited to 10 times the Gift Aid
          donations the charity has successfully claimed in the same
          tax year — so a charity that claimed Gift Aid on £300 of
          donations can claim GASDS on at most £3,000 of small
          donations, a £750 top-up, even if it collected more in
          buckets. The charity must have made a successful Gift Aid
          claim for that year, must not have had a relevant penalty,
          and claims must be made within two years of the end of the
          tax year. Switch the calculator to charity mode and it
          applies both caps and tells you which one binds.
        </p>
        <p className={bodyClass}>
          Worked example: a village hall charity collects £5,000 in
          small cash and contactless gifts and claims Gift Aid on
          £400 of declared donations. The 10-times cap allows GASDS
          on {gbp.format(GASDS_EXAMPLE.gasdsEligibleDonations)}, so
          the top-up is {gbp.format(GASDS_EXAMPLE.gasdsTopUp)} — not
          the £1,250 that 25% of £5,000 would suggest. Collecting
          another £1,000 in the bucket adds nothing until declared
          Gift Aid donations rise; getting just{" "}
          {gbp.format(GASDS_EXAMPLE.gasdsExtraDeclaredNeeded)} more
          in declared donations would unlock £1,000 more of
          GASDS-eligible collections. That interaction is the single
          most useful planning fact for small charities, and it is
          why both figures belong in one calculator.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          What does not qualify, and other traps
        </h2>
        <ul className="max-w-2xl list-disc space-y-2 pl-5 text-base leading-relaxed text-slate-700 dark:text-slate-300">
          <li>
            <strong>Benefits in return.</strong> If you receive
            something of value in return for the payment — event
            tickets, membership benefits beyond the permitted
            limits, goods — the payment may not be a qualifying
            donation, or only part of it may be. Paying for a charity
            gala dinner is not the same as donating.
          </li>
          <li>
            <strong>Gifts to individuals.</strong> Gift Aid is for
            charities and CASCs with an HMRC charity reference
            number. Sponsoring a friend is fine; the platform passes
            Gift Aid only where the underlying recipient is an
            eligible charity.
          </li>
          <li>
            <strong>Company donations.</strong> Companies get relief
            differently, by deducting the donation from profits for
            Corporation Tax; there is no 25p reclaim. This calculator
            is for individuals.
          </li>
          <li>
            <strong>Shares, land and property.</strong> Donating
            assets has its own reliefs — Income Tax relief on the
            value and no Capital Gains Tax on the gift — and cannot
            be done for a CASC. It is outside this calculator&apos;s
            scope; keep records and take advice for large gifts.
          </li>
          <li>
            <strong>Married Couple&apos;s Allowance.</strong> Gift Aid
            donations can increase the allowance; it adjusts
            automatically on a tax return, otherwise tell HMRC. Our{" "}
            <Link
              href="/marriage-allowance-calculator"
              className={linkClass}
            >
              marriage allowance calculator
            </Link>{" "}
            covers the related allowance for couples.
          </li>
          <li>
            <strong>Tax code surprises.</strong> If you claim relief
            through your tax code based on estimated donations and
            then give less, you will owe the difference.
          </li>
          <li>
            <strong>Salary sacrifice interactions.</strong> If you
            already reduce taxable pay through pension salary
            sacrifice, your marginal rate — and therefore your Gift
            Aid relief — may be lower than your headline band
            suggests. The{" "}
            <Link
              href="/salary-sacrifice-calculator"
              className={linkClass}
            >
              salary sacrifice calculator
            </Link>{" "}
            helps you see your real position.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          A practical checklist before you give
        </h2>
        <p className={bodyClass}>
          Four quick checks turn the headline figures into money that
          actually arrives. First, confirm the recipient is a
          registered charity or CASC and that you have made a Gift
          Aid declaration to that specific charity — a declaration to
          one charity never covers another, and without one there is
          no reclaim however much tax you paid. Second, add up all
          your Gift Aid donations across every charity for the tax
          year, not just the one in front of you, because the
          four-times tax-cover test applies to the total; the
          calculator annualises a standing order for exactly this
          reason, and a £50 monthly gift to three charities is
          £1,800 a year of donations needing £450 of tax behind it.
          Third, if you pay above the basic rate, decide now how you
          will claim — the tax-return box, a tax-code amendment, or
          Payroll Giving instead — because unclaimed higher-rate
          relief is the commonest leak in the whole system and it
          helps nobody. Fourth, keep a simple record as you go: date,
          amount and charity for each gift, kept for at least 22
          months from the end of the tax year and longer in Self
          Assessment. The calculator prints a one-line working note
          you can keep with those records.
        </p>
        <p className={bodyClass}>
          Review the position whenever your income changes. A pay
          rise into the higher-rate band makes relief newly
          claimable on gifts you were already making; a drop in
          income, a career break or retirement can quietly remove the
          tax cover behind declarations signed years earlier. The
          same review applies to charities under GASDS: declared
          Gift Aid donations are the lever that unlocks bucket
          collections, so a small push on declarations before the tax
          year ends can be worth far more than another collection.
          None of this needs an adviser for ordinary giving — it
          needs the totals, which is what the calculator is for.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Methodology and limitations
        </h2>
        <p className={bodyClass}>
          The calculator grosses the donation up by 1.25: the
          charity&apos;s claim is 25% of what you give, and your
          extra relief is the gross gift multiplied by your rate
          minus 20%, where your rate exceeds 20%. Regular gifts are
          annualised (weekly × 52, monthly × 12) because the
          tax-cover test and Self Assessment work on tax-year totals.
          Reverse mode divides a target amount by 1.25. The
          tax-cover check compares the year&apos;s total reclaim
          with the tax you enter and shows any shortfall in pounds.
          Charity mode applies the GASDS top-up to the lower of
          collections, £8,000 and 10 times declared Gift Aid
          donations, and names the cap that binds. Figures are
          rounded to the penny, half-up, with totals computed
          unrounded — so £10 at 45% shows £3.13 of relief.
        </p>
        <p className={bodyClass}>
          Sources, checked 12 December 2026: GOV.UK &ldquo;Tax relief
          when you donate to a charity&rdquo; for the 25p rule,
          declarations, the four-times tax rule, claim routes and
          thresholds, carry-back conditions, Payroll Giving costs
          and record-keeping; HMRC charities guidance for the Small
          Donations Scheme caps. Limitations: the calculator assumes
          the whole gross gift is relieved at your top rate; where a
          large gift spans two bands, or your income sits in the
          Personal Allowance taper or Child Benefit charge zones,
          your actual relief will differ and HMRC&apos;s calculation
          on your return is the one that counts. It does not model
          company donations, gifts of shares or property, or
          benefits received in return. It is a planning tool, not
          tax advice. For a large or unusual gift, check
          GOV.UK&apos;s donating-to-charity guidance or speak to an
          adviser before you give.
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

      <RelatedCalculators href="/gift-aid-calculator" />
      <ShareButtons />
      <ReviewCard />
      <SubscribeBox />
    </div>
  );
}
