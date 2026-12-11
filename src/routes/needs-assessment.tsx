import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ClipboardList } from "lucide-react";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { aiProgramAssessment } from "@/lib/ai-tools";
import { breadcrumbScript } from "@/lib/breadcrumbs";

export const Route = createFileRoute("/needs-assessment")({
  head: () => ({
    meta: [
      { title: "AI Readiness Assessment | Venus AI" },
      {
        name: "description",
        content:
           "A guided AI readiness assessment that benchmarks your organization's AI maturity across adoption, governance, risk, training, and measurement.",
      },
      { property: "og:title", content: "AI Readiness Assessment | Venus AI" },
      {
        property: "og:description",
        content:
          "Turn 'we should do something with AI' into a staged, funded plan with clear owners — a board-ready findings report from Venus AI.",
      },
      { property: "og:type", content: "website" },
       { property: "og:url", content: "https://www.venusaipros.com/needs-assessment" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
     links: [{ rel: "canonical", href: "https://www.venusaipros.com/needs-assessment" }],
    scripts: [breadcrumbScript([{ name: "AI Program Needs Assessment", path: "/needs-assessment" }])],
  }),
  component: NeedsAssessmentPage,
});

const overview = [
  "A diagnostic of where your AI program actually stands across adoption, governance, risk controls, training, and measurement — and what to do next in priority order.",
  "The output is a roadmap, not a score for its own sake. We benchmark where you are today, surface the gaps that carry real exposure, and sequence the work so leadership can fund and assign it without re-deciding every step.",
];

const inputs = [
  { title: "Current usage", description: "Which tools are in use, by whom, sanctioned or otherwise." },
  { title: "Governance artifacts", description: "Policies, registries, and approval processes that exist today." },
  { title: "Risk posture", description: "Regulatory exposure, data sensitivity, and sector requirements." },
   { title: "Stakeholder input", description: "Responses from operations, security, IT, governance, and business owners." },
];

const outputs = [
  {
    title: "Maturity profile",
    description: "Rating per dimension with the evidence behind it.",
    example: "Governance: developing — policy exists, no model registry or review gate.",
  },
  {
    title: "Gap list",
    description: "Specific missing controls, ranked by exposure.",
    example: "No shadow-AI discovery; no vendor AI clause; no incident path for model failures.",
  },
  {
    title: "Roadmap",
    description: "Sequenced actions with owners and a realistic timeline.",
    example: "0–30 days: registry and acceptable-use policy. 30–90: vendor terms and training.",
  },
];

function NeedsAssessmentPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="bg-primary">
        <div className="mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 sm:pb-24 sm:pt-24 lg:px-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary-foreground/70 transition-colors hover:text-primary-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </Link>
          <p className="mt-8 font-display text-sm font-semibold uppercase tracking-wider text-primary-foreground/70">
            Consulting engagement
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold leading-tight tracking-tight text-primary-foreground sm:text-5xl">
            {aiProgramAssessment.name}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/80">
            {aiProgramAssessment.summary}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              to="/"
              hash="contact"
              className="inline-flex items-center gap-2 rounded-md bg-primary-foreground px-6 py-3 text-sm font-semibold text-primary transition-opacity hover:opacity-90"
            >
               Talk With a Founder
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
               to="/risk-assessment"
              className="inline-flex items-center gap-2 rounded-md border border-primary-foreground/30 px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
            >
               Take the AI Program Assessment
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/5 text-primary">
            <ClipboardList className="h-6 w-6" />
          </div>
          <h2 className="mt-6 font-display text-2xl font-semibold text-foreground">How it works</h2>
          <div className="mt-6 space-y-5">
            {overview.map((paragraph) => (
              <p key={paragraph.slice(0, 40)} className="text-lg leading-relaxed text-muted-foreground">
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-secondary/30 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-semibold text-foreground">What we assess</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {aiProgramAssessment.dimensions.map((item, index) => (
              <article key={item.title} className="rounded-xl border border-border bg-card p-6 shadow-sm">
                <p className="font-display text-sm font-semibold text-primary">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 font-display text-lg font-semibold text-card-foreground">{item.title}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-semibold text-foreground">What we need from you</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              The inputs that make the output useful. Missing any of these usually shows up as a vague result.
            </p>
          </div>
          <dl className="mt-10 grid gap-6 md:grid-cols-2">
            {inputs.map((input) => (
              <div key={input.title} className="rounded-xl border border-border bg-card p-6 shadow-sm">
                <dt className="font-display text-base font-semibold text-card-foreground">{input.title}</dt>
                <dd className="mt-2 leading-relaxed text-muted-foreground">{input.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="border-t border-border bg-secondary/30 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-semibold text-foreground">What you get back</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              A board-ready findings report and roadmap. Representative outputs are shown below; every output is reviewed
              by a qualified professional before it is relied on.
            </p>
          </div>
          <div className="mt-10 space-y-6">
            {outputs.map((output) => (
              <article key={output.title} className="rounded-xl border border-border bg-card p-8 shadow-sm">
                <h3 className="font-display text-lg font-semibold text-card-foreground">{output.title}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{output.description}</p>
                <figure className="mt-5 border-l-2 border-primary/50 bg-secondary/50 px-5 py-4">
                  <figcaption className="font-display text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Example
                  </figcaption>
                  <blockquote className="mt-2 leading-relaxed text-foreground">{output.example}</blockquote>
                </figure>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl bg-primary px-8 py-12 sm:px-12">
            <h2 className="font-display text-2xl font-semibold text-primary-foreground sm:text-3xl">
              Ready to benchmark your AI program?
            </h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-primary-foreground/80">
              We tailor the assessment to your team, sector, and risk tolerance, then deliver a roadmap you can take to
               leadership and the board.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/"
                hash="contact"
                className="inline-flex items-center gap-2 rounded-md bg-primary-foreground px-6 py-3 text-sm font-semibold text-primary transition-opacity hover:opacity-90"
              >
                 Talk With a Founder
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/fees"
                className="inline-flex items-center gap-2 rounded-md border border-primary-foreground/30 px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
              >
                 See pricing
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
