import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, ShieldCheck, Users, Handshake } from "lucide-react";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ContactForm } from "@/components/ContactForm";
import { breadcrumbScript } from "@/lib/breadcrumbs";

export const Route = createFileRoute("/partners")({
  head: () => ({
    meta: [
      { title: "Partner Program | Venus AI" },
      {
        name: "description",
        content:
          "For MSPs, IT and security providers, and consultancies serving healthcare and financial services clients: bring AI governance, AI vendor risk assessment support, and implementation to your clients with Venus AI behind the work.",
      },
      { property: "og:title", content: "Partner Program | Venus AI" },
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
    icon: Users,
    title: "Managed service providers",
    body: "Your clients are adopting AI tools faster than policy can keep up. We build the governance layer — inventory, policies, review gates — that sits alongside the systems you already manage.",
  },
  {
    icon: ShieldCheck,
    title: "IT and security firms",
    body: "AI governance and security questionnaires are landing on your clients' desks. We produce the auditable answers and the program behind them, so security conversations and AI adoption stop colliding.",
  },
  {
    icon: Handshake,
    title: "Consultancies and advisors",
    body: "When an engagement reaches AI strategy, implementation, or governance work outside your practice, we deliver that piece under your relationship — scoped in writing, with clear boundaries.",
  },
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
              Deliver AI governance to your clients — with a specialist behind the work.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/80">
              You know your clients. We know AI governance, implementation, and risk in regulated
              industries. Together, your clients get answers they can act on without your firm
              needing to build an AI practice.
            </p>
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
                  "Venus Shield (pre-alpha) as an emerging control layer for autonomous AI agents",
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
              Start the conversation
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/80">
              Tell us about your firm and the clients you serve. A founder will respond personally.
            </p>
          </div>
          <div className="mt-12">
            <ContactForm />
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
