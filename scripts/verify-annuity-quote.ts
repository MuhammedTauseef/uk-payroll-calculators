/**
 * Verification of the annuity quote estimator against its source:
 * Hargreaves Lansdown's best-buy table of 26 November 2026, as
 * published in the research pack (tool-build-research-2026-12-03,
 * section 4.4) and the worked examples built from it (sections
 * 4.5 and 4.6).
 *
 * Run with:  node scripts/verify-annuity-quote.ts
 *
 * Every published cell of the table must be reproduced exactly by
 * the matching option combination; the pack's worked examples must
 * come out to the pound; and the derived options (100% joint life,
 * 10-year guarantee) are only checked for direction and rough size,
 * because no published figure exists for them. Exits non-zero if
 * any figure disagrees.
 */
import {
  calculateAnnuityQuote,
  tableRateAt,
  ANNUITY_TABLE,
  type AnnuityQuoteInput,
} from "../src/lib/annuity-quote.ts";

let failures = 0;

function check(
  caseName: string,
  field: string,
  actual: number | null,
  expected: number,
  tolerance = 0.01,
) {
  if (actual === null || Math.abs(actual - expected) > tolerance) {
    failures += 1;
    console.error(
      `FAIL ${caseName} ${field}: got ${actual}, expected ${expected}`,
    );
  }
}

const base: AnnuityQuoteInput = {
  pot: 100000,
  taxFreePercent: 0,
  age: 65,
  lifeType: "single",
  escalation: "level",
  guaranteeYears: 0,
  enhanced: false,
  inflationPercent: 2.5,
  statePensionAnnual: 0,
  otherIncomeAnnual: 0,
  taxRegion: "rUK",
};

// 1. Every published cell of the HL table, at every published age,
//    reproduced by its option combination (per £100,000).
const combos: {
  row: string;
  input: Partial<AnnuityQuoteInput>;
}[] = [
  { row: "single-level-0", input: {} },
  { row: "single-level-5", input: { guaranteeYears: 5 } },
  { row: "single-rpi-5", input: { escalation: "rpi", guaranteeYears: 5 } },
  { row: "single-esc3-5", input: { escalation: "esc3", guaranteeYears: 5 } },
  {
    row: "joint50-level-0",
    input: { lifeType: "joint", survivorPercent: 50 },
  },
  {
    row: "joint50-esc3-0",
    input: { lifeType: "joint", survivorPercent: 50, escalation: "esc3" },
  },
];
const ages = [55, 60, 65, 70, 75];
for (const combo of combos) {
  const row = ANNUITY_TABLE.find((r) => r.key === combo.row)!;
  ages.forEach((age, i) => {
    const input: AnnuityQuoteInput = {
      ...base,
      ...combo.input,
      age,
      partnerAge: combo.input.lifeType === "joint" ? age - 3 : undefined,
    };
    const result = calculateAnnuityQuote(input);
    check(combo.row, `rate at ${age}`, result.ratePer100k, row.per100k[i]);
    check(combo.row, `table at ${age}`, tableRateAt(combo.row, age), row.per100k[i]);
  });
  // The age-65 smoker column, via the enhanced toggle.
  const smoker = calculateAnnuityQuote({
    ...base,
    ...combo.input,
    age: 65,
    partnerAge: combo.input.lifeType === "joint" ? 62 : undefined,
    enhanced: true,
  });
  check(combo.row, "smoker at 65", smoker.ratePer100k, row.smokerAt65);
}

// 2. The pack's worked examples (section 4.5): £200,000 at 65.
const ex200 = calculateAnnuityQuote({ ...base, pot: 200000 });
check("£200k at 65", "single level annual", ex200.annualIncome, 16354);
check("£200k at 65", "single level monthly", ex200.monthlyIncome, 1362.83);
const ex200Joint = calculateAnnuityQuote({
  ...base,
  pot: 200000,
  lifeType: "joint",
  partnerAge: 62,
  survivorPercent: 50,
});
check("£200k at 65", "joint 50% annual", ex200Joint.annualIncome, 15234);
const ex200Rpi = calculateAnnuityQuote({
  ...base,
  pot: 200000,
  escalation: "rpi",
  guaranteeYears: 5,
});
check("£200k at 65", "RPI 5yr-guarantee annual", ex200Rpi.annualIncome, 11264);

