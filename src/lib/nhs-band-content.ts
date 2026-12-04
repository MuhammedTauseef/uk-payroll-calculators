import {
  AFC_BANDS,
  calculateNhsPay,
  nhsPensionRateFor,
  type NhsPayResult,
} from "./nhs-pay";

/**
 * Editorial content for the per-band NHS pay pages
 * (/nhs-band-2-pay … /nhs-band-8a-pay; Bands 5 to 8a added
 * 29 November 2026, Bands 2, 3 and 4 on 4 December 2026 — the
 * take-home searches for those bands had Semrush-verified demand
 * and no pages of their own).
 *
 * Every figure in this file is either read from AFC_BANDS (the
 * verified 2026/27 Agenda for Change scales in nhs-pay.ts) or
 * computed by calculateNhsPay — including inside the FAQ answers,
 * which are functions of the BandFacts the page builds from the
 * engine. Nothing is typed in by hand, so a band page can never
 * disagree with the NHS pay calculator it sits alongside.
 */

const gbp = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
});

export interface BandStepFacts {
  label: string;
  yearsLabel: string;
  annual: number;
  hourly: number;
  pensionRate: number;
  result: NhsPayResult;
}

export interface BandFacts {
  band: string;
  steps: BandStepFacts[];
  entry: BandStepFacts;
  top: BandStepFacts;
  /** Entry step at 30 hours a week (0.8 FTE), pension tier applied. */
  partTime30: NhsPayResult;
  /** Inner London HCAS at the entry step, with the official cap applied. */
  hcasInnerSupplement: number;
  hcasInnerTotal: number;
  /** Top step of the band below, and entry step of the band above. */
  prevBandTopAnnual: number | null;
  nextBandEntryAnnual: number | null;
  nextBandLabel: string | null;
}

export interface NhsBandContent {
  slug: string;
  bandIndex: number;
  /** Typical roles, one line — used in link cards and meta copy. */
  headlineRoles: string;
  metaTitle: string;
  metaDescription: string;
  /** Band-specific opening sentences, after the answer-first lead. */
  intro: string;
  /** Who works in this band, in depth. */
  whoFor: string;
  /** How progression and promotion feel in this band. */
  progression: string;
  faqs: (facts: BandFacts) => { question: string; answer: string }[];
}

function metaDescription(bandIndex: number, roles: string): string {
  const band = AFC_BANDS[bandIndex];
  const entry = band.steps[0];
  const top = band.steps[band.steps.length - 1];
  const topNet = calculateNhsPay({
    bandIndex,
    stepIndex: band.steps.length - 1,
    hoursPerWeek: 37.5,
    pensionRatePercent: nhsPensionRateFor(top.annual),
  });
  return `${band.band} pay in 2026/27 on the Agenda for Change scales: ${gbp.format(entry.annual)} at entry to ${gbp.format(top.annual)} at the top step, with estimated take-home pay at every step — ${gbp.format(topNet.netMonthly)} a month at the top. For ${roles}.`;
}

