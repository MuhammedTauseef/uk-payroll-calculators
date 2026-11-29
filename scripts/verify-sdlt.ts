/**
 * Hand-computed verification of the stamp duty (SDLT) calculator
 * maths.
 *
 * Run with:  npm run verify:sdlt
 *
 * The first two cases are GOV.UK's own worked examples from
 * "Stamp Duty Land Tax: Residential property rates" (fetched
 * 29 November 2026); the rest were worked out by hand from the
 * same GOV.UK rate tables first. The script then checks
 * calculateSdlt() against those expected figures and exits
 * non-zero if any figure disagrees.
 */
import { calculateSdlt } from "../src/lib/stamp-duty.ts";
import type { SdltInput } from "../src/lib/stamp-duty.ts";

interface Case {
  name: string;
  input: SdltInput;
  expectedTotal: number;
  expectedFtbReliefLost?: boolean;
}

const cases: Case[] = [
  {
    // GOV.UK's own example: 0% on £125,000 = £0; 2% on £125,000 =
    // £2,500; 5% on £45,000 = £2,250; total £4,750.
    name: "GOV.UK example — £295,000 standard",
    input: { price: 295_000, buyerType: "standard" },
    expectedTotal: 4750,
  },
  {
    // GOV.UK's own example: 0% on £300,000 = £0; 5% on £200,000 =
    // £10,000; total £10,000.
    name: "GOV.UK example — £500,000 first-time buyer",
    input: { price: 500_000, buyerType: "first-time-buyer" },
    expectedTotal: 10_000,
  },
  {
    name: "£300,000 first-time buyer — fully inside the 0% band",
    input: { price: 300_000, buyerType: "first-time-buyer" },
    expectedTotal: 0,
  },
  {
    name: "£400,000 first-time buyer — 5% on £100,000",
    input: { price: 400_000, buyerType: "first-time-buyer" },
    expectedTotal: 5000,
  },
  {
    // Relief is lost over £500,000: standard rates on the whole
    // price — £2,500 + 5% × £250,001 = £15,000.05.
    name: "£500,001 first-time buyer — relief lost, standard rates",
    input: { price: 500_001, buyerType: "first-time-buyer" },
    expectedTotal: 15_000.05,
    expectedFtbReliefLost: true,
  },
  {
    // Every band rate +5 points: 5% × £125,000 = £6,250;
    // 7% × £125,000 = £8,750; 10% × £45,000 = £4,500.
    name: "£295,000 additional property — standard £4,750 + 5% × £295,000",
    input: { price: 295_000, buyerType: "additional-property" },
    expectedTotal: 19_500,
  },
  {
    // £2,500 + £33,750 + £57,500 + 12% × £100,000.
    name: "£1,600,000 standard — all five bands",
    input: { price: 1_600_000, buyerType: "standard" },
    expectedTotal: 105_750,
  },
  {
    name: "£125,000 standard — at the threshold, no tax",
    input: { price: 125_000, buyerType: "standard" },
    expectedTotal: 0,
  },
  {
    name: "£250,000 standard — 2% on the second £125,000",
    input: { price: 250_000, buyerType: "standard" },
    expectedTotal: 2500,
  },
  {
    // Standard £4,750 + 2% × £295,000 = £5,900 on top.
    name: "£295,000 standard, non-resident — +2% surcharge",
    input: { price: 295_000, buyerType: "standard", nonResident: true },
    expectedTotal: 10_650,
  },
  {
    // FTB bands + 2%: 2% × £300,000 = £6,000; 7% × £100,000 = £7,000.
    name: "£400,000 first-time buyer, non-resident — relief plus 2%",
    input: {
      price: 400_000,
      buyerType: "first-time-buyer",
      nonResident: true,
    },
    expectedTotal: 13_000,
  },
];

let failures = 0;
for (const c of cases) {
  const result = calculateSdlt(c.input);
  const totalOk = Math.abs(result.totalTax - c.expectedTotal) < 0.005;
  const flagOk =
    c.expectedFtbReliefLost === undefined ||
    result.ftbReliefLost === c.expectedFtbReliefLost;
  if (totalOk && flagOk) {
    console.log(`PASS  ${c.name}: £${result.totalTax}`);
  } else {
    failures += 1;
    console.error(
      `FAIL  ${c.name}: got £${result.totalTax} (reliefLost=${result.ftbReliefLost}), expected £${c.expectedTotal} (reliefLost=${c.expectedFtbReliefLost ?? "any"})`,
    );
  }
}

if (failures > 0) {
  console.error(`\n${failures} case(s) failed.`);
  process.exit(1);
}
console.log(`\nAll ${cases.length} SDLT cases passed.`);
