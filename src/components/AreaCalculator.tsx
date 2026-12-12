"use client";

import PrintButton from "@/components/PrintButton";
import StickyResultBar from "@/components/StickyResultBar";

import { useMemo, useState } from "react";
import {
  AREA_UNIT_LABELS,
  areaBreakdown,
  calculateFlooring,
  circleArea,
  convertArea,
  ellipseArea,
  feetInchesToMetres,
  lShapeArea,
  lengthToMetres,
  rectangleArea,
  trapezoidArea,
  triangleArea,
  type AreaUnit,
  type LengthUnit,
  type ShapeKind,
  type ShapeResult,
} from "@/lib/area";

const gbp = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
});

function parseAmount(value: string): number {
  const n = Number(value.replace(/[^0-9.]/g, ""));
  return Number.isFinite(n) ? n : 0;
}

function fmt(n: number, dp = 2): string {
  return n.toLocaleString("en-GB", {
    minimumFractionDigits: dp,
    maximumFractionDigits: dp,
  });
}

const inputClass =
  "w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2.5 text-base text-slate-900 dark:text-slate-50 shadow-sm transition focus:border-brand-700 focus:outline-none focus:ring-1 focus:ring-brand-700";
const labelClass = "block text-sm font-medium text-slate-700 dark:text-slate-300";
const helperClass = "mt-1 text-xs text-slate-500 dark:text-slate-400";
const buttonClass =
  "rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 shadow-sm transition hover:border-brand-700 hover:text-brand-700 dark:hover:text-brand-300";

type Mode = "shape" | "convert" | "flooring";
type DimUnit = LengthUnit | "ftin";

const LENGTH_OPTIONS: { value: DimUnit; label: string }[] = [
  { value: "m", label: "metres (m)" },
  { value: "cm", label: "centimetres (cm)" },
  { value: "mm", label: "millimetres (mm)" },
  { value: "ft", label: "feet (ft)" },
  { value: "in", label: "inches (in)" },
  { value: "ftin", label: "feet and inches" },
  { value: "yd", label: "yards (yd)" },
];

interface ExtraRow {
  id: number;
  sign: "add" | "subtract";
  length: string;
  width: string;
}

