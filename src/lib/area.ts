/**
 * Area maths — shapes, exact unit conversion and flooring packs.
 *
 * All lengths are converted to metres first (1 ft = 0.3048 m,
 * 1 in = 0.0254 m and 1 yd = 0.9144 m, all exact by the 1959
 * international yard and pound agreement), the area is computed
 * in square metres, and only then converted out. Area factors
 * are the exact NIST SP 811 definitions: 1 ft² = 0.09290304 m²,
 * 1 yd² = 0.83612736 m², 1 in² = 0.00064516 m²,
 * 1 acre = 43,560 ft² = 4,046.8564224 m², 1 hectare = 10,000 m²
 * and 1 mi² = 640 acres. Reciprocals such as 1 m² ≈ 10.7639 ft²
 * are rounded display values, never definitions.
 */

export type LengthUnit = "m" | "cm" | "mm" | "ft" | "in" | "yd";
export type AreaUnit =
  | "mm2"
  | "cm2"
  | "m2"
  | "km2"
  | "in2"
  | "ft2"
  | "yd2"
  | "acre"
  | "hectare"
  | "mi2";

export type ShapeKind =
  | "rectangle"
  | "circle"
  | "triangle"
  | "trapezoid"
  | "ellipse"
  | "l-shape";

export const LENGTH_TO_METRES: Record<LengthUnit, number> = {
  m: 1,
  cm: 0.01,
  mm: 0.001,
  ft: 0.3048,
  in: 0.0254,
  yd: 0.9144,
};

/** Exact square metres in one of each area unit. */
export const AREA_TO_M2: Record<AreaUnit, number> = {
  mm2: 0.000001,
  cm2: 0.0001,
  m2: 1,
  km2: 1_000_000,
  in2: 0.00064516,
  ft2: 0.09290304,
  yd2: 0.83612736,
  acre: 4046.8564224,
  hectare: 10_000,
  mi2: 2_589_988.110336,
};

export const AREA_UNIT_LABELS: Record<AreaUnit, string> = {
  mm2: "square millimetres (mm²)",
  cm2: "square centimetres (cm²)",
  m2: "square metres (m²)",
  km2: "square kilometres (km²)",
  in2: "square inches (in²)",
  ft2: "square feet (ft²)",
  yd2: "square yards (yd²)",
  acre: "acres",
  hectare: "hectares",
  mi2: "square miles (mi²)",
};

function clean(n: number): number {
  return Number.isFinite(n) ? Math.max(0, n) : 0;
}

export function lengthToMetres(value: number, unit: LengthUnit): number {
  return clean(value) * LENGTH_TO_METRES[unit];
}

/** Feet-and-inches pair to metres; inches are twelfths, not tenths. */
export function feetInchesToMetres(feet: number, inches: number): number {
  return clean(feet) * LENGTH_TO_METRES.ft + clean(inches) * LENGTH_TO_METRES.in;
}

export function convertArea(value: number, from: AreaUnit, to: AreaUnit): number {
  return (clean(value) * AREA_TO_M2[from]) / AREA_TO_M2[to];
}

export interface AreaBreakdown {
  m2: number;
  ft2: number;
  yd2: number;
  cm2: number;
  acres: number;
  hectares: number;
}

export function areaBreakdown(m2: number): AreaBreakdown {
  const area = clean(m2);
  return {
    m2: area,
    ft2: convertArea(area, "m2", "ft2"),
    yd2: convertArea(area, "m2", "yd2"),
    cm2: convertArea(area, "m2", "cm2"),
    acres: convertArea(area, "m2", "acre"),
    hectares: convertArea(area, "m2", "hectare"),
  };
}

export interface ShapeResult {
  /** Area in square metres, before any quantity multiplier. */
  areaM2: number;
  /** Perimeter in metres where the shape defines one, else null. */
  perimeterM: number | null;
  /** Plain-English working line, in metres. */
  working: string;
  warning: string | null;
}

function fmt(n: number): string {
  return Number(n.toFixed(4)).toLocaleString("en-GB", {
    maximumFractionDigits: 4,
  });
}

export function rectangleArea(lengthM: number, widthM: number): ShapeResult {
  const l = clean(lengthM);
  const w = clean(widthM);
  return {
    areaM2: l * w,
    perimeterM: 2 * (l + w),
    working: `${fmt(l)} m × ${fmt(w)} m = ${fmt(l * w)} m²`,
    warning: null,
  };
}

/** Circle from a measured diameter or a radius — never square the diameter. */
export function circleArea(
  valueM: number,
  kind: "diameter" | "radius",
): ShapeResult {
  const v = clean(valueM);
  const r = kind === "diameter" ? v / 2 : v;
  const area = Math.PI * r * r;
  return {
    areaM2: area,
    perimeterM: 2 * Math.PI * r,
    working:
      kind === "diameter"
        ? `Radius = ${fmt(v)} m ÷ 2 = ${fmt(r)} m; π × ${fmt(r)}² = ${fmt(area)} m²`
        : `π × ${fmt(r)}² = ${fmt(area)} m²`,
    warning: null,
  };
}