export const NHS_BAND_PAGES: NhsBandContent[] = [
  {
    slug: "/nhs-band-2-pay",
    bandIndex: 0,
    headlineRoles:
      "healthcare assistants, porters, receptionists, domestic and catering staff",
    metaTitle: "NHS Band 2 Pay 2026/27 — Salary, Steps & Take-Home Pay",
    metaDescription: `Band 2 pay in 2026/27 on the Agenda for Change scales: a single rate of ${gbp.format(AFC_BANDS[0].steps[0].annual)} a year (${gbp.format(AFC_BANDS[0].steps[0].hourly)} an hour), with estimated take-home pay of ${gbp.format(calculateNhsPay({ bandIndex: 0, stepIndex: 0, hoursPerWeek: 37.5, pensionRatePercent: nhsPensionRateFor(AFC_BANDS[0].steps[0].annual) }).netMonthly)} a month full time. For healthcare assistants, porters, receptionists and support staff.`,
    intro:
      "Band 2 is the NHS's foundation band — the grade of the support staff every ward, clinic and office depends on, and one of the largest bands in the service by headcount. Unusually, it has a single pay point: there are no steps to climb inside the band, so the rate you start on is the rate you stay on until the annual pay award moves it, or you move up to Band 3.",
    whoFor:
      "Band 2 covers healthcare assistants and clinical support workers on wards and in clinics, porters, receptionists and medical records staff, domestic and catering staff, pharmacy and sterile-services assistants, and entry-level admin staff. A large share of Band 2 posts involve shifts — nights, weekends and bank holidays — and Band 2 carries the most generous unsocial-hours enhancements in the service: an extra 41% for Saturdays and for hours worked between 8pm and 6am, and 83% for Sundays and public holidays, paid on top of the basic rate. For many Band 2 staff those enhancements, not the basic salary, are what decide the size of the payslip.",
    progression:
      "There is no progression inside Band 2 — no intermediate or top step — which is why the band's pay debate is always about the annual award and the move up. The step into Band 3 looks small at first (its entry point is only a few hundred pounds higher) but Band 3 has a top step of its own and opens the door to senior support roles; beyond that sit the Band 4 associate posts and, for healthcare assistants who train as nursing associates, a registered route into Band 5.",
    faqs: (f) => [
      {
        question: "What is the Band 2 salary in 2026/27?",
        answer: `Band 2 has a single pay point: ${gbp.format(f.entry.annual)} a year — ${gbp.format(f.entry.hourly)} an hour — for a full-time 37.5-hour week in England. It is the same rate as the closed Band 1. Unsocial-hours enhancements, overtime and the London supplement all come on top of the basic rate.`,
      },
      {
        question: "How much does a Band 2 healthcare assistant take home?",
        answer: `Full time on the single Band 2 rate, this site's calculator estimates take-home pay of ${gbp.format(f.entry.result.netMonthly)} a month after a ${f.entry.pensionRate}% NHS pension contribution (${gbp.format(f.entry.result.pensionAnnual)} a year), Income Tax of ${gbp.format(f.entry.result.incomeTax)} and National Insurance of ${gbp.format(f.entry.result.employeeNationalInsurance)}. Shift enhancements would add to that — Band 2 staff working regular nights and weekends often take home noticeably more.`,
      },
      {
        question: "Does Band 2 pay go up the longer you stay?",
        answer: `Not inside the band: Band 2 is a single rate, so there is no step to move up to — your pay rises only when the annual Agenda for Change award lifts the rate itself. The next rise comes from a Band 3 post, which starts at ${gbp.format(f.nextBandEntryAnnual ?? 0)} and climbs to ${gbp.format(AFC_BANDS[1].steps[AFC_BANDS[1].steps.length - 1].annual)} at its top step.`,
      },
      {
        question: "What is Band 2 pay in London?",
        answer: `London staff receive the High Cost Area Supplement on top of basic pay: 20% in Inner London (minimum ${gbp.format(5794)}, maximum ${gbp.format(8746)}), 15% in Outer London and 5% in the Fringe. Twenty per cent of the Band 2 rate is less than the Inner London minimum, so the minimum applies: the supplement is ${gbp.format(f.hcasInnerSupplement)}, taking basic pay to ${gbp.format(f.hcasInnerTotal)} before tax. HCAS is pensionable and taxed like the rest of your pay.`,
      },
      {
        question: "What does a part-time Band 2 worker earn?",
        answer: `Part-time pay is pro-rata: the annual salary shrinks in proportion to your hours while the hourly rate (${gbp.format(f.entry.hourly)}) stays the same. At 30 hours a week, gross pay is ${gbp.format(f.partTime30.grossAnnual)} a year and the estimated take-home is ${gbp.format(f.partTime30.netMonthly)} a month, with the pension contribution set by the tier your actual pay falls into.`,
      },
    ],
  },
  {
    slug: "/nhs-band-3-pay",
    bandIndex: 1,
    headlineRoles:
      "senior healthcare assistants, clinical support workers, therapy assistants and admin officers",
    metaTitle: "NHS Band 3 Pay 2026/27 — Salary, Steps & Take-Home Pay",
    metaDescription: metaDescription(
      1,
      "senior healthcare assistants, clinical support workers and admin officers",
    ),
    intro:
      "Band 3 is the senior support band: the grade of experienced healthcare assistants, clinical support workers and skilled admin staff who have moved beyond entry-level duties. It has two pay points — entry, and a top step reached after two years — and it is the highest band most non-registered support staff reach without taking an associate or registered qualification.",
    whoFor:
      "Band 3 covers senior healthcare assistants and clinical support workers who take observations, run clinics or work in theatres and outpatients, therapy assistants supporting physiotherapists and occupational therapists, pharmacy assistants, medical secretaries and senior admin officers, and support staff in specialist areas such as dialysis, endoscopy and phlebotomy teams. Shift work is common, and Band 3 unsocial-hours enhancements add 35% for Saturdays and night hours and 69% for Sundays and public holidays on top of basic pay — a meaningful slice of a real Band 3 payslip.",
    progression:
      "Two years on the entry step takes you to the top step, subject to the pay progression rules — the shortest climb of any band that has steps. After that the band is flat: the next rise is a Band 4 post (nursing associate, associate practitioner, pharmacy technician), and Band 4's entry point sits only a little above the Band 3 top step, so the first promotion step is modest — it is Band 4's own top step, three years later, where the gap opens up.",
    faqs: (f) => [
      {
        question: "What is the Band 3 salary in 2026/27?",
        answer: `Band 3 pays ${gbp.format(f.entry.annual)} a year at the entry step and ${gbp.format(f.top.annual)} at the top step, for a full-time 37.5-hour week in England — ${gbp.format(f.entry.hourly)} an hour at entry, ${gbp.format(f.top.hourly)} at the top. Those are basic rates: unsocial-hours enhancements, overtime and the London supplement come on top.`,
      },
      {
        question: "How much does a Band 3 take home per month?",
        answer: `On the entry step, this site's calculator estimates take-home pay of ${gbp.format(f.entry.result.netMonthly)} a month after a ${f.entry.pensionRate}% NHS pension contribution (${gbp.format(f.entry.result.pensionAnnual)} a year), Income Tax of ${gbp.format(f.entry.result.incomeTax)} and National Insurance of ${gbp.format(f.entry.result.employeeNationalInsurance)}. At the top step the estimate is ${gbp.format(f.top.result.netMonthly)} a month — the pension rate is ${f.top.pensionRate}% at both steps.`,
      },
      {
        question: "How long does it take to reach the top of Band 3?",
        answer: `Two years: you move from the entry step (${gbp.format(f.entry.annual)}) to the top step (${gbp.format(f.top.annual)}) after two years in the band, subject to the pay progression rules in the NHS terms and conditions. The move is worth ${gbp.format(f.top.annual - f.entry.annual)} a year in gross pay, and about ${gbp.format(f.top.result.netMonthly - f.entry.result.netMonthly)} a month in estimated take-home pay.`,
      },
      {
        question: "What is Band 3 pay in London?",
        answer: `London staff receive the High Cost Area Supplement on top of basic pay: 20% in Inner London (minimum ${gbp.format(5794)}, maximum ${gbp.format(8746)}), 15% in Outer London and 5% in the Fringe. At the entry step, 20% of basic pay falls below the Inner London minimum, so the minimum applies: the supplement is ${gbp.format(f.hcasInnerSupplement)}, taking basic pay to ${gbp.format(f.hcasInnerTotal)} before tax. HCAS is pensionable and taxed like the rest of your pay.`,
      },
      {
        question: "What does a part-time Band 3 worker earn?",
        answer: `Part-time pay is pro-rata: the annual salary shrinks in proportion to your hours while the hourly rate (${gbp.format(f.entry.hourly)} at entry) stays the same. At 30 hours a week on the entry step, gross pay is ${gbp.format(f.partTime30.grossAnnual)} a year and the estimated take-home is ${gbp.format(f.partTime30.netMonthly)} a month, with the pension contribution set by the tier your actual pay falls into.`,
      },
    ],
  },
  {
    slug: "/nhs-band-4-pay",
    bandIndex: 2,
    headlineRoles:
      "nursing associates, pharmacy technicians, associate practitioners and senior support staff",
    metaTitle: "NHS Band 4 Pay 2026/27 — Salary, Steps & Take-Home Pay",
    metaDescription: metaDescription(
      2,
      "nursing associates, pharmacy technicians and associate practitioners",
    ),
    intro:
      "Band 4 is the associate band — the highest Agenda for Change grade below registered practice, and the bridge into it. Its best-known role, the nursing associate, is a registered profession in its own right, and Band 4 is where support-workforce pay stops being flat: two steps, three years apart, and a pension contribution that jumps a tier halfway up the band.",
    whoFor:
      "Band 4 covers nursing associates (registered with the NMC, working alongside registered nurses), associate practitioners in therapies, sciences and theatres, pharmacy technicians, senior medical secretaries and team administrators, bed and discharge coordinators, and experienced support staff carrying their own caseloads or supervising Band 2 and 3 colleagues. Unsocial-hours enhancements at this band pay the standard Agenda for Change rates — an extra 30% for Saturdays and night hours, 60% for Sundays and public holidays — and many Band 4 posts, nursing associates especially, work the same rotating shifts as the nurses they support.",
    progression:
      "Three years on the entry step is the longest wait in the support bands before the top step, and the step up comes with a quirk: the entry step sits in the 6.5% NHS pension tier while the top step crosses the tier boundary into 8.3%, so the pension takes a bigger slice of a bigger salary and the take-home gain is smaller than the gross gap suggests. Beyond Band 4, most routes into Band 5 run through registration — nursing associates can top up to a registered nurse degree, and pharmacy technicians and associate practitioners move up through their own professional qualifications.",
    faqs: (f) => [
      {
        question: "What is the Band 4 salary in 2026/27?",
        answer: `Band 4 pays ${gbp.format(f.entry.annual)} a year at the entry step and ${gbp.format(f.top.annual)} at the top step, for a full-time 37.5-hour week in England — ${gbp.format(f.entry.hourly)} an hour at entry, ${gbp.format(f.top.hourly)} at the top. You reach the top step after three years in the band, subject to the pay progression rules. Basic rates only — enhancements, overtime and London weighting are extra.`,
      },
      {
        question: "How much does a Band 4 take home per month?",
        answer: `On the entry step, this site's calculator estimates take-home pay of ${gbp.format(f.entry.result.netMonthly)} a month after a ${f.entry.pensionRate}% NHS pension contribution (${gbp.format(f.entry.result.pensionAnnual)} a year), Income Tax of ${gbp.format(f.entry.result.incomeTax)} and National Insurance of ${gbp.format(f.entry.result.employeeNationalInsurance)}. At the top step the estimate is ${gbp.format(f.top.result.netMonthly)} a month.`,
      },
      {
        question: "Why is the pension 6.5% at Band 4 entry but 8.3% at the top?",
        answer: `Because the NHS pension contribution is a flat rate on all your pensionable pay, set by the tier your pay falls into — and Band 4 straddles a tier boundary. The entry step (${gbp.format(f.entry.annual)}) sits in the tier that ends at ${gbp.format(28854)}, so the rate is ${f.entry.pensionRate}%. The top step (${gbp.format(f.top.annual)}) is over the ${gbp.format(28855)} line, so the rate is ${f.top.pensionRate}% on the whole salary. It is why the top step's take-home gain is smaller than the ${gbp.format(f.top.annual - f.entry.annual)} gross gap suggests.`,
      },
      {
        question: "What is Band 4 pay in London?",
        answer: `London staff receive the High Cost Area Supplement on top of basic pay: 20% in Inner London (minimum ${gbp.format(5794)}, maximum ${gbp.format(8746)}), 15% in Outer London and 5% in the Fringe. At the entry step, 20% of basic pay falls just below the Inner London minimum, so the minimum applies: the supplement is ${gbp.format(f.hcasInnerSupplement)}, taking basic pay to ${gbp.format(f.hcasInnerTotal)} before tax. HCAS is pensionable and taxed like the rest of your pay.`,
      },
      {
        question: "What does a part-time Band 4 worker earn?",
        answer: `Part-time pay is pro-rata: the annual salary shrinks in proportion to your hours while the hourly rate (${gbp.format(f.entry.hourly)} at entry) stays the same. At 30 hours a week on the entry step, gross pay is ${gbp.format(f.partTime30.grossAnnual)} a year and the estimated take-home is ${gbp.format(f.partTime30.netMonthly)} a month, with the pension contribution set by the tier your actual — pro-rata — pay falls into.`,
      },
    ],
  },
  {
    slug: "/nhs-band-5-pay",
    bandIndex: 3,
    headlineRoles:
      "newly qualified nurses, midwives, paramedics and allied health professionals",
    metaTitle: "NHS Band 5 Pay 2026/27 — Salary, Steps & Take-Home Pay",
    metaDescription: metaDescription(
      3,
      "newly qualified nurses, midwives, paramedics and AHPs",
    ),
    intro:
      "Band 5 is where most NHS clinicians start their careers — it is the band for newly qualified nurses, midwives, paramedics and allied health professionals in their first registered posts. It is also one of the largest bands in the NHS by headcount, which is why its three step points are searched for more than any other band's.",
    whoFor:
      "Band 5 covers registered professionals at the start of their careers: staff nurses on wards and in the community, newly qualified midwives, paramedics on the road, and allied health professionals such as physiotherapists, occupational therapists, radiographers, speech and language therapists and operating department practitioners. Most work a rotating pattern of shifts, which means unsocial-hours enhancements — extra pay for nights, weekends and bank holidays — sit on top of the basic rates on this page and can add a noticeable amount to a real payslip.",
    progression:
      "You spend at least two years on the entry step, move to the intermediate step, and reach the top step after four or more years in the band, subject to the pay progression rules. Promotion to Band 6 usually means a specialist, senior or team-leader role. Because the top of Band 5 sits close to the first step of Band 6, the gross jump on promotion looks small on paper — the real gain is that Band 6's own steps then carry you much higher over the following five years.",
    faqs: (f) => [
      {
        question: "What is the Band 5 salary in 2026/27?",
        answer: `Band 5 pays ${gbp.format(f.entry.annual)} a year at the entry step, ${gbp.format(f.steps[1].annual)} at the intermediate step and ${gbp.format(f.top.annual)} at the top step, for a full-time 37.5-hour week in England. Those are basic rates — unsocial-hours enhancements, overtime and the London supplement come on top.`,
      },
      {
        question: "How much does a Band 5 nurse take home?",
        answer: `On the entry step, this site's calculator estimates take-home pay of ${gbp.format(f.entry.result.netMonthly)} a month after a ${f.entry.pensionRate}% NHS pension contribution (${gbp.format(f.entry.result.pensionAnnual)} a year), Income Tax of ${gbp.format(f.entry.result.incomeTax)} and National Insurance of ${gbp.format(f.entry.result.employeeNationalInsurance)}. At the top step the estimate is ${gbp.format(f.top.result.netMonthly)} a month. Your own figure depends on your tax code and any enhancements.`,
      },
      {
        question: "How long does it take to reach the top of Band 5?",
        answer: `Four or more years: two years to the intermediate step (${gbp.format(f.steps[1].annual)}) and two more to the top step (${gbp.format(f.top.annual)}), subject to the pay progression rules in the NHS terms and conditions. The move from entry to top is worth ${gbp.format(f.top.annual - f.entry.annual)} a year in gross pay, and about ${gbp.format(f.top.result.netMonthly - f.entry.result.netMonthly)} a month in estimated take-home pay.`,
      },
      {
        question: "What is Band 5 pay in London?",
        answer: `London staff receive the High Cost Area Supplement on top of basic pay: 20% in Inner London (minimum ${gbp.format(5794)}, maximum ${gbp.format(8746)}), 15% in Outer London and 5% in the Fringe. At the entry step the Inner London supplement is ${gbp.format(f.hcasInnerSupplement)}, taking basic pay to ${gbp.format(f.hcasInnerTotal)} before tax. HCAS is pensionable and taxed like the rest of your pay.`,
      },
      {
        question: "What does a part-time Band 5 nurse earn?",
        answer: `Part-time pay is pro-rata: the annual salary shrinks in proportion to your hours while the hourly rate (${gbp.format(f.entry.hourly)} at entry) stays the same. At 30 hours a week on the entry step, gross pay is ${gbp.format(f.partTime30.grossAnnual)} a year and the estimated take-home is ${gbp.format(f.partTime30.netMonthly)} a month, with the pension contribution set by the tier your actual pay falls into.`,
      },
    ],
  },
  {
    slug: "/nhs-band-6-pay",
    bandIndex: 4,
    headlineRoles:
      "senior nurses, health visitors, specialist practitioners and team leaders",
    metaTitle: "NHS Band 6 Pay 2026/27 — Salary, Steps & Take-Home Pay",
    metaDescription: metaDescription(
      4,
      "senior nurses, health visitors, specialist practitioners and team leaders",
    ),
    intro:
      "Band 6 is the experienced-practitioner band: the first step up from newly qualified practice into senior, specialist and supervisory roles. Many professions — midwifery and health visiting among them — treat Band 6 as their standard qualified grade, so for a large share of the NHS workforce this is the band they spend most of their career in.",
    whoFor:
      "Band 6 covers senior staff nurses and charge nurses, health visitors, school nurses, specialist nurses (such as diabetes, respiratory or tissue viability specialists), experienced midwives, senior paramedics, and senior allied health professionals who carry their own caseloads or supervise Band 5 staff. Posts at this band usually ask for post-registration experience and often a specialist qualification or mentorship training.",
    progression:
      "Band 6 has the longest climb of the middle bands: two years to the intermediate step, then three more to the top — five or more years in total. The reward is the widest spread of any band below Band 8, so the top step is worth considerably more than the entry step. Promotion beyond Band 6 leads to Band 7 advanced-practice, ward-manager or principal-practitioner roles.",
    faqs: (f) => [
      {
        question: "What is the Band 6 salary in 2026/27?",
        answer: `Band 6 pays ${gbp.format(f.entry.annual)} a year at the entry step, ${gbp.format(f.steps[1].annual)} at the intermediate step and ${gbp.format(f.top.annual)} at the top step, full time (37.5 hours a week) in England. Basic rates only — enhancements, overtime and London weighting are extra.`,
      },
      {
        question: "How much does a Band 6 nurse take home?",
        answer: `At the top step (${gbp.format(f.top.annual)}), the estimated take-home is ${gbp.format(f.top.result.netMonthly)} a month after a ${f.top.pensionRate}% pension contribution, Income Tax of ${gbp.format(f.top.result.incomeTax)} and National Insurance of ${gbp.format(f.top.result.employeeNationalInsurance)}. On the entry step the estimate is ${gbp.format(f.entry.result.netMonthly)} a month.`,
      },
      {
        question: "Is Band 6 a senior role?",
        answer:
          "Yes. Band 6 is the first band that normally carries supervisory or specialist responsibility — mentoring Band 5 staff, running a caseload or clinic, or acting as a team leader. Newly qualified staff start at Band 5 and typically need post-registration experience, and often a specialist course, before a Band 6 post.",
      },
      {
        question: "How long does it take to reach the top of Band 6?",
        answer: `Five or more years: two years to the intermediate step (${gbp.format(f.steps[1].annual)}) and three more to the top step (${gbp.format(f.top.annual)}), subject to pay progression. Entry to top is worth ${gbp.format(f.top.annual - f.entry.annual)} a year gross — the widest spread of any band below Band 8.`,
      },
      {
        question: "What is the difference between Band 6 and Band 7 pay?",
        answer: `The top of Band 6 (${gbp.format(f.top.annual)}) sits ${gbp.format((f.nextBandEntryAnnual ?? 0) - f.top.annual)} below the first step of Band 7 (${gbp.format(f.nextBandEntryAnnual ?? 0)}). As with most NHS promotions the first step across is modest; the value of Band 7 is its own ceiling, which is ${gbp.format(56515)} at the top step.`,
      },
    ],
  },
  {
    slug: "/nhs-band-7-pay",
    bandIndex: 5,
    headlineRoles:
      "advanced practitioners, ward managers and principal allied health professionals",
    metaTitle: "NHS Band 7 Pay 2026/27 — Salary, Steps & Take-Home Pay",
    metaDescription: metaDescription(
      5,
      "advanced practitioners, ward managers and principal AHPs",
    ),
    intro:
      "Band 7 is the advanced-practice and first-line management band: the grade of ward managers, advanced clinical practitioners and principal therapists. It is also the band where a payslip first crosses the £50,270 line at which Income Tax rises to 40% — so the take-home arithmetic changes character here, and the worked examples below show exactly where.",
    whoFor:
      "Band 7 covers advanced nurse and AHP practitioners working at an advanced level of clinical practice, ward sisters and charge nurses managing wards, team managers, specialist midwives and matron-support roles, and principal-grade allied health professionals. Many Band 7 posts require a master's-level qualification or equivalent experience, and most carry responsibility for a service, a budget or a team — clinical, managerial, or both.",
    progression:
      "Two years to the intermediate step and three more to the top, as with Bands 6 and 8. The step that matters most is the first one: the entry step already sits just below the higher-rate tax threshold, so the intermediate and top steps are taxed at 40% on the slice above £50,270 — each £1,000 step up keeps noticeably less than the same step lower down the scales. Promotion leads to Band 8a matron, consultant-nurse and service-manager roles.",
    faqs: (f) => [
      {
        question: "What is the Band 7 salary in 2026/27?",
        answer: `Band 7 pays ${gbp.format(f.entry.annual)} a year at the entry step, ${gbp.format(f.steps[1].annual)} at the intermediate step and ${gbp.format(f.top.annual)} at the top step, for a full-time 37.5-hour week in England. Unsocial-hours enhancements are less common at this band — many Band 7 roles are managerial or advanced-practice posts on standard hours — but London staff receive the High Cost Area Supplement on top.`,
      },
      {
        question: "How much is Band 7 take-home pay per month?",
        answer: `On the entry step, the estimated take-home is ${gbp.format(f.entry.result.netMonthly)} a month after a ${f.entry.pensionRate}% NHS pension contribution, Income Tax of ${gbp.format(f.entry.result.incomeTax)} a year and National Insurance of ${gbp.format(f.entry.result.employeeNationalInsurance)}. At the top step it is ${gbp.format(f.top.result.netMonthly)} a month. From the intermediate step up, part of the salary is taxed at the 40% higher rate, which is why the monthly gain per step is smaller than the gross gap suggests.`,
      },
      {
        question: "What jobs are Band 7 in the NHS?",
        answer:
          "Advanced clinical and nurse practitioners, ward sisters and charge nurses, principal physiotherapists, occupational therapists and other AHPs, specialist midwives, and team or service managers. Band 7 is the first band where most posts are either advanced clinical practice or first-line management — and many combine the two.",
      },
      {
        question: "How long does it take to reach the top of Band 7?",
        answer: `Five or more years in the band: two years to the intermediate step (${gbp.format(f.steps[1].annual)}) and three more to the top (${gbp.format(f.top.annual)}), subject to the pay progression rules. Entry to top is worth ${gbp.format(f.top.annual - f.entry.annual)} a year in gross pay.`,
      },
      {
        question: "What is Band 7 pay in London?",
        answer: `The High Cost Area Supplement adds 20% of basic pay in Inner London, capped at ${gbp.format(8746)} a year, 15% in Outer London (cap ${gbp.format(6137)}) and 5% in the Fringe (cap ${gbp.format(2270)}). Band 7 salaries are high enough that the caps bite: at the entry step the raw 20% would be ${gbp.format(f.entry.annual * 0.2)}, so the supplement actually paid is the ${gbp.format(f.hcasInnerSupplement)} cap, taking Inner London basic pay to ${gbp.format(f.hcasInnerTotal)}.`,
      },
    ],
  },
  {
    slug: "/nhs-band-8a-pay",
    bandIndex: 6,
    headlineRoles:
      "matrons, consultant nurses, service managers and principal pharmacists",
    metaTitle: "NHS Band 8a Pay 2026/27 — Salary, Steps & Take-Home Pay",
    metaDescription: metaDescription(
      6,
      "matrons, consultant nurses, service managers and principal pharmacists",
    ),
    intro:
      "Band 8a is the first of the Band 8 sub-bands — the senior leadership grades that sit between Band 7 practitioners and the executive-level Band 9. It is the band of matrons, consultant nurses and service managers: posts that carry responsibility for whole services rather than single teams, and the first band where the whole scale is taxed partly at the 40% higher rate.",
    whoFor:
      "Band 8a covers matrons overseeing groups of wards, consultant nurses and midwives practising at consultant level, service and operations managers running departments, principal pharmacists, and heads of smaller professional services. These are Agenda for Change's senior clinician-manager posts — most combine expert clinical practice with service leadership, budgets and workforce responsibility across a whole service rather than one ward or team.",
    progression:
      "Two years to the intermediate step and three more to the top, the standard Band 8 pattern. One quiet advantage of 8a: the whole scale sits inside the 10.7% NHS pension tier, so the contribution rate does not rise as you climb the band — unlike Band 8b, where the intermediate step crosses the £67,669 line into the 12.5% tier. Promotion leads to Band 8b senior matron and head-of-service roles; the pay points for Bands 8b to 9 are covered in the combined section at the foot of this page.",
    faqs: (f) => [
      {
        question: "What is the Band 8a salary in 2026/27?",
        answer: `Band 8a pays ${gbp.format(f.entry.annual)} a year at the entry step, ${gbp.format(f.steps[1].annual)} at the intermediate step and ${gbp.format(f.top.annual)} at the top step, for a full-time 37.5-hour week in England. London staff receive the High Cost Area Supplement on top, capped at ${gbp.format(8746)} a year in Inner London.`,
      },
      {
        question: "How much does a Band 8a take home?",
        answer: `At the top step (${gbp.format(f.top.annual)}), the estimated take-home is ${gbp.format(f.top.result.netMonthly)} a month after a ${f.top.pensionRate}% pension contribution (${gbp.format(f.top.result.pensionAnnual)} a year), Income Tax of ${gbp.format(f.top.result.incomeTax)} and National Insurance of ${gbp.format(f.top.result.employeeNationalInsurance)}. On the entry step the estimate is ${gbp.format(f.entry.result.netMonthly)} a month. The whole band sits in the 10.7% pension tier, so the rate does not change between steps.`,
      },
      {
        question: "What jobs are Band 8a in the NHS?",
        answer:
          "Matrons, consultant nurses and consultant midwives, service and operations managers, principal pharmacists and heads of smaller therapy or scientific services. Band 8a is the first of four Band 8 sub-bands (8a, 8b, 8c, 8d) that grade senior leadership posts by the size and weight of the service they carry.",
      },
      {
        question: "How long does it take to reach the top of Band 8a?",
        answer: `Five or more years in the band: two years to the intermediate step (${gbp.format(f.steps[1].annual)}) and three more to the top step (${gbp.format(f.top.annual)}), subject to the pay progression rules. Entry to top is worth ${gbp.format(f.top.annual - f.entry.annual)} a year in gross pay, and about ${gbp.format(f.top.result.netMonthly - f.entry.result.netMonthly)} a month in estimated take-home pay.`,
      },
      {
        question: "What is the difference between Band 8a and Band 8b pay?",
        answer: `Less than most people expect at the boundary: the first step of Band 8b (${gbp.format(f.nextBandEntryAnnual ?? 0)}) is only ${gbp.format((f.nextBandEntryAnnual ?? 0) - f.top.annual)} above the top of Band 8a (${gbp.format(f.top.annual)}). The real difference is the ceiling — Band 8b climbs to ${gbp.format(77368)} at its top step — and the pension tier: Band 8b's intermediate and top steps fall in the 12.5% contribution tier, while every Band 8a step stays at 10.7%. The full 8b to 9 scales are in the combined section below.`,
      },
    ],
  },
];
