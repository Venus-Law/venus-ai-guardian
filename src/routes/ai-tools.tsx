import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

import { gcToolRows, gcToolCaveats } from "@/lib/gc-tool-table";
import { breadcrumbScript } from "@/lib/breadcrumbs";

const THIRD_PARTY_TOOLS_DOC_URL =
  "https://docs.google.com/document/d/e/2PACX-1vQQ8fOUhykGJR_KYoCZe4hIrbx1jwFFGzuFjCswtRm7bWyfBWfty570dAECGP4kvyUA6uFz3yc-Yg5Q/pub?embedded=true";

export const Route = createFileRoute("/ai-tools")({
  head: () => ({
    meta: [
      { title: "The Technology Behind Our Team | Venus Consultants" },
      {
        name: "description",
        content:
          "A comparison of the AI tools and models most relevant to in-house legal departments — capabilities, best use cases, and vendor notes for each.",
      },
      { property: "og:title", content: "The Technology Behind Our Team | Venus Consultants" },
      {
        property: "og:description",
        content:
          "AI tools and models for in-house counsel, mapped by category, capability, best use case, and vendor consideration.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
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
              A comparison of the AI tools and models most relevant to in-house legal departments, organized by
              category and mapped to the use cases each is best suited for.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-x-auto rounded-xl border border-border bg-card shadow-sm">
            <table className="w-full min-w-[64rem] border-collapse text-left text-sm">
              <caption className="sr-only">AI tools and models for in-house general counsel</caption>
              <thead>
                <tr className="bg-secondary/60">
                  {["Tool / Model", "Category", "Key capabilities", "Best use cases for in-house GCs", "Vendor / access note"].map(
                    (heading) => (
                      <th
                        key={heading}
                        scope="col"
                        className="border-b border-border px-5 py-4 font-display text-xs font-semibold uppercase tracking-wider text-muted-foreground"
                      >
                        {heading}
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                {gcToolRows.map((row) => (
                  <tr key={row.tool} className="align-top even:bg-secondary/20">
                    <th
                      scope="row"
                      className="border-b border-border px-5 py-5 text-left font-display text-base font-semibold text-card-foreground"
                    >
                      {row.tool}
                    </th>
                    <td className="border-b border-border px-5 py-5 text-muted-foreground">{row.category}</td>
                    <td className="border-b border-border px-5 py-5 leading-relaxed text-muted-foreground">
                      {row.capabilities}
                    </td>
                    <td className="border-b border-border px-5 py-5 leading-relaxed text-muted-foreground">
                      {row.useCases}
                    </td>
                    <td className="border-b border-border px-5 py-5 leading-relaxed text-muted-foreground">
                      {row.vendorNote}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-12 max-w-3xl">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">Notes and caveats</h2>
            <ul className="mt-5 space-y-3 text-muted-foreground">
              {gcToolCaveats.map((note) => (
                <li key={note} className="flex gap-3 leading-relaxed">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/60" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-12 flex flex-wrap gap-4">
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
              Talk through your stack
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

          <div className="mt-8 overflow-hidden rounded-xl border border-border bg-card shadow-sm">
            <iframe
              src={THIRD_PARTY_TOOLS_DOC_URL}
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
            <Link to="/" hash="contact" className="font-semibold text-primary hover:underline">
              schedule a consultation
            </Link>
            .
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
