export type PracticeAreaContent = {
  slug: "/intellectual-property" | "/data-privacy" | "/ai-governance";
  eyebrow: string;
  title: string;
  navLabel: string;
  headline: string;
  intro: string;
  metaTitle: string;
  metaDescription: string;
  services: { title: string; description: string }[];
  outcomes: string[];
  process: { title: string; description: string }[];
  faqs: { question: string; answer: string }[];
  ctaHeadline: string;
  ctaBody: string;
};

export const practiceAreaPages: PracticeAreaContent[] = [
  {
    slug: "/intellectual-property",
    eyebrow: "Service Area",
    navLabel: "Intellectual Property",
    title: "Intellectual Property",
    headline: "Protect the ideas your business is built on.",
    intro:
      "From first filing to enforcement, we help technology and life-sciences companies build IP portfolios that support real commercial strategy — not just paperwork.",
    metaTitle: "Intellectual Property Consulting | Venus AI Consulting",
    metaDescription:
      "Patent and trademark strategy, trade-secret protection, licensing, and enforcement strategy for technology and life-sciences companies.",
    services: [
      {
        title: "Patent strategy & prosecution",
        description:
          "Invention harvesting, patentability assessments, filing strategy across jurisdictions, and prosecution management aligned to your product roadmap.",
      },
      {
        title: "Trademarks & brand protection",
        description:
          "Clearance searches, registration programs, opposition practice, and global brand-portfolio management for growing companies.",
      },
      {
        title: "Trade secrets",
        description:
          "Confidentiality frameworks, employee and contractor agreements, and practical controls that make trade-secret claims defensible.",
      },
      {
        title: "Licensing & transactions",
        description:
          "In-bound and out-bound licenses, joint development agreements, open-source policy, and IP diligence for financings and M&A.",
      },
      {
        title: "Enforcement & disputes",
        description:
          "Demand letters, takedowns, pre-litigation strategy, and coordination with your litigation counsel when a matter escalates.",
      },
      {
        title: "Portfolio management",
        description:
          "Ongoing docket oversight, cost-benefit pruning, and annual reviews so your portfolio keeps pace with the business.",
      },
    ],
    outcomes: [
      "A filing strategy tied to revenue, not vanity metrics",
      "Clean chain of title ahead of a raise or exit",
      "Contracts that keep ownership where it belongs",
      "Faster, cheaper diligence when it matters most",
    ],
    process: [
      {
        title: "Audit",
        description: "We map what you own, what you use, and where the gaps and risks actually sit.",
      },
      {
        title: "Prioritize",
        description: "We rank protection opportunities by commercial value, cost, and time sensitivity.",
      },
      {
        title: "Execute",
        description: "We file, negotiate, and paper the agreements — with clear budgets and timelines.",
      },
      {
        title: "Maintain",
        description: "We keep the portfolio current as products, markets, and teams evolve.",
      },
    ],
    faqs: [
      {
        question: "When should an early-stage company start filing patents?",
        answer:
          "Usually before any public disclosure, demo, or sales conversation that isn't under NDA. A provisional application is often the cost-effective first step: it secures a priority date while you validate the market and decide whether full prosecution is justified.",
      },
      {
        question: "Do we need patents, or are trade secrets enough?",
        answer:
          "It depends on whether your advantage is detectable in a shipped product. If a competitor could reverse-engineer it, patents usually make more sense. If it lives in internal processes, models, or data pipelines, trade-secret protection is often stronger and cheaper — but only if you maintain real controls.",
      },
      {
        question: "Who owns IP created by contractors or AI tools?",
        answer:
          "Contractor work is not automatically owned by the hiring company in every jurisdiction, and outputs generated with AI tools raise separate authorship and ownership questions. We review your agreements and tool usage so ownership is documented rather than assumed.",
      },
      {
        question: "How do you keep IP costs predictable?",
        answer:
          "We scope matters with agreed budgets, flag foreign-filing decision points well in advance, and review the portfolio annually to prune assets that no longer earn their maintenance costs.",
      },
    ],
    ctaHeadline: "Let's protect what you've built.",
    ctaBody:
      "Tell us about your technology, brand, or upcoming transaction and we'll outline a practical IP plan.",
  },
  {
    slug: "/data-privacy",
    eyebrow: "Service Area",
    navLabel: "Data Privacy",
    title: "Data Privacy & Protection",
    headline: "Privacy programs your teams can actually run.",
    intro:
      "We design privacy compliance that fits how your product handles data — covering GDPR, US state privacy laws, sectoral rules, vendor risk, and incident readiness.",
    metaTitle: "Data Privacy & Protection Consulting | Venus AI Consulting",
    metaDescription:
      "GDPR and US state privacy compliance, privacy program design, data-processing agreements, cross-border transfers, and incident response advisory.",
    services: [
      {
        title: "Privacy program design",
        description:
          "Data mapping, records of processing, lawful-basis analysis, retention schedules, and governance that scales with headcount.",
      },
      {
        title: "GDPR & US state privacy compliance",
        description:
          "Gap assessments, notices, consent and opt-out mechanics, DPIAs, and responses to regulator inquiries.",
      },
      {
        title: "Contracts & vendor risk",
        description:
          "DPAs, sub-processor terms, security schedules, and diligence on the vendors handling your customers' data.",
      },
      {
        title: "Cross-border transfers",
        description:
          "SCCs, transfer impact assessments, localization requirements, and structuring for multi-region deployments.",
      },
      {
        title: "Incident response",
        description:
          "Breach assessment, notification analysis across jurisdictions, regulator communications, and post-incident remediation.",
      },
      {
        title: "Data subject rights",
        description:
          "Workflows for access, deletion, and correction requests that meet deadlines without disrupting engineering.",
      },
    ],
    outcomes: [
      "Security reviews that stop stalling your sales cycle",
      "Defensible answers when a regulator or customer asks",
      "Clear retention and deletion rules engineering can implement",
      "A rehearsed response plan before you need it",
    ],
    process: [
      {
        title: "Map",
        description: "We document what data you collect, where it flows, and who touches it.",
      },
      {
        title: "Assess",
        description: "We measure that reality against the regimes that actually apply to you.",
      },
      {
        title: "Remediate",
        description: "We prioritize fixes by risk and effort, then draft the policies and contracts.",
      },
      {
        title: "Operate",
        description: "We train the team and set the review cadence that keeps the program alive.",
      },
    ],
    faqs: [
      {
        question: "Does GDPR apply to a US-only company?",
        answer:
          "It can. GDPR reaches organizations that offer goods or services to people in the EU or monitor their behavior, regardless of where the company is incorporated. We assess your actual data flows and marketing footprint rather than assuming based on where you're headquartered.",
      },
      {
        question: "What triggers US state privacy obligations?",
        answer:
          "California's thresholds turn on revenue, the volume of consumer personal information processed, and whether you derive significant revenue from sharing or selling it. Several other US states now have their own thresholds, so we review multi-state exposure together.",
      },
      {
        question: "How quickly do we have to report a data breach?",
        answer:
          "Deadlines vary — GDPR generally requires notifying the supervisory authority within 72 hours of awareness, while US state laws have their own timelines and content requirements. The practical answer is to have the assessment and notification workflow written down before an incident occurs.",
      },
      {
        question: "Can we use customer data to train AI models?",
        answer:
          "Sometimes, but it depends on your notices, lawful basis or consent posture, contractual commitments, and whether the data can be effectively de-identified. This is one of the most common places we find a mismatch between what the privacy policy says and what the product does.",
      },
    ],
    ctaHeadline: "Build a privacy program that holds up.",
    ctaBody:
      "Tell us how your product handles personal data and we'll identify the gaps worth closing first.",
  },
  {
    slug: "/ai-governance",
    eyebrow: "Service Area",
    navLabel: "AI Governance",
    title: "AI Operations, Governance & Strategy",
    headline: "Deploy AI with governance that stands up to scrutiny.",
    intro:
      "We help companies adopt and ship AI responsibly — governance frameworks, risk assessments, vendor diligence, and regulatory strategy for a fast-moving landscape.",
    metaTitle: "AI Governance & Strategy Consulting | Venus AI Consulting",
    metaDescription:
      "AI governance frameworks, EU AI Act readiness, model risk assessments, vendor diligence, and strategic advisory on deploying AI responsibly.",
    services: [
      {
        title: "AI governance frameworks",
        description:
          "Policies, intake and approval workflows, model inventories, and clear accountability for who signs off on what.",
      },
      {
        title: "Risk & impact assessments",
        description:
          "Use-case classification, bias and safety review, documentation, and testing evidence you can show a regulator or customer.",
      },
      {
        title: "EU AI Act & emerging regulation",
        description:
          "Obligation mapping by role and risk tier, readiness planning, and monitoring of state, federal, and international developments.",
      },
      {
        title: "Vendor & model diligence",
        description:
          "Review of model providers and AI features embedded in your stack, including training-data, IP, and confidentiality terms.",
      },
      {
        title: "Data & IP for AI",
        description:
          "Training-data licensing, output ownership, open-weights terms, and protecting your own models and prompts.",
      },
      {
        title: "Product advisory for AI features",
        description:
          "Disclosures, human-in-the-loop design, evaluation and logging requirements, and customer-facing AI terms.",
      },
    ],
    outcomes: [
      "A defensible record of how each AI system was reviewed",
      "Faster internal approvals instead of ad-hoc debate",
      "Enterprise AI questionnaires answered with confidence",
      "Regulatory obligations mapped before deadlines arrive",
    ],
    process: [
      {
        title: "Inventory",
        description: "We catalog the AI systems you build, buy, and quietly already use.",
      },
      {
        title: "Classify",
        description: "We tier each use case by risk and identify the obligations that attach.",
      },
      {
        title: "Govern",
        description: "We stand up the policies, review gates, and documentation templates.",
      },
      {
        title: "Monitor",
        description: "We track regulatory change and revisit high-risk systems on a set cadence.",
      },
    ],
    faqs: [
      {
        question: "Does the EU AI Act apply to us?",
        answer:
          "It can apply to providers and deployers outside the EU when the system or its output is used in the EU. Obligations scale with risk tier, so the first step is classifying each use case rather than assuming the whole company is in or out of scope.",
      },
      {
        question: "What does an AI governance program actually include?",
        answer:
          "At minimum: an inventory of AI systems, a use-case intake and approval process, risk classification criteria, documented testing and evaluation, human oversight requirements, vendor terms review, and a named owner for each system.",
      },
      {
        question: "Who is liable when an AI system gets something wrong?",
        answer:
          "Responsibility is allocated across the model provider, the deploying company, and sometimes the end user — largely through contract terms, disclosures, and how much human oversight is built in. We structure those terms and controls so the allocation is deliberate.",
      },
      {
        question: "Can we protect our models, prompts, and fine-tuning work?",
        answer:
          "Often yes, through a combination of trade-secret controls, contractual restrictions, and in some cases patents on technical implementations. What matters most is disciplined handling of weights, prompts, and evaluation data internally and with vendors.",
      },
    ],
    ctaHeadline: "Get ahead of AI regulation.",
    ctaBody:
      "Tell us where AI shows up in your business and we'll map the governance work that matters most.",
  },
];

export const practiceAreaBySlug = Object.fromEntries(
  practiceAreaPages.map((page) => [page.slug, page]),
) as Record<PracticeAreaContent["slug"], PracticeAreaContent>;
