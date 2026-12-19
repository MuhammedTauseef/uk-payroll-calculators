import type { Metadata } from "next";
import { pageMetadata } from "@/utils/metadata";
import Link from "next/link";
import NightShiftSleepCalculator from "@/components/NightShiftSleepCalculator";
import { AppConfig } from "@/utils/AppConfig";
import SubscribeBox from "@/components/SubscribeBox";
import ReviewCard from "@/components/ReviewCard";
import ShareButtons from "@/components/ShareButtons";
import RelatedCalculators from "@/components/RelatedCalculators";

export const metadata: Metadata = pageMetadata(
  "/night-shift-sleep-calculator",
  "Night Shift Sleep Calculator UK 2026/27 — Rota Sleep Plan",
  "Free UK night shift sleep calculator: enter your shift, rota and commute for a full plan — first night, main sleep, nap, caffeine cut-off, last-night flip and days off.",
);

const linkClass =
  "font-semibold text-brand-700 dark:text-brand-300 underline decoration-brand-300 underline-offset-2 hover:text-brand-800 dark:hover:text-brand-300";
const h2 = "text-xl font-semibold text-slate-900 dark:text-slate-50";
const p = "max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300";

const FAQS: { question: string; answer: string }[] = [
  {
    question: "How much should I sleep if I work night shift?",
    answer:
      "Plan for the same total as a day worker: about 7 to 9 hours in every 24 hours, in one main sleep or a main sleep plus a nap. The calculator above builds that total around your shift, commute and rota instead of giving one fixed bedtime.",
  },
  {
    question: "If I work 11pm to 7am, when should I sleep?",
    answer:
      "With a 30-minute commute, you are home at about 7:30am. After a short wind-down, a main sleep of about 8:15am to 4:15pm gives 8 hours, with an optional short nap in the evening and last caffeine at about 2:15am. Enter your own commute above and the times move with it.",
  },
  {
    question: "How do you sleep 8 hours on night shift?",
    answer:
      "Protect one window and start it soon after you get home, before morning light and chores push you awake. On 11pm to 7am that is roughly 8:15am to 4:15pm. If family or childcare breaks that window, split it: about 6.5 hours after the shift plus a 90-minute nap before work still totals 8 hours.",
  },
  {
    question: "Is 4 hours of sleep enough for a night shift?",
    answer:
      "No, not as your regular total. Four hours can be the fixed anchor block in an anchor-sleep pattern, but it needs a top-up sleep before the shift to reach a full total. Sleeping only 4 hours in 24 hours, night after night, leaves most people short of sleep.",
  },
  {
    question: "What is the best sleep schedule for a 12-hour night shift, 7pm to 7am?",
    answer:
      "With a 30-minute commute: home about 7:30am, main sleep about 8:15am to 3:15pm (7 hours), then a nap before leaving for the next shift, and last caffeine at about 2:15am. On the first night, sleep normally the night before and nap in the afternoon; after the last night, take a short morning sleep and go to bed at a normal evening time.",
  },
  {
    question: "Should I keep the same sleep schedule on days off?",
    answer:
      "As close as you can. Flipping fully back to days on every day off, then back to nights, is the pattern that makes each block feel like the first. A compromise — sleep about 3am to 12pm on days off — keeps part of your work-day window while still giving you evenings with family.",
  },
  {
    question: "When should I stop caffeine on night shift?",
    answer:
      "A practical rule used by this calculator is 6 hours before your main sleep. For an 8:15am main sleep after 11pm to 7am, that means last caffeine at about 2:15am — early in the shift, not on the way home.",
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
  name: "Night Shift Sleep Calculator UK",
  url: `${AppConfig.siteUrl}/night-shift-sleep-calculator`,
  applicationCategory: "HealthApplication",
  operatingSystem: "Any",
  browserRequirements: "Requires JavaScript",
  offers: { "@type": "Offer", price: "0", priceCurrency: "GBP" },
  publisher: { "@type": "Organization", name: AppConfig.name, url: AppConfig.siteUrl },
};

const EXAMPLES = [
  ["11pm to 7am (8-hour nights)", "8:15am to 4:15pm", "Evening nap optional", "2:15am"],
  ["7pm to 7am (12-hour, NHS-style)", "8:15am to 3:15pm", "Nap before next shift", "2:15am"],
  ["10pm to 6am", "7:15am to 3:15pm", "Evening nap optional", "1:15am"],
  ["7pm to 3am", "4:15am to 12:15pm", "Short nap before shift if needed", "10:15pm"],
];

export default function NightShiftSleepCalculatorPage() {
  return (
    <div className="space-y-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppJsonLd) }} />

      <section className="space-y-3">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-4xl">
          Night Shift Sleep Calculator UK
        </h1>
        <p className={p}>
          Enter your shift, rota and commute and get a full sleep plan:
          the first night, your main sleep after every shift, nap and
          caffeine times, the last-night flip back to days, and what to
          do on days off. Built for UK rotas — permanent nights,
          4 on 4 off, and 7pm to 7am shifts included. Free, with a
          printable plan and nothing to sign up for.
        </p>
      </section>

      <NightShiftSleepCalculator />

      <section className="space-y-3">
        <h2 className={h2}>How much should I sleep if I work night shift?</h2>
        <p className={p}>
          About 7 to 9 hours in every 24 hours — the same total a day
          worker needs, just placed differently. It can be one main
          sleep, a main sleep plus a nap, or a fixed anchor block plus
          a top-up. What matters is the total across the day and keeping
          the window steady across a block of nights, not hitting one
          magic bedtime. Use the sleep-hours selector above to build
          the plan around the total you actually need.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2}>If I work 11pm to 7am, when should I sleep?</h2>
        <p className={p}>
          Go to bed soon after you get home. With a 30-minute commute
          you are home at about 7:30am; after a short wind-down, sleep
          about 8:15am to 4:15pm for 8 hours. That leaves the evening
          for family, food and daylight, an optional short nap before
          work, and last caffeine at about 2:15am. Staying up all
          morning for chores first is the common trap: the longer you
          stay up, the harder daytime sleep usually becomes.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
                <th className="px-4 py-2 font-semibold text-slate-700 dark:text-slate-300">UK shift (30-min commute)</th>
                <th className="px-4 py-2 font-semibold text-slate-700 dark:text-slate-300">Main sleep</th>
                <th className="px-4 py-2 font-semibold text-slate-700 dark:text-slate-300">Nap</th>
                <th className="px-4 py-2 font-semibold text-slate-700 dark:text-slate-300">Last caffeine</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {EXAMPLES.map((row) => (
                <tr key={row[0]}>
                  <td className="px-4 py-2 font-semibold text-slate-900 dark:text-slate-50">{row[0]}</td>
                  <td className="px-4 py-2">{row[1]}</td>
                  <td className="px-4 py-2">{row[2]}</td>
                  <td className="px-4 py-2">{row[3]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={p}>
          These examples assume a 30-minute commute and a 45-minute
          wind-down after getting home. A longer commute moves every
          time later — which is why the calculator asks for yours
          instead of printing one fixed answer.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2}>How do you sleep 8 hours on night shift?</h2>
        <p className={p}>
          Protect the window like a shift: same start time after every
          night, dark and quiet room, phone on silent, and family told
          the hours. If one block will not survive childcare or the
          school run, split it — about 6.5 hours after the shift, awake
          for family time, then a 90-minute nap ending an hour before
          you leave. The total is still 8 hours. The calculator checks
          your family time against the main window and tells you when
          split sleep fits better.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2}>What should I do before my first night shift?</h2>
        <p className={p}>
          Sleep normally the night before, then take a long afternoon
          nap ending about two hours before your shift starts — for
          7pm to 7am, roughly 3:30pm to 5pm. Do not stay up all day to
          &ldquo;make yourself tired&rdquo;: you start the block already
          short of sleep, and the first morning sleep rarely repays it.
          The 7-day plan above puts the first night, middle nights and
          last night side by side so the whole block is planned, not
          just tonight.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2}>How do I flip back after my last night shift?</h2>
        <p className={p}>
          Take a short sleep after the last shift — about 3.5 hours,
          for example 8:15am to 11:45am after an 11pm to 7am finish —
          then get daylight, stay active, and go to bed at a normal
          evening time, about 10:30pm. Sleeping the full daytime block
          after the last night keeps you nocturnal into your days off;
          sleeping not at all makes the evening a write-off and the
          drive home risky. If you feel too tired to drive, nap first
          or get a lift.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2}>What is the best sleep schedule for 4 on, 4 off?</h2>
        <p className={p}>
          Keep the same main sleep after all four nights, use the
          short-sleep flip after the fourth, then hold a compromise on
          days off — about 3am to 12pm — instead of flipping fully to
          days. That overlap with your work-day window is the anchor
          that makes the next block start easier. Permanent-night
          workers can go further and keep the same window every day,
          days off included; choose permanent nights in the calculator
          and the 7-day plan shows that pattern.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2}>Is 4 hours of sleep enough for a night shift?</h2>
        <p className={p}>
          Not on its own. Four hours works as the fixed anchor block —
          the same 4 hours asleep every day, work days and days off —
          with a top-up sleep before the shift bringing the total to
          7 to 9 hours. Anchor sleep suits people whose days off must
          look partly normal. Choose anchor sleep above and the plan
          shows the fixed block and the top-up separately.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2}>Night shift pay, hours and rest: the money side</h2>
        <p className={p}>
          Sleep is only half of night work. If your nights are paid at
          an enhanced rate, check the premium with our{" "}
          <Link href="/overtime-calculator" className={linkClass}>overtime calculator</Link>{" "}
          and your hourly rate with the{" "}
          <Link href="/hourly-rate-converter" className={linkClass}>hourly rate converter</Link>.
          NHS staff can check band pay on the{" "}
          <Link href="/nhs-pay-calculator" className={linkClass}>NHS pay calculator</Link>{" "}
          and leave on the{" "}
          <Link href="/nhs-annual-leave-calculator" className={linkClass}>NHS annual leave calculator</Link>.
          Care workers paid a flat rate to sleep at work should check
          the{" "}
          <Link href="/sleep-in-shift-minimum-wage-checker" className={linkClass}>sleep-in shift minimum wage checker</Link>{" "}
          — a different question from sleeping between shifts. For
          general leave entitlement, see the{" "}
          <Link href="/annual-leave-calculator" className={linkClass}>annual leave calculator</Link>.
        </p>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          This page is general planning guidance, not medical advice.
          If you cannot sleep, feel unsafe at work or driving, or have
          a health condition or take regular medication, talk to your
          GP or occupational health team. UK night workers can ask
          their employer about a free health assessment.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className={h2}>Frequently asked questions</h2>
        <div className="space-y-4">
          {FAQS.map((f) => (
            <div key={f.question} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm">
              <h3 className="text-base font-semibold text-slate-900 dark:text-slate-50">{f.question}</h3>
              <p className="mt-1 max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">{f.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <RelatedCalculators href="/night-shift-sleep-calculator" />
      <ShareButtons />
      <ReviewCard />
      <SubscribeBox />
    </div>
  );
}
