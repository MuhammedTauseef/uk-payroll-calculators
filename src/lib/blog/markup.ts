// The blog body format: a deliberately tiny markup the admin editor
// documents and the public article page renders with FULL escaping.
// There is no raw-HTML path anywhere: post text is data, rendered as
// React text nodes, so markup characters in a post can never become
// tags. The only structure recognised is:
//   * a line starting with "## "          -> a section heading (h2)
//   * consecutive lines starting with "- " -> one bullet list
//   * a line that is exactly an image, "![alt](src)" or
//     '![alt](src "caption")'              -> one figure (the src must
//     be an internal path or an https URL, like a link target; the
//     caption, when given, renders under the image)
//   * consecutive lines starting with "|", in the shape of a table:
//     a header row, a separator row of dashes ("|---|---|"), then
//     one data row per line                  -> one real <table>
//   * any other non-empty lines            -> a paragraph; a blank line
//     ends the paragraph (soft line breaks join with a space)
//   * a line that is exactly ":::center" or ":::right" starts an
//     aligned section and a line that is exactly ":::" ends it;
//     paragraphs, headings and lists inside render centre/right
//     aligned (tables and images keep their own layout)
// Inside paragraphs, headings, list items and table cells, bold is
// recognised in the form **text** (owner order 16 Dec 2026 — the
// editor's Bold button writes exactly this). The text inside must
// not start or end with a space, so ordinary multiplication like
// "2 ** 3" never turns bold, and an unmatched "**" stays plain text.
// An inline link is recognised in the form [text](target) where the
// target has no
// spaces and is either:
//   * an internal path — starts with "/" (but NOT "//"), or
//   * an external URL — starts with "http://" or "https://".
// Anything else — javascript:/data: URLs, protocol-relative "//host"
// targets, other schemes, malformed brackets — renders as plain text,
// exactly as typed. External links render in a new tab with
// rel="noopener noreferrer" (see components/BlogArticle.tsx).
// A line that looks like an image or a table but does not match the
// shape above (bad URL, missing separator row, ragged rows) is NOT
// promoted: it renders as plain paragraph text, exactly as typed,
// so an older post can never change meaning by accident.

export type BlogTextSegment =
  | { kind: "text"; text: string; bold?: boolean }
  | { kind: "link"; text: string; href: string; external?: boolean; bold?: boolean };

export type BlogAlign = "center" | "right";

export type BlogBodyBlock =
  | { kind: "heading"; segments: BlogTextSegment[]; align?: BlogAlign }
  | { kind: "paragraph"; segments: BlogTextSegment[]; align?: BlogAlign }
  | { kind: "list"; items: BlogTextSegment[][]; align?: BlogAlign }
  | { kind: "image"; alt: string; src: string; caption: string | null }
  | {
      kind: "table";
      headers: BlogTextSegment[][];
      rows: BlogTextSegment[][][];
    };

// One combined scan: **bold** (inner text may itself contain a
// link) or a [text](target) link (whose text may be **bold**).
const INLINE_PATTERN =
  /\*\*(\S(?:[^*\n]*\S)?)\*\*|\[([^\]\n]+)\]\(([^)\s]+)\)/g;

const BOLD_IN_LINK_TEXT = /\*\*(\S(?:[^*\n]*\S)?)\*\*/g;

const IMAGE_PATTERN = /^!\[([^\]\n]*)\]\(([^)\s]+)(?:\s+"([^"\n]*)")?\)$/;

/**
 * Classify a link target: "internal" for site paths, "external" for
 * absolute http(s) URLs, null for anything else (never a link).
 */
