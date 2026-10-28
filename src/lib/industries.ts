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
  audience: string;
  deliverables: string[];
  participation: string;
  nextSteps: string;
  /** Optional scope note shown prominently (e.g. not legal advice). */
  scopeNote?: string;
};

const commonNext =
  "Start with a short conversation with a founder. If there is a fit, we agree scope, deliverables, and participants in a written statement of work before any work begins.";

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
    audience:
      "Mid-market banks, credit unions, lenders, wealth, payments, and insurance organizations, and the operations, risk, compliance, and technology leaders inside them.",
    deliverables: [
      "AI use-case inventory and risk tiering",
      "Vendor and model due-diligence questionnaire",
      "AI governance policy set and approval workflow",
      "Workflow designs with human-approval thresholds",
      "Implementation plan for a prioritized pilot",
    ],
    participation:
      "An executive sponsor, a business owner for each prioritized workflow, and input from risk, compliance, security, and technology at defined checkpoints.",
    nextSteps: commonNext,
  },
  {
    slug: "healthcare",
    name: "Healthcare",
    h1: "AI Governance & Implementation for Healthcare",
    metaTitle: "AI Governance for Healthcare | Venus AI",
    metaDescription:
      "AI strategy, implementation, and governance for healthcare organizations: sensitive health information, vendor review, workforce AI use, human oversight, and auditability.",
    intro:
      "Healthcare organizations see real value in AI and carry real obligations around patient data and patient safety. We help teams build healthcare AI governance programs aligned with their regulatory and operational requirements, and implement AI where it clearly belongs.",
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
    audience:
      "Mid-market providers, payers, and health-technology organizations, and the operations, privacy, compliance, clinical, and technology leaders inside them.",
    deliverables: [
      "AI use-case inventory and risk tiering",
      "Vendor and model due-diligence questionnaire",
      "AI governance policy set and approval workflow",
      "Clinical vs non-clinical AI classification and review points",
      "Implementation plan for a prioritized pilot",
    ],
    participation:
      "An executive sponsor, a business owner for each prioritized workflow, and input from privacy, compliance, security, clinical leadership, and technology at defined checkpoints.",
    nextSteps: commonNext,
  },
  {
    slug: "legal-services",
    name: "Legal Services",
    h1: "AI Strategy, Implementation & Governance for Legal Services",
    metaTitle: "AI Consulting for Law Firms & Legal Departments | Venus AI",
    metaDescription:
      "AI strategy, implementation, and governance consulting for law firms, legal departments, and legal operations teams: drafting and review workflows, vendor evaluation, knowledge management, and legal ops automation.",
    intro:
      "Legal teams handle confidential and privileged information under strict professional obligations. We help law firms, legal departments, and legal operations teams adopt AI in ways that protect confidentiality, keep access controlled, and keep qualified people accountable for the work.",
    context: [
      "Legal work is a strong fit for AI in drafting, review, research support, knowledge retrieval, and intake. It is also an environment where a careless tool choice can expose privileged material.",
      "We focus on the operating model around AI: which tools are approved, what information they may receive, who reviews output, and how use is recorded.",
      "Every workflow we design keeps a qualified human reviewer responsible for legal judgment and final work product.",
    ],
    topics: [
      { title: "AI strategy and adoption", description: "A prioritized plan for where AI belongs in your legal function and how to roll it out." },
      { title: "Contract drafting and review workflows", description: "Structured workflows that pair AI assistance with clear review and approval by qualified people." },
      { title: "Vendor evaluation and procurement", description: "Questions, criteria, and contract considerations for legal AI vendors, including data handling and confidentiality." },
      { title: "Privacy and AI governance operations", description: "Policies, inventories, and review processes that legal and privacy teams can operate day to day." },
      { title: "Knowledge management", description: "Organizing precedents, playbooks, and guidance so approved tools can retrieve them with access controls intact." },
      { title: "Legal operations automation", description: "Intake, triage, matter tracking, and reporting workflows designed with accountability built in." },
      { title: "Confidentiality and access controls", description: "Rules for what confidential and privileged information may enter which systems, and who can see the results." },
      { title: "Qualified human review", description: "Defined review points so AI output is checked by an appropriately qualified person before it is relied on." },
    ],
    shieldAngle:
      "As legal teams experiment with AI agents for intake, document handling, or matter updates, organizations will need controls at the moment of action. Venus Shield is in pre-alpha and preparing for alpha testing; it is designed to check an agent's requested action against permissions and policy before it executes.",
    audience:
      "Law firms, in-house legal departments, and legal operations teams at mid-market organizations, including general counsel, legal operations leaders, knowledge managers, and privacy leads.",
    deliverables: [
      "Legal AI use-case inventory and adoption roadmap",
      "Legal AI vendor evaluation criteria and questionnaire",
      "Acceptable-use, confidentiality, and review policies for AI",
      "Drafting and review workflow designs with human checkpoints",
      "Knowledge and legal-ops automation implementation plan",
    ],
    participation:
      "A sponsoring partner, general counsel, or legal operations leader; practitioners who own each workflow; and IT, security, and knowledge-management input at defined checkpoints.",
    nextSteps: commonNext,
    scopeNote:
      "Venus AI supports legal teams with AI strategy, implementation, and governance consulting. We do not provide legal advice or legal representation, and our work does not create an attorney-client relationship. Legal judgment remains with your qualified lawyers.",
  },
];

export const getIndustry = (slug: string) => industries.find((i) => i.slug === slug);
