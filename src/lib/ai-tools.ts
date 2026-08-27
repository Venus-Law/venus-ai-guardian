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
      "Structured intake summarization that routes new inquiries to the right service area with a scoped estimate.",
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

export type PlaybookModule = {
  title: string;
  description: string;
  href: string;
};

export const negotiationPlaybook = {
  name: "AI Contract Negotiation Playbook",
  summary:
    "A structured playbook for negotiating AI vendor and deployment agreements — phased methodology, pre-approved positions, and velocity tactics that keep deals moving without eroding risk posture.",
  href: "https://negotiatorplaybook.base44.app/",
  modules: [
    {
      title: "Overview",
      description: "Executive summary of the playbook's purpose and scope.",
      href: "https://negotiatorplaybook.base44.app/",
    },
    {
      title: "How to Use This Playbook",
      description: "Step-by-step guide for navigating the material during a live negotiation.",
      href: "https://negotiatorplaybook.base44.app/how-to-use",
    },
    {
      title: "7 Phases of Negotiation",
      description: "The complete seven-phase methodology from intake through signature.",
      href: "https://negotiatorplaybook.base44.app/phases",
    },
    {
      title: "Core Positions",
      description: "Seven key term positions, each with a defined flexibility level.",
      href: "https://negotiatorplaybook.base44.app/core-positions",
    },
    {
      title: "Strategic Alignment",
      description: "Five business objectives that drive contract strategy and trade-offs.",
      href: "https://negotiatorplaybook.base44.app/strategic-alignment",
    },
    {
      title: "Redline Friction Guide",
      description: "Six common friction scenarios paired with deal-velocity tactics.",
      href: "https://negotiatorplaybook.base44.app/friction-guide",
    },
    {
      title: "Deal Velocity Checklist",
      description: "A twelve-point readiness checklist to run before papering a deal.",
      href: "https://negotiatorplaybook.base44.app/checklist",
    },
    {
      title: "Middle Ground Positions",
      description: "Five pre-approved compromise positions for faster convergence.",
      href: "https://negotiatorplaybook.base44.app/middle-ground",
    },
    {
      title: "Co-Pilot vs. Agent",
      description: "How co-pilot and agentic AI deployments change the contracting analysis.",
      href: "https://negotiatorplaybook.base44.app/copilot-agent",
    },
    {
      title: "Universal Framework",
      description: "Deep dive on the UMSA, data processing exhibit, and security exhibit.",
      href: "https://negotiatorplaybook.base44.app/framework",
    },
    {
      title: "ROI & Time Savings",
      description: "Quantified time and cost savings from standardized AI contracting.",
      href: "https://negotiatorplaybook.base44.app/roi",
    },
    {
      title: "Glossary",
      description: "Eleven key AI contract terms defined in plain language.",
      href: "https://negotiatorplaybook.base44.app/glossary",
    },
  ] satisfies PlaybookModule[],
};

export type DevNotifierFeature = {
  title: string;
  description: string;
};

export const legalDevNotifier = {
  name: "Legal Development Notification Tool",
  summary:
    "A monitoring and alerting tool that tracks regulatory, statutory, and case-law developments across intellectual property, data privacy, and AI governance — and pushes curated, practice-area-specific notifications so nothing material slips past counsel.",
  href: "https://sentry-5nenck97a-micah-s-playground.vercel.app/",
  features: [
    {
      title: "Targeted monitoring",
      description:
        "Tracks US state privacy laws, EU AI Act milestones, copyright/AI rulings, and agency guidance on a configurable watchlist.",
    },
    {
      title: "Practice-area routing",
      description:
        "Routes each development to IP, data privacy, or AI governance counsel based on its subject matter and jurisdiction.",
    },
    {
      title: "Plain-language digests",
      description:
        "Summarizes each development into what changed, who it affects, and the action window — with a link to the primary source.",
    },
    {
      title: "Matter-level alerts",
      description:
        "Flags developments that touch open client matters so the responsible attorney can assess exposure in days, not quarters.",
    },
    {
      title: "Audit-ready log",
      description:
        "Keeps a timestamped record of every notification sent, so we can show clients and regulators that monitoring was in place.",
    },
    {
      title: "Attorney review before action",
      description:
        "Alerts are advisory. A lawyer confirms scope and applicability before any client communication goes out.",
    },
  ] satisfies DevNotifierFeature[],
};

