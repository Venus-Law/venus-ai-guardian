import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { industries } from "@/lib/industries";
import { breadcrumbScript } from "@/lib/breadcrumbs";

const title = "AI Governance for Regulated Industries | Venus AI";
const description =
  "Venus AI helps highly regulated industries, including financial services, healthcare, and legal services, adopt and scale AI with strategy, implementation, governance, and human oversight.";

export const Route = createFileRoute("/industries/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://www.venusaipros.com/industries" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://www.venusaipros.com/industries" }],
    scripts: [breadcrumbScript([{ name: "Industries", path: "/industries" }])],
  }),
  component: IndustriesIndex,
});

function IndustriesIndex() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <section className="bg-primary pt-16">
        <div className="mx-auto max-w-7xl px-4 pb-20 pt-20 sm:px-6 sm:pb-24 sm:pt-24 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-gold">Industries</p>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight text-primary-foreground sm:text-5xl">
              Built for industries where control matters.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/80">
              We work with organizations where compliance, privacy, accountability, security, and operational risk
              shape every AI decision.
            </p>
          </div>
        </div>
      </section>
      <section className="py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 md:grid-cols-2 lg:grid-cols-3 lg:px-8">
          {industries.map((i) => (
            <Link
              key={i.slug}
              to="/industries/$slug"
              params={{ slug: i.slug }}
              className="group flex flex-col rounded-xl border border-border bg-card p-8 shadow-sm transition-shadow hover:shadow-md"
            >
              <h2 className="font-display text-2xl font-semibold text-card-foreground">{i.name}</h2>
              <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{i.intro}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                {i.name} overview
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>
      <Footer />
    </div>
  );
}
