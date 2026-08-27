import type { ReviewResult } from "./marketing-review-types";

type PdfMeta = {
  materialType: string;
  jurisdiction: string;
  createdAt?: string;
  content?: string;
};

const NAVY: [number, number, number] = [16, 34, 66];
const MUTED: [number, number, number] = [90, 100, 118];
const RULE: [number, number, number] = [214, 220, 230];

const SEVERITY_COLORS: Record<string, [number, number, number]> = {
  high: [168, 32, 38],
  medium: [176, 106, 16],
  low: [40, 100, 70],
};

export async function downloadMarketingReviewPdf(
  result: ReviewResult,
  meta: PdfMeta,
) {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ unit: "pt", format: "letter" });

  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const margin = 54;
  const maxW = pageW - margin * 2;
  let y = margin;

  const ensure = (needed: number) => {
    if (y + needed > pageH - margin) {
      doc.addPage();
      y = margin;
    }
  };

  const text = (
    value: string,
    opts: {
      size?: number;
      style?: "normal" | "bold" | "italic";
      color?: [number, number, number];
      indent?: number;
      gap?: number;
    } = {},
  ) => {
    const size = opts.size ?? 10;
    const indent = opts.indent ?? 0;
    doc.setFont("helvetica", opts.style ?? "normal");
    doc.setFontSize(size);
    doc.setTextColor(...(opts.color ?? [26, 32, 44]));
    const lines = doc.splitTextToSize(value, maxW - indent) as string[];
    const lh = size * 1.35;
    for (const line of lines) {
      ensure(lh);
      doc.text(line, margin + indent, y + size);
      y += lh;
    }
    y += opts.gap ?? 0;
  };

  const heading = (label: string) => {
    ensure(40);
    y += 12;
    text(label.toUpperCase(), { size: 11, style: "bold", color: NAVY });
    doc.setDrawColor(...RULE);
    doc.line(margin, y + 2, pageW - margin, y + 2);
    y += 10;
  };

  // Header band
  doc.setFillColor(...NAVY);
  doc.rect(0, 0, pageW, 96, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9);
  doc.setTextColor(180, 195, 220);
  doc.text("VENUS CONSULTANTS", margin, 40);
  doc.setFontSize(20);
  doc.setTextColor(255, 255, 255);
  doc.text("Marketing Legal Review", margin, 68);
  y = 126;

  const stamp = meta.createdAt
    ? new Date(meta.createdAt).toLocaleString()
    : new Date().toLocaleString();
  text(
    `Material: ${meta.materialType}   |   Jurisdiction: ${meta.jurisdiction}   |   Generated: ${stamp}`,
    { size: 9, color: MUTED, gap: 6 },
  );

  // Risk summary
  heading("Overall risk");
  const level = (result.riskLevel ?? "low").toString();
  text(`${level.toUpperCase()} — ${result.riskScore}/10`, {
    size: 14,
    style: "bold",
    color: SEVERITY_COLORS[level] ?? NAVY,
    gap: 4,
  });
  if (result.summary) text(result.summary, { gap: 4 });

  // Risk areas
  const areas = Object.entries(result.riskAreas ?? {});
  if (areas.length) {
    heading("Risk matrix");
    for (const [area, lvl] of areas) {
      text(`${area}: ${String(lvl).toUpperCase()}`, { size: 10, indent: 10 });
    }
  }

  // Priority actions
  if (result.priorityActions?.length) {
    heading("Priority actions");
    result.priorityActions.forEach((a, i) => {
      text(`${i + 1}. ${a}`, { indent: 10, gap: 2 });
    });
  }

  // Issues
  const issues = result.issues ?? [];
  if (issues.length) {
    heading(`Issues identified (${issues.length})`);
    issues.forEach((issue, i) => {
      ensure(60);
      y += 6;
      text(`${i + 1}. ${issue.title}`, { size: 11, style: "bold", color: NAVY });
      text(
        `${issue.severity.toUpperCase()} severity  •  ${issue.category}`,
        { size: 9, color: SEVERITY_COLORS[issue.severity] ?? MUTED, gap: 2 },
      );
      if (issue.flaggedText)
        text(`Flagged: "${issue.flaggedText}"`, { style: "italic", indent: 10 });
      text(`Risk: ${issue.risk}`, { indent: 10 });
      text(`Fix: ${issue.fix}`, { indent: 10 });
      if (issue.regulatoryBasis)
        text(`Basis: ${issue.regulatoryBasis}`, { indent: 10, color: MUTED, size: 9 });
    });
  }

  // Clearances
  if (result.clearances?.length) {
    heading("Compliance strengths");
    result.clearances.forEach((c) => text(`• ${c}`, { indent: 10 }));
  }

  // Submitted material
  if (meta.content) {
    doc.addPage();
    y = margin;
    heading("Submitted material");
    text(meta.content, { size: 9, color: MUTED });
  }

  // Footer disclaimer on every page
  const pages = doc.getNumberOfPages();
  for (let p = 1; p <= pages; p += 1) {
    doc.setPage(p);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(7.5);
    doc.setTextColor(...MUTED);
    const disclaimer =
      "This report does not constitute legal advice. Consult our legal partners or your own counsel if you require the services of an attorney.";
    doc.text(doc.splitTextToSize(disclaimer, maxW - 60) as string[], margin, pageH - 40);
    doc.text(`${p} / ${pages}`, pageW - margin, pageH - 40, { align: "right" });
  }

  const slug = meta.materialType.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  doc.save(`marketing-legal-review-${slug}-${new Date().toISOString().slice(0, 10)}.pdf`);
}