export default function AreaCalculator() {
  const [mode, setMode] = useState<Mode>("shape");
  const [shape, setShape] = useState<ShapeKind>("rectangle");
  const [unit, setUnit] = useState<DimUnit>("m");
  // a/b/c/d are the shape's dimensions in reading order:
  // rectangle L×W, circle diameter-or-radius, triangle base×height,
  // trapezoid a, b, distance; ellipse length×width; L outer L×W, cut L×W.
  const [a, setA] = useState("4");
  const [b, setB] = useState("3.5");
  const [c, setC] = useState("2");
  const [d, setD] = useState("1.5");
  const [aInches, setAInches] = useState("0");
  const [bInches, setBInches] = useState("0");
  const [circleKind, setCircleKind] = useState<"diameter" | "radius">(
    "diameter",
  );
  const [quantity, setQuantity] = useState("1");
  const [extraRows, setExtraRows] = useState<ExtraRow[]>([]);
  const [nextRowId, setNextRowId] = useState(1);

  const [convertValue, setConvertValue] = useState("14");
  const [convertFrom, setConvertFrom] = useState<AreaUnit>("m2");
  const [convertTo, setConvertTo] = useState<AreaUnit>("ft2");

  const [netArea, setNetArea] = useState("14");
  const [wastage, setWastage] = useState("10");
  const [packCoverage, setPackCoverage] = useState("2.2");
  const [packUnit, setPackUnit] = useState<"m2" | "ft2">("m2");
  const [priceMode, setPriceMode] = useState<"pack" | "m2">("pack");
  const [price, setPrice] = useState("45");
  const [underlay, setUnderlay] = useState("");

  function toMetres(value: string, inches: string): number {
    if (unit === "ftin") {
      return feetInchesToMetres(parseAmount(value), parseAmount(inches));
    }
    return lengthToMetres(parseAmount(value), unit);
  }

  const shapeResult: ShapeResult = useMemo(() => {
    const am = toMetres(a, aInches);
    const bm = toMetres(b, bInches);
    const cm = toMetres(c, "0");
    const dm = toMetres(d, "0");
    switch (shape) {
      case "circle":
        return circleArea(am, circleKind);
      case "triangle":
        return triangleArea(am, bm);
      case "trapezoid":
        return trapezoidArea(am, bm, cm);
      case "ellipse":
        return ellipseArea(am, bm);
      case "l-shape":
        return lShapeArea(am, bm, cm, dm);
      default:
        return rectangleArea(am, bm);
    }
    // toMetres reads unit; listed via unit below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shape, unit, a, b, c, d, aInches, bInches, circleKind]);

  // Extra rectangles are signed against the main shape:
  const extraNet = extraRows.reduce((total, row) => {
    const rowArea =
      lengthToMetres(parseAmount(row.length), unit === "ftin" ? "ft" : unit) *
      lengthToMetres(parseAmount(row.width), unit === "ftin" ? "ft" : unit);
    return total + (row.sign === "add" ? rowArea : -rowArea);
  }, 0);

  const qty = Math.max(1, Math.floor(parseAmount(quantity)) || 1);
  const totalM2 = Math.max(0, shapeResult.areaM2 + extraNet) * qty;
  const breakdown = areaBreakdown(totalM2);

  const converted = convertArea(
    parseAmount(convertValue),
    convertFrom,
    convertTo,
  );
  const convertedBreakdown = areaBreakdown(
    convertArea(parseAmount(convertValue), convertFrom, "m2"),
  );

  const flooring = useMemo(
    () =>
      calculateFlooring({
        netAreaM2: parseAmount(netArea),
        wastagePercent: parseAmount(wastage),
        packCoverageM2: convertArea(parseAmount(packCoverage), packUnit, "m2"),
        pricePerPack: parseAmount(price),
        pricePerM2: parseAmount(price),
        priceMode,
        underlayPerM2: parseAmount(underlay),
      }),
    [netArea, wastage, packCoverage, packUnit, price, priceMode, underlay],
  );

  const dimFields: { label: string; value: string; set: (v: string) => void; inches?: string; setInches?: (v: string) => void; helper?: string }[] =
    shape === "circle"
      ? [
          {
            label:
              circleKind === "diameter"
                ? "Diameter — straight across through the centre"
                : "Radius — centre to edge",
            value: a,
            set: setA,
            inches: aInches,
            setInches: setAInches,
            helper:
              "Measure across the widest point. Entering a diameter where a radius is expected quadruples the area.",
          },
        ]
      : shape === "triangle"
        ? [
            { label: "Base", value: a, set: setA, inches: aInches, setInches: setAInches },
            {
              label: "Perpendicular height",
              value: b,
              set: setB,
              inches: bInches,
              setInches: setBInches,
              helper: "The straight-line distance from the base to the opposite corner, not a sloping side.",
            },
          ]
        : shape === "trapezoid"
          ? [
              { label: "First parallel side", value: a, set: setA, inches: aInches, setInches: setAInches },
              { label: "Second parallel side", value: b, set: setB, inches: bInches, setInches: setBInches },
              { label: "Distance between the parallel sides", value: c, set: setC },
            ]
          : shape === "ellipse"
            ? [
                { label: "Full length", value: a, set: setA, inches: aInches, setInches: setAInches },
                { label: "Full width", value: b, set: setB, inches: bInches, setInches: setBInches },
              ]
            : shape === "l-shape"
              ? [
                  { label: "Outer length", value: a, set: setA, inches: aInches, setInches: setAInches },
                  { label: "Outer width", value: b, set: setB, inches: bInches, setInches: setBInches },
                  { label: "Missing corner length", value: c, set: setC },
                  { label: "Missing corner width", value: d, set: setD },
                ]
              : [
                  { label: "Length", value: a, set: setA, inches: aInches, setInches: setAInches },
                  { label: "Width", value: b, set: setB, inches: bInches, setInches: setBInches },
                ];

  const headline =
    mode === "convert"
      ? `${fmt(converted, converted < 1 ? 4 : 2)} ${convertTo === "acre" ? "acres" : convertTo === "hectare" ? "hectares" : convertTo.replace("2", "²")}`
      : mode === "flooring"
        ? `${flooring.packs} pack${flooring.packs === 1 ? "" : "s"} — ${gbp.format(flooring.totalCost)}`
        : `${fmt(breakdown.m2)} m² (${fmt(breakdown.ft2)} ft²)`;

  return (
    <div className="relative rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm print:border-slate-300 print:shadow-none sm:p-6">
      <div className="grid gap-4 print:hidden sm:grid-cols-2">
        <div>
          <label htmlFor="area-mode" className={labelClass}>
            What do you want to do?
          </label>
          <select
            id="area-mode"
            value={mode}
            onChange={(e) => setMode(e.target.value as Mode)}
            className={inputClass}
          >
            <option value="shape">Work out the area of a shape or room</option>
            <option value="convert">Convert a known area</option>
            <option value="flooring">Flooring packs, wastage and cost</option>
          </select>
          <p className={helperClass}>
            UK flooring is sold per m² and estate agents still quote
            ft², so every result shows both together.
          </p>
        </div>

        {mode === "shape" && (
          <>
            <div>
              <label htmlFor="area-shape" className={labelClass}>
                Shape
              </label>
              <select
                id="area-shape"
                value={shape}
                onChange={(e) => setShape(e.target.value as ShapeKind)}
                className={inputClass}
              >
                <option value="rectangle">Rectangle or square (room, patio, slab)</option>
                <option value="circle">Circle (round patio, pond, rug)</option>
                <option value="triangle">Triangle</option>
                <option value="trapezoid">Trapezoid (tapering room or garden)</option>
                <option value="ellipse">Ellipse / oval</option>
                <option value="l-shape">L-shaped room</option>
              </select>
            </div>
            <div>
              <label htmlFor="area-unit" className={labelClass}>
                Measurement unit
              </label>
              <select
                id="area-unit"
                value={unit}
                onChange={(e) => setUnit(e.target.value as DimUnit)}
                className={inputClass}
              >
                {LENGTH_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
              <p className={helperClass}>
                Measure in the unit your material is sold in. 12 ft
                6 in is 12.5 ft, not 12.6 ft — inches are twelfths.
              </p>
            </div>
            {shape === "circle" && (
              <div>
                <label htmlFor="area-circle-kind" className={labelClass}>
                  Are you entering the diameter or the radius?
                </label>
                <select
                  id="area-circle-kind"
                  value={circleKind}
                  onChange={(e) =>
                    setCircleKind(e.target.value as "diameter" | "radius")
                  }
                  className={inputClass}
                >
                  <option value="diameter">Diameter (across the whole circle)</option>
                  <option value="radius">Radius (centre to edge)</option>
                </select>
              </div>
            )}
            {dimFields.map((field, i) => (
              <div key={field.label}>
                <label htmlFor={`area-dim-${i}`} className={labelClass}>
                  {field.label}
                </label>
                <div className="flex gap-2">
                  <input
                    id={`area-dim-${i}`}
                    type="number"
                    inputMode="decimal"
                    min="0"
                    step="any"
                    value={field.value}
                    onChange={(e) => field.set(e.target.value)}
                    className={inputClass}
                  />
                  {unit === "ftin" && field.setInches && (
                    <input
                      aria-label={`${field.label}, inches part`}
                      type="number"
                      inputMode="decimal"
                      min="0"
                      max="11.99"
                      step="any"
                      value={field.inches}
                      onChange={(e) => field.setInches?.(e.target.value)}
                      className={inputClass}
                      placeholder="in"
                    />
                  )}
                </div>
                {field.helper && <p className={helperClass}>{field.helper}</p>}
              </div>
            ))}
            <div>
              <label htmlFor="area-quantity" className={labelClass}>
                How many identical areas?
              </label>
              <input
                id="area-quantity"
                type="number"
                inputMode="numeric"
                min="1"
                step="1"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                className={inputClass}
              />
              <p className={helperClass}>
                For identical rooms, slabs or beds measured once.
              </p>
            </div>
            <div className="sm:col-span-2">
              <p className={labelClass}>Add or subtract extra rectangles</p>
              <p className={helperClass}>
                Kitchen islands, hearths and fitted units come off;
                alcoves and extensions go on. Extra rows use the
                measurement unit above
                {unit === "ftin" ? " (feet, for these rows)" : ""}.
              </p>
              <div className="mt-2 space-y-2">
                {extraRows.map((row) => (
                  <div key={row.id} className="flex flex-wrap items-end gap-2">
                    <select
                      aria-label="Add or subtract this rectangle"
                      value={row.sign}
                      onChange={(e) =>
                        setExtraRows((rows) =>
                          rows.map((r) =>
                            r.id === row.id
                              ? { ...r, sign: e.target.value as "add" | "subtract" }
                              : r,
                          ),
                        )
                      }
                      className={inputClass + " w-auto"}
                    >
                      <option value="add">Add</option>
                      <option value="subtract">Subtract</option>
                    </select>
                    <input
                      aria-label="Extra rectangle length"
                      type="number"
                      inputMode="decimal"
                      min="0"
                      step="any"
                      value={row.length}
                      onChange={(e) =>
                        setExtraRows((rows) =>
                          rows.map((r) =>
                            r.id === row.id ? { ...r, length: e.target.value } : r,
                          ),
                        )
                      }
                      className={inputClass + " w-28"}
                      placeholder="Length"
                    />
                    <input
                      aria-label="Extra rectangle width"
                      type="number"
                      inputMode="decimal"
                      min="0"
                      step="any"
                      value={row.width}
                      onChange={(e) =>
                        setExtraRows((rows) =>
                          rows.map((r) =>
                            r.id === row.id ? { ...r, width: e.target.value } : r,
                          ),
                        )
                      }
                      className={inputClass + " w-28"}
                      placeholder="Width"
                    />
                    <button
                      type="button"
                      className={buttonClass}
                      onClick={() =>
                        setExtraRows((rows) => rows.filter((r) => r.id !== row.id))
                      }
                    >
                      Remove
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  className={buttonClass}
                  onClick={() => {
                    setExtraRows((rows) => [
                      ...rows,
                      { id: nextRowId, sign: "subtract", length: "", width: "" },
                    ]);
                    setNextRowId((n) => n + 1);
                  }}
                >
                  Add a rectangle row
                </button>
              </div>
            </div>
          </>
        )}

        {mode === "convert" && (
          <>
            <div>
              <label htmlFor="area-convert-value" className={labelClass}>
                Area to convert
              </label>
              <input
                id="area-convert-value"
                type="number"
                inputMode="decimal"
                min="0"
                step="any"
                value={convertValue}
                onChange={(e) => setConvertValue(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="area-convert-from" className={labelClass}>
                From
              </label>
              <select
                id="area-convert-from"
                value={convertFrom}
                onChange={(e) => setConvertFrom(e.target.value as AreaUnit)}
                className={inputClass}
              >
                {(Object.keys(AREA_UNIT_LABELS) as AreaUnit[]).map((u) => (
                  <option key={u} value={u}>
                    {AREA_UNIT_LABELS[u]}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="area-convert-to" className={labelClass}>
                To
              </label>
              <select
                id="area-convert-to"
                value={convertTo}
                onChange={(e) => setConvertTo(e.target.value as AreaUnit)}
                className={inputClass}
              >
                {(Object.keys(AREA_UNIT_LABELS) as AreaUnit[]).map((u) => (
                  <option key={u} value={u}>
                    {AREA_UNIT_LABELS[u]}
                  </option>
                ))}
              </select>
              <p className={helperClass}>
                Area factors are length factors squared: 1 ft² is
                exactly 0.09290304 m², not 0.3048 of anything.
              </p>
            </div>
          </>
        )}

        {mode === "flooring" && (
          <>
            <div>
              <label htmlFor="area-net" className={labelClass}>
                Net floor area (m²)
              </label>
              <input
                id="area-net"
                type="number"
                inputMode="decimal"
                min="0"
                step="any"
                value={netArea}
                onChange={(e) => setNetArea(e.target.value)}
                className={inputClass}
              />
              <button
                type="button"
                className={buttonClass + " mt-2"}
                onClick={() => setNetArea(String(Number(totalM2.toFixed(4))))}
              >
                Use the shape area above ({fmt(totalM2)} m²)
              </button>
            </div>
            <div>
              <label htmlFor="area-wastage-preset" className={labelClass}>
                Laying pattern
              </label>
              <select
                id="area-wastage-preset"
                value={wastage}
                onChange={(e) => setWastage(e.target.value)}
                className={inputClass}
              >
                <option value="5">Straight, simple rectangle — 5%</option>
                <option value="10">Straight, typical room — 10%</option>
                <option value="15">Diagonal — 15%</option>
                <option value="20">Herringbone / chevron — 20%</option>
                <option value="0">No wastage — 0% (not advised)</option>
                {!["5", "10", "15", "20", "0"].includes(wastage) && (
                  <option value={wastage}>Custom — {wastage}%</option>
                )}
              </select>
              <label htmlFor="area-wastage" className={labelClass + " mt-3"}>
                Wastage allowance (% — editable)
              </label>
              <input
                id="area-wastage"
                type="number"
                inputMode="decimal"
                min="0"
                max="100"
                step="1"
                value={wastage}
                onChange={(e) => setWastage(e.target.value)}
                className={inputClass}
              />
              {parseAmount(wastage) === 0 && (
                <p className={helperClass}>
                  Warning: 0% wastage leaves nothing for cuts,
                  doorways or a damaged board. The last row is where
                  that shows up.
                </p>
              )}
            </div>
            <div>
              <label htmlFor="area-pack-coverage" className={labelClass}>
                Coverage of one pack
              </label>
              <div className="flex gap-2">
                <input
                  id="area-pack-coverage"
                  type="number"
                  inputMode="decimal"
                  min="0"
                  step="any"
                  value={packCoverage}
                  onChange={(e) => setPackCoverage(e.target.value)}
                  className={inputClass}
                />
                <select
                  aria-label="Pack coverage unit"
                  value={packUnit}
                  onChange={(e) => setPackUnit(e.target.value as "m2" | "ft2")}
                  className={inputClass + " w-auto"}
                >
                  <option value="m2">m²</option>
                  <option value="ft2">ft²</option>
                </select>
              </div>
              <p className={helperClass}>
                Printed on the pack. Packs are always rounded up,
                never to the nearest pack.
              </p>
            </div>
            <div>
              <label htmlFor="area-price-mode" className={labelClass}>
                How is it priced?
              </label>
              <select
                id="area-price-mode"
                value={priceMode}
                onChange={(e) => setPriceMode(e.target.value as "pack" | "m2")}
                className={inputClass}
              >
                <option value="pack">Price per pack</option>
                <option value="m2">Price per m² bought</option>
              </select>
              <label htmlFor="area-price" className={labelClass + " mt-3"}>
                {priceMode === "pack" ? "Price per pack (£)" : "Price per m² (£)"}
              </label>
              <input
                id="area-price"
                type="number"
                inputMode="decimal"
                min="0"
                step="any"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="area-underlay" className={labelClass}>
                Underlay / trim (£ per m² — optional)
              </label>
              <input
                id="area-underlay"
                type="number"
                inputMode="decimal"
                min="0"
                step="any"
                value={underlay}
                onChange={(e) => setUnderlay(e.target.value)}
                className={inputClass}
                placeholder="e.g. 4"
              />
              <p className={helperClass}>
                Charged on the area you actually take home, in whole
                packs.
              </p>
            </div>
          </>
        )}
      </div>

      <div
        aria-live="polite"
        className="mt-6 rounded-xl border border-brand-100 dark:border-brand-900 bg-brand-50 dark:bg-brand-900/30 p-5 print:mt-0 print:border-slate-300"
      >
        <h2 className="text-sm font-semibold uppercase tracking-wide text-brand-700 dark:text-brand-300">
          {mode === "flooring"
            ? "Packs to buy"
            : mode === "convert"
              ? "Converted area"
              : "Your area"}
        </h2>
        <p className="mt-2 text-3xl font-bold tracking-tight text-brand-800 dark:text-brand-300">
          {headline}
        </p>

        {mode === "shape" && (
          <>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Working: {shapeResult.working}
              {extraRows.length > 0 &&
                `; extra rectangles ${extraNet >= 0 ? "add" : "subtract"} ${fmt(Math.abs(extraNet))} m²`}
              {qty > 1 && `; × ${qty} identical areas`}
              .
            </p>
            {shapeResult.warning && (
              <p className="mt-2 text-sm font-medium text-slate-700 dark:text-slate-200">
                {shapeResult.warning}
              </p>
            )}
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <tbody className="divide-y divide-brand-100 dark:divide-brand-900">
                  <tr>
                    <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">Square metres</td>
                    <td className="py-2">{fmt(breakdown.m2)} m²</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">Square feet</td>
                    <td className="py-2">{fmt(breakdown.ft2)} ft²</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">Square yards</td>
                    <td className="py-2">{fmt(breakdown.yd2)} yd²</td>
                  </tr>
                  {breakdown.m2 >= 100 && (
                    <>
                      <tr>
                        <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">Acres</td>
                        <td className="py-2">{fmt(breakdown.acres, 4)} acres</td>
                      </tr>
                      <tr>
                        <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">Hectares</td>
                        <td className="py-2">{fmt(breakdown.hectares, 4)} hectares</td>
                      </tr>
                    </>
                  )}
                  {shapeResult.perimeterM !== null && (
                    <tr>
                      <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">
                        Perimeter (skirting, fencing, edging)
                      </td>
                      <td className="py-2">
                        {fmt(shapeResult.perimeterM * qty)} m (
                        {fmt((shapeResult.perimeterM * qty) / 0.3048)} ft)
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
              Buying flooring for this area? Switch to flooring
              packs, wastage and cost above — it carries this area
              across, adds a wastage allowance, rounds up to whole
              packs and prices them.
            </p>
          </>
        )}

        {mode === "convert" && (
          <p className="text-sm text-slate-600 dark:text-slate-300">
            {fmt(parseAmount(convertValue), parseAmount(convertValue) < 1 ? 4 : 2)}{" "}
            {AREA_UNIT_LABELS[convertFrom]} is {fmt(convertedBreakdown.m2)} m²,{" "}
            {fmt(convertedBreakdown.ft2)} ft² and {fmt(convertedBreakdown.yd2)}{" "}
            yd²
            {convertedBreakdown.m2 >= 100 &&
              ` — ${fmt(convertedBreakdown.acres, 4)} acres, ${fmt(convertedBreakdown.hectares, 4)} hectares`}
            . Conversion factors are exact definitions; only the
            display is rounded.
          </p>
        )}

        {mode === "flooring" && (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <tbody className="divide-y divide-brand-100 dark:divide-brand-900">
                <tr>
                  <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">Net floor area</td>
                  <td className="py-2">{fmt(flooring.netAreaM2)} m²</td>
                </tr>
                <tr>
                  <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">
                    Area to buy with {fmt(flooring.plannedWastagePercent, 0)}% planned wastage
                  </td>
                  <td className="py-2">{fmt(flooring.areaToBuyM2)} m²</td>
                </tr>
                <tr>
                  <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">Whole packs to buy</td>
                  <td className="py-2">{flooring.packs}</td>
                </tr>
                <tr>
                  <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">Area you actually take home</td>
                  <td className="py-2">
                    {fmt(flooring.areaBoughtM2)} m² ({fmt(areaBreakdown(flooring.areaBoughtM2).ft2)} ft²)
                  </td>
                </tr>
                <tr>
                  <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">
                    Real overage after whole-pack rounding
                  </td>
                  <td className="py-2">
                    {fmt(flooring.realOveragePercent, 1)}% — planned{" "}
                    {fmt(flooring.plannedWastagePercent, 0)}%, and the two are
                    rarely the same number
                  </td>
                </tr>
                <tr>
                  <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">Material cost</td>
                  <td className="py-2">{gbp.format(flooring.materialCost)}</td>
                </tr>
                {flooring.underlayCost > 0 && (
                  <tr>
                    <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">Underlay / trim</td>
                    <td className="py-2">{gbp.format(flooring.underlayCost)}</td>
                  </tr>
                )}
                <tr>
                  <td className="py-2 pr-3 font-medium text-slate-900 dark:text-slate-50">Total</td>
                  <td className="py-2 font-semibold">{gbp.format(flooring.totalCost)}</td>
                </tr>
              </tbody>
            </table>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
              Keep leftover boards flat and dry: flooring is made in
              batches, and a pack bought later to replace a damaged
              board may not match the colour or grain of the floor
              you laid.
            </p>
          </div>
        )}

        <PrintButton />
      </div>
      <StickyResultBar label="Area" value={headline} />
    </div>
  );
}
