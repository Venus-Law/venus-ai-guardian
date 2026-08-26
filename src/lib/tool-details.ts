export type ToolDetail = {
  slug: string;
  overview: string[];
  inputs: { title: string; description: string }[];
  outputs: { title: string; description: string; example: string }[];
};

export const toolSlug = (name: string) =>
  name
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const toolDetails: ToolDetail[] = [
  {
    slug: toolSlug("AI Contract Negotiation Playbook"),
    overview: [
      "A structured negotiation reference that turns your approved contract positions into a phase-by-phase plan the whole team can follow. It sets out preferred language, fallback positions, and the point at which a term becomes a genuine escalation rather than a preference.",
      "Attorneys use it to prepare for a specific negotiation; business teams use it to understand which asks are realistic before the call. Every position is drafted by counsel and reviewed before it is added.",
    ],
    inputs: [
      { title: "Deal profile", description: "Counterparty, contract type, value band, and whether you are on your paper or theirs." },
      { title: "Approved positions", description: "Your current standard clauses and any board- or client-approved fallbacks." },
      { title: "Risk tolerance", description: "Which terms are walk-away issues and which can be traded." },
      { title: "Prior outcomes", description: "How comparable deals settled, where available." },
    ],
    outputs: [
      {
        title: "Negotiation plan",
        description: "Phase-ordered sequence of asks, trades, and concessions for the specific deal.",
        example: "Phase 2 — trade extended payment terms for a mutual cap at 12 months' fees; hold uncapped IP indemnity.",
      },
      {
        title: "Position card per clause",
        description: "Preferred, acceptable, and unacceptable language side by side with rationale.",
        example: "Limitation of liability — Preferred: 12x fees. Acceptable: 3x fees with carve-outs. Unacceptable: mutual 1x with no data-breach carve-out.",
      },
      {
        title: "Escalation checklist",
        description: "The short list of terms that require named sign-off before agreement.",
        example: "Escalate: any assignment of background IP; any DPA without sub-processor notice.",
      },
    ],
  },
  {
    slug: toolSlug("Legal Development Notification Tool"),
    overview: [
      "A monitoring workflow that watches the regulatory, enforcement, and case-law sources that matter to your business and pushes short, routed alerts instead of an undifferentiated feed.",
      "The point is signal density: each alert says what changed, who owns it, and what the next action is.",
    ],
    inputs: [
      { title: "Watch list", description: "Jurisdictions, regulators, statutes, and topics to monitor." },
      { title: "Business context", description: "Products, data types, and markets that determine relevance." },
      { title: "Routing rules", description: "Which owner or team receives which category of alert." },
      { title: "Cadence", description: "Real-time for high severity, digest for the rest." },
    ],
    outputs: [
      {
        title: "Alert card",
        description: "One development, summarized, with severity and owner.",
        example: "High — EU AI Act GPAI transparency obligations effective date confirmed. Owner: AI Governance. Action: refresh model registry disclosures.",
      },
      {
        title: "Weekly digest",
        description: "Grouped roundup of lower-severity items with links to source material.",
        example: "5 privacy items, 2 IP items, 1 AI governance item — 3 need no action.",
      },
      {
        title: "Action log",
        description: "Record of what was reviewed, by whom, and what was decided.",
        example: "Reviewed 18 Jun by GC; no change to policy; revisit at Q3 review.",
      },
    ],
  },
  {
    slug: toolSlug("Marketing Content Review Tool"),
    overview: [
      "A first-pass review layer for marketing and communications content that catches the recurring legal problems — unsupported claims, comparative advertising risk, IP use, and privacy language — before content reaches counsel.",
      "It shortens the review queue rather than replacing it; every flag is resolved by a human reviewer.",
    ],
    inputs: [
      { title: "Draft content", description: "Copy, landing page, campaign asset, or social post." },
      { title: "Claim support", description: "Data, studies, or internal evidence behind any performance claim." },
      { title: "Brand and legal rules", description: "Approved terminology, disclaimers, and prohibited phrasing." },
      { title: "Channel and market", description: "Where it will run, which changes the applicable rules." },
    ],
    outputs: [
      {
        title: "Flagged copy",
        description: "Inline issues categorized by risk type and severity.",
        example: "\"The most secure platform available\" — unsupported superlative; requires substantiation or rewrite.",
      },
      {
        title: "Suggested rewrites",
        description: "Compliant alternatives that preserve marketing intent.",
        example: "Suggested: \"Independently audited to SOC 2 Type II.\"",
      },
      {
        title: "Reviewer summary",
        description: "What was cleared automatically and what needs attorney sign-off.",
        example: "9 items cleared, 2 escalated (comparative claim, third-party logo use).",
      },
    ],
  },
  {
    slug: toolSlug("AI Use Case & Prompting Suite"),
    overview: [
      "A practice-area library of vetted AI use cases and the prompts that go with them, written for in-house lawyers who want reliable output without building prompt craft from scratch.",
      "Each entry pairs a task with a prompt pattern, the inputs it needs, and the review step that has to happen before the output is used.",
    ],
    inputs: [
      { title: "Practice area", description: "IP, privacy, commercial, employment, governance, or litigation support." },
      { title: "Task", description: "The specific job to be done — summarize, compare, draft, extract, or assess." },
      { title: "Source material", description: "The documents or facts the model should work from." },
      { title: "Confidentiality tier", description: "Determines which tools and models may be used." },
    ],
    outputs: [
      {
        title: "Prompt template",
        description: "A structured, reusable prompt with placeholders and constraints.",
        example: "\"Extract every data-transfer obligation from the attached DPA. Cite the clause number for each. Say 'not addressed' where absent.\"",
      },
      {
        title: "Worked example",
        description: "A sample input with the output it produced and notes on what to check.",
        example: "Output table of 7 obligations; verify clause 8.3 mapping before relying on it.",
      },
      {
        title: "Review requirement",
        description: "The human check that must accompany the task.",
        example: "Attorney verifies all citations; no output leaves the team unverified.",
      },
    ],
  },
  {
    slug: toolSlug("NDA Risk Analyzer"),
    overview: [
      "A focused analysis of a single NDA against standard market positions, surfacing the handful of terms that actually drive risk: scope of confidential information, mutuality, term length, residuals, and permitted disclosures.",
      "Designed for volume — the NDAs that clog an in-house queue and rarely justify a full manual review.",
    ],
    inputs: [
      { title: "The NDA", description: "Executed or draft, either party's paper." },
      { title: "Your standard", description: "The positions you normally accept, so deviations can be measured." },
      { title: "Deal context", description: "Purpose, disclosure direction, and expected duration of the relationship." },
    ],
    outputs: [
      {
        title: "Risk summary",
        description: "Overall assessment with the specific clauses driving it.",
        example: "Elevated — one-way confidentiality with 2-year term and broad residuals clause.",
      },
      {
        title: "Clause-by-clause findings",
        description: "Each key term rated against your standard.",
        example: "Term: 2 years (standard: 3–5) — below standard. Definition scope: acceptable.",
      },
      {
        title: "Redline starting points",
        description: "Suggested edits for the deviations worth negotiating.",
        example: "Delete residuals clause; extend confidentiality period for trade secrets indefinitely.",
      },
    ],
  },
  {
    slug: toolSlug("Legal Escalation Tracker"),
    overview: [
      "A single path for issues that need legal attention, from intake through severity assessment, routing, and closure — so nothing sits in an inbox and every decision has an owner and a date.",
      "It also produces the record you need when someone later asks how a decision was made.",
    ],
    inputs: [
      { title: "Issue intake", description: "What happened, who reported it, and when." },
      { title: "Severity criteria", description: "Your definitions of low, medium, high, and critical." },
      { title: "Routing matrix", description: "Which role owns which category at which severity." },
      { title: "SLA targets", description: "Expected response and resolution times per tier." },
    ],
    outputs: [
      {
        title: "Escalation record",
        description: "Structured entry with severity, owner, and clock.",
        example: "ESC-214 — Vendor security incident, High, owner: Privacy Counsel, 24h response.",
      },
      {
        title: "Routing decision",
        description: "Where it went and why.",
        example: "Routed to Privacy Counsel + CISO; not GC-level under matrix row 3.",
      },
      {
        title: "Closure summary",
        description: "Outcome, rationale, and any follow-on obligations.",
        example: "Closed 12 Jul — notification not required; DPA amendment tracked as follow-up.",
      },
    ],
  },
  {
    slug: toolSlug("Thought Leadership Workflow"),
    overview: [
      "An end-to-end path for taking a legal topic from idea to published piece without the usual stall in review — topic intake, angle selection, drafting, compliance check, and distribution.",
      "It keeps output consistent in voice and defensible in substance.",
    ],
    inputs: [
      { title: "Topic and audience", description: "What development or theme, and who should care about it." },
      { title: "Source material", description: "The ruling, regulation, or trend being commented on." },
      { title: "Voice guide", description: "Tone, length, and formatting conventions." },
      { title: "Review requirements", description: "Who must approve before publication." },
    ],
    outputs: [
      {
        title: "Angle brief",
        description: "The specific point of view and why it is worth publishing.",
        example: "Angle: why the new transparency rule changes vendor diligence, not model choice.",
      },
      {
        title: "Draft package",
        description: "Long-form draft plus social and newsletter cut-downs.",
        example: "900-word article, 3 LinkedIn posts, 1 newsletter blurb.",
      },
      {
        title: "Distribution plan",
        description: "Where it publishes, in what order, and on what schedule.",
        example: "Site post Tue, LinkedIn Wed, newsletter Thu.",
      },
    ],
  },
  {
    slug: toolSlug("Legal ROI Calculator"),
    overview: [
      "A model for showing what a legal AI or process investment actually returns — baseline spend, cycle-time change, avoided cost, and the scenarios in between — in a form a finance team will accept.",
      "It is deliberately conservative: assumptions are explicit and adjustable rather than buried.",
    ],
    inputs: [
      { title: "Spend baseline", description: "Current internal hours and outside counsel spend by matter type." },
      { title: "Volume data", description: "How many contracts, reviews, or escalations per period." },
      { title: "Cycle times", description: "Current turnaround, before any change." },
      { title: "Assumptions", description: "Expected time savings, adoption rate, and tooling cost." },
    ],
    outputs: [
      {
        title: "ROI summary",
        description: "Net benefit over a defined period with payback point.",
        example: "Net $412k over 12 months; payback at month 5.",
      },
      {
        title: "Scenario comparison",
        description: "Conservative, expected, and optimistic cases side by side.",
        example: "Conservative 1.6x, expected 3.1x, optimistic 4.4x return.",
      },
      {
        title: "Board-ready summary",
        description: "One page with the numbers, assumptions, and risks stated plainly.",
        example: "Assumes 60% adoption; sensitivity: below 35% adoption returns turn negative.",
      },
    ],
  },
  {
    slug: toolSlug("Legal Document Drafting Assistant"),
    overview: [
      "Assembles first drafts from your own precedent and clause library rather than generating language from nothing, then flags the provisions that need a human decision.",
      "The output is a starting draft with visible open questions — never a document to send as-is.",
    ],
    inputs: [
      { title: "Intake brief", description: "Parties, purpose, commercial terms, and deadline." },
      { title: "Precedent set", description: "Your approved templates and prior executed documents." },
      { title: "Clause library", description: "Standard and fallback provisions with usage rules." },
      { title: "Known constraints", description: "Governing law, regulatory requirements, client mandates." },
    ],
    outputs: [
      {
        title: "Assembled draft",
        description: "Complete first draft built from approved language.",
        example: "12-page services agreement drawn from template SA-04 with 3 substituted clauses.",
      },
      {
        title: "Risk flags",
        description: "Provisions that deviate from standard or depend on missing facts.",
        example: "Flag — indemnity scope depends on whether client data is processed; unresolved in brief.",
      },
      {
        title: "Reviewer checklist",
        description: "The specific decisions an attorney must make before the draft goes out.",
        example: "Confirm liability cap, governing law, and termination notice period.",
      },
    ],
  },
  {
    slug: toolSlug("Legal Team Handbook"),
    overview: [
      "The operating manual for an in-house team: who owns what, how work comes in, when things escalate, what people can approve, and where the playbooks live.",
      "It is the document that makes onboarding a week instead of a quarter.",
    ],
    inputs: [
      { title: "Team structure", description: "Roles, coverage areas, and backup assignments." },
      { title: "Intake channels", description: "How business teams currently request legal support." },
      { title: "Authority thresholds", description: "Signing limits and approval requirements by value and risk." },
      { title: "Existing playbooks", description: "Whatever is already written, however scattered." },
    ],
    outputs: [
      {
        title: "Ownership map",
        description: "Named owner for each area of law and business unit.",
        example: "Commercial contracts — Priya; Privacy — Daniel; IP portfolio — outside counsel with GC oversight.",
      },
      {
        title: "Escalation matrix",
        description: "Trigger, tier, and required approver for each category.",
        example: "Any contract over $500k or with uncapped liability → GC approval.",
      },
      {
        title: "Onboarding path",
        description: "Ordered first-30-days reading and access list for new hires.",
        example: "Week 1: intake process, playbook index, systems access. Week 2: shadow two negotiations.",
      },
    ],
  },
  {
    slug: toolSlug("Public Statement & Policy Review Brief"),
    overview: [
      "A structured review for anything the company says publicly that carries legal weight — policy updates, incident statements, regulatory responses, and executive commentary.",
      "It checks exposure and substantiation before a statement becomes a commitment.",
    ],
    inputs: [
      { title: "Draft statement", description: "The text as it would be published." },
      { title: "Underlying facts", description: "What is actually known, and what is still uncertain." },
      { title: "Existing commitments", description: "Prior public statements, policies, and filings to stay consistent with." },
      { title: "Audience and channel", description: "Regulator, customers, press, or investors." },
    ],
    outputs: [
      {
        title: "Exposure assessment",
        description: "Where the statement creates enforceable or reputational commitments.",
        example: "\"We never share data with third parties\" conflicts with sub-processor list; creates FTC exposure.",
      },
      {
        title: "Substantiation gaps",
        description: "Claims not currently supported by evidence in hand.",
        example: "Uptime figure unverified for Q2; remove or qualify.",
      },
      {
        title: "Sign-off routing",
        description: "Who must approve before release, in order.",
        example: "Privacy Counsel → GC → Comms lead; regulator copy requires GC only.",
      },
    ],
  },
  {
    slug: toolSlug("In-House Counsel Training Modules"),
    overview: [
      "Short, practical training built for lawyers rather than engineers — what these systems do, where they fail, what may and may not be put into them, and how to review output responsibly.",
      "Each module ends with a comprehension check so completion means something.",
    ],
    inputs: [
      { title: "Team baseline", description: "Current familiarity and tooling already in use." },
      { title: "Approved tools", description: "Which systems the team is permitted to use and for what." },
      { title: "Confidentiality rules", description: "Your data-handling and privilege requirements." },
      { title: "Practice focus", description: "The areas where training should be concrete." },
    ],
    outputs: [
      {
        title: "Module set",
        description: "Sequenced lessons with examples drawn from your own work.",
        example: "Module 3: what may be pasted into a general model, with five in-house scenarios.",
      },
      {
        title: "Comprehension checks",
        description: "Short assessments per module with pass thresholds.",
        example: "8-question check; 7/8 to pass; retake permitted.",
      },
      {
        title: "Completion record",
        description: "Trackable evidence of who trained on what and when.",
        example: "Team completion 11/13; two pending as of 30 Jun.",
      },
    ],
  },
  {
    slug: toolSlug("AI Program Needs Assessment"),
    overview: [
      "A diagnostic of where your AI program actually stands across adoption, governance, risk controls, training, and measurement — and what to do next in priority order.",
      "The output is a roadmap, not a score for its own sake.",
    ],
    inputs: [
      { title: "Current usage", description: "Which tools are in use, by whom, sanctioned or otherwise." },
      { title: "Governance artifacts", description: "Policies, registries, and approval processes that exist today." },
      { title: "Risk posture", description: "Regulatory exposure, data sensitivity, and sector requirements." },
      { title: "Stakeholder input", description: "Responses from legal, security, IT, and business owners." },
    ],
    outputs: [
      {
        title: "Maturity profile",
        description: "Rating per dimension with the evidence behind it.",
        example: "Governance: developing — policy exists, no model registry or review gate.",
      },
      {
        title: "Gap list",
        description: "Specific missing controls, ranked by exposure.",
        example: "No shadow-AI discovery; no vendor AI clause; no incident path for model failures.",
      },
      {
        title: "Roadmap",
        description: "Sequenced actions with owners and a realistic timeline.",
        example: "0–30 days: registry and acceptable-use policy. 30–90: vendor terms and training.",
      },
    ],
  },
  {
    slug: toolSlug("Specialized Legal AI vs. Generic Models"),
    overview: [
      "A decision guide for when a purpose-built legal tool earns its cost and when a general model is the right answer — judged on grounding, confidentiality posture, workflow fit, and reviewability.",
      "It saves teams from buying a platform for a task a general model handles, and from using a general model where citations must hold up.",
    ],
    inputs: [
      { title: "Task type", description: "Research, review, drafting, extraction, or summarization." },
      { title: "Accuracy requirement", description: "Whether cited authority must be verifiable." },
      { title: "Data sensitivity", description: "Client-confidential, privileged, or public material." },
      { title: "Volume and budget", description: "How often the task recurs and what it currently costs." },
    ],
    outputs: [
      {
        title: "Recommendation per task",
        description: "Specialized tool, general model, or manual — with reasoning.",
        example: "Case-law research → specialized tool (citation grounding). Meeting summaries → general model.",
      },
      {
        title: "Comparison table",
        description: "Side-by-side on grounding, confidentiality, cost, and workflow fit.",
        example: "Grounding: specialized = cited corpus; general = unverified unless supplied.",
      },
      {
        title: "Routing rule",
        description: "A short policy line the team can apply without re-deciding each time.",
        example: "No external filing may cite a general-model output without independent verification.",
      },
    ],
  },
  {
    slug: toolSlug("Daily Task Automation Workflows"),
    overview: [
      "The recurring administrative work of an in-house team — status summaries, issue briefings, deadline digests, intake triage, and stakeholder updates — assembled automatically and delivered on schedule.",
      "It reclaims the first hour of the day without changing where the underlying work lives.",
    ],
    inputs: [
      { title: "Matter data", description: "Current work in progress, status, and owners." },
      { title: "Deadline sources", description: "Calendars, docket dates, filing and renewal dates." },
      { title: "News and regulatory feeds", description: "Sources relevant to your markets and products." },
      { title: "Recipient rules", description: "Who gets what, at what time, in what format." },
    ],
    outputs: [
      {
        title: "Morning WIP summary",
        description: "What moved, what is blocked, and what needs a decision today.",
        example: "6 matters active, 2 awaiting business input, 1 blocked on outside counsel.",
      },
      {
        title: "Deadline digest",
        description: "Rolling look-ahead with owners and lead times.",
        example: "Next 14 days: 3 trademark renewals, 1 DPA expiry, 1 board paper due.",
      },
      {
        title: "Issue briefing",
        description: "Short read on developments that touch live matters.",
        example: "Two items relevant to the vendor negotiation; one changes the data-transfer position.",
      },
    ],
  },
  {
    slug: toolSlug("Vendor AI Assessment"),
    overview: [
      "A diligence framework for vendors that use AI in their product — what data they take, how models are governed, what the contract actually promises, and where a human stays in the loop.",
      "It produces a decision record you can point to later, not just a completed questionnaire.",
    ],
    inputs: [
      { title: "Vendor documentation", description: "Security packet, model cards, sub-processor list, and DPA." },
      { title: "Intended use", description: "What the tool will do and which data it will touch." },
      { title: "Questionnaire responses", description: "Vendor answers on training data, retention, and human review." },
      { title: "Internal requirements", description: "Your security, privacy, and governance minimums." },
    ],
    outputs: [
      {
        title: "Assessment report",
        description: "Findings per dimension with a clear risk rating.",
        example: "Data handling: acceptable. Model governance: gap — no documented evaluation process.",
      },
      {
        title: "Contract requirements",
        description: "The specific terms needed before approval.",
        example: "Require: no training on customer data, 30-day deletion, sub-processor change notice.",
      },
      {
        title: "Decision record",
        description: "Approve, approve with conditions, or decline — with the reasoning preserved.",
        example: "Approved with conditions — conditional on DPA amendment executed before rollout.",
      },
    ],
  },
];

export const getToolDetail = (slug: string) => toolDetails.find((d) => d.slug === slug);