export type MCRCheck = {
  title: string;
  description: string;
};

export const marketingContentReviewer = {
  name: "Marketing Content Review Tool",
  summary:
    "An AI review tool that screens client-facing marketing and product copy for legal risk before publication — flagging IP, advertising, privacy, and AI-disclosure exposure so communications go out counsel-reviewed, not counsel-blind.",
  href: "https://www.perplexity.ai/computer/a/462d2663-ed83-527e-bd2b-cf8ae6be2fc8",
  checks: [
    {
      title: "Trademark & IP scan",
      description:
        "Flags unapproved third-party trademarks, logos, and copyrighted assets before they reach a campaign.",
    },
    {
      title: "Advertising claim review",
      description:
        "Surfaces unsubstantiated comparative, superlative, and performance claims that draw regulator attention.",
    },
    {
      title: "Privacy & data promises",
      description:
        "Checks for implicit data collection, tracking disclosures, and privacy promises that bind the product.",
    },
    {
      title: "AI disclosure compliance",
      description:
        "Verifies AI-generated content and synthetic media are disclosed where state and sector rules require it.",
    },
    {
      title: "Clearance & rights chain",
      description:
        "Confirms talent, image, and music clearances are documented against the planned channels and regions.",
    },
    {
      title: "Attorney sign-off capture",
      description:
        "Routes flagged copy to the responsible attorney and records approval before any asset ships.",
    },
  ] satisfies MCRCheck[],
};

export type PromptingSuiteArea = {
  title: string;
  description: string;
};

export const promptingSuite = {
  name: "AI Use Case & Prompting Suite",
  summary:
    "A practice-area prompting and use-case suite for in-house attorneys — ready-to-run prompts and workflows tuned to intellectual property, data privacy, and AI governance work, so legal teams get useful first drafts out of their existing AI assistants without starting from a blank page.",
  href: "/prompting-suite",
  areas: [
    {
      title: "Intellectual property",
      description:
        "Prompt sets for clearance searches, infringement triage, and licensing-risk review — scoped to trademarks, copyrights, and trade secrets.",
    },
    {
      title: "Data privacy & protection",
      description:
        "Workflow templates for Records of Processing, DPIA drafting, cross-border transfer analysis, and breach-notification readiness.",
    },
    {
      title: "AI governance & strategy",
      description:
        "Use-case libraries for model inventory, risk-tiering, acceptable-use policy drafting, and vendor diligence against the EU AI Act.",
    },
    {
      title: "Contract & clause review",
      description:
        "Redline-first prompts that compare vendor paper to fallback positions and flag non-standard IP, indemnity, and data-processing language.",
    },
    {
      title: "Legal research & drafting",
      description:
        "Structured research and issue-spotting prompts with citation-verification guardrails built into the workflow.",
    },
    {
      title: "Practice operations",
      description:
        "Intake, triage, and status-update prompts that keep matter context inside your controlled environment.",
    },
  ] satisfies PromptingSuiteArea[],
};

export type ThoughtLeadershipStage = {
  title: string;
  description: string;
};

