export type DraftDocType = {
  id: string;
  label: string;
  description: string;
  category: "Contract" | "Policy" | "Governance";
};

export const draftDocTypes: DraftDocType[] = [
  {
    id: "msa",
    label: "Master Services Agreement",
    description: "Framework terms for recurring services with SOWs underneath.",
    category: "Contract",
  },
  {
    id: "saas",
    label: "SaaS Subscription Agreement",
    description: "Hosted software terms covering availability, data, and IP.",
    category: "Contract",
  },
  {
    id: "dpa",
    label: "Data Processing Agreement",
    description: "Controller/processor terms, sub-processors, and transfer mechanisms.",
    category: "Contract",
  },
  {
    id: "nda",
    label: "Mutual Non-Disclosure Agreement",
    description: "Two-way confidentiality for diligence or vendor evaluation.",
    category: "Contract",
  },
  {
    id: "ai-vendor-addendum",
    label: "AI Vendor Addendum",
    description: "Model training restrictions, output ownership, and evaluation rights.",
    category: "Contract",
  },
  {
    id: "ip-assignment",
    label: "IP Assignment & Work Product Agreement",
    description: "Assignment, moral rights waiver, and background IP carve-outs.",
    category: "Contract",
  },
  {
    id: "ai-acceptable-use",
    label: "AI Acceptable Use Policy",
    description: "Rules for employee use of generative AI tools.",
    category: "Policy",
  },
  {
    id: "data-retention",
    label: "Data Retention & Deletion Schedule",
    description: "Retention periods by category with legal hold rules.",
    category: "Policy",
  },
  {
    id: "incident-response",
    label: "Data Incident Response Plan",
    description: "Detection, triage, escalation, and notification workflow.",
    category: "Policy",
  },
  {
    id: "ai-governance-charter",
    label: "AI Governance Committee Charter",
    description: "Mandate, membership, decision rights, and reporting lines.",
    category: "Governance",
  },
  {
    id: "model-risk-standard",
    label: "Model Risk Management Standard",
    description: "Risk tiering, validation gates, and monitoring obligations.",
    category: "Governance",
  },
  {
    id: "vendor-diligence-standard",
    label: "Vendor Diligence Standard",
    description: "Diligence criteria, approval thresholds, and reassessment cadence.",
    category: "Governance",
  },
];

export type Precedent = {
  id: string;
  name: string;
  docTypes: string[];
  jurisdiction: string;
  posture: "Balanced" | "Customer-favorable" | "Vendor-favorable" | "Regulator-facing";
  description: string;
};

