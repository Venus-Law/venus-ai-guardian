export type Matter = {
  slug: string;
  category: string;
  title: string;
  summary: string;
  client: string;
  practiceArea: { label: string; to: "/services/strategy" | "/services/implementation" | "/services/governance" | "/services/tools" };
  metaTitle: string;
  metaDescription: string;
  challenge: string;
  approach: { title: string; description: string }[];
  outcomes: string[];
  facts: { label: string; value: string }[];
};

export const matters: Matter[] = [
  {
    slug: "ai-opportunity-roadmap",
    category: "AI Strategy",
    title: "AI Opportunity Roadmap",
    summary: "An illustrative roadmap for a growing company moving from scattered experiments to a prioritized AI portfolio.",
    client: "Illustrative growth-stage company",
    practiceArea: { label: "AI Strategy", to: "/services/strategy" },
    metaTitle: "AI Opportunity Roadmap | Illustrative Engagement | Venus AI",
    metaDescription: "An illustrative Venus AI engagement showing how opportunities become a sequenced AI roadmap and business case.",
    challenge: "Teams were experimenting independently, leadership could not compare opportunities, and no shared measures connected AI investment to operating performance.",
    approach: [
      { title: "Map the work", description: "Identify high-friction decisions, repetitive workflows, and the data available to improve them." },
      { title: "Prioritize opportunities", description: "Score candidate use cases for value, feasibility, adoption, and risk." },
      { title: "Sequence investment", description: "Turn the strongest opportunities into a staged roadmap with owners, measures, and decision gates." },
    ],
    outcomes: ["Prioritized use-case portfolio", "Defined pilot business cases", "Leadership-ready implementation roadmap"],
    facts: [{ label: "Engagement", value: "Strategy sprint" }, { label: "Scope", value: "Opportunity discovery and roadmap" }, { label: "Stage", value: "Illustrative" }],
  },
  {
    slug: "intelligent-workflow-pilot",
    category: "AI Implementation",
    title: "Intelligent Workflow Pilot",
    summary: "An illustrative build that turns a high-volume manual process into a governed, measurable AI-assisted workflow.",
    client: "Illustrative regulated operations team",
    practiceArea: { label: "AI Implementation", to: "/services/implementation" },
    metaTitle: "Intelligent Workflow Pilot | Illustrative Engagement | Venus AI",
    metaDescription: "An illustrative Venus AI implementation showing workflow design, integration, rollout, and measurement.",
    challenge: "A critical review process relied on email, manual re-entry, and inconsistent escalation, creating delays and limited performance visibility.",
    approach: [
      { title: "Design around the operator", description: "Map the current process, exceptions, approval points, and source systems before selecting technology." },
      { title: "Build and integrate", description: "Create a focused workflow with human review, access controls, and connections to existing operations." },
      { title: "Measure and improve", description: "Track usage, cycle time, exception rates, and quality signals during a controlled rollout." },
    ],
    outcomes: ["Working pilot in the target workflow", "Documented controls and handoffs", "Measurement plan for a scale decision"],
    facts: [{ label: "Engagement", value: "Fixed-scope pilot" }, { label: "Scope", value: "Build, integration, and rollout" }, { label: "Stage", value: "Illustrative" }],
  },
  {
    slug: "enterprise-ai-governance-system",
    category: "AI Governance",
    title: "Enterprise AI Governance System",
    summary: "An illustrative governance system covering inventory, risk classification, approval, oversight, and reporting.",
    client: "Illustrative multi-business organization",
    practiceArea: { label: "AI Governance", to: "/services/governance" },
    metaTitle: "Enterprise AI Governance System | Illustrative Engagement | Venus AI",
    metaDescription: "An illustrative Venus AI governance engagement spanning inventory, risk tiering, controls, and reporting.",
    challenge: "Business units were adopting AI without a common inventory, decision process, or evidence that higher-risk uses received appropriate oversight.",
    approach: [
      { title: "Create visibility", description: "Establish a usable inventory and intake path for existing and proposed AI systems." },
      { title: "Match controls to risk", description: "Define tiers, approval gates, testing expectations, owners, and escalation rules." },
      { title: "Operationalize oversight", description: "Build reporting, review cadence, vendor governance, training, and continuous improvement into operations." },
    ],
    outcomes: ["Shared AI system inventory", "Risk-based approval and review controls", "Executive reporting and accountable ownership"],
    facts: [{ label: "Engagement", value: "Transformation program" }, { label: "Scope", value: "Governance operating system" }, { label: "Stage", value: "Illustrative" }],
  },
];

export const matterCategories = ["All", "AI Strategy", "AI Implementation", "AI Governance"] as const;

export function getMatter(slug: string): Matter | undefined {
  return matters.find((matter) => matter.slug === slug);
}