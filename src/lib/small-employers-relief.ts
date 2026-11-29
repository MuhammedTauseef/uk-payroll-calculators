/**
 * Small Employers' Relief — 2026/27, from GOV.UK ("Get financial
 * help with statutory pay" and "Rates and thresholds for employers
 * 2026 to 2027", read 29 November 2026).
 *
 * The test: the employer's total Class 1 National Insurance —
 * employees' and employer's contributions together, ignoring any
 * Employment Allowance reduction — was £45,000 or less in the last
 * complete tax year before the relevant week.
 *
 *   Qualifies:     reclaim 109% of statutory pay (the pay back,
 *                  plus 9% compensation towards the employer's own
 *                  National Insurance and cover costs)
 *   Does not:      reclaim 92%
 *
 * The 109% figure is the 2026/27 rate. The 103% figure still
 * quoted in forums and older guides is out of date.
 *
 * It covers Statutory Maternity, Paternity, Adoption, Shared
 * Parental, Parental Bereavement and Neonatal Care Pay. The
 * standard weekly rate for the flat-rate weeks of these payments
 * in 2026/27 is £194.32 (the lower of £194.32 or 90% of average
 * weekly earnings, after the first 6 weeks of SMP/SAP at 90%).
 */

export const SER_NIC_LIMIT = 45000;
export const SER_RATE_QUALIFYING = 1.09;
export const SER_RATE_STANDARD = 0.92;
export const STATUTORY_WEEKLY_RATE_2026_27 = 194.32;

export type StatutoryPayType =
  | "smp"
  | "spp"
  | "sap"
  | "shpp"
  | "spbp"
  | "sncp";

export const STATUTORY_PAY_LABELS: Record<StatutoryPayType, string> = {
  smp: "Statutory Maternity Pay (SMP)",
  spp: "Statutory Paternity Pay (SPP)",
  sap: "Statutory Adoption Pay (SAP)",
  shpp: "Statutory Shared Parental Pay (ShPP)",
  spbp: "Statutory Parental Bereavement Pay (SPBP)",
  sncp: "Statutory Neonatal Care Pay (SNCP)",
};

export interface SerResult {
  qualifies: boolean;
  totalStatutoryPay: number;
  /** The rate that applies to this employer (1.09 or 0.92). */
  rateApplied: number;
  reclaim: number;
  /** What the reclaim would be at the other rate, for comparison. */
  reclaimAtOtherRate: number;
  /** The £ value of qualifying (or of not qualifying). */
  difference: number;
}

function round2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

export function calculateSer(
  totalClass1Nics: number,
  amounts: Record<StatutoryPayType, number>,
): SerResult {
  const qualifies = (totalClass1Nics || 0) <= SER_NIC_LIMIT;
  const total = Object.values(amounts).reduce(
    (s, v) => s + Math.max(0, v || 0),
    0,
  );
  const rateApplied = qualifies ? SER_RATE_QUALIFYING : SER_RATE_STANDARD;
  const otherRate = qualifies ? SER_RATE_STANDARD : SER_RATE_QUALIFYING;
  const reclaim = total * rateApplied;
  const reclaimAtOtherRate = total * otherRate;
  return {
    qualifies,
    totalStatutoryPay: round2(total),
    rateApplied,
    reclaim: round2(reclaim),
    reclaimAtOtherRate: round2(reclaimAtOtherRate),
    difference: round2(Math.abs(reclaim - reclaimAtOtherRate)),
  };
}