/** Triangle: height must be the perpendicular distance to the base. */
export function triangleArea(baseM: number, heightM: number): ShapeResult {
  const b = clean(baseM);
  const h = clean(heightM);
  const area = 0.5 * b * h;
  return {
    areaM2: area,
    perimeterM: null,
    working: `½ × ${fmt(b)} m × ${fmt(h)} m = ${fmt(area)} m²`,
    warning: null,
  };
}

export function trapezoidArea(
  parallelAM: number,
  parallelBM: number,
  distanceM: number,
): ShapeResult {
  const a = clean(parallelAM);
  const b = clean(parallelBM);
  const h = clean(distanceM);
  const area = 0.5 * (a + b) * h;
  return {
    areaM2: area,
    perimeterM: null,
    working: `½ × (${fmt(a)} m + ${fmt(b)} m) × ${fmt(h)} m = ${fmt(area)} m²`,
    warning: null,
  };
}

export function ellipseArea(lengthM: number, widthM: number): ShapeResult {
  const l = clean(lengthM);
  const w = clean(widthM);
  const area = Math.PI * (l / 2) * (w / 2);
  return {
    areaM2: area,
    perimeterM: null,
    working: `π × ${fmt(l / 2)} m × ${fmt(w / 2)} m = ${fmt(area)} m²`,
    warning: null,
  };
}

/** L-shape: outer rectangle minus the missing corner rectangle. */
export function lShapeArea(
  outerLengthM: number,
  outerWidthM: number,
  cutLengthM: number,
  cutWidthM: number,
): ShapeResult {
  const outer = clean(outerLengthM) * clean(outerWidthM);
  const cut = clean(cutLengthM) * clean(cutWidthM);
  const area = Math.max(0, outer - cut);
  return {
    areaM2: area,
    perimeterM:
      2 * (clean(outerLengthM) + clean(outerWidthM)),
    working: `Outer ${fmt(outer)} m² − missing corner ${fmt(cut)} m² = ${fmt(area)} m²`,
    warning:
      cut >= outer && outer > 0
        ? "The missing corner is as large as, or larger than, the outer rectangle — check the measurements."
        : null,
  };
}

export interface MultiShapeRow {
  sign: "add" | "subtract";
  areaM2: number;
}

/** Added shapes minus subtracted shapes (islands, hearths, units). */
export function multiShapeArea(rows: MultiShapeRow[]): number {
  return Math.max(
    0,
    rows.reduce(
      (total, row) =>
        total + (row.sign === "add" ? clean(row.areaM2) : -clean(row.areaM2)),
      0,
    ),
  );
}

export interface FlooringInput {
  netAreaM2: number;
  wastagePercent: number;
  packCoverageM2: number;
  /** Price per whole pack, £; used when priceMode is "pack". */
  pricePerPack: number;
  /** Price per m² of material bought, £; used when priceMode is "m2". */
  pricePerM2: number;
  priceMode: "pack" | "m2";
  /** Optional underlay/trim price per m² of material bought, £. */
  underlayPerM2: number;
}

export interface FlooringResult {
  netAreaM2: number;
  plannedWastagePercent: number;
  areaToBuyM2: number;
  packs: number;
  areaBoughtM2: number;
  /** Real overage after whole-pack rounding — rarely equals planned wastage. */
  realOveragePercent: number;
  materialCost: number;
  underlayCost: number;
  totalCost: number;
}

function round2(n: number): number {
  return Math.round((n + Number.EPSILON) * 100) / 100;
}

export function calculateFlooring(input: FlooringInput): FlooringResult {
  const net = clean(input.netAreaM2);
  const wastage = Math.min(100, clean(input.wastagePercent));
  const coverage = clean(input.packCoverageM2);
  const areaToBuy = net * (1 + wastage / 100);
  // Whole packs only, always rounded up. The epsilon keeps an
  // exact division (15.4 ÷ 2.2 = 7) from floating up to 8.
  const packs =
    coverage > 0 && areaToBuy > 0
      ? Math.ceil(areaToBuy / coverage - 1e-9)
      : 0;
  const bought = packs * coverage;
  const materialCost =
    input.priceMode === "pack"
      ? packs * clean(input.pricePerPack)
      : bought * clean(input.pricePerM2);
  const underlayCost = bought * clean(input.underlayPerM2);
  return {
    netAreaM2: net,
    plannedWastagePercent: wastage,
    areaToBuyM2: areaToBuy,
    packs,
    areaBoughtM2: bought,
    realOveragePercent: net > 0 ? ((bought - net) / net) * 100 : 0,
    materialCost: round2(materialCost),
    underlayCost: round2(underlayCost),
    totalCost: round2(materialCost + underlayCost),
  };
}
