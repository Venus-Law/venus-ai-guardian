export type ServiceContent = {
  slug: "implementation" | "legal-tech" | "governance" | "strategy";
  path: "/services/implementation" | "/services/legal-tech" | "/services/governance" | "/services/strategy";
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
    slug: "implementation",
    path: "/services/implementation",
    level: "Start here",
    eyebrow: "Services",
    navLabel: "Implementation",
    title: "Implementation",
    headline: "Get AI working inside your business — safely.",
    intro:
      "We help teams pick the right AI tools, configure them for the way they actually work, and roll them out with the guardrails, training, and documentation that keep everyone comfortable.",
    metaTitle: "AI Implementation Services | Venus AI Consulting",
    metaDescription:
      "Hands-on AI implementation: tool selection, configuration, secure rollout, staff training, and adoption support for teams putting AI to work.",
    services: [
      {
        title: "Tool selection",
        description:
          "A short, honest comparison of the AI tools that fit your work, your budget, and your data-sensitivity level — with a recommendation you can act on.",
      },
      {
        title: "Configuration & setup",
        description:
          "We configure the tools around your templates, terminology, and approval steps so the output is usable on day one instead of month three.",
      },
      {
        title: "Secure rollout",
        description:
          "Access controls, data-handling rules, retention settings, and a written acceptable-use standard that your team can follow without a lawyer in the room.",
      },
      {
        title: "Training & enablement",
        description:
          "Practical sessions for the people who will use the tools daily, plus a starter prompt library built around your real tasks.",
      },
      {
        title: "Workflow automation",
        description:
          "We connect the pieces — intake, review, approval, filing — so the time you save is real and measurable, not theoretical.",
      },
      {
        title: "Adoption support",
        description:
          "Check-ins after launch to fix what is not sticking, retire what is not used, and expand what is working.",
      },
    ],
    outcomes: [
      "A shortlist of tools chosen for your work, not for a vendor's roadmap",
      "Configured, tested systems your team can use immediately",
      "Clear rules on what may and may not be put into an AI tool",
      "Trained staff and a prompt library tailored to your tasks",
      "A measured before-and-after on the time each workflow takes",
    ],
    process: [
      {
        title: "Discovery",
        description: "We map how work moves through your team today and where the friction actually is.",
      },
      {
        title: "Pilot",
        description: "One workflow, one small group, a fixed window — proof before spend.",
      },
      {
        title: "Rollout",
        description: "Configuration, controls, and training across the wider team.",
      },
      {
        title: "Tune",
        description: "We review usage and results, then adjust the setup and the guardrails.",
      },
    ],
    faqs: [
      {
        question: "Do we need to have picked our tools already?",
        answer:
          "No. Most engagements start with selection. If you have already bought something, we work with what you have and tell you plainly if it is the wrong fit.",
      },
      {
        question: "How long does an implementation take?",
        answer:
          "A single-workflow pilot usually runs two to four weeks. A broader rollout across several teams typically runs one to three months depending on your size and approval process.",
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
    slug: "legal-tech",
    path: "/services/legal-tech",
    level: "Build",
    eyebrow: "Services",
    navLabel: "Legal Tech & Tools",
    title: "Legal Tech & Tools",
    headline: "Purpose-built tools for contract and compliance work.",
    intro:
      "Contract builders, policy builders, review assistants, and monitoring dashboards — configured for your business, your templates, and your risk tolerance.",
    metaTitle: "Legal Tech & AI Tools | Venus AI Consulting",
    metaDescription:
      "Configured AI tools for contract drafting, policy building, marketing content review, vendor assessment, and regulatory monitoring.",
    services: [
      {
        title: "Contract Builder",
        description:
          "Draft first-pass agreements from your own inputs and templates, with a plain-English summary of what still needs human review.",
      },
      {
        title: "Policy Builder",
        description:
          "Generate AI-use, data-handling, and vendor policies aligned to recognized frameworks, ready for your team to adapt.",
      },
      {
        title: "Marketing Content Review",
        description:
          "Screen campaign copy, claims, and product specs for risk before publication, with a green / yellow / red report.",
      },
      {
        title: "Vendor Assessment",
        description:
          "A structured questionnaire and scoring model for evaluating AI and data vendors before you sign.",
      },
      {
        title: "Compliance Monitor",
        description:
          "Track the regulatory developments that matter to your business and route updates to email or the tools your team already uses.",
      },
      {
        title: "Custom builds",
        description:
          "If the tool you need does not exist yet, we scope, build, and configure it around your workflow.",
      },
    ],
    outcomes: [
      "A first draft in minutes instead of a blank page",
      "Consistent output across everyone who touches the work",
      "Fewer round trips to outside counsel on routine documents",
      "A record of what was reviewed, when, and on what basis",
      "Tools configured to your templates rather than generic samples",
    ],
    process: [
      { title: "Scope", description: "We agree which documents and reviews are worth automating first." },
      { title: "Configure", description: "Your templates, clauses, and approval rules go into the tool." },
      { title: "Test", description: "We run real past matters through it and compare the output." },
      { title: "Support", description: "Ongoing tuning as your templates and obligations change." },
    ],
    faqs: [
      {
        question: "Do these tools replace a lawyer?",
        answer:
          "No. They produce drafts and structured summaries for informational purposes so that a qualified professional can review faster. They are not legal advice and do not create a consultant-client relationship.",
      },
      {
        question: "Can you use our own templates?",
        answer:
          "Yes — that is the point. Configuring the tools around your existing forms is what makes the output usable.",
      },
      {
        question: "Where does our data go?",
        answer:
          "We configure retention and data-handling settings as part of setup and document exactly what is stored and for how long.",
      },
    ],
    ctaHeadline: "Want to see the tools on your own documents?",
    ctaBody:
      "Send us a representative agreement or campaign and we will show you what the tools produce and where the limits are.",
  },
  {
    slug: "governance",
    path: "/services/governance",
    level: "Control",
    eyebrow: "Services",
    navLabel: "Governance",
    title: "Governance",
    headline: "Know who decides, who reviews, and who is accountable.",
    intro:
      "Practical AI and data governance for companies that need a defensible program without a compliance department — policies, inventories, review gates, and reporting that people actually follow.",
    metaTitle: "AI & Data Governance Consulting | Venus AI Consulting",
    metaDescription:
      "AI governance program design: policy, system inventory, risk classification, review gates, vendor oversight, and board-ready reporting.",
    services: [
      {
        title: "Program design",
        description:
          "A right-sized governance structure: who owns AI decisions, how systems get approved, and what gets escalated.",
      },
      {
        title: "System inventory",
        description:
          "A living record of the AI and data systems in use, who owns each one, what data it touches, and its risk level.",
      },
      {
        title: "Policy set",
        description:
          "Acceptable use, human review, disclosure, retention, and incident-response policies written in plain English.",
      },
      {
        title: "Risk classification",
        description:
          "A simple tiering model so low-risk uses move fast and high-risk uses get the review they need.",
      },
      {
        title: "Vendor oversight",
        description:
          "Diligence questions, contract terms to ask for, and an ongoing review cadence for third-party AI.",
      },
      {
        title: "Reporting",
        description:
          "Dashboards and summaries your leadership, customers, and auditors can read without translation.",
      },
    ],
    outcomes: [
      "A written, current inventory of every AI system in use",
      "Clear approval paths that do not stall the business",
      "Policies staff can follow without asking what they mean",
      "Evidence you can hand to a customer or auditor on request",
      "Early warning when a system drifts outside its approved use",
    ],
    process: [
      { title: "Assess", description: "We score your current program across governance, data, vendors, and people." },
      { title: "Prioritize", description: "A sequenced plan for the next 30, 90, and 180 days." },
      { title: "Build", description: "Policies, inventory, and review gates put in place with your owners." },
      { title: "Operate", description: "Recurring reviews so the program stays true as systems change." },
    ],
    faqs: [
      {
        question: "We are small — is governance overkill?",
        answer:
          "A small company needs a small program, not no program. Often that is one inventory, three policies, and one recurring review. Customers increasingly ask for it before they sign.",
      },
      {
        question: "What frameworks do you work from?",
        answer:
          "We work from widely recognized frameworks such as the NIST AI Risk Management Framework and ISO/IEC 42001, adapted to your size and sector.",
      },
      {
        question: "Can we start with just the assessment?",
        answer:
          "Yes. Our free AI Program Assessment gives you a scored profile and a prioritized plan before you commit to anything.",
      },
    ],
    ctaHeadline: "Find out where your program stands.",
    ctaBody:
      "Start with the assessment or talk to us about building a governance program sized to your business.",
  },
  {
    slug: "strategy",
    path: "/services/strategy",
    level: "Advise",
    eyebrow: "Services",
    navLabel: "Strategy",
    title: "Strategy",
    headline: "Decide where AI is worth the investment.",
    intro:
      "Advisory work for leaders deciding what to build, what to buy, what to leave alone, and how to explain the plan to a board, an investor, or a customer.",
    metaTitle: "AI Strategy Advisory | Venus AI Consulting",
    metaDescription:
      "Executive AI strategy advisory: opportunity assessment, build-versus-buy analysis, roadmap, budget modeling, and board-ready communication.",
    services: [
      {
        title: "Opportunity assessment",
        description:
          "Where AI would actually move a number in your business, and where it would only add cost and risk.",
      },
      {
        title: "Build vs. buy",
        description:
          "An honest comparison of off-the-shelf tools, configured platforms, and custom builds, with real cost ranges.",
      },
      {
        title: "Roadmap",
        description:
          "A sequenced twelve-month plan with owners, dependencies, and decision points you can revisit.",
      },
      {
        title: "Budget modeling",
        description:
          "What the program costs, what it saves, and how confident you should be in each number.",
      },
      {
        title: "Board & investor communication",
        description:
          "Materials that explain your AI posture to people who will ask hard questions about risk.",
      },
      {
        title: "Fractional advisory",
        description:
          "An ongoing seat at the table for the decisions that come up between projects.",
      },
    ],
    outcomes: [
      "A ranked list of AI opportunities with expected impact",
      "A clear build, buy, or wait recommendation for each one",
      "A twelve-month roadmap with owners and checkpoints",
      "A defensible budget you can take to your board",
      "Language for customers and investors on how you manage AI risk",
    ],
    process: [
      { title: "Listen", description: "Interviews with the people who own the outcomes you care about." },
      { title: "Analyze", description: "We size the opportunities and the risks against your actual constraints." },
      { title: "Recommend", description: "A written strategy with sequencing and cost ranges." },
      { title: "Revisit", description: "Quarterly reviews as the technology and the rules move." },
    ],
    faqs: [
      {
        question: "How is this different from implementation?",
        answer:
          "Strategy decides what is worth doing. Implementation does it. Many clients start with a short strategy engagement and then move into implementation on the top one or two items.",
      },
      {
        question: "How long is a strategy engagement?",
        answer: "Usually three to six weeks, ending in a written strategy and a working session with your leadership.",
      },
      {
        question: "Do you also advise on the legal side?",
        answer:
          "We advise on AI operations, governance, and risk. When a matter calls for legal advice, we say so and work alongside your counsel.",
      },
    ],
    ctaHeadline: "Let's pressure-test your AI plan.",
    ctaBody:
      "Bring us the plan you have — or the question you have not been able to answer — and we will tell you what we would do.",
  },
];

export const getServicePage = (slug: string) => servicePages.find((page) => page.slug === slug);
