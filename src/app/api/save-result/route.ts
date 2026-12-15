import { NextRequest, NextResponse } from "next/server";

// Save image / Save PDF download endpoint (owner order 15 Dec 2026).
// Blob-URL downloads are discarded by Android in-app browsers, so the
// result is delivered as a real HTTP attachment from the server instead:
// PNG bytes come from the client's canvas, the PDF is built here.

function safeFilename(raw: string, ext: string): string {
  const base = raw.replace(/[^a-zA-Z0-9-_]/g, "").slice(0, 60) || "result";
  return `${base}.${ext}`;
}

// Map common non-ASCII characters to WinAnsi octal escapes so £ and
// dashes render correctly in the PDF instead of turning into "-".
function pdfEscape(s: string): string {
  const map: Record<string, string> = {
    "£": "\\243",
    "–": "\\226",
    "—": "\\227",
    "‘": "\\221",
    "’": "\\222",
    "“": "\\223",
    "”": "\\224",
    "×": "\\327",
    "²": "\\262",
    "…": "\\205",
  };
  return s
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)")
    .split("")
    .map((ch) => map[ch] ?? (ch >= " " && ch <= "~" ? ch : "-"))
    .join("");
}

function wrapText(text: string, max = 88): string[] {
  const words = text.split(" ");
  const out: string[] = [];
  let current = "";
  for (const word of words) {
    if ((current + " " + word).trim().length > max && current) {
      out.push(current);
      current = word;
    } else {
      current = current ? `${current} ${word}` : word;
    }
  }
  if (current) out.push(current);
  return out.length ? out : [""];
}

function buildPdf(title: string, lines: string[]): Buffer {
  const rows: string[] = [];
  lines.forEach((line) => rows.push(...wrapText(line)));
  let content = `BT /F2 20 Tf 56 780 Td (${pdfEscape(title)}) Tj ET\n`;
  let y = 736;
  rows.forEach((row, i) => {
    content += `BT /F${i === 0 ? 2 : 1} ${i === 0 ? 14 : 12} Tf 56 ${y} Td (${pdfEscape(row)}) Tj ET\n`;
    y -= 22;
  });
  content += `BT /F1 10 Tf 56 48 Td (payrollcalc.co.uk - UK Payroll Calculators) Tj ET\n`;
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>",
    `<< /Length ${Buffer.byteLength(content, "latin1")} >>\nstream\n${content}endstream`,
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>",
  ];
  let pdf = "%PDF-1.4\n";
  const offsets: number[] = [];
  objects.forEach((obj, i) => {
    offsets.push(Buffer.byteLength(pdf, "latin1"));
    pdf += `${i + 1} 0 obj\n${obj}\nendobj\n`;
  });
  const xref = Buffer.byteLength(pdf, "latin1");
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  offsets.forEach((off) => {
    pdf += `${String(off).padStart(10, "0")} 00000 n \n`;
  });
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
  return Buffer.from(pdf, "latin1");
}

export async function POST(req: NextRequest) {
  const form = await req.formData();
  const format = String(form.get("format") ?? "");
  const filename = String(form.get("filename") ?? "result");

  if (format === "png") {
    const image = String(form.get("image") ?? "");
    const match = image.match(/^data:image\/png;base64,([A-Za-z0-9+/=]+)$/);
    if (!match || match[1].length > 2_000_000) {
      return NextResponse.json({ error: "Invalid image" }, { status: 400 });
    }
    const bytes = Buffer.from(match[1], "base64");
    // PNG signature check: never serve a corrupt file as a download.
    const sig = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
    if (bytes.length < 8 || sig.some((b, i) => bytes[i] !== b)) {
      return NextResponse.json({ error: "Invalid image" }, { status: 400 });
    }
    return new NextResponse(new Uint8Array(bytes), {
      headers: {
        "Content-Type": "image/png",
        "Content-Disposition": `attachment; filename="${safeFilename(filename, "png")}"`,
        "Content-Length": String(bytes.length),
      },
    });
  }

  if (format === "pdf") {
    const title = String(form.get("title") ?? "Result").slice(0, 120);
    let lines: string[] = [];
    try {
      const parsed = JSON.parse(String(form.get("lines") ?? "[]"));
      if (Array.isArray(parsed)) {
        lines = parsed.slice(0, 40).map((l) => String(l).slice(0, 300));
      }
    } catch {
      lines = [];
    }
    const bytes = buildPdf(title, lines);
    return new NextResponse(new Uint8Array(bytes), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${safeFilename(filename, "pdf")}"`,
        "Content-Length": String(bytes.length),
      },
    });
  }

  return NextResponse.json({ error: "Unknown format" }, { status: 400 });
}
