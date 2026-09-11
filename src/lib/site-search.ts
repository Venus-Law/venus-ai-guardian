import { toolSections } from "@/lib/tool-sections";
import { practiceAreaPages } from "@/lib/practice-areas";
import { servicePages } from "@/lib/services";
import { matters } from "@/lib/matters";
import { feeStructures } from "@/lib/fee-structures";

export type SearchGroup =
  | "Services"
  | "Service Areas"
  | "AI Tools"
  | "Representative Matters"
  | "Fees"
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
    title: "Services Overview",
    path: "/services",
    group: "Pages",
    summary:
      "Four ways we help you use AI well: implementation, legal tech and tools, governance, and strategy.",
    keywords: "services overview implementation legal tech tools governance strategy consulting",
  },
  {
    title: "AI Tools Overview",
    path: "/ai-tools",
    group: "Pages",
    summary:
      "The AI tools Venus AI uses and vets for contract review, research, privacy compliance, and AI governance.",
    keywords: "ai tools overview legal ai safeguards confidentiality",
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
    title: "Our Team",
    path: "/team",
    group: "Pages",
    summary:
      "Meet the Venus AI co-founders: Micah Thorner and Philip C. Obermeyer Jr., Chief Business Officer.",
    keywords: "team bios founders micah thorner philip obermeyer chief business officer about",
  },
  {
    title: "Representative Matters",
    path: "/matters",
    group: "Pages",
    summary: "Selected IP, data privacy, and AI governance engagements with approach and outcome.",
    keywords: "case studies experience work engagements",
  },
  {
    title: "Fee Structures",
    path: "/fees",
    group: "Pages",
    summary: "Flat, subscription, phased, capped, portfolio, and success-based fee options.",
    keywords: "pricing cost billing alternative fee arrangement afa",
  },
];

export const searchIndex: SearchEntry[] = [
  ...servicePages.map((page) => ({
    title: page.title,
    path: page.path,
    group: "Services" as const,
    summary: page.intro,
    keywords: [
      page.headline,
      page.level,
      page.navLabel,
      ...page.services.map((s) => `${s.title} ${s.description}`),
      ...page.outcomes,
    ].join(" "),
  })),
  ...practiceAreaPages.map((area) => ({
    title: area.title,
    path: area.slug,
    group: "Service Areas" as const,
    summary: area.intro,
    keywords: [area.headline, ...area.services.map((s) => s.title)].join(" "),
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
    group: "Representative Matters" as const,
    summary: matter.summary,
    keywords: [matter.category, matter.client, matter.challenge, ...matter.outcomes].join(" "),
  })),
  ...feeStructures.map((fee) => ({
    title: fee.name,
    path: "/fees",
    group: "Fees" as const,
    summary: fee.tagline,
    keywords: [fee.bestFor, fee.howItWorks, ...fee.includes].join(" "),
  })),
  ...staticPages,
];

export const searchGroupOrder: SearchGroup[] = [
  "Services",
  "Pages",
  "Service Areas",
  "AI Tools",
  "Representative Matters",
  "Fees",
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