// 3. Section 4.6: £100,000 at 65 with 25% tax-free cash first.
const ex100tf = calculateAnnuityQuote({ ...base, taxFreePercent: 25 });
check("£100k TF first", "tax-free cash", ex100tf.taxFreeCash, 25000);
check("£100k TF first", "purchase amount", ex100tf.purchaseAmount, 75000);
check("£100k TF first", "annual income", ex100tf.annualIncome, 6132.75);

// 4. Headline fixture: £100,000 at 65, single level, no guarantee.
const headline = calculateAnnuityQuote(base);
check("headline", "rate per 100k", headline.ratePer100k, 8177);
check("headline", "annual", headline.annualIncome, 8177);
check("headline", "monthly", headline.monthlyIncome, 681.42);

// 5. Joint-life cost at 65 ≈ 7% (pack read-off, section 4.4).
const joint65 = calculateAnnuityQuote({
  ...base,
  lifeType: "joint",
  partnerAge: 62,
  survivorPercent: 50,
});
const jointCost = 1 - joint65.ratePer100k / headline.ratePer100k;
if (jointCost < 0.06 || jointCost > 0.08) {
  failures += 1;
  console.error(`FAIL joint cost at 65: got ${(jointCost * 100).toFixed(2)}%`);
}

// 6. Interpolation: age 62 single level sits on the 60–65 line.
const at62 = calculateAnnuityQuote({ ...base, age: 62 });
check("age 62", "interpolated rate", at62.ratePer100k, 7715);

// 7. After-tax slice: £100k at 65 single level on top of the full
//    State Pension (£12,547.60). Total income £20,724.60; tax on
//    the slice = 20% of (£20,724.60 − £12,570) = £1,630.92.
const taxed = calculateAnnuityQuote({
  ...base,
  statePensionAnnual: 12547.6,
});
check("after-tax", "tax on annuity", taxed.taxOnAnnuity, 1630.92);
check("after-tax", "after-tax annual", taxed.afterTaxAnnual, 6546.08);

// 8. Totals and break-even on the headline case: £8,177 a year
//    level; by 80 (15 years) £122,655; purchase price back at 77.2.
check(
  "headline",
  "total by 80",
  headline.totalsByAge.find((t) => t.age === 80)?.total ?? null,
  122655,
);
check("headline", "break-even age", headline.breakEvenAge, 77.2, 0.05);

// 9. Cost of delay on the headline case: at 66 the interpolated
//    rate is £8,325.20 per £100k, a gain of £148.20 a year.
check("delay", "income at 66", headline.delay.incomeAtOlderAge, 8325.2);
check("delay", "gain per year", headline.delay.gainPerYear, 148.2);
check("delay", "income forgone", headline.delay.incomeForgone, 8177);

// 10. Derived options move the right way: 100% joint pays less
//     than 50% joint; a 10-year guarantee pays less than 5 years;
//     RPI starts well below level (pack: about 31% lower at 65 on
//     the guaranteed basis).
const joint100 = calculateAnnuityQuote({
  ...base,
  lifeType: "joint",
  partnerAge: 62,
  survivorPercent: 100,
});
if (!(joint100.ratePer100k < joint65.ratePer100k)) {
  failures += 1;
  console.error("FAIL derived: 100% joint should pay less than 50% joint");
}
const g10 = calculateAnnuityQuote({ ...base, guaranteeYears: 10 });
const g5 = calculateAnnuityQuote({ ...base, guaranteeYears: 5 });
if (!(g10.ratePer100k < g5.ratePer100k && g5.ratePer100k < headline.ratePer100k)) {
  failures += 1;
  console.error("FAIL derived: guarantee cost ordering 10yr < 5yr < none");
}
const rpiCost = 1 - ex200Rpi.ratePer100k / g5.ratePer100k;
if (rpiCost < 0.29 || rpiCost > 0.33) {
  failures += 1;
  console.error(`FAIL RPI cost at 65: got ${(rpiCost * 100).toFixed(1)}%`);
}

// 11. Lump Sum Allowance cap: a £2,000,000 pot at 25% takes
//     £268,275 tax-free, not £500,000.
const big = calculateAnnuityQuote({ ...base, pot: 2000000, taxFreePercent: 25 });
check("LSA cap", "tax-free cash", big.taxFreeCash, 268275);

if (failures > 0) {
  console.error(`\n${failures} check(s) failed`);
  process.exit(1);
}
console.log("All annuity quote checks passed.");