/** Firm precedent library — vetted baselines the assistant works from. */
export const precedentLibrary: Precedent[] = [
  {
    id: "vc-msa-2024",
    name: "VC-MSA-2024 · Enterprise services baseline",
    docTypes: ["msa", "saas", "ip-assignment"],
    jurisdiction: "US (Delaware law)",
    posture: "Balanced",
    description:
      "Firm-approved enterprise services baseline with mutual indemnities, capped liability at 12 months' fees, and a services-side IP allocation.",
  },
  {
    id: "vc-saas-cust",
    name: "VC-SAAS-CUST · Customer-side subscription",
    docTypes: ["saas", "ai-vendor-addendum", "msa"],
    jurisdiction: "US / multi-state",
    posture: "Customer-favorable",
    description:
      "Buy-side subscription baseline with uptime credits, security addendum by reference, audit rights, and exit assistance obligations.",
  },
  {
    id: "vc-dpa-eu",
    name: "VC-DPA-EU · GDPR processor terms",
    docTypes: ["dpa", "saas", "ai-vendor-addendum"],
    jurisdiction: "EU / UK",
    posture: "Regulator-facing",
    description:
      "Article 28 processor terms with SCC module selection, sub-processor change notice, TIA hooks, and deletion-on-termination.",
  },
  {
    id: "vc-nda-mutual",
    name: "VC-NDA-MUTUAL · Two-way confidentiality",
    docTypes: ["nda"],
    jurisdiction: "US (Delaware law)",
    posture: "Balanced",
    description:
      "Short-form mutual NDA with 3-year term, residuals excluded, and a carve-out prohibiting model training on disclosed material.",
  },
  {
    id: "vc-ai-addendum",
    name: "VC-AI-ADDENDUM · AI supplier terms",
    docTypes: ["ai-vendor-addendum", "saas", "msa"],
    jurisdiction: "US / EU",
    posture: "Customer-favorable",
    description:
      "No-training-on-customer-data commitment, output ownership and indemnity, evaluation and red-team rights, incident and drift notification.",
  },
  {
    id: "vc-pol-aiuse",
    name: "VC-POL-AIUSE · Acceptable use baseline",
    docTypes: ["ai-acceptable-use", "model-risk-standard"],
    jurisdiction: "Global (internal)",
    posture: "Balanced",
    description:
      "Tiered permitted-use matrix, prohibited inputs, human-review requirements for external-facing output, and shadow-AI reporting.",
  },
  {
    id: "vc-pol-retention",
    name: "VC-POL-RETENTION · Retention & deletion",
    docTypes: ["data-retention", "incident-response"],
    jurisdiction: "US / EU",
    posture: "Regulator-facing",
    description:
      "Category-based retention grid, legal hold override, backup expiry reconciliation, and deletion attestation records.",
  },
  {
    id: "vc-gov-charter",
    name: "VC-GOV-CHARTER · Governance committee",
    docTypes: ["ai-governance-charter", "model-risk-standard", "vendor-diligence-standard"],
    jurisdiction: "Global (internal)",
    posture: "Balanced",
    description:
      "NIST AI RMF-aligned charter with risk-tier gates, escalation thresholds, quarterly reporting, and documented decision rights.",
  },
  {
    id: "vc-gov-vendor",
    name: "VC-GOV-VENDOR · Vendor diligence standard",
    docTypes: ["vendor-diligence-standard", "ai-vendor-addendum"],
    jurisdiction: "US / EU",
    posture: "Regulator-facing",
    description:
      "Diligence questionnaire mapping, approval thresholds by risk tier, contractual must-haves, and annual reassessment triggers.",
  },
];

export type ClauseStandard = {
  id: string;
  label: string;
  standard: string;
  fallback: string;
  appliesTo: string[];
};

