import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { breadcrumbScript } from "@/lib/breadcrumbs";

const DOC_URL =
  "https://docs.google.com/document/d/e/2PACX-1vQQ8fOUhykGJR_KYoCZe4hIrbx1jwFFGzuFjCswtRm7bWyfBWfty570dAECGP4kvyUA6uFz3yc-Yg5Q/pub?embedded=true";

export const Route = createFileRoute("/third-party-tools")({
  head: () => ({
    meta: [
      { title: "Third Party Tools Overview | Venus Consultants" },
      {
        name: "description",
        content:
          "A curated overview of third-party AI, privacy, and governance tools referenced across Venus Consultants' advisory work.",
      },
      {
        property: "og:title",
        content: "Third Party Tools Overview | Venus Consultants",
      },
      {
        property: "og:description",
        content:
          "A curated overview of third-party AI, privacy, and governance tools referenced across our advisory work.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          breadcrumbScript([
            { name: "Third Party Tools Overview", path: "/third-party-tools" },
          ]),
        ),
      },
    ],
  }),
  component: ThirdPartyToolsPage,
});

function ThirdPartyToolsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />

      <section className="border-b border-border bg-secondary/40 py-12 pt-28 sm:py-16 sm:pt-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Resources
          </p>
          <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Third Party Tools Overview
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            A living reference of the third-party AI, privacy, and governance
            tools we evaluate and reference across our advisory engagements.
          </p>
        </div>
      </section>

      <section className="flex-1 py-8 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
            <iframe
              src={DOC_URL}
              title="Third Party Tools Overview"
              className="h-[80vh] w-full"
              loading="lazy"
            />
          </div>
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
            <a
              href="/#contact"
              className="font-semibold text-primary hover:underline"
            >
              schedule a consultation
            </a>
            .
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
