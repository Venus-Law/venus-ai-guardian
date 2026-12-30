import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Bot, CheckCircle2, ClipboardList, Ban, ShieldCheck, UserCheck, AlertTriangle, KeyRound, XCircle, Download, FileText, Play } from "lucide-react";

import shieldDemoPoster from "@/assets/venus-shield-demo-video-poster.webp.asset.json";
import shieldDemoDocument from "@/assets/venus-shield-demo-overview.pdf.asset.json";
import { ContactForm } from "@/components/ContactForm";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { breadcrumbScript } from "@/lib/breadcrumbs";

const title = "AI Agent Governance & Runtime Controls | Venus Shield";
const description =
  "Venus Shield is a prototype AI agent governance and authorization layer, designed to apply policy and human-in-the-loop oversight before AI agents act — including in healthcare workflows. Recruiting pilot testing partners.";

export const Route = createFileRoute("/venus-shield")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://venusaipros.com/venus-shield" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: "https://venusaipros.com/venus-shield" }],
    scripts: [
      breadcrumbScript([{ name: "Venus Shield", path: "/venus-shield" }]),
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: "Venus Shield",
          applicationCategory: "BusinessApplication",
          description:
            "An AI agent governance and control layer preparing for pilot testing, designed to evaluate risk, permissions, context, and organizational policy before autonomous AI actions are executed.",
          url: "https://venusaipros.com/venus-shield",
          publisher: { "@id": "https://venusaipros.com/#organization" },
        }),
      },
    ],
  }),
  component: VenusShieldPage,
});

const factors = [
  "Identity",
  "Permissions",
  "Requested action",
  "Risk level",
  "Potential impact",
  "Context",
  "Organizational policy",
  "User authorization",
  "Human approval requirements",
];

const decisions = [
  { icon: CheckCircle2, label: "Allow" },
  { icon: KeyRound, label: "Verify" },
  { icon: AlertTriangle, label: "Escalate" },
  { icon: UserCheck, label: "Require human approval" },
  { icon: Ban, label: "Block" },
  { icon: ClipboardList, label: "Log for review" },
];

const pilotFocus = [
  "AI agent permissions",
  "Action-level risk evaluation",
  "Human approval workflows",
  "Escalation rules",
  "Organizational policy enforcement",
  "Auditability",
  "Control decisions",
  "Agent-to-system interactions",
];

function FlowStep({ icon: Icon, label, sub, highlight }: { icon: typeof Bot; label: string; sub: string; highlight?: boolean }) {
  return (
    <div
      className={`flex flex-1 flex-col items-center rounded-xl border p-6 text-center ${
        highlight ? "border-gold bg-primary text-primary-foreground" : "border-border bg-card text-card-foreground"
      }`}
    >
      <Icon className={`h-7 w-7 ${highlight ? "text-gold" : "text-primary"}`} />
      <p className="mt-3 font-display text-base font-semibold">{label}</p>
      <p className={`mt-1 text-xs ${highlight ? "text-primary-foreground/70" : "text-muted-foreground"}`}>{sub}</p>
    </div>
  );
}

function Arrow() {
  return <ArrowRight aria-hidden="true" className="h-5 w-5 shrink-0 rotate-90 self-center text-gold md:rotate-0" />;
}

const DEMO_VIDEO_ID = "MMwbJ2i0_OA";

