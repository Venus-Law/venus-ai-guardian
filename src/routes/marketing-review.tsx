import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ChevronDown,
  ClipboardCopy,
  Download,
  Loader2,
  Scale,
} from "lucide-react";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { breadcrumbScript } from "@/lib/breadcrumbs";
import { downloadMarketingReviewPdf } from "@/lib/marketing-review-pdf";
import { ToolPrivacyNotice } from "@/components/ToolPrivacyNotice";

export const Route = createFileRoute("/marketing-review")({
  head: () => ({
    meta: [
       { title: "Marketing Content Review | Venus AI" },
      {
        name: "description",
        content:
           "AI-assisted marketing content review for claims, disclosures, privacy, and channel-specific compliance risk.",
      },
       { property: "og:title", content: "Marketing Content Review | Venus AI" },
      {
        property: "og:description",
        content:
          "Screen marketing content for claims substantiation, disclosure, privacy, and channel compliance risk.",
      },
      { property: "og:type", content: "website" },
       { property: "og:url", content: "https://www.venusaipros.com/marketing-review" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
     links: [{ rel: "canonical", href: "https://www.venusaipros.com/marketing-review" }],
    scripts: [
      breadcrumbScript([
        { name: "AI Tools", path: "/ai-tools" },
        { name: "Tool Directory", path: "/tools" },
         { name: "Marketing Content Review", path: "/marketing-review" },
      ]),
    ],
  }),
  component: MarketingReviewPage,
});

const MATERIAL_TYPES = [
  "Ad Copy",
  "Email Campaign",
  "SMS / Text Message",
  "Push Notification",
  "Social Post",
  "Landing Page",
  "Press Release",
  "Influencer Brief",
  "Product Specs / Datasheet",
];

const JURISDICTIONS = [
  "US Federal (FTC)",
  "US state privacy laws",
  "European Union (GDPR / EU Consumer Law)",
  "United Kingdom (ASA / CAP / ICO / PECR)",
  "Canada (CASL / Competition Act)",
  "Australia (ACCC / Australian Consumer Law)",
];

const HINTS: Record<string, { title: string; items: string[] }> = {
  "SMS / Text Message": {
    title: "For accurate SMS review, include the full message text",
    items: [
      "Include any existing opt-out language (e.g., STOP instructions)",
      "Note whether this is a one-time blast or recurring program",
      "Checks applied: TCPA, CTIA guidelines, CAN-SPAM, CASL (if CA)",
    ],
  },
  "Push Notification": {
    title: "For push review, include both the title and body",
    items: [
      "Include any CTA button label or deep link text if applicable",
      "Specify platform (iOS / Android) if known",
      "Checks applied: platform policies, GDPR consent basis, COPPA",
    ],
  },
  "Product Specs / Datasheet": {
    title: "For product spec review, include the full specification text",
    items: [
      "Include performance figures, compatibility claims, and units of measure",
      "Note any certifications, standards, or test conditions you rely on",
      "Checks applied: claim substantiation, technical accuracy, warranty and safety language",
    ],
  },
  "Email Campaign": {
    title: "For email review, include subject line and body",
    items: [
      "Include any footer unsubscribe language already present",
      "Note if this is transactional or commercial in nature",
      "Checks applied: CAN-SPAM, CASL, GDPR, FTC endorsement rules",
    ],
  },
};

type RiskLevel = "none" | "low" | "medium" | "high";

type ReviewIssue = {
  severity: "high" | "medium" | "low";
  title: string;
  category: string;
  flaggedText?: string;
  risk: string;
  fix: string;
  regulatoryBasis?: string;
};

type ReviewResult = {
  riskLevel: "low" | "medium" | "high";
  riskScore: number;
  summary: string;
  riskAreas: Record<string, RiskLevel>;
  issues: ReviewIssue[];
  clearances: string[];
  priorityActions: string[];
};

const RISK_AREA_LABELS: [string, string][] = [
  ["claims", "Claims"],
  ["disclosures", "Disclosures"],
  ["privacy", "Privacy"],
  ["ip", "IP & Trademark"],
  ["channelRules", "Channel Rules"],
  ["consumerProtection", "Consumer Protection"],
  ["dataConsent", "Data Consent"],
  ["sweepstakesPromo", "Promotions"],
  ["productSpecs", "Product Specs"],
];

function severityClasses(sev: string) {
  if (sev === "high") return "bg-red-100 text-red-800 border-red-200";
  if (sev === "medium") return "bg-amber-100 text-amber-800 border-amber-200";
  return "bg-emerald-100 text-emerald-800 border-emerald-200";
}

function riskAreaClasses(level: RiskLevel) {
  if (level === "high") return "border-red-300 bg-red-50";
  if (level === "medium") return "border-amber-300 bg-amber-50";
  if (level === "low") return "border-yellow-200 bg-yellow-50";
  return "border-emerald-200 bg-emerald-50";
}

function riskAreaTextClasses(level: RiskLevel) {
  if (level === "high") return "text-red-700";
  if (level === "medium") return "text-amber-700";
  if (level === "low") return "text-yellow-700";
  return "text-emerald-700";
}

function buildGuidance(materialType: string) {
  const isSms = materialType.includes("SMS");
  const isPush = materialType.includes("Push");
  const isEmail = materialType.includes("Email");

  return [
    {
      h: "Claims Substantiation",
      intro:
        'The FTC requires advertisers to have a reasonable basis for all material claims before dissemination. "Reasonable basis" means competent and reliable evidence appropriate to the claim — typically scientific evidence for health/efficacy claims, and consumer studies or surveys for comparative superiority claims.',
      cards: [
        {
          title: "The Substantiation Standard",
          law: "FTC Act § 5",
          body: 'All express and implied claims must be substantiated prior to dissemination. Superlatives such as "best," "fastest," and "#1" require objective basis. Health or safety claims require competent and reliable scientific evidence (generally, randomized controlled trials).',
        },
        {
          title: "Comparative Advertising",
          law: "FTC; Lanham Act",
          body: "Comparisons to named competitors must be truthful, non-deceptive, and based on accurate, current tests. Disparaging comparisons may trigger Lanham Act claims by competitors even when technically true. Ensure any product tests are conducted under controlled, representative conditions.",
        },
        {
          title: "Environmental & Sustainability Claims",
          law: "FTC Green Guides",
          body: 'Terms such as "sustainable," "eco-friendly," "carbon neutral," and "recyclable" carry specific substantiation requirements under the FTC Green Guides (16 CFR Part 260). Unqualified claims imply environmental benefit across the product\'s full lifecycle.',
        },
      ],
    },
    {
      h: "Endorsements & Disclosures",
      intro:
        "The FTC's updated Endorsement Guides (effective June 2023) impose clear disclosure obligations whenever a material connection exists between an endorser and brand. \"Material connection\" is broadly construed to include payments, free products, employment, and personal relationships.",
      cards: [
        {
          title: "The Clear & Conspicuous Standard",
          law: "FTC 16 CFR 255",
          body: 'Disclosures must be clear, conspicuous, and proximate to the endorsement. Placing "#ad" at the end of a long caption, burying disclosures below the fold, or using small, low-contrast fonts does not satisfy this standard. On video, disclosures must appear on-screen long enough to be read.',
        },
        {
          title: "Consumer Testimonials",
          law: "FTC 16 CFR 255.2",
          body: "If a testimonial reflects results not typical for the general consumer, the advertiser must either (a) disclose what results consumers can typically expect, or (b) have substantiation that the results are in fact typical. The former safe harbor was narrowed in 2023.",
        },
        {
          title: "Influencer Obligations",
          law: "FTC 16 CFR 255.5",
          body: "Influencers must disclose every material connection — including gifted product, free services, family/employment relationships, and equity stakes — regardless of whether the brand directed the content. Both the brand and the influencer bear FTC liability.",
        },
      ],
    },
    {
      h: isSms
        ? "SMS / Text Compliance (TCPA)"
        : isPush
          ? "Push Notification Compliance"
          : isEmail
            ? "Email Compliance (CAN-SPAM & CASL)"
            : "Channel-Specific Compliance",
      intro: isSms
        ? "The Telephone Consumer Protection Act (TCPA) imposes some of the most stringent consent requirements in marketing law. Class action exposure under TCPA can reach $500–$1,500 per message, making compliance non-negotiable."
        : isPush
          ? "Push notifications occupy a relatively uncodified legal space, but GDPR, US state privacy laws, and platform policies (Apple/Google) impose meaningful obligations. Deceptive or unauthorized push campaigns generate both regulatory and platform enforcement risk."
          : "Email marketing is governed by the CAN-SPAM Act at the federal level and by CASL in Canada, with GDPR imposing additional consent requirements for EU recipients. These frameworks share core principles but differ significantly on consent.",
      cards: isSms
        ? [
            {
              title: "Prior Express Written Consent",
              law: "TCPA 47 USC § 227",
              body: "Marketing text messages require prior express written consent — a written agreement (including electronic) that clearly authorizes autodialed or prerecorded marketing texts to that specific number. Implied consent and established business relationships are insufficient for marketing messages.",
            },
            {
              title: "Mandatory Opt-Out Language",
              law: "CTIA Guidelines; TCPA",
              body: 'Every marketing SMS must include instructions to opt out (e.g., "Reply STOP to unsubscribe"). Opt-out requests must be honored within 10 business days. Subsequent messages after a STOP request must not contain marketing content.',
            },
            {
              title: "Quiet Hours & Identification",
              law: "TCPA; CTIA",
              body: 'Marketing texts may only be sent between 8:00am and 9:00pm in the recipient\'s local time zone. The sender must be clearly identified. Recurring programs must disclose message frequency and include "Msg & data rates may apply."',
            },
          ]
        : isPush
          ? [
              {
                title: "Consent Basis",
                law: "GDPR Art. 6(1)(a); US state privacy laws",
                body: "Push notifications require explicit, informed opt-in consent obtained through the OS permission dialog. This consent must be granular (separate from other notification types), freely given (not conditioned on app access), and withdrawable at any time. Document and timestamp all consents.",
              },
              {
                title: "Prohibited Practices",
                law: "Apple App Store; Google Play",
                body: 'Both major platforms prohibit deceptive urgency ("Your account will be permanently deleted"), bait-and-switch notifications, and content that misleads users about the notification source. Violations can result in app removal without prior notice.',
              },
              {
                title: "Minor Audience Safeguards",
                law: "COPPA; GDPR-K",
                body: "If the app or service is directed at children or is likely to attract a significant minor audience, COPPA (under-13 in the US) and GDPR-K (under-16 in EU) impose heightened consent, parental permission, and data minimization obligations.",
              },
            ]
          : [
              {
                title: "CAN-SPAM Requirements",
                law: "CAN-SPAM Act (15 USC 7701)",
                body: "Commercial email must: (1) accurately identify the sender, (2) include a valid physical mailing address, (3) provide a clear opt-out mechanism honored within 10 business days, (4) use non-deceptive subject lines and header information. Violations carry penalties up to $51,744 per email.",
              },
              {
                title: "CASL (Canada)",
                law: "CASL S.6, S.10",
                body: "CASL requires express or implied consent prior to sending commercial electronic messages to Canadian recipients. Unlike CAN-SPAM, CASL is opt-in by default. Express consent lapses after 3 years. Penalties reach CAD $10M per violation.",
              },
              {
                title: "GDPR Email Marketing",
                law: "GDPR Art. 6, 7; ePrivacy Directive",
                body: "EU recipients require freely given, specific, informed, and unambiguous consent for marketing emails. Pre-ticked boxes are invalid. Consent must be as easy to withdraw as to give. The ePrivacy Directive requires opt-in consent for electronic direct marketing.",
              },
            ],
    },
    {
      h: "Privacy & Data Obligations",
      intro:
        "Marketing materials frequently create implied representations about data collection, use, and sharing. These representations — even when informal — can give rise to FTC enforcement, GDPR violations, or US state privacy liability.",
      cards: [
        {
          title: "Data Minimization & Purpose Limitation",
          law: "GDPR Art. 5; US state privacy laws",
          body: "Marketing that implies broad data collection or use for undisclosed purposes may constitute a deceptive trade practice. Ensure that any data practices described or implied in marketing materials are accurately reflected in your privacy policy and that consent scope matches stated use.",
        },
        {
          title: "Tracking & Cookie Representations",
          law: "GDPR; ePrivacy; US state privacy laws",
          body: 'Statements about anonymized data, "no tracking," or "privacy-first" processing create substantive legal obligations. Any such claim must be technically accurate across all third-party integrations, including analytics, ad tech, and CRM platforms.',
        },
      ],
    },
  ];
}

function MarketingReviewPage() {
  const [materialType, setMaterialType] = useState<string>("Ad Copy");
  const [jurisdiction, setJurisdiction] = useState<string>("US Federal (FTC)");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ReviewResult | null>(null);
  const [tab, setTab] = useState<"overview" | "issues" | "guidance">("overview");
  const [filter, setFilter] = useState<"all" | "high" | "medium" | "low">("all");
  const [openIssues, setOpenIssues] = useState<Set<number>>(new Set());
  const [copied, setCopied] = useState(false);

  const hint = HINTS[materialType];

  async function analyze() {
    if (!content.trim()) {
      setError("Please enter marketing content to review.");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/marketing-review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content, materialType, jurisdiction }),
      });
      if (!res.ok) throw new Error(`Analysis failed (${res.status})`);
      const data = (await res.json()) as ReviewResult;
      setResult(data);
      setTab("overview");
      setFilter("all");
      const firstHigh = (data.issues ?? []).findIndex((i) => i.severity === "high");
      setOpenIssues(firstHigh >= 0 ? new Set([firstHigh]) : new Set());
    } catch (e) {
      setError(e instanceof Error ? e.message : "Analysis failed");
    } finally {
      setLoading(false);
    }
  }

  function toggleIssue(i: number) {
    setOpenIssues((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });
  }

  function copyReport() {
    if (!result) return;
    let txt = `MARKETING LEGAL REVIEW\nMaterial: ${materialType} | Jurisdiction: ${jurisdiction}\n`;
    txt += `Risk: ${result.riskLevel.toUpperCase()} (${result.riskScore}/10)\n\n${result.summary}\n\n`;
    (result.issues ?? []).forEach((issue, i) => {
      txt += `${i + 1}. [${issue.severity.toUpperCase()}] ${issue.title} (${issue.category})\n`;
      if (issue.flaggedText) txt += `   Flagged: "${issue.flaggedText}"\n`;
      txt += `   Risk: ${issue.risk}\n   Fix: ${issue.fix}\n`;
      if (issue.regulatoryBasis) txt += `   Basis: ${issue.regulatoryBasis}\n`;
      txt += "\n";
    });
    if (result.priorityActions?.length) {
      txt += "PRIORITY ACTIONS\n";
      result.priorityActions.forEach((a, i) => {
        txt += `${i + 1}. ${a}\n`;
      });
    }
    navigator.clipboard.writeText(txt).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  const issues = result?.issues ?? [];
  const highN = issues.filter((i) => i.severity === "high").length;
  const medN = issues.filter((i) => i.severity === "medium").length;
  const lowN = issues.filter((i) => i.severity === "low").length;
  const guidance = buildGuidance(materialType);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="bg-primary">
        <div className="mx-auto max-w-7xl px-4 pb-16 pt-16 sm:px-6 sm:pb-20 sm:pt-24 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-primary-foreground/70">
              AI Tools
            </p>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight text-primary-foreground sm:text-5xl">
               Marketing Content Review
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/80">
              Screen marketing material for legal risk before publication — claims, disclosures,
              privacy, and channel-specific compliance, in a structured report.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <Breadcrumbs />
      </div>

      <section className="py-10 sm:py-14">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[minmax(0,26rem)_1fr] lg:px-8">
          {/* Input panel */}
          <div className="h-fit rounded-xl border border-border bg-card p-6 shadow-sm lg:sticky lg:top-24">
             <h2 className="font-display text-lg font-semibold text-card-foreground">
              Submit material for review
            </h2>
             <div className="mt-5">
               <ToolPrivacyNotice stored storedDetail="Your submitted content and generated review are saved for authorized Venus AI review until deleted by an administrator." />
             </div>

            <div className="mt-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Material type
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {MATERIAL_TYPES.map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setMaterialType(type)}
                    className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                      materialType === type
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-background text-foreground hover:border-primary hover:text-primary"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-6">
              <label
                htmlFor="jurisdiction"
                className="text-xs font-semibold uppercase tracking-wider text-muted-foreground"
              >
                Jurisdiction
              </label>
              <select
                id="jurisdiction"
                value={jurisdiction}
                onChange={(e) => setJurisdiction(e.target.value)}
                className="mt-2 w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm text-foreground shadow-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/30"
              >
                {JURISDICTIONS.map((j) => (
                  <option key={j} value={j}>
                    {j}
                  </option>
                ))}
              </select>
            </div>

            {hint && (
              <div className="mt-6 rounded-md border border-primary/20 bg-secondary/50 p-4">
                <p className="text-sm font-semibold text-foreground">{hint.title}</p>
                <ul className="mt-2 ml-4 list-disc space-y-1 text-xs text-muted-foreground">
                  {hint.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-6">
              <label
                htmlFor="content"
                className="text-xs font-semibold uppercase tracking-wider text-muted-foreground"
              >
                Marketing content
              </label>
              <textarea
                id="content"
                rows={8}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Paste the complete text of your marketing material here — including headlines, body copy, disclaimers, and any call-to-action language."
                className="mt-2 w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm text-foreground shadow-sm outline-none placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/30"
              />
              <p className="mt-1 text-right text-xs text-muted-foreground">
                {content.length.toLocaleString()} characters
              </p>
            </div>

            <button
              type="button"
              onClick={analyze}
              disabled={loading}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-md bg-primary px-6 py-3 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60"
            >
              {loading && <Loader2 className="h-4 w-4 animate-spin" />}
               {loading ? "Analyzing…" : "Run Content Review"}
            </button>

            {error && <p className="mt-3 text-sm font-medium text-red-700">{error}</p>}

            <p className="mt-4 text-xs text-muted-foreground">
              Every run is saved automatically.{" "}
              <Link
                to="/marketing-history"
                className="font-semibold text-primary underline underline-offset-2"
              >
                View review history
              </Link>
              .
            </p>

            <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
              This tool provides preliminary legal risk analysis grounded in FTC guidance,
              TCPA/CAN-SPAM requirements, GDPR obligations, and established marketing law
              principles. Output does not constitute legal advice and should not be relied upon as
              a substitute for qualified legal counsel.
            </p>
          </div>

          {/* Results panel */}
          <div className="min-w-0">
            {!result && !loading && (
              <div className="flex h-full min-h-[24rem] flex-col items-center justify-center rounded-xl border border-dashed border-border bg-secondary/30 p-10 text-center">
                <Scale className="h-10 w-10 text-primary/50" />
                <h2 className="mt-4 font-display text-2xl font-semibold text-foreground">
                  Ready to review
                </h2>
                <p className="mt-2 max-w-md text-muted-foreground">
                  Submit a marketing material to receive a structured legal risk analysis across
                  claims, disclosures, privacy, and channel-specific compliance.
                </p>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  {[
                    ["Claims Substantiation", "Unsubstantiated superlatives, guarantees, and comparative claims"],
                    ["Disclosure Obligations", "Endorsement, sponsorship, and material connection requirements"],
                    ["Privacy & Consent", "GDPR, US state privacy, TCPA, CAN-SPAM, and CASL compliance"],
                    ["Channel Rules", "Platform policies for SMS, push, email, social, and ads"],
                  ].map(([title, body]) => (
                    <div
                      key={title}
                      className="rounded-lg border border-border bg-card p-4 text-left"
                    >
                      <p className="font-display text-sm font-semibold text-card-foreground">
                        {title}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{body}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {loading && (
              <div className="flex h-full min-h-[24rem] flex-col items-center justify-center rounded-xl border border-border bg-card p-10 text-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <p className="mt-4 text-muted-foreground">
                  Reviewing your material across claims, disclosures, privacy, and channel rules…
                </p>
              </div>
            )}

            {result && !loading && (
              <div className="rounded-xl border border-border bg-card shadow-sm">
                <div className="flex flex-wrap items-center gap-3 border-b border-border px-6 py-4">
                  <span className="rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                    {materialType}
                  </span>
                  <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
                    {jurisdiction}
                  </span>
                  <div className="ml-auto flex gap-2">
                    <button
                      type="button"
                      onClick={() => setOpenIssues(new Set(issues.map((_, i) => i)))}
                      className="rounded-md border border-border px-3 py-1.5 text-xs font-semibold text-foreground hover:border-primary hover:text-primary"
                    >
                      Expand all
                    </button>
                    <button
                      type="button"
                      onClick={() => setOpenIssues(new Set())}
                      className="rounded-md border border-border px-3 py-1.5 text-xs font-semibold text-foreground hover:border-primary hover:text-primary"
                    >
                      Collapse all
                    </button>
                    <button
                      type="button"
                      onClick={copyReport}
                      className="inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-xs font-semibold text-foreground hover:border-primary hover:text-primary"
                    >
                      <ClipboardCopy className="h-3.5 w-3.5" />
                      {copied ? "Copied" : "Copy report"}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        downloadMarketingReviewPdf(result, {
                          materialType,
                          jurisdiction,
                          content,
                        })
                      }
                      className="inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground hover:opacity-90"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Export PDF
                    </button>
                  </div>
                </div>

                <div className="flex border-b border-border px-6">
                  {(
                    [
                      ["overview", "Overview"],
                      ["issues", `Issues (${issues.length})`],
                      ["guidance", "Legal Guidance"],
                    ] as const
                  ).map(([id, label]) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setTab(id)}
                      className={`-mb-px border-b-2 px-4 py-3 text-sm font-semibold transition-colors ${
                        tab === id
                          ? "border-primary text-primary"
                          : "border-transparent text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                <div className="p-6">
                  {tab === "overview" && (
                    <div className="space-y-8">
                      <div className="flex flex-col gap-6 rounded-lg border border-border bg-secondary/30 p-6 sm:flex-row sm:items-center">
                        <div className="text-center">
                          <p
                            className={`font-display text-5xl font-semibold ${
                              result.riskLevel === "high"
                                ? "text-red-700"
                                : result.riskLevel === "medium"
                                  ? "text-amber-700"
                                  : "text-emerald-700"
                            }`}
                          >
                            {result.riskScore}
                          </p>
                          <p className="text-xs text-muted-foreground">out of 10</p>
                          <p
                            className={`mt-1 text-xs font-bold uppercase tracking-wider ${
                              result.riskLevel === "high"
                                ? "text-red-700"
                                : result.riskLevel === "medium"
                                  ? "text-amber-700"
                                  : "text-emerald-700"
                            }`}
                          >
                            {result.riskLevel} risk
                          </p>
                        </div>
                        <div className="min-w-0">
                          <p className="leading-relaxed text-foreground">{result.summary}</p>
                          <div className="mt-3 flex flex-wrap gap-2">
                            {highN > 0 && (
                              <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${severityClasses("high")}`}>
                                {highN} High
                              </span>
                            )}
                            {medN > 0 && (
                              <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${severityClasses("medium")}`}>
                                {medN} Medium
                              </span>
                            )}
                            {lowN > 0 && (
                              <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${severityClasses("low")}`}>
                                {lowN} Low
                              </span>
                            )}
                            {issues.length === 0 && (
                              <span className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${severityClasses("low")}`}>
                                No issues flagged
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <div>
                        <h3 className="font-display text-base font-semibold text-foreground">
                          Risk area assessment
                        </h3>
                        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
                          {RISK_AREA_LABELS.map(([key, label]) => {
                            const level = (result.riskAreas?.[key] ?? "none") as RiskLevel;
                            return (
                              <button
                                key={key}
                                type="button"
                                onClick={() => setTab("issues")}
                                className={`rounded-lg border p-3 text-left transition-shadow hover:shadow-sm ${riskAreaClasses(level)}`}
                              >
                                <p className="text-xs font-semibold text-foreground">{label}</p>
                                <p
                                  className={`mt-1 text-xs font-bold uppercase tracking-wide ${riskAreaTextClasses(level)}`}
                                >
                                  {level === "none" ? "Clear" : level}
                                </p>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {result.priorityActions?.length > 0 && (
                        <div className="rounded-lg border border-red-200 border-l-4 border-l-red-600 bg-red-50 p-5">
                          <h3 className="font-display text-base font-semibold text-red-800">
                            Priority actions
                          </h3>
                          <ol className="mt-3 space-y-2">
                            {result.priorityActions.map((action, i) => (
                              <li key={i} className="flex gap-3 text-sm leading-relaxed text-foreground">
                                <span className="font-semibold text-red-700">{i + 1}.</span>
                                <span>{action}</span>
                              </li>
                            ))}
                          </ol>
                        </div>
                      )}

                      {result.clearances?.length > 0 && (
                        <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-5">
                          <h3 className="font-display text-base font-semibold text-emerald-800">
                            Compliance strengths
                          </h3>
                          <ul className="mt-3 space-y-2">
                            {result.clearances.map((item, i) => (
                              <li key={i} className="flex gap-3 text-sm leading-relaxed text-foreground">
                                <span className="font-semibold text-emerald-700">✓</span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  )}

                  {tab === "issues" && (
                    <div>
                      <div className="mb-4 flex gap-2">
                        {(["all", "high", "medium", "low"] as const).map((sev) => (
                          <button
                            key={sev}
                            type="button"
                            onClick={() => setFilter(sev)}
                            className={`rounded-full border px-3 py-1 text-xs font-semibold capitalize transition-colors ${
                              filter === sev
                                ? "border-primary bg-primary text-primary-foreground"
                                : "border-border text-foreground hover:border-primary hover:text-primary"
                            }`}
                          >
                            {sev}
                          </button>
                        ))}
                      </div>
                      {issues.length === 0 ? (
                        <p className="py-6 text-sm font-medium text-emerald-700">
                          No compliance issues were identified in this material.
                        </p>
                      ) : (
                        <div className="space-y-3">
                          {issues.map((issue, i) => {
                            if (filter !== "all" && issue.severity !== filter) return null;
                            const open = openIssues.has(i);
                            return (
                              <div
                                key={i}
                                className="overflow-hidden rounded-lg border border-border"
                              >
                                <button
                                  type="button"
                                  onClick={() => toggleIssue(i)}
                                  className="flex w-full items-center gap-3 px-4 py-3 text-left hover:bg-secondary/40"
                                >
                                  <span
                                    className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ${severityClasses(issue.severity)}`}
                                  >
                                    {issue.severity}
                                  </span>
                                  <span className="min-w-0 flex-1">
                                    <span className="block truncate text-sm font-semibold text-foreground">
                                      {issue.title}
                                    </span>
                                    <span className="block text-xs text-muted-foreground">
                                      {issue.category}
                                    </span>
                                  </span>
                                  <ChevronDown
                                    className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform ${open ? "rotate-180" : ""}`}
                                  />
                                </button>
                                {open && (
                                  <div className="space-y-4 border-t border-border bg-secondary/20 px-4 py-4">
                                    {issue.flaggedText && (
                                      <div>
                                        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                                          Flagged language
                                        </p>
                                        <blockquote className="mt-1 border-l-2 border-primary/40 pl-3 text-sm italic text-foreground">
                                          “{issue.flaggedText}”
                                        </blockquote>
                                      </div>
                                    )}
                                    <div>
                                      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                                        Legal risk
                                      </p>
                                      <p className="mt-1 text-sm leading-relaxed text-foreground">
                                        {issue.risk}
                                      </p>
                                    </div>
                                    <div>
                                      <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                                        Recommended remediation
                                      </p>
                                      <p className="mt-1 text-sm leading-relaxed text-foreground">
                                        {issue.fix}
                                      </p>
                                    </div>
                                    {issue.regulatoryBasis && (
                                      <span className="inline-block rounded-md bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary">
                                        § {issue.regulatoryBasis}
                                      </span>
                                    )}
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  )}

                  {tab === "guidance" && (
                    <div className="space-y-10">
                      {guidance.map((section) => (
                        <div key={section.h}>
                          <h3 className="font-display text-xl font-semibold tracking-tight text-foreground">
                            {section.h}
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                            {section.intro}
                          </p>
                          <div className="mt-4 space-y-4">
                            {section.cards.map((card) => (
                              <div
                                key={card.title}
                                className="rounded-lg border border-border bg-secondary/20 p-5"
                              >
                                <div className="flex flex-wrap items-center gap-3">
                                  <p className="font-display text-sm font-semibold text-foreground">
                                    {card.title}
                                  </p>
                                  <span className="rounded-md bg-primary/10 px-2 py-0.5 text-[11px] font-semibold text-primary">
                                    {card.law}
                                  </span>
                                </div>
                                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                                  {card.body}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
