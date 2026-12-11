import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { servicePages } from "@/lib/services";
import { breadcrumbScript } from "@/lib/breadcrumbs";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      { title: "AI Consulting Services: Strategy, Implementation & Governance | Venus AI" },
      {
        name: "description",
        content:
           "Venus AI consulting services: AI strategy consulting, AI implementation, and AI governance consulting for regulated financial services, healthcare, and legal organizations.",
      },
      { property: "og:title", content: "AI Consulting Services: Strategy, Implementation & Governance | Venus AI" },
      {
        property: "og:description",
        content:
           "Strategy, implementation, governance, and intelligent systems for teams that need working AI and responsible scale.",
      },
      { property: "og:type", content: "website" },
       { property: "og:url", content: "https://www.venusaipros.com/services" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
     links: [{ rel: "canonical", href: "https://www.venusaipros.com/services" }],
    scripts: [breadcrumbScript([{ name: "Services", path: "/services" }])],
  }),
  component: ServicesIndexPage,
});

function ServicesIndexPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="bg-primary pt-16">
        <div className="mx-auto max-w-7xl px-4 pb-20 pt-20 sm:px-6 sm:pb-24 sm:pt-24 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-accent">Services</p>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight text-primary-foreground sm:text-5xl">
              Four ways we help you use AI well.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/80">
               Start wherever you are. We identify the opportunity, build and implement the system, govern it, and
               improve it as the business scales.
            </p>
          </div>
        </div>
      </section>

      <section className="py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            {servicePages.map((page) => (
              <Link
                key={page.slug}
                to={page.path}
                className="group flex flex-col rounded-xl border border-border bg-card p-8 shadow-sm transition-shadow hover:shadow-md"
              >
                <p className="font-display text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  {page.level}
                </p>
                <h2 className="mt-3 font-display text-2xl font-semibold text-card-foreground">{page.title}</h2>
                <p className="mt-3 leading-relaxed text-muted-foreground">{page.intro}</p>
                <ul className="mt-6 space-y-2 text-sm text-muted-foreground">
                  {page.services.slice(0, 3).map((service) => (
                    <li key={service.title} className="flex gap-3">
                      <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/60" />
                      <span>{service.title}</span>
                    </li>
                  ))}
                </ul>
                <span className="mt-8 inline-flex items-center gap-2 font-display text-sm font-semibold text-primary">
                  Explore {page.title}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
