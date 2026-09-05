export type PolicyDocType = {
  id: string;
  label: string;
  description: string;
};

export const policyDocTypes: PolicyDocType[] = [
  {
    id: "ai-acceptable-use",
    label: "AI Acceptable Use Policy",
    description: "Rules for how employees may use generative AI tools at work.",
  },
  {
    id: "ai-governance-framework",
    label: "AI Governance Framework",
    description: "Roles, intake, risk tiering, review gates, and monitoring for AI systems.",
  },
  {
    id: "ai-vendor-standard",
    label: "AI Vendor Diligence Standard",
    description: "Diligence questions, contract terms, and approval criteria for AI vendors.",
  },
  {
    id: "privacy-policy",
    label: "External Privacy Notice",
    description: "A public-facing notice describing collection, use, sharing, and rights.",
  },
  {
    id: "internal-privacy-policy",
    label: "Internal Data Protection Policy",
    description: "How staff handle personal data across its lifecycle.",
  },
  {
    id: "data-retention",
    label: "Data Retention & Deletion Schedule",
    description: "Retention periods by data category with deletion and legal hold rules.",
  },
  {
    id: "incident-response",
    label: "Data Incident Response Plan",
    description: "Detection, triage, escalation, notification, and post-incident review.",
  },
  {
    id: "dsar-procedure",
    label: "Data Subject Rights Procedure",
    description: "Intake, verification, fulfillment, and recordkeeping for rights requests.",
  },
];

export const policyStandards = [
  "NIST AI Risk Management Framework (AI RMF 1.0)",
  "ISO/IEC 42001 (AI management systems)",
  "EU AI Act",
  "Colorado AI Act (SB 24-205)",
  "GDPR",
  "UK GDPR / Data Protection Act 2018",
  "US state privacy laws",
  "Other US state privacy laws (VA, CO, CT, TX)",
  "HIPAA",
  "GLBA",
  "ISO/IEC 27001",
  "SOC 2 (Trust Services Criteria)",
  "NIST Privacy Framework",
  "FTC Section 5 / unfair & deceptive practices",
  "State breach notification laws",
];

export const orgSizes = [
  "Under 50 employees",
  "50–250 employees",
  "250–1,000 employees",
  "1,000–5,000 employees",
  "Over 5,000 employees",
];

export const riskPostures = [
  "Conservative — restrict first, expand slowly",
  "Balanced — enable with guardrails",
  "Enabling — move fast with monitoring",
];

export const dataTypeOptions = [
  "Customer personal data",
  "Employee/HR data",
  "Health data",
  "Financial or payment data",
  "Children's data",
  "Biometric data",
  "Trade secrets / source code",
  "Third-party confidential information",
];

export type PolicyDraftInput = {
  docType: string;
  organization: string;
  industry: string;
  jurisdictions: string;
  orgSize: string;
  riskPosture: string;
  standards: string[];
  dataTypes: string[];
  aiUseCases: string;
  notes: string;
};
