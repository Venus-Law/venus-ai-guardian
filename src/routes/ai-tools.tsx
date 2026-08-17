import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, ShieldCheck } from "lucide-react";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { aiTools, aiToolCategories, aiToolPrinciples, negotiationPlaybook, legalDevNotifier, marketingContentReviewer, promptingSuite, ndaRiskAnalyzer, legalEscalationTracker, thoughtLeadershipWorkflow } from "@/lib/ai-tools";

export const Route = createFileRoute("/ai-tools")({
  head: () => ({
    meta: [
      { title: "AI Tools | Venus Law" },
      {
        name: "description",
        content:
          "The AI tools Venus Law uses and vets for contract review, legal research, privacy compliance, and AI governance — with the safeguards behind each.",
      },
      { property: "og:title", content: "AI Tools | Venus Law" },
      {
        property: "og:description",
        content:
          "How Venus Law applies AI to contract review, research, privacy, and governance work — and the confidentiality safeguards behind it.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AiToolsPage,
});

function AiToolsPage() {
  const [active, setActive] = useState<(typeof aiToolCategories)[number]>("All");
  const visible = active === "All" ? aiTools : aiTools.filter((tool) => tool.category === active);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="bg-primary pt-16">
        <div className="mx-auto max-w-7xl px-4 pb-20 pt-20 sm:px-6 sm:pb-24 sm:pt-28 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-primary-foreground/70">
              AI Tools
            </p>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight text-primary-foreground sm:text-5xl">
              The technology behind the counsel.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/80">
              We use artificial intelligence the way we advise clients to: deliberately, with documented governance and
              a lawyer accountable for every output. Here is what we run, and where the guardrails sit.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2">
            {aiToolCategories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActive(category)}
                aria-pressed={active === category}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                  active === category
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-muted-foreground hover:text-foreground"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((tool) => (
              <article
                key={tool.name}
                className="flex flex-col rounded-xl border border-border bg-card p-8 shadow-sm transition-shadow hover:shadow-md"
              >
                <p className="font-display text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {tool.category}
                </p>
                <h2 className="mt-4 font-display text-xl font-semibold text-card-foreground">{tool.name}</h2>
                <p className="mt-3 leading-relaxed text-muted-foreground">{tool.summary}</p>
                <ul className="mt-6 space-y-2 text-sm text-muted-foreground">
                  {tool.useCases.map((useCase) => (
                    <li key={useCase} className="flex gap-3">
                      <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/60" />
                      <span>{useCase}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-1 items-end">
                  <p className="flex gap-3 rounded-lg bg-secondary/60 p-4 text-sm text-muted-foreground">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <span>{tool.riskNote}</span>
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-card/40 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Playbook
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {negotiationPlaybook.name}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{negotiationPlaybook.summary}</p>
            <a
              href={negotiationPlaybook.href}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Open the playbook
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {negotiationPlaybook.modules.map((module, index) => (
              <a
                key={module.title}
                href={module.href}
                target="_blank"
                rel="noreferrer"
                className="group flex gap-4 rounded-xl border border-border bg-card p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <span className="font-display text-sm font-semibold text-muted-foreground/60">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>
                  <span className="flex items-center gap-2 font-display font-semibold text-card-foreground">
                    {module.title}
                    <ArrowRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                  </span>
                  <span className="mt-2 block text-sm leading-relaxed text-muted-foreground">
                    {module.description}
                  </span>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-card/40 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Monitoring
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {legalDevNotifier.name}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{legalDevNotifier.summary}</p>
            <a
              href={legalDevNotifier.href}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Open the tool
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {legalDevNotifier.features.map((feature, index) => (
              <div
                key={feature.title}
                className="flex gap-4 rounded-xl border border-border bg-card p-6 shadow-sm"
              >
                <span className="font-display text-sm font-semibold text-muted-foreground/60">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>
                  <span className="font-display font-semibold text-card-foreground">{feature.title}</span>
                  <span className="mt-2 block text-sm leading-relaxed text-muted-foreground">
                    {feature.description}
                  </span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-card/40 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Review
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {marketingContentReviewer.name}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{marketingContentReviewer.summary}</p>
            <a
              href={marketingContentReviewer.href}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Open the tool
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {marketingContentReviewer.checks.map((check, index) => (
              <div
                key={check.title}
                className="flex gap-4 rounded-xl border border-border bg-card p-6 shadow-sm"
              >
                <span className="font-display text-sm font-semibold text-muted-foreground/60">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>
                  <span className="font-display font-semibold text-card-foreground">{check.title}</span>
                  <span className="mt-2 block text-sm leading-relaxed text-muted-foreground">
                    {check.description}
                  </span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-card/40 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Prompting Suite
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {promptingSuite.name}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{promptingSuite.summary}</p>
            <a
              href={promptingSuite.href}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Open the suite
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {promptingSuite.areas.map((area, index) => (
              <div
                key={area.title}
                className="flex gap-4 rounded-xl border border-border bg-card p-6 shadow-sm"
              >
                <span className="font-display text-sm font-semibold text-muted-foreground/60">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>
                  <span className="font-display font-semibold text-card-foreground">{area.title}</span>
                  <span className="mt-2 block text-sm leading-relaxed text-muted-foreground">
                    {area.description}
                  </span>
                </span>
              </div>
            ))}
          </div>

          <div className="mt-14 overflow-hidden rounded-xl border border-border bg-card shadow-sm">
            <iframe
              src={promptingSuite.href}
              title="Providentia AI Intelligence Suite"
              className="h-[640px] w-full"
              style={{ border: 0 }}
              loading="lazy"
              allow="clipboard-write"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-card/40 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Analyzer
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {ndaRiskAnalyzer.name}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{ndaRiskAnalyzer.summary}</p>
            <a
              href={ndaRiskAnalyzer.href}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Open the analyzer
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>

          <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {ndaRiskAnalyzer.checks.map((check, index) => (
              <div
                key={check.title}
                className="flex gap-4 rounded-xl border border-border bg-card p-6 shadow-sm"
              >
                <span className="font-display text-sm font-semibold text-muted-foreground/60">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>
                  <span className="font-display font-semibold text-card-foreground">{check.title}</span>
                  <span className="mt-2 block text-sm leading-relaxed text-muted-foreground">
                    {check.description}
                  </span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-card/40 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Escalation
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {legalEscalationTracker.name}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{legalEscalationTracker.summary}</p>
            {legalEscalationTracker.href ? (
              <a
                href={legalEscalationTracker.href}
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Open the tracker
                <ArrowRight className="h-4 w-4" />
              </a>
            ) : (
              <p className="mt-8 inline-flex items-center gap-2 rounded-md border border-dashed border-border bg-secondary/40 px-6 py-3 text-base font-medium text-muted-foreground">
                Link pending — share the tool URL and we'll wire it up.
              </p>
            )}
          </div>

          <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {legalEscalationTracker.stages.map((stage, index) => (
              <div
                key={stage.title}
                className="flex gap-4 rounded-xl border border-border bg-card p-6 shadow-sm"
              >
                <span className="font-display text-sm font-semibold text-muted-foreground/60">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>
                  <span className="font-display font-semibold text-card-foreground">{stage.title}</span>
                  <span className="mt-2 block text-sm leading-relaxed text-muted-foreground">
                    {stage.description}
                  </span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-card/40 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Thought Leadership
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {thoughtLeadershipWorkflow.name}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{thoughtLeadershipWorkflow.summary}</p>
            {thoughtLeadershipWorkflow.href ? (
              <a
                href={thoughtLeadershipWorkflow.href}
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Open the workflow
                <ArrowRight className="h-4 w-4" />
              </a>
            ) : (
              <p className="mt-8 inline-flex items-center gap-2 rounded-md border border-dashed border-border bg-secondary/40 px-6 py-3 text-base font-medium text-muted-foreground">
                Link pending — share the tool URL and we'll wire it up.
              </p>
            )}
          </div>

          <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {thoughtLeadershipWorkflow.stages.map((stage, index) => (
              <div
                key={stage.title}
                className="flex gap-4 rounded-xl border border-border bg-card p-6 shadow-sm"
              >
                <span className="font-display text-sm font-semibold text-muted-foreground/60">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>
                  <span className="font-display font-semibold text-card-foreground">{stage.title}</span>
                  <span className="mt-2 block text-sm leading-relaxed text-muted-foreground">
                    {stage.description}
                  </span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-secondary/50 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Our Standards
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Useful only if it is trustworthy.
            </h2>
          </div>
          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {aiToolPrinciples.map((principle, index) => (
              <div key={principle.title} className="flex gap-6">
                <span className="font-display text-3xl font-semibold text-muted-foreground/50">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-foreground">{principle.title}</h3>
                  <p className="mt-2 text-muted-foreground">{principle.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-primary py-20 sm:py-28">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-primary-foreground sm:text-4xl">
            Deploying AI in your own operations?
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/80">
            We help teams inventory their models, assess risk, and put governance in place that regulators and
            customers can actually verify.
          </p>
          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              to="/"
              hash="contact"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-primary-foreground px-6 py-3 text-base font-semibold text-primary transition-colors hover:bg-primary-foreground/90"
            >
              Schedule a consultation
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/ai-governance"
              className="inline-flex items-center justify-center rounded-md border border-primary-foreground/20 bg-primary-foreground/5 px-6 py-3 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
            >
              AI governance practice
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