export const thoughtLeadershipWorkflow = {
  name: "Thought Leadership Workflow",
  summary:
    "An end-to-end workflow that turns the firm's legal work and analysis into cleared thought-leadership content — blog posts, social threads, and practice-area briefs — drafted, risk-screened, and routed for attorney sign-off before anything publishes, so the firm builds authority without exposing client confidences or leaking privileged analysis.",
  href: "https://app.notion.com/p/New-social-post-3bf4b2cc6d6e808bab07c4bdb022a20c?source=copy_link",

  stages: [
    {
      title: "Topic intake",
      description:
        "Captures practice-area developments, matter lessons, and internal analysis, and proposes them as thought-leadership topics with an audience and angle.",
    },
    {
      title: "Conflict & confidentiality screen",
      description:
        "Flags any topic that overlaps with an active matter, client relationship, or pending issue before drafting begins — no work product leaks into public copy.",
    },
    {
      title: "Draft & source-ground",
      description:
        "Produces a first draft grounded in primary authority and the firm's own published positions, with citations the author can verify.",
    },
    {
      title: "Claims & risk review",
      description:
        "Surfaces unsupported assertions, regulatory references, and anything that could be read as legal advice or an consultant-client communication.",
    },
    {
      title: "Attorney sign-off",
      description:
        "Routes the cleared draft to the responsible attorney for approval, and records sign-off with a timestamp before publication.",
    },
    {
      title: "Publish & distribute",
      description:
        "Publishes to the blog and syndicates approved excerpts to social channels on a schedule, with each post traceable to its reviewing attorney.",
    },
  ] satisfies ThoughtLeadershipStage[],
};

export type EscalationStage = {
  title: string;
  description: string;
};

export const legalEscalationTracker = {
  name: "Legal Escalation Tracker",
  summary:
    "A tracking and routing tool that captures legal escalations as they arise across the business — from inbound incident reports to regulator inquiries and contract disputes — and routes each one to the right owner with a scoped severity, response deadline, and audit trail so nothing material slips through the cracks.",
  href: "https://escalate-track-now.base44.app/",
  stages: [
    {
      title: "Intake & capture",
      description:
        "Structured intake from incident reports, support tickets, sales escalations, and regulator correspondence, normalized into a single legal queue.",
    },
    {
      title: "Severity & SLA routing",
      description:
        "Classifies each escalation by legal severity and jurisdiction, assigns a response deadline, and routes it to the responsible service area and attorney.",
    },
    {
      title: "Matter linkage",
      description:
        "Connects each escalation to an open matter or conflict check so the team sees related history and prior advice before responding.",
    },
    {
      title: "Deadline & disclosure tracking",
      description:
        "Tracks regulatory response windows, preservation obligations, and disclosure deadlines, and surfaces them before they lapse.",
    },
    {
      title: "Stakeholder visibility",
      description:
        "Gives business owners a real-time view of open escalations, ownership, and status without exposing privileged content.",
    },
    {
      title: "Audit-ready record",
      description:
        "Keeps a timestamped log of every escalation, decision, and communication so the firm can show regulators and boards that oversight was in place.",
    },
  ] satisfies EscalationStage[],
};

export type NdaCheck = {
  title: string;
  description: string;
};

export const ndaRiskAnalyzer = {
  name: "NDA Risk Analyzer",
  summary:
    "An AI-assisted analyzer that screens non-disclosure and confidentiality agreements for legal risk before signature — flagging one-sided obligations, scope creep, and survival and residual-knowledge exposure so NDAs get a counsel review pass, not a rubber stamp.",
  href: "https://nexustech-vogknbwr.manus.space/nda-analyzer",
  checks: [
    {
      title: "Scope & definition review",
      description:
        "Checks whether confidential information and permitted-use scopes are narrowly drawn or drafted to capture everything a party touches.",
    },
    {
      title: "Obligation balance check",
      description:
        "Surfaces one-sided duties — asymmetric marking requirements, unequal return obligations, and missing carve-outs for independent development.",
    },
    {
      title: "Term & survival analysis",
      description:
        "Flags indefinite survival periods and obligations that outlive the commercial relationship well beyond industry norms.",
    },
    {
      title: "Residual knowledge risk",
      description:
        "Identifies residual-knowledge clauses that let a party retain unmarked learning — a common but overlooked exposure in tech NDAs.",
    },
    {
      title: "Remedy & liability scan",
      description:
        "Reviews injunctive relief, equitable relief waivers, and indemnity or liquidated-damage provisions for hidden cost and enforcement risk.",
    },
    {
      title: "Attorney sign-off capture",
      description:
        "Routes flagged terms to the responsible attorney and records approval before the NDA is countersigned.",
    },
  ] satisfies NdaCheck[],
};

export type RoiMetric = {
  title: string;
  description: string;
};

