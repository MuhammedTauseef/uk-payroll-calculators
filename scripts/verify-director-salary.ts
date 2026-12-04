/**
 * Hand-computed verification of the director salary engine.
 *
 * Run with:  npm run verify:director-salary
 *
 * Every expected figure below comes from the research pack
 * (director-salary-calculator-research.md, §9.3), whose worked
 * examples were computed from the GOV.UK / HMRC figures in its
 * §6 and cross-checked against payrollcalc's own dividend-page
 * optimiser (WE1) and two independent competitor engines (WE3)
 * before this engine was written. Exits non-zero on any
 * disagreement.
 *
 *   WE1 — £50,000 profit, sole director, 2026/27, salary
 *         £12,570: employer NI £1,135.50 → taxable profit
 *         £36,294.50 → CT 19% £6,895.96 → dividends £29,398.54
 *         → dividend tax £3,106.59 → keep £38,861.95. (The
 *         regression case: the dividend page's optimiser output
 *         for the same inputs.)
 *   WE2 — the three named salaries at £50,000 (2026/27):
 *         £12,570 keeps £38,861.95 · £6,708 keeps £38,503.57 ·
 *         £5,000 keeps £38,399.15.
 *   WE3 — £100,000 profit, salary £12,570 (2026/27): CT
 *         £21,573.63 − Marginal Relief £2,455.58 = £19,118.04 →
 *         dividends £67,176.46 → dividend tax £3,999.00 +
 *         £10,537.83 = £14,536.83 → keep £65,209.63.
 *   WE4 — WE1 in 2025/26: dividend tax at 8.75% = £2,528.62 →
 *         keep £39,439.92 (the April 2026 rise costs £577.97).
 */
import {
  calculateDirectorSalary,
  directorSplitFor,
} from "../src/lib/director-salary.ts";

let failures = 0;

function check(label: string, actual: number, expected: number) {
  const ok = Math.abs(actual - expected) < 0.005;
  if (!ok) failures += 1;
  console.log(
    `${ok ? "PASS" : "FAIL"}  ${label}: got ${actual}, expected ${expected}`,
  );
}

function checkTrue(label: string, cond: boolean) {
  if (!cond) failures += 1;
  console.log(`${cond ? "PASS" : "FAIL"}  ${label}`);
}

// WE1 — the regression case against the dividend page's optimiser.
{
  console.log("\n--- WE1: £50,000 profit, £12,570 salary, 2026/27 ---");
  const r = directorSplitFor(
    { taxYear: "2026/27", profit: 50000 },
    12570,
  );
  check("employer NI", r.employerNi, 1135.5);
  check("taxable profit", r.taxableProfit, 36294.5);
  check("Corporation Tax", r.corporationTax, 6895.96);
  check("dividends", r.dividendsTotal, 29398.54);
  check("dividend tax", r.personal.dividendTax, 3106.59);
  check("income tax on salary", r.personal.incomeTax, 0);
  check("employee NI", r.personal.employeeNi, 0);
  check("you keep", r.keep, 38861.95);
  check("set aside a year", r.setAsideAnnual, 3106.59);

  const auto = calculateDirectorSalary({
    taxYear: "2026/27",
    profit: 50000,
    salaryMode: "auto",
  });
  check("search finds £12,570", auto.best.salaryPerDirector, 12570);
  check("search best keep", auto.best.keep, 38861.95);
  checkTrue("auto chosen is best", auto.chosenIsBest);
}

