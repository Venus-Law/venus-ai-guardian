import { Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ContactForm, CONTACT_EMAIL } from "@/components/ContactForm";
import { Button } from "@/components/ui/button";
import { AiProgramAssessment } from "@/components/AiProgramAssessment";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { servicePages, type ServiceContent } from "@/lib/services";
import { breadcrumbScript } from "@/lib/breadcrumbs";
import { featuredOffers } from "@/components/FeaturedOffers";


const serviceFrame: Record<ServiceContent["slug"], { audience: string; problems: string; participation: string }> = {
  strategy: {
    audience: "Executives and operating leaders at mid-market financial services, healthcare, and legal organizations deciding where AI belongs.",
    problems: "Scattered AI experiments, unclear priorities, vendor uncertainty, and no shared roadmap or business case.",
    participation: "An executive sponsor plus short working sessions with leaders of the functions being assessed.",
  },
  implementation: {
    audience: "Teams ready to move a prioritized AI use case from idea or pilot into a real, supported workflow.",
    problems: "Pilots that stall, tools that do not fit existing systems, and missing access controls, review steps, or ownership.",
    participation: "A workflow owner, the people who do the work today, and IT or security input for integration and access.",
  },
  governance: {
    audience: "Risk, compliance, privacy, legal, and technology leaders at mid-market financial services, healthcare, and legal organizations.",
    problems: "A customer asks for AI governance evidence. Teams adopt tools without shared approval rules. Vendor reviews stall because ownership and documentation are unclear.",
    participation: "A governance owner and input from risk, privacy, security, and business teams at defined checkpoints.",
  },
  tools: {
    audience: "Organizations that need practical internal AI tools or ongoing support for systems already in place.",
    problems: "Repetitive work without good tooling, and AI systems that drift as needs, vendors, and rules change.",
    participation: "A product owner on your side who can define requirements, review builds, and coordinate testing.",
  },
};