export const roiTool = {
  name: "Legal ROI Calculator",
  summary:
    "A return-on-investment tool that quantifies what structured legal work is actually worth — translating in-house cycle times, outside-counsel spend, and avoided incidents into a defensible ROI number so legal leaders can justify budgets and show where process change pays off.",
  href: "https://selfsufficiemcycalc.netlify.app/",
  metrics: [
    {
      title: "Spend baseline",
      description:
        "Pulls outside-counsel spend, tooling costs, and internal headcount into a single baseline so comparisons start from real numbers, not anecdotes.",
    },
    {
      title: "Cycle-time impact",
      description:
        "Measures how review, intake, or escalation workflows change time-to-resolution before and after a process or tool is introduced.",
    },
    {
      title: "Avoided-cost modeling",
      description:
        "Estimates the value of incidents, regulatory exposure, and contract leakage avoided through earlier intervention — the ROI piece legal teams struggle most to quantify.",
    },
    {
      title: "Benchmark comparison",
      description:
        "Compares unit costs and cycle times against peer benchmarks for similar matters so leaders can see where they over- or under-perform.",
    },
    {
      title: "Scenario planning",
      description:
        "Lets teams model the budget impact of adding headcount, adopting a tool, or shifting a matter type in-house before committing to the change.",
    },
    {
      title: "Board-ready reporting",
      description:
        "Rolls the analysis into a one-page ROI summary with assumptions visible, so finance and leadership can stress-test the numbers rather than trust a black box.",
    },
  ] satisfies RoiMetric[],
};

export type DraftingStep = {
  title: string;
  description: string;
};

export const legalDraftingAssistant = {
  name: "Legal Document Drafting Assistant",
  summary:
    "An AI-assisted drafting assistant that turns an intake brief into a structured first draft of contracts, policies, and governance documents — pulling from the firm's precedent library, applying the right clause standards, and routing every draft to an attorney for review and finalization so the output is a defensible starting point, not a finished product.",
  href: "/drafting-assistant",
  steps: [
    {
      title: "Intake brief capture",
      description:
        "Structured intake captures parties, deal type, jurisdiction, risk tolerances, and the specific clauses needed — so the draft starts from the matter's facts, not a blank page.",
    },
    {
      title: "Precedent selection",
      description:
        "Matches the intake to vetted precedent from the firm's library by document type and jurisdiction, surfacing the closest approved template as the working baseline.",
    },
    {
      title: "Clause assembly",
      description:
        "Assembles standard and fallback clauses for each section — IP, data processing, liability, term — using pre-approved positions rather than free-form generation.",
    },
    {
      title: "Risk-flag insertion",
      description:
        "Marks generated clauses with risk notes and open questions so the reviewing attorney knows exactly where judgment is required before any term is finalized.",
    },
    {
      title: "Consistency & defined-term check",
      description:
        "Verifies defined terms, cross-references, and numbering stay consistent across the draft — the mechanical errors that slow review and erode credibility.",
    },
    {
      title: "Attorney review routing",
      description:
        "Routes the flagged draft to the responsible attorney with the intake brief attached, records edits and sign-off, and locks the final version before it leaves the firm.",
    },
  ] satisfies DraftingStep[],
};

export type HandbookSection = {
  title: string;
  description: string;
};

export const teamHandbook = {
  name: "Legal Team Handbook",
  summary:
    "An AI-assisted handbook generator that builds a living operations manual for an in-house legal team — codifying intake paths, escalation rules, matter ownership, and approval thresholds so institutional knowledge survives staff turnover and new hires ramp in days, not months.",
  href: "https://onboarding-employee-playbook.base44.app",
  sections: [
    {
      title: "Team & ownership map",
      description:
        "Documents who owns what — service areas, matter types, vendors, and regulators — so any request lands with the right owner on the first routing, not after a chain of forwards.",
    },
    {
      title: "Intake & triage rules",
      description:
        "Codifies how requests enter legal, what information is required, severity tiers, and response SLAs so nothing arrives as an ambiguous Slack message and slips through the cracks.",
    },
    {
      title: "Escalation & severity matrix",
      description:
        "Defines what constitutes an escalation, who is notified at each severity, and the decision rights for outside-counsel engagement, regulator response, and board reporting.",
    },
    {
      title: "Approval & authority thresholds",
      description:
        "Spells out signature authority, spending limits, and escalation gates so business partners know what legal can approve inline versus what requires GC or leadership sign-off.",
    },
    {
      title: "Playbook & precedent index",
      description:
        "Catalogs the team's approved playbooks, templates, and fallback positions by matter type so every attorney starts from the same baseline instead of reinventing it.",
    },
    {
      title: "Onboarding & ramp path",
      description:
        "Gives new hires a guided path through the handbook, key contacts, systems access, and the first matters they should shadow — turning tribal knowledge into a repeatable ramp.",
    },
  ] satisfies HandbookSection[],
};

