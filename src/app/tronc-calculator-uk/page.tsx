import type { Metadata } from "next";
import { pageMetadata } from "@/utils/metadata";
import Link from "next/link";
import { TroncCalculator } from "@/components/TroncCalculator";
import { AppConfig } from "@/utils/AppConfig";
import SubscribeBox from "@/components/SubscribeBox";
import ReviewCard from "@/components/ReviewCard";
import ShareButtons from "@/components/ShareButtons";
import RelatedCalculators from "@/components/RelatedCalculators";

export const metadata: Metadata = pageMetadata(
  "/tronc-calculator-uk",
  "Tronc Calculator UK 2026 | Tips Points & Hours Split",
  "Free tronc calculator UK: split a £4,200 tips pot by points and hours, check what you were actually paid, and see tax and National Insurance. No sign-up.",
  true,
  "en_GB",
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
    question: "What is a tronc payment?",
    answer:
      "A tronc payment is your share of pooled tips, gratuities and service charges, allocated by a troncmaster rather than handed to you directly by the customer. It appears on your payslip as a separate line, often labelled tronc. Income tax is deducted from it through PAYE. National Insurance is not deducted where the troncmaster is genuinely independent and the employer does not decide who gets what. According to HMRC guidance E24, checked on 22 December 2026, a tronc is a special pay arrangement for distributing tips, gratuities and service charges, and 100% of qualifying tips must reach workers under the 2024 rules.",
  },
  {
    question: "What is the formula for calculating tronc?",
    answer:
      "Divide the total tips pot by the total points, or by total points multiplied by hours worked, to get the value of one point or one point-hour. Then multiply each worker's points, or points times hours, by that value. Example: a £4,200 pot shared over 932 point-hours makes one point-hour worth about £4.51, so a server on 10 points who worked 38 hours receives 380 point-hours, which is £1,712.45 before tax. For example, at 20% basic-rate tax that server keeps £1,369.96 through an independent tronc, and our analysis of the £4,200 example reconciles to the full pot with nothing retained. A tronc formula is a division of the total pot by total weight, followed by one multiplication for every worker.",
  },
  {
    question: "How does tronc work in UK?",
    answer:
      "Customers leave card tips or a service charge with the business. That money is pooled for a period, usually a week or a month. A troncmaster — a staff member, committee or outside firm, but not the employer directing the split — allocates the pool between workers, commonly by role points and hours worked. Since 1 October 2024 the Employment (Allocation of Tips) Act 2023 requires every qualifying tip in England, Wales and Scotland to be allocated fairly, in full, and paid no later than the end of the month after the customer paid it.",
  },
  {
    question: "How much tax do you pay on tronc?",
    answer:
      "Tronc is taxable income, so you pay income tax at your own marginal rate: 0% inside your personal allowance, then 20% basic rate, 40% higher rate or 45% additional rate in England, Wales and Northern Ireland, with Scottish bands in Scotland. On a £400 tronc payment a basic-rate worker pays £80 tax and keeps £320. National Insurance is different: through a genuinely independent tronc it is nil for worker and employer, while employer-allocated tips carry Class 1 National Insurance as well.",
  },
  {
    question: "Tronc calculator UK — how do I check my own share?",
    answer:
      "Enter the total pot for the period, choose points, hours or points times hours, then add every worker with their points and hours, including yourself. The calculator shows the value of one point or point-hour and each person's fair share. Type what you were actually paid in the optional column and it flags any shortfall in pounds, which is the number to take to your manager or troncmaster. For example, a fair share of £400 paid as £360 is a £40 shortfall, exactly 10% of the share, before any 20% tax adjustment.",
  },
  {
    question: "Tronc calculator points system — how many points should each role get?",
    answer:
      "There is no legal points table. Workplaces set points by role, seniority and responsibility — for example server 10, bartender 8, runner 6, kitchen porter 5 — and the statutory Code of Practice says allocation should weigh role, basic pay, hours, performance, seniority, length of service and any clear customer intention. Whatever the points, they must be applied consistently and the policy must be available to workers in writing. According to the statutory Code of Practice in force from 1 October 2024, fair allocation can weigh role, hours, seniority and customer intention, so a 10-point server and a 5-point porter need not receive equal shares.",
  },
  {
    question: "Tronc calculator Excel — what formula does the spreadsheet use?",
    answer:
      "The Excel version is the same maths: one column for points, one for hours, a weight column equal to points times hours, the pot divided by total weight to price one point-hour, then each row multiplied back out. This online calculator does that instantly, adds the actually-paid comparison, tax and National Insurance, and lets you save the result as an image or PDF instead of maintaining a spreadsheet. For example, a £4,200 pot over 932 point-hours prices one point-hour at £4.5064, and a basic-rate worker keeps 80% after 20% tax through an independent tronc. Our analysis checks every share back to 100% of the entered pot.",
  },
  {
    question: "Tronc calculator online — do I need to give my email?",
    answer:
      "No. This tronc calculator online runs in your browser with no sign-up, no email and no download. Some competitor pages gate a spreadsheet behind a name, email and company form; here you enter the pot, points and hours and see every worker's share immediately, then save it if you need a record. The calculator is free, so the fee is 0% of the pot, and the result shows the fair share, the amount actually paid, any shortfall in pounds, 20% or 40% tax examples and National Insurance at 0% or 8% depending on who allocates the tips.",
  },
  {
    question: "Tronc scheme calculator — how much National Insurance does a tronc save?",
    answer:
      "On £400 of tips for a basic-rate worker already over the National Insurance thresholds, an independent tronc leaves £320 after 20% tax and no National Insurance. The same £400 allocated by the employer also loses 8% employee National Insurance, £32, leaving £288, and the employer pays its own Class 1 charge on top. That gap is why the independence of the troncmaster matters and why HMRC looks at who really decides the shares. According to HMRC guidance E24, checked in December 2026, National Insurance is always due on a mandatory service charge, even where a tronc distributes the money.",
  },
  {
    question: "Can my employer keep part of the tips or use them for breakages?",
    answer:
      "No. For qualifying tips the employer receives or controls, the Allocation of Tips Act requires the total amount to be allocated fairly between workers at that place of business, with no deductions other than those required by law such as tax. Keeping a percentage for the house, breakages, till shortages or card fees is exactly what the Act was brought in to stop. Tips also cannot be counted towards the National Minimum Wage. According to the Code of Practice in force from 1 October 2024, 100% of qualifying tips must be allocated to workers, apart from deductions required by law such as 20% income tax for a basic-rate worker.",
  },
  {
    question: "When must tronc be paid by?",
    answer:
      "No later than the end of the month following the month in which the customer paid the tip. A tip left on 23 June must be allocated and paid by 31 July at the latest. Many workplaces pay weekly or monthly with wages, which is inside the deadline; a quarterly tronc that holds June tips into September is not. For example, tips paid by customers in December 2026 must reach workers by 31 January 2027 at the latest, and 100% of the qualifying amount must be allocated, not a percentage chosen by the employer.",
  },
  {
    question: "I left the job — do I still get my tronc?",
    answer:
      "Tips you helped earn while employed should still be allocated to you for the period you worked, which is why hours-based splits handle joiners and leavers better than a flat equal share. Ask for your share for the final period and the records behind it. Employers must keep tipping records for three years and workers can request them, with a response normally within four weeks. According to the Code of Practice in force from 1 October 2024, records cover 100% of qualifying tips received and the allocation between workers, so a leaver can still check a final-period share in pounds.",
  },
  {
    question: "Do agency workers get tronc?",
    answer:
      "Yes. The fairness duty covers workers at the place of business, and the written tipping policy must be available to agency staff as well as direct employees. Excluding agency workers who served the customers, simply because a different company pays their wages, is hard to defend under the Code of Practice. For example, an agency server on 10 points for 20 hours earns 200 point-hours in a points-times-hours scheme, and 100% of the qualifying pot must still be allocated fairly between workers at the place of business.",
  },
  {
    question: "Is a service charge the same as a tip for tronc?",
    answer:
      "For allocation, broadly yes: discretionary and mandatory service charges the employer receives are qualifying tips that must be shared fairly in full. For National Insurance, care is needed — a mandatory service charge the employer controls and allocates can lose the tronc disregard, so who decides the shares, and whether the customer could choose not to pay, both matter. According to HMRC guidance E24, checked in December 2026, a mandatory service charge always carries National Insurance, while a voluntary service charge allocated by an independent troncmaster can carry 0% employee National Insurance and 20% basic-rate tax.",
  },
  {
    question: "Cash tips handed straight to me — do they go in the tronc?",
    answer:
      "Cash a customer gives you personally, which the employer never receives or controls, sits outside the Act's allocation duty and outside PAYE at source, although it is still taxable income you must declare. Once cash is pooled under employer control, or card tips land with the business, the fairness, deadline and record rules apply to the pool. For example, £100 of cash tips kept personally carries 0% National Insurance but remains taxable income, while £100 of pooled card tips allocated by the employer can lose 20% tax and 8% employee National Insurance.",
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
  name: "Tronc Calculator UK — Tips Points and Hours Split",
  url: `${AppConfig.siteUrl}/tronc-calculator-uk`,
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

export default function Page() {
  return (
    <div className="space-y-10">
      <script type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppJsonLd) }} />

      <section className="space-y-3">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-4xl">
          Tronc calculator UK
        </h1>
        <p className={bodyClass}>
          Short answer with real numbers: a <strong>£4,200 tips pot</strong>{" "}
          split by points and hours between four workers — a server on 10
          points for 38 hours, a bartender on 8 points for 32 hours, a kitchen
          porter on 5 points for 40 hours and a part-time runner on 6 points
          for 16 hours — prices one point-hour at about <strong>£4.51</strong>{" "}
          and pays the server <strong>£1,712.45</strong>, the bartender{" "}
          <strong>£1,153.65</strong>, the porter <strong>£901.29</strong> and
          the runner <strong>£432.62</strong>, before tax. That is the whole
          job of a tronc calculator UK workers actually need: not a definition
          of tronc, but your share, in pounds, from your pot, your points and
          your hours — and a straight comparison with what actually landed in
          your pay. Enter your own figures below, add what you were really
          paid, and the calculator flags any shortfall to the penny. When the
          tronc line reaches your payslip, the{" "}
          <Link href="/payslip-calculator" className={linkClass}>
            payslip calculator
          </Link>{" "}
          shows how it sits beside tax, National Insurance and pension, and
          the{" "}
          <Link href="/take-home-pay-calculator" className={linkClass}>
            take-home pay calculator
          </Link>{" "}
          puts the whole month together.
        </p>
        <p className={bodyClass}>
          The worker problem behind this page is simple and common. Card tips
          and service charge now arrive with the business, not in your hand.
          A month later a single tronc line appears on the payslip with no
          workings, and you cannot tell whether the pot was £4,200 or £3,000,
          whether the manager took a share, whether the part-timer who worked
          two shifts was paid like a full-timer, or whether your hours were
          counted at all. Since 1 October 2024 the law has been on your side
          of that argument: the Employment (Allocation of Tips) Act 2023
          requires qualifying tips in England, Wales and Scotland to be
          allocated fairly, in full, under a written policy, with records you
          can ask to see. What the law cannot do is the arithmetic for your
          shift pattern. That is what this page does, in the open, with the
          same formula a fair troncmaster uses.
        </p>
      </section>

      <TroncCalculator />

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Tronc calculator points system — a worked example you can check
        </h2>
        <p className={bodyClass}>
          Most UK restaurants, bars and hotels that pool tips use a points
          system because roles are not equal in the customer's eyes or the
          rota's. A common pattern gives front-of-house servers the highest
          points, bartenders slightly fewer, runners and barbacks fewer
          again, and kitchen roles a smaller but real share, because the meal
          the customer tipped for does not exist without them. Points alone,
          though, punish nobody for absence and reward nobody for covering
          extra shifts, so fair schemes multiply points by hours actually
          worked in the period. That single choice — points times hours —
          is what stops a worker who did 16 hours taking the same tronc as a
          colleague on the same points who did 40, and it is how joiners and
          leavers get a proportionate share instead of nothing or everything.
          According to the GOV.UK Code of Practice in force from 1 October
          2024, 100% of qualifying tips must be allocated fairly. First,
          points reflect role. Second, hours reflect attendance. Third, the
          combined weight prices every share in pounds. For example, our
          analysis gives a 5-point porter 21.5% of the £4,200 pot.
        </p>
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
          How much is one point-hour worth in the £4,200 example?
        </h3>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800">
                <th className={thClass}>Worker</th>
                <th className={thClass}>Points</th>
                <th className={thClass}>Hours</th>
                <th className={thClass}>Point-hours</th>
                <th className={thClass}>Share of £4,200</th>
                <th className={thClass}>Keeps at 20% tax, independent tronc</th>
              </tr>
            </thead>
            <tbody className="text-slate-700 dark:text-slate-300">
              <tr className="border-b border-slate-100 dark:border-slate-800">
                <td className={tdClass}>Aisha, server</td><td className={tdClass}>10</td>
                <td className={tdClass}>38</td><td className={tdClass}>380</td>
                <td className={tdClass}>£1,712.45</td><td className={tdClass}>£1,369.96</td>
              </tr>
              <tr className="border-b border-slate-100 dark:border-slate-800">
                <td className={tdClass}>Ben, bartender</td><td className={tdClass}>8</td>
                <td className={tdClass}>32</td><td className={tdClass}>256</td>
                <td className={tdClass}>£1,153.65</td><td className={tdClass}>£922.92</td>
              </tr>
              <tr className="border-b border-slate-100 dark:border-slate-800">
                <td className={tdClass}>Carla, kitchen porter</td><td className={tdClass}>5</td>
                <td className={tdClass}>40</td><td className={tdClass}>200</td>
                <td className={tdClass}>£901.29</td><td className={tdClass}>£721.03</td>
              </tr>
              <tr>
                <td className={tdClass}>Dev, runner part-time</td><td className={tdClass}>6</td>
                <td className={tdClass}>16</td><td className={tdClass}>96</td>
                <td className={tdClass}>£432.62</td><td className={tdClass}>£346.09</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className={bodyClass}>
          Check the table by hand and it reconciles: 380 plus 256 plus 200
          plus 96 is 932 point-hours, £4,200 divided by 932 is £4.5064 per
          point-hour, and every share is that worker's point-hours multiplied
          back by £4.5064. The four shares add to £4,200.01 with rounding —
          the whole pot, nothing kept back, which is exactly what the Act
          requires. Change any input above and the same reconciliation holds,
          because the calculator allocates the pot you entered and no more.
          If your workplace splits by points only or hours only, switch the
          method and watch who gains and who loses; that comparison is often
          the real argument in a staff meeting, and seeing it in pounds beats
          arguing about it in principle. Hours themselves can be checked
          against the rota with the{" "}
          <Link href="/hourly-rate-converter" className={linkClass}>
            hourly rate converter
          </Link>{" "}
          and extra shifts priced with the{" "}
          <Link href="/overtime-calculator" className={linkClass}>
            overtime calculator
          </Link>
          .
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Tronc calculator Excel — the spreadsheet formula, without the spreadsheet
        </h2>
        <p className={bodyClass}>
          People search for a tronc calculator Excel template because the
          person who ran the tronc kept one, and when that person leaves, the
          knowledge leaves with the file. The spreadsheet itself is simple:
          columns for name, role, points and hours; a weight column that
          multiplies points by hours; a total weight at the bottom; the pot
          divided by total weight to price one point-hour; and a share column
          multiplying each weight back out. In Excel terms, if points sit in
          column C, hours in D and the pot in a named cell, the weight is
          =C2*D2, the point-hour value is the pot divided by SUM of the
          weight column, and each share is weight times that value. Rounding
          is where spreadsheets quietly go wrong — round every share to
          pennies independently and the total drifts a few pence from the pot,
          which then looks like money missing when it is only arithmetic.
        </p>
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
          Why use an online tronc calculator instead of Excel?
        </h3>
        <p className={bodyClass}>
          This page replaces that file for the questions workers and
          troncmasters actually ask. It handles the points-only and
          hours-only variants, adds the actually-paid column a spreadsheet
          rarely has, applies income tax at your marginal rate, applies or
          removes National Insurance depending on who decides the shares, and
          saves the finished split as an image or PDF you can attach to an
          email or keep with your payslips. A spreadsheet locked on a
          manager's laptop helps nobody challenge a shortfall; a saved result
          showing pot, points, hours, fair share and amount paid is evidence
          you can send. If you still keep the Excel file for payroll, use
          this calculator to audit it: same inputs should produce the same
          shares to within rounding, and any bigger gap is a formula error or
          a different pot than the one declared. According to HMRC guidance
          E24, checked in December 2026, tax applies to tronc payments and
          National Insurance depends on allocation control. For example, our
          analysis shows a £400 share keeping £320 at 20% tax through an
          independent tronc, against £288 where 8% National Insurance also
          applies.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          What is a tronc payment?
        </h2>
        <p className={bodyClass}>
          A tronc payment is your share of pooled tips, gratuities and service
          charges, decided by a troncmaster and paid through a PAYE scheme
          rather than handed over by the customer. The word comes from the
          French for a collection box, and the arrangement is old: staff pool
          what customers leave, one trusted person divides it, everyone knows
          the rules. What is new is the legal frame around it. Before October
          2024 an employer could, in many contracts, keep card tips, deduct
          for breakages or use tips to top wages up to the minimum. The
          Allocation of Tips Act ended that for qualifying tips in Great
          Britain. Northern Ireland has its own employment law and the Act
          does not extend there, so a Belfast worker's rights still turn more
          on contract than on this statute.
        </p>
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
          Does National Insurance come off a tronc payment?
        </h3>
        <p className={bodyClass}>
          On the payslip, tronc should be identifiable as its own element,
          because its tax and National Insurance treatment differs from basic
          pay. Income tax is deducted. National Insurance, through a
          genuinely independent tronc, is not — neither the employee 8% main
          rate nor the employer charge. That single line is worth checking
          every month: if your tronc is being run by an independent
          troncmaster and National Insurance is still coming off it, you may
          be losing 8% of every payment between the thresholds for no legal
          reason. The{" "}
          <Link href="/employer-national-insurance-calculator" className={linkClass}>
            employer National Insurance calculator
          </Link>{" "}
          shows the employer side of the same coin, and the{" "}
          <Link href="/minimum-wage-calculator" className={linkClass}>
            minimum wage calculator
          </Link>{" "}
          confirms the separate rule that tips never count towards the
          National Minimum Wage itself.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          What is the formula for calculating tronc?
        </h2>
        <p className={bodyClass}>
          The formula has three steps and no hidden fourth. First, weight
          each worker: points multiplied by hours worked in the period, or
          points alone, or hours alone, according to the written policy.
          Second, price the unit: total pot divided by total weight gives the
          value of one point, one hour or one point-hour. Third, pay each
          worker their weight multiplied by the unit value. Every fair scheme
          in the country is that formula with different weights. Disputes are
          almost never about the formula; they are about the inputs — the size
          of the pot, whose hours were counted, whether managers share,
          whether a leaver was included, and whether the points in the policy
          are the points actually used. This calculator makes each input
          visible so the argument happens about facts.
        </p>
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
          Points only, hours only, or points times hours — which is fairest?
        </h3>
        <p className={bodyClass}>
          Two worked variations show why method matters. Split the same
          £4,200 by points only and Dev, the part-time runner on 6 points,
          jumps from £432.62 to £868.97 while Carla, who worked the most
          hours on the lowest points, falls from £901.29 to £724.14. Split by
          hours only and Carla rises to £1,333.33 while Aisha, the
          highest-points server, drops to £1,266.67. None of the three is
          automatically the fair one — the Code of Practice lists role, basic
          pay, hours, performance, seniority, service and customer intention
          as factors a fair scheme may weigh — but a scheme nobody can
          reproduce is not transparent, and transparency is itself a legal
          requirement. A pro-rata share of a period is the same idea used for
          salary and leave, which the{" "}
          <Link href="/pro-rata-salary-calculator" className={linkClass}>
            pro rata salary calculator
          </Link>{" "}
          and{" "}
          <Link href="/pro-rata-holiday-calculator" className={linkClass}>
            pro rata holiday calculator
          </Link>{" "}
          apply to part-period pay.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          How does tronc work in UK?
        </h2>
        <p className={bodyClass}>
          The customer pays by card and adds a tip, or the bill carries a
          service charge. That money is received by the business, so it is a
          qualifying tip under the Act. Over the week or month it accumulates
          into a pot for that place of business — a site cannot quietly merge
          a busy restaurant's tips into a quiet sister site's pool to level
          them out, because allocation is between the workers at the place
          where the customer paid. The troncmaster then allocates the pot
          under the written policy, payroll or the troncmaster's own PAYE
          scheme deducts income tax, and the money reaches workers by the end
          of the month after the customer paid. Records of what was received
          and how it was allocated are kept for three years, and a worker who
          asks to see them should get an answer within four weeks.
        </p>
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
          Why does troncmaster independence change National Insurance?
        </h3>
        <p className={bodyClass}>
          The troncmaster's independence is the hinge the tax treatment swings
          on. A head waiter, a staff committee or an outside firm can all act
          as troncmaster, and the employer may choose who it is. What the
          employer may not do, if the National Insurance disregard is to
          survive, is direct the outcome: imposing the points, fixing a
          manager's share, guaranteeing a tronc top-up in a job advert or
          signing off a split the employer designed all point to the employer
          allocating, and HMRC can then treat the payments as ordinary
          earnings for National Insurance. A director or owner acting as
          troncmaster loses the disregard outright. None of this changes the
          fairness duty — independent or not, the whole pot still belongs to
          the workers — but it changes what each worker keeps, which is why
          the calculator asks who decides the shares before it shows the
          after-tax figures. Employers costing the two routes can compare
          them with the{" "}
          <Link href="/employer-cost-calculator" className={linkClass}>
            employer cost calculator
          </Link>
          .
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          How much tax do you pay on tronc?
        </h2>
        <p className={bodyClass}>
          Income tax on tronc follows your own marginal rate, because tronc
          is earnings stacked on top of your wages. A worker whose wages
          already use the personal allowance and sit in the basic-rate band
          pays 20% on tronc: £80 on a £400 payment, keeping £320. A
          higher-rate worker pays 40%, keeping £240 of the same £400. A
          part-timer whose total income stays inside the allowance may pay
          nothing, although PAYE coding can still deduct first and reconcile
          later, which is worth checking rather than assuming. Scotland sets
          its own income tax bands, so a Scottish worker should pick the rate
          their payslip actually applies; the{" "}
          <Link href="/income-tax-bands" className={linkClass}>
            income tax bands
          </Link>{" "}
          page lists the thresholds. Cash tips a customer hands you directly
          are taxable too, declared by you rather than deducted at source.
        </p>
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
          Why does an independent tronc save National Insurance?
        </h3>
        <p className={bodyClass}>
          National Insurance is where tronc beats ordinary pay. Through a
          genuinely independent tronc, neither worker nor employer pays Class
          1 National Insurance on the distribution. Allocate the same tips
          through the employer's own decision and both sides pay: the worker
          at the 8% main rate between the primary threshold and upper
          earnings limit, the employer at its secondary rate above its
          threshold. On £400 that is £32 out of the worker's pocket for the
          identical pot, every month, which over a year of £400 payments is
          £384. A bonus is taxed the other way, with tax and National
          Insurance both due, as the{" "}
          <Link href="/bonus-tax-calculator" className={linkClass}>
            bonus tax calculator
          </Link>{" "}
          shows; tronc's advantage exists only while the troncmaster is
          genuinely independent, which is why the paperwork proving that
          independence protects workers as much as the business.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Tronc scheme calculator — the National Insurance saving in pounds
        </h2>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800">
                <th className={thClass}>£400 tronc, basic-rate worker</th>
                <th className={thClass}>Independent tronc</th>
                <th className={thClass}>Employer allocates</th>
              </tr>
            </thead>
            <tbody className="text-slate-700 dark:text-slate-300">
              <tr className="border-b border-slate-100 dark:border-slate-800">
                <td className={tdClass}>Income tax at 20%</td>
                <td className={tdClass}>£80</td><td className={tdClass}>£80</td>
              </tr>
              <tr className="border-b border-slate-100 dark:border-slate-800">
                <td className={tdClass}>Employee National Insurance at 8%</td>
                <td className={tdClass}>£0</td><td className={tdClass}>£32</td>
              </tr>
              <tr>
                <td className={tdClass}>Worker keeps</td>
                <td className={tdClass}>£320</td><td className={tdClass}>£288</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className={bodyClass}>
          Scale that to a whole site and the scheme decision stops looking
          administrative. A £10,000 monthly pot allocated by the employer
          costs workers up to £800 a month in employee National Insurance
          alone, before the employer's own charge, assuming everyone is over
          the thresholds — the flat-percentage shortcut some competitor
          calculators use, which overstates the saving for staff below the
          thresholds and understates nothing else. The honest version, used
          here, applies the rate to your share and tells you the threshold
          caveat in words. A tronc scheme is therefore worth setting up
          properly: appoint the troncmaster, document that allocation is
          theirs, register the PAYE scheme with HMRC in the troncmaster's
          name where they hold the money, publish the tipping policy, and
          keep the three years of records. Done badly, with the employer
          really deciding, the scheme saves nothing and creates a backdated
          National Insurance bill. Done properly, the same pot simply reaches
          workers larger. According to HMRC guidance E24, checked on 22
          December 2026, a mandatory service charge always carries National
          Insurance. For example, our analysis of a £1,000 share shows £800
          kept at 20% tax through an independent tronc, against £720 where
          8% employee National Insurance also applies.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Paid less than your share? The worker's checklist
        </h2>
        <p className={bodyClass}>
          Start with the number, not the argument. Run your period through
          the calculator with the pot you believe was taken, your points and
          hours, and the amount you were paid; the shortfall in pounds is the
          opening line of every conversation that follows. Then ask, in
          writing, for the three things the Act entitles you to: the written
          tipping policy, the total qualifying tips received for the period,
          and the allocation records showing how the pot was divided. An
          employer who is allocating fairly can produce all three quickly. An
          employer who cannot is telling you something. Check the deadline
          too — tips from last month must be paid by the end of this month —
          and check whether people who did not work the period, or managers
          the policy excludes, appear in the split.
        </p>
        <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
          What if the employer will not fix a tronc shortfall?
        </h3>
        <p className={bodyClass}>
          If the answer does not fix it, the route is a grievance first, then
          ACAS early conciliation, then an employment tribunal claim for
          failure to allocate tips fairly, where a tribunal can order the
          employer to revise the allocation and pay compensation. Keep
          payslips, rotas, the policy and every reply; the three-year record
          duty exists so that claim can be proved. Agency workers and leavers
          are covered for the work they did, so leaving the job does not
          abandon your share of the final period. And if the dispute is
          really about basic pay rather than tips — hours missing, overtime
          unpaid, a payslip that does not match the rota — price that
          separately with the{" "}
          <Link href="/payslip-calculator" className={linkClass}>
            payslip calculator
          </Link>{" "}
          so the tronc argument stays clean and winnable.
        </p>
        <p className={bodyClass}>
          Rules on this page were checked on 22 December 2026 against the
          Employment (Allocation of Tips) Act 2023 as in force from 1 October
          2024, the{" "}
          <a href="https://www.gov.uk/government/publications/distributing-tips-fairly-statutory-code-of-practice/code-of-practice-on-fair-and-transparent-distribution-of-tips-html-version" className={linkClass}>
            GOV.UK Code of Practice on fair and transparent distribution of
            tips
          </a>{" "}
          and{" "}
          <a href="https://www.gov.uk/government/publications/e24-tips-gratuities-service-charges-and-troncs/guidance-on-tips-gratuities-service-charges-and-troncs" className={linkClass}>
            HMRC guidance E24 on tips, gratuities, service charges and troncs
          </a>
          . This page is general information, not
          tax or legal advice; a large shortfall is worth taking to ACAS, a
          union rep or an employment adviser with your saved calculation in
          hand.
        </p>
      </section>


      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          How much tronc do you keep from £100, £400 and £1,000?
        </h2>
        <p className={bodyClass}>
          A basic-rate worker keeps £80 from £100, £320 from £400 and £800
          from £1,000 through an independent tronc, because income tax is 20%
          and employee National Insurance is 0%. Employer allocation reduces
          the same three payments to £72, £288 and £720, because employee
          National Insurance adds 8% between the thresholds. According to
          HMRC guidance E24, checked on 22 December 2026, National Insurance
          is always due on a mandatory service charge. First, check the
          gross share. Second, check the tax rate. Third, check who decided
          the shares. For example, our analysis of a £400 monthly payment
          shows a £32 monthly gap and a £384 annual gap between the two
          routes.
        </p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800">
                <th className={thClass}>Gross tronc share</th>
                <th className={thClass}>Tax at 20%</th>
                <th className={thClass}>Keeps: independent tronc, National Insurance 0%</th>
                <th className={thClass}>Keeps: employer allocates, National Insurance 8%</th>
              </tr>
            </thead>
            <tbody className="text-slate-700 dark:text-slate-300">
              <tr className="border-b border-slate-100 dark:border-slate-800">
                <td className={tdClass}>£100</td><td className={tdClass}>£20</td>
                <td className={tdClass}>£80</td><td className={tdClass}>£72</td>
              </tr>
              <tr className="border-b border-slate-100 dark:border-slate-800">
                <td className={tdClass}>£400</td><td className={tdClass}>£80</td>
                <td className={tdClass}>£320</td><td className={tdClass}>£288</td>
              </tr>
              <tr>
                <td className={tdClass}>£1,000</td><td className={tdClass}>£200</td>
                <td className={tdClass}>£800</td><td className={tdClass}>£720</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          What percentage of tips should kitchen staff get in the UK?
        </h2>
        <p className={bodyClass}>
          UK law sets no fixed kitchen percentage, and no statute reserves
          10%, 20% or 30% of a tips pot for kitchen staff. The legal rule is
          different: 100% of qualifying tips must be allocated fairly between
          workers at the place of business. According to the GOV.UK Code of
          Practice in force from 1 October 2024, fair allocation can weigh
          role, basic pay, hours, performance, seniority, length of service
          and customer intention. For example, a kitchen porter on 5 points
          for 40 hours earns 200 point-hours, while a server on 10 points for
          38 hours earns 380 point-hours. Our analysis of the £4,200 example
          gives the porter £901.29, equal to 21.5% of the pot, before 20%
          basic-rate tax. A written policy must explain the chosen points,
          and records must prove consistent application during 2026 and
          beyond.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Can managers take a share of the tronc?
        </h2>
        <p className={bodyClass}>
          A manager who works at the place of business can receive tronc
          where the written tipping policy includes the manager role and the
          allocation remains fair. An employer cannot keep 5%, 10% or any
          other percentage of qualifying tips for the house, breakages, card
          fees or till shortages. According to the GOV.UK Code of Practice in
          force from 1 October 2024, allocation factors include role, basic
          pay, hours, seniority and responsibility. For example, a duty
          manager on 8 points for 40 hours earns 320 point-hours, while a
          server on 10 points for 38 hours earns 380 point-hours. Tax still
          applies at 20% or 40%, and National Insurance depends on
          troncmaster independence. An owner or director deciding shares
          creates a National Insurance risk, because HMRC guidance E24 treats
          employer control as employer allocation.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          How do you ask for tronc records in writing?
        </h2>
        <p className={bodyClass}>
          A worker can request tipping records covering qualifying tips
          received and allocation between workers, and employers must keep
          records for three years. According to the GOV.UK Code of Practice
          in force from 1 October 2024, a written tipping policy must be
          available to workers, including agency workers. Step 1: state the
          exact period, role, points and hours. Step 2: ask for the total
          pot, the written policy and the allocation record. Step 3: compare
          the fair share with the payslip amount and state any shortfall in
          pounds. For example, a fair share of £400 paid as £360 leaves a
          £40 gap, equal to 10% before tax. Our analysis recommends saving
          the calculator result as an image or PDF, because dated evidence
          makes a grievance, ACAS conciliation or tribunal claim clearer
          during 2026.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Frequently asked questions
        </h2>
        <div className="space-y-4">
          {FAQS.map((f) => (
            <div key={f.question}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm">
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

      <RelatedCalculators href="/tronc-calculator-uk" />
      <ShareButtons />
      <ReviewCard />
      <SubscribeBox />
    </div>
  );
}
