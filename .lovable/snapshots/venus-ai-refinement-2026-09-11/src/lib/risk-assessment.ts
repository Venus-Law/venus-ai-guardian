export type RiskOption = {
  value: string;
  label: string;
  /** 0 = strongest control, 3 = weakest. */
  score: 0 | 1 | 2 | 3;
};

export type RiskQuestion = {
  id: string;
  section: string;
  question: string;
  help?: string;
  options: RiskOption[];
};

const maturityOptions = (
  best: string,
  good: string,
  partial: string,
  none: string,
): RiskOption[] => [
  { value: "best", label: best, score: 0 },
  { value: "good", label: good, score: 1 },
  { value: "partial", label: partial, score: 2 },
  { value: "none", label: none, score: 3 },
];

export const riskSections = [
  "Governance & accountability",
  "Inventory & intake",
  "Data & privacy",
  "Vendors & contracts",
  "Testing & monitoring",
  "People & transparency",
] as const;

export const riskQuestions: RiskQuestion[] = [
  {
    id: "ownership",
    section: "Governance & accountability",
    question: "Who owns AI governance in your organization?",
    help: "Named accountability is the single strongest predictor of a program that holds up under scrutiny.",
    options: maturityOptions(
      "A named executive owner with a cross-functional committee",
      "A named owner, but no formal committee (for solo practitioners, choose this option if you decide which AI tools to use when performing work for clients)",
      "Shared informally across legal, IT, and security",
      "No one owns it yet",
    ),
  },
  {
    id: "policy",
    section: "Governance & accountability",
    question: "Do you have a written AI policy that employees have acknowledged?",
    options: [
      ...maturityOptions(
        "Yes — published, acknowledged, and reviewed at least annually",
        "Yes — published, but not acknowledged or reviewed",
        "Draft or informal guidance only",
        "No written policy",
      ),
      { value: "no-employees", label: "I do not have other employees or contractors", score: 0 },
    ],
  },
  {
    id: "inventory",
    section: "Inventory & intake",
    question: "Do you maintain an inventory of AI systems in use?",
    options: [
      ...maturityOptions(
        "Yes — a maintained inventory with owners and risk tiers",
        "Yes — a list, but incomplete or stale",
        "Partial visibility from procurement or IT records",
        "No inventory",
      ),
      {
        value: "sole-practitioner-inventory",
        label:
          "Yes, as a sole practitioner, I have a list of the tools I use and the relevant risk tier of each.",
        score: 0,
      },
    ],
  },
  {
    id: "intake",
    section: "Inventory & intake",
    question: "Is there a required intake and approval step before a new AI use goes live?",
    options: [
      ...maturityOptions(
        "Yes — mandatory intake with documented risk tiering and sign-off",
        "Yes — intake exists but approval is inconsistent",
        "Only for large purchases",
        "No intake process",
      ),
      {
        value: "sole-practitioner-due-diligence",
        label:
          "Yes, I conduct my own due diligence before I use new AI for professional purposes.",
        score: 1,
      },
    ],
  },
  {
    id: "shadow-ai",
    section: "Inventory & intake",
    question: "How well do you control unapproved (\u201cshadow\u201d) AI tool use?",
    options: [
      ...maturityOptions(
        "Approved-tool list plus technical controls and monitoring",
        "Approved-tool list with periodic checks",
        "Guidance only, no enforcement",
        "Unknown — I and/or my employees use whatever tools may be needed",
      ),
      {
        value: "sole-practitioner-approved-tools",
        label:
          "As a sole practitioner, I only use tools approved by my clients or those for which I have enterprise or business terms in place that restrict how data may be collected or processed by third parties.",
        score: 0,
      },
    ],
  },
  {
    id: "training-data",
    section: "Data & privacy",
    question: "Do you know what data is sent to, or used to train, your AI systems?",
    options: maturityOptions(
      "Yes, any data sent or used to AI systems is documented",
      "Data is documented when sent to or used by major systems only",
      "I assume this is documented throughout my organization, but this needs to be verified",
      "No, I'm not sure",
    ),
  },
  {
    id: "privacy-assessment",
    section: "Data & privacy",
    question: "Do you complete privacy or algorithmic impact assessments for higher-risk uses?",
    options: maturityOptions(
      "Yes — DPIAs/AIAs completed, reviewed, and retained",
      "Yes — for some uses",
      "Ad hoc, undocumented review",
      "No assessments",
    ),
  },
  {
    id: "retention",
    section: "Data & privacy",
    question: "Are AI prompts, outputs, and logs covered by your retention schedule?",
    options: maturityOptions(
      "Yes — defined retention with enforced deletion",
      "Yes — defined, but enforcement is manual",
      "Under discussion",
      "No — logs are retained indefinitely or unknown",
    ),
  },
  {
    id: "vendor-diligence",
    section: "Vendors & contracts",
    question: "How do you conduct due diligence on AI vendors before onboarding?",
    options: maturityOptions(
      "Standard AI questionnaire plus security and legal review",
      "Security review with some AI-specific questions",
      "Standard vendor review only",
      "No structured diligence",
    ),
  },
  {
    id: "contract-terms",
    section: "Vendors & contracts",
    question: "Do your contracts address AI training rights, IP ownership, and indemnities?",
    options: maturityOptions(
      "Yes — standard AI terms in a negotiated fallback playbook",
      "Yes — negotiated case by case",
      "Only in some contracts",
      "Not addressed/unsure",
    ),
  },
  {
    id: "evaluation",
    section: "Testing & monitoring",
    question: "Do you test AI systems for accuracy, bias, and misuse before deployment?",
    options: maturityOptions(
      "Yes — documented pre-deployment evaluation with acceptance criteria",
       "Yes — informal testing by the business owner (or me, as a sole practitioner)",
       "I/we rely on vendor-provided claims",
       "No testing or checking of vendor-provided information",
    ),
  },
  {
    id: "monitoring",
    section: "Testing & monitoring",
    question: "Is there ongoing monitoring after deployment?",
    options: maturityOptions(
      "Yes — metrics, drift checks, and periodic re-review",
      "Yes — incident-driven review only",
      "Occasional spot checks",
      "No monitoring",
    ),
  },
  {
    id: "incident",
    section: "Testing & monitoring",
    question: "Do you have an escalation path for AI incidents and complaints?",
    options: maturityOptions(
      "Yes — documented path tied to the incident response plan and tested",
      "Yes — documented but untested",
      "Informal escalation to legal or IT",
      "No path/under consideration",
    ),
  },
  {
    id: "human-review",
    section: "People & transparency",
    question: "Is human review required where AI affects people (hiring, credit, pricing, care)?",
    options: maturityOptions(
      "Yes — required, documented, and audited",
      "Yes — required by policy but not audited",
      "Expected but not required",
      "Not addressed, or no such uses identified",
    ),
  },
  {
    id: "disclosure",
    section: "People & transparency",
    question: "Do you disclose AI use to customers, employees, or regulators where required?",
    options: maturityOptions(
      "Yes — disclosures mapped to applicable laws and kept current",
      "Yes — general disclosures in place",
      "Under review",
      "No disclosures",
    ),
  },
  {
    id: "training",
    section: "People & transparency",
    question: "Have employees been trained on approved AI use and its limits?",
    options: maturityOptions(
      "Yes — role-specific training with completion tracking",
      "Yes — general training for all staff",
      "One-off communications",
      "No training",
    ),
  },
];

