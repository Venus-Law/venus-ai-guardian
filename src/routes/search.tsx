import { useMemo, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Search } from "lucide-react";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { breadcrumbScript } from "@/lib/breadcrumbs";
import { searchSite, searchGroupOrder, type SearchGroup } from "@/lib/site-search";

export const Route = createFileRoute("/search")({
  validateSearch: (search: Record<string, unknown>) => ({
    q: typeof search['q'] === "string" ? search['q'] : "",
  }),
  head: () => ({
    meta: [
      { title: "Search | Venus AI Consulting" },
      {
        name: "description",
        content:
          "Search Venus AI Consulting tools, policy generators, service areas, representative matters, and fee structures from one place.",
      },
      { property: "og:title", content: "Search | Venus AI Consulting" },
      {
        property: "og:description",
        content:
          "Find the right Venus AI Consulting tool, service area, matter, or fee structure in a single search.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://venus-ai-guardian.lovable.app/search" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://venus-ai-guardian.lovable.app/search" }],
    scripts: [breadcrumbScript([{ name: "Search", path: "/search" }])],
  }),
  component: SearchPage,
});

function SearchPage() {
  const { q } = Route.useSearch();
  const navigate = useNavigate({ from: "/search" });
  const [value, setValue] = useState(q);

  const results = useMemo(() => searchSite(q), [q]);

  const grouped = useMemo(() => {
    const map = new Map<SearchGroup, typeof results>();
    for (const entry of results) {
      const list = map.get(entry.group) ?? [];
      list.push(entry);
      map.set(entry.group, list);
    }
    return searchGroupOrder
      .filter((group) => map.has(group))
      .map((group) => ({ group, entries: map.get(group)! }));
  }, [results]);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="bg-primary pt-16">
        <div className="mx-auto max-w-7xl px-4 pb-16 pt-16 sm:px-6 sm:pb-20 sm:pt-24 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-primary-foreground/70">
              Site Search
            </p>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight text-primary-foreground sm:text-5xl">
              Search Venus AI Consulting
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/80">
              Tools, policy generators, service areas, representative matters, and fee structures — all searchable
              from here.
            </p>

            <form
              className="mt-8 flex max-w-xl gap-2"
              onSubmit={(event) => {
                event.preventDefault();
                navigate({ search: { q: value } });
              }}
            >
              <label htmlFor="site-search" className="sr-only">
                Search the site
              </label>
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  id="site-search"
                  type="search"
                  value={value}
                  onChange={(event) => setValue(event.target.value)}
                  placeholder="Try “NDA”, “ISO 42001”, or “capped fee”"
                  className="w-full rounded-md border border-input bg-background py-3 pl-9 pr-3 text-base text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              </div>
              <button
                type="submit"
                className="rounded-md bg-primary-foreground px-5 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary-foreground/90"
              >
                Search
              </button>
            </form>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {!q.trim() ? (
            <p className="text-muted-foreground">Enter a term above to search the site.</p>
          ) : results.length === 0 ? (
            <p className="text-muted-foreground">
              No results for “{q}”. Try a broader term, or browse the{" "}
              <Link to="/tools" className="font-semibold text-primary underline-offset-4 hover:underline">
                tool directory
              </Link>
              .
            </p>
          ) : (
            <>
              <p className="text-sm text-muted-foreground">
                {results.length} result{results.length === 1 ? "" : "s"} for “{q}”
              </p>
              <div className="mt-10 space-y-12">
                {grouped.map(({ group, entries }) => (
                  <div key={group}>
                    <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                      {group}
                    </h2>
                    <ul className="mt-4 divide-y divide-border border-y border-border">
                      {entries.map((entry) => (
                        <li key={`${group}-${entry.title}-${entry.path}`}>
                          <Link
                            to={entry.path}
                            className="group flex items-start justify-between gap-6 py-5 transition-colors hover:bg-secondary/40"
                          >
                            <span>
                              <span className="block font-display text-lg font-semibold text-foreground">
                                {entry.title}
                              </span>
                              <span className="mt-1 block max-w-3xl text-sm leading-relaxed text-muted-foreground">
                                {entry.summary}
                              </span>
                            </span>
                            <ArrowRight className="mt-1 h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
