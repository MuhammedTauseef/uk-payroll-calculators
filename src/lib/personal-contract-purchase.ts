/**
 * Personal contract purchase (PCP) car finance maths — UK.
 *
 * A PCP deal has three parts: a deposit, monthly payments, and an
 * optional final "balloon" payment (the guaranteed future value,
 * GFV or GMFV) that you pay only if you want to own the car. The
 * monthlies cover the gap between the amount financed and the
 * balloon, but interest is charged on the whole amount financed —
 * balloon included — for the whole term. That is why PCP costs
 * more interest than hire purchase (HP) at the same APR if you
 * keep the car: with HP the balance falls to zero, with PCP it
 * only falls to the balloon.
 *
 * Formula. Let L = price − deposit (amount financed), B = balloon,
 * n = term in months, r = monthly rate. The present-value identity
 * is L = PMT × a-angle-n + B × v^n, where v = 1/(1+r) and
 * a-angle-n = (1 − v^n)/r. Solving for the monthly payment:
 *
 *   PMT = (L − B/(1+r)^n) × r/(1 − (1+r)^−n)
 *
 * HP and a personal loan are the special case B = 0. At 0% APR
 * the payment is simply (L − B)/n.
 *
 * Monthly-rate convention: r = (1 + APR)^(1/12) − 1, the effective
 * monthly rate, because APR is itself an effective annual rate.
 * Some lenders and calculators use APR/12 instead, so a lender
 * quote may differ from these figures by a few pounds a month —
 * always compare the total amount payable on the quote itself.
 *
 * Voluntary termination (Consumer Credit Act 1974, sections 99
 * and 100): liability is capped at half the total price — deposit
 * plus all monthlies plus balloon plus any option-to-purchase
 * fee. Because the balloon counts in that total, the halfway
 * point on PCP arrives late in the term.
 */

export interface PcpInput {
  /** Cash price of the car, £. */
  carPrice: number;
  /** Deposit, £ — cash, part-exchange and any dealer contribution. */
  deposit: number;
  /** Term in months (typically 24, 36, 48 or 60). */
  termMonths: number;
  /** PCP (and HP comparison) APR, percent. */
  aprPercent: number;
  /** Balloon / guaranteed future value (GFV), £. */
  balloon: number;
  /** Personal-loan APR for the comparison, percent. */
  loanAprPercent: number;
  /** Agreed mileage allowance, miles per year. */
  annualMileageAllowance: number;
  /** Miles you expect to drive, per year. */
  expectedAnnualMiles: number;
  /** Excess mileage charge, pence per mile. */
  excessChargePencePerMile: number;
  /** What you expect the car to be worth at the end, £. */
  expectedEndValue: number;
  /** Option-to-purchase / admin fee payable to own the car, £. */
  optionFee: number;
  /** Optional monthly take-home pay, £; 0 hides the percentage. */
  monthlyTakeHome: number;
}

export interface PcpResult {
  amountFinanced: number;
  /** Balloon as a percentage of the car price. */
  balloonPercentOfPrice: number;
  /** Effective monthly rate, percent. */
  monthlyRatePercent: number;
  pcpMonthly: number;
  /** Deposit + all monthlies + excess mileage charge. Own nothing. */
  totalHandBack: number;
  /** Deposit + all monthlies + balloon + option fee. */
  totalToOwn: number;
  /** Total to own minus the cash price. */
  costOfCredit: number;
  excessMilesTotal: number;
  excessMileageCharge: number;
  hpMonthly: number;
  hpTotal: number;
  hpInterest: number;
  loanMonthly: number;
  loanTotal: number;
  loanInterest: number;
  /** Extra interest PCP charges versus HP at the same APR, £. */
  pcpExtraInterestVsHp: number;
  /** Expected end value minus balloon; positive is equity. */
  equity: number;
  /** Half the total amount payable — the VT figure, £. */
  vtHalf: number;
  /** First month by which deposit + monthlies reach the VT half. */
  vtMonthReached: number | null;
  /** Balloon ÷ term: saving this monthly has the balloon ready. */
  sinkingFundMonthly: number;
  /** PCP monthly plus the sinking fund — the true cost to own. */
  pcpPlusSinkingMonthly: number;
  /** PCP monthly as a percentage of take-home, or null if unset. */
  monthlyAsPercentOfTakeHome: number | null;
}

function round2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

function clampMin0(n: number): number {
  return Number.isFinite(n) ? Math.max(0, n) : 0;
}

/** Effective monthly rate from an APR percentage. */
export function monthlyRate(aprPercent: number): number {
  const apr = clampMin0(aprPercent) / 100;
  return Math.pow(1 + apr, 1 / 12) - 1;
}

/**
 * Monthly payment for an amount financed with a balloon left at
 * the end. Balloon 0 gives the HP / personal-loan payment.
 */
