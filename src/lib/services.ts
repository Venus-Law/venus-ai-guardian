export type ServiceContent = {
  slug: "strategy" | "implementation" | "governance" | "tools";
  path: "/services/strategy" | "/services/implementation" | "/services/governance" | "/services/tools";
  level: string;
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

export const servicePages: ServiceContent[] = [
  {
    slug: "strategy",
    path: "/services/strategy",
    level: "Decide",
    eyebrow: "Capability",
    navLabel: "AI Strategy",
    title: "AI Strategy",
    headline: "Decide where AI creates real value.",
    intro:
      "Identify high-value AI opportunities, develop an adoption roadmap, evaluate vendors, prioritize initiatives, and align AI investment with business goals.",
    metaTitle: "AI Strategy Consulting | Venus AI",
    metaDescription:
      "Executive AI strategy: opportunity assessment, build-versus-buy analysis, vendor evaluation, adoption roadmap, budget modeling, and board-ready materials.",
    services: [
      {
        title: "Opportunity assessment",
        description:
          "Where AI would move a number in your business — and where it would only add cost, risk, and noise.",
      },
      {
        title: "Build, buy, or wait",
        description:
          "An honest comparison of off-the-shelf tools, configured platforms, and custom builds, with real cost ranges.",
      },
      {
        title: "Vendor evaluation",
        description:
          "Structured scoring of AI vendors on capability, security, data handling, cost, and viability before you commit.",
      },
      {
        title: "Adoption roadmap",
        description:
          "A sequenced twelve-month plan with owners, dependencies, and decision points your leadership can hold.",
      },
      {
        title: "Investment modeling",
        description: "What the program costs, what it returns, and how much confidence each number deserves.",
      },
      {
        title: "Executive advisory",
        description: "An ongoing seat at the table for the AI decisions that come up between projects.",
      },
    ],
    outcomes: [
      "A ranked list of AI opportunities with expected business impact",
      "A clear build, buy, or wait call on each one",
      "A twelve-month roadmap with owners and checkpoints",
      "A defensible budget you can take to a board or investor",
      "Clear language for customers and investors on how you manage AI",
    ],
    process: [
      { title: "Listen", description: "Interviews with the people who own the outcomes you care about." },
      { title: "Analyze", description: "We size the opportunities and the risks against your real constraints." },
      { title: "Recommend", description: "A written strategy with sequencing and cost ranges." },
      { title: "Revisit", description: "Quarterly reviews as the technology and the market move." },
    ],
    faqs: [
      {
        question: "How is strategy different from implementation?",
        answer:
          "Strategy decides what is worth doing. Implementation does it. Most clients start with a short strategy engagement and then implement the top one or two initiatives.",
      },
      {
        question: "How long is a strategy engagement?",
        answer:
          "Usually three to six weeks, ending in a written strategy and a working session with your leadership team.",
      },
      {
        question: "Do you work with private equity and venture-backed companies?",
        answer:
          "Yes. Sponsor-backed businesses often need an AI plan that survives diligence and a board conversation, which is exactly what this engagement produces.",
      },
    ],
    ctaHeadline: "Pressure-test your AI plan.",
    ctaBody:
      "Bring us the plan you have — or the question you have not been able to answer — and we will tell you what we would do.",
  },
  {
    slug: "implementation",
    path: "/services/implementation",
    level: "Execute",
    eyebrow: "Capability",
    navLabel: "AI Implementation",
    title: "AI Implementation",
    headline: "Move from experimentation to execution.",
    intro:
      "Design and deploy the workflows, tools, automations, and integrations that turn AI from a pilot into part of how your business operates.",
    metaTitle: "AI Implementation Services | Venus AI",
    metaDescription:
      "Hands-on AI implementation: tool selection, configuration, integration, secure rollout, workflow automation, training, and adoption support.",
    services: [
      {
        title: "Tool selection",
        description:
          "A short, honest comparison of the tools that fit your work, your budget, and your data-sensitivity level.",
      },
      {
        title: "Configuration & integration",
        description:
          "Systems configured around your templates, terminology, and approval steps, connected to the tools you already run.",
      },
      {
        title: "Workflow automation",
        description:
          "Intake, review, approval, reporting — connected end to end so the time saved is measurable, not theoretical.",
      },
      {
        title: "Secure rollout",
        description:
          "Access controls, data-handling rules, retention settings, and an acceptable-use standard your team can actually follow.",
      },
      {
        title: "Training & enablement",
        description:
          "Practical sessions for the people who use the tools daily, plus a prompt library built around your real tasks.",
      },
      {
        title: "Adoption support",
        description: "Post-launch reviews to fix what is not sticking, retire what is unused, and expand what works.",
      },
    ],
    outcomes: [
      "Working systems your team uses without being reminded to",
      "A measured before-and-after on the workflows you targeted",
      "Clear rules on what may and may not go into an AI tool",
      "Trained staff and a prompt library tailored to your work",
      "Documentation your operations and security teams can stand behind",
    ],
    process: [
      { title: "Discovery", description: "We map how work moves today and where the friction actually is." },
      { title: "Pilot", description: "One workflow, one small group, a fixed window — proof before spend." },
      { title: "Rollout", description: "Configuration, controls, integration, and training across the wider team." },
      { title: "Tune", description: "We review usage and results, then adjust the setup and the guardrails." },
    ],
    faqs: [
      {
        question: "Do we need to have chosen tools already?",
        answer:
          "No. Most engagements start with selection. If you have already bought something, we work with what you have and tell you plainly if it is the wrong fit.",
      },
      {
        question: "How long does implementation take?",
        answer:
          "A single-workflow pilot usually runs two to four weeks. A broader rollout typically runs one to three months depending on size and approval process.",
      },
      {
        question: "Will this disrupt how our team already works?",
        answer:
          "We design around your existing steps rather than replacing them. The goal is fewer clicks in the same process, not a new process to learn.",
      },
    ],
    ctaHeadline: "Ready to put AI to work?",
    ctaBody:
      "Tell us the workflow that costs your team the most time. We will tell you whether AI is the right answer and what it would take to do it properly.",
  },
  {
    slug: "governance",
    path: "/services/governance",
    level: "Control",
    eyebrow: "Capability",
    navLabel: "AI Governance",
    title: "AI Governance",
    headline: "AI governance consulting for financial services, healthcare, and legal teams.",
    intro:
      "Turn scattered AI use into clear ownership, practical review steps, and documentation your customers can evaluate. We help mid-market teams inventory AI systems, prioritize risks, and put workable policies and vendor oversight in place.",
    metaTitle: "AI Governance Consulting & AI Vendor Risk Assessment | Venus AI",
    metaDescription:
      "Founder-led AI governance consulting for financial services, healthcare, and legal teams. Explore AI inventory, vendor risk assessment, and the Readiness Sprint.",
    services: [
      {
        title: "Program design",
        description:
          "A right-sized structure: who owns AI decisions, how systems get approved, and what gets escalated.",
      },
      {
        title: "System inventory",
        description:
          "A living record of the AI and data systems in use, who owns each one, what data it touches, and its risk level.",
      },
      {
        title: "Risk classification",
        description: "A simple tiering model so low-risk uses move fast and high-risk uses get real review.",
      },
      {
        title: "Policy set",
        description:
          "Acceptable use, human review, disclosure, retention, and incident response — written in plain English.",
      },
      {
        title: "Vendor & model oversight",
        description:
          "Diligence questions, contract terms to ask for, and a review cadence for third-party models and tools.",
      },
      {
        title: "Privacy & regulatory readiness",
        description:
          "Data protection alignment and evidence packs for the questions customers, auditors, and regulators ask.",
      },
    ],
    outcomes: [
      "An inventory of identified AI systems, their owners, data use, and risk levels",
      "Documented approval paths and human-review checkpoints",
      "Practical acceptable-use, privacy, and oversight policies",
      "Readiness documentation for customer, vendor, and security reviews",
      "A prioritized remediation roadmap with owners and next steps",
    ],
    process: [
      { title: "Assess", description: "We score your current program across governance, data, vendors, and people." },
      { title: "Prioritize", description: "A sequenced plan for the next 30, 90, and 180 days." },
      { title: "Build", description: "Policies, inventory, and review gates put in place with your owners." },
      { title: "Operate", description: "Recurring reviews so the program stays true as systems change." },
    ],
    faqs: [
      {
        question: "Is this a fit for our team?",
        answer:
          "We focus on mid-market financial services, healthcare, and legal organizations. This is a useful starting point when AI use is expanding without clear ownership, a customer is asking governance questions, or vendor reviews are holding up a decision. You do not need a mature AI program to start a conversation.",
      },
      {
        question: "Can you help with an AI questionnaire or vendor review?",
        answer:
          "Yes. The AI Deal-Readiness Sprint focuses on governance readiness and documentation for vendor, customer, and security reviews. It includes an inventory, gap assessment, risk prioritization, policy and oversight recommendations, a remediation roadmap, and a readiness documentation package. The published scope and price are on our Engagement Models page. It supports readiness, not a guarantee of questionnaire approval, certification, or compliance.",
      },
      {
        question: "What happens after I send an inquiry?",
        answer:
          "Our founder reviews your challenge and follows up to discuss fit, priorities, and whether a fixed-scope Sprint or ongoing advisory is appropriate. Scope, deliverables, and terms are agreed in a written statement of work before work begins. Sending an inquiry does not create a consulting engagement.",
      },
      {
        question: "We are small — is governance overkill?",
        answer:
          "A small company needs a small program, not no program. Often that is one inventory, three policies, and one recurring review. Customers increasingly ask before they sign.",
      },
      {
        question: "What frameworks do you work from?",
        answer:
          "Widely recognized frameworks such as the NIST AI Risk Management Framework and ISO/IEC 42001, adapted to your size and sector.",
      },
      {
        question: "Is this legal advice?",
        answer:
          "No. Venus AI provides strategic, operational, technology, and governance consulting. Where an engagement requires formal legal advice or representation, that work is provided separately by qualified legal counsel.",
      },
    ],
    ctaHeadline: "Discuss your AI governance challenge.",
    ctaBody: "Work directly with our founder. Tell us what prompted your inquiry, which AI tools or workflows are involved, and any customer review or decision deadline. We’ll discuss fit and a practical starting scope. Please keep details non-confidential.",
  },
  {
    slug: "tools",
    path: "/services/tools",
    level: "Build",
    eyebrow: "Capability",
    navLabel: "AI Tools & Solutions",
    title: "AI Tools & Solutions",
    headline: "Practical systems, built for the way you work.",
    intro:
      "Internal tools, assessments, policy builders, knowledge systems, and custom AI workflows — developed and deployed around your business rather than a vendor's roadmap.",
    metaTitle: "AI Tools & Custom Solutions | Venus AI",
    metaDescription:
      "Custom AI tools and solutions: internal assistants, knowledge systems, assessments, policy builders, document workflows, and workflow automation.",
    services: [
      {
        title: "Internal knowledge assistants",
        description:
          "Answer engines built on your own documents, with citations and controls over what each team can see.",
      },
      {
        title: "Document & contract workflows",
        description:
          "First-pass drafting and structured review built on your templates, with a clear human approval step.",
      },
      {
        title: "Policy builders",
        description:
          "Generate AI-use, data-handling, and vendor policies aligned to recognized frameworks, ready to adapt.",
      },
      {
        title: "Assessments & scoring tools",
        description:
          "Program assessments, vendor scorecards, and risk questionnaires that produce a report rather than a spreadsheet.",
      },
      {
        title: "Content and claim review",
        description:
          "Screen campaign copy, claims, and product specs for risk before publication, with a clear report.",
      },
      {
        title: "Custom builds",
        description: "If the tool you need does not exist yet, we scope it, build it, and put it into production.",
      },
    ],
    outcomes: [
      "Working software, not a slide deck",
      "Tools configured to your templates and terminology",
      "Consistent output across everyone who touches the work",
      "A record of what was reviewed, when, and on what basis",
      "A build you own and can extend",
    ],
    process: [
      { title: "Scope", description: "We agree what is worth building first and what success looks like." },
      { title: "Prototype", description: "A working version in front of real users quickly." },
      { title: "Deploy", description: "Access, data handling, and integration into daily work." },
      { title: "Support", description: "Ongoing tuning as your templates, data, and obligations change." },
    ],
    faqs: [
      {
        question: "Do these tools replace professional judgment?",
        answer:
          "No. They produce drafts and structured summaries so a qualified person can review faster. They are informational and are not legal advice.",
      },
      {
        question: "Can you use our own templates and data?",
        answer: "Yes — that is what makes the output usable. Configuration around your material is part of the build.",
      },
      {
        question: "Where does our data go?",
        answer:
          "We configure retention and data-handling settings as part of deployment and document exactly what is stored and for how long.",
      },
    ],
    ctaHeadline: "Have something worth building?",
    ctaBody:
      "Describe the workflow or the question your team keeps re-answering. We will tell you what it would take to build it properly.",
  },
];

export const getServicePage = (slug: string) => servicePages.find((page) => page.slug === slug);
