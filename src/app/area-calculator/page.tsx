import type { Metadata } from "next";
import { pageMetadata } from "@/utils/metadata";
import Link from "next/link";
import AreaCalculator from "@/components/AreaCalculator";
import { AppConfig } from "@/utils/AppConfig";
import SubscribeBox from "@/components/SubscribeBox";
import ReviewCard from "@/components/ReviewCard";
import ShareButtons from "@/components/ShareButtons";
import RelatedCalculators from "@/components/RelatedCalculators";

export const metadata: Metadata = pageMetadata(
  "/area-calculator",
  "Area Calculator UK — m², ft², Acres & Flooring Packs",
  "Work out the area of a room, garden or plot in square metres, square feet, acres and hectares. Add flooring wastage, pack coverage and cost in one place.",
);

const bodyClass =
  "max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300";
const linkClass =
  "font-semibold text-brand-700 dark:text-brand-300 underline decoration-brand-300 underline-offset-2 hover:text-brand-800 dark:hover:text-brand-300";
const tableWrapClass =
  "overflow-x-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm";
const thClass = "px-4 py-2 font-semibold text-slate-700 dark:text-slate-300";
const tdClass = "px-4 py-2";

const FAQS: { question: string; answer: string }[] = [
  {
    question: "How do I calculate the area of a room?",
    answer:
      "Measure the length and width inside the walls, in the same unit, and multiply them. A room 4 m × 3.5 m is 14 m². For an L-shaped room, split it into two rectangles, work out each, and add them, or calculate the full rectangle and subtract the missing corner.",
  },
  {
    question: "How many square feet are in a square metre?",
    answer:
      "About 10.7639. The exact relationship runs the other way: one square foot is exactly 0.09290304 m², because a foot is exactly 0.3048 m and area factors are length factors squared. To convert ft² to m² multiply by 0.09290304; to convert m² to ft² multiply by about 10.7639.",
  },
  {
    question: "How much extra flooring should I buy for wastage?",
    answer:
      "Allow about 5–10% for straight laying in a simple rectangular room, around 10% if there are alcoves and several doorways, 10–15% for diagonal laying, and 15–20% for herringbone or chevron. Then round up to whole packs, and check the manufacturer's guidance on the pack, which takes precedence.",
  },
  {
    question: "How many packs of flooring do I need?",
    answer:
      "Add wastage to the room area, divide by the coverage printed on one pack, and round up. For a 14 m² room with 10% wastage and 2.2 m² packs: 14 × 1.10 = 15.4 m², and 15.4 ÷ 2.2 = 7 packs exactly. If the division is not exact, always round up, never to the nearest pack.",
  },
  {
    question: "What is the area of a circle?",
    answer:
      "π × radius², where the radius is half the diameter. A patio 6 m across has a radius of 3 m and an area of about 28.27 m². Entering the diameter as the radius gives four times the true area, so measure across the centre and let the calculator halve it.",
  },
  {
    question: "How do I work out the area of an L-shaped room?",
    answer:
      "Either split it into two rectangles and add them, or take the outer rectangle and subtract the missing corner. A 5 m × 4 m room with a 2 m × 1.5 m corner removed is 20 − 3 = 17 m². Both methods should agree; if they do not, the sketch has an overlap or a gap.",
  },
  {
    question: "How many square metres are in an acre?",
    answer:
      "Exactly 4,046.8564224 m², because an acre is 43,560 square feet and each square foot is exactly 0.09290304 m². Half an acre is about 2,023.43 m². A hectare is 10,000 m², about 2.471 acres.",
  },
  {
    question: "Should I measure in metres or feet?",
    answer:
      "Measure in the unit your material is sold in, to avoid converting and rounding twice. UK flooring, tiles and turf are usually sold per square metre; estate agents often quote square feet. This tool shows both at once so you can read whichever quote you are holding.",
  },
  {
    question: "Does floor area include walls and fitted furniture?",
    answer:
      "For ordering flooring, no: measure the floor that will actually be covered, inside the walls, and subtract fixed islands, hearths and fitted units that will not be floored. For property descriptions, definitions vary, so check whether a quoted area is internal, external, or room-by-room before comparing.",
  },
  {
    question: "How accurate is this calculator?",
    answer:
      "The arithmetic uses exact conversion factors and full-precision π, so the calculation itself is exact for the dimensions entered. The limit is your measurement: a 1 cm error on each side of a 4 m × 3.5 m room changes the area by roughly 0.075 m², about half a percent. Measure twice, and order with wastage, and that uncertainty is comfortably covered.",
  },
  {
    question: "What is the basic formula for area?",
    answer:
      "For a rectangle, area = length × width, with both sides in the same unit. A 5 m × 4 m patio is 20 m². Other shapes use the same idea with a shape factor: a triangle is ½ × base × height, and a circle is π × radius².",
  },
  {
    question: "How do I calculate square metres (m²)?",
    answer:
      "Measure the length and width in metres and multiply them: 4 m × 3.5 m = 14 m². If you measured in centimetres, multiply first and then divide by 10,000, because 1 m² = 10,000 cm². If you have square feet, multiply by 0.09290304 to get m².",
  },
  {
    question: "How do I calculate the area of a house?",
    answer:
      "Work floor by floor: measure the internal length and width of each floor, multiply, then add the floors together, including halls, stairs and bathrooms if you want total internal floor area. A house with two floors of 8 m × 6 m has about 96 m² (roughly 1,033 ft²). Check whether any figure you are comparing against is internal or external, as the two differ by the wall thickness.",
  },
  {
    question: "How do I calculate length and width?",
    answer:
      "Area alone does not fix both sides, because many length-and-width pairs give the same area. If you know the area and one side, divide: a 20 m² room that is 4 m wide is 20 ÷ 4 = 5 m long. For a square, each side is the square root of the area, so a 20 m² square is about 4.47 m on each side.",
  },
  {
    question: "How do I calculate free area?",
    answer:
      "Free area is the open area left after frames, blades or mesh block part of an opening: gross area (width × height) minus the blocked area. If a grille or louvre states a free-area percentage, multiply the gross area by it — a 600 mm × 400 mm grille (0.24 m² gross) rated at 60% free area gives 0.144 m². Use the manufacturer's stated free area for ventilation sizing where one is given.",
  },
  {
    question: "How do I calculate the area of a property?",
    answer:
      "Decide which area you mean: the plot (land) or the building's floor area, as listings quote both. For a rectangular plot, multiply length by width; a 40 m × 25 m plot is 1,000 m², which is 0.1 hectares or about 0.247 acres (1 acre = 4,046.86 m², 1 hectare = 10,000 m²). For an irregular plot, split it into rectangles and triangles, work out each part, and add them.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.question,
    acceptedAnswer: { "@type": "Answer", text: f.answer },
  })),
};

const webAppJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Area Calculator UK",
  url: `${AppConfig.siteUrl}/area-calculator`,
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  browserRequirements: "Requires JavaScript",
  offers: { "@type": "Offer", price: "0", priceCurrency: "GBP" },
  publisher: {
    "@type": "Organization",
    name: AppConfig.name,
    url: AppConfig.siteUrl,
  },
};

export default function AreaCalculatorPage() {
  return (
    <div className="space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppJsonLd) }}
      />

      <section className="space-y-3">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-4xl">
          Area Calculator
        </h1>
        {/* Answer-first intro. */}
        <p className={bodyClass}>
          Measure the length and width, multiply them together, and you have the area. A room 4 m × 3.5 m is 14 m², which is 150.69 ft². This calculator does that sum for rectangles, circles, triangles, trapezoids and L-shaped rooms, converts between m², ft², yd², acres and hectares using exact conversion factors, and then goes one step further than most area tools: it adds flooring wastage, works out how many whole packs to buy, and estimates the material cost, so the number you leave with is the number you actually order.
        </p>
        <p className={bodyClass}>
          PayrollCalc — UK Payroll Calculators — is a free library of UK pay, tax and pension calculators published by Muhammad Tauseef. Area sits in the converter family on this site because so much of a household budget is bought by area: flooring by the pack, carpet and tiles by the square metre, and a home itself at a price per square foot.
        </p>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          By Muhammad Tauseef, CEO, PayrollCalc · figures checked 12
          December 2026 against the exact conversion factors in NIST Special Publication 811.
        </p>
        <p className="max-w-2xl rounded-xl bg-slate-100 dark:bg-slate-800 px-4 py-3 font-mono text-sm text-slate-800 dark:text-slate-100">
          Rectangle area = length × width · circle = π × radius² · 1 ft² = 0.09290304 m² exactly
        </p>
      </section>

      <AreaCalculator />

      <p className="max-w-2xl text-sm leading-relaxed text-slate-500 dark:text-slate-400">
        No email, no sign-up: this calculator runs entirely in your
        browser, and nothing you type leaves this page.
      </p>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          What this area calculator does
        </h2>
        <p className={bodyClass}>Most people do not need an area for its own sake. They need it because something is sold by area: laminate and engineered wood by the pack, carpet by the square metre, tiles by the box, turf by the roll, paint by the litre that covers so many square metres, or a flat advertised at a price per square foot. The area is the middle step, not the destination. That is why this tool is built in three layers. First it finds the area of whatever shape you have measured. Then it converts that area into every unit a UK buyer, seller, tradesperson or estate agent might quote it in. Then, if you are buying material, it adds a sensible wastage allowance, rounds up to whole packs, and prices the result. You can stop at any layer; the first answer is always visible without filling in the rest.</p>
        <p className={bodyClass}>It handles the shapes real rooms and gardens actually come in. Rectangles cover most rooms, patios, slabs and driveways. Circles cover round patios, ponds, tanks and circular rugs. Triangles cover the awkward corner left over when an irregular plot is split into simpler pieces, and gable ends when you are working out cladding or render. Trapezoids cover plots and rooms where one end is narrower than the other, which is common in older terraces and in gardens that taper. Ellipses cover oval beds, rugs and tables. L-shapes cover the very common room with a chimney breast, a stair bulkhead, a kitchen extension or an alcove taken out of one corner. And when none of those fits, you can add several shapes together and subtract the parts that should not be counted — a kitchen island, a hearth, a fitted wardrobe run — which is how a fitter actually measures a floor.</p>
      </section>
      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          How to measure before you calculate
        </h2>
        <p className={bodyClass}>The calculator is only as honest as the tape measure. Measure inside the room, wall to wall, at floor level for flooring, because skirting boards and wall thickness are not floor you will cover. Take each dimension twice, in two different places if you can: older UK houses are rarely perfectly square, and a room that is 4.00 m at one end may be 3.94 m at the other. If the two readings differ, use the larger one for ordering material and the smaller one only if you are describing the room. Write measurements in metres and centimetres as a decimal — 3 m 50 cm is 3.50 m — and be careful with feet and inches: 12 ft 6 in is 12.5 ft, not 12.6 ft, because inches are twelfths, not tenths. That single slip, writing 12.6, inflates a room by about 1% before you have done anything else, and on a large floor it can push you into an extra pack you did not need, or mask a shortfall somewhere else.</p>
        <p className={bodyClass}>For a circle, measure straight across the widest point through the centre; that is the diameter, and the tool halves it for you. Entering a diameter where a radius is expected quadruples the answer, which is the most expensive common mistake in area sums: a 3 m round patio is about 7.07 m², but squaring 3 instead of 1.5 gives about 28.27 m², four times too much turf. For a triangle, the height must be the perpendicular distance from the base to the opposite corner, not the length of a sloping side; using a sloping side always overstates the area. For a trapezoid, the two sides you enter must be the parallel pair, and the height is the straight-line distance between them. If you are measuring land, remember that a slope has more surface than its flat footprint: a steep garden bank needs more turf or membrane than the plan area suggests, so measure along the slope if the material has to lie on it.</p>
      </section>
      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          The formulas, in plain English
        </h2>
        <p className={bodyClass}>Area is a length multiplied by a length, so its unit is always a square: metres × metres gives square metres, feet × feet gives square feet. A rectangle is length × width. A circle is π (about 3.1416) × radius × radius. A triangle is half of base × height, because any triangle is half of the rectangle that would enclose it. A trapezoid is half of the sum of its two parallel sides, multiplied by the distance between them — in effect, the average width times the depth. An ellipse is π × half the length × half the width. An L-shape is a big rectangle with a smaller rectangle removed, or two rectangles added together; both routes give the same answer and the tool shows the working so you can check it against your sketch. Perimeter is shown alongside area for rectangles and circles because skirting, gripper rod, fencing, lawn edging and trim are bought by length, and people usually need both numbers from the same measurements.</p>
        <p className={bodyClass}>Converting area units is where the second classic mistake happens. Because area is length squared, the conversion factor is squared too. One foot is 0.3048 m, but one square foot is not 0.3048 of anything — it is 0.3048 × 0.3048 = 0.09290304 m² exactly. Going the other way, one square metre is about 10.7639 square feet. One square yard is 9 square feet (3 ft × 3 ft), one square foot is 144 square inches (12 in × 12 in), one acre is 43,560 square feet, and one hectare is 10,000 square metres, a square 100 m on each side, which is about 2.471 acres. These factors are exact definitions, fixed by the 1959 international yard and pound agreement and recorded in NIST Special Publication 811; they are not estimates, and this calculator uses the exact values internally, rounding only what it displays.</p>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead><tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800"><th className={thClass}>Unit</th><th className={thClass}>In square metres</th><th className={thClass}>In square feet</th><th className={thClass}>Notes</th></tr></thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800"><tr><td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>1 in²</td><td className={tdClass}>0.00064516</td><td className={tdClass}>0.006944</td><td className={tdClass}>144 in² = 1 ft²</td></tr><tr><td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>1 ft²</td><td className={tdClass}>0.09290304</td><td className={tdClass}>1</td><td className={tdClass}>Exact: 0.3048²</td></tr><tr><td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>1 yd²</td><td className={tdClass}>0.83612736</td><td className={tdClass}>9</td><td className={tdClass}>Carpet is sometimes quoted per yd²</td></tr><tr><td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>1 m²</td><td className={tdClass}>1</td><td className={tdClass}>≈10.7639</td><td className={tdClass}>UK flooring and tiles are sold per m²</td></tr><tr><td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>1 acre</td><td className={tdClass}>4,046.8564224</td><td className={tdClass}>43,560</td><td className={tdClass}>Land, paddocks, large gardens</td></tr><tr><td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>1 hectare</td><td className={tdClass}>10,000</td><td className={tdClass}>≈107,639</td><td className={tdClass}>≈2.471 acres; farm and planning use</td></tr><tr><td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>1 mi²</td><td className={tdClass}>2,589,988.11</td><td className={tdClass}>27,878,400</td><td className={tdClass}>640 acres</td></tr></tbody>
          </table>
        </div>
      </section>
      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Worked example: a 4 m × 3.5 m room, from tape measure to till
        </h2>
        <p className={bodyClass}>Take a typical UK living room or large bedroom measuring 4 m by 3.5 m inside the walls. The floor area is 4 × 3.5 = <strong className="font-semibold text-slate-900 dark:text-slate-50">14 m²</strong>. In imperial that is 14 × 10.7639 ≈ <strong className="font-semibold text-slate-900 dark:text-slate-50">150.69 ft²</strong>, and in square yards 14 × 1.196 ≈ <strong className="font-semibold text-slate-900 dark:text-slate-50">16.74 yd²</strong>. If an estate agent described this room alone, 150 square feet is the figure you would see; if a flooring shop prices it, 14 square metres is the figure on the quote. Neither is more correct — they are the same floor — but mixing them up is how a budget goes wrong by a factor of ten, so the tool always shows both together.</p>
        <p className={bodyClass}>Now buy flooring for it. Suppose the laminate you like comes in packs covering 2.2 m² each, a very common pack size, and you are laying it straight, parallel to the long wall, in a plain rectangular room. Straight laying in a simple room wastes the least material, but you still cut every row at the ends, trim around the door frame, and lose the odd damaged board, so allow 10% to be safe: 14 × 1.10 = <strong className="font-semibold text-slate-900 dark:text-slate-50">15.4 m²</strong> to buy. Divide by pack coverage: 15.4 ÷ 2.2 = exactly <strong className="font-semibold text-slate-900 dark:text-slate-50">7 packs</strong>. Seven packs cover 7 × 2.2 = 15.4 m², so in this tidy case the real overage is exactly the 10% you planned. If a pack costs £45, the material is 7 × £45 = <strong className="font-semibold text-slate-900 dark:text-slate-50">£315</strong>. Priced the other way, at £28 per m² on the area you actually take home, it would be 15.4 × £28 = <strong className="font-semibold text-slate-900 dark:text-slate-50">£431.20</strong> — a different number because the per-metre price and the per-pack price are describing different products or different margins, which is exactly why the tool lets you price it the way the shop prices it, and shows both the area you need and the area you will carry out of the shop.</p>
        <p className={bodyClass}>Real rooms are rarely that tidy, and this is the point most area calculators skip. If the same room were 14.3 m² instead of 14, the 10% allowance gives 15.73 m², which is 7.15 packs — and you cannot buy 0.15 of a pack, so you buy 8 packs covering 17.6 m². Your real overage is then (17.6 − 14.3) ÷ 14.3 ≈ 23%, more than double the allowance you planned, purely because of whole-pack rounding. On a small bathroom the effect is stronger still: rounding can add more material than the wastage allowance itself. Knowing the real overage matters for two reasons. It tells you whether you can safely drop the allowance a little because rounding has already given you spare boards, and it tells you how much will be left over for future repairs — which is worth keeping, because flooring is made in batches and a pack bought two years later to replace a damaged board may not match the colour or grain of the floor you laid, even under the same product code. A spare pack stored flat under a bed is cheap insurance; a mismatched board in the middle of a room is not.</p>
      </section>
      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          How much wastage should you add?
        </h2>
        <p className={bodyClass}>Wastage is not padding and it is not pessimism. It is the material that ends up as offcuts at walls and doorways, pieces cut around pipes and radiator tails, boards rejected for a knot or a chipped tongue, and the one cut you measure wrong. How much you need depends mostly on the laying pattern and the shape of the room. As a starting point: straight laying in a plain rectangle, 5–10%; straight laying with alcoves, a bay window or several doorways, about 10%; diagonal laying at 45 degrees, 10–15%, because every edge board is cut at an angle and the triangular offcut rarely fits anywhere else; herringbone and chevron, 15–20%, because the pattern has to resolve against all four walls and the edge rows become short pieces and triangles. Large-format tiles, long boards over about 2 m, and narrow hallways all push wastage up a few points, because a bigger piece means a bigger offcut when it does not fit. The manufacturer's own guidance on the pack always beats a rule of thumb, so check it, and if the shop offers returns on unopened packs, buying one extra pack and returning it is a rational strategy rather than waste — ask before you buy, because policies differ.</p>
        <p className={bodyClass}>Carpet is a special case. It is cut from a roll, commonly 4 m or 5 m wide in the UK, so what you pay for depends on how the room fits the roll width, not just on its area. A room 4.2 m wide may need a join or a wider roll even though its area is modest, and the offcut from a 5 m roll in a 3.5 m room is material you have bought but cannot use elsewhere unless a fitter can plan it into a hallway or wardrobe. Use the area from this tool to compare carpet quotes on a like-for-like basis, but let the fitter confirm the cut plan before you treat the area as the order quantity. The same caution applies to sheet vinyl and artificial grass, which are also roll goods.</p>
      </section>
      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          More worked examples
        </h2>
        <p className={bodyClass}><strong className="font-semibold text-slate-900 dark:text-slate-50">L-shaped room.</strong> A lounge is 5 m × 4 m with a 2 m × 1.5 m corner taken up by a stair bulkhead that is not being floored. Outer rectangle 20 m², minus the corner 3 m², gives <strong className="font-semibold text-slate-900 dark:text-slate-50">17 m²</strong> net. Split the other way — a 5 m × 2.5 m strip (12.5 m²) plus a 3 m × 1.5 m strip (4.5 m²) — also gives 17 m². If your two methods disagree, your sketch has an overlap or a gap, and finding that on paper is free.</p>
        <p className={bodyClass}><strong className="font-semibold text-slate-900 dark:text-slate-50">Circle.</strong> A round patio 6 m across has a radius of 3 m, so its area is π × 3² ≈ <strong className="font-semibold text-slate-900 dark:text-slate-50">28.27 m²</strong> (about 304.34 ft²). Paving slabs, resin or turf ordered from the diameter-squared mistake would be four times that, which is why the tool asks for the diameter you can actually measure and does the halving itself.</p>
        <p className={bodyClass}><strong className="font-semibold text-slate-900 dark:text-slate-50">Triangle.</strong> A triangular corner bed with a 6 m base and a perpendicular depth of 4 m is ½ × 6 × 4 = <strong className="font-semibold text-slate-900 dark:text-slate-50">12 m²</strong>. Note the depth is measured at right angles to the base; pacing along the sloping edge and using that longer number would overstate the bed and over-order mulch or membrane.</p>
        <p className={bodyClass}><strong className="font-semibold text-slate-900 dark:text-slate-50">Trapezoid.</strong> A tapering garden is 5 m wide at the house, 7 m wide at the fence, and 4 m deep between those two parallel sides: ½ × (5 + 7) × 4 = <strong className="font-semibold text-slate-900 dark:text-slate-50">24 m²</strong>. The average width is 6 m, and 6 × 4 = 24 — a useful sanity check for any trapezoid.</p>
        <p className={bodyClass}><strong className="font-semibold text-slate-900 dark:text-slate-50">Wall and paint.</strong> One wall 4 m wide and 2.4 m high is 9.6 m². Subtract a door 0.9 m × 2 m (1.8 m²) and the paintable area is <strong className="font-semibold text-slate-900 dark:text-slate-50">7.8 m²</strong>. At a typical coverage of 10 m² per litre per coat, two coats need 7.8 × 2 ÷ 10 = <strong className="font-semibold text-slate-900 dark:text-slate-50">1.56 litres</strong>, so a 2.5-litre tin covers this wall with plenty spare, while a 1-litre tin does not. Coverage varies by brand, surface and colour change, so treat the tin's stated coverage as the input that matters and this sum as the check.</p>
        <p className={bodyClass}><strong className="font-semibold text-slate-900 dark:text-slate-50">Land.</strong> A plot of 0.5 acre is 0.5 × 4,046.8564224 ≈ <strong className="font-semibold text-slate-900 dark:text-slate-50">2,023.43 m²</strong>, or about 0.202 hectares. A hectare, 10,000 m², is roughly one and a half football pitches; an acre is a little over half a hectare (0.4047 ha). When a listing mixes acres, hectares and square metres in one paragraph, converting everything to one unit before comparing prices per unit area is the only way to see which plot is actually cheaper.</p>
      </section>
      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Quick conversion table
        </h2>
        <div className={tableWrapClass}>
          <table className="w-full text-left text-sm table-stack">
            <thead><tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800"><th className={thClass}>Square metres</th><th className={thClass}>Square feet</th><th className={thClass}>Square yards</th></tr></thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800"><tr><td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>5</td><td className={tdClass}>53.82</td><td className={tdClass}>5.98</td></tr><tr><td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>10</td><td className={tdClass}>107.64</td><td className={tdClass}>11.96</td></tr><tr><td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>14</td><td className={tdClass}>150.69</td><td className={tdClass}>16.74</td></tr><tr><td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>20</td><td className={tdClass}>215.28</td><td className={tdClass}>23.92</td></tr><tr><td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>25</td><td className={tdClass}>269.10</td><td className={tdClass}>29.90</td></tr><tr><td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>50</td><td className={tdClass}>538.20</td><td className={tdClass}>59.80</td></tr><tr><td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>80</td><td className={tdClass}>861.11</td><td className={tdClass}>95.68</td></tr><tr><td className={`${tdClass} font-medium text-slate-900 dark:text-slate-50`}>100</td><td className={tdClass}>1,076.39</td><td className={tdClass}>119.60</td></tr></tbody>
          </table>
        </div>
        <p className={bodyClass}>And the other way: 100 ft² = 9.29 m², 150 ft² = 13.94 m², 200 ft² = 18.58 m², 500 ft² = 46.45 m², 1,000 ft² = 92.90 m². A useful mental shortcut is that 10 m² is a bit over 100 ft² (107.64), so a 90 m² flat is roughly 969 ft² — near enough to sense-check an agent's figure, not near enough to order flooring from.</p>
      </section>
      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Area, price per square metre, and comparing quotes
        </h2>
        <p className={bodyClass}>Once you have an area, dividing a quote by it gives a price per square metre, which is the only fair way to compare two quotes for the same job. If one fitter quotes £630 to supply and lay flooring in the 14 m² room and another quotes £560, the rates are £45/m² and £40/m² on net area — but check whether each quote includes underlay, beading, door trimming and disposal, because a cheaper rate that excludes underlay is not cheaper. Also check whether a quote is priced on net area, on area plus wastage, or on whole packs bought; all three are legitimate, they simply produce different totals, and asking which one is being used prevents the common argument at the end of a job. The same division works for property: a flat at £300,000 measuring 75 m² is £4,000 per m², and comparing that figure across similar flats on the same street tells you more than comparing headline prices of different-sized homes. Just make sure both areas were measured the same way — internal floor area and gross external area are different numbers for the same building, and mixing them flatters whichever property was measured more generously.</p>
        <p className={bodyClass}>For renters and buyers, remember that advertised floor area may include hallways, bathrooms and built-in storage, or may be quoted room by room. Adding the room areas from a floor plan and comparing the total with the headline figure is a quick way to see how much of the home is circulation space. For landlords and tenants working out whether a room meets a size expectation, measure the usable rectangle and note any part under a sloping ceiling separately, because headroom affects how much of the floor area is genuinely usable even though the arithmetic area is unchanged. This tool gives you the geometry; what counts for a contract, a licence or a valuation is defined by that document, so use the figure as a check and a negotiating aid, not as a substitute for a surveyor's measurement where money or legal compliance depends on it.</p>
      </section>
      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Common mistakes this calculator is designed to prevent
        </h2>
        <p className={bodyClass}>First, squaring a diameter instead of a radius, which quadruples a circle. Second, converting area with a length factor — multiplying square feet by 0.3048 instead of 0.09290304 — which overstates square metres more than threefold. Third, writing feet-and-inches as a decimal, 12.6 for 12 ft 6 in. Fourth, measuring to the outside of walls, or including a chimney breast or fitted units in a flooring area, then ordering for floor that will never be laid. Fifth, forgetting wastage entirely and discovering on the last row that the remaining boards are all short offcuts. Sixth, adding wastage and then rounding packs down, or to the nearest pack, instead of up — flooring is sold in whole packs, so the rounding direction is not a matter of taste. Seventh, double-counting an overlap when splitting an L-shape, which the add-and-subtract rows make visible. Eighth, using a sloping side as a triangle's height. Each of these is a small slip with a large consequence, and the working line under every result exists so you can spot which one, if any, has crept into your numbers before you spend money on them.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Measuring land and irregular plots, including from a map
        </h2>
        <p className={bodyClass}>For land, the same geometry applies at a bigger scale, and the answer is usually wanted in acres or hectares rather than square metres: divide square metres by 4,046.86 for acres, or by 10,000 for hectares. An irregular plot is handled by splitting it on a sketch into rectangles, triangles and trapezoids, calculating each piece and adding them together. A four-sided plot needs care: the four side lengths alone do not fix its area, because the corners can flex like a hinged frame, so measure one diagonal as well and treat the plot as two triangles, or measure the perpendicular distance from that diagonal to each opposite corner. Perimeter is simply the side lengths added together, which is the figure you need for fencing or edging, and it cannot be worked out from the area alone — a long thin plot and a square plot of equal area have very different perimeters.</p>
        <p className={bodyClass}>You can also estimate a plot or garden area from an aerial map: in Google Maps on a computer, right-click the map, choose Measure distance, then click points around the boundary and close the shape to see the enclosed area. Treat that figure as an estimate, not a survey — the result depends on how precisely you place the points, aerial imagery may be a few years old, and the boundary you can see (a hedge or fence line) may not be the legal boundary. The same applies to measuring from an image or a phone app: without a known scale or a reference length in the picture, an image gives proportions, not an absolute area. For buying, selling or a boundary question, the title plan and a measured survey are what count; for ordering turf, fencing or membrane, a map estimate checked against a tape measurement on the ground is usually close enough.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Methodology and limitations
        </h2>
        <p className={bodyClass}>Checked 12 December 2026. Conversion factors: NIST Special Publication 811 (exact definitions). Wastage ranges are trade rules of thumb, not manufacturer instructions; always follow the guidance supplied with your product, and confirm quantities with your supplier or fitter before ordering. This page is general information, not a survey or a quote.</p>
      </section>

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Related calculators
        </h2>
        <p className={bodyClass}>If you are costing a room or a move, these tools on this site pick up where area leaves off: the <Link href="/stamp-duty-calculator" className={linkClass}>stamp duty calculator</Link> for the tax on a purchase price, the <Link href="/council-tax-calculator" className={linkClass}>council tax calculator</Link> for the annual bill that follows, and the <Link href="/vat-calculator" className={linkClass}>VAT calculator</Link> for splitting a tradesperson's quote into net, VAT and gross. For unit conversions in the same family as this page, see the <Link href="/miles-to-km-converter" className={linkClass}>miles to km converter</Link>, <Link href="/cm-to-inches-converter" className={linkClass}>cm to inches converter</Link>, <Link href="/litres-to-gallons-converter" className={linkClass}>litres to gallons converter</Link> and <Link href="/stone-to-kg-converter" className={linkClass}>stone to kg converter</Link>. If the project is being paid for out of wages, the <Link href="/take-home-pay-calculator" className={linkClass}>take-home pay calculator</Link> and <Link href="/hourly-rate-converter" className={linkClass}>hourly rate converter</Link> help turn a material total into hours of work.</p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50">
          Frequently asked questions
        </h2>
        <div className="space-y-4">
          {FAQS.map((f) => (
            <div
              key={f.question}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-sm"
            >
              <h3 className="text-base font-semibold text-slate-900 dark:text-slate-50">
                {f.question}
              </h3>
              <p className="mt-1 max-w-2xl text-base leading-relaxed text-slate-700 dark:text-slate-300">
                {f.answer}
              </p>
            </div>
          ))}
        </div>
      </section>

      <RelatedCalculators href="/area-calculator" />
      <ShareButtons />
      <ReviewCard />
      <SubscribeBox />
    </div>
  );
}
