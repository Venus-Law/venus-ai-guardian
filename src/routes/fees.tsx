import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ContactForm } from "@/components/ContactForm";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { feeStructures, feeFaqs } from "@/lib/fee-structures";
import { breadcrumbScript } from "@/lib/breadcrumbs";

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: feeFaqs.map((faq) => ({
    "@type": "Question",
    name: faq.question,
    acceptedAnswer: { "@type": "Answer", text: faq.answer },
  })),
};

export const Route = createFileRoute("/fees")({
  head: () => ({
    meta: [
      { title: "Pricing & Engagement Models | Venus AI" },
      {
        name: "description",
        content:
          "How Venus AI prices work: projects, advisory retainers, and transformation programs — predictable pricing agreed in writing before the work starts.",
      },
      { property: "og:title", content: "Pricing & Engagement Models | Venus AI" },
      {
        property: "og:description",
        content:
          "Three primary engagement models — projects, advisory retainers, and transformation programs — plus additional structures for specific situations.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://venusaipros.com/fees" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://venusaipros.com/fees" }],
    scripts: [
      breadcrumbScript([{ name: "Fee Structures", path: "/fees" }]),
      { type: "application/ld+json", children: JSON.stringify(faqSchema) },
    ],
  }),
  component: FeesPage,
});

const primaryStructures = feeStructures.filter((structure) => structure.primary);
const additionalStructures = feeStructures.filter((structure) => !structure.primary);

function FeesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="bg-primary pt-16">
        <div className="mx-auto max-w-7xl px-4 pb-20 pt-20 sm:px-6 sm:pb-24 sm:pt-28 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-primary-foreground/70">
              Pricing
            </p>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight text-primary-foreground sm:text-5xl">
              Predictable pricing. Agreed before the work starts.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/80">
              Most engagements fall into one of three models. The right one depends on how defined
              the scope is and how you need to budget — and the price is agreed in writing before
              anything begins.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-primary-foreground/70">
              <span>Three primary engagement models</span>
              <span aria-hidden="true">·</span>
              <span>Scope agreed in writing</span>
              <span aria-hidden="true">·</span>
              <span>No surprise invoices</span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground">
            How engagements are structured
          </h2>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {primaryStructures.map((structure) => (
              <article
                key={structure.slug}
                className="flex flex-col rounded-lg border border-border bg-card p-8 transition-shadow hover:shadow-lg"
              >
                <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">
                  {structure.name}
                </h2>
                <p className="mt-2 text-sm font-medium text-primary">{structure.tagline}</p>

                <dl className="mt-6 space-y-4 text-sm leading-relaxed">
                  <div>
                    <dt className="font-display text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Best for
                    </dt>
                    <dd className="mt-1 text-foreground/90">{structure.bestFor}</dd>
                  </div>
                  <div>
                    <dt className="font-display text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      How it works
                    </dt>
                    <dd className="mt-1 text-foreground/90">{structure.howItWorks}</dd>
                  </div>
                </dl>

                <ul className="mt-6 space-y-2 text-sm text-muted-foreground">
                  {structure.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-6 border-t border-border pt-4 text-sm leading-relaxed text-muted-foreground">
                  {structure.considerations}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-20">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">
              Additional structures
            </h2>
            <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">
              For situations where the scope is genuinely uncertain or the work is continuous, we
              also use these.
            </p>
            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              {additionalStructures.map((structure) => (
                <article
                  key={structure.slug}
                  className="flex flex-col rounded-lg border border-border bg-card p-6"
                >
                  <h3 className="font-display text-lg font-semibold tracking-tight text-foreground">
                    {structure.name}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-primary">{structure.tagline}</p>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {structure.howItWorks}
                  </p>
                </article>
              ))}
            </div>
          </div>

          <p className="mt-10 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            These structures describe how we price work; they are not a fee schedule or an offer of
            engagement. Every engagement is quoted individually in a written statement of work after
            a scoping conversation, and third-party costs are passed through at cost.
          </p>
        </div>
      </section>

      <section className="border-t border-border bg-muted/40 py-20 sm:py-28">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground">
            Questions about pricing
          </h2>
          <Accordion type="single" collapsible className="mt-8">
            {feeFaqs.map((faq) => (
              <AccordionItem key={faq.question} value={faq.question}>
                <AccordionTrigger className="text-left font-display text-base font-medium">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>

          <div className="mt-10 flex flex-wrap gap-4 text-sm">
            <Link
              to="/matters"
              className="inline-flex items-center gap-2 font-medium text-primary hover:underline"
            >
              See how we help
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 font-medium text-primary hover:underline"
            >
              Explore our capabilities
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section id="contact" className="bg-primary py-20 sm:py-28">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-primary-foreground sm:text-4xl">
              Ask for a fee proposal. It's free.
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/80">
              Tell us what you are working on. We will propose a structure and price in writing — at
              no cost and with no obligation.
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
