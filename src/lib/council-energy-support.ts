/**
 * Council Energy Support Finder — data and rules.
 *
 * Two England schemes, both delivered through local councils:
 *
 * 1. The £100 Household Energy Payment (HEP): a one-off payment to
 *    households in Council Tax bands A–D whose property is their
 *    sole or main residence on 4 January 2027. Paid automatically by
 *    Direct Debit where the council holds the details (statement
 *    reference "GOV ENERGY PAYMENT"); everyone else is written to
 *    and must give bank details by 1 March 2027 or the £100 becomes
 *    a Council Tax account credit. The scheme closes 31 May 2027.
 *    A separate £100 million Discretionary Fund covers households
 *    outside the core scheme (bands E–H, HMO tenants whose landlord
 *    is liable, hardship cases); councils publish their criteria by
 *    12 February 2027.
 *
 * 2. The Crisis and Resilience Fund (CRF), 1 April 2026 to
 *    31 March 2029: replaced the Household Support Fund and
 *    Discretionary Housing Payments in England. Every unitary and
 *    county council must run a scheme literally named "Crisis
 *    Payment" — open all year, at least two application routes,
 *    urgent payments aimed within 48 hours. Councils are forbidden
 *    from requiring a means-tested benefit. Awards are
 *    discretionary and NO fixed per-household amount exists
 *    anywhere: this module never states a Crisis Payment amount.
 *
 * Sources (read in full, 29 Nov 2026): GOV.UK, "Household Energy
 * Payment 2027: factsheet for households" (24 Nov 2026) and the
 * billing-authority guidance; GOV.UK, "Crisis and Resilience Fund:
 * guidance for local authorities in England (1 April 2026 to
 * 31 March 2029)"; the Crisis Payment pages of Sheffield,
 * Westmorland and Furness, Slough and Central Bedfordshire
 * councils. Full research file: seo/finder-research-2026-11-29.md.
 */

export const HEP_AMOUNT = 100;
export const HEP_QUALIFYING_DATE = "4 January 2027";
export const HEP_BANK_DETAILS_DEADLINE = "1 March 2027";
export const HEP_SCHEME_CLOSE = "31 May 2027";
export const HEP_STATEMENT_REFERENCE = "GOV ENERGY PAYMENT";
export const DISCRETIONARY_PUBLISH_BY = "12 February 2027";

export const COUNCIL_TAX_BAND_CHECK_URL = "https://www.gov.uk/council-tax-bands";
export const FIND_LOCAL_COUNCIL_URL = "https://www.gov.uk/find-local-council";
export const POSTCODES_IO_URL = "https://api.postcodes.io/postcodes";

/** The subset of the postcodes.io response this tool uses. */
export interface PostcodeLookup {
  postcode: string;
  /** Council Tax billing authority (unitary or district council). */
  district: string;
  /** County council in two-tier areas; null where there is none. */
  county: string | null;
  country: string;
}

/**
 * The council that runs the Crisis Payment scheme for an address:
 * the county council in two-tier areas, otherwise the unitary or
 * metropolitan council named as the district. (Housing Payments in
 * two-tier areas can sit with the district instead — see the page.)
 */
export function crisisPaymentCouncil(lookup: PostcodeLookup): string {
  return lookup.county ?? lookup.district;
}

export type CouncilTaxBand =
  | "A"
  | "B"
  | "C"
  | "D"
  | "E"
  | "F"
  | "G"
  | "H"
  | "dont-know";

export type LiablePerson = "me" | "jointly" | "landlord-hmo" | "someone-else";

export type HepExemption =
  | "none"
  | "students"
  | "severe-mental-impairment"
  | "under-18"
  | "annexe"
  | "council-tax-support-100"
  | "disabled-band-reduction";

export interface HepInput {
  /** "" while the user has not answered yet. */
  band: CouncilTaxBand | "";
  /** The property is the household's sole or main residence. */
  mainHome: boolean | null;
  liable: LiablePerson | "";
  exemption: HepExemption;
  /** Pays Council Tax by Direct Debit (null = not answered). */
  directDebit: boolean | null;
}

export type HepStatus =
  | "incomplete"
  | "check-band"
  | "not-main-home"
  | "hmo-landlord"
  | "outside-core"
  | "automatic"
  | "letter-route";

export interface HepVerdict {
  status: HepStatus;
  title: string;
  points: string[];
}

const EXEMPTION_LABELS: Record<Exclude<HepExemption, "none">, string> = {
  students: "a home where everyone is a student",
  "severe-mental-impairment":
    "a home where everyone is severely mentally impaired",
  "under-18": "a home where everyone is under 18",
  annexe: "an annexe occupied by a dependent relative",
  "council-tax-support-100":
    "a household whose bill is reduced to nil by Council Tax Support",
  "disabled-band-reduction": "the disabled band reduction",
};

