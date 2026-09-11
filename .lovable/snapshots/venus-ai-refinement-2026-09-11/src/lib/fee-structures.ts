export type FeeStructure = {
  slug: string;
  name: string;
  tagline: string;
  bestFor: string;
  howItWorks: string;
  includes: string[];
  considerations: string;
  /** Primary engagement models shown first; the rest are additional structures. */
  primary?: boolean;
};

export const feeStructures: FeeStructure[] = [
  {
    slug: "flat-fee-matter",
    name: "Projects",
    tagline: "One agreed price for a defined piece of work.",
    primary: true,
    bestFor:
      "Discrete, well-scoped work: an AI opportunity assessment, a policy build, a vendor evaluation, a workflow deployment.",
    howItWorks:
      "We scope the project, agree a fixed price and timeline in writing before work begins, and bill it in one or two installments. Out-of-scope requests are quoted separately rather than silently added.",
    includes: [
      "Written scope and deliverable list",
      "Fixed price agreed in advance",
      "Defined revision rounds",
      "Third-party costs billed at cost",
    ],
    considerations:
      "Works best where the scope is stable. Projects that expand materially are re-scoped as a new fixed fee or moved to another structure.",
  },
  {
    slug: "monthly-subscription",
    name: "Advisory Retainers",
    tagline: "A recurring monthly fee for ongoing access and a set volume of work.",
    primary: true,
    bestFor:
      "Teams that need steady advisory support — vendor questions, governance decisions, adoption guidance — without hiring in-house or watching the clock.",
    howItWorks:
      "A fixed monthly fee covers an agreed scope: a defined volume of work, response-time commitments, and standing availability for questions. Reviewed quarterly and adjusted as the volume shifts.",
    includes: [
      "Named point of contact",
      "Agreed response times",
      "Defined monthly work allowance",
      "Quarterly scope and usage review",
    ],
    considerations:
      "Requires a minimum term (commonly three to six months) so both sides can calibrate volume. Large projects sit outside the retainer and are quoted separately.",
  },
  {
    slug: "phased-fixed-fee",
    name: "Transformation Programs",
    tagline: "A larger program broken into separately priced stages.",
    primary: true,
    bestFor:
      "Multi-stage programs: an enterprise AI governance build, a company-wide adoption roadmap, an operating-model redesign.",
    howItWorks:
      "The engagement is divided into phases — assessment, design, implementation, rollout — each with its own price, deliverable, and go/no-go decision point. You approve each phase before it starts.",
    includes: [
      "Per-phase pricing and deliverables",
      "Decision point between phases",
      "Freedom to pause or stop after any phase",
      "Consolidated program roadmap",
    ],
    considerations:
      "The first phase is often priced low because its purpose is to size the rest of the work accurately.",
  },
  {
    slug: "capped-fee",
    name: "Capped Fee",
    tagline: "Hourly billing with a ceiling you agree to in advance.",
    bestFor:
      "Work with real uncertainty — a negotiation, a regulatory inquiry, diligence support — where you still need budget certainty.",
    howItWorks:
      "We bill against agreed hourly rates but never exceed the cap without your written approval. If the matter resolves quickly, you pay only for the time used.",
    includes: [
      "Written cap agreed up front",
      "Regular burn-rate reporting",
      "Advance notice before approaching the cap",
      "You keep the savings if the work runs short",
    ],
    considerations:
      "Caps are set per matter or per phase, not open-ended across a relationship, so both sides stay aligned on scope.",
  },
  {
    slug: "portfolio-fixed-fee",
    name: "Portfolio Fixed Fee",
    tagline: "An annual fee to manage a defined IP or data portfolio.",
    bestFor:
      "Trademark and patent portfolios, data processing inventories, or vendor registers that need continuous maintenance.",
    howItWorks:
      "An annual or quarterly fee covers docketing, renewals, watch reporting, and routine maintenance for an agreed portfolio size, with a stated rate for additions during the term.",
    includes: [
      "Docketing and deadline management",
      "Routine renewals and filings",
      "Periodic portfolio reporting",
      "Stated per-item rate for growth",
    ],
    considerations:
      "Official, agency, and foreign associate fees are passed through at cost and are not part of the fixed fee.",
  },
  {
    slug: "success-component",
    name: "Reduced Rate Plus Success Component",
    tagline: "A lower base fee paired with a bonus tied to an agreed outcome.",
    bestFor:
      "Licensing and enforcement work, or transactions where a defined result — a signed license, a resolved dispute, a closed deal — is measurable.",
    howItWorks:
      "You pay a discounted base fee during the work and an agreed success component when the defined milestone is met. Both the milestone and the amount are documented before the engagement starts.",
    includes: [
      "Discounted base rate",
      "Objectively defined success milestone",
      "Success amount fixed in advance",
      "Shared incentive on the result",
    ],
    considerations:
      "Availability depends on the matter type and applicable professional conduct rules; not every matter can carry a contingent component.",
  },
  {
    slug: "project-retainer",
    name: "Project Retainer with True-Up",
    tagline: "A prepaid block of work reconciled at the end.",
    bestFor:
      "Teams that want to start immediately while the full scope is still forming — early-stage product launches, incident response readiness, diligence sprints.",
    howItWorks:
      "You prepay an agreed retainer. Work is drawn against it at agreed rates, with a reconciliation at the close of the project: unused amounts roll forward or are refunded, and overages are approved in advance.",
    includes: [
      "Immediate start on approved work",
      "Transparent draw-down statements",
      "Roll-forward or refund of unused funds",
      "No overage without written approval",
    ],
    considerations:
      "Best paired with a scoping call so the initial retainer is sized realistically rather than guessed.",
  },
];

export const feeFaqs: { question: string; answer: string }[] = [
  {
    question: "Can these structures be combined?",
    answer:
      "Yes. Most engagements blend two — for example, a phased fixed fee for a governance build followed by a monthly subscription for ongoing support, or a portfolio fixed fee alongside capped-fee project work.",
  },
  {
    question: "Are hourly rates still available?",
    answer:
      "Yes. Traditional hourly billing remains available for matters that genuinely cannot be scoped in advance, and we will say so plainly when that is the case.",
  },
  {
    question: "What is not covered by a fixed or subscription fee?",
    answer:
      "Third-party costs — government and agency filing fees, foreign associate fees, court costs, expert fees, and travel — are passed through at cost and identified before they are incurred.",
  },
  {
    question: "How do we agree on the right structure?",
    answer:
      "We start with a short scoping conversation about the work, the timeline, and the budget you need to plan around, then propose one or two structures in writing before any work begins.",
  },
];
