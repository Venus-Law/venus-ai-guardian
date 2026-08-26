export type GcToolRow = {
  tool: string;
  category: string;
  capabilities: string;
  useCases: string;
  vendorNote: string;
};

export const gcToolRows: GcToolRow[] = [
  {
    tool: "Claude (Claude for Legal)",
    category: "General-purpose LLM + legal workflow plugins",
    capabilities:
      "Contract drafting/redlining, NDA triage, compliance checks, meeting briefings, vendor/contract status checks, legal research memos; connects to Box, DocuSign, Slack, and more.",
    useCases:
      "Day-to-day GC workhorse: first-pass contract review, NDA triage (green/yellow/red), meeting prep, compliance checks on new initiatives, drafting routine correspondence.",
    vendorNote:
      "Anthropic. Launched as \u201CClaude for Legal\u201D May 2026 with 12 plugins / 20 connectors. Infrastructure-agnostic.",
  },
  {
    tool: "ChatGPT Enterprise (GPT-5.5)",
    category: "General-purpose LLM",
    capabilities:
      "Drafting, summarization, brainstorming, broad knowledge synthesis; benchmarked as the most accurate general LLM with the fewest fabricated citations.",
    useCases:
      "Drafting non-privileged correspondence, summarizing long records, brainstorming negotiation positions, policy first drafts.",
    vendorNote: "OpenAI. Still requires human citation verification for legal claims.",
  },
  {
    tool: "Gemini 3.1 Pro",
    category: "General-purpose LLM",
    capabilities: "Very large context window; strong on long-document analysis.",
    useCases:
      "Reviewing very large document sets (bulk diligence files, long regulatory filings) in a single pass.",
    vendorNote: "Google. Highest lock-in if not already on Google Workspace.",
  },
  {
    tool: "Thomson Reuters CoCounsel",
    category: "AI legal research assistant",
    capabilities:
      "Deep Research and Tabular Analysis grounded in Westlaw + Practical Law citations; large-document review.",
    useCases:
      "Primary legal research, memo drafting with verifiable citations, quick research answers to business-team questions.",
    vendorNote:
      "Thomson Reuters (absorbed Casetext, 2023). Best if the team already licenses Westlaw.",
  },
  {
    tool: "Lexis+ with Protégé",
    category: "AI legal research assistant",
    capabilities:
      "Research grounded in Lexis primary/secondary sources, Shepard's citation validation, Practical Guidance.",
    useCases:
      "Primary and secondary law research with citation-checked output; regulatory research.",
    vendorNote:
      "LexisNexis (rebranded from Lexis+ AI, Feb 2026). Best if already licensing Lexis.",
  },
  {
    tool: "Spellbook",
    category: "AI contract drafting/redlining (Word add-in)",
    capabilities:
      "Redlines and flags risk directly inside Microsoft Word using GPT-based models; no separate platform required.",
    useCases:
      "First-pass drafting and redlining of NDAs, vendor agreements, and other routine commercial contracts for lean legal teams.",
    vendorNote:
      "Spellbook. Good fit when the team wants to stay inside Word rather than adopt a new platform.",
  },
  {
    tool: "Ironclad",
    category: "Contract lifecycle management (CLM) with an AI layer",
    capabilities:
      "Automated intake/approval routing, AI-assisted playbook review, searchable repository, obligation management, audit trails.",
    useCases:
      "Managing high volumes of commercial contracts end to end: intake, negotiation, approval, signature, and post-signature obligation tracking.",
    vendorNote: "Ironclad. Retrofitted AI onto an established workflow engine (2014-era platform).",
  },
  {
    tool: "Harvey",
    category: "Enterprise legal AI (complex transactional/diligence)",
    capabilities:
      "Multi-document synthesis, agentic workflows for complex due diligence and transactional review.",
    useCases:
      "Large or complex M&A/financing deals where outside counsel and in-house teams need synthesized analysis across many documents.",
    vendorNote:
      "Harvey AI. Priced for large organizations/high deal volume; often accessed via an outside counsel relationship.",
  },
  {
    tool: "Luminance",
    category: "AI document review (M&A/due diligence)",
    capabilities:
      "Purpose-built for bulk contract review; surfaces anomalies and outliers across large document sets.",
    useCases:
      "M&A data-room review, portfolio contract audits, large-scale due diligence document triage.",
    vendorNote: "Luminance. Category leader for bulk diligence review alongside Harvey.",
  },
  {
    tool: "RelativityOne / Everlaw",
    category: "AI e-discovery & litigation hold",
    capabilities:
      "AI-assisted review, analytics, legal hold management, and investigations tooling at scale.",
    useCases:
      "Litigation holds, document review for litigation and investigations, regulatory inquiries requiring defensible collection and review.",
    vendorNote:
      "Relativity (market share leader, more admin-heavy) vs. Everlaw (easier self-service, better fit for smaller in-house teams).",
  },
  {
    tool: "Compliance.ai (Archer) / MetricStream",
    category: "AI regulatory change management & GRC",
    capabilities:
      "NLP scanning of regulatory sources for updates, mapping changes to internal controls, automated policy-gap alerts.",
    useCases:
      "Monitoring regulatory change across jurisdictions, flagging policy misalignment, supporting SOC 2 / ISO 27001 / HIPAA-style compliance programs.",
    vendorNote:
      "Compliance.ai is now part of Archer; MetricStream is a separate established GRC vendor. Most valuable for regulated industries.",
  },
  {
    tool: "In-house-specific AI platforms (e.g., GC AI, Vaquill AI)",
    category: "All-in-one in-house legal AI assistant",
    capabilities:
      "Drafting, redlining, matter tracking, and review workflows built specifically around corporate legal department tasks.",
    useCases:
      "Teams wanting a single tool spanning drafting, review, and light matter management, purpose-built for in-house (not law-firm) workflows.",
    vendorNote:
      "Vendor-published benchmarks (e.g., self-reported task scores) should be independently verified before relying on them.",
  },
];

export const gcToolCaveats: string[] = [
  "All general-purpose and legal-specific LLMs still fabricate citations at a non-trivial rate; any output involving case law, statutes, or regulatory citations requires human verification before reliance.",
  "Vendor-published benchmarks are self-reported and should be independently verified, not treated as neutral third-party results.",
  "Tool selection should also weigh data governance: where documents and prompts are processed and retained, cross-border transfer restrictions, and outside counsel guideline (OCG) compatibility.",
];