/**
 * The £100 Household Energy Payment check, following the GOV.UK
 * factsheet rules exactly. Deliberately conservative: anything the
 * rules do not clearly cover is routed to the council's
 * Discretionary Fund rather than promised.
 */
export function assessHep(input: HepInput): HepVerdict {
  const { band, mainHome, liable, exemption, directDebit } = input;

  if (band === "" || mainHome === null || liable === "") {
    return {
      status: "incomplete",
      title: "Answer the questions to see your result",
      points: [
        "Your band, whether this is your main home and who is liable for the Council Tax decide the payment — nothing is sent anywhere; the check runs in your browser.",
      ],
    };
  }

  if (mainHome === false) {
    return {
      status: "not-main-home",
      title: "Not eligible — not your main home",
      points: [
        "The £100 payment only goes to a household's sole or main residence on 4 January 2027. Second homes and empty properties do not qualify, even in bands A to D.",
        "If you are in financial hardship, your council's Crisis Payment scheme (below) and, from February 2027, its Discretionary Fund are the routes to ask about.",
      ],
    };
  }

  if (liable === "landlord-hmo") {
    return {
      status: "hmo-landlord",
      title: "No payment for the property — Discretionary Fund instead",
      points: [
        "Where the landlord is liable for the Council Tax on a house in multiple occupation (HMO), no one receives the £100 for that property — it is not paid to the landlord to pass on either.",
        "Households in this position are exactly who the £100 million Discretionary Fund is for. Councils publish their criteria by 12 February 2027 — check your council's website, and ask about its Crisis Payment scheme (below) in the meantime.",
      ],
    };
  }

  if (band === "dont-know") {
    return {
      status: "check-band",
      title: "Check your Council Tax band first",
      points: [
        "The payment turns on the band, so check yours on the official GOV.UK Council Tax band service, then come back and run the check again.",
        "The band that counts is the one on 4 January 2027 — a successful challenge afterwards does not change eligibility, even if it is backdated.",
      ],
    };
  }

  const bandReducedToD = exemption === "disabled-band-reduction" && band === "E";
  const inCoreBand = ["A", "B", "C", "D"].includes(band) || bandReducedToD;

  if (!inCoreBand) {
    return {
      status: "outside-core",
      title: `Band ${band} — outside the core scheme`,
      points: [
        "The £100 payment covers bands A to D only. Bands E to H do not qualify for the core payment.",
        "Councils have a £100 million Discretionary Fund for households hit hardest by energy costs who miss the core scheme. Councils publish their criteria by 12 February 2027 — and their Crisis Payment scheme (below) is open all year.",
      ],
    };
  }

  const points: string[] = [];
  if (bandReducedToD) {
    points.push(
      "A band E property on the disabled band reduction is treated as band D, so it qualifies.",
    );
  } else if (exemption !== "none" && exemption !== "disabled-band-reduction") {
    points.push(
      `You still qualify: ${EXEMPTION_LABELS[exemption]} is covered by the scheme even though no Council Tax is payable in the usual way.`,
    );
  }
  if (liable === "jointly") {
    points.push(
      "There is one £100 payment per household — where residents are jointly liable it is paid to one of them, not £100 each.",
    );
  }
  if (liable === "someone-else") {
    points.push(
      "The payment follows the household at the property. If someone else is the liable person but this is your main home in bands A to D, ask your council how it will pay your household before 1 March 2027.",
    );
  }

  if (directDebit === true) {
    points.push(
      `You pay Council Tax by Direct Debit, so where your council holds your verified bank details the £100 is paid automatically from 4 January 2027 — look for "${HEP_STATEMENT_REFERENCE}" on your bank statement. You do not need to apply.`,
    );
    return {
      status: "automatic",
      title: "Eligible — the £100 should arrive automatically",
      points,
    };
  }

  points.push(
    "Your council will write to you (letters go out in December and January) explaining how to give your bank details. Give them by 1 March 2027; if you do not, the £100 is added as a credit to your Council Tax account instead — you do not lose it.",
  );
  points.push(
    "Payments run from 4 January 2027 and the scheme closes on 31 May 2027, so do not sit on the letter.",
  );
  return {
    status: "letter-route",
    title: "Eligible — watch for your council's letter",
    points,
  };
}

/** One council's Crisis Payment record, as published by the council. */
export interface CouncilCrisisRecord {
  /** Name exactly as postcodes.io returns it in admin_district. */
  name: string;
  /** The council's own description of who the scheme is for. */
  whoCanApply: string[];
  /** What the scheme can help with, per the council's page. */
  covers: string[];
  applyUrl: string;
  phone: string;
  /** How the council says decisions and urgent cases are handled. */
  decisionTime: string;
  /** Fund end date as published, or null if the council states none. */
  endDate: string | null;
  /** The council's main website. */
  website: string;
  /** Extra published facts (allocations, payout method) — optional. */
  note?: string;
}