// The player loads only after a click, so the page stays fast and nothing
// is requested from YouTube until the visitor chooses to watch.
function DemoVideo() {
  const [playing, setPlaying] = useState(false);
  return (
    <div>
      <div className="relative aspect-video overflow-hidden rounded-lg border border-gold/40 bg-black shadow-2xl">
        {playing ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${DEMO_VIDEO_ID}?autoplay=1&rel=0`}
            title="Venus Shield demo video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="absolute inset-0 size-full border-0"
          />
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label="Play the Venus Shield demo video"
            className="group absolute inset-0 size-full cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
          >
            <img
              src={shieldDemoPoster.url}
              alt=""
              width={640}
              height={360}
              fetchPriority="high"
              className="absolute inset-0 size-full object-cover"
            />
            <span className="absolute inset-0 bg-primary/30 transition-colors group-hover:bg-primary/10" aria-hidden="true" />
            <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gold text-gold-foreground shadow-lg transition-transform group-hover:scale-105 sm:h-20 sm:w-20">
              <Play className="ml-1 h-7 w-7 fill-current sm:h-8 sm:w-8" aria-hidden="true" />
            </span>
          </button>
        )}
      </div>
      <p className="mt-3 text-sm text-primary-foreground/70">
        Watch the Venus Shield demo. Screens show the current prototype with fictional data.
      </p>
    </div>
  );
}

function VenusShieldPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="bg-primary pt-16">
        <div className="mx-auto max-w-7xl px-4 pb-20 pt-20 sm:px-6 sm:pb-28 sm:pt-24 lg:px-8">
          <div className="grid items-center gap-10 md:grid-cols-2 lg:gap-14">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-gold/10 px-4 py-1.5 font-display text-xs font-semibold uppercase tracking-[0.18em] text-gold">
              <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
              Prototype — preparing for pilot testing
            </span>
            <p className="mt-8 font-display text-sm font-semibold uppercase tracking-[0.2em] text-primary-foreground/70">
              Venus Shield
            </p>
            <h1 className="mt-3 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-primary-foreground sm:text-6xl md:text-5xl lg:text-6xl">
              Control Before Action
            </h1>
            <span className="mt-6 block h-px w-24 bg-gold" aria-hidden="true" />
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/85 sm:text-xl">
              Governance for AI agents before autonomous actions reach the real world. Explore the control model, healthcare use cases, and the questions your leadership team should ask.
            </p>
            <div className="mt-8 inline-grid gap-3 sm:grid-cols-2 md:grid-cols-1 xl:grid-cols-2">
              <a
                href="#alpha"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-transparent bg-gold whitespace-nowrap px-4 py-2.5 text-sm font-semibold text-gold-foreground transition-colors hover:bg-gold/90"
              >
                Find out more
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="https://venus-shield.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-md border border-primary-foreground/20 bg-primary-foreground/5 whitespace-nowrap px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
              >
                Create a Venus Shield Account
              </a>
            </div>
          </div>
          <DemoVideo />
          </div>
        </div>
      </section>

      <section id="documents" className="scroll-mt-20 border-b border-border bg-secondary/30 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-gold">Venus Shield resource center</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">Understand the opportunity. Examine the controls.</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted-foreground">A focused reading guide for executives, security teams, sales leaders, and legal teams evaluating AI agent oversight. Start with your business question, then explore the documents.</p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { role: "C-level", question: "Where should AI have authority?", detail: "Explore ownership, business risk, and the decisions that need human oversight." },
              { role: "Security", question: "What happens before an agent acts?", detail: "Examine identity, permissions, policy evaluation, escalation, and audit trails." },
              { role: "Sales", question: "How do we address buyer scrutiny?", detail: "Use the healthcare context to prepare conversations about hospital AI reviews and governance evidence." },
              { role: "Legal", question: "How do policies become controls?", detail: "Review approval boundaries, accountability, and evidence questions with your legal and compliance teams." },
            ].map(({ role, question, detail }) => (
              <article key={role} className="rounded-xl border border-border bg-card p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-gold">{role}</p>
                <h3 className="mt-3 font-display text-lg font-semibold text-card-foreground">{question}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{detail}</p>
              </article>
            ))}
          </div>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <article className="flex flex-col rounded-2xl border border-gold/40 bg-card p-7 sm:p-9">
              <FileText className="h-7 w-7 text-gold" aria-hidden="true" />
              <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Healthcare customer overview · 2 pages</p>
              <h3 className="mt-3 font-display text-2xl font-semibold text-card-foreground">The healthcare business case</h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">A concise overview of the proposed control model for EHR, scheduling, insurance verification, and billing workflows. A starting point for leadership and hospital-review conversations.</p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">Read for: agent ownership, permission boundaries, and human approval before sensitive actions.</p>
              <div className="mt-6 rounded-lg border border-border bg-secondary/50 p-4 text-sm leading-relaxed text-muted-foreground">An updated document is pending confirmation of contact details and engagement terms. For current information, contact Micah at <a href="mailto:micah@venusaipros.com" className="font-semibold text-primary underline underline-offset-4">micah@venusaipros.com</a>.</div>
            </article>
            <article id="demo-overview" className="scroll-mt-20 flex flex-col rounded-2xl border border-border bg-card p-7 sm:p-9">
              <ClipboardList className="h-7 w-7 text-gold" aria-hidden="true" />
              <p className="mt-5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Demo · PDF · 8 pages</p>
              <h3 className="mt-3 font-display text-2xl font-semibold text-card-foreground">See the Venus Shield demo, step by step.</h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">Explore 12 core workflows, from registering AI agents and maintaining policies to reviewing actions, risks, integrations, audit trails, analytics, and governance reports.</p>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">Read for: security evaluation, operational oversight, and questions to bring to a design-partner conversation.</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">Screens show the current prototype and illustrative demo scenarios.</p>
              <div className="mt-auto flex flex-col gap-3 pt-7 sm:flex-row">
                <a href={shieldDemoDocument.url} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-md bg-gold px-5 py-3 text-sm font-semibold text-gold-foreground hover:bg-gold/90">View demo PDF <ArrowRight className="h-4 w-4" aria-hidden="true" /></a>
                <a href={shieldDemoDocument.url} download="Venus-Shield-Demo-Overview.pdf" className="inline-flex items-center justify-center gap-2 rounded-md border border-border px-5 py-3 text-sm font-semibold text-foreground hover:bg-secondary"><Download className="h-4 w-4" aria-hidden="true" />Download demo PDF</a>
              </div>
            </article>
          </div>
          <p className="mt-6 max-w-4xl text-sm leading-relaxed text-muted-foreground">These materials describe an early-stage prototype and illustrative workflows, not validated production integrations or a guarantee of compliance. Availability and engagement terms must be confirmed directly with Venus AI.</p>
          <div className="mt-10 flex flex-col gap-6 rounded-xl border border-border bg-background p-6 sm:p-8 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl"><h3 className="font-display text-xl font-semibold text-foreground">Bring us your AI agent governance question.</h3><p className="mt-2 leading-relaxed text-muted-foreground">Need help now? Explore consulting separately from Shield pilot participation, or discuss whether your workflow is a fit for the pilot.</p></div>
            <div className="flex shrink-0 flex-col gap-3"><Link to="/services/governance" hash="inquiry" className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90">Discuss consulting needs <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link><a href="#alpha" className="inline-flex items-center justify-center rounded-md border border-border px-5 py-3 text-sm font-semibold text-foreground hover:bg-secondary">Discuss pilot participation</a></div>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Just because an AI agent can take an action does not mean it should.
            </h2>
          </div>
          <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p>AI agents are evolving from systems that answer questions into systems that can take actions.</p>
            <p>
              They can communicate, access data, modify systems, trigger workflows, initiate transactions, and
              interact with other software. That creates a new governance problem.
            </p>
            <p className="text-foreground">
              Venus Shield is designed to create a governance and control layer between AI intent and real-world
              execution.
            </p>
          </div>
        </div>

        <div className="mx-auto mt-16 max-w-7xl px-4 sm:px-6 lg:px-8">
          <h3 className="font-display text-xl font-semibold text-foreground">
            Before an action executes, Shield is designed to evaluate:
          </h3>
          <ul className="mt-6 flex flex-wrap gap-3">
            {factors.map((f) => (
              <li key={f} className="rounded-full border border-border bg-card px-4 py-1.5 text-sm font-medium text-foreground">
                {f}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="how-it-works" className="border-y border-border bg-secondary/50 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">How it works</p>
          <h2 className="mt-3 max-w-3xl font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            A decision point between the agent and the system.
          </h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
            A simplified view of the control model we are validating through pilot testing. The architecture will evolve with
            what we learn from real workflows.
          </p>

          <div className="mt-12 flex flex-col gap-4 md:flex-row md:items-stretch">
            <FlowStep icon={Bot} label="AI Agent" sub="Requests an action" />
            <Arrow />
            <FlowStep icon={ShieldCheck} label="Venus Shield" sub="Evaluates permissions, context, policy, risk" highlight />
            <Arrow />
            <FlowStep icon={ClipboardList} label="Decision" sub="Applies the organization's rules" />
            <Arrow />
            <FlowStep icon={UserCheck} label="System or human review" sub="Action proceeds, waits, or stops" />
          </div>

          <h3 className="mt-14 font-display text-lg font-semibold text-foreground">Possible decision outcomes</h3>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {decisions.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-3 rounded-lg border border-border bg-card px-5 py-4">
                <Icon className="h-5 w-5 text-primary" />
                <span className="font-medium text-card-foreground">{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">A simple example</p>
          <h2 className="mt-3 max-w-3xl font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Same agent. Different actions. Different controls.
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-border bg-card p-8">
              <p className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">Request 1</p>
              <p className="mt-3 font-display text-2xl font-semibold text-card-foreground">A routine $500 transaction</p>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                Within the organization's established permissions, policies, context, and risk thresholds. It may be
                allowed automatically.
              </p>
              <p className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                <CheckCircle2 className="h-4 w-4" /> Allow
              </p>
            </div>
            <div className="rounded-xl border border-gold/50 bg-card p-8">
              <p className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">Request 2</p>
              <p className="mt-3 font-display text-2xl font-semibold text-card-foreground">A $12,000 transaction</p>
              <p className="mt-3 leading-relaxed text-muted-foreground">
                The potential impact is greater, so the organization may require additional verification or human
                approval before it proceeds.
              </p>
              <p className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                <UserCheck className="h-4 w-4" /> Require human approval
              </p>
            </div>
          </div>
          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            Dollar amount is only one signal. The point is that each organization sets its own controls, permissions,
            risk thresholds, and escalation paths.
          </p>
        </div>
      </section>

      <section id="healthcare" className="border-t border-border py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-display text-sm font-semibold uppercase tracking-wider text-gold">Healthcare example</p>
          <h2 className="mt-3 max-w-3xl font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            AI Agents Are Beginning to Take Real Actions in Healthcare
          </h2>
          <div className="mt-6 max-w-3xl space-y-4 text-lg leading-relaxed text-muted-foreground">
            <p>
              Healthcare AI agents increasingly interact with electronic health records, patient scheduling, insurance
              verification, billing, and administrative systems.
            </p>
            <p>
              Venus Shield is being developed to help organizations define which actions agents may perform
              automatically, which actions should be blocked, and which require human approval.
            </p>
          </div>
          <div className="mt-12 rounded-xl border border-border bg-card p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Illustrative workflow — not a production healthcare integration
            </p>
            <div className="mt-6 flex flex-col items-stretch gap-4 md:flex-row">
              <div className="flex-1 rounded-lg border border-border bg-secondary/50 p-5">
                <p className="font-display text-sm font-semibold text-foreground">1. Proposed action</p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  An AI agent attempts to modify a patient appointment or update an EHR record.
                </p>
              </div>
              <Arrow />
              <div className="flex-1 rounded-lg border border-gold/50 bg-secondary/50 p-5">
                <p className="font-display text-sm font-semibold text-foreground">2. Policy evaluation</p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  The action is evaluated against configured organizational policies before execution.
                </p>
              </div>
              <Arrow />
              <div className="flex-1 space-y-3">
                <div className="rounded-lg border border-border p-3 text-sm">
                  <p className="inline-flex items-center gap-2 font-semibold text-primary"><CheckCircle2 className="h-4 w-4" aria-hidden="true" /> ALLOW</p>
                  <p className="mt-1 text-muted-foreground">Meets the applicable authorization policy.</p>
                </div>
                <div className="rounded-lg border border-border p-3 text-sm">
                  <p className="inline-flex items-center gap-2 font-semibold text-destructive"><XCircle className="h-4 w-4" aria-hidden="true" /> BLOCK</p>
                  <p className="mt-1 text-muted-foreground">Violates a configured policy.</p>
                </div>
                <div className="rounded-lg border border-border p-3 text-sm">
                  <p className="inline-flex items-center gap-2 font-semibold text-foreground"><UserCheck className="h-4 w-4 text-gold" aria-hidden="true" /> HUMAN REVIEW</p>
                  <p className="mt-1 text-muted-foreground">Requires approval before proceeding.</p>
                </div>
              </div>
            </div>
          </div>
          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            Venus Shield is an early-stage prototype in development. Production availability, healthcare integrations,
            and compliance capabilities are not yet independently validated.
          </p>
          <a href="#alpha" className="mt-8 inline-flex items-center gap-2 rounded-md bg-gold px-6 py-3 text-sm font-semibold text-gold-foreground hover:bg-gold/90">
            Apply to join our Pilot Program <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>

      <section className="border-t border-border bg-secondary/50 py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
          <div>
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">Why Venus Shield</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              AI autonomy should not mean unlimited authority.
            </h2>
          </div>
          <div className="space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p>
              As AI systems become more autonomous, companies need a way to control what those systems are permitted
              to do without requiring humans to manually approve every routine action.
            </p>
            <p>Venus Shield is designed to help organizations create that control layer.</p>
            <p className="text-foreground">
              The goal is not to stop AI. The goal is to give organizations enough oversight and control to
              confidently allow AI to do more.
            </p>
            <p>
              Shield sits alongside our{" "}
              <Link to="/services/governance" className="font-semibold text-primary underline-offset-4 hover:underline">
                AI governance work
              </Link>
              : policy defines what should happen, and Shield is being built to apply it at the moment of action.
            </p>
          </div>
        </div>
      </section>

      <section id="alpha" className="bg-primary py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <div>
              <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-gold">Pilot testing</p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-primary-foreground sm:text-4xl">
                Venus Shield Pilot Program
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-primary-foreground/85">
                Venus Shield is a prototype preparing for pilot testing. The pilot phase will focus on validating the Shield
                control model in real-world AI agent environments.
              </p>
              <p className="mt-4 leading-relaxed text-primary-foreground/80">
                We are beginning conversations with a limited group of organizations, AI platforms, and technology
                partners interested in testing Shield against real-world workflows and helping shape the product.
              </p>
              <p className="mt-4 leading-relaxed text-primary-foreground/80">
                Register your interest in helping shape Venus Shield. Participation and access are subject to fit and
                availability. Venus Shield is not a production product and does not guarantee regulatory compliance.
              </p>
            </div>
            <div>
              <h3 className="font-display text-lg font-semibold text-primary-foreground">Areas of focus may include</h3>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {pilotFocus.map((item) => (
                  <li key={item} className="flex items-start gap-3 border-l-2 border-gold pl-4 text-primary-foreground/90">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mx-auto mt-16 max-w-3xl">
            <h3 className="text-center font-display text-2xl font-semibold text-primary-foreground">Find out more</h3>
            <div className="mt-8">
              <ContactForm inquiryType="shield_alpha" context="Venus Shield" />
            </div>
          </div>
          <p className="mt-16 text-center font-display text-2xl font-semibold text-gold sm:text-3xl">
            Use more AI. Lose less control.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
