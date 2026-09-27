/**
 * Regulated-industry landing pages. Add a new entry here to publish a new
 * /industries/<slug> page; the route, index, and sitemap read from this list.
 */
export type Industry = {
  slug: string;
  name: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  context: string[];
  topics: { title: string; description: string }[];
  shieldAngle: string;
};

export const industries: Industry[] = [
  {
    slug: "financial-services",
    name: "Financial Services",
    h1: "AI Governance & Implementation for Financial Services",
    metaTitle: "AI Governance for Financial Services | Venus AI",
    metaDescription:
      "AI strategy, implementation, and governance for financial services: sensitive data, AI agents, transaction risk, vendor oversight, human approvals, and audit trails.",
    intro:
      "Financial institutions are under pressure to use AI and under scrutiny for how they use it. We help organizations build AI governance programs aligned with their regulatory and operational requirements, then put AI into production inside those guardrails.",
    context: [
      "Financial services runs on sensitive data, documented decisions, and accountability that has to survive an exam or an audit.",
      "As AI moves from summarizing information to initiating actions, the questions change. Who authorized this? What data did it use? Could it have moved money, changed a record, or contacted a customer without review?",
      "We help teams answer those questions before deployment, not after an incident.",
    ],
    topics: [
      { title: "Sensitive financial data", description: "Clear rules for what customer and account data AI systems can access, retain, and share." },
      { title: "AI agents and automated workflows", description: "Defined permissions and boundaries for agents operating in onboarding, servicing, operations, and back-office work." },
      { title: "Transaction risk", description: "Thresholds and controls for any AI-initiated action that can move funds or change financial records." },
      { title: "Model and vendor governance", description: "Structured review of third-party models and AI vendors, with contract terms and ongoing monitoring." },
      { title: "Human approvals", description: "Approval paths sized to risk, so routine work moves and consequential decisions get a human." },
      { title: "Audit trails", description: "Records of what the system did, why, and who approved it, available when someone asks." },
      { title: "Privacy", description: "Data handling aligned with your privacy obligations and customer commitments." },
      { title: "Accountability", description: "Named owners for every AI system and a clear escalation path when something goes wrong." },
    ],
    shieldAngle:
      "Transaction-heavy workflows are one of the clearest cases for action-level controls. Venus Shield, preparing to enter alpha testing, is designed to evaluate an agent's requested action against permissions, policy, and risk before it executes.",
  },
  {
    slug: "healthcare",
    name: "Healthcare",
    h1: "AI Governance & Implementation for Healthcare",
    metaTitle: "AI Governance for Healthcare | Venus AI",
    metaDescription:
      "AI strategy, implementation, and governance for healthcare organizations: sensitive health information, vendor review, workforce AI use, human oversight, and auditability.",
    intro:
      "Healthcare organizations see real value in AI and carry real obligations around patient data and patient safety. We help teams build AI governance programs aligned with their regulatory and operational requirements, and implement AI where it clearly belongs.",
    context: [
      "Most healthcare AI risk does not come from a single model. It comes from dozens of tools adopted by different teams, with different data, and no shared view of who approved what.",
      "Clinical and non-clinical uses carry very different stakes. Good governance treats them differently, so scheduling and documentation tools can move quickly while anything touching care gets appropriate review.",
      "Our work is practical: an inventory, a risk model, clear policies, and oversight that fits how your teams actually work.",
    ],
    topics: [
      { title: "Sensitive health information", description: "Rules for what protected and sensitive data AI tools may access, and where it may go." },
      { title: "Privacy and data handling", description: "Data flows mapped and controlled across vendors, integrations, and internal systems." },
      { title: "AI vendor review", description: "Diligence on AI vendors covering data use, security, model behavior, and contract terms." },
      { title: "Workforce AI use", description: "Acceptable-use guidance staff can follow, and approved tools so they do not improvise." },
      { title: "Clinical vs non-clinical AI", description: "A risk classification that separates administrative efficiency from anything that informs care." },
      { title: "Human oversight", description: "Defined review points where clinicians and operators stay accountable for outcomes." },
      { title: "AI agents", description: "Boundaries for agents that schedule, message, or update records on behalf of staff or patients." },
      { title: "Auditability", description: "Documentation and logs that show how AI was used and who reviewed it." },
    ],
    shieldAngle:
      "As agents begin to message patients, update records, or trigger workflows, organizations need control at the moment of action. Venus Shield, preparing to enter alpha testing, is designed to apply organizational policy and human-approval rules before those actions execute.",
  },
];

export const getIndustry = (slug: string) => industries.find((i) => i.slug === slug);
