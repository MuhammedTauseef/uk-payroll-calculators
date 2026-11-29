"use client";

import { useMemo, useState } from "react";
import {
  assessHep,
  COUNCIL_TAX_BAND_CHECK_URL,
  crisisPaymentCouncil,
  FIND_LOCAL_COUNCIL_URL,
  findCrisisRecord,
  POSTCODES_IO_URL,
  type CouncilTaxBand,
  type HepExemption,
  type LiablePerson,
  type PostcodeLookup,
} from "@/lib/council-energy-support";

const inputClass =
  "w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2.5 text-base text-slate-900 dark:text-slate-50 shadow-sm transition focus:border-brand-700 focus:outline-none focus:ring-1 focus:ring-brand-700";
const labelClass = "block text-sm font-medium text-slate-700 dark:text-slate-300";
const hintClass = "mt-1 text-xs text-slate-500 dark:text-slate-400";
const panelClass =
  "rounded-xl border p-4 sm:p-5 space-y-2 text-base leading-relaxed";

type LookupState =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "error"; message: string }
  | { kind: "done"; lookup: PostcodeLookup };

export default function CouncilEnergySupportFinder() {
  const [postcode, setPostcode] = useState("");
  const [lookupState, setLookupState] = useState<LookupState>({ kind: "idle" });

  const [band, setBand] = useState<CouncilTaxBand | "">("");
  const [mainHome, setMainHome] = useState<boolean | null>(null);
  const [liable, setLiable] = useState<LiablePerson | "">("");
  const [exemption, setExemption] = useState<HepExemption>("none");
  const [directDebit, setDirectDebit] = useState<boolean | null>(null);

  const verdict = useMemo(
    () => assessHep({ band, mainHome, liable, exemption, directDebit }),
    [band, mainHome, liable, exemption, directDebit],
  );

  const lookup =
    lookupState.kind === "done" ? lookupState.lookup : null;
  const inEngland = lookup !== null && lookup.country === "England";
  const crisisCouncil = lookup ? crisisPaymentCouncil(lookup) : null;
  const crisisRecord =
    lookup && inEngland
      ? findCrisisRecord(lookup.district, lookup.county)
      : null;

  async function runLookup() {
    const cleaned = postcode.trim();
    if (!cleaned) {
      setLookupState({
        kind: "error",
        message: "Enter your postcode first.",
      });
      return;
    }
    setLookupState({ kind: "loading" });
    try {
      const res = await fetch(
        `${POSTCODES_IO_URL}/${encodeURIComponent(cleaned)}`,
      );
      const data: unknown = await res.json().catch(() => null);
      const result =
        data && typeof data === "object" && "result" in data
          ? (data as { result: unknown }).result
          : null;
      if (
        !res.ok ||
        !result ||
        typeof result !== "object" ||
        !("admin_district" in result)
      ) {
        setLookupState({
          kind: "error",
          message:
            "We could not find that postcode. Check it and try again — postcodes are looked up with the free postcodes.io service and nothing you type is stored.",
        });
        return;
      }
      const r = result as {
        postcode?: string;
        admin_district: string;
        admin_county?: string | null;
        country: string;
      };
      setLookupState({
        kind: "done",
        lookup: {
          postcode: r.postcode ?? cleaned.toUpperCase(),
          district: r.admin_district,
          county: r.admin_county ? r.admin_county : null,
          country: r.country,
        },
      });
    } catch {
      setLookupState({
        kind: "error",
        message:
          "The postcode lookup did not respond. Check your connection and try again — or use GOV.UK's find your local council service instead.",
      });
    }
  }

  const verdictPanelClass =
    verdict.status === "automatic" || verdict.status === "letter-route"
      ? "border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-100"
      : verdict.status === "incomplete" || verdict.status === "check-band"
        ? "border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300"
        : "border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-100";

  return (
    <div className="relative rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm print:border-slate-300 print:shadow-none sm:p-6">
      <div className="space-y-8">
        {/* Step 1 — postcode */}
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
            Step 1 — Enter your postcode
          </h2>
          <div className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
            <div>
              <label htmlFor="esf-postcode" className={labelClass}>
                Your postcode
              </label>
              <input
                id="esf-postcode"
                value={postcode}
                onChange={(e) => setPostcode(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    void runLookup();
                  }
                }}
                placeholder="e.g. S1 2FE"
                autoComplete="postal-code"
                className={inputClass}
              />
              <p className={hintClass}>
                Looked up live with postcodes.io. Nothing is stored.
              </p>
            </div>
            <button
              type="button"
              onClick={() => void runLookup()}
              disabled={lookupState.kind === "loading"}
              className="rounded-lg bg-brand-700 px-5 py-2.5 text-base font-semibold text-white shadow-sm transition hover:bg-brand-800 disabled:cursor-wait disabled:opacity-60"
            >
              {lookupState.kind === "loading"
                ? "Looking up…"
                : "Find my council"}
            </button>
          </div>

          {lookupState.kind === "error" && (
            <div
              className={`${panelClass} border-red-300 dark:border-red-800 bg-red-50 dark:bg-red-950/40 text-red-900 dark:text-red-100`}
              role="alert"
            >
              <p>{lookupState.message}</p>
              <p>
                <a
                  href={FIND_LOCAL_COUNCIL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold underline underline-offset-2"
                >
                  Find your local council on GOV.UK
                </a>
              </p>
            </div>
          )}

          {lookup && inEngland && (
            <div
              className={`${panelClass} border-brand-300 dark:border-brand-800 bg-brand-50 dark:bg-brand-900/30 text-slate-800 dark:text-slate-100`}
            >
              <p>
                <strong>Your Council Tax billing authority:</strong>{" "}
                {lookup.district} — this council pays your £100 Household
                Energy Payment.
              </p>
              <p>
                <strong>Your Crisis Payment council:</strong>{" "}
                {crisisCouncil}
                {lookup.county && lookup.county !== lookup.district
                  ? " — in a two-tier area the county council runs the Crisis Payment scheme, while housing-cost help (Housing Payments) may sit with your district council, so check both."
                  : " — this council runs the Crisis Payment scheme for your address."}
              </p>
            </div>
          )}

          {lookup && !inEngland && (
            <div
              className={`${panelClass} border-amber-300 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-100`}
            >
              <p>
                <strong>
                  {lookup.postcode} is in {lookup.country}.
                </strong>{" "}
                The £100 Household Energy Payment and the Crisis and
                Resilience Fund are England schemes. Scotland, Wales and
                Northern Ireland receive the funding through the Barnett
                formula and run their own support, so the checks below do
                not apply to your address.
              </p>
              <p>
                Your council is {lookup.district}. Start with its website
                for local cost-of-living help, or use{" "}
                <a
                  href={FIND_LOCAL_COUNCIL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold underline underline-offset-2"
                >
                  GOV.UK&apos;s find your local council service
                </a>
                .
              </p>
            </div>
          )}
        </section>

        {/* Step 2 — the £100 check */}
        <section className="space-y-4">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
            Step 2 — Check your £100 Household Energy Payment
          </h2>
          <div className="grid gap-4 print:hidden sm:grid-cols-2">
            <div>
              <label htmlFor="esf-band" className={labelClass}>
                Council Tax band of your home
              </label>
              <select
                id="esf-band"
                value={band}
                onChange={(e) => setBand(e.target.value as CouncilTaxBand)}
                className={inputClass}
              >
                <option value="">Choose your band…</option>
                {(["A", "B", "C", "D", "E", "F", "G", "H"] as const).map(
                  (b) => (
                    <option key={b} value={b}>
                      Band {b}
                    </option>
                  ),
                )}
                <option value="dont-know">I don&apos;t know my band</option>
              </select>
              <p className={hintClass}>
                Not sure?{" "}
                <a
                  href={COUNCIL_TAX_BAND_CHECK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-brand-700 dark:text-brand-300 underline decoration-brand-300 underline-offset-2"
                >
                  Check your band on GOV.UK
                </a>{" "}
                — the band on 4 January 2027 is the one that counts.
              </p>
            </div>
            <div>
              <label htmlFor="esf-mainhome" className={labelClass}>
                Is this property your main home?
              </label>
              <select
                id="esf-mainhome"
                value={mainHome === null ? "" : mainHome ? "yes" : "no"}
                onChange={(e) =>
                  setMainHome(
                    e.target.value === ""
                      ? null
                      : e.target.value === "yes",
                  )
                }
                className={inputClass}
              >
                <option value="">Choose…</option>
                <option value="yes">Yes — my sole or main home</option>
                <option value="no">No — second home or empty</option>
              </select>
              <p className={hintClass}>
                The payment is assessed on where you live on 4 January
                2027.
              </p>
            </div>
            <div>
              <label htmlFor="esf-liable" className={labelClass}>
                Who is liable for the Council Tax?
              </label>
              <select
                id="esf-liable"
                value={liable}
                onChange={(e) => setLiable(e.target.value as LiablePerson)}
                className={inputClass}
              >
                <option value="">Choose…</option>
                <option value="me">Me</option>
                <option value="jointly">Me, jointly with others</option>
                <option value="landlord-hmo">
                  My landlord (I live in an HMO)
                </option>
                <option value="someone-else">Someone else</option>
              </select>
              <p className={hintClass}>
                One payment of £100 is made per eligible household.
              </p>
            </div>
            <div>
              <label htmlFor="esf-exemption" className={labelClass}>
                Does an exemption or reduction apply?
              </label>
              <select
                id="esf-exemption"
                value={exemption}
                onChange={(e) => setExemption(e.target.value as HepExemption)}
                className={inputClass}
              >
                <option value="none">None of these</option>
                <option value="students">Everyone here is a student</option>
                <option value="severe-mental-impairment">
                  Everyone is severely mentally impaired
                </option>
                <option value="under-18">Everyone is under 18</option>
                <option value="annexe">
                  Annexe occupied by a dependent relative
                </option>
                <option value="council-tax-support-100">
                  100% Council Tax Support (bill reduced to nil)
                </option>
                <option value="disabled-band-reduction">
                  Disabled band reduction (band E treated as D)
                </option>
              </select>
              <p className={hintClass}>
                Exempt households in bands A to D still get the payment.
              </p>
            </div>
            <div>
              <label htmlFor="esf-dd" className={labelClass}>
                Do you pay Council Tax by Direct Debit?
              </label>
              <select
                id="esf-dd"
                value={
                  directDebit === null ? "" : directDebit ? "yes" : "no"
                }
                onChange={(e) =>
                  setDirectDebit(
                    e.target.value === ""
                      ? null
                      : e.target.value === "yes",
                  )
                }
                className={inputClass}
              >
                <option value="">Choose…</option>
                <option value="yes">Yes</option>
                <option value="no">No</option>
              </select>
              <p className={hintClass}>
                Direct Debit payers are paid automatically — no
                application, and you do not need to set one up.
              </p>
            </div>
          </div>

          <div className={`${panelClass} ${verdictPanelClass}`} aria-live="polite">
            <p className="font-semibold">{verdict.title}</p>
            {verdict.points.map((point) => (
              <p key={point.slice(0, 48)}>{point}</p>
            ))}
          </div>
        </section>

        {/* Step 3 — Crisis Payment */}
        <section className="space-y-3">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
            Step 3 — Your council&apos;s Crisis Payment scheme
          </h2>
          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-300">
            The Crisis and Resilience Fund gives councils money for
            households in financial crisis. Its Crisis Payment can help
            with food, energy, essential furniture and appliances,
            clothing, transport and — where a Housing Payment cannot —
            housing costs. It is a grant, not a loan, and{" "}
            <strong>you do not need to be on benefits to apply</strong>:
            councils are not allowed to require a means-tested benefit.
            How much you get is decided by your council case by case —
            no fixed amount exists, so treat any website promising a
            set figure with suspicion.
          </p>

          {!lookup && (
            <div
              className={`${panelClass} border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300`}
            >
              <p>
                Enter your postcode in Step 1 and this section fills in
                your own council&apos;s scheme — its criteria, its
                application form and its phone number where we have read
                them in full.
              </p>
            </div>
          )}

          {lookup && inEngland && crisisRecord && (
            <div
              className={`${panelClass} border-brand-300 dark:border-brand-800 bg-brand-50 dark:bg-brand-900/30 text-slate-800 dark:text-slate-100`}
            >
              <p className="font-semibold">
                {crisisRecord.name} — Crisis Payment
              </p>
              <p className="font-medium">Who can apply:</p>
              <ul className="list-disc space-y-1 pl-5">
                {crisisRecord.whoCanApply.map((item) => (
                  <li key={item.slice(0, 48)}>{item}</li>
                ))}
              </ul>
              <p className="font-medium">It can help with:</p>
              <ul className="list-disc space-y-1 pl-5">
                {crisisRecord.covers.map((item) => (
                  <li key={item.slice(0, 48)}>{item}</li>
                ))}
              </ul>
              <p>
                <strong>Decisions:</strong> {crisisRecord.decisionTime}
              </p>
              <p>
                <strong>Fund end date:</strong>{" "}
                {crisisRecord.endDate ??
                  "None published by the council — the national fund runs to 31 March 2029, but councils publish year-by-year allocations, so check the council's page before relying on it."}
              </p>
              {crisisRecord.note && <p>{crisisRecord.note}</p>}
              <p className="flex flex-wrap gap-3 pt-1">
                <a
                  href={crisisRecord.applyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-brand-700 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-800"
                >
                  Apply on the council&apos;s website →
                </a>
                <a
                  href={`tel:${crisisRecord.phone.replace(/\s/g, "")}`}
                  className="rounded-lg border border-brand-700 px-4 py-2 text-sm font-semibold text-brand-700 dark:text-brand-300 transition hover:bg-brand-50 dark:hover:bg-brand-900/30"
                >
                  Phone: {crisisRecord.phone}
                </a>
              </p>
              <p className="text-sm">
                Have evidence of your income and spending, your identity
                and your address ready before you start the form.
              </p>
            </div>
          )}

          {lookup && inEngland && !crisisRecord && (
            <div
              className={`${panelClass} border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 text-slate-700 dark:text-slate-300`}
            >
              <p className="font-semibold text-slate-900 dark:text-slate-50">
                {crisisCouncil} must run a Crisis Payment scheme
              </p>
              <p>
                We have not yet read {crisisCouncil}&apos;s own page in
                full, so we will not guess at its criteria — but the
                national rules guarantee this much:
              </p>
              <ul className="list-disc space-y-1 pl-5">
                <li>
                  Every unitary and county council in England must run a
                  scheme called <strong>“Crisis Payment”</strong>, open
                  all year round.
                </li>
                <li>
                  You do <strong>not</strong> need to be on benefits —
                  councils are forbidden from requiring a means-tested
                  benefit.
                </li>
                <li>
                  There must be at least two ways to apply (for example
                  online and by phone), and urgent cases are aimed to
                  be paid within 48 hours.
                </li>
                <li>
                  One application in each 6-month period is the typical
                  rule, and awards are discretionary — no fixed amount
                  is promised anywhere.
                </li>
              </ul>
              <p>
                Go to{" "}
                <a
                  href={FIND_LOCAL_COUNCIL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-brand-700 dark:text-brand-300 underline decoration-brand-300 underline-offset-2"
                >
                  GOV.UK&apos;s find your local council service
                </a>{" "}
                to reach {crisisCouncil}&apos;s website, then search
                that site for <strong>“Crisis Payment”</strong> — every
                council must use that exact name for the scheme.
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
