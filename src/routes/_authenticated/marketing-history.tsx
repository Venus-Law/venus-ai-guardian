import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ArrowLeft, Download, Loader2, Search, Trash2 } from "lucide-react";
import { downloadMarketingReviewPdf } from "@/lib/marketing-review-pdf";

import {
  listMarketingReviews,
  deleteMarketingReview,
  type MarketingReviewRow,
} from "@/lib/marketing-reviews.functions";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/_authenticated/marketing-history")({
  head: () => ({
    meta: [
      { title: "Marketing Review History | Venus AI Consulting" },
      {
        name: "description",
        content: "Internal archive of Marketing Content Review runs and their risk reports.",
      },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Marketing Review History | Venus AI Consulting" },
      { property: "og:description", content: "Internal archive of marketing legal review runs." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: MarketingHistoryPage,
});

function formatDate(value: string) {
  return new Date(value).toLocaleString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function riskBadge(level: string) {
  if (level === "high") return "bg-red-100 text-red-800 border-red-200";
  if (level === "medium") return "bg-amber-100 text-amber-800 border-amber-200";
  return "bg-emerald-100 text-emerald-800 border-emerald-200";
}

function MarketingHistoryPage() {
  const fetchReviews = useServerFn(listMarketingReviews);
  const removeReview = useServerFn(deleteMarketingReview);
  const queryClient = useQueryClient();
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const { data, isLoading, error } = useQuery({
    queryKey: ["marketing-reviews"],
    queryFn: () => fetchReviews(),
  });

  const reviews = data?.reviews ?? [];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return reviews;
    return reviews.filter((r) =>
      [r.material_type, r.jurisdiction, r.summary, r.content]
        .join(" ")
        .toLowerCase()
        .includes(q),
    );
  }, [reviews, query]);

  const selected: MarketingReviewRow | null =
    filtered.find((r) => r.id === selectedId) ?? filtered[0] ?? null;

  async function handleDelete(id: string) {
    await removeReview({ data: { id } });
    setSelectedId(null);
    await queryClient.invalidateQueries({ queryKey: ["marketing-reviews"] });
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="bg-primary">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="font-display text-sm font-semibold uppercase tracking-wider text-primary-foreground/70">
            Internal
          </p>
          <h1 className="mt-3 font-display text-3xl font-semibold tracking-tight text-primary-foreground sm:text-4xl">
            Marketing Review History
          </h1>
          <p className="mt-4 max-w-2xl text-primary-foreground/80">
            Every Marketing Content Review run is archived here with its submitted material and
            full risk report.
          </p>
          <Link
            to="/marketing-review"
            className="mt-6 inline-flex items-center gap-2 rounded-md border border-primary-foreground/30 px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary-foreground/10"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to the review tool
          </Link>
        </div>
      </section>

      <section className="py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search material, jurisdiction, or content"
              className="w-full rounded-md border border-border bg-background py-2 pl-9 pr-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/30"
            />
          </div>

          {isLoading && (
            <div className="mt-10 flex items-center gap-2 text-muted-foreground">
              <Loader2 className="h-4 w-4 animate-spin" /> Loading saved reviews…
            </div>
          )}

          {error && (
            <p className="mt-10 text-sm font-medium text-red-700">
              Could not load review history. This page is restricted to administrators.
            </p>
          )}

          {!isLoading && !error && reviews.length === 0 && (
            <p className="mt-10 text-muted-foreground">
              No reviews saved yet. Run a review from the Marketing Legal Review tool.
            </p>
          )}

          {!isLoading && !error && reviews.length > 0 && (
            <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,22rem)_1fr]">
              <ul className="space-y-3">
                {filtered.map((r) => (
                  <li key={r.id}>
                    <button
                      type="button"
                      onClick={() => setSelectedId(r.id)}
                      className={`w-full rounded-lg border p-4 text-left transition-colors ${
                        selected?.id === r.id
                          ? "border-primary bg-secondary/50"
                          : "border-border bg-card hover:border-primary/50"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                          {formatDate(r.created_at)}
                        </span>
                        <span
                          className={`rounded-full border px-2 py-0.5 text-xs font-semibold ${riskBadge(r.risk_level)}`}
                        >
                          {r.risk_level} · {r.risk_score}/10
                        </span>
                      </div>
                      <p className="mt-2 font-display text-sm font-semibold text-card-foreground">
                        {r.material_type} — {r.jurisdiction}
                      </p>
                      <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">{r.summary}</p>
                    </button>
                  </li>
                ))}
              </ul>

              {selected && (
                <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                      {selected.material_type}
                    </span>
                    <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
                      {selected.jurisdiction}
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {formatDate(selected.created_at)}
                    </span>
                    {selected.result ? (
                      <button
                        type="button"
                        onClick={() =>
                          downloadMarketingReviewPdf(selected.result!, {
                            materialType: selected.material_type,
                            jurisdiction: selected.jurisdiction,
                            createdAt: selected.created_at,
                            content: selected.content,
                          })
                        }
                        className="ml-auto inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground hover:opacity-90"
                      >
                        <Download className="h-3.5 w-3.5" /> Export PDF
                      </button>
                    ) : null}
                    <button
                      type="button"
                      onClick={() => handleDelete(selected.id)}
                      className={`${selected.result ? "" : "ml-auto "}inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-xs font-semibold text-foreground hover:border-red-300 hover:text-red-700`}
                    >
                      <Trash2 className="h-3.5 w-3.5" /> Delete
                    </button>
                  </div>

                  <h2 className="mt-5 font-display text-lg font-semibold text-card-foreground">
                    Overall risk: {selected.risk_level.toUpperCase()} ({selected.risk_score}/10)
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {selected.summary}
                  </p>

                  {selected.result?.priorityActions?.length ? (
                    <div className="mt-6">
                      <h3 className="font-display text-sm font-semibold text-card-foreground">
                        Priority actions
                      </h3>
                      <ol className="mt-2 ml-4 list-decimal space-y-1 text-sm text-muted-foreground">
                        {selected.result.priorityActions.map((a) => (
                          <li key={a}>{a}</li>
                        ))}
                      </ol>
                    </div>
                  ) : null}

                  {selected.result?.issues?.length ? (
                    <div className="mt-6 space-y-3">
                      <h3 className="font-display text-sm font-semibold text-card-foreground">
                        Issues ({selected.result.issues.length})
                      </h3>
                      {selected.result.issues.map((issue, i) => (
                        <div key={`${issue.title}-${i}`} className="rounded-lg border border-border p-4">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`rounded-full border px-2 py-0.5 text-xs font-semibold ${riskBadge(issue.severity)}`}
                            >
                              {issue.severity}
                            </span>
                            <p className="font-display text-sm font-semibold text-card-foreground">
                              {issue.title}
                            </p>
                            <span className="text-xs text-muted-foreground">{issue.category}</span>
                          </div>
                          {issue.flaggedText && (
                            <p className="mt-2 border-l-2 border-primary/40 pl-3 text-xs italic text-muted-foreground">
                              “{issue.flaggedText}”
                            </p>
                          )}
                          <p className="mt-2 text-sm text-muted-foreground">{issue.risk}</p>
                          <p className="mt-2 text-sm text-foreground">
                            <span className="font-semibold">Fix: </span>
                            {issue.fix}
                          </p>
                          {issue.regulatoryBasis && (
                            <p className="mt-1 text-xs text-muted-foreground">
                              {issue.regulatoryBasis}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : null}

                  <details className="mt-6 rounded-lg border border-border bg-secondary/30 p-4">
                    <summary className="cursor-pointer text-sm font-semibold text-foreground">
                      Submitted material
                    </summary>
                    <pre className="mt-3 whitespace-pre-wrap text-xs leading-relaxed text-muted-foreground">
                      {selected.content}
                    </pre>
                  </details>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
