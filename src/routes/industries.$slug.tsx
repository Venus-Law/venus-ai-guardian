import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { getIndustry } from "@/lib/industries";
import { breadcrumbScript } from "@/lib/breadcrumbs";

export const Route = createFileRoute("/industries/$slug")({
  loader: ({ params }) => {
    const industry = getIndustry(params.slug);
    if (!industry) throw notFound();
    return { industry };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) return { meta: [{ title: "Not found | Venus AI" }, { name: "robots", content: "noindex" }] };
    const { industry } = loaderData;
    const url = `https://venusaipros.com/industries/${params.slug}`;
    return {
      meta: [
        { title: industry.metaTitle },
        { name: "description", content: industry.metaDescription },
        { property: "og:title", content: industry.metaTitle },
        { property: "og:description", content: industry.metaDescription },
        { property: "og:type", content: "article" },
        { property: "og:url", content: url },
        { name: "twitter:card", content: "summary_large_image" },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        breadcrumbScript([
          { name: "Industries", path: "/industries" },
          { name: industry.name, path: `/industries/${params.slug}` },
        ]),
      ],
    };
  },
  notFoundComponent: IndustryNotFound,
  component: IndustryPage,
});

function IndustryNotFound() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="mx-auto max-w-3xl px-4 py-40 text-center">
        <h1 className="font-display text-3xl font-semibold text-foreground">Industry page not found</h1>
        <Link to="/industries" className="mt-6 inline-block font-semibold text-primary">
          See all industries
        </Link>
      </div>
      <Footer />
    </div>
  );
}

function IndustryPage() {
  const { industry } = Route.useLoaderData();
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <section className="bg-primary pt-16">
        <div className="mx-auto max-w-7xl px-4 pb-20 pt-20 sm:px-6 sm:pb-24 sm:pt-24 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-gold">
              Industries · {industry.name}
            </p>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight text-primary-foreground sm:text-5xl">
              {industry.h1}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/80">{industry.intro}</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:gap-4">
              <Link
                to="/"
                hash="contact"
                className="inline-flex items-center justify-center gap-2 rounded-md bg-gold px-6 py-3.5 text-base font-semibold text-gold-foreground transition-colors hover:bg-gold/90"
              >
                Talk With a Founder
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/risk-assessment"
                className="inline-flex items-center justify-center rounded-md border border-primary-foreground/20 bg-primary-foreground/5 px-6 py-3.5 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
              >
                Take the AI Risk Assessment
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-3xl space-y-5 px-4 text-lg leading-relaxed text-muted-foreground sm:px-6 lg:px-8">
          {industry.context.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-secondary/50 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            What we help you govern
          </h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {industry.topics.map((t) => (
              <div key={t.title} className="rounded-xl border border-border bg-card p-6">
                <h3 className="font-display text-lg font-semibold text-card-foreground">{t.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t.description}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 max-w-3xl text-sm leading-relaxed text-muted-foreground">
            Venus AI provides strategy, implementation, and governance consulting. We do not certify or guarantee
            regulatory compliance; we help you build a program your own compliance and legal teams can stand behind.
          </p>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 md:grid-cols-2 lg:px-8">
          <div className="rounded-xl border border-border bg-card p-8">
            <h2 className="font-display text-2xl font-semibold text-card-foreground">The governance program</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">
              Inventory, risk classification, policies, vendor review, human oversight, and monitoring, built around
              how AI is actually used in your organization.
            </p>
            <Link to="/services/governance" className="mt-6 inline-flex items-center gap-2 font-semibold text-primary">
              How our governance work runs <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="rounded-xl border border-gold/50 bg-card p-8">
            <h2 className="font-display text-2xl font-semibold text-card-foreground">Controls for AI agents</h2>
            <p className="mt-3 leading-relaxed text-muted-foreground">{industry.shieldAngle}</p>
            <Link to="/venus-shield" className="mt-6 inline-flex items-center gap-2 font-semibold text-primary">
              Explore Venus Shield <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
