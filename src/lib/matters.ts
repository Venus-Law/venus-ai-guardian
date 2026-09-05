export type Matter = {
  slug: string;
  category: string;
  title: string;
  summary: string;
  client: string;
  practiceArea: { label: string; to: "/intellectual-property" | "/data-privacy" | "/ai-governance" };
  metaTitle: string;
  metaDescription: string;
  challenge: string;
  approach: { title: string; description: string }[];
  outcomes: string[];
  facts: { label: string; value: string }[];
};

export const matters: Matter[] = [
  {
    slug: "patent-portfolio-buildout",
    category: "Intellectual Property",
    title: "Patent Portfolio Build-Out",
    summary:
      "Structured an invention-harvesting program and multi-jurisdiction filing strategy for a Series B hardware company.",
    client: "Series B sensor-hardware company",
    practiceArea: { label: "Intellectual Property", to: "/intellectual-property" },
    metaTitle: "Patent Portfolio Build-Out | Representative Matters | Venus AI Consulting",
    metaDescription:
      "How Venus AI Consulting built an invention-harvesting program and multi-jurisdiction patent filing strategy for a Series B hardware company.",
    challenge:
      "Rapid engineering output was outpacing the company's ability to identify protectable inventions, and filings were being made reactively without regard to the product roadmap or competitive landscape.",
    approach: [
      {
        title: "Invention harvesting cadence",
        description:
          "Established quarterly disclosure sessions with engineering leads and a lightweight scoring rubric for commercial relevance.",
      },
      {
        title: "Roadmap-aligned filing strategy",
        description:
          "Mapped filings to product releases and target markets so spend followed revenue rather than engineering enthusiasm.",
      },
      {
        title: "Docket and budget governance",
        description:
          "Installed an annual portfolio review to prune low-value families and reallocate budget toward core claims.",
      },
    ],
    outcomes: [
      "A prioritized filing plan covering three jurisdictions",
      "Predictable annual IP budget tied to product milestones",
      "Diligence-ready portfolio documentation for the next raise",
    ],
    facts: [
      { label: "Engagement", value: "Ongoing advisory retainer" },
      { label: "Scope", value: "Patents, trade secrets" },
      { label: "Stage", value: "Series B" },
    ],
  },
  {
    slug: "global-privacy-program",
    category: "Data Privacy",
    title: "Global Privacy Program",
    summary:
      "Designed a GDPR and US state privacy compliance program for a SaaS platform expanding into the EU and California markets.",
    client: "B2B SaaS platform",
    practiceArea: { label: "Data Privacy & Protection", to: "/data-privacy" },
    metaTitle: "Global Privacy Program | Representative Matters | Venus AI Consulting",
    metaDescription:
      "A GDPR and US state privacy program designed by Venus AI Consulting for a SaaS platform expanding into European and Californian markets.",
    challenge:
      "Enterprise buyers were stalling deals over privacy questionnaires the company could not answer, and data flows had never been formally mapped.",
    approach: [
      {
        title: "Data mapping and records",
        description:
          "Documented processing activities, retention periods, and sub-processors across every product surface.",
      },
      {
        title: "Policy and contract stack",
        description:
          "Rebuilt the privacy notice, DPA, and standard contractual clauses package for enterprise procurement review.",
      },
      {
        title: "Operational controls",
        description:
          "Stood up data-subject request workflows and a vendor diligence checklist owned by the security team.",
      },
    ],
    outcomes: [
      "Enterprise-ready privacy documentation package",
      "Defined DSR workflow with tracked response times",
      "Shorter security-review cycles in the sales process",
    ],
    facts: [
      { label: "Engagement", value: "Program build" },
      { label: "Scope", value: "GDPR, US state privacy laws" },
      { label: "Regions", value: "EU, US" },
    ],
  },
  {
    slug: "ai-governance-framework",
    category: "AI Governance",
    title: "AI Governance Framework",
    summary:
      "Built an end-to-end model governance framework covering intake, risk classification, and human oversight.",
    client: "Enterprise financial-services group",
    practiceArea: { label: "AI Operations & Governance", to: "/ai-governance" },
    metaTitle: "AI Governance Framework | Representative Matters | Venus AI Consulting",
    metaDescription:
      "Venus AI Consulting built a model intake, risk classification, and oversight framework for an enterprise deploying AI across business units.",
    challenge:
      "Business units were deploying AI tools independently, with no shared definition of acceptable risk and no record of which systems touched regulated data.",
    approach: [
      {
        title: "Model inventory and intake",
        description:
          "Created a single register of AI systems with a short intake form gating new deployments.",
      },
      {
        title: "Risk tiering",
        description:
          "Defined tiers keyed to regulatory exposure, data sensitivity, and impact on individuals, each with proportionate controls.",
      },
      {
        title: "Oversight and escalation",
        description:
          "Assigned accountable owners, documented human-review requirements, and set an escalation path for incidents.",
      },
    ],
    outcomes: [
      "Complete inventory of deployed and proposed AI systems",
      "Risk-tiered controls that scale with exposure",
      "Board-level reporting on AI risk posture",
    ],
    facts: [
      { label: "Engagement", value: "Framework design" },
      { label: "Scope", value: "Governance, policy" },
      { label: "Sector", value: "Financial services" },
    ],
  },
  {
    slug: "trademark-brand-protection",
    category: "Intellectual Property",
    title: "Brand Protection Program",
    summary:
      "Cleared and registered a rebranded product family across key markets and shut down counterfeit listings.",
    client: "Consumer technology brand",
    practiceArea: { label: "Intellectual Property", to: "/intellectual-property" },
    metaTitle: "Brand Protection Program | Representative Matters | Venus AI Consulting",
    metaDescription:
      "Trademark clearance, registration, and marketplace enforcement for a consumer technology brand rebranding across key markets.",
    challenge:
      "A launch-critical rebrand had been chosen by marketing without clearance, and counterfeit listings were already eroding margin on the existing line.",
    approach: [
      {
        title: "Clearance and risk triage",
        description:
          "Ran searches across target classes and jurisdictions and flagged conflicts before launch spend was committed.",
      },
      {
        title: "Registration program",
        description: "Filed a coordinated application set covering core goods and adjacent expansion categories.",
      },
      {
        title: "Marketplace enforcement",
        description:
          "Established brand-registry enrollments and a recurring takedown process handled by the operations team.",
      },
    ],
    outcomes: [
      "Launch proceeded on schedule with cleared marks",
      "Registrations secured in primary commercial markets",
      "Repeatable takedown workflow owned in-house",
    ],
    facts: [
      { label: "Engagement", value: "Project" },
      { label: "Scope", value: "Trademarks" },
      { label: "Markets", value: "US, EU, UK" },
    ],
  },
  {
    slug: "incident-response-readiness",
    category: "Data Privacy",
    title: "Incident Response Readiness",
    summary:
      "Prepared a breach-response playbook with notification decision trees and ran a tabletop exercise with leadership.",
    client: "Healthcare technology company",
    practiceArea: { label: "Data Privacy & Protection", to: "/data-privacy" },
    metaTitle: "Incident Response Readiness | Representative Matters | Venus AI Consulting",
    metaDescription:
      "Breach-response playbook, notification decision trees, and executive tabletop exercise delivered by Venus AI Consulting.",
    challenge:
      "The company had strong security tooling but no decision playbook — no one could say who decided whether an event was notifiable, or on what clock.",
    approach: [
      {
        title: "Notification decision trees",
        description:
          "Reduced overlapping state, federal, and contractual obligations into a single decision path with deadlines.",
      },
      {
        title: "Roles and privilege",
        description:
          "Defined the response team, communication channels, and how privilege is preserved during investigation.",
      },
      {
        title: "Tabletop exercise",
        description:
          "Ran a live scenario with executives and documented the gaps surfaced into a remediation list.",
      },
    ],
    outcomes: [
      "Single playbook covering all notification obligations",
      "Named decision-makers with defined authority",
      "Remediation list prioritized after live testing",
    ],
    facts: [
      { label: "Engagement", value: "Readiness project" },
      { label: "Scope", value: "Incident response" },
      { label: "Sector", value: "Health tech" },
    ],
  },
  {
    slug: "ai-vendor-diligence",
    category: "AI Governance",
    title: "AI Vendor Diligence",
    summary:
      "Created a diligence and contracting standard for third-party AI tools, including training-data and output terms.",
    client: "Multinational retailer",
    practiceArea: { label: "AI Operations & Governance", to: "/ai-governance" },
    metaTitle: "AI Vendor Diligence | Representative Matters | Venus AI Consulting",
    metaDescription:
      "A diligence and contracting standard for third-party AI vendors covering training data, output rights, and indemnities.",
    challenge:
      "Dozens of vendors were quietly adding AI features to existing products, changing how customer data was used without a corresponding contract review.",
    approach: [
      {
        title: "Diligence questionnaire",
        description:
          "A short, answerable set of questions on training data, retention, sub-processors, and model updates.",
      },
      {
        title: "Contract standards",
        description:
          "Fallback positions on output ownership, IP indemnity, and restrictions on training with customer data.",
      },
      {
        title: "Renewal triggers",
        description:
          "Flagged existing agreements for re-papering as vendors introduced generative features.",
      },
    ],
    outcomes: [
      "Consistent contracting position across business units",
      "Faster approvals for low-risk vendors",
      "Clear escalation for high-risk data uses",
    ],
    facts: [
      { label: "Engagement", value: "Standards build" },
      { label: "Scope", value: "Diligence, contracting" },
      { label: "Sector", value: "Retail" },
    ],
  },
  {
    slug: "licensing-and-ip-diligence",
    category: "Intellectual Property",
    title: "Licensing & IP Diligence",
    summary:
      "Led IP diligence and license restructuring ahead of an acquisition, resolving open-source and ownership gaps.",
    client: "Acquired analytics company",
    practiceArea: { label: "Intellectual Property", to: "/intellectual-property" },
    metaTitle: "Licensing & IP Diligence | Representative Matters | Venus AI Consulting",
    metaDescription:
      "IP diligence, open-source remediation, and license restructuring completed by Venus AI Consulting ahead of an acquisition.",
    challenge:
      "A pending acquisition surfaced unassigned contractor work, copyleft dependencies in the core product, and inbound licenses that did not survive a change of control.",
    approach: [
      {
        title: "Chain-of-title review",
        description: "Traced ownership across founders, contractors, and university collaborations, and papered the gaps.",
      },
      {
        title: "Open-source remediation",
        description: "Inventoried dependencies, isolated copyleft components, and documented compliance posture.",
      },
      {
        title: "License restructuring",
        description: "Renegotiated assignment and change-of-control terms in key inbound agreements.",
      },
    ],
    outcomes: [
      "Clean chain of title across the core product",
      "Documented open-source compliance position",
      "Diligence closed without a price adjustment",
    ],
    facts: [
      { label: "Engagement", value: "Transaction support" },
      { label: "Scope", value: "Diligence, licensing" },
      { label: "Outcome", value: "Closed" },
    ],
  },
];

export const matterCategories = ["All", "Intellectual Property", "Data Privacy", "AI Governance"] as const;

export function getMatter(slug: string): Matter | undefined {
  return matters.find((matter) => matter.slug === slug);
}
