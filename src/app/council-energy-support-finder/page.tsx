import type { Metadata } from "next";
import { pageMetadata } from "@/utils/metadata";
import Link from "next/link";
import CouncilEnergySupportFinder from "@/components/CouncilEnergySupportFinder";
import {
  COUNCIL_TAX_BAND_CHECK_URL,
  FIND_LOCAL_COUNCIL_URL,
} from "@/lib/council-energy-support";
import { AppConfig } from "@/utils/AppConfig";
import SubscribeBox from "@/components/SubscribeBox";
import ReviewCard from "@/components/ReviewCard";
import ShareButtons from "@/components/ShareButtons";
import RelatedCalculators from "@/components/RelatedCalculators";

export const metadata: Metadata = pageMetadata(
  "/council-energy-support-finder",
  "UK Council Energy Support Finder — £100 Payment & Crisis Payment Check",
  "Enter your postcode to find your council, check the £100 Household Energy Payment against the official rules, and get your council's Crisis Payment criteria, application link, phone number and deadlines.",
);

const FAQS: { question: string; answer: string }[] = [
  {
    question: "Who administers the Crisis and Resilience Fund?",
    answer:
      "The money comes from the Department for Work and Pensions, but the fund is run locally: every unitary and county council in England must operate a scheme called “Crisis Payment”. In two-tier areas the county council runs Crisis Payments, while help with rent (Housing Payments) may sit with your district council in 2026/27 and 2027/28 — which is why the finder above names both councils for your postcode.",
  },
  {
    question: "Is a Crisis Payment a one-off payment?",
    answer:
      "Yes. Crisis Payments are for occasional or short-term needs — a broken cooker, a food and energy emergency, essential clothing or furniture — not a regular income. Most councils allow one application in each 6-month period, so a second application inside that window is usually declined.",
  },
  {
    question: "Can I get a 4th crisis grant?",
    answer:
      "The old crisis loan rules no longer exist, and there is no national count of three. The practical limit is your council's own rule — typically one Crisis Payment application per 6-month period. Sheffield, for example, states that you should not have received a Crisis Payment in the last 6 months and that repeat applications in that window will be declined.",
  },
  {
    question: "Where can I find the application form for the Crisis and Resilience Fund?",
    answer:
      "There is no national form — each council runs its own application, online and by phone. The finder above links directly to the forms for the councils we have read in full (Sheffield, Westmorland and Furness, Slough and Central Bedfordshire). For any other council, search the council's own website for “Crisis Payment” — every council must use that exact name for the scheme.",
  },
  {
    question: "How is the £100 energy payment going to be paid?",
    answer:
      "Automatically, if your council holds verified Direct Debit details for your Council Tax — it lands in that bank account from 4 January 2027 with the reference “GOV ENERGY PAYMENT”, and you do not need to apply or set up a Direct Debit. If you do not pay by Direct Debit, your council writes to you; give your bank details by 1 March 2027, or the £100 is credited to your Council Tax account instead.",
  },
  {
    question: "Will there be a cost of living payment in 2026?",
    answer:
      "There is no new national cost of living payment for 2026. The new support is the £100 Household Energy Payment, announced in the Autumn Budget on 28 October 2026 and paid from January 2027 to households in Council Tax bands A to D in England — alongside the Crisis and Resilience Fund, which replaced the Household Support Fund in April 2026 for households in crisis.",
  },
  {
    question: "What if I live in Scotland, Wales or Northern Ireland?",
    answer:
      "Both schemes on this page are England-only. The devolved governments receive corresponding funding through the Barnett formula and run their own support — Discretionary Housing Payments, for example, continue in Scotland and Wales. The finder detects a Scottish, Welsh or Northern Irish postcode and points you to your own council instead of showing England rules that do not apply to you.",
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
  name: "UK Council Energy Support Finder",
  url: `${AppConfig.siteUrl}/council-energy-support-finder`,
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

export default function CouncilEnergySupportFinderPage() {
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
          UK Council Energy Support Finder
        </h1>
        {/* Answer-first intro (40–60 words). */}
        <p className={bodyClass}>
          Enter your postcode to find the council that pays your £100
          Household Energy Payment and runs your local Crisis Payment
          scheme. The finder checks your council tax band and household
          circumstances against the official rules, then gives you your
          council&apos;s application link, phone number and decision
          times.
        </p>
      </section>

      <CouncilEnergySupportFinder />

      <section className="space-y-3">
        <h2 className={h2Class}>
          Key dates for the £100 payment and Crisis Payments
        </h2>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Date</th>
                <th className={thClass}>What happens</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>December 2026 – January 2027</td>
                <td className={tdClass}>Councils write to eligible households who do not pay Council Tax by Direct Debit, explaining how to give bank details for the £100.</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>4 January 2027</td>
                <td className={tdClass}>£100 payments begin. Your Council Tax band and main home are assessed as they stand on this date — a later band change does not alter eligibility, even if backdated.</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>12 February 2027</td>
                <td className={tdClass}>Councils publish their Discretionary Fund criteria — the route for bands E to H, HMO households and hardship cases outside the core £100 scheme.</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>1 March 2027</td>
                <td className={tdClass}>Last date to give your council bank details for the £100. Miss it and the payment is credited to your Council Tax account instead — you do not lose the entitlement.</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>31 March 2027</td>
                <td className={tdClass}>The vast majority of £100 payments should have been made by now. Some councils&apos; Crisis Payment funds also end here — Westmorland and Furness closes on this date or when its funding runs out, and Slough&apos;s published fund period ends.</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>31 May 2027</td>
                <td className={tdClass}>The £100 Household Energy Payment scheme closes. New-build homes banded by this date can still qualify.</td>
              </tr>
              <tr>
                <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>31 March 2029</td>
                <td className={tdClass}>End of the national Crisis and Resilience Fund guidance period. Councils publish year-by-year allocations, so a local fund can end sooner — always check your council&apos;s own dates.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>
          Who gets the £100 Household Energy Payment?
        </h2>
        <p className={bodyClass}>
          The payment is £100 per household — not per person — to
          households in England whose main home is in Council Tax bands
          A to D on 4 January 2027. Around 20 million households,
          roughly 80% of homes in England, qualify. There is no
          condition about benefits or pensioner status, and the payment
          is not taxable and does not count as income for benefits.
        </p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Situation</th>
                <th className={thClass}>£100 payment?</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <tr>
                <td className={tdClass}>Main home in bands A to D</td>
                <td className={tdClass}>Yes — one payment per household</td>
              </tr>
              <tr>
                <td className={tdClass}>Band E home on the disabled band reduction</td>
                <td className={tdClass}>Yes — treated as band D</td>
              </tr>
              <tr>
                <td className={tdClass}>All-student, severely mentally impaired, under-18 or dependent-relative annexe household</td>
                <td className={tdClass}>Yes — exempt households still qualify</td>
              </tr>
              <tr>
                <td className={tdClass}>Bill reduced to nil by Council Tax Support</td>
                <td className={tdClass}>Yes</td>
              </tr>
              <tr>
                <td className={tdClass}>New build banded between 5 January and 31 May 2027</td>
                <td className={tdClass}>Yes — if it would otherwise have qualified on 4 January</td>
              </tr>
              <tr>
                <td className={tdClass}>Bands E to H (no disabled band reduction)</td>
                <td className={tdClass}>No — ask about the Discretionary Fund instead</td>
              </tr>
              <tr>
                <td className={tdClass}>HMO where the landlord is liable for Council Tax</td>
                <td className={tdClass}>No payment for the property — Discretionary Fund instead</td>
              </tr>
              <tr>
                <td className={tdClass}>Second home or empty property</td>
                <td className={tdClass}>No</td>
              </tr>
              <tr>
                <td className={tdClass}>Armed forces accommodation (exemption class O)</td>
                <td className={tdClass}>No — the MOD provides equivalent support</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className={bodyClass}>
          If you do not know your band, check it on the{" "}
          <a
            href={COUNCIL_TAX_BAND_CHECK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            official GOV.UK Council Tax band service
          </a>{" "}
          — and beware of lookalike sites: the check is free.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>Not received your £100 payment?</h2>
        <p className={bodyClass}>
          Payments run from 4 January 2027, but not everyone is paid on
          the first day — councils pay in batches, and the vast
          majority of payments are expected by 31 March 2027. Work
          through this order. First, check your bank statement for the
          reference <strong>“GOV ENERGY PAYMENT”</strong> — if you pay
          Council Tax by Direct Debit and your council holds your
          verified details, the money goes into that account
          automatically. Second, if you do not pay by Direct Debit,
          look for your council&apos;s letter: it explains how to give
          bank details, and you have until 1 March 2027 before the
          £100 becomes a Council Tax account credit instead. Third, if
          neither has happened, contact the council the finder above
          names for your postcode — eligibility is fixed by your band
          and main home on 4 January 2027, so moving house or a band
          challenge afterwards does not change the answer.
        </p>
      </section>

      <section className="space-y-3">
        <div className="rounded-2xl border border-red-300 dark:border-red-800 bg-red-50 dark:bg-red-950/40 p-5 shadow-sm space-y-2">
          <h2 className="text-xl font-semibold text-red-900 dark:text-red-100">
            Watch out for £100 payment scams
          </h2>
          <p className="max-w-2xl text-base leading-relaxed text-red-900 dark:text-red-100">
            Councils are already warning that scammers are targeting
            households about the £100 energy payment. The genuine
            payment arrives in your bank account with the reference
            “GOV ENERGY PAYMENT”, and if your council needs your bank
            details it writes to you — it does not ask for them through
            an unexpected text, email or social media message. Never
            follow a link in a message like that or give bank details
            to a caller you did not contact yourself. If in doubt, stop
            and phone your council on the number published on its own
            website — the finder above gives you the right council for
            your postcode.
          </p>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>
          Is the Crisis and Resilience Fund means tested?
        </h2>
        <p className={bodyClass}>
          Not in the way people expect. The fund is aimed at low-income
          households and households in financial crisis, but councils
          are <strong>forbidden</strong> from requiring you to receive
          a means-tested benefit — people in work, people on no
          benefits at all, and people whose income has suddenly dropped
          are all within the scheme. Councils judge applications on
          low-income indicators and your actual circumstances, and they
          may set their own income and savings thresholds locally; the
          government guidance suggests refusing households with savings
          of £8,000 or more. Support should also be available to people
          with no recourse to public funds in exceptional circumstances,
          and councils must take account of people who are homeless or
          at risk of homelessness.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>How much can I get from a Crisis Payment?</h2>
        <p className={bodyClass}>
          There is no fixed amount — anywhere. No council we read
          publishes a set Crisis Payment figure, because every award is
          assessed on the household&apos;s circumstances: what the
          crisis is, what it costs to resolve, and what else the
          household can draw on. That is why the figures circulating in
          forums and social media — £300 or £400 for everyone, £50,
          £45 per child — do not match any published rule: they are
          other people&apos;s individual awards, or rumours. The only
          fixed figure any of the four councils publishes is a
          different strand entirely (Slough&apos;s £10 a week per child
          free-school-meals holiday vouchers, which ended on 31 August
          2026). What a Crisis Payment can cover is clearer: food and
          water, energy, period and hygiene products, clothing,
          essential furniture and appliances, essential transport,
          digital essentials, and housing costs where a Housing
          Payment cannot help.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>Do you have to pay a Crisis Payment back?</h2>
        <p className={bodyClass}>
          No. A Crisis Payment is a discretionary grant, not a loan and
          not a benefit — there is nothing to repay, and it is not
          recovered from future benefits. It is also the reason the old
          crisis loans people remember no longer exist: they were
          replaced within the benefits system by Budgeting Loans and,
          on Universal Credit, Budgeting Advances, which are separate
          DWP routes with their own rules. A council Crisis Payment
          sits outside all of that.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>
          How often can you apply — and how long does a Crisis Payment
          take?
        </h2>
        <p className={bodyClass}>
          Councils must accept applications all year round and must not
          run the scheme first-come-first-served. The typical limit —
          in all four councils whose pages we read in full — is one
          application per household in each 6-month period. Decision
          times differ sharply by council: Sheffield and Central
          Bedfordshire aim for 5 working days, Slough takes 15 to 20
          working days, and every council is expected to use its best
          efforts to pay urgent cases within 48 hours of a complete
          application. Because some funds close early (Westmorland and
          Furness ends on 31 March 2027 or when the money is
          allocated), applying sooner is genuinely better than waiting.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>
          A worked example: one Sheffield household, both schemes
        </h2>
        <p className={bodyClass}>
          Take a household in a band C terrace in Sheffield — their
          main home, and they pay Council Tax by Direct Debit. For the
          £100 Household Energy Payment they do nothing at all: the
          band and main home qualify, the council holds their Direct
          Debit details, and £100 arrives automatically from 4 January
          2027 showing as “GOV ENERGY PAYMENT” on their statement. Two
          months later the boiler fails and there are no savings. Now
          the Crisis Payment is the route: they are over 16, Sheffield
          residents and in financial hardship, and it does not matter
          that they receive no benefits. They apply on
          Sheffield&apos;s online form — or by phone on 0114 273 4567
          — with evidence of income, spending, identity and address.
          Sheffield aims to decide within 5 working days, and within
          48 hours if the need is urgent. The amount, if any, is
          decided on their circumstances — Sheffield publishes no fixed
          figure, and neither does any other council — and they cannot
          apply again for 6 months.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>Heating oil and HMO households</h2>
        <p className={bodyClass}>
          <strong>Heating oil:</strong> the £100 payment turns on your
          Council Tax band and main home, and the GOV.UK factsheet does
          not single out any fuel type. Heating oil appears instead in
          the Crisis Payment schemes: Westmorland and Furness and
          Central Bedfordshire both name energy or heating oil as
          something their Crisis Payment can help with, with
          Westmorland offering extra support for heating oil
          particularly in rural areas. If you heat with oil and face a
          fill-up you cannot afford, your council&apos;s Crisis Payment
          — not the £100 scheme — is the route built for it.
        </p>
        <p className={bodyClass}>
          <strong>HMO households:</strong> if you live in a house in
          multiple occupation and your landlord is liable for the
          Council Tax, no one receives the £100 for that property — it
          is not paid to the landlord to pass on. Your routes are the
          council&apos;s Discretionary Fund (criteria published by 12
          February 2027) and, for a crisis, its Crisis Payment scheme,
          where your own circumstances are what count.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>
          Refused a Crisis Payment? Ask for a review
        </h2>
        <p className={bodyClass}>
          A refusal is not necessarily the end. Under the national
          guidance, your council must tell you the outcome of your
          application and your right to ask for a review. Use it in
          writing, and address the exact reason given: refusals are
          sometimes based on a misunderstanding of your circumstances —
          for example a council refusing because “your rent is paid in
          full” when the benefit cap means it is not. Send the evidence
          with the request (benefit statements, bills, anything that
          shows the real position) and ask the council to confirm the
          review has actually taken place. Remember too that the two
          payments are different doors: housing costs refused under one
          route can be considered under the other, because Housing
          Payments require Housing Benefit or a Universal Credit
          housing element while Crisis Payments do not.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>Other support for your household</h2>
        <p className={bodyClass}>
          Council help is one layer. If childcare costs are part of the
          pressure, the{" "}
          <Link href="/childcare-calculator" className={linkClass}>
            childcare calculator
          </Link>{" "}
          works out Tax-Free Childcare top-ups and the funded hours
          your family can claim, and separated parents can check what
          child maintenance should be with the{" "}
          <Link href="/cms-calculator" className={linkClass}>
            CMS calculator
          </Link>
          . Both use the official rules and your own figures, the same
          way this finder uses your postcode and your council&apos;s
          published scheme.
        </p>
        <p className={bodyClass}>
          The other big council bill in the household budget is council
          tax itself. The{" "}
          <Link href="/council-tax-calculator" className={linkClass}>
            council tax calculator
          </Link>{" "}
          works out your 2026/27 bill by band and nation, including the
          25% single-person discount, disabled band reduction and
          Council Tax Reduction — worth checking before assuming the
          full bill is what you have to pay.
        </p>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Sources: GOV.UK,{" "}
          <a
            href="https://www.gov.uk/government/publications/household-energy-payment-2027-factsheet-for-households/household-energy-payment-2027-factsheet-for-households"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-slate-700 dark:hover:text-slate-200"
          >
            Household Energy Payment 2027: factsheet for households
          </a>{" "}
          (24 November 2026) and{" "}
          <a
            href="https://www.gov.uk/government/publications/crisis-and-resilience-fund-guidance-for-local-authorities-in-england-1-april-2026-to-31-march-2029/the-crisis-and-resilience-fund-guidance-for-local-authorities-in-england-1-april-2026-to-31-march-2029"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-slate-700 dark:hover:text-slate-200"
          >
            Crisis and Resilience Fund: guidance for local authorities
            in England
          </a>
          ; council Crisis Payment pages for Sheffield, Westmorland
          and Furness, Slough and Central Bedfordshire, read in full.
          Last verified: 29 November 2026.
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
          This finder applies the Household Energy Payment and Crisis
          and Resilience Fund rules as published by GOV.UK and the four
          councils whose schemes are shown in full, and is a guide, not
          advice on your claim. Every Crisis Payment award is
          discretionary and decided by your council on your
          circumstances — use{" "}
          <a
            href={FIND_LOCAL_COUNCIL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-slate-700 dark:hover:text-slate-200"
          >
            GOV.UK&apos;s find your local council service
          </a>{" "}
          to confirm your council before you rely on a result.
        </p>
      </section>

      <RelatedCalculators href="/council-energy-support-finder" />
      <ShareButtons />
      <ReviewCard />
      <SubscribeBox />
    </div>
  );
}
