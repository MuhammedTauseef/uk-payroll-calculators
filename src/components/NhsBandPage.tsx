import Link from "next/link";
import NhsPayCalculator from "@/components/NhsPayCalculator";
import {
  AFC_BANDS,
  AFC_LAST_VERIFIED,
  AFC_PAY_LABEL,
  AFC_SOURCE_URL,
  calculateNhsPay,
  nhsPensionRateFor,
} from "@/lib/nhs-pay";
import { personalAllowanceFor } from "@/lib/takehome";
import {
  NHS_BAND_PAGES,
  type BandFacts,
  type NhsBandContent,
} from "@/lib/nhs-band-content";
import { AppConfig } from "@/utils/AppConfig";
import SubscribeBox from "@/components/SubscribeBox";
import ReviewCard from "@/components/ReviewCard";
import ShareButtons from "@/components/ShareButtons";
import RelatedCalculators from "@/components/RelatedCalculators";

/**
 * The per-band NHS pay pages (Bands 2, 3, 4, 5, 6, 7 and 8a; Bands
 * 5 to 8a added 29 November 2026, Bands 2 to 4 on 4 December 2026).
 * One shared renderer: every figure on every
 * band page is computed from AFC_BANDS by calculateNhsPay — the
 * same engine the NHS pay calculator runs — and the band-specific
 * writing lives in src/lib/nhs-band-content.ts. Bands 8b to 9 have
 * no pages of their own (search demand is negligible); they are
 * covered in one combined section at the foot of the Band 8a page
 * so the cluster is complete.
 */

const gbp = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
});

// High Cost Area Supplement 2026/27 — NHS Employers pay scales
// page (the same official page the scales come from), verified
// 29 November 2026: Inner London 20% of basic pay, minimum £5,794,
// maximum £8,746; Outer London 15%, £4,870–£6,137; Fringe 5%,
// £1,346–£2,270.
const HCAS = {
  inner: { rate: 0.2, min: 5794, max: 8746 },
  outer: { rate: 0.15, min: 4870, max: 6137 },
  fringe: { rate: 0.05, min: 1346, max: 2270 },
} as const;

function hcasSupplement(annual: number, zone: keyof typeof HCAS): number {
  const { rate, min, max } = HCAS[zone];
  return Math.min(Math.max(annual * rate, min), max);
}

const tableWrapClass =
  "overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm";
const thClass = "px-4 py-2 font-semibold text-slate-700 dark:text-slate-300";
const tdClass = "px-4 py-2";
const linkClass =
  "font-semibold text-brand-700 dark:text-brand-300 underline decoration-brand-300 underline-offset-2 hover:text-brand-800 dark:hover:text-brand-300";
const bodyClass =
  "max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300";
const h2Class =
  "text-xl font-semibold text-slate-900 dark:text-slate-50";

export function buildBandFacts(bandIndex: number): BandFacts {
  const band = AFC_BANDS[bandIndex];
  const steps = band.steps.map((step, i) => {
    const pensionRate = nhsPensionRateFor(step.annual);
    return {
      label: step.label,
      yearsLabel: step.yearsLabel,
      annual: step.annual,
      hourly: step.hourly,
      pensionRate,
      result: calculateNhsPay({
        bandIndex,
        stepIndex: i,
        hoursPerWeek: 37.5,
        pensionRatePercent: pensionRate,
      }),
    };
  });
  const entryAnnual = band.steps[0].annual;
  const partTimeGross = entryAnnual * (30 / 37.5);
  const prev = AFC_BANDS[bandIndex - 1];
  const next = AFC_BANDS[bandIndex + 1];
  return {
    band: band.band,
    steps,
    entry: steps[0],
    top: steps[steps.length - 1],
    partTime30: calculateNhsPay({
      bandIndex,
      stepIndex: 0,
      hoursPerWeek: 30,
      pensionRatePercent: nhsPensionRateFor(partTimeGross),
    }),
    hcasInnerSupplement: hcasSupplement(entryAnnual, "inner"),
    hcasInnerTotal: entryAnnual + hcasSupplement(entryAnnual, "inner"),
    prevBandTopAnnual: prev
      ? prev.steps[prev.steps.length - 1].annual
      : null,
    nextBandEntryAnnual: next ? next.steps[0].annual : null,
    nextBandLabel: next ? next.band : null,
  };
}