export type RiskAnswers = Record<string, string>;

export type RiskScore = {
  total: number;
  max: number;
  percent: number;
  tier: "Low" | "Moderate" | "Elevated" | "High";
  sections: { section: string; percent: number; gaps: string[] }[];
};

export function scoreAssessment(answers: RiskAnswers): RiskScore {
  let total = 0;
  const max = riskQuestions.length * 3;
  const bySection = new Map<string, { score: number; count: number; gaps: string[] }>();

  for (const question of riskQuestions) {
    const answer = answers[question.id];
    const option = question.options.find((item) => item.value === answer);
    const score = option?.score ?? 3;
    total += score;

    const bucket = bySection.get(question.section) ?? { score: 0, count: 0, gaps: [] };
    bucket.score += score;
    bucket.count += 1;
    if (score >= 2) bucket.gaps.push(question.question);
    bySection.set(question.section, bucket);
  }

  const percent = Math.round((total / max) * 100);
  const tier: RiskScore["tier"] =
    percent < 20 ? "Low" : percent < 40 ? "Moderate" : percent < 65 ? "Elevated" : "High";

  return {
    total,
    max,
    percent,
    tier,
    sections: [...bySection.entries()].map(([section, bucket]) => ({
      section,
      percent: Math.round((bucket.score / (bucket.count * 3)) * 100),
      gaps: bucket.gaps,
    })),
  };
}

export type RiskProfile = {
  organization: string;
  industry: string;
  jurisdictions: string;
  answers: RiskAnswers;
};