/** Pre-approved clause positions, with the firm's fallback for each. */
export const clauseStandards: ClauseStandard[] = [
  {
    id: "liability",
    label: "Limitation of liability",
    standard: "Cap at 12 months' fees; carve-outs for confidentiality, IP infringement, and data breach.",
    fallback: "Super-cap of 3x fees for data breach where a hard carve-out is refused.",
    appliesTo: ["msa", "saas", "dpa", "ai-vendor-addendum", "ip-assignment"],
  },
  {
    id: "ip-ownership",
    label: "IP ownership & work product",
    standard: "Customer owns deliverables; supplier retains pre-existing and generic tooling under a license-back.",
    fallback: "Perpetual, irrevocable, worldwide license to customer where assignment is refused.",
    appliesTo: ["msa", "saas", "ip-assignment", "ai-vendor-addendum"],
  },
  {
    id: "training-restriction",
    label: "No training on customer data",
    standard: "Supplier may not train, fine-tune, or evaluate models on customer data or outputs.",
    fallback: "Training permitted only on de-identified aggregate telemetry with opt-out and notice.",
    appliesTo: ["saas", "dpa", "ai-vendor-addendum", "nda", "ai-acceptable-use"],
  },
  {
    id: "output-indemnity",
    label: "AI output & IP indemnity",
    standard: "Supplier indemnifies for third-party IP claims arising from model outputs; no cap.",
    fallback: "Indemnity capped at the liability super-cap with defense-and-settlement control.",
    appliesTo: ["saas", "ai-vendor-addendum", "msa"],
  },
  {
    id: "data-processing",
    label: "Data processing & transfers",
    standard: "Article 28 terms incorporated; SCCs where transfers occur; sub-processor change notice of 30 days.",
    fallback: "15-day notice with a termination right where 30 days is refused.",
    appliesTo: ["dpa", "saas", "ai-vendor-addendum", "data-retention"],
  },
  {
    id: "security",
    label: "Security & incident notification",
    standard: "Documented security program; notification without undue delay and in no event beyond 48 hours.",
    fallback: "72 hours where the supplier's program is externally certified.",
    appliesTo: ["msa", "saas", "dpa", "incident-response", "ai-vendor-addendum"],
  },
  {
    id: "audit",
    label: "Audit & assurance",
    standard: "Annual audit right, satisfiable by current SOC 2 Type II or ISO 27001 report plus a questionnaire.",
    fallback: "Report-only assurance with a for-cause on-site right after an incident.",
    appliesTo: ["msa", "saas", "dpa", "vendor-diligence-standard"],
  },
  {
    id: "human-oversight",
    label: "Human oversight & review gates",
    standard: "Named accountable owner and documented human review before any external-facing or consequential output.",
    fallback: "Sampling-based review with escalation thresholds for lower-risk tiers.",
    appliesTo: [
      "ai-acceptable-use",
      "ai-governance-charter",
      "model-risk-standard",
      "vendor-diligence-standard",
    ],
  },
  {
    id: "monitoring",
    label: "Monitoring, logging & drift",
    standard: "Logging of inputs, outputs, and overrides; periodic performance and drift evaluation with documented results.",
    fallback: "Quarterly evaluation for low-risk systems with event-driven review on material change.",
    appliesTo: ["model-risk-standard", "ai-governance-charter", "saas", "ai-vendor-addendum"],
  },
  {
    id: "retention",
    label: "Retention & deletion",
    standard: "Category-based retention schedule with deletion on termination and written attestation.",
    fallback: "Backup expiry cycle documented where immediate deletion is technically infeasible.",
    appliesTo: ["dpa", "data-retention", "incident-response", "saas"],
  },
  {
    id: "termination",
    label: "Term, termination & exit",
    standard: "Termination for convenience on 30 days' notice plus transition assistance at then-current rates.",
    fallback: "Termination for cause only, with a 90-day wind-down and data export obligation.",
    appliesTo: ["msa", "saas", "ai-vendor-addendum", "vendor-diligence-standard"],
  },
  {
    id: "governing-law",
    label: "Governing law & dispute resolution",
    standard: "Delaware law; exclusive jurisdiction in Delaware courts; jury trial waiver.",
    fallback: "Neutral-seat arbitration where the counterparty is non-US.",
    appliesTo: ["msa", "saas", "nda", "dpa", "ip-assignment", "ai-vendor-addendum"],
  },
];

export const draftStandards = [
  "NIST AI Risk Management Framework (AI RMF 1.0)",
  "ISO/IEC 42001 (AI management systems)",
  "EU AI Act",
  "GDPR",
  "UK GDPR / Data Protection Act 2018",
  "US state privacy laws",
  "HIPAA",
  "SOC 2 / ISO 27001 control expectations",
  "Sector regulator guidance (financial services)",
];

export const riskPostures = ["Conservative", "Balanced", "Commercially aggressive"] as const;

export const reviewerRoles = [
  "General Counsel",
  "Commercial Counsel",
  "Privacy Counsel / DPO",
  "IP Counsel",
  "AI Governance Lead",
  "Outside Counsel",
];

export function precedentsFor(docTypeId: string) {
  return precedentLibrary.filter((precedent) => precedent.docTypes.includes(docTypeId));
}

export function clausesFor(docTypeId: string) {
  return clauseStandards.filter((clause) => clause.appliesTo.includes(docTypeId));
}
