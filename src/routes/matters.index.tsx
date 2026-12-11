import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { matters, matterCategories } from "@/lib/matters";
import { breadcrumbScript } from "@/lib/breadcrumbs";

export const Route = createFileRoute("/matters/")({
  head: () => ({
    meta: [
      { title: "How We Help | Venus AI" },
      {
        name: "description",
        content:
          "Representative engagement examples across AI strategy, implementation, and governance — the challenge, the approach, and the outcome for each.",
      },
      { property: "og:title", content: "How We Help | Venus AI" },
      {
        property: "og:description",
        content:
          "Illustrative examples of Venus AI engagements across AI strategy, implementation, and governance.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.venusaipros.com/matters" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://www.venusaipros.com/matters" }],
    scripts: [breadcrumbScript([{ name: "How We Help", path: "/matters" }])],
  }),
  component: MattersIndex,
});

function MattersIndex() {
  const [active, setActive] = useState<(typeof matterCategories)[number]>("All");
  const visible = active === "All" ? matters : matters.filter((matter) => matter.category === active);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="bg-primary pt-16">
        <div className="mx-auto max-w-7xl px-4 pb-20 pt-20 sm:px-6 sm:pb-24 sm:pt-28 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-primary-foreground/70">
              How We Help
            </p>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight text-primary-foreground sm:text-5xl">
              What an engagement looks like.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/80">
              Representative examples across AI strategy, implementation, and governance — the kind
              of challenge, approach, and outcome we work toward. Each can be shaped around how your
              organization operates.
            </p>
            <p className="mt-4 inline-flex items-center rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-gold">
              Illustrative examples, not actual clients
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-primary-foreground/70">
               <span>{matters.length} illustrative engagements</span>
              <span aria-hidden="true">·</span>
              <span>Strategy, implementation, governance</span>
              <span aria-hidden="true">·</span>
               <span>Outcome-focused delivery</span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2">
            {matterCategories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActive(category)}
                aria-pressed={active === category}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                  active === category
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-muted-foreground hover:text-foreground"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {visible.map((matter) => (
              <Link
                key={matter.slug}
                to="/matters/$slug"
                params={{ slug: matter.slug }}
                className="group flex flex-col rounded-xl border border-border bg-card p-8 shadow-sm transition-shadow hover:shadow-md"
              >
                <p className="font-display text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {matter.category}
                </p>
                <h2 className="mt-4 font-display text-xl font-semibold text-card-foreground">{matter.title}</h2>
                <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{matter.summary}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  View example
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-secondary/50 py-20 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Working on something like this?
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            Tell us what you are trying to accomplish. We will tell you plainly how we would
            approach it.
          </p>
          <Link
            to="/"
            hash="contact"
            className="mt-8 inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-3 text-base font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
             Talk With a Founder
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
