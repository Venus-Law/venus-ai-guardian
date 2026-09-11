export type InsightStatus = "published" | "planned";

export type Insight = {
  slug: string;
  title: string;
  summary: string;
  category: "Governance" | "Strategy" | "Implementation" | "Tools";
  status: InsightStatus;
  /** Set when status is "published". */
  path?: string;
};

/**
 * Venus Intelligence library.
 *
 * Nothing here is published yet. Add an entry with `status: "published"` and a
 * `path` once the article or download exists on the Venus domain — the page
 * renders published items first and lists planned titles separately.
 */
export const insights: Insight[] = [
  {
    slug: "ai-governance-checklist",
    title: "AI Governance Checklist",
    summary: "The controls a growing company should have in place before its first enterprise security review.",
    category: "Governance",
    status: "planned",
  },
  {
    slug: "ai-vendor-due-diligence-guide",
    title: "AI Vendor Due Diligence Guide",
    summary: "The questions worth asking an AI vendor, and the answers that should give you pause.",
    category: "Governance",
    status: "planned",
  },
  {
    slug: "ai-adoption-roadmap",
    title: "AI Adoption Roadmap",
    summary: "A twelve-month sequencing model for moving from experimentation to operational use.",
    category: "Strategy",
    status: "planned",
  },
  {
    slug: "ai-risk-assessment-guide",
    title: "AI Risk Assessment Guide",
    summary: "How to classify AI use cases by risk without building a compliance department.",
    category: "Governance",
    status: "planned",
  },
  {
    slug: "ai-policy-template",
    title: "AI Policy Template",
    summary: "A plain-English acceptable-use and human-review policy your team will actually read.",
    category: "Governance",
    status: "planned",
  },
  {
    slug: "choosing-enterprise-ai-tools",
    title: "Choosing Enterprise AI Tools",
    summary: "A selection framework covering capability, security, data handling, cost, and vendor viability.",
    category: "Tools",
    status: "planned",
  },
  {
    slug: "ai-readiness-for-growing-companies",
    title: "AI Readiness for Growing Companies",
    summary: "What has to be true about your data, process, and people before AI produces a return.",
    category: "Implementation",
    status: "planned",
  },
];

export const publishedInsights = insights.filter((entry) => entry.status === "published");
export const plannedInsights = insights.filter((entry) => entry.status === "planned");
