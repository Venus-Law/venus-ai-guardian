import { Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";

/** Proposed packages — edit price, scope and CTA here; shown on the homepage and Engagement Models page. */
export const featuredOffers = [
  {
    name: "AI Deal-Readiness Sprint",
    price: "$4,500",
    unit: "fixed fee · 3 weeks",
    summary:
      "A focused three-week engagement to evaluate AI governance readiness and prepare documentation for vendor, customer, and security reviews.",
    includes: [
      "AI use-case and workflow inventory",
      "Governance gap assessment",
      "AI risk prioritization",
      "Policy and oversight recommendations",
      "Actionable remediation roadmap",
      "Readiness documentation package",
    ],
    cta: "Discuss a Readiness Sprint",
  },
  {
    name: "Ongoing AI Governance Advisory",
    price: "Starting at $2,500",
    unit: "per month",
    summary:
      "Ongoing advisory supporting governance inventories, policy updates, vendor oversight, and responsible AI adoption — a fractional AI governance function for your team.",
    includes: [
      "AI and agent inventory kept current",
      "Policy updates as tools and rules change",
      "Vendor oversight and support with new reviews",
      "Predictable monthly cost",
    ],
    cta: "Explore Ongoing Governance",
  },
] as const;

export function FeaturedOffers({ className = "" }: { className?: string }) {
  return (
    <section id="offers" className={`py-20 sm:py-28 ${className}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-display text-sm font-semibold uppercase tracking-wider text-gold">
            Fixed-scope offers
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Answer the AI questionnaire. Keep the deal moving.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            Healthcare and financial services teams are increasingly asked to complete an AI vendor
            risk assessment or security questionnaire before a contract is signed. We help you
            prepare well-documented answers — and keep them current.
          </p>
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {featuredOffers.map((offer) => (
            <article key={offer.name} className="flex flex-col rounded-xl border border-border bg-card p-8 shadow-sm">
              <h3 className="font-display text-2xl font-semibold text-card-foreground">{offer.name}</h3>
              <p className="mt-4 font-display text-3xl font-semibold text-foreground">
                {offer.price} <span className="text-base font-medium text-muted-foreground">{offer.unit}</span>
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">{offer.summary}</p>
              <ul className="mt-6 flex-1 space-y-2 text-sm text-foreground/90">
                {offer.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                to="/" hash="contact"
                className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
              >
                {offer.cta}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
        <p className="mt-8 max-w-3xl text-sm text-muted-foreground">
          Final scope and terms are confirmed in a written statement of work. Work outside the agreed scope is quoted separately. Engagements support readiness; they do not guarantee certification, regulatory compliance, or questionnaire outcomes.
        </p>
      </div>
    </section>
  );
}
