export type AiToolCategory =
  | "Contract & Document Review"
  | "Legal Research"
  | "Privacy & Compliance"
  | "AI Governance"
  | "Practice Operations";

export type AiTool = {
  name: string;
  category: AiToolCategory;
  summary: string;
  useCases: string[];
  riskNote: string;
};

export const aiToolCategories: readonly (AiToolCategory | "All")[] = [
  "All",
  "Contract & Document Review",
  "Legal Research",
  "Privacy & Compliance",
  "AI Governance",
  "Practice Operations",
] as const;

export const aiTools: AiTool[] = [
  {
    name: "Clause Intelligence Review",
    category: "Contract & Document Review",
    summary:
      "Model-assisted first-pass review of licensing, SaaS, and data-processing agreements against our internal playbooks.",
    useCases: [
      "Flag non-standard IP assignment and indemnity language",
      "Compare vendor paper to a client-approved fallback position",
      "Summarize obligations across a portfolio of agreements",
    ],
    riskNote: "Human attorney review is required before any redline reaches a counterparty.",
  },
  {
    name: "Precedent & Authority Search",
    category: "Legal Research",
    summary:
      "Retrieval-augmented research across statutes, regulatory guidance, and case law with citation verification.",
    useCases: [
      "Locate on-point authority for trade-secret and trademark disputes",
      "Track regulatory guidance across US state privacy laws",
      "Build issue outlines with verified citations",
    ],
    riskNote: "Every citation is independently confirmed against the primary source before use.",
  },
  {
    name: "Data Map Assistant",
    category: "Privacy & Compliance",
    summary:
      "Structured intake and classification support for building and maintaining records of processing activities.",
    useCases: [
      "Draft Article 30 records from engineering questionnaires",
      "Identify cross-border transfer exposure",
      "Keep data inventories current as systems change",
    ],
    riskNote: "Runs on de-identified system metadata only — never on production personal data.",
  },
  {
    name: "DPIA & Risk Drafting",
    category: "Privacy & Compliance",
    summary:
      "Accelerated first drafts of data protection impact assessments and legitimate interest assessments.",
    useCases: [
      "Frame necessity and proportionality analysis",
      "Surface mitigations from prior comparable assessments",
      "Prepare regulator-ready documentation packages",
    ],
    riskNote: "Assessments are signed only after counsel validates every factual assertion.",
  },
  {
    name: "Model Inventory & Registry",
    category: "AI Governance",
    summary:
      "Tooling to catalogue deployed models, intended uses, training data provenance, and accountable owners.",
    useCases: [
      "Maintain an EU AI Act–aligned system inventory",
      "Track high-risk classification decisions and rationale",
      "Evidence governance during diligence or audit",
    ],
    riskNote: "Registry entries are attested by the client's accountable owner, not generated unattended.",
  },
  {
    name: "Policy & Disclosure Generator",
    category: "AI Governance",
    summary:
      "Drafting support for acceptable use policies, AI disclosures, and internal model deployment standards.",
    useCases: [
      "Stand up an internal AI acceptable use policy",
      "Draft customer-facing AI transparency notices",
      "Align vendor diligence questionnaires to your risk tier",
    ],
    riskNote: "Templates are tailored to your regulatory footprint before adoption.",
  },
  {
    name: "Matter Intake & Triage",
    category: "Practice Operations",
    summary:
      "Structured intake summarization that routes new inquiries to the right practice area with a scoped estimate.",
    useCases: [
      "Summarize inbound inquiries into an issue statement",
      "Suggest an appropriate alternative fee structure",
      "Surface conflicts and jurisdiction questions early",
    ],
    riskNote: "Client confidences stay in our controlled environment; no client data trains third-party models.",
  },
];

export const aiToolPrinciples = [
  {
    title: "Confidentiality first",
    description:
      "Client information is processed only in environments with contractual no-training and retention limits in place.",
  },
  {
    title: "Attorney accountability",
    description:
      "Model output is a draft, never advice. A lawyer reviews, verifies, and owns everything that leaves the firm.",
  },
  {
    title: "Documented governance",
    description:
      "We apply to ourselves the same inventory, risk assessment, and disclosure discipline we counsel clients to adopt.",
  },
];