/**
 * The four councils whose Crisis Payment pages were read in full
 * on 29 Nov 2026. Every other council gets the honest national
 * fallback in the component — no record is invented.
 */
export const COUNCIL_CRISIS_RECORDS: CouncilCrisisRecord[] = [
  {
    name: "Sheffield",
    whoCanApply: [
      "Aged 16 or over and a resident in Sheffield",
      "In financial hardship or a crisis and cannot afford to meet essential needs",
      "You do not need to be receiving benefits to apply",
      "You should not have received a Crisis Payment in the last 6 months — one application per 6-month period",
    ],
    covers: [
      "Food and essential housekeeping items",
      "Gas and electricity",
      "Water, telephone and broadband",
      "Basic toiletries, essential travel and essential clothing",
      "Essential furniture and white goods",
      "Housing costs (rent, deposits, arrears) where a Housing Payment cannot help",
    ],
    applyUrl: "https://sheffield-framework.egovhub.net/SOCIALFUND/launch",
    phone: "0114 273 4567",
    decisionTime:
      "A decision within 5 working days of a complete application; urgent need is aimed to be met within 48 hours. Support is cash-first where possible, or vouchers or goods.",
    endDate: null,
    website: "https://www.sheffield.gov.uk",
    note: "Sheffield has been allocated £9.97 million for 2026 to 2027. The amount awarded is decided case by case — the council publishes no fixed award.",
  },
  {
    name: "Westmorland and Furness",
    whoCanApply: [
      "Aged 16 or over and live in the Westmorland and Furness area",
      "Struggling to afford essentials such as food, energy or heating oil",
      "You do not need to be in receipt of benefits to apply",
      "You can only apply once in a 6-month period, and will need evidence of income and expenditure, identity and address",
    ],
    covers: [
      "Food",
      "Energy or heating oil — with extra support for heating oil, particularly in rural areas",
      "Household essentials and other urgent needs",
    ],
    applyUrl:
      "https://central.digital.westmorlandandfurness.gov.uk/w/webpage/auth-service?service=hsf",
    phone: "0300 373 3300",
    decisionTime:
      "Support is provided through a Post Office payout as quickly as possible; urgent payments are aimed to be made within 48 hours of a completed application.",
    endDate: "31 March 2027, or until the funding has been fully allocated",
    website: "https://www.westmorlandandfurness.gov.uk",
    note: "The council publishes no fixed award amount — each award is assessed on the household's circumstances.",
  },
  {
    name: "Slough",
    whoCanApply: [
      "The scheme is open to all Slough households in financial difficulty or crisis who cannot meet their essential needs",
      "The council particularly encourages applications from people in work on a low income, pensioners, carers, care leavers, disabled people, people at risk of homelessness, and people with no recourse to public funds in exceptional circumstances",
      "Each application is assessed on its own merits — you will need evidence of income, expenditure, savings and identity",
      "You can reapply after 6 months",
    ],
    covers: [
      "Essential needs in a crisis, assessed case by case",
      "Support is provided through the council's existing discretionary payments process",
    ],
    applyUrl: "https://sloughdhp.teamnetsol.com/dhp/home",
    phone: "01753 475111",
    decisionTime:
      "Applications are processed within 15 to 20 working days — the slowest of the councils we checked, so apply early.",
    endDate: "31 March 2027 (the council's published fund period)",
    website: "https://www.slough.gov.uk",
    note: "Slough has been allocated £2.7 million for 1 April 2026 to 31 March 2027. No fixed per-household Crisis Payment amount is published.",
  },
  {
    name: "Central Bedfordshire",
    whoCanApply: [
      "Aged 16 or over and a resident of Central Bedfordshire",
      "Struggling to afford essential costs",
      "You do not need to be in receipt of benefits to apply",
      "You can only apply for a Crisis Payment once in a 6-month period, and will need evidence of income and expenditure, and of identity and address",
    ],
    covers: [
      "Food",
      "Energy, including heating oil",
      "Housing costs",
      "Basic household items",
    ],
    applyUrl: "https://forms.centralbedfordshire.gov.uk/xfp/form/773",
    phone: "0300 300 8000",
    decisionTime:
      "The council aims to give an outcome within 5 working days, and to provide support within 48 hours where the need is urgent.",
    endDate: null,
    website: "https://www.centralbedfordshire.gov.uk",
    note: "The amount depends on your circumstances and every award is discretionary — the council publishes no fixed amount.",
  },
];

/** Find a full record by the council names postcodes.io returns. */
export function findCrisisRecord(
  district: string,
  county: string | null,
): CouncilCrisisRecord | null {
  const names = [district, county].filter((n): n is string => Boolean(n));
  return (
    COUNCIL_CRISIS_RECORDS.find((r) => names.includes(r.name)) ?? null
  );
}