/** The combined Bands 8b–9 section (rendered on the Band 8a page). */
function SeniorBandsSection() {
  const senior = AFC_BANDS.slice(7); // 8b, 8c, 8d, 9
  return (
    <section id="bands-8b-9" className="space-y-3 scroll-mt-32">
      <h2 className={h2Class}>Band 8b, 8c, 8d and Band 9 pay</h2>
      <p className={bodyClass}>
        The four most senior Agenda for Change bands have no pages of
        their own — the posts are few and the searches fewer — so their
        full 2026/27 pay points are set out here, with the same
        take-home estimates the calculator produces. Band 8b covers
        senior matrons and heads of service, 8c associate directors and
        heads of nursing, 8d chief nurses and divisional directors, and
        Band 9 directors of nursing, chief officers and executive
        leads.
      </p>
      {senior.map((band) => {
        const bandIndex = AFC_BANDS.indexOf(band);
        const rows = band.steps.map((step, i) => {
          const pensionRate = nhsPensionRateFor(step.annual);
          return {
            step,
            pensionRate,
            result: calculateNhsPay({
              bandIndex,
              stepIndex: i,
              hoursPerWeek: 37.5,
              pensionRatePercent: pensionRate,
            }),
          };
        });
        const topAnnual = band.steps[band.steps.length - 1].annual;
        const topRow = rows[rows.length - 1];
        // The allowance the estimate actually uses: the taper is
        // assessed on income after pension contributions, so a
        // 12.5% contribution can pull a Band 8d salary back under
        // the £100,000 line entirely, while Band 9 stays inside it.
        const paUsed = personalAllowanceFor(
          topAnnual - topRow.result.pensionAnnual,
        );
        return (
          <div key={band.band} className="space-y-3">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
              {band.band} — {band.roles}
            </h3>
            <div className={tableWrapClass}>
              <table className="w-full text-left text-sm table-stack">
                <thead>
                  <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                    <th className={thClass}>Step</th>
                    <th className={thClass}>Annual</th>
                    <th className={thClass}>Hourly</th>
                    <th className={thClass}>Pension</th>
                    <th className={thClass}>Est. take-home / month</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {rows.map(({ step, pensionRate, result }) => (
                    <tr key={step.label}>
                      <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>
                        {step.label} ({step.yearsLabel})
                      </td>
                      <td className={tdClass}>{gbp.format(step.annual)}</td>
                      <td className={tdClass}>{gbp.format(step.hourly)}</td>
                      <td className={tdClass}>{pensionRate}%</td>
                      <td className={tdClass}>
                        {gbp.format(result.netMonthly)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {topAnnual > 100_000 && paUsed < 12_570 && (
              <p className={bodyClass}>
                The top step of {band.band} ({gbp.format(topAnnual)})
                sits inside the £100,000–£125,140 Personal Allowance
                taper. Pension contributions count against the taper, so
                after the {topRow.pensionRate}% contribution the
                allowance used in the estimate is {gbp.format(paUsed)} —
                which is why the take-home gain from the intermediate
                step is smaller than the gross gap, but not as small as
                the headline taper suggests.
              </p>
            )}
            {topAnnual > 100_000 && paUsed >= 12_570 && (
              <p className={bodyClass}>
                The top step of {band.band} ({gbp.format(topAnnual)})
                is over £100,000, where the Personal Allowance taper
                normally bites — but the {topRow.pensionRate}% pension
                contribution pulls taxable income back under the line,
                so the estimate keeps the full {gbp.format(paUsed)}{" "}
                allowance. It is the clearest example on the scales of a
                pension contribution restoring allowance that salary
                alone would lose.
              </p>
            )}
          </div>
        );
      })}
      <p className={bodyClass}>
        Senior staff weighing a move between these bands can price the
        promotion precisely in the{" "}
        <Link href="/nhs-pay-calculator" className={linkClass}>
          NHS pay calculator
        </Link>{" "}
        — pick the band and step — and the{" "}
        <Link href="/pay-rise-calculator" className={linkClass}>
          pay rise calculator
        </Link>{" "}
        shows what the same move is worth after tax on any salary.
      </p>
    </section>
  );
}

export default function NhsBandPage({
  content,
}: {
  content: NhsBandContent;
}) {
  const band = AFC_BANDS[content.bandIndex];
  const facts = buildBandFacts(content.bandIndex);
  const faqs = content.faqs(facts);
  const siblings = NHS_BAND_PAGES.filter((p) => p.slug !== content.slug);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  const webAppJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: `NHS ${band.band} Pay`,
    url: `${AppConfig.siteUrl}${content.slug}`,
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
          NHS {band.band} Pay
        </h1>
        {/* Answer-first intro (40–60 words), then the band's own story.
            Single-point bands (Band 2) get a single-rate lead-in. */}
        <p className={bodyClass}>
          {facts.top.annual > facts.entry.annual ? (
            <>
              {band.band} pays {gbp.format(facts.entry.annual)} a year
              at the entry step and {gbp.format(facts.top.annual)} at
              the top step in 2026/27 — estimated take-home of{" "}
              {gbp.format(facts.entry.result.netMonthly)} to{" "}
              {gbp.format(facts.top.result.netMonthly)} a month after
              NHS pension, Income Tax and National Insurance.{" "}
            </>
          ) : (
            <>
              {band.band} pays {gbp.format(facts.entry.annual)} a year
              at its single pay point in 2026/27 — estimated take-home
              of {gbp.format(facts.entry.result.netMonthly)} a month
              after NHS pension, Income Tax and National Insurance.{" "}
            </>
          )}
          {content.intro}
        </p>
      </section>

      <NhsPayCalculator initialBandIndex={content.bandIndex} />

      <section className="space-y-3">
        <h2 className={h2Class}>
          {band.band} pay points 2026/27, with take-home pay
        </h2>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className={thClass}>Step</th>
                <th className={thClass}>Annual</th>
                <th className={thClass}>Hourly</th>
                <th className={thClass}>Pension</th>
                <th className={thClass}>Est. take-home / month</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {facts.steps.map((s) => (
                <tr key={s.label}>
                  <td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>
                    {s.label} ({s.yearsLabel})
                  </td>
                  <td className={tdClass}>{gbp.format(s.annual)}</td>
                  <td className={tdClass}>{gbp.format(s.hourly)}</td>
                  <td className={tdClass}>{s.pensionRate}%</td>
                  <td className={tdClass}>
                    {gbp.format(s.result.netMonthly)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Source: {AFC_PAY_LABEL} —{" "}
          <a
            href={AFC_SOURCE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-slate-700 dark:hover:text-slate-200"
          >
            nhsemployers.org
          </a>
          . Last verified: {AFC_LAST_VERIFIED}. Full-time basic rates
          for a 37.5-hour week in England; the London High Cost Area
          Supplement is extra, and Scotland, Wales and Northern Ireland
          set their own scales. The take-home estimates use the pension
          tier that applies at each step, the standard tax code and no
          student loan. The full scale for every band is on the{" "}
          <Link href="/nhs-pay-calculator" className={linkClass}>
            NHS pay calculator
          </Link>{" "}
          page.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>Who works in {band.band}?</h2>
        <p className={bodyClass}>{content.whoFor}</p>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>Pay progression in {band.band}</h2>
        <p className={bodyClass}>{content.progression}</p>
        <p className={bodyClass}>
          {facts.top.annual > facts.entry.annual ? (
            <>
              In numbers: entry to top is worth{" "}
              {gbp.format(facts.top.annual - facts.entry.annual)} a
              year in gross pay, and about{" "}
              {gbp.format(
                facts.top.result.netMonthly -
                  facts.entry.result.netMonthly,
              )}{" "}
              a month in estimated take-home pay at full time.
            </>
          ) : (
            <>
              In numbers: there is no step to price — the full-time
              rate is {gbp.format(facts.entry.annual)} however long
              you have been in the band, so the next rise has to come
              from the annual pay award or from {facts.nextBandLabel},
              which starts at{" "}
              {gbp.format(facts.nextBandEntryAnnual ?? 0)}.
            </>
          )}
          {facts.prevBandTopAnnual !== null && (
            <>
              {" "}
              The top of the band below pays{" "}
              {gbp.format(facts.prevBandTopAnnual)}, so stepping into{" "}
              {band.band} at entry is a rise of{" "}
              {gbp.format(facts.entry.annual - facts.prevBandTopAnnual)}{" "}
              a year from there.
            </>
          )}
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>Worked examples</h2>
        <p className={bodyClass}>
          <strong>The entry step, line by line.</strong> A full-time{" "}
          {band.band} on the entry step earns{" "}
          {gbp.format(facts.entry.result.grossAnnual)} a year (
          {gbp.format(facts.entry.result.grossMonthly)} a month). After{" "}
          {gbp.format(facts.entry.result.pensionAnnual)} of pension
          contributions at {facts.entry.pensionRate}%,{" "}
          {gbp.format(facts.entry.result.incomeTax)} of Income Tax and{" "}
          {gbp.format(facts.entry.result.employeeNationalInsurance)} of
          National Insurance, the estimated take-home is{" "}
          {gbp.format(facts.entry.result.netMonthly)} a month. The NHS
          Pension Scheme is a net pay arrangement, so the pension comes
          off before tax is worked out — but National Insurance is still
          charged on the full gross pay.
        </p>
        <p className={bodyClass}>
          <strong>Part time at 30 hours.</strong> The same step at 30
          hours a week (0.8 of full time) pays{" "}
          {gbp.format(facts.partTime30.grossAnnual)} a year, with
          estimated take-home of {gbp.format(facts.partTime30.netMonthly)}{" "}
          a month. The hourly rate never changes —{" "}
          {gbp.format(facts.entry.hourly)} at the entry step — only the
          contracted hours do, and the pension tier follows your actual
          (pro-rata) pay. Leave follows the same pro-rata logic: the{" "}
          <Link href="/nhs-annual-leave-calculator" className={linkClass}>
            NHS annual leave calculator
          </Link>{" "}
          turns your service and hours into your entitlement in days and
          hours.
        </p>
        <p className={bodyClass}>
          <strong>In London.</strong> Inner London staff receive the High
          Cost Area Supplement — 20% of basic pay, minimum{" "}
          {gbp.format(HCAS.inner.min)}, maximum {gbp.format(HCAS.inner.max)}{" "}
          — on top of the figures above. At the {band.band} entry step
          that is {gbp.format(facts.hcasInnerSupplement)}, taking basic
          pay to {gbp.format(facts.hcasInnerTotal)} before tax. Outer
          London pays 15% and the Fringe 5%, each with its own minimum
          and maximum. HCAS is pensionable and taxed like the rest of
          your salary.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2Class}>The other NHS bands</h2>
        <p className={bodyClass}>
          The detailed band guides:{" "}
          {siblings.map((p, i) => (
            <span key={p.slug}>
              <Link href={p.slug} className={linkClass}>
                {AFC_BANDS[p.bandIndex].band} pay
              </Link>
              {i < siblings.length - 1 ? ", " : ""}
            </span>
          ))}{" "}
          — and the senior bands in one place:{" "}
          <Link href="/nhs-band-8a-pay#bands-8b-9" className={linkClass}>
            Band 8b, 8c, 8d and Band 9 pay
          </Link>
          . Every band's pay points are also set out in the full
          table on the{" "}
          <Link href="/nhs-pay-calculator" className={linkClass}>
            NHS pay calculator
          </Link>{" "}
          page, and maternity pay under Agenda for Change is worked out
          by the{" "}
          <Link href="/nhs-maternity-pay-calculator" className={linkClass}>
            NHS maternity pay calculator
          </Link>
          .
        </p>
      </section>

      {content.slug === "/nhs-band-8a-pay" && <SeniorBandsSection />}

      <section className="space-y-4">
        <h2 className={h2Class}>Frequently asked questions</h2>
        <div className="space-y-4">
          {faqs.map((f) => (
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

      <RelatedCalculators href={content.slug} />
      <ShareButtons />
      <ReviewCard />
      <SubscribeBox />
    </div>
  );
}