export type PolicyBriefCheck = {
  title: string;
  description: string;
};

export const policyReviewBrief = {
  name: "Public Statement & Policy Review Brief",
  summary:
    "An AI-assisted brief generator that screens public statements, press releases, and policy positions for legal and reputational risk before they go out — flagging regulatory exposure, unsupported claims, and disclosure obligations so communications are reviewed for liability, not just tone, before publication.",
  href: "",
  checks: [
    {
      title: "Regulatory exposure scan",
      description:
        "Identifies language that could trigger regulatory scrutiny — unverified product claims, forward-looking statements, and references to regulated conduct — and flags the applicable regimes (FTC, SEC, privacy authorities).",
    },
    {
      title: "Claim substantiation check",
      description:
        "Surfaces factual and comparative claims that require underlying evidence on file, and marks any assertion the firm cannot point to a source for before it reaches the public.",
    },
    {
      title: "Forward-looking statement review",
      description:
        "Flags projections, guidance, and forward-looking language that may need safe-harbor framing, disclaimer language, or disclosure under securities or advertising rules.",
    },
    {
      title: "Disclosure obligation check",
      description:
        "Checks whether the statement interacts with pending litigation, regulatory matters, or material events that carry separate disclosure obligations the comms draft could inadvertently waive or complicate.",
    },
    {
      title: "Reputational & conflict lens",
      description:
        "Reviews the statement against the firm's and client's public positions and active matters so nothing contradicts a stance already on the record or creates a conflict.",
    },
    {
      title: "Review & sign-off routing",
      description:
        "Routes the annotated brief to the responsible attorney and communications lead, records approval, and locks the cleared version so the published text is the reviewed text.",
    },
  ] satisfies PolicyBriefCheck[],
};

export type TrainingModule = {
  title: string;
  description: string;
};

export const trainingModules = {
  name: "Charts, Cheatsheets, Prompting, AI Concepts",
  summary:
    "A modular training suite that gives in-house lawyers practical, scenario-based instruction on AI tools, privacy, IP, and governance — turning policy and playbooks into working knowledge through short, role-targeted modules with comprehension checks and completion records legal can point to as evidence of a trained team.",
  href: "https://docs.google.com/document/d/13MC37-AoDGIOvdRoNTYYq2vfI_xf4pxJD_zyKU2DjKs/view?usp=sharing",
  modules: [
    {
      title: "AI tool fundamentals",
      description:
        "Introduces how generative models work, what they reliably can and cannot do, and where they fail — so attorneys use them with informed skepticism rather than blind trust or avoidance.",
    },
    {
      title: "Prompting for legal work",
      description:
        "Covers structured prompting for research, drafting, and review: setting role, context, constraints, and output format, plus redacting confidential information before anything reaches a model.",
    },
    {
      title: "Confidentiality & data handling",
      description:
        "Walks through what client information may never enter an AI tool, how to de-identify inputs, and the firm's escalation path when a model returns something it should not have.",
    },
    {
      title: "Privacy & cross-border compliance",
      description:
        "Scenario modules on US state privacy laws, GDPR transfers, and retention — using the firm's data map and ROPA as the working example so training maps to the team's real systems.",
    },
    {
      title: "IP & AI governance scenarios",
      description:
        "Case-based modules on protecting AI-generated work, ownership of model outputs, licensing exposure, and the governance checkpoints that should gate any AI deployment.",
    },
    {
      title: "Comprehension check & records",
      description:
        "Each module ends with a short scenario assessment, records completion against the attorney's profile, and flags refresh modules when the underlying law or playbook changes.",
    },
  ] satisfies TrainingModule[],
};

