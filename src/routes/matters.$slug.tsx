import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ContactForm } from "@/components/ContactForm";
import { getMatter, matters, type Matter } from "@/lib/matters";
import { breadcrumbScript } from "@/lib/breadcrumbs";

export const Route = createFileRoute("/matters/$slug")({
  loader: ({ params }) => {
    const matter = getMatter(params.slug);
    if (!matter) throw notFound();
    return { matter };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Matter not found | Venus AI" }, { name: "robots", content: "noindex" }] };
    }
    const { matter } = loaderData;
    return {
      meta: [
        { title: matter.metaTitle },
        { name: "description", content: matter.metaDescription },
        { property: "og:title", content: matter.metaTitle },
        { property: "og:description", content: matter.metaDescription },
        { property: "og:type", content: "article" },
       { property: "og:url", content: `https://www.venusaipros.com/matters/${matter.slug}` },
        { name: "twitter:card", content: "summary_large_image" },
      ],
     links: [{ rel: "canonical", href: `https://www.venusaipros.com/matters/${matter.slug}` }],
      scripts: [breadcrumbScript([{ name: "Representative Matters", path: "/matters" }, { name: matter.title, path: `/matters/${matter.slug}` }])],
    };
  },
  notFoundComponent: MatterNotFound,
  component: MatterDetail,
});

function MatterNotFound() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="mx-auto max-w-3xl px-4 py-40 text-center sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl font-semibold text-foreground">Matter not found</h1>
        <p className="mt-4 text-muted-foreground">This engagement is no longer listed.</p>
        <Link to="/matters" className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-primary">
          <ArrowLeft className="h-4 w-4" />
          Back to representative matters
        </Link>
      </div>
      <Footer />
    </div>
  );
}

function MatterDetail() {
  const { matter } = Route.useLoaderData() as { matter: Matter };
  const related = matters.filter((item) => item.slug !== matter.slug && item.category === matter.category).slice(0, 2);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="bg-primary pt-16">
        <div className="mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 sm:pb-24 sm:pt-24 lg:px-8">
          <Link
            to="/matters"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary-foreground/70 transition-colors hover:text-primary-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Representative Matters
          </Link>
          <p className="mt-8 font-display text-sm font-semibold uppercase tracking-wider text-primary-foreground/70">
            {matter.category}
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold leading-tight tracking-tight text-primary-foreground sm:text-5xl">
            {matter.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/80">{matter.summary}</p>

          <dl className="mt-12 grid max-w-3xl gap-8 sm:grid-cols-3">
            {matter.facts.map((fact) => (
              <div key={fact.label}>
                <dt className="font-display text-xs font-semibold uppercase tracking-wider text-primary-foreground/60">
                  {fact.label}
                </dt>
                <dd className="mt-2 text-primary-foreground">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-16 px-4 sm:px-6 lg:grid-cols-3 lg:px-8">
          <div className="lg:col-span-2">
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              The challenge
            </p>
            <p className="mt-4 text-lg leading-relaxed text-foreground">{matter.challenge}</p>

            <p className="mt-14 font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Our approach
            </p>
            <div className="mt-6 space-y-10">
              {matter.approach.map((step, index) => (
                <div key={step.title} className="flex gap-6">
                  <span className="font-display text-3xl font-semibold text-muted-foreground/50">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h2 className="font-display text-lg font-semibold text-foreground">{step.title}</h2>
                    <p className="mt-2 leading-relaxed text-muted-foreground">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-1">
            <div className="rounded-xl border border-border bg-card p-8 shadow-sm">
              <h2 className="font-display text-lg font-semibold text-card-foreground">Outcomes</h2>
              <ul className="mt-6 space-y-4">
                {matter.outcomes.map((outcome) => (
                  <li key={outcome} className="flex gap-3 text-muted-foreground">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-primary" />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 border-t border-border pt-6">
                 <p className="text-sm text-muted-foreground">Illustrative organization</p>
                <p className="mt-1 text-foreground">{matter.client}</p>
                <Link
                  to={matter.practiceArea.to}
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary"
                >
                  {matter.practiceArea.label}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t border-border bg-secondary/50 py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">Related matters</h2>
            <div className="mt-10 grid gap-8 md:grid-cols-2">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  to="/matters/$slug"
                  params={{ slug: item.slug }}
                  className="group flex flex-col rounded-xl border border-border bg-card p-8 shadow-sm transition-shadow hover:shadow-md"
                >
                  <p className="font-display text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {item.category}
                  </p>
                  <h3 className="mt-4 font-display text-xl font-semibold text-card-foreground">{item.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{item.summary}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">
                    View matter
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section id="contact" className="bg-primary py-24 sm:py-32">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-primary-foreground sm:text-4xl">
              Facing something similar?
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/80">
               Tell a founder what you are trying to change and we will respond with a practical first view.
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
