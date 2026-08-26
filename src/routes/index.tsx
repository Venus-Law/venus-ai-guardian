import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Shield, Brain, FileText } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ContactForm } from "@/components/ContactForm";
import { matters } from "@/lib/matters";
import { aiProgramAssessment } from "@/lib/ai-tools";
import { toolSlug } from "@/lib/tool-details";
import heroAbstract from "@/assets/hero-abstract.jpg";

const assessmentSlug = toolSlug(aiProgramAssessment.name);

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Venus Law | IP, Data Privacy & AI Governance" },
      {
        name: "description",
        content:
          "Venus Law is a boutique firm advising on intellectual property, data privacy and protection, and artificial intelligence operations, governance, and strategy.",
      },
      { property: "og:title", content: "Venus Law | IP, Data Privacy & AI Governance" },
      {
        property: "og:description",
        content:
          "Strategic counsel for intellectual property, data privacy, and artificial intelligence governance.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const practiceAreas = [
  {
    icon: FileText,
    title: "Intellectual Property",
    to: "/intellectual-property",
    description:
      "Patent and trademark strategy, trade-secret protection, licensing, portfolio management, and enforcement counsel for technology and life-sciences clients.",
  },
  {
    icon: Shield,
    title: "Data Privacy & Protection",
    to: "/data-privacy",
    description:
      "Privacy-program design, GDPR and CCPA compliance, incident response, data-processing agreements, and cross-border data-transfer advice.",
  },
  {
    icon: Brain,
    title: "AI Operations & Governance",
    to: "/ai-governance",
    description:
      "AI governance frameworks, risk assessments, vendor diligence, regulatory compliance, and strategic counsel on deploying AI responsibly.",
  },
] as const;


const approachPoints = [
  {
    title: "Business-first perspective",
    description: "Legal advice shaped by your product roadmap, revenue model, and risk tolerance.",
  },
  {
    title: "Regulatory fluency",
    description: "Clear guidance across evolving IP, privacy, and AI regulatory landscapes.",
  },
  {
    title: "Operational pragmatism",
    description: "Policies and contracts your teams can actually implement and maintain.",
  },
];

function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <section className="relative overflow-hidden bg-primary pt-16">
        <div className="absolute inset-0 opacity-40">
          <img
            src={heroAbstract}
            alt=""
            className="h-full w-full object-cover"
            width={1920}
            height={1080}
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/80 to-primary/60" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 pb-24 pt-24 sm:px-6 sm:pb-32 sm:pt-32 lg:px-8 lg:pb-40 lg:pt-40">
          <div className="max-w-3xl">
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-primary-foreground/70">
              Boutique legal counsel
            </p>
            <h1 className="mt-6 font-display tracking-tight text-primary-foreground">
              <span className="block text-5xl font-semibold sm:text-7xl lg:text-8xl">
                Venus Law
              </span>
              <span className="mt-4 block text-3xl font-medium leading-tight sm:text-4xl lg:text-5xl">
                Counsel at the intersection of ideas, data, and intelligent systems.
              </span>
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-primary-foreground/80 sm:text-xl">
              We advise founders, enterprises, and investors on intellectual property, data privacy and
              protection, and the governance and strategy of artificial intelligence.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                to="/" hash="contact"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-primary-foreground px-6 py-3 text-base font-semibold text-primary transition-colors hover:bg-primary-foreground/90"
              >
                Schedule a consultation
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/" hash="practice-areas"
                className="inline-flex items-center justify-center rounded-md border border-primary-foreground/20 bg-primary-foreground/5 px-6 py-3 text-base font-semibold text-primary-foreground backdrop-blur transition-colors hover:bg-primary-foreground/10"
              >
                Explore practice areas
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Practice Areas */}
      <section id="practice-areas" className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Practice Areas
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Where technology meets legal judgment.
            </h2>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {practiceAreas.map((area) => (
              <Link
                key={area.title}
                to={area.to}
                className="group flex flex-col rounded-xl border border-border bg-card p-8 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/5 text-primary">
                  <area.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-6 font-display text-xl font-semibold text-card-foreground">{area.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{area.description}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  Learn more
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}

          </div>
        </div>
      </section>

      {/* Representative Matters */}
      <section id="matters" className="border-t border-border py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                Representative Matters
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Selected work, described plainly.
              </h2>
            </div>
            <Link to="/matters" className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
              View all matters
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {matters.slice(0, 3).map((matter) => (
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
                  View matter
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Approach */}
      <section id="approach" className="border-t border-border bg-secondary/50 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-16 lg:grid-cols-2">
            <div>
              <p className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                Our Approach
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Clear thinking. Practical guidance.
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
                We translate complex legal and regulatory questions into actionable strategy. Whether you are
                protecting a breakthrough invention, building a privacy program, or operationalizing AI, we work as an
                extension of your team.
              </p>
            </div>

            <div className="space-y-10">
              {approachPoints.map((point, index) => (
                <div key={point.title} className="flex gap-6">
                  <span className="font-display text-3xl font-semibold text-muted-foreground/50">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-foreground">{point.title}</h3>
                    <p className="mt-2 text-muted-foreground">{point.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* AI Program Needs Assessment */}
      <section id="assessment" className="border-t border-border py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Assessment
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {aiProgramAssessment.name}
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              {aiProgramAssessment.summary}
            </p>
          </div>

          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {aiProgramAssessment.dimensions.map((dimension, index) => (
              <div
                key={dimension.title}
                className="flex flex-col rounded-xl border border-border bg-card p-8 shadow-sm"
              >
                <span className="font-display text-3xl font-semibold text-muted-foreground/50">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-card-foreground">
                  {dimension.title}
                </h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  {dimension.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-col gap-4 sm:flex-row">
            <Link
              to="/risk-assessment"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-3 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Take the assessment
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/tools/$slug"
              params={{ slug: assessmentSlug }}
              className="inline-flex items-center justify-center rounded-md border border-border bg-card px-6 py-3 text-base font-semibold text-foreground transition-colors hover:bg-secondary"
            >
              View tool details
            </Link>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section id="contact" className="bg-primary py-24 sm:py-32">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-primary-foreground sm:text-4xl">
              Start the conversation.
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/80">
              Tell us what you are building. We will help you protect it, govern it, and move forward with confidence.
            </p>
          </div>

          <div className="mt-12">
            <ContactForm />
          </div>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 text-sm text-primary-foreground/70 sm:flex-row sm:gap-8">
            <a href="mailto:mthorner@venuslaw.com" className="hover:text-primary-foreground">
              mthorner@venuslaw.com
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