export type AssessmentDimension = {
  title: string;
  description: string;
};

export const aiProgramAssessment = {
  name: "AI Program Needs Assessment",
  summary:
    "A guided questionnaire that benchmarks an in-house legal team's current AI maturity across adoption, governance, and risk — surfacing gaps, prioritizing investments, and producing a board-ready findings report that turns 'we should do something with AI' into a staged, funded plan with clear owners.",
  href: "",
  dimensions: [
    {
      title: "Adoption & usage baseline",
      description:
        "Asks which tools are in use, by whom, for which tasks, and under what oversight — distinguishing sanctioned use from shadow AI so the program starts from reality, not aspiration.",
    },
    {
      title: "Governance & policy maturity",
      description:
        "Maps the existence and enforcement of acceptable-use, approval, and review policies, plus who owns them — flagging where AI use is governed by custom and where it is governed by written rule.",
    },
    {
      title: "Risk & data-handling controls",
      description:
        "Assesses confidentiality protections, de-identification practices, vendor due diligence, and the escalation path when a model returns sensitive material it should not have.",
    },
    {
      title: "Training & capability",
      description:
        "Measures whether the team has the prompting, review, and oversight skills to use AI safely — connecting results to the training modules so gaps close with targeted instruction, not generic courses.",
    },
    {
      title: "Measurement & ROI",
      description:
        "Asks what the team tracks today — cycle time, cost, avoided matters, error rates — so the assessment can tie a future program to metrics leadership already reports rather than inventing new ones.",
    },
    {
      title: "Findings report & roadmap",
      description:
        "Synthesizes responses into a prioritized roadmap: quick wins, governance gaps, training needs, and budgeted investments, each with an owner and a target state — a document legal can take to the GC and the board.",
    },
  ] satisfies AssessmentDimension[],
};

export type ToolComparisonAxis = {
  title: string;
  description: string;
};

export const legalAiToolComparison = {
  name: "Specialized Legal AI vs. Generic Models",
  summary:
    "A decision guide that maps when to use purpose-built legal AI tools versus general-purpose foundation models — and what each is actually good for — so the team reaches for the right engine the first time: specialized tools for governed, playbook-bound work, and general models for exploration, synthesis, and first drafts that an attorney then reviews.",
  href: "",
  axes: [
    {
      title: "Purpose-built legal tools",
      description:
        "Tuned and grounded tools for defined legal tasks — clause review against a fallback position, precedent retrieval with verified citations, and ROPA drafting — best when the work is playbook-bound, repeatable, and needs auditability and a defensible review trail.",
    },
    {
      title: "General-purpose foundation models",
      description:
        "Open-ended models for exploration and synthesis — issue spotting on novel fact patterns, first-draft framing, and plain-language explanations — best when the task is judgment-heavy, non-repeating, and a human attorney will review and rework the output before it leaves the team.",
    },
    {
      title: "Citation & grounding",
      description:
        "Specialized tools ground answers in a controlled corpus with source links a reviewer can open; general models generate fluent text that can hallucinate citations — so treat any unverified citation from a general model as untrustworthy until checked against the primary source.",
    },
    {
      title: "Confidentiality & data scope",
      description:
        "Defines which engine may see what: specialized legal tools with enterprise data isolation for matter-bound work versus de-identified or redacted prompts to general models for anything touching client confidences, with a firm-approved list rather than attorney-by-attorney choice.",
    },
    {
      title: "Review & approval workflow",
      description:
        "Specialized tools slot into existing review steps with built-in redlining and sign-off; general models produce a draft that must enter the standard review queue — so the workflow, not the model, controls what reaches a counterparty or the file.",
    },
    {
      title: "Decision & routing guide",
      description:
        "Gives the team a one-page rule: task type, confidentiality tier, and audit requirement together pick the engine, so 'which AI do I use here?' has a documented answer instead of a guess.",
    },
  ] satisfies ToolComparisonAxis[],
};

