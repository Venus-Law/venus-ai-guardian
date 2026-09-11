import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { plannedInsights, publishedInsights } from "@/lib/insights";
import { breadcrumbScript } from "@/lib/breadcrumbs";

const title = "Venus Intelligence | Insights from Venus AI";
const description =
  "Practical guidance on AI strategy, implementation, and governance from Venus AI — checklists, guides, and frameworks for leaders adopting AI.";

export const Route = createFileRoute("/insights")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://venusaipros.com/insights" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://venusaipros.com/insights" }],
    scripts: [breadcrumbScript([{ name: "Insights", path: "/insights" }])],
  }),
  component: InsightsPage,
});

function InsightsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="bg-primary pt-16">
        <div className="mx-auto max-w-7xl px-4 pb-20 pt-20 sm:px-6 sm:pb-24 sm:pt-28 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-gold">
              Venus Intelligence
            </p>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight text-primary-foreground sm:text-5xl">
              What we have learned, written down.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/80">
              Checklists, guides, and frameworks drawn from the work we do — published here rather than scattered
              across shared documents.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {publishedInsights.length > 0 ? (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {publishedInsights.map((entry) => (
                <a
                  key={entry.slug}
                  href={entry.path}
                  className="group flex flex-col rounded-xl border border-border bg-card p-8 shadow-sm transition-shadow hover:shadow-md"
                >
                  <p className="font-display text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {entry.category}
                  </p>
                  <h2 className="mt-4 font-display text-xl font-semibold text-card-foreground">{entry.title}</h2>
                  <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{entry.summary}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                    Read
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </a>
              ))}
            </div>
          ) : (
            <div className="max-w-2xl">
              <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">
                The first releases are in production.
              </h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Venus Intelligence is where our guides and downloadable resources will live. Nothing is published
                yet — the titles below are what we are writing first. Tell us which one you want and we will send it
                to you when it is ready.
              </p>
            </div>
          )}

          {plannedInsights.length > 0 && (
            <div className="mt-14">
              <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                In production
              </h2>
              <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {plannedInsights.map((entry) => (
                  <li
                    key={entry.slug}
                    className="rounded-xl border border-dashed border-border bg-secondary/40 p-6"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <p className="font-display text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        {entry.category}
                      </p>
                      <span className="rounded-full border border-border px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                        In production
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-lg font-semibold text-foreground">{entry.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{entry.summary}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      <section className="border-t border-border bg-secondary/50 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Want one of these before it ships?
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            Tell us which resource would be useful and we will send it to you first.
          </p>
          <Link
            to="/"
            hash="contact"
            className="mt-8 inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-3 text-base font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            Talk With Venus
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
