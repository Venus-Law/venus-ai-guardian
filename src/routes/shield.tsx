import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, ShieldAlert, UserCheck, Ban } from "lucide-react";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/shield")({
  head: () => ({
    meta: [
      { title: "Venus Shield — AI Agent Governance, Entering Alpha | Venus AI" },
      {
        name: "description",
        content:
          "Venus Shield is an AI agent governance and control layer entering alpha testing, designed to evaluate risk, permissions, and policy before autonomous AI actions are executed.",
      },
      { property: "og:title", content: "Venus Shield — Control before action" },
      {
        property: "og:description",
        content:
          "An AI agent governance and control layer preparing for alpha testing. Early alpha partners wanted.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://venusaipros.com/shield" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://venusaipros.com/shield" }],
  }),
  component: ShieldPage,
});

const outcomes = [
  { icon: CheckCircle2, title: "Proceed", text: "Routine, authorized actions can move forward." },
  {
    icon: UserCheck,
    title: "Verify or approve",
    text: "Higher-risk actions can trigger additional verification, human approval, or escalation.",
  },
  { icon: Ban, title: "Block", text: "Actions outside policy or acceptable risk can be blocked entirely." },
];

const factors = ["Permissions", "Context", "Risk", "Organizational policy", "Potential impact"];

const alphaFocus = [
  "Validating the control model in real-world AI agent environments",
  "Testing risk-based decisioning and human-approval workflows",
  "Working with early organizations to understand how Shield performs against actual operational requirements",
];

function ShieldPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="bg-primary pt-16">
        <div className="mx-auto max-w-7xl px-4 pb-20 pt-20 sm:px-6 sm:pb-24 sm:pt-24 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-accent/40 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent">
              <ShieldAlert className="h-3.5 w-3.5" /> Preparing for alpha testing
            </span>
            <h1 className="mt-6 font-display text-4xl font-semibold leading-tight tracking-tight text-primary-foreground sm:text-6xl">
              Venus Shield
            </h1>
            <p className="mt-3 font-display text-2xl text-accent sm:text-3xl">Control before action.</p>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/80">
              Venus Shield is an AI governance and control layer designed for a world where AI agents are
              increasingly capable of taking real-world actions.
            </p>
            <a
              href="#alpha"
              className="mt-10 inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3 font-display text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent/90"
            >
              Talk With Us About Alpha Testing <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">How it's designed to work</p>
          <h2 className="mt-3 max-w-3xl font-display text-3xl font-semibold tracking-tight text-foreground">
            Every requested action is evaluated before it executes.
          </h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
            Shield is designed to evaluate an AI agent's requested action against:
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {factors.map((f) => (
              <span key={f} className="rounded-full border border-border bg-card px-4 py-1.5 text-sm font-medium text-foreground">
                {f}
              </span>
            ))}
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {outcomes.map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-xl border border-border bg-card p-8 shadow-sm">
                <Icon className="h-6 w-6 text-primary" />
                <h3 className="mt-4 font-display text-xl font-semibold text-card-foreground">{title}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-muted/40 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground">The alpha program</h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
            Venus Shield is currently preparing to enter alpha testing. This next phase will focus on:
          </p>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {alphaFocus.map((item) => (
              <li key={item} className="rounded-xl border border-border bg-card p-6 text-sm leading-relaxed text-card-foreground">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="alpha" className="bg-primary py-20 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-primary-foreground">
            Interested in becoming an early Venus Shield alpha partner?
          </h2>
          <p className="mt-4 leading-relaxed text-primary-foreground/80">
            We're beginning conversations with organizations and AI platforms interested in testing Shield against
            real-world workflows and helping shape the next generation of AI agent governance.
          </p>
          <Link
            to="/"
            hash="contact"
            className="mt-8 inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3 font-display text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent/90"
          >
            Talk With Us About Alpha Testing <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