// WE2 — the three named salary levels at £50,000.
{
  console.log("\n--- WE2: three salaries at £50,000, 2026/27 ---");
  const lel = directorSplitFor({ taxYear: "2026/27", profit: 50000 }, 6708);
  check("£6,708 employer NI", lel.employerNi, 256.2);
  check("£6,708 Corporation Tax", lel.corporationTax, 8176.8);
  check("£6,708 dividends", lel.dividendsTotal, 34859.0);
  check("£6,708 dividend tax", lel.personal.dividendTax, 3063.43);
  check("£6,708 keep", lel.keep, 38503.57);
  checkTrue("£6,708 not below LEL", !lel.belowLel);

  const st = directorSplitFor({ taxYear: "2026/27", profit: 50000 }, 5000);
  check("£5,000 employer NI", st.employerNi, 0);
  check("£5,000 Corporation Tax", st.corporationTax, 8550.0);
  check("£5,000 dividends", st.dividendsTotal, 36450.0);
  check("£5,000 dividend tax", st.personal.dividendTax, 3050.85);
  check("£5,000 keep", st.keep, 38399.15);
  checkTrue("£5,000 flagged below LEL", st.belowLel);
}

// WE3 — £100,000 profit, Marginal Relief band.
{
  console.log("\n--- WE3: £100,000 profit, £12,570 salary, 2026/27 ---");
  const r = directorSplitFor(
    { taxYear: "2026/27", profit: 100000 },
    12570,
  );
  check("taxable profit", r.taxableProfit, 86294.5);
  check("Marginal Relief", r.marginalRelief, 2455.58);
  check("Corporation Tax", r.corporationTax, 19118.04);
  check("dividends", r.dividendsTotal, 67176.46);
  check("dividend tax", r.personal.dividendTax, 14536.83);
  check("you keep", r.keep, 65209.63);
}

// WE4 — WE1 in 2025/26, and the year delta the page quotes.
{
  console.log("\n--- WE4: £50,000 / £12,570 in 2025/26 + delta ---");
  const r = directorSplitFor(
    { taxYear: "2025/26", profit: 50000 },
    12570,
  );
  check("dividend tax at 8.75%", r.personal.dividendTax, 2528.62);
  check("you keep", r.keep, 39439.92);

  const both = calculateDirectorSalary({
    taxYear: "2026/27",
    profit: 50000,
    salaryMode: "custom",
    customSalary: 12570,
  });
  check("other-year keep", both.otherYear.keep, 39439.92);
  check("year delta (2025/26 kept more)", both.yearDeltaKeep, 577.97);
}

// Spot check A — Scotland. £50,000 profit, £12,570 salary,
// 2026/27: the company side is identical to WE1 (CT is not
// devolved); the salary of £12,570 is exactly the Personal
// Allowance so Scottish salary tax is also £0, and dividend tax
// is UK-wide — the whole split must equal WE1 to the penny.
{
  console.log("\n--- Spot A: Scotland, £50,000 / £12,570, 2026/27 ---");
  const r = directorSplitFor(
    { taxYear: "2026/27", profit: 50000, region: "scotland" },
    12570,
  );
  check("Corporation Tax (not devolved)", r.corporationTax, 6895.96);
  check("dividend tax (UK-wide)", r.personal.dividendTax, 3106.59);
  check("you keep = WE1", r.keep, 38861.95);
}

// Spot check B — Scotland where the salary IS taxed: a £30,000
// salary out of £80,000 of profit, 2026/27. Hand-worked:
// employer NI (£30,000 − £5,000) × 15% = £3,750. Taxable profit
// £80,000 − £30,000 − £3,750 = £46,250 → CT 19% = £8,787.50 →
// dividends £37,462.50. Total income £67,462.50, allowance
// £12,570, taxable salary £17,430: Starter 19% × £3,967 =
// £753.73; Basic 20% × £12,989 = £2,597.80; Intermediate 21% ×
// £474 = £99.54 → salary tax £3,451.07. Dividends: no allowance
// left, £500 at 0%, then from stack position £17,430 + £500:
// basic room £37,700 − £17,930 = £19,770 at 10.75% = £2,125.28;
// the remaining £17,192.50 at 35.75% = £6,146.32 → dividend tax
// £8,271.59 (rounding: 2,125.275 + 6,146.31875 = 8,271.59375 →
// £8,271.59). Employee NI: 8% × (£30,000 − £12,570) = £1,394.40.
// Keep = £30,000 + £37,462.50 − £3,451.07 − £8,271.59 −
// £1,394.40 = £54,345.44.
{
  console.log("\n--- Spot B: Scotland, £80,000 / £30,000, 2026/27 ---");
  const r = directorSplitFor(
    { taxYear: "2026/27", profit: 80000, region: "scotland" },
    30000,
  );
  check("employer NI", r.employerNi, 3750);
  check("Corporation Tax", r.corporationTax, 8787.5);
  check("dividends", r.dividendsTotal, 37462.5);
  check("Scottish salary tax", r.personal.incomeTax, 3451.07);
  check("dividend tax", r.personal.dividendTax, 8271.59);
  check("employee NI", r.personal.employeeNi, 1394.4);
  check("you keep", r.keep, 54345.44);
}

