import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Search } from "lucide-react";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

import { skillLevelBlurbs, skillLevels, toolSections } from "@/lib/tool-sections";
import { breadcrumbScript } from "@/lib/breadcrumbs";
import { ExternalToolLink } from "@/components/ExternalToolLink";

export const Route = createFileRoute("/tools/")({
  head: () => ({
    meta: [
      { title: "Tool Directory | Venus AI" },
      {
        name: "description",
        content:
           "Explore the tools and frameworks Venus AI uses to assess opportunities, build workflows, govern risk, and measure results.",
      },
      { property: "og:title", content: "Tool Directory | Venus AI" },
      {
        property: "og:description",
        content:
           "A directory of Venus AI tools and implementation frameworks, with clear availability labels and direct links.",
      },
      { property: "og:type", content: "website" },
       { property: "og:url", content: "https://www.venusaipros.com/tools" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
     links: [{ rel: "canonical", href: "https://www.venusaipros.com/tools" }],
    scripts: [breadcrumbScript([{ name: "AI Tools", path: "/ai-tools" }, { name: "Tool Directory", path: "/tools" }])],
  }),
  component: ToolsDirectoryPage,
});

function ToolsDirectoryPage() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return toolSections;
    return toolSections.filter((tool) => {
      const haystack = [
        tool.name,
        tool.summary,
        tool.eyebrow,
        ...tool.items.map((item) => `${item.title} ${item.description}`),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [query]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      

      <section className="bg-primary">
        <div className="mx-auto max-w-7xl px-4 pb-20 pt-20 sm:px-6 sm:pb-24 sm:pt-28 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-primary-foreground/70">
              Tool Directory
            </p>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight text-primary-foreground sm:text-5xl">
               Technology that turns recommendations into working systems.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/80">
               Our consulting runs on technology we built. Explore the live tools and implementation frameworks we use
               to move from assessment to execution.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative mb-12 max-w-md">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search tools by name or summary…"
              aria-label="Search tools"
              className="w-full rounded-md border border-border bg-card py-2.5 pl-10 pr-4 text-sm text-foreground shadow-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/30"
            />
          </div>

          {filtered.length === 0 ? (
            <p className="py-12 text-center text-muted-foreground">
              No tools match “{query}”. Try a different search.
            </p>
          ) : (
          <div className="space-y-16">
          {skillLevels.map((level) => {
            const group = filtered.filter((tool) => tool.level === level);
            if (group.length === 0) return null;
            return (
              <div key={level}>
                <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground">{level}</h2>
                <p className="mt-2 max-w-2xl text-muted-foreground">{skillLevelBlurbs[level]}</p>
                <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {group.map((tool) => (
              <article
                key={tool.name}
                className="flex flex-col rounded-xl border border-border bg-card p-8 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="font-display text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    {tool.eyebrow}
                  </p>
                  <span className="rounded-full border border-border px-3 py-1 text-xs font-semibold text-muted-foreground">
                    {tool.status === "Available" ? "Available on this site" : "Engagement framework"}
                  </span>
                </div>
                <h2 className="mt-4 font-display text-xl font-semibold text-card-foreground">{tool.name}</h2>
                <p className="mt-3 leading-relaxed text-muted-foreground">{tool.summary}</p>
                <ul className="mt-6 space-y-2 text-sm text-muted-foreground">
                  {tool.items.slice(0, 3).map((item) => (
                    <li key={item.title} className="flex gap-3">
                      <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary/60" />
                      <span>{item.title}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-1 flex-wrap items-end gap-3">
                  <Link
                    to="/tools/$slug"
                    params={{ slug: tool.slug }}
                    className="inline-flex items-center gap-2 rounded-md border border-border px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
                  >
                    View details
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  {tool.href?.startsWith("/") ? (
                    <Link
                      to={tool.href}
                      className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                    >
                      Open the tool
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  ) : tool.href ? (
                    <ExternalToolLink href={tool.href} toolName={tool.name} />
                  ) : (
                    <p className="inline-flex items-center rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground">
                      Coming soon
                    </p>
                  )}
                </div>
              </article>
            ))}
                </div>
              </div>
            );
          })}
          </div>
          )}

          <div className="mt-16">
            <Link
              to="/ai-tools"
              className="inline-flex items-center gap-2 font-display text-sm font-semibold text-foreground hover:text-primary"
            >
              See the full detail on each tool
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
