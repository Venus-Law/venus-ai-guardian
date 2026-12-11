import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

import { getToolSection } from "@/lib/tool-sections";
import { getToolDetail } from "@/lib/tool-details";
import { breadcrumbScript } from "@/lib/breadcrumbs";
import { ExternalToolLink } from "@/components/ExternalToolLink";

export const Route = createFileRoute("/tools/$slug")({
  loader: ({ params }) => {
    const section = getToolSection(params.slug);
    if (!section) throw notFound();
    return { section, detail: getToolDetail(params.slug) ?? null };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Tool not found | Venus AI" }, { name: "robots", content: "noindex" }] };
    }
    const { section } = loaderData;
    const title = `${section.name} | Venus AI`;
    return {
      meta: [
        { title },
        { name: "description", content: section.summary },
        { property: "og:title", content: title },
        { property: "og:description", content: section.summary },
        { property: "og:type", content: "article" },
         { property: "og:url", content: `https://www.venusaipros.com/tools/${section.slug}` },
        { name: "twitter:card", content: "summary_large_image" },
      ],
       links: [{ rel: "canonical", href: `https://www.venusaipros.com/tools/${section.slug}` }],
      scripts: [breadcrumbScript([{ name: "AI Tools", path: "/ai-tools" }, { name: "Tool Directory", path: "/tools" }, { name: section.name, path: `/tools/${section.slug}` }])],
    };
  },
  notFoundComponent: ToolNotFound,
  component: ToolDetailPage,
});

function ToolNotFound() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="mx-auto max-w-3xl px-4 py-32 text-center sm:px-6 lg:px-8">
        <h1 className="font-display text-3xl font-semibold text-foreground">We couldn’t find that tool.</h1>
        <p className="mt-4 text-muted-foreground">It may have been renamed or moved.</p>
        <Link
          to="/tools"
          className="mt-8 inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
        >
          Back to the tool directory
        </Link>
      </div>
      <Footer />
    </div>
  );
}

function ToolDetailPage() {
  const { section, detail } = Route.useLoaderData();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      

      <section className="bg-primary">
        <div className="mx-auto max-w-7xl px-4 pb-20 pt-16 sm:px-6 sm:pb-24 sm:pt-24 lg:px-8">
          <Link
            to="/tools"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary-foreground/70 transition-colors hover:text-primary-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Tool directory
          </Link>
          <p className="mt-8 font-display text-sm font-semibold uppercase tracking-wider text-primary-foreground/70">
            {section.eyebrow}
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold leading-tight tracking-tight text-primary-foreground sm:text-5xl">
            {section.name}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/80">{section.summary}</p>
          <div className="mt-10">
            {section.href?.startsWith("/") ? (
              <Link
                to={section.href}
                className="inline-flex items-center gap-2 rounded-md bg-primary-foreground px-6 py-3 text-sm font-semibold text-primary transition-opacity hover:opacity-90"
              >
                Open the tool
                <ArrowRight className="h-4 w-4" />
              </Link>
            ) : section.href ? (
              <ExternalToolLink
                href={section.href}
                toolName={section.name}
                helper={section.href.includes("perplexity.ai")}
                buttonClassName="inline-flex items-center gap-2 rounded-md bg-primary-foreground px-6 py-3 text-sm font-semibold text-primary transition-opacity hover:opacity-90"
              />
            ) : (
              <p className="inline-flex items-center rounded-md bg-primary-foreground/10 px-6 py-3 text-sm font-semibold text-primary-foreground ring-1 ring-inset ring-primary-foreground/30">
                Coming soon
              </p>
            )}
          </div>
        </div>
      </section>

      {detail ? (
        <section className="py-20 sm:py-24">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-semibold text-foreground">How it works</h2>
            <div className="mt-6 space-y-5">
              {detail.overview.map((paragraph) => (
                <p key={paragraph.slice(0, 40)} className="text-lg leading-relaxed text-muted-foreground">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="border-y border-border bg-secondary/30 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-semibold text-foreground">What it covers</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {section.items.map((item, index) => (
              <article key={item.title} className="rounded-xl border border-border bg-card p-6 shadow-sm">
                <p className="font-display text-sm font-semibold text-primary">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-3 font-display text-lg font-semibold text-card-foreground">{item.title}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {detail ? (
        <>
          <section className="py-20 sm:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="max-w-2xl">
                <h2 className="font-display text-2xl font-semibold text-foreground">What it needs from you</h2>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  The inputs that make the output useful. Missing any of these usually shows up as a vague result.
                </p>
              </div>
              <dl className="mt-10 grid gap-6 md:grid-cols-2">
                {detail.inputs.map((input) => (
                  <div key={input.title} className="rounded-xl border border-border bg-card p-6 shadow-sm">
                    <dt className="font-display text-base font-semibold text-card-foreground">{input.title}</dt>
                    <dd className="mt-2 leading-relaxed text-muted-foreground">{input.description}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>

          <section className="border-t border-border bg-secondary/30 py-20 sm:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="max-w-2xl">
                <h2 className="font-display text-2xl font-semibold text-foreground">What you get back</h2>
                <p className="mt-3 leading-relaxed text-muted-foreground">
                  Representative outputs, with illustrative examples. Every output is reviewed by a qualified professional before it
                  is relied on.
                </p>
              </div>
              <div className="mt-10 space-y-6">
                {detail.outputs.map((output) => (
                  <article key={output.title} className="rounded-xl border border-border bg-card p-8 shadow-sm">
                    <h3 className="font-display text-lg font-semibold text-card-foreground">{output.title}</h3>
                    <p className="mt-2 leading-relaxed text-muted-foreground">{output.description}</p>
                    <figure className="mt-5 border-l-2 border-primary/50 bg-secondary/50 px-5 py-4">
                      <figcaption className="font-display text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Example
                      </figcaption>
                      <blockquote className="mt-2 leading-relaxed text-foreground">{output.example}</blockquote>
                    </figure>
                  </article>
                ))}
              </div>
            </div>
          </section>
        </>
      ) : null}

      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl bg-primary px-8 py-12 sm:px-12">
            <h2 className="font-display text-2xl font-semibold text-primary-foreground sm:text-3xl">
              Want this configured for your team?
            </h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-primary-foreground/80">
              We tailor each tool to your playbooks, thresholds, and review requirements before it goes live.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/"
                hash="contact"
                className="inline-flex items-center gap-2 rounded-md bg-primary-foreground px-6 py-3 text-sm font-semibold text-primary transition-opacity hover:opacity-90"
              >
                 Talk With a Founder
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/tools"
                className="inline-flex items-center gap-2 rounded-md border border-primary-foreground/30 px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-foreground/10"
              >
                Back to all tools
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
