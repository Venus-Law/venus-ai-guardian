import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Brain, Compass, Gauge, Layers, Shield, Sparkles, Wrench } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ContactForm } from "@/components/ContactForm";
import { matters } from "@/lib/matters";
import heroVideo from "@/assets/hero-brand-video.mp4.asset.json";
import { HomepageVideo } from "@/components/HomepageVideo";
import shareImage from "@/assets/og-share.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Venus AI | AI Strategy, Implementation & Governance" },
      {
        name: "description",
        content:
          "Venus AI helps organizations move from AI experimentation to execution through strategy, implementation, governance, and intelligent systems built around their business.",
      },
      { property: "og:title", content: "Venus AI | AI Strategy, Implementation & Governance" },
      {
        property: "og:description",
        content:
          "Build your AI advantage. Strategy, implementation, governance, and AI tools for founders, executives, and growing companies.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://venusaipros.com/" },
      { property: "og:image", content: `https://venusaipros.com${shareImage.url}` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: `https://venusaipros.com${shareImage.url}` },
    ],
    links: [{ rel: "canonical", href: "https://venusaipros.com/" }],
  }),
  component: Index,
});

const capabilities = [
  {
    icon: Compass,
    title: "AI Strategy",
    to: "/services/strategy",
    description:
      "Identify high-value AI opportunities, develop adoption roadmaps, evaluate vendors, prioritize initiatives, and align AI investment with business goals.",
  },
  {
    icon: Gauge,
    title: "AI Implementation",
    to: "/services/implementation",
    description:
      "Design and deploy workflows, tools, automations, integrations, and AI-enabled operating systems that produce measurable business outcomes.",
  },
  {
    icon: Shield,
    title: "AI Governance",
    to: "/services/governance",
    description:
      "Build responsible AI programs: risk classification, policies, model oversight, vendor governance, privacy, compliance, and regulatory readiness.",
  },
  {
    icon: Wrench,
    title: "AI Tools & Solutions",
    to: "/services/tools",
    description:
      "Develop and deploy practical AI systems — internal tools, assessments, policy builders, knowledge systems, and custom AI capabilities.",
  },
] as const;

const executionStages = [
  {
    title: "Strategy",
    description:
      "Identify the opportunities worth pursuing, define the business case, and sequence the work around measurable value.",
  },
  {
    title: "Build",
    description:
      "Design and build a focused system or workflow using real operating requirements, not a generic demonstration.",
  },
  {
    title: "Implement",
    description:
      "Configuration, integration, access controls, and training — so the tool becomes part of the job rather than an experiment on the side.",
  },
  {
    title: "Govern",
    description:
      "Inventory, risk tiering, review gates, and reporting that hold up in a customer security review or a board conversation.",
  },
  {
    title: "Scale",
    description:
      "Measure performance, improve the workflow, and expand what works without losing control of quality, access, or risk.",
  },
];

const venusTools = [
  { name: "Contract Builder", to: "/drafting-assistant", status: "Available" },
  { name: "Policy Builder", to: "/policy-generator", status: "Available" },
  { name: "Marketing Content Review", to: "/marketing-review", status: "Available" },
  { name: "AI Program Assessment", to: "/risk-assessment", status: "Available" },
  { name: "Knowledge Assistant", to: "/knowledge", status: "Demo" },
  { name: "AI Tool Directory", to: "/tools", status: "Available" },
] as const;

const whyVenus = [
  {
    icon: Layers,
    title: "Strategy through execution",
    description:
      "The same team that recommends the plan builds it. Nothing gets handed to a separate delivery vendor.",
  },
  {
    icon: Brain,
    title: "Operators, not observers",
    description:
      "Advice grounded in shipping systems — how tools behave with real data, real users, and real approval chains.",
  },
  {
    icon: Shield,
    title: "Risk handled in the design",
    description:
      "Governance, privacy, and vendor oversight are built into the rollout rather than added after an incident.",
  },
  {
    icon: Sparkles,
    title: "Built for the business case",
    description:
      "Every engagement ends with something you can measure, defend to a board, and take through diligence.",
  },
] as const;

