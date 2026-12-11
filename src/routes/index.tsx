import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Building2, Compass, Gauge, HeartPulse, Scale, Shield, Wrench } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ContactForm } from "@/components/ContactForm";
import { FeaturedOffers } from "@/components/FeaturedOffers";
import { matters } from "@/lib/matters";
import heroVideo from "@/assets/hero-brand-video.mp4.asset.json";
import shareImage from "@/assets/og-share.jpg.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Venus AI | AI Governance Consulting for Regulated Industries" },
      {
        name: "description",
        content:
          "Venus AI provides AI governance consulting, AI strategy, and AI implementation for mid-market financial services, healthcare, and legal organizations — including AI readiness assessments and AI vendor risk assessments.",
      },
      { property: "og:title", content: "Venus AI | AI Governance Consulting for Regulated Industries" },
      {
        property: "og:description",
        content:
          "We help mid-market financial services, healthcare, and legal organizations put AI to work with the strategy, implementation, and governance their operations require.",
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

const audiences = [
  {
    icon: Building2,
    title: "Financial Services",
    slug: "financial-services",
    description:
      "Banks, lenders, wealth and insurance teams adopting AI where model risk, data protection, and supervisory expectations apply.",
  },
  {
    icon: HeartPulse,
    title: "Healthcare",
    slug: "healthcare",
    description:
      "Providers, payers, and health-technology teams using AI around sensitive health information and clinical-adjacent workflows.",
  },
  {
    icon: Scale,
    title: "Legal Services",
    slug: "legal-services",
    description:
      "Law firms, legal departments, and legal operations teams putting AI into drafting, review, knowledge, and intake workflows.",
  },
] as const;

const problems = [
  {
    title: "AI use is happening without a plan",
    description: "Teams adopt tools informally. Leadership cannot see where AI is used, what data it touches, or whether it is working.",
  },
  {
    title: "Pilots stall before production",
    description: "Promising experiments never reach real workflows because integration, access, review, and ownership were not designed in.",
  },
  {
    title: "Governance is unclear or paper-only",
    description: "Policies exist but are not connected to how tools are selected, approved, monitored, and reviewed by people.",
  },
  {
    title: "Vendor and data questions slow decisions",
    description: "Procurement, security, and privacy reviews need clear answers about how AI vendors handle sensitive information.",
  },
] as const;

const capabilities = [
  {
    icon: Compass,
    title: "AI Strategy",
    to: "/services/strategy",
    description: "Identify worthwhile use cases, evaluate vendors, and build a prioritized adoption roadmap tied to business goals.",
  },
  {
    icon: Gauge,
    title: "AI Implementation",
    to: "/services/implementation",
    description: "Design and deploy AI-enabled workflows, integrations, and access controls that work inside real operations.",
  },
  {
    icon: Shield,
    title: "AI Governance",
    to: "/services/governance",
    description: "Policies, inventories, risk tiering, vendor oversight, and human-review processes connected to day-to-day work.",
  },
  {
    icon: Wrench,
    title: "AI Tools & Solutions",
    to: "/services/tools",
    description: "Practical internal tools and ongoing support so AI systems keep working as needs, vendors, and rules change.",
  },
] as const;

const engagementSteps = [
  { title: "Initial conversation", description: "A founder reviews your inquiry and discusses your goals, constraints, and whether we are a fit." },
  { title: "Scoping", description: "We agree on objectives, deliverables, who participates on your side, and how success will be measured." },
  { title: "Statement of work", description: "Scope and engagement model are written down before work begins." },
  { title: "Delivery", description: "We work with your team on strategy, implementation, and governance, with regular checkpoints." },
  { title: "Handover and support", description: "Documentation, training, and optional ongoing support so your team can operate what was built." },
] as const;

const sampleDeliverables = [
  "AI use-case inventory and prioritization",
  "Adoption roadmap with decision points",
  "AI acceptable-use and governance policy set",
  "Vendor evaluation and data-handling questionnaire",
  "Workflow design with human-review checkpoints",
  "Baseline and post-launch measurement plan",
] as const;

function Index() {
  // The background video starts only after the page has finished loading, so it
  // never competes with the first paint; the still image shows until then.
  const [videoReady, setVideoReady] = useState(false);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (document.readyState === "complete") {
      setVideoReady(true);
      return;
    }
    const start = () => setVideoReady(true);
    window.addEventListener("load", start, { once: true });
    return () => window.removeEventListener("load", start);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <section className="relative flex min-h-[calc(100svh-2rem)] items-center overflow-hidden bg-primary">
        <div className="absolute inset-0">
          <img
            src={shareImage.url}
            alt=""
            fetchPriority="high"
            width={1200}
            height={630}
            className="absolute inset-0 size-full object-cover"
          />
          {videoReady && (
            <video
              className="absolute inset-0 h-full w-full object-cover motion-reduce:hidden"
              src={heroVideo.url}
              autoPlay
              muted
              loop
              playsInline
              poster={shareImage.url}
              aria-hidden="true"
            />
          )}
          <div className="absolute inset-0 bg-primary/80" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/70 to-primary/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-primary/40" />
        </div>

        <div className="relative mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-gold sm:text-sm">
              Financial Services · Healthcare · Legal Services
            </p>
            <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.05] tracking-tight text-primary-foreground sm:text-6xl lg:text-7xl">
              Practical AI. Accountable Implementation.
            </h1>
            <span className="mt-6 block h-px w-24 bg-gold" aria-hidden="true" />
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-primary-foreground/85 sm:text-xl">
              We help mid-market organizations in financial services, healthcare, and legal services put AI to
              work—with the strategy, implementation, and governance their operations require.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4">
              <Link
                to="/"
                hash="contact"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-gold px-6 py-3.5 text-base font-semibold text-gold-foreground transition-colors hover:bg-gold/90"
              >
                Talk with a Founder
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center justify-center rounded-md border border-primary-foreground/20 bg-primary-foreground/5 px-6 py-3.5 text-base font-semibold text-primary-foreground backdrop-blur transition-colors hover:bg-primary-foreground/10"
              >
                Explore Our Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Two ways we help */}
      <section id="two-ways" className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-gold">Two ways we help businesses</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Consulting you can engage today. A governance platform in development.
            </h2>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <article className="flex flex-col rounded-xl border border-border bg-card p-8 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Available now</p>
              <h3 className="mt-3 font-display text-2xl font-semibold text-card-foreground">AI Consulting &amp; Governance</h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                We help organizations implement AI, improve workflows, establish governance frameworks, and manage the
                operational risks associated with AI adoption.
              </p>
              <ul className="mt-6 flex-1 space-y-2 text-sm text-foreground/90">
                {[
                  "AI strategy and implementation",
                  "Healthcare AI governance",
                  "Fractional CISO partnerships",
                  "AI Deal-Readiness assessments",
                  "Vendor and technology risk assessments",
                  "Ongoing governance advisory",
                ].map((i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                    {i}
                  </li>
                ))}
              </ul>
              <Link to="/services" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
                Explore Our Services <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </article>
            <article className="flex flex-col rounded-xl border border-gold/40 bg-card p-8 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-gold">Prototype · recruiting alpha partners</p>
              <h3 className="mt-3 font-display text-2xl font-semibold text-card-foreground">Venus Shield — AI Agent Governance</h3>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Venus Shield is our emerging technology platform designed to evaluate AI-agent actions before execution,
                enforce defined policies, and support human oversight.
              </p>
              <p className="mt-4 flex-1 leading-relaxed text-muted-foreground">
                Venus Shield is currently in prototype development and recruiting qualified alpha and design partners.
              </p>
              <Link to="/venus-shield" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
                Explore Venus Shield <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* 1. Who we help */}
      <section id="who-we-help" className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">Who we help</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Mid-market organizations in regulated industries.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Organizations where confidentiality, accountability, and oversight matter as much as speed.
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {audiences.map((a) => (
              <Link
                key={a.title}
                to="/industries/$slug"
                params={{ slug: a.slug }}
                className="group flex flex-col rounded-xl border border-border bg-card p-7 shadow-sm transition-all hover:border-gold/40 hover:shadow-md"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/5 text-primary">
                  <a.icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold text-card-foreground">{a.title}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{a.description}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  {a.title} overview
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Problems */}
      <section id="problems" className="border-y border-border bg-secondary/50 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">The problems we solve</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Moving from scattered AI use to accountable operations.
            </h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {problems.map((p) => (
              <div key={p.title} className="border-l-2 border-gold bg-card px-6 py-5">
                <h3 className="font-display text-lg font-semibold text-foreground">{p.title}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Services */}
      <section id="services" className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">Consulting services</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Strategy, implementation, governance, and ongoing support.
            </h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map((area) => (
              <Link
                key={area.title}
                to={area.to}
                className="group flex flex-col rounded-xl border border-border bg-card p-7 shadow-sm transition-all hover:-translate-y-0.5 hover:border-gold/40 hover:shadow-md"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/5 text-primary">
                  <area.icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold text-card-foreground">{area.title}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{area.description}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  About {area.title}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FeaturedOffers />

      {/* 4. How engagements work */}
      <section id="engagements" className="border-y border-border bg-secondary/50 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-20">
            <div>
              <p className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">How engagements work</p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Scoped in writing. Delivered with your team.
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                Engagements are structured as defined projects, advisory retainers, or multi-phase programs, agreed
                in a statement of work before work begins.
              </p>
              <Link to="/fees" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                View engagement models
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <ol className="space-y-8">
              {engagementSteps.map((stage, index) => (
                <li key={stage.title} className="flex gap-5 sm:gap-6">
                  <span className="font-display text-2xl font-semibold text-gold sm:text-3xl" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-foreground">{stage.title}</h3>
                    <p className="mt-2 leading-relaxed text-muted-foreground">{stage.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 5. Evidence and illustrative deliverables */}
      <section id="evidence" className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">Illustrative engagements</p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                What the work typically looks like.
              </h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                These are hypothetical scenarios that show the shape of our work. They are illustrations, not
                completed client work or client results.
              </p>
            </div>
            <Link to="/matters" className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
              See all illustrative examples
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {matters.slice(0, 3).map((matter) => (
              <Link
                key={matter.slug}
                to="/matters/$slug"
                params={{ slug: matter.slug }}
                className="group flex flex-col rounded-xl border border-border bg-card p-8 shadow-sm transition-shadow hover:shadow-md"
              >
                <p className="font-display text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Illustrative · {matter.category}
                </p>
                <h3 className="mt-4 font-display text-xl font-semibold text-card-foreground">{matter.title}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{matter.summary}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  View example
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-14 rounded-xl border border-border bg-secondary/50 p-8">
            <h3 className="font-display text-lg font-semibold text-foreground">Typical deliverables</h3>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {sampleDeliverables.map((d) => (
                <li key={d} className="border-l-2 border-gold pl-4 text-sm text-muted-foreground">{d}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 6. Founder experience */}
      <section id="founders" className="border-y border-border bg-secondary/50 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">Founder experience</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Founder-led from first conversation to delivery.
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Micah Thorner brings more than 18 years' experience across AI, technology, privacy, and governance, including in-house, intergovernmental, and law firm roles.
            </p>
          </div>
          <Link to="/team" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary">
            Meet the founder
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>

          <div className="mt-14 overflow-hidden rounded-xl border border-primary/20 bg-primary p-6 sm:p-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-2xl">
                <p className="font-display text-sm font-semibold uppercase tracking-wider text-gold">Resource</p>
                <h3 className="mt-2 font-display text-xl font-semibold text-primary-foreground">AI Program Assessment</h3>
                <p className="mt-2 leading-relaxed text-primary-foreground/80">
                  A short self-assessment that produces an automated, informational view of your AI program. Results
                  are not a consulting review; your own qualified team should review them before relying on them.
                </p>
              </div>
              <Link
                to="/risk-assessment"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md border border-primary-foreground/30 px-5 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
              >
                Take the AI Program Assessment
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Consultation form */}
      {/* Three ways to start */}
      <section id="start" className="border-t border-border py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-display text-sm font-semibold uppercase tracking-wider text-gold">Start a conversation</p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">Three ways to work with Venus AI</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              { t: "Schedule a Consultation", d: "For businesses seeking AI implementation, strategy, and governance services.", to: "/", hash: "contact" },
              { t: "Become a Partner", d: "For fractional CISOs, cybersecurity firms, MSPs, and strategic channel partners.", to: "/partners", hash: "contact" },
              { t: "Explore Venus Shield", d: "For companies interested in agent governance, controlled pilots, and alpha partnerships.", to: "/venus-shield", hash: "alpha" },
            ].map((p) => (
              <Link key={p.t} to={p.to} hash={p.hash} className="group flex flex-col rounded-xl border border-border bg-card p-7 shadow-sm transition-colors hover:border-gold/40">
                <h3 className="font-display text-xl font-semibold text-card-foreground">{p.t}</h3>
                <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{p.d}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  {p.t} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="scroll-mt-20 bg-primary py-20 sm:py-28">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-primary-foreground sm:text-4xl">
              Talk With a Founder
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/80">
              Tell us what you are working on. A founder will review your inquiry and follow up to discuss fit and
              next steps.
            </p>
          </div>

          <div className="mt-12">
            <ContactForm />
          </div>

          <div className="mt-8 flex justify-center text-sm text-primary-foreground/70">
            <a href="tel:+12248303120" className="hover:text-primary-foreground">
              Or call +1 (224) 830-3120
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