function classifyHref(target: string): "internal" | "external" | null {
  if (target.startsWith("/") && !target.startsWith("//")) return "internal";
  if (/^https?:\/\//i.test(target)) return "external";
  return null;
}

/**
 * Split one line of post text into plain-text, bold and link parts.
 * Everything stays data — bold is a flag on a segment, rendered as
 * a React <strong> around escaped text, never as raw HTML.
 */
export function parseInlineLinks(text: string): BlogTextSegment[] {
  const segments: BlogTextSegment[] = [];
  let lastIndex = 0;
  for (const match of text.matchAll(INLINE_PATTERN)) {
    const index = match.index ?? 0;
    if (match[1] !== undefined) {
      // **bold** — the inside may contain a link; parse it and mark
      // every part bold.
      if (index > lastIndex) {
        segments.push({ kind: "text", text: text.slice(lastIndex, index) });
      }
      for (const inner of parseInlineLinks(match[1])) {
        segments.push({ ...inner, bold: true });
      }
      lastIndex = index + match[0].length;
      continue;
    }
    const kind = classifyHref(match[3]);
    if (kind === null) continue; // not a link: leave the raw text in place
    if (index > lastIndex) {
      segments.push({ kind: "text", text: text.slice(lastIndex, index) });
    }
    // [**bold words**](/path) — strip the markers, keep the bold.
    const linkText = match[2].replace(BOLD_IN_LINK_TEXT, "$1");
    segments.push({
      kind: "link",
      text: linkText,
      href: match[3],
      ...(kind === "external" ? { external: true } : {}),
      ...(linkText !== match[2] ? { bold: true } : {}),
    });
    lastIndex = index + match[0].length;
  }
  if (lastIndex < text.length) {
    segments.push({ kind: "text", text: text.slice(lastIndex) });
  }
  return segments;
}

/**
 * A whole line that is exactly an image: '![alt](src)' or
 * '![alt](src "caption")'. Returns null unless the line matches
 * exactly and the src is a linkable target (see classifyHref).
 */
function parseImageLine(
  line: string,
): Extract<BlogBodyBlock, { kind: "image" }> | null {
  const match = IMAGE_PATTERN.exec(line);
  if (match === null) return null;
  if (classifyHref(match[2]) === null) return null;
  return {
    kind: "image",
    alt: match[1],
    src: match[2],
    caption: match[3] === undefined || match[3] === "" ? null : match[3],
  };
}

/** Split one "| cell | cell |" line into its trimmed cells. */
function splitTableRow(line: string): string[] | null {
  if (!line.startsWith("|")) return null;
  const parts = line.split("|").map((cell) => cell.trim());
  if (parts.length > 0 && parts[0] === "") parts.shift();
  if (parts.length > 0 && parts[parts.length - 1] === "") parts.pop();
  return parts;
}

/** A separator cell is dashes with optional edge colons: ---, :---, ---:. */
function isSeparatorCell(cell: string): boolean {
  return /^:?-+:?$/.test(cell);
}

/**
 * Try to read a run of consecutive "|" lines as a table: a header
 * row, a separator row, then one or more data rows, all with the
 * same number of cells. Returns null for any other shape, so the
 * lines fall back to plain paragraphs.
 */
function parseTableRun(
  run: string[],
): Extract<BlogBodyBlock, { kind: "table" }> | null {
  if (run.length < 3) return null;
  const headers = splitTableRow(run[0]);
  const separator = splitTableRow(run[1]);
  if (headers === null || headers.length < 2) return null;
  if (separator === null || separator.length !== headers.length) return null;
  if (!separator.every(isSeparatorCell)) return null;
  const rows: string[][] = [];
  for (const line of run.slice(2)) {
    const cells = splitTableRow(line);
    if (cells === null || cells.length !== headers.length) return null;
    rows.push(cells);
  }
  if (rows.length < 1) return null;
  return {
    kind: "table",
    headers: headers.map((cell) => parseInlineLinks(cell)),
    rows: rows.map((row) => row.map((cell) => parseInlineLinks(cell))),
  };
}

/** Parse a post body into renderable blocks (see the format rules above). */
export function parseBlogBody(body: string): BlogBodyBlock[] {
  const blocks: BlogBodyBlock[] = [];
  let paragraphLines: string[] = [];
  let listItems: string[] = [];
  let align: BlogAlign | null = null;

  const flushParagraph = () => {
    if (paragraphLines.length > 0) {
      blocks.push({
        kind: "paragraph",
        segments: parseInlineLinks(paragraphLines.join(" ")),
        ...(align !== null ? { align } : {}),
      });
      paragraphLines = [];
    }
  };
  const flushList = () => {
    if (listItems.length > 0) {
      blocks.push({
        kind: "list",
        items: listItems.map((item) => parseInlineLinks(item)),
        ...(align !== null ? { align } : {}),
      });
      listItems = [];
    }
  };

  const lines = body.split(/\r?\n/);
  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index].trim();
    if (line === ":::center" || line === ":::right" || line === ":::") {
      flushParagraph();
      flushList();
      align = line === ":::" ? null : (line.slice(3) as BlogAlign);
      continue;
    }
    if (line.startsWith("## ")) {
      flushParagraph();
      flushList();
      blocks.push({
        kind: "heading",
        segments: parseInlineLinks(line.slice(3).trim()),
        ...(align !== null ? { align } : {}),
      });
      continue;
    }
    const image = parseImageLine(line);
    if (image !== null) {
      flushParagraph();
      flushList();
      blocks.push(image);
      continue;
    }
    if (line.startsWith("|")) {
      // Gather the whole run of "|" lines and try it as one table.
      // An invalid shape falls through below, so each line renders
      // as plain paragraph text exactly as typed.
      const run: string[] = [];
      let end = index;
      while (end < lines.length && lines[end].trim().startsWith("|")) {
        run.push(lines[end].trim());
        end += 1;
      }
      const table = parseTableRun(run);
      if (table !== null) {
        flushParagraph();
        flushList();
        blocks.push(table);
        index = end - 1;
        continue;
      }
    }
    if (line.startsWith("- ")) {
      flushParagraph();
      listItems.push(line.slice(2).trim());
    } else if (line === "") {
      flushParagraph();
      flushList();
    } else {
      flushList();
      paragraphLines.push(line);
    }
  }
  flushParagraph();
  flushList();
  return blocks;
}