// Spot check C — student loan on the total income. The
// dividend page's own loan case: salary £12,570 + dividends
// £30,000 with Plan 2 owes £1,186.65 (9% × (£42,570 − £29,385)).
// Run the same personal position through this engine's route:
// £50,000 profit does not produce exactly £30,000 of dividends,
// so use the profit that does — salary £12,570 + employer NI
// £1,135.50 leaves £36,294.50; for dividends of £30,000 the
// taxable profit must be £30,000 ÷ 0.81 = £37,037.04, i.e.
// profit £50,742.54. Then the loan must be £1,186.65 and the
// set-aside £3,171.25 + £1,186.65 = £4,357.90.
{
  console.log("\n--- Spot C: Plan 2 loan, salary £12,570 + £30,000 dividends ---");
  const r = directorSplitFor(
    {
      taxYear: "2026/27",
      profit: 50742.54,
      undergraduatePlan: "plan2",
    },
    12570,
  );
  check("dividends", r.dividendsTotal, 30000);
  check("dividend tax", r.personal.dividendTax, 3171.25);
  check("student loan on total income", r.personal.studentLoan, 1186.65);
  check("set aside a year", r.setAsideAnnual, 4357.9);
  check("you keep", r.keep, 38212.1);
}

// Spot check D — two directors + Employment Allowance at
// £100,000 (the WE5 shape). Hand-worked: salaries 2 × £12,570 =
// £25,140; employer NI 2 × £1,135.50 = £2,271.00, fully covered
// by the £10,500 Employment Allowance → payable £0. Taxable
// profit £74,860 — inside the Marginal Relief band, NOT the
// small profits band: CT = £74,860 × 25% − (£250,000 − £74,860)
// × 3/200 = £18,715.00 − £2,627.10 = £16,087.90 → dividends
// £58,772.10, £29,386.05 each. Each director: allowance covers
// the salary, £500 at 0%, £28,886.05 at 10.75% = £3,105.25
// dividend tax. Keep each = £12,570 + £29,386.05 − £3,105.25 =
// £38,850.80; household £77,701.60.
{
  console.log("\n--- Spot D: two directors + EA, £100,000, 2026/27 ---");
  const r = directorSplitFor(
    {
      taxYear: "2026/27",
      profit: 100000,
      directors: 2,
      employmentAllowance: true,
    },
    12570,
  );
  check("employer NI payable after EA", r.employerNi, 0);
  check("EA used", r.employmentAllowanceUsed, 2271.0);
  check("Marginal Relief", r.marginalRelief, 2627.1);
  check("Corporation Tax", r.corporationTax, 16087.9);
  check("dividends each", r.dividendsPerDirector, 29386.05);
  check("dividend tax each", r.personal.dividendTax, 3105.25);
  check("household keep", r.keep, 77701.6);
}

console.log(
  failures === 0
    ? "\nAll director salary checks passed."
    : `\n${failures} check(s) FAILED.`,
);
process.exit(failures === 0 ? 0 : 1);
