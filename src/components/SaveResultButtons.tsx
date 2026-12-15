"use client";

interface Props {
  title: string;
  lines: string[];
  filename: string;
}

function wrapLine(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.split(" ");
  const out: string[] = [];
  let current = "";
  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      out.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) out.push(current);
  return out.length ? out : [""];
}

function download(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

export function SaveResultButtons({ title, lines, filename }: Props) {
  function saveImage() {
    const width = 1200;
    const padding = 64;
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.font = "32px Arial, sans-serif";
    const wrapped: { text: string; bold: boolean }[] = [];
    lines.forEach((line, i) => {
      wrapLine(ctx, line, width - padding * 2).forEach((part) =>
        wrapped.push({ text: part, bold: i === 0 }),
      );
    });
    const lineHeight = 48;
    const height = padding * 2 + 70 + wrapped.length * lineHeight + 60;
    canvas.width = width;
    canvas.height = height;
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = "#0f172a";
    ctx.font = "bold 40px Arial, sans-serif";
    ctx.fillText(title, padding, padding + 40);
    let y = padding + 110;
    for (const row of wrapped) {
      ctx.font = row.bold ? "bold 34px Arial, sans-serif" : "32px Arial, sans-serif";
      ctx.fillStyle = row.bold ? "#0f172a" : "#334155";
      ctx.fillText(row.text, padding, y);
      y += lineHeight;
    }
    ctx.font = "26px Arial, sans-serif";
    ctx.fillStyle = "#64748b";
    ctx.fillText("payrollcalc.co.uk — UK Payroll Calculators", padding, height - padding + 10);
    canvas.toBlob((blob) => {
      if (blob) download(blob, `${filename}.png`);
    }, "image/png");
  }

  function savePdf() {
    const escape = (s: string) =>
      s.replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)").replace(/[^\x20-\x7E]/g, "-");
    const wrapText = (text: string, max = 88): string[] => {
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
    };
    const rows: string[] = [];
    lines.forEach((line) => rows.push(...wrapText(line)));
    let content = `BT /F1 20 Tf 56 780 Td (${escape(title)}) Tj ET\n`;
    let y = 736;
    rows.forEach((row, i) => {
      content += `BT /F${i === 0 ? 2 : 1} ${i === 0 ? 14 : 12} Tf 56 ${y} Td (${escape(row)}) Tj ET\n`;
      y -= 22;
    });
    content += `BT /F1 10 Tf 56 48 Td (payrollcalc.co.uk - UK Payroll Calculators) Tj ET\n`;
    const objects = [
      "<< /Type /Catalog /Pages 2 0 R >>",
      "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
      "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>",
      `<< /Length ${content.length} >>\nstream\n${content}endstream`,
      "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
      "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>",
    ];
    let pdf = "%PDF-1.4\n";
    const offsets: number[] = [];
    objects.forEach((obj, i) => {
      offsets.push(pdf.length);
      pdf += `${i + 1} 0 obj\n${obj}\nendobj\n`;
    });
    const xref = pdf.length;
    pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
    offsets.forEach((off) => {
      pdf += `${String(off).padStart(10, "0")} 00000 n \n`;
    });
    pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
    download(new Blob([pdf], { type: "application/pdf" }), `${filename}.pdf`);
  }

  const btnClass =
    "rounded-lg border border-brand-700 px-4 py-2 text-sm font-semibold text-brand-700 dark:text-brand-300 transition hover:bg-brand-50 dark:hover:bg-slate-800";
  return (
    <div className="mt-4 flex flex-wrap gap-3">
      <button type="button" onClick={saveImage} className={btnClass}>
        Save image
      </button>
      <button type="button" onClick={savePdf} className={btnClass}>
        Save PDF
      </button>
    </div>
  );
}
