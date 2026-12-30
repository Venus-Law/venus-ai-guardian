import { toolSections } from "@/lib/tool-sections";
import { servicePages } from "@/lib/services";
import { matters } from "@/lib/matters";
import { feeStructures } from "@/lib/fee-structures";

export type SearchGroup =
  | "Capabilities"
  | "AI Tools"
  | "How We Help"
  | "Pricing"
  | "Pages";

export type SearchEntry = {
  title: string;
  path: string;
  group: SearchGroup;
  summary: string;
  keywords: string;
};

const staticPages: SearchEntry[] = [
  {
    title: "Venus Shield",
    path: "/venus-shield",
    group: "Pages",
    summary: "AI agent governance prototype, healthcare customer overview, and demo documents for executive, security, sales, and legal teams.",
    keywords: "shield documents healthcare prototype walkthrough c-level security sales legal agent controls pilot",
  },
  {
    title: "Capabilities Overview",
    path: "/services",
    group: "Pages",
    summary:
      "Four capabilities: AI strategy, AI implementation, AI governance, and AI tools and solutions.",
    keywords:
      "services capabilities overview ai strategy implementation governance tools solutions consulting",
  },
  {
    title: "Venus Intelligence (Insights)",
    path: "/insights",
    group: "Pages",
    summary: "Guides and resources on AI adoption, governance, vendor diligence, and risk.",
    keywords: "insights articles resources guides checklists venus intelligence",
  },
  {
    title: "AI Tools Overview",
    path: "/ai-tools",
    group: "Pages",
    summary:
      "The AI tools Venus AI builds and evaluates for implementation, operations, governance, and responsible scale.",
    keywords: "ai tools overview implementation operations governance safeguards privacy",
  },
  {
    title: "Tool Directory",
    path: "/tools",
    group: "Pages",
    summary: "Every Venus AI tool in one place, with a summary and a direct link for each.",
    keywords: "directory index list of tools",
  },
  {
    title: "Policy Builder",
    path: "/policy-generator",
    group: "Pages",
    summary:
      "Generate a first-draft AI governance or data privacy policy aligned to NIST AI RMF, ISO 42001, the EU AI Act, GDPR, or US state privacy laws.",
    keywords: "policy generator draft nist iso 42001 eu ai act gdpr ccpa privacy policy template",
  },
  {
    title: "AI Governance Risk Assessment",
    path: "/risk-assessment",
    group: "Pages",
    summary:
      "A guided questionnaire that scores your AI program by domain and returns a prioritized remediation plan.",
    keywords: "risk assessment questionnaire scoring governance maturity remediation",
  },
  {
    title: "Knowledge Assistant",
    path: "/knowledge",
    group: "Pages",
    summary: "Ask questions across Venus AI pages and uploaded materials and get cited answers.",
    keywords: "knowledge base q&a assistant search citations retrieval",
  },
  {
    title: "Leadership",
    path: "/team",
    group: "Pages",
    summary:
      "Meet Venus AI co-founders Micah Thorner (Co-Founder and CEO) and Yogesh Bhandari (Co-Founder and CTO), with expertise in AI governance, privacy, engineering, and cloud architecture.",
    keywords: "team leadership bios founders micah thorner yogesh bhandari ceo cto engineering cloud architecture privacy governance about",
  },
  {
    title: "How We Help",
    path: "/matters",
    group: "Pages",
    summary:
      "Illustrative engagement examples across AI strategy, implementation, and governance.",
    keywords: "case studies representative matters examples experience work engagements",
  },
  {
    title: "Engagement Models",
    path: "/fees",
    group: "Pages",
    summary: "Projects, advisory retainers, and transformation programs, plus other structures.",
    keywords: "pricing cost billing fees retainer project program engagement models",
  },
];

export const searchIndex: SearchEntry[] = [
  ...servicePages.map((page) => ({
    title: page.title,
    path: page.path,
    group: "Capabilities" as const,
    summary: page.intro,
    keywords: [
      page.headline,
      page.level,
      page.navLabel,
      ...page.services.map((s) => `${s.title} ${s.description}`),
      ...page.outcomes,
    ].join(" "),
  })),
  ...toolSections.map((tool) => ({
    title: tool.name,
    path: `/tools/${tool.slug}`,
    group: "AI Tools" as const,
    summary: tool.summary,
    keywords: [tool.eyebrow, ...tool.items.map((item) => `${item.title} ${item.description}`)].join(" "),
  })),
  ...matters.map((matter) => ({
    title: matter.title,
    path: `/matters/${matter.slug}`,
    group: "How We Help" as const,
    summary: matter.summary,
    keywords: [matter.category, matter.client, matter.challenge, ...matter.outcomes].join(" "),
  })),
  ...feeStructures.map((fee) => ({
    title: fee.name,
    path: "/fees",
    group: "Pricing" as const,
    summary: fee.tagline,
    keywords: [fee.bestFor, fee.howItWorks, ...fee.includes].join(" "),
  })),
  ...staticPages,
];

export const searchGroupOrder: SearchGroup[] = [
  "Capabilities",
  "Pages",
  "AI Tools",
  "How We Help",
  "Pricing",
];

export function searchSite(query: string): SearchEntry[] {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (terms.length === 0) return [];

  return searchIndex
    .map((entry) => {
      const title = entry.title.toLowerCase();
      const body = `${entry.summary} ${entry.keywords}`.toLowerCase();
      let score = 0;
      for (const term of terms) {
        if (title.includes(term)) score += 3;
        else if (body.includes(term)) score += 1;
        else return { entry, score: -1 };
      }
      return { entry, score };
    })
    .filter((hit) => hit.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((hit) => hit.entry);
}