export function ServicePage({ content }: { content: ServiceContent }) {
  const others = servicePages.filter((page) => page.slug !== content.slug);
  const isGovernance = content.slug === "governance";
  const inquirySection = (
    <section id="inquiry" className="scroll-mt-24 bg-primary py-24 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-primary-foreground sm:text-4xl">
            {content.ctaHeadline}
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/80">
            {content.ctaBody}
          </p>
        </div>
        <div className="mt-12">
          <ContactForm context={content.title} />
        </div>
        <div className="mt-10 flex flex-col items-center justify-center gap-4 text-sm text-primary-foreground/70 sm:flex-row sm:gap-8">
          <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-primary-foreground">{CONTACT_EMAIL}</a>
          <a href="tel:+14084188015" className="hover:text-primary-foreground">+1 (408) 418-8015</a>
        </div>
      </div>
    </section>
  );

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="bg-primary pt-16">
        <div className="mx-auto max-w-7xl px-4 pb-20 pt-20 sm:px-6 sm:pb-24 sm:pt-24 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-accent">
              {content.eyebrow} · {content.level}
            </p>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight text-primary-foreground sm:text-5xl">
              {content.headline}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/80">{content.intro}</p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Button asChild className="h-auto whitespace-normal bg-gold px-6 py-3 text-base font-semibold text-gold-foreground hover:bg-gold/90">
              <a
                href="#inquiry"
              >
                {isGovernance ? "Discuss your governance challenge" : "Talk With a Founder"}
                <ArrowRight className="h-4 w-4" />
              </a>
              </Button>
              {isGovernance ? (
                <Button asChild variant="outline" className="h-auto whitespace-normal border-primary-foreground/20 bg-primary-foreground/5 px-6 py-3 text-base font-semibold text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
                  <Link to="/fees" hash="offers">Explore the Readiness Sprint</Link>
                </Button>
              ) : (
              <a
                href="#assessment"
                className="inline-flex items-center justify-center rounded-md border border-primary-foreground/20 bg-primary-foreground/5 px-6 py-3 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
              >
                Take the AI Program Assessment
              </a>
              )}
            </div>
            {content.slug === "governance" && (
              <p className="mt-8 border-l-2 border-gold pl-4 text-base leading-relaxed text-primary-foreground/80">
                A fixed-scope starting point: {featuredOffers[0].name} — {featuredOffers[0].price},{" "}
                {featuredOffers[0].unit}.{" "}
                <Link
                  to="/fees"
                  hash="offers"
                  className="inline-flex items-center gap-1 font-semibold text-gold underline underline-offset-4 hover:text-gold/90"
                >
                  See the Sprint scope and price
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="border-b border-border py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
          <div>
            <h2 className="font-display text-xl font-semibold text-foreground">Who it is for</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">{serviceFrame[content.slug].audience}</p>
          </div>
          <div>
            <h2 className="font-display text-xl font-semibold text-foreground">Problems it addresses</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">{serviceFrame[content.slug].problems}</p>
          </div>
          <div>
            <h2 className="font-display text-xl font-semibold text-foreground">Your participation</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">{serviceFrame[content.slug].participation}</p>
            <h2 className="mt-6 font-display text-xl font-semibold text-foreground">What happens next</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              A founder reviews your inquiry and follows up to discuss fit. If we proceed, scope and deliverables are
              agreed in a written statement of work before work begins.
            </p>
          </div>
        </div>
      </section>

      <section id="services" className="py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              {content.title}
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              What this includes.
            </h2>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {content.services.map((service) => (
              <div
                key={service.title}
                className="rounded-xl border border-border bg-card p-8 shadow-sm transition-shadow hover:shadow-md"
              >
                <h3 className="font-display text-lg font-semibold text-card-foreground">{service.title}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-secondary/50 py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-16 lg:grid-cols-2">
            <div>
              <p className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                What you get
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Typical deliverables.
              </h2>
              <ul className="mt-8 space-y-4">
                {content.outcomes.map((outcome) => (
                  <li key={outcome} className="flex gap-3">
                    <Check className="mt-1 h-5 w-5 shrink-0 text-primary" />
                    <span className="leading-relaxed text-muted-foreground">{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                How we work
              </p>
              <div className="mt-8 space-y-8">
                {content.process.map((step, index) => (
                  <div key={step.title} className="flex gap-6">
                    <span className="font-display text-3xl font-semibold text-muted-foreground/50">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-foreground">{step.title}</h3>
                      <p className="mt-2 text-muted-foreground">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="py-24 sm:py-28">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <p className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Frequently asked
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Questions clients ask us.
          </h2>

          <Accordion type="single" collapsible className="mt-10">
            {content.faqs.map((faq) => (
              <AccordionItem key={faq.question} value={faq.question}>
                <AccordionTrigger className="text-left font-display text-base font-semibold text-foreground">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="leading-relaxed text-muted-foreground">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <p className="mt-8 text-sm text-muted-foreground">
            Venus AI provides strategic, operational, technology, and governance consulting. When an engagement
            requires formal legal advice or representation, legal services are provided separately by qualified legal
            counsel.{" "}
            <a href="#inquiry" className="font-medium text-primary underline underline-offset-4">
               Talk with a founder
            </a>
            .
          </p>
        </div>
      </section>

      {isGovernance && inquirySection}

      <section id="assessment" className="border-t border-border py-24 sm:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            AI Program Assessment
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Assess your own program.
          </h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
            Answer sixteen questions across governance, inventory, data, vendors, testing, and people. You get a
            scored risk profile by domain and a written report with sequenced next steps — no account required.
          </p>

          <div className="mt-10">
            <AiProgramAssessment idPrefix={content.slug} showHistoryLink={false} />
          </div>

          <p className="mt-6 text-xs text-muted-foreground">
             Your answers and generated report are sent to our AI provider and saved for authorized Venus AI review.
             Do not submit confidential or sensitive information. See our Privacy Policy for details.
          </p>
        </div>
      </section>

      <section className="border-t border-border bg-secondary/50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Other capabilities
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {others.map((page) => (
              <Link
                key={page.slug}
                to={page.path}
                className="group flex items-center justify-between gap-4 rounded-xl border border-border bg-card p-6 transition-shadow hover:shadow-md"
              >
                <div>
                  <h3 className="font-display text-lg font-semibold text-card-foreground">{page.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{page.headline}</p>
                </div>
                <ArrowRight className="h-5 w-5 shrink-0 text-primary transition-transform group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {!isGovernance && inquirySection}

      <Footer />
    </div>
  );
}

export function serviceHead(content: ServiceContent) {
  return {
    meta: [
      { title: content.metaTitle },
      { name: "description", content: content.metaDescription },
      { property: "og:title", content: content.metaTitle },
      { property: "og:description", content: content.metaDescription },
      { property: "og:type", content: "website" },
       { property: "og:url", content: `https://venusaipros.com/services/${content.slug}` },
      { name: "twitter:card", content: "summary_large_image" },
    ],
     links: [{ rel: "canonical", href: `https://venusaipros.com/services/${content.slug}` }],
    scripts: [
      breadcrumbScript([
        { name: "Services", path: "/services" },
        { name: content.title, path: `/services/${content.slug}` },
      ]),
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: content.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
          })),
        }),
      },
    ],
  };
}