const pricingModels = [
  {
    name: "Projects",
    description: "A defined scope, a fixed price, and a written deliverable — agreed before any work begins.",
  },
  {
    name: "Advisory Retainers",
    description: "Ongoing access and a set volume of work each month for teams making AI decisions continuously.",
  },
  {
    name: "Transformation Programs",
    description: "Multi-phase engagements priced by stage, with a decision point before each phase starts.",
  },
];

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero — full-screen landing video */}
      <section className="relative flex min-h-[calc(100svh-2rem)] items-center overflow-hidden bg-primary">
        <div className="absolute inset-0">
          <video
            className="h-full w-full object-cover"
            src={heroVideo.url}
            autoPlay
            muted
            loop
            playsInline
             preload="metadata"
             poster={shareImage.url}
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-primary/55" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/70 to-primary/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-primary/40" />
        </div>

        <div className="relative mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-gold sm:text-sm">
              Strategy · Implementation · Governance · Intelligent systems
            </p>
            <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-primary-foreground sm:text-6xl lg:text-7xl">
              Build Your AI Advantage.
            </h1>
            <span className="mt-6 block h-px w-24 bg-gold" aria-hidden="true" />
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-primary-foreground/85 sm:text-xl">
               We help growing and regulated businesses turn scattered AI experimentation into working systems—with
               the strategy, implementation, and governance needed to scale responsibly.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4">
              <Link
                to="/"
                hash="contact"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-gold px-6 py-3.5 text-base font-semibold text-gold-foreground transition-colors hover:bg-gold/90"
              >
                 Talk With a Founder
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                 to="/risk-assessment"
                className="inline-flex items-center justify-center rounded-md border border-primary-foreground/20 bg-primary-foreground/5 px-6 py-3.5 text-base font-semibold text-primary-foreground backdrop-blur transition-colors hover:bg-primary-foreground/10"
              >
                 Take the AI Assessment
              </Link>
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 text-primary-foreground/60">
          <span className="font-display text-[11px] font-semibold uppercase tracking-[0.3em]">Scroll to explore</span>
        </div>
      </section>

      {/* Four capabilities */}
      <section id="capabilities" className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Capabilities
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Four ways we turn AI into an operating advantage.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              We help you find where AI creates value, implement the right systems, govern the risk, and build teams
              capable of using AI well.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map((area) => (
              <Link
                key={area.title}
                to={area.to}
                className="group flex flex-col rounded-xl border border-border bg-card p-7 shadow-sm transition-all hover:-translate-y-0.5 hover:border-gold/40 hover:shadow-md sm:p-8"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/5 text-primary">
                  <area.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold text-card-foreground">{area.title}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{area.description}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  Learn more
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* From experimentation to execution */}
      <section id="approach" className="border-y border-border bg-secondary/50 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-20">
            <div>
              <p className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                The Venus approach
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                 Strategy → Build → Implement → Govern → Scale.
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                Most companies already have AI somewhere in the building. What they do not have is a decision about
                where it belongs, a system that runs it, and a way to answer for it. That is the gap we close.
              </p>
               <p className="mt-6 font-display text-lg font-semibold text-foreground">
                 Our consulting runs on technology we built.
               </p>
              <Link
                to="/services"
                className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary"
              >
                See how we work
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="space-y-8">
              {executionStages.map((stage, index) => (
                <div key={stage.title} className="flex gap-5 sm:gap-6">
                  <span className="font-display text-2xl font-semibold text-gold sm:text-3xl">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-foreground">{stage.title}</h3>
                    <p className="mt-2 leading-relaxed text-muted-foreground">{stage.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-border py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <div>
              <p className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                Proof, built into the work
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold text-foreground sm:text-4xl">
                Every pilot starts with a baseline.
              </h2>
              <p className="mt-5 leading-relaxed text-muted-foreground">
                We agree how success will be measured before implementation, then document what changed. Verified
                client outcomes and testimonials can be added here only when clients authorize publication.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {["Cycle time", "Quality and exception rates", "Adoption and workflow usage", "Operational effort and cost"].map(
                (metric) => (
                  <div key={metric} className="border-l-2 border-gold px-5 py-3">
                    <h3 className="font-display text-base font-semibold text-foreground">{metric}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">Baseline, target, and post-launch measurement.</p>
                  </div>
                ),
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Technology built by Venus */}
      <section id="technology" className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Technology Built by Venus
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Our consulting runs on tools we built.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Practical AI tools designed to help organizations assess risk, create policies, evaluate technology,
              manage knowledge, and operationalize AI.
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {venusTools.map((tool) => (
              <Link
                key={tool.name}
                to={tool.to}
                className="group flex items-center justify-between gap-4 rounded-xl border border-border bg-card p-6 transition-shadow hover:shadow-md"
              >
                <div>
                  <h3 className="font-display text-base font-semibold text-card-foreground">{tool.name}</h3>
                  <span className="mt-2 inline-block rounded-full border border-border px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    {tool.status}
                  </span>
                </div>
                <ArrowRight className="h-5 w-5 shrink-0 text-primary transition-transform group-hover:translate-x-1" />
              </Link>
            ))}
          </div>

          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            Tools marked <span className="font-medium text-foreground">Available</span> are open to use now. Tools
            marked <span className="font-medium text-foreground">Demo</span> show how a system works and are
            configured per client before production use. Output is informational and is reviewed by a person before
            it is relied on.
          </p>
        </div>
      </section>

      <HomepageVideo />

      {/* Why Venus */}
      <section id="why-venus" className="border-y border-border bg-secondary/50 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Why Venus
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Experience built across technology, growth, and regulated industries.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Venus AI was founded by operators who have worked on both sides of the problem — the technology and
              risk side, and the commercial side that has to sell, scale, and defend it.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {whyVenus.map((point) => (
              <div key={point.title} className="rounded-xl border border-border bg-card p-7 shadow-sm">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-primary/5 text-primary">
                  <point.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-card-foreground">{point.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{point.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <Link to="/team" className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
              Meet the founders
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* How we help */}
      <section id="how-we-help" className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                How We Help
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Representative engagements.
              </h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Hypothetical scenarios that show the shape of our work. They are illustrations, not client accounts.
              </p>
            </div>
            <Link to="/matters" className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
              See all examples
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
             {matters.filter((matter) => matter.practiceArea.to !== "/intellectual-property").slice(0, 3).map((matter) => (
              <Link
                key={matter.slug}
                to="/matters/$slug"
                params={{ slug: matter.slug }}
                className="group flex flex-col rounded-xl border border-border bg-card p-8 shadow-sm transition-shadow hover:shadow-md"
              >
                <p className="font-display text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {matter.category}
                </p>
                <h3 className="mt-4 font-display text-xl font-semibold text-card-foreground">{matter.title}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{matter.summary}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  View example
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-16 overflow-hidden rounded-xl border border-primary/20 bg-primary p-6 sm:p-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-2xl">
                <p className="font-display text-sm font-semibold uppercase tracking-wider text-gold">Start here</p>
                <h3 className="mt-2 font-display text-xl font-semibold text-primary-foreground">
                  AI Program Assessment
                </h3>
                <p className="mt-2 leading-relaxed text-primary-foreground/80">
                  Answer a short set of questions and get a scored view of your AI risk profile with prioritized next
                  steps.
                </p>
              </div>
              <Link
                to="/risk-assessment"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-gold px-5 py-3 text-sm font-semibold text-gold-foreground transition-colors hover:bg-gold/90"
              >
                Take the assessment
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing philosophy */}
      <section id="pricing" className="border-y border-border bg-secondary/50 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Pricing
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Predictable pricing. Agreed before the work starts.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Three ways to work with us. Scope and price are written down before anything begins, and anything
              outside that scope is quoted separately rather than added quietly.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {pricingModels.map((model) => (
              <div key={model.name} className="rounded-xl border border-border bg-card p-8 shadow-sm">
                <h3 className="font-display text-xl font-semibold text-card-foreground">{model.name}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{model.description}</p>
              </div>
            ))}
          </div>

          <Link to="/fees" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary">
            See how pricing works
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Contact CTA */}
      <section id="contact" className="bg-primary py-20 sm:py-28">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-primary-foreground sm:text-4xl">
              Start a conversation.
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/80">
              Tell us what you are trying to accomplish. We will tell you plainly whether AI is the right answer and
              what it would take to do it properly.
            </p>
          </div>

          <div className="mt-12">
            <ContactForm />
          </div>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 text-sm text-primary-foreground/70 sm:flex-row sm:gap-8">
            <a href="mailto:info@venusaipros.com" className="hover:text-primary-foreground">
              info@venusaipros.com
            </a>
            <a href="tel:+12248303120" className="hover:text-primary-foreground">
              +1 (224) 830-3120
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
