import type { Metadata } from "next";
import { pageMetadata } from "@/utils/metadata";
import Link from "next/link";
import SalaryOverpaymentCalculator from "@/components/SalaryOverpaymentCalculator";
import { AppConfig } from "@/utils/AppConfig";
import SubscribeBox from "@/components/SubscribeBox";
import ReviewCard from "@/components/ReviewCard";
import ShareButtons from "@/components/ShareButtons";
import RelatedCalculators from "@/components/RelatedCalculators";

export const metadata: Metadata = pageMetadata(
  "/salary-overpayment-repayment-calculator",
  "Salary Overpayment Repayment Calculator UK | Gross or Net?",
  "Work out the net cash you actually received from a gross salary overpayment, check the amount payroll is demanding, and build an affordable monthly repayment plan with a copy-ready letter.",
);

const bodyClass =
  "max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300";
const linkClass =
  "font-semibold text-brand-700 dark:text-brand-300 underline decoration-brand-300 underline-offset-2 hover:text-brand-800 dark:hover:text-brand-300";

const FAQS: { question: string; answer: string }[] = [
  {
    question: "How long does an employer have to claim back overpayment of salary in the UK?",
    answer:
      "While you still work there, the deduction right for a genuine overpayment has no simple expiry date. If the employer has to sue, the usual court period is six years in England, Wales and Northern Ireland and five years in Scotland, with the start date sometimes disputed for mistakes. Take advice on old claims and do not ignore letters.",
  },
  {
    question: "Do I repay the gross or the net amount after tax?",
    answer:
      "Normally the net amount you actually received. Payroll corrects tax and National Insurance with HMRC. If you are asked for gross, ask in writing how the tax correction puts you back in the right position.",
  },
  {
    question: "Can my employer deduct an overpayment without my permission?",
    answer:
      "For a genuine overpayment of wages, section 14 of the Employment Rights Act 1996 removes the usual consent requirement. Acas still expects the employer to tell you first, talk to you and agree how it is repaid, especially for large amounts.",
  },
  {
    question: "Can an employer deduct the whole overpayment from final pay?",
    answer:
      "In law a genuine overpayment can be deducted from final wages and there is no general cap. Accuracy, notice, employer policy and hardship still matter, so agree a plan before the final payroll if you can.",
  },
  {
    question: "What if the overpayment is found after I have left?",
    answer:
      "The employer should write with a breakdown and ask for repayment, by instalments if needed. If you refuse a genuine debt, it may make a court claim. You can still dispute the amount and ask for the calculation.",
  },
  {
    question: "Can I refuse to repay a salary overpayment?",
    answer:
      "You can dispute the existence, amount, gross or net basis and speed of repayment. Refusing a genuine, correctly calculated net overpayment only because payroll made the mistake is unlikely to succeed. Narrow defences such as change of position need advice and evidence.",
  },
  {
    question: "How do I repay a salary overpayment?",
    answer:
      "Get the breakdown in writing, check it against payslips, confirm the net figure, agree instalments you can afford, get the agreement in writing, and check each payslip until the debt clears.",
  },
  {
    question: "What should a salary overpayment repayment letter say?",
    answer:
      "It should ask for gross and net figures by pay period, how tax and National Insurance are being corrected, and the policy applied, or propose a specific monthly amount with start and end dates and ask for written confirmation.",
  },
  {
    question: "What should a repayment agreement include?",
    answer:
      "Fixed total net debt, instalment amount and dates, end date, no interest or fees unless justified in writing, corrected payslips, pension correction, and what happens if pay changes or employment ends.",
  },
  {
    question: "How does an NHS salary overpayment repayment plan work?",
    answer:
      "The net principle is the same, but each trust has its own policy on limits per payslip, notice and hardship. Ask for the policy, propose an affordable amount, and involve your union early.",
  },
  {
    question: "What changes if the overpayment was in a previous tax year?",
    answer:
      "Payroll submits another FPS for that year with correct year-to-date figures, you should get written details and possibly a replacement P60, and National Insurance, pension and student loan corrections may need separate steps. Ask how each is being fixed.",
  },
  {
    question: "How is an overpayment corrected on the FPS?",
    answer:
      "In the same tax year, by correcting year-to-date pay and tax figures in the next regular FPS, or an additional FPS with the original payment date and the correction late reporting reason.",
  },
  {
    question: "Is interest added to a repayment plan?",
    answer:
      "Not normally. Plans usually repay the net amount in instalments. If interest or fees are mentioned, ask for the contractual or policy basis in writing before signing.",
  },
  {
    question: "What if I dispute that I was overpaid at all?",
    answer:
      "Ask for the full period-by-period calculation and check it against your contract, rota, timesheets and payslips. Section 14 only protects recovery of a genuine overpayment, so if there was none, the deduction rules are different and advice should be taken quickly.",
  },
  {
    question: "Does a deduction have to leave me at least the National Minimum Wage?",
    answer:
      "A deduction recovering an accidental overpayment is treated specially and does not reduce minimum wage pay in the usual calculation, so below-minimum-wage pay after deduction is not automatically unlawful. It is still a hardship point to raise, and contract or policy limits may help.",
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
  name: "Salary Overpayment Repayment Calculator UK",
  url: `${AppConfig.siteUrl}/salary-overpayment-repayment-calculator`,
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

export default function Page() {
  return (
    <div className="space-y-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppJsonLd) }} />

      <section className="space-y-3">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-4xl">
          Salary Overpayment Repayment Calculator
        </h1>
        <p className={bodyClass}>If payroll has told you that you were overpaid, the first figure you hear is usually the gross figure, and it is usually the wrong figure to judge by. Gross pay is the amount before Income Tax, National Insurance, pension and student loan deductions. You never received that full amount in your bank account. What reached you was the net amount, after those deductions came off. This calculator works out the net cash you actually received from a gross overpayment, checks it against the amount payroll is asking you to repay, and turns it into a monthly repayment plan you can afford. It also explains the rules that sit behind the number: when an employer can deduct an overpayment from your wages, what changes if the mistake was in an earlier tax year, what happens on final pay or after you have left, and how long an employer has to claim the money back.</p>
        <p className={bodyClass}>The short answer is that you normally repay the net amount, not the gross amount. Your employer corrects your pay and tax records with HM Revenue and Customs through payroll, so the tax and National Insurance that were taken from the overpayment are put right at their end. You repay what actually landed in your account. If payroll is asking you for the gross figure, that is a reason to ask questions in writing before you agree to anything, because repaying gross while the original deductions stay on your record would leave you paying back money you never had.</p>
        <p className={bodyClass}>
          PayrollCalc — UK Payroll Calculators — is a free library of UK pay, tax and pension
          calculators published by Muhammad Tauseef. This salary overpayment repayment calculator exists because the figure in the letter from payroll is usually the gross figure, and gross is the wrong number to judge by: tax, National Insurance, pension and student loan deductions were taken before the money reached your bank account.
        </p>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          By Muhammad Tauseef, CEO, PayrollCalc · Rules checked 13 December 2026 against GOV.UK payroll error guidance, Acas guidance on handling overpayments and section 14 of the Employment Rights Act 1996.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Paid twice by mistake? Start here
        </h2>
        <p className={bodyClass}>
          The most common overpayment is a duplicate wage — payroll pays the
          same month twice. That money is recoverable by your employer, and
          the tax taken on it has to be corrected through payroll too. Tell
          payroll in writing, do not spend the duplicate, and use the
          calculator below to agree instalments you can actually afford.
          For the tax spike on the double payslip itself, see our{" "}
          <Link href="/paid-twice-in-one-month-tax-calculator" className={linkClass}>
            paid twice in one month tax calculator
          </Link>
          .
        </p>
      </section>

      <SalaryOverpaymentCalculator />

      <p className="max-w-2xl text-sm leading-relaxed text-slate-500 dark:text-slate-400">
        No email, no sign-up: this calculator runs entirely in your browser and nothing you enter
        leaves the page. Related calculations: <Link href="/take-home-pay-calculator" className={linkClass}>take-home pay calculator</Link> check your normal take-home pay; <Link href="/payslip-calculator" className={linkClass}>payslip calculator</Link> see your payslip line by line; <Link href="/student-loan-repayment-calculator" className={linkClass}>student loan repayment calculator</Link> for the loan slice of an overpayment; <Link href="/salary-sacrifice-calculator" className={linkClass}>salary sacrifice calculator</Link> for pension arrangement differences; <Link href="/minimum-wage-calculator" className={linkClass}>minimum wage calculator</Link> for the deduction floor check; <Link href="/nhs-pay-calculator" className={linkClass}>NHS pay calculator</Link> for NHS pay bands.
      </p>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Gross or net: the distinction that decides the bill
        </h2>
        <p className={bodyClass}>Every payslip has two stories. The gross story is your pay before deductions. The net story is the money that arrives in your bank. When an overpayment happens, both stories are inflated. A letter that says you were overpaid by £1,000 is almost always talking about gross pay. But if £190 of tax, £80 of National Insurance and £50 of pension were deducted from that £1,000, only £680 reached you. Demanding £1,000 back from you would mean collecting £320 that went to HMRC and your pension scheme, not to you.</p>
        <p className={bodyClass}>That is why the method of recovery matters as much as the amount. There are two clean routes. In the first, payroll reduces your gross pay in a later pay period in the same tax year. Your tax and National Insurance are then recalculated on the lower gross pay, so you lose only the net amount you gained, and the correction flows through automatically. In the second, you repay by bank transfer or by agreed deductions from net pay. In that case you repay the net figure, and payroll corrects the gross pay, tax and National Insurance behind the scenes in its submissions to HMRC. Either route should leave you in the same position: you give back the extra cash you received, and no more.</p>
        <p className={bodyClass}>Problems start when the routes are mixed up. If you repay the gross amount by transfer and payroll does not correct the tax record, you have paid twice on the tax slice. If payroll deducts the gross amount from net pay without adjusting tax and National Insurance, the same thing happens inside your payslip. The calculator protects you from this by showing the split. When you can see tax, National Insurance, pension and student loan as separate lines, you can compare the demand against the cash you received and spot a gross demand straight away.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          How the calculator works out your net figure
        </h2>
        <p className={bodyClass}>The calculator uses the difference method, which is the honest way to price extra pay. It works out your take-home pay including the overpayment, then works out your take-home pay without it, and the gap between the two is the net amount you received. This matters because extra pay is taxed at your marginal rate, the rate on your next pound, not at your average rate. Someone earning £49,500 who is overpaid £2,000 does not pay one flat rate on the whole amount. The first £770 sits in the basic rate band and the rest crosses into higher rate tax, while National Insurance drops from 8% to 2% at the same boundary. A flat percentage guess would misstate the bill by well over £100.</p>
        <p className={bodyClass}>Your pension arrangement changes the answer too, which is why the calculator asks about it. Under a net-pay arrangement, your pension contribution reduces the pay that Income Tax is charged on, but it does not reduce National Insurance or student loan deductions. Under salary sacrifice, the contribution reduces all three, because your contractual gross pay itself is lower. Under relief at source, contributions are taken after tax and the scheme claims basic rate relief, so the correction runs through the pension scheme rather than your payslip tax. Two people with the same salary and the same gross overpayment can owe different net amounts for this reason alone, and any calculator that hides the assumption is hiding part of the answer.</p>
        <p className={bodyClass}>Student loans add another slice. If you are already repaying a Plan 1, Plan 2, Plan 4 or Plan 5 loan, an overpayment that takes your pay further above the plan threshold will have had an extra 9% deducted, or 6% for a Postgraduate Loan. That slice did not reach your bank account either, so it should not be in the amount you repay in cash. Payroll corrects the student loan record through its submissions, in the same way as tax and National Insurance, when the error is found in the same tax year.</p>
        <p className={bodyClass}>The estimate is only as good as its inputs. Real PAYE tax is cumulative, so the tax on one month depends on your pay and tax earlier in the tax year, and National Insurance is worked out pay period by pay period. If you have the payslips for the months concerned, the actual deductions shown on them beat any estimate. The calculator therefore lets you enter the tax, National Insurance, pension and student loan that were actually taken from the overpayment. With those four figures, the net amount is simple subtraction and no assumption is needed at all.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          A worked example: £1,000 too much in one month
        </h2>
        <p className={bodyClass}>Take an employee earning £31,200 a year, paid monthly, on the standard 1257L tax code, paying 5% into a workplace pension under a net-pay arrangement, with no student loan. Normal gross pay is £2,600 a month. One month, payroll pays £3,600 gross, an overpayment of £1,000.</p>
        <p className={bodyClass}>The pension contribution on the extra £1,000 is £50. Because it is a net-pay arrangement, taxable pay rises by £950, and at the basic rate of 20% the extra tax is £190. National Insurance is charged on the full extra gross pay at 8%, which is £80. Add the deductions together and £320 of the £1,000 never reached the employee. The net amount received is £680. Spread over four months, that is £170 a month, which for most households is a manageable plan. Demanding the full £1,000 in one go would be demanding £320 the employee never had, plus asking for it all at once.</p>
        <p className={bodyClass}>Now change one fact. The same employee has a Plan 2 student loan and no pension. The extra tax is £200, National Insurance is £80, and the student loan deduction on the extra pay is £90. The net received falls to £630. Change the salary instead, to £60,000 with a 5% salary sacrifice pension and a £2,000 overpayment, and the net received is £1,102, because higher rate tax takes 40% while National Insurance takes only 2% above the upper earnings limit. These are not rounding differences. They are the reason a personal calculation beats a rule of thumb, and why the first question to ask payroll is always for the gross and net figures side by side.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Deducting an overpayment without permission: the section 14 exception
        </h2>
        <p className={bodyClass}>For most deductions from wages, the law is protective. Section 13 of the Employment Rights Act 1996 says an employer must not deduct money from your wages unless the deduction is required by law, allowed by a term of your contract that you were told about beforehand, or agreed by you in writing beforehand. Recovering an overpayment is the big exception. Section 14 of the same Act says the protection in section 13 does not apply where the purpose of the deduction is to reimburse the employer for an overpayment of wages, or an overpayment of expenses, made for any reason. In plain English, if you were genuinely overpaid, your employer does not need your written consent or a contract clause to take the money back from later wages.</p>
        <p className={bodyClass}>That exception has a hard edge. It only covers a genuine overpayment. If you were actually entitled to the money, or the amount being recovered is more than the overpayment, the exception does not protect the deduction, and the usual unlawful deduction rules come back into play. This is why the calculation matters legally as well as financially. An employer recovering £1,000 gross from net pay, when only £680 was received and no tax correction is made, is recovering more than the overpayment in cash terms, and that is worth challenging in writing with the figures in front of you.</p>
        <p className={bodyClass}>Legal right is not the same as good practice. Acas guidance on handling overpayments says an employer should not deduct money from wages without letting the worker know, should talk to the worker first and agree how the money will be paid back, and should be flexible and fair with a repayment plan where the overpayment is large or built up over a long period. Many employers, especially in the public sector, have their own overpayment policy that limits what can be taken from one payslip or requires a hardship review. Ask for a copy of the policy. If the policy promises staged recovery, the employer should follow its own rules, and a deduction that ignores them is a strong ground for a grievance even where section 14 allows recovery in principle.</p>
        <p className={bodyClass}>There is no general statutory cap on a single overpayment deduction in the way there is for some retail till shortages. In law, a whole payslip can be taken to clear a genuine overpayment. That is exactly why agreeing a plan early, in writing, is better than waiting for payday to find out what payroll has decided. It is also worth knowing that a deduction to recover an accidental overpayment is treated specially in National Minimum Wage law and does not reduce minimum wage pay in the usual calculation. So a deduction that takes your pay below the minimum wage rate for your age is not automatically unlawful. It can still be unfair, unaffordable and against policy, and the calculator flags it so you can raise hardship with evidence rather than as a general complaint.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Time limits for claiming back an overpayment of salary
        </h2>
        <p className={bodyClass}>This is the question people ask first, and the answer has two parts. The deduction right itself, while you still work for the employer, has no simple expiry date written into section 14. An employer that discovers an old error can still seek to recover it from your wages, which is why overpayments that built up quietly over many months can surface long after they started. Delay does not make the money yours, although a long delay, especially where you reasonably believed the pay was correct, is relevant to how recovery should be handled and to the narrow defences described later.</p>
        <p className={bodyClass}>Court action is different. If you have left, or refuse to pay, the employer generally has to pursue the money as a civil debt. In England and Wales the usual limitation period for such claims is six years under the Limitation Act 1980, and Northern Ireland has a similar six year period. In Scotland, claims of this kind generally prescribe after five years under the Prescription and Limitation (Scotland) Act 1973. The start of the clock can be disputed, particularly where the payment was made by mistake and the employer says it could not reasonably have discovered the error sooner, and a part payment or written acknowledgement can restart time. Treat any old claim as a reason to take advice, not as a reason to ignore letters. Ignoring a genuine claim does not make it go away, and it can turn a negotiable repayment plan into a court judgment.</p>
        <p className={bodyClass}>Keep this separate from your own deadlines. If a deduction was not a genuine overpayment at all, or took more than was overpaid, a tribunal claim for unlawful deduction has a short time limit measured in months, and Acas early conciliation is normally the first step. Those deadlines are strict and they run from the deduction, so if you think a deduction was unlawful, get advice promptly rather than waiting for the repayment plan to end.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Same tax year, earlier tax year: what payroll must correct
        </h2>
        <p className={bodyClass}>Timing changes the paperwork. If the overpayment is found in the same tax year and you are still employed, HMRC guidance in the CWG2 employer guide says the mistake must be corrected in the next Full Payment Submission, known as the FPS, by reporting the correct total pay to date and the correct tax to date. The tax deducted on the overpayment is then set off against the employer&apos;s next payment to HMRC. The employer must note the reason for the adjustment and keep a record of how the net pay is being recovered, whether you pay it back directly or it is deducted from future net pay by agreement. GOV.UK payroll error guidance gives the same practical route: correct the year-to-date figures in the next regular FPS, or send an additional FPS with the original payment date, the difference in the pay period figures, corrected year-to-date figures, and the late reporting reason for a correction to an earlier submission.</p>
        <p className={bodyClass}>National Insurance has its own correction route because it is worked out per pay period. For a mistake in the current tax year, the employer repays or deducts the balance and updates the year-to-date National Insurance figures in the next regular FPS or an additional FPS. Student loan deductions follow a similar pattern in the same tax year. Pension contributions need correcting with the pension provider as well, including the employer&apos;s own contribution on the overpaid pay, so that your pension record does not keep contributions and pensionable pay that were never really yours.</p>
        <p className={bodyClass}>If the overpayment belongs to an earlier tax year, the correction is heavier. For mistakes in the tax years from 6 April 2020 to 5 April 2026, GOV.UK says the employer submits another FPS for that year with the correct year-to-date figures. You should be given the details in writing, and where a P60 has already been issued, a replacement P60 marked as such may be needed. If too much National Insurance was deducted in an earlier year and the employer cannot refund you, for example because you have left, the employer writes to HMRC about the overpaid contributions. Student loan errors in earlier years are more limited: if too much was deducted and the final FPS for that year has not been sent, the employer can repay you and correct the year-to-date figure; otherwise you may need to contact the Student Loans Company about your balance.</p>
        <p className={bodyClass}>For you, the practical point is simple. The older the overpayment, the more you should insist on a written explanation of how tax, National Insurance, pension and student loan for each affected year are being corrected, and confirmation that you will not be left out of pocket for tax that is the employer&apos;s to sort out with HMRC. Some employers ask for the gross amount for earlier years and correct the tax record separately. That can be legitimate only if the correction genuinely puts the tax back in your hands or on your record. Ask how, ask when, and get the answer in writing before agreeing.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          NHS salary overpayment: why it feels different
        </h2>
        <p className={bodyClass}>NHS overpayments generate more searches and more distress than most, for understandable reasons. Pay is complex, with enhancements, bank shifts, arrears and changes of hours, so errors can run for months before anyone notices. Pension contributions are tiered by pensionable pay, so an overpayment can change the contribution rate as well as the amount, and the pension slice of a gross overpayment can be larger than people expect. Each trust, integrated care board and health board also has its own overpayment recovery policy, so limits per payslip, notice periods and hardship rules differ between employers. There is no single national NHS rule for how fast the money must be repaid.</p>
        <p className={bodyClass}>The legal starting point is the same as anywhere else. A genuine overpayment is normally recoverable even though the mistake was payroll&apos;s, and you should generally only be asked to repay the net amount you received, with the trust correcting tax and National Insurance through payroll. In the same tax year that correction is usually straightforward. Across tax years it needs the earlier-year FPS route and a pension record correction. If the letter quotes a gross figure, ask for the net figure and the period-by-period calculation. If deductions are proposed that you cannot afford, ask for the trust policy, propose a specific monthly amount based on your essential outgoings, and involve your union or staff-side representative early. NHS staff often have union cover precisely for this situation, and a representative who knows the local policy can change the outcome.</p>
        <p className={bodyClass}>One warning from real cases: do not confuse a salary overpayment with a pension overpayment after retirement. They follow different rules, different correction routes and different appeal processes. If the letter is about pension benefits rather than wages, this calculator is not the right tool, and you should take advice from your union or a pensions specialist.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Final pay, leaving, and refusing to repay
        </h2>
        <p className={bodyClass}>Final pay is where overpayment recovery bites hardest, because there is only one payslip left to take it from. A genuine overpayment can be deducted from final wages under the same section 14 exception, and there is no general cap that saves part of the payslip. What protects you is accuracy and process: the amount must be a real overpayment, the net and gross figures must be right, and Acas good practice and any employer policy on notice and hardship still apply. If you are leaving and suspect an overpayment, raise it before the final payroll runs. A plan agreed while you are still employed is far easier than arguing after the money has been taken. Note also that overpaid holiday, where you took more leave than you had accrued, is a different category and generally needs a relevant agreement in your contract before it can be deducted.</p>
        <p className={bodyClass}>After you have left, there are no wages to deduct from, so recovery becomes a direct request for repayment. Acas guidance says the employer should contact the former worker, explain the mistake, and if the former worker refuses to pay, the employer might make a court claim. Leaving does not cancel a genuine debt. It changes the method, and it gives you the normal rights of anyone facing a debt claim: to see the calculation, dispute the amount, propose instalments, and raise any defence. Payments made after a P45 have their own payroll treatment, usually tax code 0T on a week 1 or month 1 basis with a payment after leaving indicator, so if you were paid after leaving, ask payroll to show how that payment was taxed before you agree the net figure.</p>
        <p className={bodyClass}>Can you refuse outright? You can dispute whether an overpayment happened, how much it was, whether the figure is gross or net, and how fast it should be repaid. Those disputes are legitimate and often successful in part. Refusing to repay a genuine, correctly calculated net overpayment simply because the mistake was not yours is much weaker. Money paid by mistake is normally recoverable. There are narrow defences, such as change of position, where you received the money in good faith, had no reason to suspect an error, and spent it in a way you would not otherwise have done, or estoppel, where the employer represented the pay as correct and you relied on that to your detriment. These defences are fact-sensitive, evidence-heavy and usually decided in the civil courts. They are a reason to take advice on a large or old claim, not a reason to spend a suspicious payment. If money lands in your account that you did not earn, the safest course is to leave it alone, query it in writing, and keep the reply.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Repaying an overpayment: a step-by-step that protects you
        </h2>
        <p className={bodyClass}>First, do not agree anything on the phone. Ask for the calculation in writing: the periods affected, how the error happened, the gross overpayment, the tax, National Insurance, pension and student loan taken from it, the net amount, and the policy being applied. Second, check it against your contract, rota or timesheets, payslips and bank statements. Third, run the figures through this calculator, using actual payslip deductions if you have them, and compare the result with the amount demanded. Fourth, decide what you can afford using essential outgoings, not optimism. Rent or mortgage, council tax, utilities, food, travel to work, childcare and existing debt payments come first. What is left is spare money, and offering a share of it, rather than all of it, leaves room for the expenses that arrive without warning.</p>
        <p className={bodyClass}>Fifth, propose the plan in writing with a specific monthly amount, start date and end date. A common fair pattern is to repay over roughly the same period the error built up: six months of overpayment, six months to repay. For a small recent error, one deduction from the next pay may be reasonable for everyone. Sixth, get the agreement confirmed in writing before deductions start, covering the total net debt, each instalment, confirmation that no interest or fees are being added, corrected payslips, pension correction, and what happens if your pay changes or you leave. Seventh, check every payslip during the plan. Deductions should match the agreement exactly and stop when the debt clears. If a deduction is wrong, raise it immediately while the trail is fresh.</p>
        <p className={bodyClass}>A short letter is enough. Say that you received notification of an overpayment on a given date, that you are asking for a written breakdown of the gross and net figures by pay period and confirmation of how tax and National Insurance are being corrected, and that you propose to repay a stated monthly amount from a stated month until a stated total is cleared. Ask for the plan to be confirmed in writing and for deductions not to start until you have the breakdown. Keep copies of everything. Polite, specific and written beats angry, general and verbal, every time.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Repayment plans, agreements and hardship
        </h2>
        <p className={bodyClass}>A repayment plan is not a favour to beg for; it is the method Acas expects for large or long-running overpayments. The calculator builds one from your figures in two ways. You can choose the number of months and see the monthly amount, or enter essential outgoings and a share of spare money and see how long clearance takes. Either way, the plan shows the final smaller payment and the month the debt ends, so there are no surprises. If spare money is zero or negative, the calculator says so plainly. In that position, offer a token amount you can sustain, explain the hardship with figures, ask for a review date, and consider free debt advice from StepChange or Citizens Advice. A plan that fails in month two helps nobody; a smaller plan that completes is worth more to both sides.</p>
        <p className={bodyClass}>Interest should not be assumed. Most salary overpayment plans simply repay the net amount in instalments. If an employer says interest or administration fees will be added, ask for the contractual or policy basis in writing. Do not sign an agreement that leaves the total open-ended. The agreement should state a fixed total, fixed instalments and a fixed end, so that when the last payment is made the matter is closed. If you leave during the plan, the agreement should say whether the balance is deducted from final pay, continues by bank transfer, or is reviewed. Silence on that point is how a manageable plan becomes a final-pay shock.</p>
        <p className={bodyClass}>Employers reading this page should take the mirror-image lesson. Verify the error, calculate gross and net, explain it in writing, agree the method, correct the FPS year-to-date figures, fix pension and student loan records, and keep evidence of each recovery. Heavy-handed recovery of your own mistake damages trust far beyond the sum involved, and a worker who was overpaid through no fault of their own and then left unable to pay rent will remember it long after the payroll is corrected. Accuracy plus a fair plan recovers the money and keeps the employee.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          What this calculator cannot do
        </h2>
        <p className={bodyClass}>This calculator estimates the net cash from a gross overpayment using 2026/27 rates and the information you enter. It cannot know your cumulative tax position, a month 1 tax code in operation, benefits in kind, a second job using your Personal Allowance, or an NHS pension tier crossing in a particular month, unless you enter the actual deductions from your payslips. Earlier tax years are approximated on current rates. It does not decide whether an overpayment is legally recoverable in your case, whether a defence applies, or what a tribunal or court would do. It is general information to help you check figures and negotiate, not legal or financial advice. For a large, old or disputed claim, talk to Acas, Citizens Advice, your union or a solicitor. For the tax record itself, payroll and HMRC hold the definitive figures, and your payslips are the evidence that matters most.</p>
        <p className={bodyClass}>Used properly, the calculator changes the conversation. Instead of accepting a gross figure and a lump-sum demand, you can show the net amount you received, the deductions that explain the difference, and a monthly plan that clears the debt without breaking your budget. That is the position the rules intend: the employer gets its money back, HMRC gets the correct record, and you repay what you actually had, at a pace you can sustain.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Methodology and sources
        </h2>
        <p className={bodyClass}>Sources, checked 13 December 2026: GOV.UK guidance on fixing problems with running payroll, for same-year and earlier-year Full Payment Submission corrections; Acas guidance on handling overpayments, for telling the worker first and agreeing a fair repayment plan; the Employment Rights Act 1996, sections 13 and 14, for the deduction rules and the overpayment exception; HMRC employer guidance in CWG2 for correcting pay and tax to date. Competitor overpayment calculators were read for gaps, not copied: none combined a general employee calculator, an amount-demanded checker, pension-type handling, an affordability plan and a free letter.</p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Frequently asked questions
        </h2>
        <div className="space-y-4">
          {FAQS.map((f) => (
            <div key={f.question} className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm">
              <h3 className="text-base font-semibold text-slate-900 dark:text-slate-50">{f.question}</h3>
              <p className="mt-1 max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">{f.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <RelatedCalculators href="/salary-overpayment-repayment-calculator" />
      <ShareButtons />
      <ReviewCard />
      <SubscribeBox />
    </div>
  );
}
