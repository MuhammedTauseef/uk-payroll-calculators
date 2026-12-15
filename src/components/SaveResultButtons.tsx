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

// Real HTTP attachment download via /api/save-result. Blob-URL downloads
// are silently discarded by Android in-app browsers (owner test 15 Dec
// 2026: all 6 buttons produced unreadable files), so the file is served
// by the server with Content-Disposition instead.
function postDownload(fields: Record<string, string>) {
  const form = document.createElement("form");
  form.method = "POST";
  form.action = "/api/save-result";
  for (const [name, value] of Object.entries(fields)) {
    const input = document.createElement("input");
    input.type = "hidden";
    input.name = name;
    input.value = value;
    form.appendChild(input);
  }
  document.body.appendChild(form);
  form.submit();
  setTimeout(() => form.remove(), 1000);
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
    postDownload({
      format: "png",
      filename,
      image: canvas.toDataURL("image/png"),
    });
  }

  function savePdf() {
    postDownload({
      format: "pdf",
      filename,
      title,
      lines: JSON.stringify(lines),
    });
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
