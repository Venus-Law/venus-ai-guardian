import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, ShieldCheck, Users, Handshake } from "lucide-react";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ContactForm } from "@/components/ContactForm";
import { breadcrumbScript } from "@/lib/breadcrumbs";

export const Route = createFileRoute("/partners")({
  head: () => ({
    meta: [
      { title: "Fractional CISO & MSP AI Governance Partnerships | Venus AI" },
      {
        name: "description",
        content:
          "For fractional CISOs, cybersecurity consultants, MSPs, and healthcare technology advisors: add AI governance assessments, policy development, and vendor oversight to your services while you keep the client relationship.",
      },
      { property: "og:title", content: "Fractional CISO & MSP AI Governance Partnerships | Venus AI" },
      {
        property: "og:description",
        content:
          "Deliver AI governance and implementation to your clients with Venus AI behind the work. You keep the client relationship; we bring the AI practice.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://venusaipros.com/partners" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://venusaipros.com/partners" }],
    scripts: [
      breadcrumbScript([{ name: "Partner Program", path: "/partners" }]),
    ],
  }),
  component: PartnersPage,
});

const partnerProfiles = [
  {
    icon: ShieldCheck,
    title: "Fractional CISOs and cybersecurity consultants",
    body: "Your clients now expect answers about AI risk alongside security. We provide specialist AI governance support within an agreed scope while you stay the primary advisor.",
  },
  {
    icon: Users,
    title: "Managed service providers",
    body: "Your clients are adopting AI tools faster than policy can keep up. We build the governance layer — inventory, policies, review gates — that sits alongside the systems you already manage.",
  },
  {
    icon: Handshake,
    title: "Healthcare technology advisors",
    body: "Providers and health-tech vendors are adopting AI under close scrutiny. We help your clients inventory AI use, set oversight, and prepare for vendor and security reviews.",
  },
  {
    icon: Users,
    title: "Consultancies and advisors",
    body: "When an engagement reaches AI strategy, implementation, or governance work outside your practice, we deliver that piece under your relationship — scoped in writing, with clear boundaries.",
  },
];

const benefits = [
  "Expand service offerings into AI governance",
  "Support healthcare and regulated clients",
  "Offer defined AI readiness engagements",
  "Access ongoing governance advisory support",
  "Explore referral and white-label partnership structures",
  "Identify opportunities for future Venus Shield pilots",
];

const howItWorks = [
  "A short call to understand your clients, your practice, and where AI work fits.",
  "An agreement in writing covering confidentiality, scope boundaries, and how work is introduced.",
  "You bring the client relationship; we scope and deliver the AI work as the specialist behind it.",
  "Deliverables carry your brand or ours, as agreed before the work starts.",
];

function PartnersPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="bg-primary pt-16">
        <div className="mx-auto max-w-7xl px-4 pb-20 pt-20 sm:px-6 sm:pb-24 sm:pt-28 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-gold">
              Partner Program
            </p>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight text-primary-foreground sm:text-5xl">
              Expand Your AI Governance Capabilities Without Building a New Practice
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/80">
              Partner with Venus AI to deliver AI governance assessments, policy development, vendor
              oversight, and ongoing governance services to your existing clients.
            </p>
            <p className="mt-4 max-w-2xl leading-relaxed text-primary-foreground/70">
              Our partner-led model lets fractional CISOs, cybersecurity and advisory professionals
              remain the primary client relationship owner while Venus provides specialized AI
              governance support within an agreed scope.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#contact" className="inline-flex items-center gap-2 rounded-md bg-gold px-5 py-3 text-sm font-semibold text-gold-foreground hover:bg-gold/90">
                Become a Partner <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a href="#contact" className="inline-flex items-center gap-2 rounded-md border border-primary-foreground/30 px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary-foreground/10">
                Schedule a Partnership Discussion
              </a>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-primary-foreground/70">
              <span>Healthcare · Financial Services · Legal Services</span>
              <span aria-hidden="true">·</span>
              <span>Confidentiality-first</span>
              <span aria-hidden="true">·</span>
              <span>Scope agreed in writing</span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground">
              Who this is for
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Technology, security, and advisory firms whose clients are adopting AI and now need
              governance, policy, and implementation help — work that sits outside a typical
              managed-services or consulting scope.
            </p>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {partnerProfiles.map((profile) => (
              <article
                key={profile.title}
                className="flex flex-col rounded-lg border border-border bg-card p-8"
              >
                <profile.icon className="h-6 w-6 text-primary" aria-hidden="true" />
                <h3 className="mt-4 font-display text-xl font-semibold tracking-tight text-foreground">
                  {profile.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{profile.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground">
            Key benefits for partners
          </h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((b) => (
              <li key={b} className="flex items-start gap-3 rounded-lg border border-border bg-card p-5 text-sm leading-relaxed text-foreground/90">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-border bg-muted/40 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground">
                How it works
              </h2>
              <ul className="mt-8 space-y-5">
                {howItWorks.map((step, index) => (
                  <li key={step} className="flex items-start gap-4">
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 font-display text-sm font-semibold text-primary">
                      {index + 1}
                    </span>
                    <p className="leading-relaxed text-muted-foreground">{step}</p>
                  </li>
                ))}
              </ul>
              <p className="mt-8 max-w-xl text-sm leading-relaxed text-muted-foreground">
                Commercial terms are discussed directly and agreed in writing. We do not publish
                partner pricing.
              </p>
            </div>
            <div className="rounded-lg border border-border bg-card p-8">
              <h3 className="font-display text-xl font-semibold tracking-tight text-foreground">
                What Venus AI brings to the engagement
              </h3>
              <ul className="mt-6 space-y-3 text-sm leading-relaxed text-foreground/90">
                {[
                  "AI governance program design: agent inventory, risk classification, policy, oversight",
                  "AI vendor risk assessment support and questionnaire responses",
                  "AI implementation for prioritized workflows, delivered with client teams",
                  "Venus Shield (prototype preparing for pilot testing) as an emerging control layer for autonomous AI agents",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-border pt-4 text-sm leading-relaxed text-muted-foreground">
                Client information is handled under confidentiality commitments. Public Venus AI
                tools are not intended for confidential, privileged, or sensitive information, and
                Venus AI does not provide legal advice or legal representation.
              </p>
              <Link
                to="/venus-shield"
                className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
              >
                About Venus Shield
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="bg-primary py-20 sm:py-28">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-primary-foreground sm:text-4xl">
              Schedule a Partnership Discussion
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/80">
              Tell us about your firm and the clients you serve. A founder will respond personally.
            </p>
          </div>
          <div className="mt-12">
            <ContactForm inquiryType="partner" context="Partner Program" />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