export function monthlyPayment(
  amountFinanced: number,
  balloon: number,
  aprPercent: number,
  termMonths: number,
): number {
  const financed = clampMin0(amountFinanced);
  const finalPayment = clampMin0(balloon);
  const months = Math.max(1, Math.round(termMonths || 1));
  const r = monthlyRate(aprPercent);
  if (r === 0) return Math.max(0, (financed - finalPayment) / months);
  const payment =
    (financed - finalPayment / Math.pow(1 + r, months)) *
    (r / (1 - Math.pow(1 + r, -months)));
  return Math.max(0, payment);
}

export function calculatePcp(input: PcpInput): PcpResult {
  const carPrice = clampMin0(input.carPrice);
  const deposit = clampMin0(input.deposit);
  const months = Math.max(1, Math.round(input.termMonths || 1));
  const balloon = clampMin0(input.balloon);
  const optionFee = clampMin0(input.optionFee);
  const amountFinanced = Math.max(0, carPrice - deposit);

  // Keep full precision internally so totals match the worked
  // example to the penny; round only what is returned.
  const pcpMonthly = monthlyPayment(
    amountFinanced,
    balloon,
    input.aprPercent,
    months,
  );
  const hpMonthly = monthlyPayment(
    amountFinanced,
    0,
    input.aprPercent,
    months,
  );
  const loanMonthly = monthlyPayment(
    amountFinanced,
    0,
    input.loanAprPercent,
    months,
  );

  const excessMilesPerYear = Math.max(
    0,
    clampMin0(input.expectedAnnualMiles) -
      clampMin0(input.annualMileageAllowance),
  );
  const excessMilesTotal = excessMilesPerYear * (months / 12);
  const excessMileageCharge =
    (excessMilesTotal * clampMin0(input.excessChargePencePerMile)) / 100;

  const totalHandBack = deposit + months * pcpMonthly + excessMileageCharge;
  const totalToOwn = deposit + months * pcpMonthly + balloon + optionFee;
  const costOfCredit = totalToOwn - carPrice;

  const hpTotal = deposit + months * hpMonthly;
  const loanTotal = deposit + months * loanMonthly;

  const vtHalf = totalToOwn / 2;
  let vtMonthReached: number | null = null;
  for (let k = 0; k <= months; k += 1) {
    if (deposit + k * pcpMonthly >= vtHalf) {
      vtMonthReached = k;
      break;
    }
  }

  const sinkingFundMonthly = balloon / months;
  const takeHome = clampMin0(input.monthlyTakeHome);

  return {
    amountFinanced: round2(amountFinanced),
    balloonPercentOfPrice:
      carPrice > 0 ? round2((balloon / carPrice) * 100) : 0,
    monthlyRatePercent:
      Math.round(monthlyRate(input.aprPercent) * 10000000) / 100000,
    pcpMonthly: round2(pcpMonthly),
    totalHandBack: round2(totalHandBack),
    totalToOwn: round2(totalToOwn),
    costOfCredit: round2(costOfCredit),
    excessMilesTotal: round2(excessMilesTotal),
    excessMileageCharge: round2(excessMileageCharge),
    hpMonthly: round2(hpMonthly),
    hpTotal: round2(hpTotal),
    hpInterest: round2(hpTotal - carPrice),
    loanMonthly: round2(loanMonthly),
    loanTotal: round2(loanTotal),
    loanInterest: round2(loanTotal - carPrice),
    pcpExtraInterestVsHp: round2(costOfCredit - (hpTotal - carPrice)),
    equity: round2(clampMin0(input.expectedEndValue) - balloon),
    vtHalf: round2(vtHalf),
    vtMonthReached,
    sinkingFundMonthly: round2(sinkingFundMonthly),
    // Sum of the two rounded monthly amounts actually paid/saved.
    pcpPlusSinkingMonthly: round2(
      round2(pcpMonthly) + round2(sinkingFundMonthly),
    ),
    monthlyAsPercentOfTakeHome:
      takeHome > 0 ? round2((pcpMonthly / takeHome) * 100) : null,
  };
}

/**
 * Top-up needed to reach the voluntary-termination half figure
 * after a given number of monthly payments (excluding arrears
 * and any damage or excess-mileage charges).
 */
export function voluntaryTerminationTopUp(
  input: PcpInput,
  monthsPaid: number,
): number {
  const deposit = clampMin0(input.deposit);
  const months = Math.max(1, Math.round(input.termMonths || 1));
  const amountFinanced = Math.max(0, clampMin0(input.carPrice) - deposit);
  const pcpMonthly = monthlyPayment(
    amountFinanced,
    input.balloon,
    input.aprPercent,
    months,
  );
  const totalToOwn =
    deposit +
    months * pcpMonthly +
    clampMin0(input.balloon) +
    clampMin0(input.optionFee);
  const paid =
    deposit + Math.max(0, Math.round(monthsPaid || 0)) * pcpMonthly;
  return round2(Math.max(0, totalToOwn / 2 - paid));
}