export type DailyWorkflowTask = {
  title: string;
  description: string;
};

export const dailyTaskAutomations = {
  name: "Daily Task Automation Workflows",
  summary:
    "A suite of automated workflows that compress the legal team's daily overhead into a single morning brief — pulling status, surfacing new issues, and flagging deadlines so attorneys start the day briefed on what matters instead of assembling it by hand from email, the docket, and matter notes.",
  href: "",
  tasks: [
    {
      title: "Work-in-progress summary",
      description:
        "Assembles a roll-up of open matters and tasks — owners, status, blockers, and last activity — so each attorney sees their portfolio at a glance and leadership sees the team's load without pinging anyone for an update.",
    },
    {
      title: "Latest-issues briefing",
      description:
        "Surfaces new developments affecting the team's docket: regulatory updates, breaking client news, vendor changes, and items routed to legal overnight — grouped by service area with the source linked so nothing time-sensitive waits for someone to notice it.",
    },
    {
      title: "Upcoming-deadlines digest",
      description:
        "Pulls filings, responses, renewals, and review windows due in the next 7-14 days from the docket and matter system, ranked by severity and owner, so no deadline arrives as a surprise and coverage gaps show up before the day they hit.",
    },
    {
      title: "Intake & triage pipeline",
      description:
        "Collects overnight intake — new requests, escalations, and routed items — applies triage rules for severity and routing, and presents them as a prioritized queue so the first hour of the day clears intake instead of chasing it down.",
    },
    {
      title: "Stakeholder notifications",
      description:
        "Generates tailored status notes for business owners and the GC — what closed, what's at risk, what needs a decision — so routine status communication is drafted, reviewed, and sent without a meeting.",
    },
    {
      title: "Delivery & audit log",
      description:
        "Delivers the morning brief through the team's chosen channel (email, Slack, or a dashboard), records who received what and when, and archives each brief so there's a traceable history of what the team knew and acted on each day.",
    },
  ] satisfies DailyWorkflowTask[],
};

export type VendorAssessmentDimension = {
  title: string;
  description: string;
};

export const vendorAssessment = {
  name: "Vendor AI Assessment",
  summary:
    "A structured assessment that screens third-party AI vendors before they touch client data — covering data handling, model governance, security, and contractual protections — so the team can clear or block a tool with a defensible, repeatable record instead of a rubber-stamp and a shrug.",
  href: "/vendor-assessment",
  dimensions: [
    {
      title: "Data handling & residency",
      description:
        "Asks where inputs are stored, whether they're used for training, how long they're retained, and which jurisdictions they transit — so the team knows what data the vendor may see and whether cross-border transfer rules apply before anything is sent.",
    },
    {
      title: "Model & training governance",
      description:
        "Surfaces what model powers the tool, whether the vendor fine-tunes on customer data, whether outputs can be attributed, and how the vendor handles hallucination and drift — the governance questions that separate a real vendor from a wrapper.",
    },
    {
      title: "Security & access controls",
      description:
        "Maps certifications (SOC 2, ISO 27001), encryption at rest and in transit, access logging, and tenant isolation — so the tool meets the firm's baseline before it's even considered for sensitive work.",
    },
    {
      title: "Confidentiality & contractual terms",
      description:
        "Checks whether the vendor's terms grant training rights, limit liability, protect client confidences, and allow audit — flagging paper that gives the vendor more than the firm would give a counterparty.",
    },
    {
      title: "Human-in-the-loop & output review",
      description:
        "Assesses whether the tool is designed for attorney review of outputs or to act autonomously, what logging exists, and how errors are surfaced — so the tool slots into the firm's review workflow instead of routing around it.",
    },
    {
      title: "Decision record & re-assessment",
      description:
        "Records the assessment outcome — approved, approved with conditions, or blocked — with the rationale and owner, and schedules a re-assessment when the vendor's model, terms, or scope change so approvals don't age into silent risk.",
    },
  ] satisfies VendorAssessmentDimension[],
};
