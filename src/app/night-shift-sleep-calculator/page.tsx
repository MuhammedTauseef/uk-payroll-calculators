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
  {
    question: "Is 9:30 to 4:30 enough sleep?",
    answer:
      "9:30 to 4:30 is 7 hours, which is enough for most adults if it is consistent and you wake feeling rested. On night shift that usually means 9:30am to 4:30pm after a 7pm to 7am shift. If you wake unrefreshed, extend the window or add a nap rather than borrowing sleep across the block. This is general information, not medical advice.",
  },
  {
    question: "What is the 10 3 2 1 0 rule?",
    answer:
      "The 10 3 2 1 0 rule is: no caffeine 10 hours before bed, no food 3 hours before, no work 2 hours before, no screens 1 hour before, and 0 snoozes when the alarm goes. It was written for people who sleep at night, so night workers have to adapt it honestly around shift end, commute and wind-down time.",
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
          printable plan and nothing to sign up for. If the nights also
          carry a pay premium, check it with our{" "}
          <Link href="/overtime-calculator" className={linkClass}>overtime calculator</Link>{" "}
          once your sleep plan is set.
        </p>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          By Muhammad Tauseef, CEO, PayrollCalc · method and UK examples
          checked 19 December 2026 against HSE shift-work guidance.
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
        <h2 className={h2}>Is 9:30 to 4:30 enough sleep?</h2>
        <p className={p}>
          Yes, for most adults — 9:30 to 4:30 is 7 hours, inside the
          usual 7 to 9 hour range, as long as it is consistent and you
          wake feeling rested. On night shift that normally means
          9:30am to 4:30pm in the daytime, not 9:30pm to 4:30am, which
          would flip your body clock back to days between shifts.
        </p>
        <p className={p}>
          Worked example: on a 7pm to 7am shift with a 45-minute
          commute, you are home at about 7:45am. Sleeping 9:30am to
          4:30pm gives the full 7 hours and leaves the evening free,
          but the start is later than this calculator would choose —
          it puts main sleep about 45 minutes after you get home,
          roughly 8:30am to 3:30pm for the same 7 hours. The later
          9:30am start means more morning light, chores and phone
          calls can eat into the window, so protect it like a shift:
          dark room, phone on Do Not Disturb, and the same anchor time
          every day of the block.
        </p>
        <p className={p}>
          Seven hours is a floor for many people, not a target for
          everyone. If you regularly wake unrefreshed, feel sleepy
          driving home, or need long lie-ins on days off to recover,
          extend the window towards 8 or 8.5 hours or add a nap before
          the next shift instead of borrowing sleep across the block.
          Care workers who are paid to sleep at work are in a different
          position again — check the{" "}
          <Link href="/sleep-in-shift-minimum-wage-checker" className={linkClass}>sleep-in shift minimum wage checker</Link>{" "}
          for the pay side. This is general information, not medical
          advice; if tiredness affects safety, talk to your GP or
          occupational health team.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2}>What is the 10 3 2 1 0 rule?</h2>
        <p className={p}>
          The 10 3 2 1 0 rule is a wind-down checklist: no caffeine
          10 hours before bed, no food 3 hours before, no work 2 hours
          before, no screens 1 hour before, and 0 snoozes when the
          alarm goes. It was written for people who sleep at night, so
          on night shift it only works if you adapt it honestly around
          your shift end and commute instead of copying the clock
          times.
        </p>
        <p className={p}>
          Worked example: a 7pm to 7am shift, home at about 7:45am
          after a 45-minute commute, main sleep 8:30am to 3:30pm.
          Counting back from 8:30am, the rule would mean last caffeine
          at 10:30pm the night before, last food at 5:30am, no work
          from 6:30am, screens off from 7:30am, and up at 3:30pm with
          no snooze. Two parts clash with real nights: you are still
          at work at 6:30am, and a 10-hour caffeine cut-off is stricter
          than the 6-hour cut-off this calculator uses (about 2:30am
          for an 8:30am sleep). The honest night-shift version is:
          caffeine in the first half of the shift only, a light meal
          early in the shift rather than a heavy one near the end, a
          short wind-down when you get home instead of chores, dim
          screens during that wind-down, and one alarm you actually
          get up to. If your daytime sleep is broken, moving caffeine
          earlier towards the full 10 hours is the first lever to try
          for a full block of nights.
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

      
      <section className="space-y-3">
        <h2 className={h2}>How this calculator works out your sleep plan</h2>
        <p className={p}>
          The method is open, so you can check every time by hand. Your
          main sleep starts 45 minutes after you get home: shift end,
          plus your commute, plus a short wind-down for food, a shower
          and changing out of work clothes. It never starts before you
          arrive home — a fault we found in a competing UK tool, where
          the wind-down began while the shift was still running. The
          main sleep then runs for the total you selected, or for that
          total minus a 90-minute nap in split mode, or as a fixed
          4-hour anchor block with the rest as a top-up. The nap ends
          one hour before you leave home, so grogginess clears before
          you travel. Last caffeine is set 6 hours before the main
          sleep starts. The first night uses a normal night of sleep
          plus an afternoon nap; the last night uses a short morning
          sleep of about 3.5 hours, daylight, and a normal evening
          bedtime. Days off use a compromise window that overlaps your
          work-day sleep, because that overlap is what makes the next
          block of nights start from a steadier body clock.
        </p>
        <ul className="max-w-2xl list-disc space-y-1 pl-5 text-base leading-relaxed text-slate-700 dark:text-slate-300">
          <li>Main sleep start = shift end + commute + 45-minute wind-down.</li>
          <li>Nap ends 60 minutes before you leave home for the next shift.</li>
          <li>Last caffeine = 6 hours before the main sleep starts.</li>
          <li>First night = normal sleep the night before + 90-minute afternoon nap.</li>
          <li>Last night = about 3.5 hours of morning sleep, then daylight and a 10:30pm bedtime.</li>
          <li>Days off = compromise sleep about 3am to 12pm, keeping an anchor overlap.</li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className={h2}>One main sleep, split sleep or anchor sleep: which fits you?</h2>
        <p className={p}>
          All three patterns can reach the same total. The right one is
          the one your household, commute and rota can repeat. One main
          sleep is simplest and suits permanent nights and quiet homes.
          Split sleep suits parents and anyone whose daytime sleep
          breaks after five or six hours: sleep after the shift, be
          awake for the school run and family time, then take the long
          nap before work. Anchor sleep suits rotating rotas and days
          off that must look partly normal: the same 4 hours are asleep
          every day, and the rest moves around them.
        </p>
        <div className="overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
          <table className="w-full text-left text-sm table-stack">
            <thead><tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
              <th className="px-4 py-2 font-semibold text-slate-700 dark:text-slate-300">Pattern</th>
              <th className="px-4 py-2 font-semibold text-slate-700 dark:text-slate-300">11pm to 7am example</th>
              <th className="px-4 py-2 font-semibold text-slate-700 dark:text-slate-300">Best for</th>
              <th className="px-4 py-2 font-semibold text-slate-700 dark:text-slate-300">Watch out for</th>
            </tr></thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              <tr><td className="px-4 py-2 font-semibold text-slate-900 dark:text-slate-50">One main sleep</td><td className="px-4 py-2">8:15am to 4:15pm</td><td className="px-4 py-2">Permanent nights, quiet home</td><td className="px-4 py-2">Family time squeezed into the evening</td></tr>
              <tr><td className="px-4 py-2 font-semibold text-slate-900 dark:text-slate-50">Split sleep</td><td className="px-4 py-2">8:15am to 2:45pm + 8:15pm to 9:45pm nap</td><td className="px-4 py-2">Childcare, school run, broken daytime sleep</td><td className="px-4 py-2">Nap must be protected like a shift</td></tr>
              <tr><td className="px-4 py-2 font-semibold text-slate-900 dark:text-slate-50">Anchor sleep</td><td className="px-4 py-2">8:15am to 12:15pm fixed + top-up before work</td><td className="px-4 py-2">Rotating rotas, normal-looking days off</td><td className="px-4 py-2">Top-up is easy to skip and then the total falls short</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className={h2}>A full week on 4 on, 4 off: worked example</h2>
        <p className={p}>
          Take a warehouse rota of four 7pm to 7am nights, then four
          days off, with a 30-minute commute. The night before the
          block, sleep normally. On day one, nap about 3:30pm to 5pm,
          leave at about 6:15pm, and keep caffeine to the first half
          of the shift. After nights one to three, sleep about 8:15am
          to 3:15pm and nap again before leaving. After the fourth
          night, sleep only about 8:15am to 11:45am, get outside in
          daylight, eat at normal times, and go to bed at about
          10:30pm. On the remaining days off, sleep about 3am to 12pm:
          late enough to keep the anchor overlap, early enough to have
          evenings with family. The day before the next block, keep
          that late sleep and repeat the afternoon nap. Select 4 on,
          4 off in the calculator and the 7-day table prints this
          shape with your own times.
        </p>
        <p className={p}>
          Three 12-hour NHS-style nights work the same way with one
          fewer repeat: first-night nap, two full daytime sleeps, then
          the short flip sleep after the third morning. The mistake to
          avoid is treating the morning after the last night as a full
          sleep day and then wondering why the first day off feels
          lost and the next block starts badly.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2}>Childcare, family time and a partner on days</h2>
        <p className={p}>
          Most sleep plans fail at home, not at work. If children need
          you at 3pm, a main sleep ending at 4:15pm will be broken
          every day, and a broken plan is worse than a split plan you
          can keep. Enter the time you must be awake in the calculator:
          if it falls inside the main window, the plan tells you to
          switch to split sleep. Agree the sleep hours with your
          partner or housemates, put a sign on the door, silence the
          phone, and treat callers, deliveries and chores as things
          that wait until you wake. Keep one shared meal or family
          window in the evening where you can; night workers who see
          nobody at home tend to steal the time back from sleep.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2}>Light, food and caffeine across the shift</h2>
        <p className={p}>
          Use bright light in the first half of the shift and dimmer
          light later where your workplace allows it. On the way home,
          reduce bright morning light if you are not driving; if you
          are driving, safety comes first and sunglasses must not
          reduce your vision. Eat your main meal before the shift or
          early in it, keep later food light, and do not go to bed
          hungry or after a heavy meal. Keep caffeine early: this
          calculator sets the cut-off 6 hours before your main sleep,
          which for most night shifts means the first half of the
          shift only. Energy drinks count as caffeine. Alcohol may
          feel like it helps you drop off, but it lowers sleep quality
          and is a poor trade before another night.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2}>Making daytime sleep actually happen</h2>
        <ul className="max-w-2xl list-disc space-y-1 pl-5 text-base leading-relaxed text-slate-700 dark:text-slate-300">
          <li>Blackout curtains or blinds, eye mask if light still gets in.</li>
          <li>Cool, quiet room; earplugs or steady background sound for traffic and neighbours.</li>
          <li>Phone on Do Not Disturb, with only true emergencies allowed through.</li>
          <li>Same wind-down every morning: light snack if hungry, shower, dark room, bed.</li>
          <li>Tell family and housemates the exact hours and ask them to guard them.</li>
          <li>If you wake after a few hours, stay in the dark and rest rather than starting chores.</li>
        </ul>
        <p className={p}>
          The Health and Safety Executive publishes practical hints
          for shift workers covering sleep schedules, the sleep
          environment, diet and driving; see{" "}
          <a href="https://www.hse.gov.uk/Humanfactors/topics/shift-workers.htm" className={linkClass} target="_blank" rel="noreferrer">
            HSE hints and tips for shift-workers
          </a>
          . Our timings follow the same plain principles: a short
          sleep before the first night, a short sleep when coming off
          nights, and a regular window in between.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2}>Driving home after nights</h2>
        <p className={p}>
          The journey home is part of the plan, not an afterthought.
          If you feel sleepy, do not drive on willpower: take a short
          nap first, use public transport or a taxi, or get a lift.
          A longer commute also changes the sleep maths, because every
          extra 30 minutes travelling is 30 minutes later into bed and
          30 minutes earlier out of it. Enter the real door-to-door
          time in the calculator, including parking and walking, not
          the optimistic version.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2}>Common mistakes that wreck a night shift sleep schedule</h2>
        <ul className="max-w-2xl list-disc space-y-1 pl-5 text-base leading-relaxed text-slate-700 dark:text-slate-300">
          <li>Staying up all day before the first night to get tired.</li>
          <li>Doing chores, shopping and appointments before the main sleep.</li>
          <li>Caffeine in the second half of the shift, then blaming the bedroom.</li>
          <li>Flipping fully to days on every day off, then flipping back.</li>
          <li>Sleeping the full daytime block after the last night.</li>
          <li>Counting 4 hours as the whole total instead of an anchor plus top-up.</li>
          <li>Copying someone else&apos;s times without your commute and rota.</li>
        </ul>
        <p className={p}>
          If two or three of these sound familiar, change one at a
          time for a full block of nights and judge it on the whole
          block, not on one morning. Sleep after nights is usually
          lighter than night sleep, so the plan protects the total
          with naps and steady timing rather than promising perfect
          sleep every day.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className={h2}>When to get help with night shift sleep</h2>
        <p className={p}>
          Get advice if you regularly cannot sleep in the day, fall
          asleep at work or while driving, snore heavily with pauses
          in breathing, or feel low or unsafe because of tiredness.
          Start with your GP or occupational health team, and ask your
          employer about the free health assessment UK night workers
          can request. A calculator can plan the hours; it cannot
          diagnose a sleep disorder or replace medical advice. If
          tiredness is affecting safety at work, raise it with your
          manager or safety representative as well — fatigue is a
          workplace risk, not a personal failing.
        </p>
        <p className={p}>
          Next, put the money side beside the sleep side: check what
          the nights pay with our{" "}
          <Link href="/overtime-calculator" className={linkClass}>overtime calculator</Link>,
          then save or print the plan above and keep it where the
          household can see it.
        </p>
      </section>


      <section className="space-y-3">
        <h2 className={h2}>Does age change how much sleep night workers need?</h2>
        <p className={p}>
          The total changes less with age than most people expect.
          Younger adults often need the upper end of the 7 to 9 hour
          range, and many older workers find daytime sleep lighter and
          more broken, which makes the nap and the anchor overlap more
          important, not less. Use the sleep-hours selector honestly:
          if you wake unrefreshed on 7 hours, plan 8 or 8.5 for a full
          block and compare how you feel at the end of it. What does
          not work at any age is borrowing from sleep every night and
          repaying it in one long lie-in, because the next block starts
          before the debt is cleared. If you use a sleep app, treat its
          stages as rough feedback and judge the plan by how alert you
          feel at work, on the drive home and on days off. This
          calculator is free in the browser, needs no account, and the
          Save image, Save PDF and print options put the plan on your
          phone or fridge where the household can follow it with you.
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
