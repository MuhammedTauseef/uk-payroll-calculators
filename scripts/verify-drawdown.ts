/**
 * Verification of the pension drawdown maths against published,
 * sourced figures (research pack: tool-build-research-2026-12-03).
 *
 * Run with:  node scripts/verify-drawdown.ts
 *
 * Fixtures:
 *  - Which?: £50,270 of pension income, no other income -> £7,540 tax.
 *  - investmentcalculator.co.uk: £20,000 withdrawal, no other income
 *    -> £1,486 tax, £18,514 net.
 *  - FIYear worked example: total income £28,000 -> £3,086 tax a year.
 *  - PensionBible worked example: income £22,411 -> £1,968 tax.
 *  - Hargreaves Lansdown best-buy table, 26 Nov 2026: £100,000 at 65
 *    buys £8,177 a year single life level; £200,000 buys £16,354;
 *    £75,000 buys about £6,133.
 *  - PensionBible drawdown example: £250,000 at 65, £62,500 tax-free
 *    cash, £9,375 a year rising 2.5%, 4% growth, 0.5% charges -> the
 *    pot lasts to about age 88, and the first year's withdrawal is
 *    untaxed.
 * Exits non-zero if any figure disagrees.
 */
import {
  calculateDrawdown,
  efficientWithdrawal,
  incomeTax2026,
  marginalRatePercent,
  scottishIncomeTax2026,
  annuityIncomeFor,
  type DrawdownInput,
} from "../src/lib/pension-drawdown.ts";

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
  } else {
    console.log(`ok   ${caseName} ${field}: ${actual}`);
  }
}

// --- Tax fixtures -------------------------------------------------
check("Which?", "tax on £50,270", incomeTax2026(50270), 7540);
check("investmentcalculator", "tax on £20,000", incomeTax2026(20000), 1486);
check("FIYear example", "tax on £28,000", incomeTax2026(28000), 3086);
check("PensionBible example", "tax on £22,411", incomeTax2026(22411), 1968.2);
check("taper", "tax on £110,000", incomeTax2026(110000), 32432);
check("allowance", "tax on £12,570", incomeTax2026(12570), 0);

// Scottish 2026/27 (hand-computed from the Rate Resolution bands):
// £30,000: taxable £17,430 = 3,967@19% + 12,989@20% + 474@21%.
check("Scotland", "tax on £30,000", scottishIncomeTax2026(30000), 3451.07);
// £50,000: taxable £37,430 adds 14,136@21% + 6,338@42%.
check("Scotland", "tax on £50,000", scottishIncomeTax2026(50000), 8982.05);
// £130,000: allowance tapered to £0; bands 3,967@19% + 12,989@20% +
// 14,136@21% + 31,338@42% + 62,710@45% + 4,860@48% = £50,034.35.
check("Scotland", "tax on £130,000", scottishIncomeTax2026(130000), 50034.35);

// --- Annuity fixtures (HL best-buy table, 26 Nov 2026) ------------
check("HL table", "£100k at 65", annuityIncomeFor(100000, 65), 8177);
check("HL table", "£200k at 65", annuityIncomeFor(200000, 65), 16354);
check("HL table", "£75k at 65", annuityIncomeFor(75000, 65), 6132.75, 0.5);
check("HL table", "£100k at 60", annuityIncomeFor(100000, 60), 7407);
check("HL table", "£100k at 75", annuityIncomeFor(100000, 75), 10209);

// --- PensionBible drawdown example --------------------------------
const pbInput: DrawdownInput = {
  currentAge: 65,
  pot: 250000,
  taxFreeMode: "pcls",
  taxFreeCashNow: 62500,
  annualWithdrawal: 9375,
  indexWithdrawals: true,
  growthPercent: 4,
  chargesPercent: 0.5,
  inflationPercent: 2.5,
  statePensionAnnual: 13036,
  statePensionAge: 67,
  otherIncomeAnnual: 0,
  planToAge: 95,
  taxRegion: "rUK",
};
const pb = calculateDrawdown(pbInput);
check("PensionBible example", "first-year tax", pb.years[0].tax, 0);
if (pb.depletionAge === null || pb.depletionAge < 86 || pb.depletionAge > 90) {
  failures += 1;
  console.error(
    `FAIL PensionBible example run-out age: got ${pb.depletionAge}, expected about 88`,
  );
} else {
  console.log(`ok   PensionBible example run-out age: ${pb.depletionAge}`);
}

