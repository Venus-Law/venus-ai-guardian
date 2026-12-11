import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";


import { breadcrumbScript } from "@/lib/breadcrumbs";

const THIRD_PARTY_TOOLS_DOC_URL =
  "https://docs.google.com/document/d/e/2PACX-1vQQ8fOUhykGJR_KYoCZe4hIrbx1jwFFGzuFjCswtRm7bWyfBWfty570dAECGP4kvyUA6uFz3yc-Yg5Q/pub?embedded=true";

export const Route = createFileRoute("/ai-tools")({
  head: () => ({
    meta: [
      { title: "The Technology Behind Our Team | Venus AI" },
      {
        name: "description",
        content:
           "A practical comparison of AI tools and models for business, product, operations, governance, and technical teams.",
      },
      { property: "og:title", content: "The Technology Behind Our Team | Venus AI" },
      {
        property: "og:description",
        content:
           "AI tools and models mapped by capability, use case, implementation fit, and vendor considerations.",
      },
      { property: "og:type", content: "website" },
       { property: "og:url", content: "https://www.venusaipros.com/ai-tools" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
     links: [{ rel: "canonical", href: "https://www.venusaipros.com/ai-tools" }],
    scripts: [breadcrumbScript([{ name: "AI Tools", path: "/ai-tools" }])],
  }),
  component: AiToolsPage,
});

function AiToolsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="bg-primary">
        <div className="mx-auto max-w-7xl px-4 pb-20 pt-20 sm:px-6 sm:pb-24 sm:pt-28 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-primary-foreground/70">
              AI Tools
            </p>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight text-primary-foreground sm:text-5xl">
              The technology behind our team
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/80">
               A practical comparison of AI tools and models for business, product, operations, governance, and
               technical teams, mapped to the work each is best suited for.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-4">
            <Link
              to="/tools"
              className="inline-flex items-center gap-2 rounded-md bg-primary px-6 py-3 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Browse our tool directory
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/"
              hash="contact"
              className="inline-flex items-center gap-2 rounded-md border border-border px-6 py-3 text-base font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
            >
               Talk With a Founder
            </Link>
          </div>
        </div>
      </section>

      <section id="third-party-tools" className="border-t border-border bg-secondary/40 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Resources
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Third Party Tools Overview
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            A living reference of the third-party AI, privacy, and governance
            tools we evaluate and reference across our advisory engagements.
          </p>

           <div className="mt-8 hidden overflow-hidden rounded-xl border border-border bg-card shadow-sm md:block">
            <iframe
              src={THIRD_PARTY_TOOLS_DOC_URL}
              title="Third Party Tools Overview"
              className="h-[80vh] w-full"
              loading="lazy"
            />
          </div>
           <p className="mt-6 rounded-lg border border-border bg-card p-5 text-sm leading-relaxed text-muted-foreground md:hidden">
             The full comparison is easier to review in a new tab on smaller screens.
           </p>
          <div className="mt-4 flex justify-end">
            <a
              href="https://docs.google.com/document/d/e/2PACX-1vQQ8fOUhykGJR_KYoCZe4hIrbx1jwFFGzuFjCswtRm7bWyfBWfty570dAECGP4kvyUA6uFz3yc-Yg5Q/pub"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:underline"
            >
              View full document
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            The overview above is published as a shared document and may be
            updated as new tools are evaluated. For tailored recommendations
            tied to your program,{" "}
            <Link to="/" hash="contact" className="font-semibold text-primary hover:underline">
               talk with a founder
            </Link>
            .
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
