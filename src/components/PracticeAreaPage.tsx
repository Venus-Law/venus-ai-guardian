import { Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ContactForm } from "@/components/ContactForm";
import { AiProgramAssessment } from "@/components/AiProgramAssessment";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { practiceAreaPages, type PracticeAreaContent } from "@/lib/practice-areas";
import { breadcrumbScript } from "@/lib/breadcrumbs";

export function PracticeAreaPage({ content }: { content: PracticeAreaContent }) {
  const others = practiceAreaPages.filter((page) => page.slug !== content.slug);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <section className="bg-primary pt-16">
        <div className="mx-auto max-w-7xl px-4 pb-20 pt-20 sm:px-6 sm:pb-24 sm:pt-24 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-primary-foreground/70">
              {content.eyebrow}
            </p>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight text-primary-foreground sm:text-5xl">
              {content.headline}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/80">{content.intro}</p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a
                href="#inquiry"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-primary-foreground px-6 py-3 text-base font-semibold text-primary transition-colors hover:bg-primary-foreground/90"
              >
                Schedule a consultation
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#assessment"
                className="inline-flex items-center justify-center rounded-md border border-primary-foreground/20 bg-primary-foreground/5 px-6 py-3 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
              >
                Start an AI Program Assessment
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              {content.title}
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              How we help.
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

      {/* Outcomes + process */}
      <section className="border-t border-border bg-secondary/50 py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-16 lg:grid-cols-2">
            <div>
              <p className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                What you get
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                Practical outcomes.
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

      {/* FAQs */}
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
            This page is general information, not legal advice or legal representation. For guidance on your situation,{" "}
            <a href="#inquiry" className="font-medium text-primary underline underline-offset-4">
              get in touch
            </a>
            .
          </p>
        </div>
      </section>

      {/* AI Program Assessment */}
      <section id="assessment" className="border-t border-border py-24 sm:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            AI Program Assessment
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Assess your own program.
          </h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">
            Answer sixteen questions across governance, inventory, data, vendors, testing, and
            people. You get a scored risk profile by domain and a written report with sequenced
            next steps — no account required.
          </p>

          <div className="mt-10">
            <AiProgramAssessment idPrefix={content.slug.replace("/", "")} showHistoryLink={false} />
          </div>

          <p className="mt-6 text-xs text-muted-foreground">
            This assessment produces general information for planning purposes and is not legal
            advice. Nothing you enter creates a consultant-client relationship.
          </p>
        </div>
      </section>

      {/* Related service areas */}
      <section className="border-t border-border bg-secondary/50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Related service areas
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {others.map((page) => (
              <Link
                key={page.slug}
                to={page.slug}
                className="group flex items-center justify-between gap-4 rounded-xl border border-border bg-card p-6 transition-shadow hover:shadow-md"
              >
                <div>
                  <h3 className="font-display text-lg font-semibold text-card-foreground">{page.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{page.intro.split(" — ")[0]}</p>
                </div>
                <ArrowRight className="h-5 w-5 shrink-0 text-primary transition-transform group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Conversion CTA */}
      <section id="inquiry" className="bg-primary py-24 sm:py-28">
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
            <ContactForm />
          </div>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 text-sm text-primary-foreground/70 sm:flex-row sm:gap-8">
            <a href="mailto:mthorner@venusaiconsulting.com" className="hover:text-primary-foreground">
              mthorner@venusaiconsulting.com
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

export function practiceAreaHead(content: PracticeAreaContent) {
  return {
    meta: [
      { title: content.metaTitle },
      { name: "description", content: content.metaDescription },
      { property: "og:title", content: content.metaTitle },
      { property: "og:description", content: content.metaDescription },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      breadcrumbScript([{ name: content.title, path: content.slug }]),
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
