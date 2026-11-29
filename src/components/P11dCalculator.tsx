"use client";

import { useMemo, useState } from "react";
import {
  calculateP11d,
  type P11dBenefitInput,
  type P11dBenefitKind,
} from "@/lib/p11d";
import type { TaxNation } from "@/lib/income-tax-bands";

const inputClass =
  "w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2.5 text-base text-slate-900 dark:text-slate-50 shadow-sm transition focus:border-brand-700 focus:outline-none focus:ring-1 focus:ring-brand-700";
const labelClass = "block text-sm font-medium text-slate-700 dark:text-slate-300";
const hintClass = "mt-1 text-xs text-slate-500 dark:text-slate-400";

function fmt(n: number): string {
  return `£${n.toLocaleString("en-GB", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

function num(v: string): number {
  const n = parseFloat(v.replace(/[^0-9.]/g, ""));
  return Number.isFinite(n) ? n : 0;
}

const KIND_LABELS: Record<P11dBenefitKind, string> = {
  car: "Company car",
  carFuel: "Fuel for private use in the car",
  van: "Company van (private use)",
  medical: "Private medical insurance",
  loan: "Cheap or interest-free loan",
  other: "Another benefit (enter its cost)",
};

let nextId = 3;

interface Row extends P11dBenefitInput {
  id: number;
}

export default function P11dCalculator() {
  const [salary, setSalary] = useState("45000");
  const [nation, setNation] = useState<TaxNation>("england");
  const [rows, setRows] = useState<Row[]>([
    {
      id: 1,
      kind: "car",
      label: "Company car",
      listPrice: 35000,
      co2: 110,
      electricRangeMiles: null,
      dieselSupplement: false,
      madeGood: 0,
    },
    {
      id: 2,
      kind: "medical",
      label: "Medical insurance",
      cost: 1200,
      madeGood: 0,
    },
  ]);

  const result = useMemo(
    () => calculateP11d(rows, num(salary), nation),
    [rows, salary, nation],
  );

  function update(id: number, patch: Partial<Row>) {
    setRows((rs) => rs.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  }

  function addRow() {
    setRows((rs) => [
      ...rs,
      {
        id: nextId++,
        kind: "other",
        label: "Another benefit",
        cost: 0,
        madeGood: 0,
      },
    ]);
  }

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="p11d-salary">
              Employee&apos;s salary (before the benefits)
            </label>
            <input
              id="p11d-salary"
              className={inputClass}
              inputMode="decimal"
              value={salary}
              onChange={(e) => setSalary(e.target.value)}
            />
            <p className={hintClass}>
              The benefits sit on top of the salary, so they are taxed at
              the employee&apos;s highest rate.
            </p>
          </div>
          <div>
            <label className={labelClass} htmlFor="p11d-nation">
              Where does the employee pay tax?
            </label>
            <select
              id="p11d-nation"
              className={inputClass}
              value={nation}
              onChange={(e) => setNation(e.target.value as TaxNation)}
            >
              <option value="england">
                England, Wales or Northern Ireland
              </option>
              <option value="scotland">Scotland (Scottish rates)</option>
            </select>
          </div>
        </div>

        <div className="space-y-4">
          {rows.map((row, i) => (
            <fieldset
              key={row.id}
              className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-3"
            >
              <div className="flex items-center justify-between gap-3">
                <legend className="text-sm font-semibold text-slate-900 dark:text-slate-50">
                  Benefit {i + 1}
                </legend>
                {rows.length > 1 && (
                  <button
                    type="button"
                    onClick={() =>
                      setRows((rs) => rs.filter((r) => r.id !== row.id))
                    }
                    className="text-sm font-medium text-red-600 dark:text-red-400 hover:underline"
                  >
                    Remove
                  </button>
                )}
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className={labelClass}>Type of benefit</label>
                  <select
                    className={inputClass}
                    value={row.kind}
                    onChange={(e) =>
                      update(row.id, {
                        kind: e.target.value as P11dBenefitKind,
                      })
                    }
                  >
                    {(
                      Object.keys(KIND_LABELS) as P11dBenefitKind[]
                    ).map((k) => (
                      <option key={k} value={k}>
                        {KIND_LABELS[k]}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className={labelClass}>
                    Name for this benefit
                  </label>
                  <input
                    className={inputClass}
                    value={row.label}
                    onChange={(e) => update(row.id, { label: e.target.value })}
                  />
                </div>
              </div>

              {row.kind === "car" && (
                <div className="grid gap-3 sm:grid-cols-3">
                  <div>
                    <label className={labelClass}>List price (£)</label>
                    <input
                      className={inputClass}
                      inputMode="decimal"
                      defaultValue={row.listPrice ?? ""}
                      onChange={(e) =>
                        update(row.id, { listPrice: num(e.target.value) })
                      }
                    />
                    <p className={hintClass}>
                      The price when new, including VAT and accessories —
                      not what the employer paid.
                    </p>
                  </div>
                  <div>
                    <label className={labelClass}>CO2 emissions (g/km)</label>
                    <input
                      className={inputClass}
                      inputMode="numeric"
                      defaultValue={row.co2 ?? ""}
                      onChange={(e) =>
                        update(row.id, { co2: num(e.target.value) })
                      }
                    />
                  </div>
                  <div>
                    <label className={labelClass}>
                      Electric range (miles, hybrids only)
                    </label>
                    <input
                      className={inputClass}
                      inputMode="numeric"
                      placeholder="Only at 1–50 g/km"
                      onChange={(e) =>
                        update(row.id, {
                          electricRangeMiles:
                            e.target.value === ""
                              ? null
                              : num(e.target.value),
                        })
                      }
                    />
                  </div>
                  <label className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300 sm:col-span-3">
                    <input
                      type="checkbox"
                      checked={row.dieselSupplement ?? false}
                      onChange={(e) =>
                        update(row.id, {
                          dieselSupplement: e.target.checked,
                        })
                      }
                    />
                    Diesel car that does not meet the RDE2 standard (adds
                    4% — most diesels registered before 2021)
                  </label>
                </div>
              )}

              {row.kind === "carFuel" && (
                <p className={hintClass}>
                  Uses the percentage of the first company car above, on
                  the 2026/27 fuel multiplier of £29,200. Add the car
                  first if you have not.
                </p>
              )}

              {row.kind === "van" && (
                <label className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300">
                  <input
                    type="checkbox"
                    checked={row.zeroEmissionVan ?? false}
                    onChange={(e) =>
                      update(row.id, { zeroEmissionVan: e.target.checked })
                    }
                  />
                  Fully electric van (no benefit charge in 2026/27)
                </label>
              )}

              {(row.kind === "medical" || row.kind === "other") && (
                <div>
                  <label className={labelClass}>
                    Cost to the employer (£)
                  </label>
                  <input
                    className={inputClass}
                    inputMode="decimal"
                    defaultValue={row.cost ?? ""}
                    onChange={(e) =>
                      update(row.id, { cost: num(e.target.value) })
                    }
                  />
                </div>
              )}

              {row.kind === "loan" && (
                <div className="grid gap-3 sm:grid-cols-3">
                  <div>
                    <label className={labelClass}>
                      Average loan balance (£)
                    </label>
                    <input
                      className={inputClass}
                      inputMode="decimal"
                      onChange={(e) =>
                        update(row.id, { loanBalance: num(e.target.value) })
                      }
                    />
                  </div>
                  <div>
                    <label className={labelClass}>
                      HMRC official rate (%)
                    </label>
                    <input
                      className={inputClass}
                      inputMode="decimal"
                      placeholder="On the P11D working sheet"
                      onChange={(e) =>
                        update(row.id, {
                          loanOfficialRatePercent: num(e.target.value),
                        })
                      }
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Interest paid (%)</label>
                    <input
                      className={inputClass}
                      inputMode="decimal"
                      defaultValue="0"
                      onChange={(e) =>
                        update(row.id, {
                          loanRatePaidPercent: num(e.target.value),
                        })
                      }
                    />
                  </div>
                </div>
              )}

              <div>
                <label className={labelClass}>
                  Employee paid towards it — “made good” (£)
                </label>
                <input
                  className={inputClass}
                  inputMode="decimal"
                  defaultValue={row.madeGood || ""}
                  placeholder="0"
                  onChange={(e) =>
                    update(row.id, { madeGood: num(e.target.value) })
                  }
                />
                <p className={hintClass}>
                  Anything the employee paid the employer for this
                  benefit comes off the taxable amount.
                </p>
              </div>
            </fieldset>
          ))}
        </div>

        <button
          type="button"
          onClick={addRow}
          className="rounded-lg bg-brand-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-800"
        >
          Add another benefit
        </button>
      </div>

      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm space-y-4">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-50">
          The P11D figures
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm table-stack">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800">
                <th className="py-2 pr-3 font-semibold">Benefit</th>
                <th className="py-2 pr-3 font-semibold">How it is worked out</th>
                <th className="py-2 font-semibold text-right">
                  Taxable amount
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {result.benefits.map((b, i) => (
                <tr key={i}>
                  <td className="py-2 pr-3 font-medium">{b.label}</td>
                  <td className="py-2 pr-3 text-slate-600 dark:text-slate-400">
                    {b.basis}
                    {b.madeGood > 0
                      ? ` − ${fmt(b.madeGood)} made good`
                      : ""}
                  </td>
                  <td className="py-2 text-right font-medium">
                    {fmt(b.cashEquivalent)}
                  </td>
                </tr>
              ))}
              <tr className="border-t-2 border-slate-200 dark:border-slate-700 font-semibold">
                <td className="py-2 pr-3" colSpan={2}>
                  Total taxable benefits
                </td>
                <td className="py-2 text-right">
                  {fmt(result.totalCashEquivalent)}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl bg-slate-50 dark:bg-slate-800 p-4">
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Tax the employee pays on these benefits
            </p>
            <p className="text-2xl font-bold text-slate-900 dark:text-slate-50">
              {fmt(result.employeeTax)}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Collected through the employee&apos;s tax code or Self
              Assessment.
            </p>
          </div>
          <div className="rounded-xl bg-slate-50 dark:bg-slate-800 p-4">
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Employer Class 1A on the P11D(b) — 15% for 2026/27
            </p>
            <p className="text-2xl font-bold text-slate-900 dark:text-slate-50">
              {fmt(result.employerClass1A)}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              The employer&apos;s bill, on every benefit added together —
              due by 22 July 2027 for 2026/27.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
