import type { Metadata } from "next";
import { pageMetadata } from "@/utils/metadata";
import Link from "next/link";
import AttachmentOfEarningsCalculator from "@/components/AttachmentOfEarningsCalculator";
import {
  calculateAttachment,
  type AttachmentInput,
} from "@/lib/attachment-of-earnings";
import { AppConfig } from "@/utils/AppConfig";
import SubscribeBox from "@/components/SubscribeBox";
import ReviewCard from "@/components/ReviewCard";
import ShareButtons from "@/components/ShareButtons";
import RelatedCalculators from "@/components/RelatedCalculators";

export const metadata: Metadata = pageMetadata(
  "/attachment-of-earnings-calculator",
  "Attachment of Earnings Calculator | Council Tax, Court & DEA Deductions",
  "Work out how much will be deducted from wages under a council tax attachment of earnings order (England & Wales tables), a court AEO with protected earnings, or a Direct Earnings Attachment — plus the £1 admin fee and how long the debt takes to clear.",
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
const listClass =
  "max-w-2xl list-disc space-y-2 pl-5 text-base leading-relaxed text-slate-700 dark:text-slate-300";

// Worked examples — computed by the same functions the
// calculator runs, so the page can never disagree with itself.
const BASE: AttachmentInput = {
  regime: "council-tax",
  country: "england",
  frequency: "monthly",
  netPay: 1600,
  debt: 0,
  adminFee: true,
  secondOrder: false,
  normalDeductionRate: 25,
  protectedEarningsRate: 150,
  priority: true,
  arrearsCarriedIn: 0,
  protectedShortfallIn: 0,
  proRateDays: 0,
  proRateNormalDays: 0,
  otherDeductions: 0,
  startDate: "",
};

const JO = calculateAttachment({ ...BASE, debt: 1360 });
const JO_WALES = calculateAttachment({
  ...BASE,
  country: "wales",
  debt: 1360,
});
const HIGH_2500 = calculateAttachment({ ...BASE, netPay: 2500 });
const HIGH_3000 = calculateAttachment({ ...BASE, netPay: 3000 });
const LOW_280 = calculateAttachment({ ...BASE, netPay: 280 });
const LOW_500 = calculateAttachment({ ...BASE, netPay: 500 });
const PAY_800_ENG = calculateAttachment({ ...BASE, netPay: 800 });
const PAY_800_WAL = calculateAttachment({
  ...BASE,
  country: "wales",
  netPay: 800,
});
const TWO_ORDERS = calculateAttachment({ ...BASE, secondOrder: true });
const WEEKLY_400 = calculateAttachment({
  ...BASE,
  frequency: "weekly",
  netPay: 400,
});
const WEEKLY_600 = calculateAttachment({
  ...BASE,
  frequency: "weekly",
  netPay: 600,
});
const CLIFF_900 = calculateAttachment({ ...BASE, netPay: 900 });
const CLIFF_900_01 = calculateAttachment({ ...BASE, netPay: 900.01 });
const DEA_1600 = calculateAttachment({ ...BASE, regime: "dea" });
const DEA_2500 = calculateAttachment({
  ...BASE,
  regime: "dea",
  netPay: 2500,
});
const COURT_FULL = calculateAttachment({
  ...BASE,
  regime: "court",
  frequency: "weekly",
  netPay: 190,
});
const COURT_SHORT = calculateAttachment({
  ...BASE,
  regime: "court",
  frequency: "weekly",
  netPay: 170,
});
const COURT_NEXT = calculateAttachment({
  ...BASE,
  regime: "court",
  frequency: "weekly",
  netPay: 190,
  arrearsCarriedIn: 5,
});
const COURT_BELOW = calculateAttachment({
  ...BASE,
  regime: "court",
  frequency: "weekly",
  netPay: 140,
});

const ENGLAND_MONTHLY_ROWS: [string, string, string][] = [
  ["£300 or less", "0%", "£0"],
  ["£300.01 – £550", "3%", "£9.00 – £16.50"],
  ["£550.01 – £740", "5%", "£27.50 – £37.00"],
  ["£740.01 – £900", "7%", "£51.80 – £63.00"],
  ["£900.01 – £1,420", "12%", "£108.00 – £170.40"],
  ["£1,420.01 – £2,020", "17%", "£241.40 – £343.40"],
  ["Over £2,020", "17% of first £2,020 + 50% of the rest", "£343.40 upwards"],
];

const ENGLAND_WEEKLY_ROWS: [string, string, string][] = [
  ["£75 or less", "0%", "£0"],
  ["£75.01 – £135", "3%", "£2.25 – £4.05"],
  ["£135.01 – £185", "5%", "£6.75 – £9.25"],
  ["£185.01 – £225", "7%", "£12.95 – £15.75"],
  ["£225.01 – £355", "12%", "£27.00 – £42.60"],
  ["£355.01 – £505", "17%", "£60.35 – £85.85"],
  ["Over £505", "17% of first £505 + 50% of the rest", "£85.85 upwards"],
];

const WALES_MONTHLY_ROWS: [string, string][] = [
  ["£430 or less", "0%"],
  ["£430.01 – £780", "3%"],
  ["£780.01 – £1,050", "5%"],
  ["£1,050.01 – £1,280", "7%"],
  ["£1,280.01 – £2,010", "12%"],
  ["£2,010.01 – £2,860", "17%"],
  ["Over £2,860", "17% of first £2,860 + 50% of the rest"],
];

const DEA_ROWS: [string, string, string][] = [
  ["Under £100", "Under £430", "0%"],
  ["£100 – £159.99", "£430 – £689.99", "3%"],
  ["£160 – £219.99", "£690 – £949.99", "5%"],
  ["£220 – £269.99", "£950 – £1,159.99", "7%"],
  ["£270 – £374.99", "£1,160 – £1,614.99", "11%"],
  ["£375 – £519.99", "£1,615 – £2,239.99", "15%"],
  ["£520 or more", "£2,240 or more", "20%"],
];

const FAQS: { question: string; answer: string }[] = [
  {
    question:
      "How much will a council tax attachment of earnings take from my wages?",
    answer:
      "A fixed percentage of your net pay from a statutory table. In England, monthly: 0% at £300 or less, 3% to £550, 5% to £740, 7% to £900, 12% to £1,420, 17% to £2,020, then 17% of the first £2,020 plus half of anything above. Wales uses higher thresholds, so deductions there are usually smaller. Your employer may add £1 per deduction for admin.",
  },
  {
    question: "What is the protected earnings rate?",
    answer:
      "On a court attachment order, it is the minimum take-home pay the court sets for you personally; your employer cannot deduct the normal deduction rate if it would take you below it. Council tax orders have no personal protected rate — the table's zero band (£300 a month in England, £430 in Wales) is the floor. A DEA instead protects 60% of net earnings.",
  },
  {
    question: "Can my employer charge for making the deduction?",
    answer:
      "Yes — up to £1 per order each time a deduction is made, on top of the amount sent to the council or court. On a court order the £1 can take you below protected earnings but not below the National Minimum Wage, and it cannot be taken in a payday where no deduction was possible.",
  },
  {
    question: "Why did my deduction jump when my pay barely changed?",
    answer:
      "Because council tax and DEA percentages apply to your whole net pay, not just the amount above a threshold. In England, £900 net monthly pay loses £63 (7%) while £900.01 loses £108 (12%). A small overtime payment can therefore trigger a much larger deduction — the calculator flags when you are just above a cliff edge.",
  },
  {
    question:
      "What is the difference between priority and non-priority court orders?",
    answer:
      "Priority orders cover maintenance and fines; if pay is too low for the full deduction, the shortfall carries forward to the next payday. Non-priority orders cover civil debts such as CCJs; shortfalls do not carry forward. Priority orders are also deducted before non-priority ones when you have several.",
  },
  {
    question: "How many attachment orders can run at once?",
    answer:
      "For council tax, a maximum of two orders at the same time, with the second calculated on pay left after the first. Court orders can stack further, deducted priority-first in the order they were made; non-priority court orders can be consolidated into one.",
  },
  {
    question: "Can deductions be taken from maternity pay or benefits?",
    answer:
      "Not from Statutory Maternity, Paternity, Adoption or Redundancy Pay, and not from benefits, allowances or disability pensions. Contractual maternity or sick pay, overtime, bonuses, commission and Statutory Sick Pay do count as earnings.",
  },
  {
    question: "How do I stop an attachment of earnings order?",
    answer:
      "Paying the debt in full stops it. For council tax, the council can also withdraw or suspend the order if you agree an arrangement — the percentage itself cannot be renegotiated. For a court order, ask the court to vary the deduction or protected earnings rate. Your employer cannot stop or reduce deductions on your say-so.",
  },
  {
    question: "What happens if I change jobs?",
    answer:
      "Deductions end with that employer, who must notify the council within 14 days (court orders: 10 days). The debt remains and the order can be reissued to a new employer, so tell the council or court about the change rather than waiting to be found.",
  },
  {
    question: "Does this apply in Scotland or Northern Ireland?",
    answer:
      "No. Scotland uses earnings arrestment with its own tables and protected threshold, and Northern Ireland has separate fines-attachment rules. The England and Wales council tax tables and the court/DEA rules on this page should not be applied to Scottish or Northern Irish orders.",
  },
  {
    question:
      "How is an attachment of earnings deduction calculated in the UK?",
    answer:
      "First identify the order type, because each is calculated differently. Council tax and Direct Earnings Attachment orders apply a percentage from a statutory table to your whole net pay — for council tax, net means after Income Tax, National Insurance and pension contributions. A court order instead deducts the fixed normal deduction rate on the order, limited by your protected earnings rate, and your employer may add £1 per deduction for admin.",
  },
  {
    question: "What percentage of my wages can be taken?",
    answer:
      "For council tax in England the rate runs from 0% on monthly net pay of £300 or less to 17% at £2,020, plus 50% of any pay above £2,020; Wales uses the same headline rates with higher thresholds. A Direct Earnings Attachment takes 0% to 20% depending on net earnings. A court order has no percentage at all — it takes a fixed amount, subject to your protected earnings rate.",
  },
  {
    question: "How much can attachment of earnings take per month?",
    answer:
      "It depends on your net pay and order type. For council tax in England, monthly net pay of £300 or less loses £0, £900 loses £63, £1,600 loses £272 and £2,500 loses £583.40, plus up to £1 admin per deduction; the same £1,600 in Wales loses £192. For a court order, the monthly amount is the normal deduction rate stated on your order, limited by protected earnings.",
  },
  {
    question: "Can attachment of earnings take more than 50% of my wages?",
    answer:
      "Not under a single council tax order: even in the top band only the pay above the threshold is charged at 50%, with 17% on the first £2,020 a month in England, so the overall share stays below half your net pay. A DEA is capped by its 20% top rate and the rule leaving you at least 60% of net earnings. A court order has no percentage cap, so compare the normal deduction rate with your protected earnings rate on the paperwork — the employer cannot deduct below that protected floor, apart from the £1 admin charge.",
  },
  {
    question: "What is the maximum attachment of earnings deduction?",
    answer:
      "There is no single fixed maximum in pounds. A council tax deduction keeps rising with pay under the top-band rule (17% of the first £2,020 plus 50% of the rest, monthly in England), while a DEA tops out at 20% of net earnings and must leave you at least 60%. For a court order, the most that can be taken each payday is the amount due — the normal deduction rate plus any carried-forward priority arrears — and only down to your protected earnings rate.",
  },
  {
    question: "How long does an attachment of earnings order last?",
    answer:
      "Until the debt is paid in full — there is no fixed number of paydays. At a steady deduction, divide the debt by the amount taken each payday: £1,360 at £272 a month clears in five paydays, while zero-band months or short pay stretch the timeline out. Changing jobs ends deductions with that employer, but the debt remains and the order can be reissued to a new employer.",
  },
  {
    question: "How much can attachment of earnings take for court fines?",
    answer:
      "For fines, the court sets a fixed normal deduction rate on the order rather than applying a percentage table, and your employer cannot deduct below your protected earnings rate (apart from the £1 admin charge, which cannot take you below the National Minimum Wage). Fines are priority orders, so any shortfall in a low-pay period carries forward to the next payday. Check the two rates on your order paperwork and use the calculator's court mode to see the exact deduction.",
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
  name: "Attachment of Earnings Calculator UK",
  url: `${AppConfig.siteUrl}/attachment-of-earnings-calculator`,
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

function BandTable({
  head,
  rows,
}: {
  head: string[];
  rows: string[][];
}) {
  return (
    <div className={tableWrapClass}>
      <table className="w-full text-left text-sm table-stack">
        <thead>
          <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800">
            {head.map((h) => (
              <th key={h} className={thClass}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
          {rows.map((row) => (
            <tr key={row.join("|")}>
              {row.map((cell, i) => (
                <td
                  key={cell}
                  className={
                    i === 0
                      ? `${tdClass} font-medium text-slate-900 dark:text-slate-50`
                      : tdClass
                  }
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function AttachmentOfEarningsCalculatorPage() {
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
          Attachment of Earnings Calculator
        </h1>
        {/* Answer-first intro. */}
        <p className={bodyClass}>
          How much is taken depends on which order you have. A
          council tax attachment deducts a fixed percentage of net
          pay from a statutory table — in England from 0% on monthly
          net pay of £300 or less up to 17% at £2,020, plus half of
          anything above that; Wales uses higher thresholds. A court
          order instead deducts a set normal deduction rate, never
          taking you below your protected earnings rate.
        </p>
        <p className={bodyClass}>
          PayrollCalc — UK Payroll Calculators — is a free library of
          UK pay, tax and pension calculators published by Muhammad
          Tauseef. This attachment of earnings calculator covers all
          three regimes that share the name — council tax, court and
          Direct Earnings Attachment — with the correct table for
          each, the £1 employer admin charge, a cliff-edge warning,
          and how many paydays clear the debt.
        </p>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          By Muhammad Tauseef, CEO, PayrollCalc · Deduction tables
          checked 12 December 2026 against GOV.UK and the council
          tax regulations.
        </p>
      </section>

      <AttachmentOfEarningsCalculator />

      <p className="max-w-2xl text-sm leading-relaxed text-slate-500 dark:text-slate-400">
        No email, no sign-up: this calculator runs entirely in your
        browser. Choose your order type, enter your net pay, and
        the deduction appears on this page. If you only know your
        gross pay, work out net pay first with the{" "}
        <Link href="/take-home-pay-calculator" className={linkClass}>
          take-home pay calculator
        </Link>
        .
      </p>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          First, work out which order you actually have
        </h2>
        <p className={bodyClass}>
          An attachment of earnings order tells your employer to take
          money from your wages before you are paid and send it to
          whoever you owe. But that one sentence covers three
          different systems, with three different ways of deciding
          how much comes out, and using the wrong system&apos;s table
          is the most common reason a deduction looks
          &ldquo;wrong&rdquo; when it is actually right — or
          right-looking when it is wrong.
        </p>
        <ul className={listClass}>
          <li>
            <strong>Council tax attachment of earnings order.</strong>{" "}
            Once a magistrates&apos; court has granted your council a
            liability order for unpaid council tax, the council can
            issue this order itself, without another hearing. The
            deduction is a fixed percentage of your net pay, read off
            a statutory table. England and Wales use different
            tables. There is no protected-earnings figure set for you
            personally; the table&apos;s zero band is the only floor.
          </li>
          <li>
            <strong>Court attachment of earnings order.</strong> For a
            county court judgment, unpaid maintenance or a fine, the
            court sets two figures on the order itself: a normal
            deduction rate (the amount to take each payday) and a
            protected earnings rate (the minimum you must be left
            with). There is no percentage table. Maintenance and
            fines are &ldquo;priority&rdquo; orders; ordinary civil
            debts are &ldquo;non-priority&rdquo;, and the difference
            matters when pay is short, as explained below.
          </li>
          <li>
            <strong>Direct Earnings Attachment (DEA).</strong> For
            benefit overpayments, DWP or a local authority can
            instruct your employer directly, without a court order.
            This uses its own percentage table (0% to 20%) with a
            rule that total deductions cannot leave you below 60% of
            net earnings.
          </li>
        </ul>
        <p className={bodyClass}>
          Check the paperwork your employer or the council/court sent
          you: it names the type of order, the total owed, and — for
          court orders — your two rates. Then use the matching mode
          in the calculator. If you are self-employed, none of these
          can be used against you, because there is no employer to
          instruct; creditors must use other enforcement routes. In
          Scotland the equivalent is earnings arrestment under
          separate rules and tables, so do not use the figures on
          this page for a Scottish order.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Council tax: the percentage tables
        </h2>
        <p className={bodyClass}>
          For council tax, net earnings means pay after Income Tax,
          National Insurance and pension (superannuation)
          contributions. Overtime, commission, bonuses and statutory
          sick pay all count, so the deduction moves up and down with
          your pay. The percentage is set by law — Schedule 4 to the
          Council Tax (Administration and Enforcement) Regulations
          1992 — and neither the council nor your employer can agree
          a gentler rate under the same order. Your employer may also
          deduct £1 for each deduction towards admin costs, on top
          of the amount sent to the council.
        </p>
        <h3 className="text-base font-semibold text-slate-900 dark:text-slate-50">
          England — monthly net pay
        </h3>
        <BandTable
          head={["Net monthly pay", "Deduction rate", "Deduction range"]}
          rows={ENGLAND_MONTHLY_ROWS}
        />
        <h3 className="text-base font-semibold text-slate-900 dark:text-slate-50">
          England — weekly net pay
        </h3>
        <BandTable
          head={["Net weekly pay", "Deduction rate", "Deduction range"]}
          rows={ENGLAND_WEEKLY_ROWS}
        />
        <h3 className="text-base font-semibold text-slate-900 dark:text-slate-50">
          Wales — monthly net pay (orders made on or after 1 April
          2022)
        </h3>
        <BandTable
          head={["Net monthly pay", "Deduction rate"]}
          rows={WALES_MONTHLY_ROWS}
        />
        <p className={bodyClass}>
          Wales raised its thresholds in April 2022, so the same pay
          usually loses less there. Weekly Welsh bands run from 0%
          at £105 or less to 17% between £505.01 and £715, then 17%
          of the first £715 plus half the rest. Daily-paid tables
          exist for both countries too; the calculator applies them
          if you are paid daily, fortnightly or four-weekly.
        </p>
        <p className={bodyClass}>
          Two features of these tables catch everyone out. First, the
          percentage applies to your whole net pay, not just the part
          above the threshold. Second, that creates cliff edges: in
          England, monthly net pay of £900 loses 7%, which is{" "}
          {gbp.format(CLIFF_900.deduction)}. Net pay of £900.01 falls
          in the 12% band and loses{" "}
          {gbp.format(CLIFF_900_01.deduction)}. Earning a penny more
          costs £45 more in deduction. The same jump happens at
          £1,420 (12% = £170.40) versus £1,420.01 (17% = £241.40).
          The calculator warns you when your pay sits just above a
          cliff, because a small change — declining one overtime
          shift, or a pension contribution change — can move the
          deduction by far more than the pay change itself. Above
          the top threshold the rule softens into a marginal rate:
          half of every extra pound is taken, but the first £2,020
          (England monthly) is still only charged at 17%.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Council tax worked examples
        </h2>
        <p className={bodyClass}>
          <strong>Example 1 — mid-band pay, England.</strong> Jo takes
          home £1,600 a month and owes £1,360 under a liability
          order. £1,600 falls in the 17% band, so the deduction is{" "}
          {gbp.format(JO.deduction)} a month. With the
          employer&apos;s £1 admin charge, {gbp.format(JO.takeHome)}{" "}
          reaches Jo&apos;s bank. At {gbp.format(JO.deduction)} a
          month the debt clears in exactly {JO.paydaysToClear}{" "}
          paydays (5 × £272 = £1,360), plus{" "}
          {gbp.format(JO.totalAdminCharges)} of admin fees across the
          life of the order. In Wales the same £1,600 is in the 12%
          band: {gbp.format(JO_WALES.deduction)} a month, and the
          same debt takes {JO_WALES.paydaysToClear} paydays (seven
          of £192 and a final {gbp.format(JO_WALES.finalDeduction)}).
        </p>
        <p className={bodyClass}>
          <strong>Example 2 — higher pay, England.</strong> Net pay of
          £2,500 a month: 17% of the first £2,020 is £343.40, and
          half of the remaining £480 is £240, so the deduction is{" "}
          {gbp.format(HIGH_2500.deduction)}, plus £1 admin.
          Take-home after the order is {gbp.format(HIGH_2500.takeHome)}.
          At £3,000 net the deduction is £343.40 + £490 ={" "}
          {gbp.format(HIGH_3000.deduction)}. This is why council tax
          attachments clear large arrears quickly for higher earners
          — and why they feel so severe.
        </p>
        <p className={bodyClass}>
          <strong>Example 3 — low pay.</strong> Net monthly pay of
          £280 in England is in the zero band:{" "}
          {gbp.format(LOW_280.deduction)} is deducted that payday,
          and no £1 admin charge arises on a deduction that was not
          made. The order does not disappear; if overtime lifts net
          pay to £500 the next month, the 3% band applies and{" "}
          {gbp.format(LOW_500.deduction)} is deducted. At £800 net,
          England takes 7% ({gbp.format(PAY_800_ENG.deduction)})
          while Wales takes 5% ({gbp.format(PAY_800_WAL.deduction)})
          — same person, same pay, different table.
        </p>
        <p className={bodyClass}>
          <strong>Example 4 — two council orders.</strong> A council
          can have at most two attachment orders running against your
          wages at once, for two separate council tax debts. The
          second order applies to what is left after the first. On
          £1,600 net in England, the first order takes{" "}
          {gbp.format(TWO_ORDERS.deduction)}, leaving £1,328; that
          falls in the 12% band, so the second takes{" "}
          {gbp.format(TWO_ORDERS.secondDeduction)}. Combined
          deduction {gbp.format(TWO_ORDERS.totalDeduction)}, plus up
          to £2 of admin charges — over a quarter of take-home pay.
          If a second order lands, that combined figure, not either
          order alone, is what to budget around.
        </p>
        <p className={bodyClass}>
          <strong>Example 5 — weekly pay.</strong> Net weekly pay of
          £400 in England is in the 17% band:{" "}
          {gbp.format(WEEKLY_400.deduction)} deducted. At £600 a
          week, the deduction is £85.85 (17% of £505) plus half of
          £95 (£47.50), totalling {gbp.format(WEEKLY_600.deduction)}.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Court orders: normal deduction rate and protected earnings
          rate
        </h2>
        <p className={bodyClass}>
          A court attachment of earnings order works completely
          differently. The order itself states the normal deduction
          rate — the fixed amount your employer must take each payday
          — and the protected earnings rate — the minimum take-home
          the court has decided you need, taking account of your
          resources, needs and dependants. Your employer must start
          deductions from the next payday (unless it is within 7 days
          of the order arriving), must tell you in writing about each
          deduction with your payslip, and may take an extra £1
          towards admin costs. The £1 can take you below your
          protected earnings rate, but not below the National Minimum
          Wage, and it cannot be taken at all in a payday where no
          deduction was possible. Employers and employees can be
          fined for not deducting, or for giving false earnings
          information.
        </p>
        <p className={bodyClass}>
          Priority vs non-priority decides what happens in a short
          month. Priority orders (maintenance and fines) carry the
          unpaid difference forward to the next payday. Non-priority
          orders (county court judgments and other civil debts) do
          not — the shortfall is simply not collected that payday,
          though the debt itself remains.
        </p>
        <p className={bodyClass}>
          Worked example, following the GOV.UK method. Your protected
          earnings rate is £150 a week and the normal deduction rate
          is £25.
        </p>
        <ul className={listClass}>
          <li>
            <strong>Full deduction possible:</strong> earnings £190.
            Deduct {gbp.format(COURT_FULL.deduction)} for the court
            plus £1 admin; you are paid {gbp.format(COURT_FULL.takeHome)}.
          </li>
          <li>
            <strong>Short month, priority order:</strong> earnings
            £170. Only £20 can be taken without breaching protected
            earnings, so {gbp.format(COURT_SHORT.deduction)} goes to
            the court, £1 admin, you are paid{" "}
            {gbp.format(COURT_SHORT.takeHome)}, and the missing{" "}
            {gbp.format(COURT_SHORT.arrearsCarriedOut)} is added to
            next payday&apos;s deduction. Next week at £190, the
            deduction is {gbp.format(COURT_NEXT.deduction)} plus £1,
            and you are paid {gbp.format(COURT_NEXT.takeHome)}.
          </li>
          <li>
            <strong>Short month, non-priority order:</strong> same
            £170 week, same £20 deduction — but the £5 shortfall is
            not carried forward. Next week at £190 the deduction is
            back to the normal £25 plus £1.
          </li>
          <li>
            <strong>Below protected earnings:</strong> earnings £140
            against a £150 protected rate. Nothing can be deducted
            and no £1 admin can be taken. For a priority order, both
            the £25 deduction and the £10 protected-earnings
            shortfall carry forward, so next payday&apos;s protected
            rate becomes {gbp.format(COURT_BELOW.protectedNextPayday)};
            at £190 of earnings only £30 of the £50 due can be taken.
            For a non-priority order, nothing carries. Either way,
            the employer must tell the Centralised Attachment of
            Earnings Payments (CAPS) office that no deduction could
            be made.
          </li>
        </ul>
        <p className={bodyClass}>
          If your pay period changes — an extra payday, or holiday
          pay in advance covering five weeks — the employer pro-rates
          both rates by days rather than applying a full
          month&apos;s deduction to a part-month&apos;s pay. The
          calculator&apos;s court mode does this pro-rating for you.
          If the protected earnings rate is set so high that
          deductions will never be possible, the employer writes to
          CAPS and the issuing court; if your circumstances change,
          you can ask the court to vary the rates — the calculator
          cannot change them, but it can show you exactly what a
          varied rate would mean for your take-home pay before you
          apply. Where several court orders exist, priority orders
          are deducted first in the order they were made, then
          non-priority orders in date order, and two or more
          non-priority orders can be consolidated into one.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Direct Earnings Attachments: the third table
        </h2>
        <p className={bodyClass}>
          Benefit overpayments are recovered by Direct Earnings
          Attachment, instructed by DWP or a local authority without
          a court order. The deduction is a percentage of net
          earnings, and total deductions under a DEA and other orders
          combined must leave you at least 60% of your net earnings,
          although the employer&apos;s £1 admin charge can dip below
          that floor.
        </p>
        <BandTable
          head={["Weekly net earnings", "Monthly net earnings", "Deduction rate"]}
          rows={DEA_ROWS}
        />
        <p className={bodyClass}>
          On £1,600 net monthly pay a DEA takes {DEA_1600.rate}%,
          which is {gbp.format(DEA_1600.deduction)} — noticeably less
          than the {gbp.format(JO.deduction)} a council tax order
          takes from the same pay in England, which is exactly why
          identifying your order type comes first. On £2,500 net, a
          DEA takes 20% ({gbp.format(DEA_2500.deduction)}), against{" "}
          {gbp.format(HIGH_2500.deduction)} for council tax. If you
          are paid fortnightly or four-weekly, net pay is divided by
          two or four, the weekly table applied, and the result
          multiplied back.
        </p>
        <p className={bodyClass}>
          A warning about tables you will find elsewhere: the 0–20%
          DEA percentages are widely copied onto pages describing
          court attachment orders, where they do not belong. A court
          order has no percentage table — it has your personal normal
          deduction and protected earnings rates. If a page tells you
          a court will take 11% or 15% of your pay, it is describing
          a DEA (or a fines table) and your real deduction will be
          whatever your order says.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          What counts as earnings
        </h2>
        <p className={bodyClass}>
          Deductions can be made from wages and salary, fees,
          bonuses, commission, overtime, occupational pensions and
          compensation payments, Statutory Sick Pay, and contractual
          sick, maternity, paternity, adoption and redundancy pay —
          broadly, payments your employer makes under your contract,
          including pay in lieu of notice. Deductions cannot be made
          from social security benefits, allowances or credits,
          disability pensions or allowances, guaranteed minimum
          pensions, amounts paid by a Northern Ireland government
          department or from outside the UK, or from Statutory
          Maternity, Paternity, Adoption, Redundancy, Parental
          Bereavement or Neonatal Care Pay. The practical point: if
          your pay packet mixes attachable and non-attachable
          elements — contractual maternity pay on top of Statutory
          Maternity Pay, for instance — the percentage or
          protected-earnings test applies to the attachable part.
          Enter attachable net pay in the calculator, not headline
          net pay. Our{" "}
          <Link href="/maternity-pay-calculator" className={linkClass}>
            maternity pay calculator
          </Link>{" "}
          and{" "}
          <Link href="/ssp-calculator" className={linkClass}>
            SSP calculator
          </Link>{" "}
          help separate the elements, and the{" "}
          <Link href="/payslip-calculator" className={linkClass}>
            payslip calculator
          </Link>{" "}
          shows how the deduction should appear on your payslip.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          What to do if the deduction leaves you short
        </h2>
        <ul className={listClass}>
          <li>
            <strong>Check the maths first.</strong> Most disputes are
            table mix-ups, cliff edges, or a second order nobody
            mentioned. Re-run your exact net pay here and compare with
            your payslip; your employer must tell you each deduction
            in writing.
          </li>
          <li>
            <strong>Council tax:</strong> the rate is fixed by law, so
            the council cannot lower it under the same order — but it
            can withdraw or suspend the order if you agree a payment
            arrangement, and it must stop once the debt is paid.
            Contact the council before the first deduction if you can;
            after that, paying the balance in full stops the order,
            and any direct payments must be reported so the employer
            is updated. Check whether your bill itself is right with
            our{" "}
            <Link href="/council-tax-calculator" className={linkClass}>
              council tax calculator
            </Link>
            , including discounts and support you may have missed.
          </li>
          <li>
            <strong>Court order:</strong> apply to the court to vary
            the normal deduction or protected earnings rate if your
            circumstances have changed. Bring a budget; the protected
            rate is meant to reflect your needs and dependants.
          </li>
          <li>
            <strong>DEA:</strong> ask DWP or the local authority to
            reduce the deduction if it causes hardship; the 60% floor
            is a minimum protection, not a guarantee of affordability.
          </li>
          <li>
            <strong>Changing jobs:</strong> deductions stop with that
            employer, who must notify the council or court (14 days
            for council tax orders, 10 days for court orders). The
            debt does not stop — expect the order to follow you to a
            new employer, and tell the council/court about employment
            changes promptly.
          </li>
          <li>
            <strong>Free debt advice:</strong> National Debtline,
            StepChange and Citizens Advice can check whether an
            attachment is lawful, whether a breathing-space or other
            debt option would pause enforcement, and whether the
            underlying debt is even yours. This page is information,
            not debt advice.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          How long an attachment of earnings order lasts — and how
          it ends
        </h2>
        <p className={bodyClass}>
          There is no fixed term: an order runs payday to payday
          until the total debt on it is paid in full. How long that
          takes is simply the debt divided by what comes out each
          payday — the £1,360 council tax debt in Example 1 clears
          in five monthly deductions of £272 — but only while pay
          stays steady. A month in the table&apos;s zero band, or a
          court payday where protected earnings leave nothing to
          take, collects nothing and stretches the timeline; on a
          priority court order the missed amount also carries
          forward, while on a non-priority order it does not,
          though the debt itself remains either way.
        </p>
        <p className={bodyClass}>
          Paying the balance in full is the cleanest way to end an
          order. Short of that, a council can withdraw or suspend a
          council tax order if you agree a payment arrangement (the
          percentage itself cannot be renegotiated), a court can
          vary the normal deduction or protected earnings rate on
          its order if your circumstances change, and DWP or the
          local authority can be asked to reduce a DEA that causes
          hardship. Your employer cannot stop or reduce deductions
          on your say-so, and changing jobs only ends deductions
          with that employer — the debt remains and the order can
          be reissued to a new employer.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          For employers: running the deduction correctly
        </h2>
        <p className={bodyClass}>
          Start council tax deductions as soon as possible after the
          order arrives and court deductions from the next payday
          (unless within 7 days). Deduct on attachable net earnings
          each payday — recalculating every time, because overtime
          and sick pay change the band — tell the employee in writing
          with the payslip, take no more than £1 per order per
          deduction for admin, and remit promptly: council tax
          deductions by the 19th of the following month, court
          deductions to the magistrates&apos; court or CAPS as the
          order directs (cheque or Bacs; CAPS cannot take standing
          orders or Direct Debits). Notify the council within 14
          days, or the court/CAPS within 10 days, if the employee
          leaves or was never employed by you. Never run more than
          two council tax orders at once, apply court priority orders
          before non-priority ones, and stop the moment the total is
          cleared — over-deducting beyond the debt is the commonest
          employer error after using the wrong table. Check the £1
          admin charge never breaches the{" "}
          <Link href="/minimum-wage-calculator" className={linkClass}>
            minimum wage
          </Link>{" "}
          floor in court cases. Child maintenance deductions follow
          their own rules; our{" "}
          <Link href="/cms-calculator" className={linkClass}>
            CMS calculator
          </Link>{" "}
          covers those, and student loan deductions are separate
          again — see the{" "}
          <Link
            href="/student-loan-repayment-calculator"
            className={linkClass}
          >
            student loan repayment calculator
          </Link>{" "}
          for how they stack alongside an attachment.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Methodology and limitations
        </h2>
        <p className={bodyClass}>
          Council tax mode reads the percentage from the statutory
          table for your country and pay frequency and applies it to
          the whole of net pay, with the top-band rule of 17% of the
          last threshold plus 50% of the remainder; a second order is
          calculated on pay left after the first. Court mode deducts
          the lower of the amount due (normal deduction rate plus any
          carried arrears, pro-rated by days where entered) and the
          amount available above protected earnings, carrying
          shortfalls forward for priority orders only. DEA mode
          applies the standard-rate 0–20% table and then cuts the
          deduction down if total deductions would leave less than
          60% of net earnings. Fortnightly and four-weekly pay is
          converted through the weekly table. The £1 admin charge is
          added per order per payday a deduction is made. The payoff
          timeline divides the debt by this payday&apos;s deduction
          and assumes pay stays constant, so variable overtime,
          bonuses or sick pay will move the real clear date.
        </p>
        <p className={bodyClass}>
          Sources, checked 12 December 2026: GOV.UK &ldquo;Make debt
          deductions from an employee&apos;s pay&rdquo; for court
          orders, priority rules, the £1 charge and what counts as
          earnings; Schedule 4 to the Council Tax (Administration and
          Enforcement) Regulations 1992 for the England tables and
          the 2022 Wales amendment regulations for the Welsh tables;
          DWP and council employer guidance for the DEA table and 60%
          protection. Limitations: the DEA higher-rate table that
          applies in some benefit-fraud cases is not modelled — your
          DEA letter states which table applies; Scotland&apos;s
          earnings arrestment and Northern Ireland&apos;s separate
          rules are not calculated; the National Minimum Wage floor
          under the court £1 charge depends on hours and age and is
          flagged rather than computed; and multiple court orders are
          explained but only one is calculated at a time. The order
          paperwork from the council, court or DWP is always the
          final word, and free regulated debt advice is available
          from National Debtline, StepChange and Citizens Advice.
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

      <RelatedCalculators href="/attachment-of-earnings-calculator" />
      <ShareButtons />
      <ReviewCard />
      <SubscribeBox />
    </div>
  );
}
