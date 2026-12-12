import type { Metadata } from "next";
import { pageMetadata } from "@/utils/metadata";
import Link from "next/link";
import TimeDifferenceCalculator from "@/components/TimeDifferenceCalculator";
import { AppConfig } from "@/utils/AppConfig";
import SubscribeBox from "@/components/SubscribeBox";
import ReviewCard from "@/components/ReviewCard";
import ShareButtons from "@/components/ShareButtons";
import RelatedCalculators from "@/components/RelatedCalculators";

export const metadata: Metadata = pageMetadata(
  "/convert-time-difference",
  "Convert Time Difference — Two Cities, Shift Hours & Pay",
  "Convert a time between two cities with daylight saving handled for your exact date, then turn a shift into paid hours and pay. London, New York and worldwide.",
);

const bodyClass =
  "max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300";
const linkClass =
  "font-semibold text-brand-700 dark:text-brand-300 underline decoration-brand-300 underline-offset-2 hover:text-brand-800 dark:hover:text-brand-300";
const tableWrapClass =
  "overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm";
const thClass = "px-4 py-2 font-semibold text-slate-700 dark:text-slate-300";
const tdClass = "px-4 py-2";

const FAQS: { question: string; answer: string }[] = [
  {
    question: "How many hours ahead is London from New York?",
    answer:
      "Five hours for most of the year, in both winter (GMT against EST) and summer (BST against EDT). For roughly three weeks in March, after the US springs forward on the second Sunday but before the UK does on the last Sunday, and for about a week around the end of October, the gap is four hours. In 2026 those windows were 8–29 March and 25 October–1 November.",
  },
  {
    question: "What is 2:00 pm in London in New York time?",
    answer:
      "Usually 9:00 am the same day. During the March and late-October windows when the gap is four hours, 2:00 pm in London is 10:00 am in New York. Pick the exact date in the converter and it applies the right offset for that day.",
  },
  {
    question: "When do the clocks change in the UK?",
    answer:
      "Forward one hour at 1:00 am on the last Sunday in March, starting British Summer Time, and back one hour at 2:00 am on the last Sunday in October, returning to Greenwich Mean Time. In 2026 that was 29 March and 25 October. GOV.UK publishes the dates.",
  },
  {
    question: "When does daylight saving start and end in the US?",
    answer:
      "It starts on the second Sunday in March and ends on the first Sunday in November, at 2:00 am local time — in 2026, 8 March and 1 November. Most of Arizona and Hawaii do not observe it, which is why the converter asks for a city rather than a state or abbreviation.",
  },
  {
    question: "How do I convert a shift into paid hours?",
    answer:
      "Count from start to finish, adding 24 hours if the shift crosses midnight, subtract unpaid breaks, then divide the minutes by 60 for decimal hours. A 22:00–06:00 shift with a 45-minute break is 8 hours less 0.75, which is 7.25 paid hours. Multiply by your hourly rate for gross pay.",
  },
  {
    question: "Why is 7 hours 30 minutes not 7.30 hours?",
    answer:
      "Because minutes are sixtieths, not hundredths. Thirty minutes is half an hour, so 7 hours 30 minutes is 7.5 decimal hours. Writing 7.30 and multiplying by an hourly rate underpays by 0.2 hours — twelve minutes — on every shift.",
  },
  {
    question: "What happens to a night shift when the clocks change?",
    answer:
      "On the spring-forward night an hour disappears, so a 22:00–06:00 UK shift contains 7 real hours; on the fall-back night an hour repeats, so it contains 9. Whether you are paid the real hours or the rostered hours depends on your contract, but this tool shows you the real elapsed time and flags the night so you can check.",
  },
  {
    question: "Why does the time difference to India include 30 minutes?",
    answer:
      "India keeps UTC+5:30 all year and does not change its clocks, so London is 5 hours 30 minutes behind Delhi in winter and 4 hours 30 minutes behind in summer. A few countries use half-hour or 45-minute offsets permanently, so differences are shown in hours and minutes.",
  },
  {
    question: "Does this converter work for past and future dates?",
    answer:
      "Yes. It uses the IANA time-zone database built into your browser, which records each place's offsets and clock-change rules by date, so a meeting next spring is converted with next spring's offsets, not today's. If a government changes its rules, updated browsers pick up the new rule.",
  },
  {
    question: "What is the best time for a London–New York call?",
    answer:
      "The shared 9-to-5 window is 2:00 pm–5:00 pm London time, which is 9:00 am–12:00 noon in New York. The middle, 3:00 pm London / 10:00 am New York, suits most people. During the four-hour-gap weeks the same London times land an hour later in New York, so recheck recurring calls in March and October.",
  },
  {
    question: "How do I convert a time from one time zone to another?",
    answer:
      "Go via UTC: subtract the first place's UTC offset for that date, then add the second place's offset. For example, 2:00 pm in London in winter is GMT (UTC+0), so it is 14:00 UTC, and New York at UTC−5 is 9:00 am. Always use the date as well as the time, because daylight saving changes the offsets.",
  },
  {
    question: "How do I calculate the difference between two times?",
    answer:
      "Subtract the start time from the finish time, borrowing 60 minutes when the finish minutes are smaller than the start minutes — 09:20 to 17:05 is 7 hours 45 minutes. If the finish is on the next day, add 24 hours before subtracting. Divide the total minutes by 60 if you need the answer in decimal hours.",
  },
  {
    question: "Is UTC the same as GMT, and is it the same as UK time?",
    answer:
      "UTC and GMT share the same offset, UTC+0, so their clocks agree while the UK is on GMT in winter. They are not the same thing, though: UTC is the global reference standard, while GMT is the name of the UK's winter time zone. In summer the UK is on British Summer Time (BST, UTC+1) from the last Sunday in March to the last Sunday in October, so UK time is then one hour ahead of UTC and GMT.",
  },
  {
    question: "How do I convert UTC to local time?",
    answer:
      "Add the local UTC offset that is in force on that date. So 14:00 UTC is 2:00 pm in London in winter (GMT, UTC+0), 3:00 pm in London in summer (BST, UTC+1), and 9:00 am in New York in winter (UTC−5). If adding or subtracting the offset crosses midnight, the local date moves a day as well.",
  },
  {
    question: "How do I calculate the time difference between two countries?",
    answer:
      "Pick a city in each country rather than the country alone, because large countries such as the USA span several time zones and daylight saving rules differ by place. Then compare the two cities' UTC offsets on your date: the larger offset is ahead, and the gap between the offsets is the time difference. London (UTC+0 in winter, UTC+1 in summer) against Delhi (UTC+5:30 all year) puts Delhi 5 hours 30 minutes ahead in winter and 4 hours 30 minutes ahead in summer.",
  },
  {
    question: "How do I subtract a time difference?",
    answer:
      "To find the gap itself, subtract one place's UTC offset from the other's: BST (UTC+1) minus EDT (UTC−4) is 5 hours, with London ahead. To move a clock time backwards by a difference, subtract the hours and minutes, borrowing 60 minutes if needed, and if the result crosses midnight add 24 hours and step back to the previous day.",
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
  name: "Convert Time Difference",
  url: `${AppConfig.siteUrl}/convert-time-difference`,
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

export default function TimeDifferenceCalculatorPage() {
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
          Convert Time Difference
        </h1>
        {/* Answer-first intro. */}
        <p className={bodyClass}>
          Pick two places, a date and a time, and this converter shows what that moment is called in the other place, how many hours apart the two clocks are on that date, and whether it is the same day, the next day or the day before there. London is normally 5 hours ahead of New York, so 2:00 pm in London is 9:00 am in New York — but for a few weeks each spring and autumn the gap is only 4 hours, because the UK and the US change their clocks on different dates. The date you pick decides which gap applies, which is why this tool asks for a date and not just a time. It also converts a shift — start, finish and unpaid break — into paid hours and gross pay, because in the UK the time difference people most often need to convert is the one on their own rota.
        </p>
        <p className={bodyClass}>
          PayrollCalc — UK Payroll Calculators — is a free library of UK pay, tax and pension calculators published by Muhammad Tauseef. Converting a time difference belongs here twice over: rotas are increasingly written in another city’s time, and every shift still has to become paid hours and gross pay at the end of the week.
        </p>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          By Muhammad Tauseef, CEO, PayrollCalc · figures checked 12
          December 2026 against GOV.UK clock-change rules and the IANA time-zone database.
        </p>
        <p className="max-w-2xl rounded-xl bg-slate-100 dark:bg-slate-800 px-4 py-3 font-mono text-sm text-slate-800 dark:text-slate-100">
          Local time in B = local time in A − offset(A, date) + offset(B, date) · paid hours = (elapsed minutes − break) ÷ 60
        </p>
      </section>

      <TimeDifferenceCalculator />

      <p className="max-w-2xl text-sm leading-relaxed text-slate-500 dark:text-slate-400">
        No email, no sign-up: this calculator runs entirely in your
        browser, and nothing you type leaves this page.
      </p>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          What "convert time difference" actually means
        </h2>
        <p className={bodyClass}>People type this phrase for three slightly different jobs, and this page does all three. The first is converting a moment: it is 2:00 pm in London, what time is it in New York? The second is finding the difference itself: how many hours apart are London and New York, and who is ahead? The third is converting a stretch of time: a shift that starts at 22:00 and finishes at 06:00 with a 45-minute unpaid break is how many paid hours, and what is that worth at my hourly rate? The first two jobs depend on the date, because clocks move. The third depends on whether the stretch crosses midnight or a clock change. A converter that ignores the date, or that subtracts clock faces without asking whether the night contained a clock change, will be wrong a few weeks a year — usually in the weeks when a rota, a flight or a recurring meeting is being set up, which is when being wrong costs the most.</p>
        <p className={bodyClass}>Every place on Earth keeps civil time as an offset from Coordinated Universal Time, UTC. London is UTC+0 in winter, when it is on Greenwich Mean Time, and UTC+1 in summer, on British Summer Time. New York is UTC−5 in winter (Eastern Standard Time) and UTC−4 in summer (Eastern Daylight Time). Paris and Berlin are UTC+1 in winter and UTC+2 in summer. India is UTC+5:30 all year and never changes its clocks; Pakistan is UTC+5 all year; Dubai is UTC+4 all year; Tokyo is UTC+9 all year. To convert, you take the offset of the first place away to reach UTC, then add the offset of the second place. The whole skill is using the offsets that are in force on the date in question, because daylight saving moves them, and different countries move them on different dates.</p>
      </section>
      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Why London and New York are sometimes 4 hours apart, not 5
        </h2>
        <p className={bodyClass}>For most of the year London is 5 hours ahead of New York. In winter that is GMT (UTC+0) against EST (UTC−5): a difference of 5. In summer it is BST (UTC+1) against EDT (UTC−4): also a difference of 5. Both cities move their clocks, so the gap survives the move — except during the short windows when one has moved and the other has not. The United States springs forward on the second Sunday in March and falls back on the first Sunday in November. The UK, like the EU, springs forward on the last Sunday in March and falls back on the last Sunday in October. So for roughly three weeks each March, America is already on daylight time while Britain is still on standard time, and the gap narrows to 4 hours. For about one week around the end of October, Britain has fallen back while America has not, and the gap is again 4 hours.</p>
        <p className={bodyClass}>In 2026 the exact dates are these. US daylight saving began on Sunday 8 March 2026 and ended on Sunday 1 November 2026. British Summer Time began on Sunday 29 March 2026, when clocks went forward at 1:00 am to 2:00 am, and ended on Sunday 25 October 2026, when clocks went back at 2:00 am to 1:00 am. Those are the official rules: GOV.UK states that UK clocks go forward one hour at 1:00 am on the last Sunday in March and back one hour at 2:00 am on the last Sunday in October, and the US rule, second Sunday in March to first Sunday in November at 2:00 am local time, is the federal standard recorded by NIST. Between 8 and 29 March 2026, and again between 25 October and 1 November 2026, London was 4 hours ahead of New York, not 5. A weekly call set for 2:00 pm London time lands at 9:00 am in New York for most of the year, but at 10:00 am during those windows — and if the call was booked as "9:00 am New York" in a calendar that stores it in New York time, it is the London side that moves, to 1:00 pm. Recurring meetings do not drift by accident; they drift because somebody fixed the time in one city and the other city's offset changed underneath it.</p>
      </section>
      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Worked example: a London–New York shift, in winter, in the gap weeks, and in summer
        </h2>
        <p className={bodyClass}>Suppose you work from the UK for a US client whose rota is written in New York time, and your shift is 9:00 am to 5:00 pm New York time. On 15 January 2026, New York is on EST (UTC−5) and London is on GMT (UTC+0), so 9:00 am in New York is 14:00 UTC and therefore <strong className="font-semibold text-slate-900 dark:text-slate-50">2:00 pm in London</strong>, and your shift runs 2:00 pm to 10:00 pm London time — eight hours, finishing late evening. On 15 March 2026, the picture has changed without either rota changing: the US sprang forward on 8 March, so New York is on EDT (UTC−4), while London is still on GMT until 29 March. Now 9:00 am in New York is 13:00 UTC, which is <strong className="font-semibold text-slate-900 dark:text-slate-50">1:00 pm in London</strong>, and the same shift runs 1:00 pm to 9:00 pm your time. For three weeks you start and finish an hour earlier, which matters for childcare, trains and any second commitment booked against the usual pattern. On 15 April 2026, London is on BST (UTC+1) and New York on EDT (UTC−4), the gap is back to 5 hours, and 9:00 am New York is <strong className="font-semibold text-slate-900 dark:text-slate-50">2:00 pm London</strong> again, as it stays through the summer, including 15 July. On 2 November 2026, after both countries have fallen back (UK on 25 October, US on 1 November), it is 2:00 pm London once more. The shift never changed; the clocks around it did, twice, and a converter without a date field would have told you "2:00 pm" on every one of those days and been wrong for the three weeks in March when you most needed warning.</p>
        <p className={bodyClass}>The pay side of the same shift is simpler, and it is where decimal hours catch people out. Eight hours with a 30-minute unpaid break is 7.5 paid hours, not 7.30 — minutes are sixtieths of an hour, so 30 minutes is 0.5. At £12.50 an hour that is 7.5 × £12.50 = <strong className="font-semibold text-slate-900 dark:text-slate-50">£93.75</strong> gross for the shift. A full-time week of five such shifts is 37.5 paid hours; at £14.00 an hour that is 37.5 × £14.00 = <strong className="font-semibold text-slate-900 dark:text-slate-50">£525.00</strong> gross per week before tax, National Insurance and pension. If your contract pays overtime after 37.5 hours at time-and-a-half, the tool separates the standard hours from the overtime hours so you can see which part of the total is which, rather than blending them into one number you cannot check against a payslip.</p>
      </section>
      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Converting a shift that crosses midnight — and the two nights a year it crosses a clock change
        </h2>
        <p className={bodyClass}>Night shifts break naive subtraction. A shift from 22:00 to 06:00 is not minus 16 hours; it crosses midnight, so it is 8 hours, and with a 45-minute unpaid break it is 7.25 paid hours. At £13.50 an hour that is 7.25 × £13.50 = <strong className="font-semibold text-slate-900 dark:text-slate-50">£97.88</strong> gross (7.25 × 13.5 = 97.875, rounded to the nearest penny). Writing 7 hours 15 minutes as "7.15 hours" and multiplying would give £96.53, underpaying by £1.35 on one shift; repeated across a month of nights, that small notation slip becomes real money, which is why the tool always shows paid time in both hours-and-minutes and decimal hours side by side.</p>
        <p className={bodyClass}>Twice a year a UK night shift also crosses a clock change, and then even the careful answer changes. On the night of Saturday 28 to Sunday 29 March 2026, clocks jump from 1:00 am to 2:00 am, so the hour between 1 and 2 does not exist. A 22:00–06:00 shift that night contains only <strong className="font-semibold text-slate-900 dark:text-slate-50">7 real hours</strong>, not 8, because one of the hours on the clock face never happened. On the night of Saturday 24 to Sunday 25 October 2026, clocks fall back from 2:00 am to 1:00 am, the hour between 1 and 2 happens twice, and the same 22:00–06:00 shift contains <strong className="font-semibold text-slate-900 dark:text-slate-50">9 real hours</strong>. Whether you are paid for the real hours or the clock-face hours depends on your contract and your employer's policy — some employers pay the rostered 8 either way, some pay what was actually worked — but you cannot even ask the right question until you know the night was 7 or 9 hours long. This converter works from real elapsed time between UTC moments and flags both nights explicitly, instead of quietly returning 8 hours because 6 minus 22 plus 24 is 8. The same trap applies to anyone timing a flight, a medication interval, a fasting window or a server maintenance window across those nights.</p>
      </section>
      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Time differences from London to places UK readers ask about most
        </h2>
        <p className={bodyClass}>The table below gives the gap from London in mid-January and mid-July. It is a guide for sense-checking, not a substitute for picking your exact date above, because the March and October windows, and southern-hemisphere summer, move several of these figures by an hour for part of the year.</p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead><tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800"><th className={thClass}>From London to</th><th className={thClass}>Mid-January</th><th className={thClass}>Mid-July</th><th className={thClass}>Why it moves</th></tr></thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800"><tr><td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Paris / Berlin</td><td className={tdClass}>1h ahead</td><td className={tdClass}>1h ahead</td><td className={tdClass}>EU and UK change on the same Sundays</td></tr><tr><td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>New York</td><td className={tdClass}>5h behind</td><td className={tdClass}>5h behind</td><td className={tdClass}>4h in the March and late-October windows</td></tr><tr><td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Chicago</td><td className={tdClass}>6h behind</td><td className={tdClass}>6h behind</td><td className={tdClass}>Same US dates as New York</td></tr><tr><td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Los Angeles</td><td className={tdClass}>8h behind</td><td className={tdClass}>8h behind</td><td className={tdClass}>Same US dates; Arizona does not change clocks</td></tr><tr><td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Dubai</td><td className={tdClass}>4h ahead</td><td className={tdClass}>3h ahead</td><td className={tdClass}>Dubai never changes; London does</td></tr><tr><td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Karachi</td><td className={tdClass}>5h ahead</td><td className={tdClass}>4h ahead</td><td className={tdClass}>Pakistan never changes; London does</td></tr><tr><td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Delhi / Mumbai</td><td className={tdClass}>5h 30m ahead</td><td className={tdClass}>4h 30m ahead</td><td className={tdClass}>India is UTC+5:30 all year</td></tr><tr><td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Tokyo</td><td className={tdClass}>9h ahead</td><td className={tdClass}>8h ahead</td><td className={tdClass}>Japan never changes; London does</td></tr><tr><td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>Sydney</td><td className={tdClass}>11h ahead</td><td className={tdClass}>9h ahead</td><td className={tdClass}>Opposite seasons: Sydney is on daylight time in January</td></tr></tbody>
          </table>
        </div>
        <p className={bodyClass}>Two patterns explain almost every row. If both places change clocks on the same dates, like London and Paris, the gap never moves. If only one changes, like London and Karachi, the gap moves by an hour when London changes. If both change but on different dates, like London and New York, the gap is steady most of the year and narrows briefly twice a year. And if the other place is in the southern hemisphere, like Sydney, its summer is our winter, so the gap swings by two hours across the year: 11 hours in January, when Sydney is on daylight time (UTC+11) and London is on GMT, and 9 hours in July, when Sydney is on standard time (UTC+10) and London is on BST. Half-hour offsets such as India's are not errors; several countries keep them permanently, and Nepal keeps UTC+5:45, which is why this tool reports differences in hours and minutes rather than rounding to whole hours.</p>
        <p className={bodyClass}>Daylight saving also has exceptions inside countries. Most of Arizona and all of Hawaii stay on standard time all year, so Phoenix is the same offset as Los Angeles in winter and an hour behind it in summer; a converter that asks for a state or a time-zone abbreviation instead of a city will get Phoenix wrong for half the year. That is why this tool asks for cities and stores the underlying IANA zone — Europe/London, America/New_York, America/Phoenix — because the zone carries the rule, including its exceptions and its history, while an abbreviation like "EST" or "CST" is ambiguous across countries and says nothing about whether daylight time is in force. When you share a converted time with someone, share the date and both city names with it; "2:00 pm London = 9:00 am New York on 15 January" cannot be misread, while "2 pm = 9 am" can, and will be, in March.</p>
      </section>
      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Finding an hour that works in both places
        </h2>
        <p className={bodyClass}>For meetings and calls, the useful question is usually not one converted time but the overlap between two working days. London and New York, both working 9:00 to 17:00, share three hours: 2:00 pm to 5:00 pm London time is 9:00 am to 12:00 noon in New York. The comfortable middle of that window is 3:00 pm London / 10:00 am New York, when neither side is at lunch or just arriving. London and Los Angeles share only the tail of the London day against the start of the Californian one — 5:00 pm London is 9:00 am in Los Angeles — so transatlantic calls with the US west coast usually mean someone starts early or finishes late, and it is fairer to rotate who that is than to fix it permanently on one side. London and Karachi, by contrast, overlap generously: 9:00 am in London is 2:00 pm in Karachi in winter and 1:00 pm in summer, so a full shared afternoon exists in both seasons, just shifted by an hour. The 24-hour table under the converter shades 9-to-5 on both sides for the date you picked, so you can see the overlap rather than calculate it, and it moves correctly when you pick a date inside a clock-change window.</p>
        <p className={bodyClass}>For shift workers handed a rota in another time zone — remote support, development, healthcare, logistics and media teams all do this — convert the whole pattern, not just the first shift. A rota that is humane in New York time can be a permanent late evening in London and a permanent night in Karachi, and the March window will move it an hour earlier for three weeks whether anyone announces it or not. Converting each shift with its date attached, and checking the two clock-change nights if nights are involved, turns those surprises into diary entries you chose. If the converted pattern puts regular work between midnight and 5:00 am your time, that is worth raising before you accept the rota, not after the first month of it.</p>
      </section>
      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          How to convert a time difference by hand
        </h2>
        <p className={bodyClass}>You do not need this page to do the sum, and knowing the method is how you check any converter, including this one. Step one: find each place's UTC offset on the date in question, including daylight saving. Step two: subtract the first place's offset from its local time to get UTC. Step three: add the second place's offset to get its local time. Step four: if the result is 24:00 or later, subtract 24 and move the date forward a day; if it is before 00:00, add 24 and move the date back. Example: 2:00 pm London on 15 January is GMT, UTC+0, so it is 14:00 UTC; New York is UTC−5, so 14:00 plus (−5) is 09:00, 9:00 am the same day. The same clock time on 15 March is still 14:00 UTC in London, but New York is on EDT, UTC−4, so the answer is 10:00 am. Nothing about London changed between those dates; the answer moved because New York's offset did. If a website or an AI answer gives you a conversion without asking the date, it has silently assumed one, and in March and October that assumption is wrong for a few weeks.</p>
        <p className={bodyClass}>For durations, the hand method is to count forward from the start to the end, adding 24 hours if the end is on the next day, then subtract any unpaid break, then convert minutes to a decimal by dividing by 60. A shift from 07:30 to 15:45 is 8 hours 15 minutes; less a 30-minute break is 7 hours 45 minutes, which is 7.75 decimal hours. Multiply by the hourly rate for gross pay. Keep the rounding until the final money figure: rounding hours to two decimals first and then multiplying can move the pay by a few pence per shift, which is small once and noticeable across a year of payslips.</p>
      </section>
      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Common mistakes this converter is designed to prevent
        </h2>
        <p className={bodyClass}>First, converting without a date, and being an hour out during the March and October windows. Second, treating a time-zone abbreviation as a place: EST, CST and IST each mean different things in different countries, and none of them tells you whether daylight time applies. Third, forgetting the day change — 11:00 pm in London is already the next morning in Karachi and the next afternoon in Sydney, while 1:00 am in London is still the previous evening in New York — so a converted time without its date is only half an answer. Fourth, writing 7 hours 30 minutes as 7.30 hours and underpaying or undercharging. Fifth, subtracting clock faces across a clock-change night and paying 8 hours for a 7-hour or 9-hour night without noticing. Sixth, assuming a whole country changes clocks when parts of it, like Arizona, do not. Seventh, fixing a recurring meeting in one city's time without realising the other city's local time will move twice a year. Each of these is prevented by the same design choices: ask for cities and a date, store IANA zones rather than offsets, always show the date on both sides, show decimal and clock-face durations together, and flag nonexistent and repeated local times instead of silently adjusting them.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Working out a time difference in Excel
        </h2>
        <p className={bodyClass}>Excel stores times as fractions of a day, so subtracting one time from another gives a fraction, not hours: multiply by 24 to get decimal hours. With a start time in A1 and a finish time in B1, <strong className="font-semibold text-slate-900 dark:text-slate-50">=(B1-A1)*24</strong> gives the gap in hours, and <strong className="font-semibold text-slate-900 dark:text-slate-50">=MOD(B1-A1,1)*24</strong> handles a finish after midnight, such as a 22:00–06:00 night shift, which correctly returns 8. To convert between cities, add the offset difference in hours divided by 24 — for example, adding 5/24 moves a New York time to London time while the gap is five hours. Excel does not know daylight saving rules, so the offset you type in is only right for the dates it applies to; check March and October dates against the converter above rather than copying a formula down a whole year.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Methodology and limitations
        </h2>
        <p className={bodyClass}>Checked 12 December 2026. UK clock-change rule and dates: GOV.UK, "When do the clocks change?". US rule: federal daylight saving schedule (second Sunday in March to first Sunday in November), as recorded by NIST. Offsets and conversions verified against the IANA time-zone database for the dates shown. This page is general information; your contract and your employer's policy decide how clock-change nights are paid.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Related calculators
        </h2>
        <p className={bodyClass}>This page sits in the converter family on this site alongside the <Link href="/stone-to-kg-converter" className={linkClass}>stone to kg converter</Link>, <Link href="/kg-to-stone-converter" className={linkClass}>kg to stone converter</Link>, <Link href="/miles-to-km-converter" className={linkClass}>miles to km converter</Link>, <Link href="/cm-to-inches-converter" className={linkClass}>cm to inches converter</Link> and <Link href="/litres-to-gallons-converter" className={linkClass}>litres to gallons converter</Link>. If you converted a shift into paid hours, the next steps are usually the <Link href="/overtime-calculator" className={linkClass}>overtime calculator</Link> for enhanced rates, the <Link href="/hourly-rate-converter" className={linkClass}>hourly rate converter</Link> for turning an hourly rate into salary equivalents, the <Link href="/minimum-wage-calculator" className={linkClass}>minimum wage calculator</Link> for checking a rate against the legal floor, and the <Link href="/take-home-pay-calculator" className={linkClass}>take-home pay calculator</Link> for what gross pay becomes after tax and National Insurance. For time off around a rota, see the <Link href="/annual-leave-calculator" className={linkClass}>annual leave calculator</Link> and <Link href="/pro-rata-holiday-calculator" className={linkClass}>pro-rata holiday calculator</Link>.</p>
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

      <RelatedCalculators href="/convert-time-difference" />
      <ShareButtons />
      <ReviewCard />
      <SubscribeBox />
    </div>
  );
}