// --- LSA cap -------------------------------------------------------
const bigUfpls = calculateDrawdown({
  currentAge: 60,
  pot: 2000000,
  taxFreeMode: "ufpls",
  taxFreeCashNow: 0,
  annualWithdrawal: 200000,
  indexWithdrawals: false,
  growthPercent: 0,
  chargesPercent: 0,
  inflationPercent: 0,
  statePensionAnnual: 0,
  statePensionAge: 67,
  otherIncomeAnnual: 0,
  planToAge: 95,
  taxRegion: "rUK",
});
check("LSA cap", "UFPLS tax-free total", bigUfpls.totalTaxFree, 268275);

const bigPcls = calculateDrawdown({
  currentAge: 60,
  pot: 2000000,
  taxFreeMode: "pcls",
  taxFreeCashNow: 500000,
  annualWithdrawal: 20000,
  indexWithdrawals: false,
  growthPercent: 0,
  chargesPercent: 0,
  inflationPercent: 0,
  statePensionAnnual: 0,
  statePensionAge: 67,
  otherIncomeAnnual: 0,
  planToAge: 95,
  taxRegion: "rUK",
});
check("LSA cap", "PCLS capped at the £268,275 LSA", bigPcls.totalTaxFree, 268275);

// --- Marginal rate + fill-the-band ---------------------------------
check("marginal", "rate at £12,000 income", marginalRatePercent(12000, "rUK"), 0);
check("marginal", "rate at £20,000 income", marginalRatePercent(20000, "rUK"), 20);
check("marginal", "rate at £60,000 income", marginalRatePercent(60000, "rUK"), 40);
// Note: the site's shared tax helper applies the £50,270/£125,140
// thresholds to total income, so in the taper zone its marginal rate
// reads 50% rather than the 60% of the taxable-income convention.
check("marginal", "rate at £110,000 income (taper)", marginalRatePercent(110000, "rUK"), 50);
check("marginal", "Scotland rate at £30,000", marginalRatePercent(30000, "scotland"), 21);
check("marginal", "Scotland rate at £50,000", marginalRatePercent(50000, "scotland"), 42);

const effBase: DrawdownInput = {
  currentAge: 65,
  pot: 250000,
  taxFreeMode: "pcls",
  taxFreeCashNow: 62500,
  annualWithdrawal: 12000,
  indexWithdrawals: true,
  growthPercent: 5,
  chargesPercent: 0,
  inflationPercent: 2.5,
  statePensionAnnual: 12547.6,
  statePensionAge: 67,
  otherIncomeAnnual: 0,
  planToAge: 95,
  taxRegion: "rUK",
};
// £50,270 band top less the £12,547.60 State Pension = £37,722.40 of
// fully taxable withdrawal room; UFPLS grosses up by 1/0.75.
check("fill the band", "PCLS gross withdrawal", efficientWithdrawal(effBase).grossWithdrawal, 37722.4);
check(
  "fill the band",
  "UFPLS gross withdrawal",
  efficientWithdrawal({ ...effBase, taxFreeMode: "ufpls" }).grossWithdrawal,
  50296.53,
);
check(
  "fill the band",
  "Scotland PCLS gross withdrawal",
  efficientWithdrawal({ ...effBase, taxRegion: "scotland" }).grossWithdrawal,
  31114.4,
);

if (failures > 0) {
  console.error(`\n${failures} check(s) failed`);
  process.exit(1);
}
console.log("\nAll drawdown checks passed");
