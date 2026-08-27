export type VendorOption = {
  value: string;
  label: string;
  /** 0 = safest, 3 = most risk. */
  score: 0 | 1 | 2 | 3;
};

export type VendorQuestion = {
  id: string;
  dimension: string;
  question: string;
  help?: string;
  options: VendorOption[];
};

const maturity = (
  best: string,
  good: string,
  partial: string,
  none: string,
): VendorOption[] => [
  { value: "best", label: best, score: 0 },
  { value: "good", label: good, score: 1 },
  { value: "partial", label: partial, score: 2 },
  { value: "none", label: none, score: 3 },
];

export const vendorDimensions = [
  "Data Security & Privacy",
  "IP & Model Training Rights",
  "Liability & Indemnity",
  "Model Performance & Warranties",
  "Regulatory & Compliance",
  "Governance & Transparency",
] as const;

export const vendorQuestions: VendorQuestion[] = [
  {
    id: "data-storage",
    dimension: "Data Security & Privacy",
    question: "Where are your inputs and outputs stored, and how long are they retained?",
    options: maturity(
      "Customer-controlled region with defined retention and enforced deletion",
      "Vendor-hosted in a named region with documented retention",
      "Vendor-hosted, region unspecified, retention unclear",
      "Unknown — no documentation on storage or retention",
    ),
  },
  {
    id: "encryption",
    dimension: "Data Security & Privacy",
    question:
      "How does the vendor protect data in transit and at rest, and is tenant isolation documented?",
    options: maturity(
      "Encryption in transit and at rest, documented tenant isolation, access logging on",
      "Encryption in transit and at rest; tenant isolation assumed but not documented",
      "Encryption in transit only; no documented access logging",
      "No documented encryption or access controls",
    ),
  },
  {
    id: "training",
    dimension: "IP & Model Training Rights",
    question: "Does the vendor train or fine-tune its models on your data?",
    options: maturity(
      "No — contractually prohibited, opt-in only, with verifiable deletion",
      "No by default, but may use aggregated or anonymized data",
      "Yes by default; opt-out available but not guaranteed",
      "Yes by default, no opt-out, or the terms are silent",
    ),
  },
  {
    id: "ip-output",
    dimension: "IP & Model Training Rights",
    question: "Who owns the outputs, and is there IP indemnity for them?",
    options: maturity(
      "Customer owns outputs; vendor provides IP indemnity covering output infringement",
      "Customer owns outputs; IP indemnity limited or excluded",
      "Shared or licensed outputs; indemnity for third-party claims only",
      "Vendor retains rights; no IP indemnity",
    ),
  },
  {
    id: "liability-cap",
    dimension: "Liability & Indemnity",
    question: "What is the liability cap, and are data-breach carve-outs included?",
    options: maturity(
      "Mutual cap with data-breach, IP, and confidentiality carve-outs",
      "Vendor cap with some carve-outs; super-cap for breaches",
      "Low vendor cap with limited carve-outs",
      "Liability capped at fees with no meaningful carve-outs, or liability disclaimed",
    ),
  },
  {
    id: "indemnity",
    dimension: "Liability & Indemnity",
    question: "What does the vendor's indemnity cover?",
    options: maturity(
      "IP infringement, data breach, and confidentiality breaches",
      "IP infringement only, with standard exclusions",
      "Narrow third-party IP indemnity with capped exposure",
      "No indemnity, or indemnity excludes AI outputs entirely",
    ),
  },
  {
    id: "performance",
    dimension: "Model Performance & Warranties",
    question: "Does the vendor warrant performance, uptime, or output accuracy?",
    options: maturity(
      "Uptime SLA with credits, and accuracy or quality warranties with remedies",
      "Uptime SLA with credits; no accuracy warranty",
      "Best-efforts uptime; no SLA or credits",
      "Performance disclaimed; outputs 'as-is' with all risk on the customer",
    ),
  },
  {
    id: "model-transparency",
    dimension: "Model Performance & Warranties",
    question: "How transparent is the vendor about the underlying model and its limits?",
    options: maturity(
      "Names the model, documents evaluation, hallucination or drift handling, and change notice",
      "Names the model category with some documentation",
      "Model unnamed; limited documentation",
      "Black box; no model or evaluation disclosure",
    ),
  },
  {
    id: "certifications",
    dimension: "Regulatory & Compliance",
    question: "What independent certifications does the vendor hold?",
    options: maturity(
      "SOC 2 Type II and ISO 27001 (and ISO 42001 if AI), current and shared",
      "SOC 2 Type II only, current",
      "Self-attested security; certifications pending or expired",
      "No certifications or independent audit",
    ),
  },
  {
    id: "compliance-law",
    dimension: "Regulatory & Compliance",
    question:
      "Does the contract commit the vendor to comply with applicable law, with a DPA and sub-processor notice?",
    options: maturity(
      "Yes — comply-with-law clause, signed DPA, sub-processor list with change notice",
      "DPA in place; comply-with-law clause general; sub-processor notice on request",
      "DPA template only; sub-processor notice not contractual",
      "No DPA; no comply-with-law commitment; sub-processors undisclosed",
    ),
  },
  {
    id: "human-oversight",
    dimension: "Governance & Transparency",
    question: "Is there human oversight, audit logging, and explainability for the vendor's AI?",
    options: maturity(
      "Human-in-the-loop options, audit logging, and output explainability documented",
      "Audit logging available; human review optional",
      "Limited logging; no explainability",
      "No audit logging, oversight, or explainability",
    ),
  },
  {
    id: "subprocessors",
    dimension: "Governance & Transparency",
    question: "How are sub-processors and material changes disclosed?",
    options: maturity(
      "Public sub-processor list with advance change notice and objection rights",
      "Sub-processor list on request with notice of changes",
      "Sub-processors disclosed periodically without notice",
      "Sub-processors undisclosed; no change notice",
    ),
  },
];

export type VendorAnswers = Record<string, string>;

export type VendorScore = {
  total: number;
  max: number;
  percent: number;
  tier: "Low" | "Moderate" | "Elevated" | "High";
  dimensions: { dimension: string; percent: number; gaps: string[] }[];
};

export function scoreVendorAssessment(answers: VendorAnswers): VendorScore {
  let total = 0;
  const max = vendorQuestions.length * 3;
  const byDimension = new Map<string, { score: number; count: number; gaps: string[] }>();

  for (const question of vendorQuestions) {
    const answer = answers[question.id];
    const option = question.options.find((item) => item.value === answer);
    const score = option?.score ?? 3;
    total += score;

    const bucket = byDimension.get(question.dimension) ?? { score: 0, count: 0, gaps: [] };
    bucket.score += score;
    bucket.count += 1;
    if (score >= 2) bucket.gaps.push(question.question);
    byDimension.set(question.dimension, bucket);
  }

  const percent = Math.round((total / max) * 100);
  const tier: VendorScore["tier"] =
    percent < 20 ? "Low" : percent < 40 ? "Moderate" : percent < 65 ? "Elevated" : "High";

  return {
    total,
    max,
    percent,
    tier,
    dimensions: [...byDimension.entries()].map(([dimension, bucket]) => ({
      dimension,
      percent: Math.round((bucket.score / (bucket.count * 3)) * 100),
      gaps: bucket.gaps,
    })),
  };
}

export type VendorProfile = {
  vendor: string;
  product: string;
  useCase: string;
  dataTypes: string;
  answers: VendorAnswers;
};
