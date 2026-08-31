import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ArrowLeft, Download, Loader2, Search, Trash2 } from "lucide-react";

import {
  listRiskAssessments,
  deleteRiskAssessment,
  type RiskAssessmentRow,
} from "@/lib/risk-assessments.functions";
import { riskQuestions } from "@/lib/risk-assessment";
import { MarkdownView } from "@/components/MarkdownView";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const Route = createFileRoute("/_authenticated/risk-assessment-history")({
  head: () => ({
    meta: [
      { title: "Risk Assessment History | Venus AI Consulting" },
      {
        name: "description",
        content: "Internal archive of AI Program Assessment runs, scores, and generated reports.",
      },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Risk Assessment History | Venus AI Consulting" },
      {
        property: "og:description",
        content: "Internal archive of AI Program Assessment runs and their risk reports.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: RiskAssessmentHistoryPage,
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

function tierBadge(tier: string) {
  if (tier === "High") return "bg-red-100 text-red-800 border-red-200";
  if (tier === "Elevated") return "bg-orange-100 text-orange-800 border-orange-200";
  if (tier === "Moderate") return "bg-amber-100 text-amber-800 border-amber-200";
  return "bg-emerald-100 text-emerald-800 border-emerald-200";
}

function RiskAssessmentHistoryPage() {
  const fetchAssessments = useServerFn(listRiskAssessments);
  const removeAssessment = useServerFn(deleteRiskAssessment);
  const queryClient = useQueryClient();
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const { data, isLoading, error } = useQuery({
    queryKey: ["risk-assessments"],
    queryFn: () => fetchAssessments(),
  });

  const assessments = data?.assessments ?? [];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return assessments;
    return assessments.filter((a) =>
      [a.organization, a.industry, a.jurisdictions, a.risk_tier, a.report]
        .join(" ")
        .toLowerCase()
        .includes(q),
    );
  }, [assessments, query]);

  const selected: RiskAssessmentRow | null =
    filtered.find((a) => a.id === selectedId) ?? filtered[0] ?? null;

  async function handleDelete(id: string) {
    await removeAssessment({ data: { id } });
    setSelectedId(null);
    await queryClient.invalidateQueries({ queryKey: ["risk-assessments"] });
  }

  function downloadReport(row: RiskAssessmentRow) {
    const blob = new Blob([row.report], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `ai-program-assessment-${row.created_at.slice(0, 10)}.md`;
    link.click();
    URL.revokeObjectURL(url);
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
            Risk Assessment History
          </h1>
          <p className="mt-4 max-w-2xl text-primary-foreground/80">
            Every AI Program Assessment run is archived here with its answers, domain scores, and
            full written report.
          </p>
          <Link
            to="/risk-assessment"
            className="mt-6 inline-flex items-center gap-2 rounded-md border border-primary-foreground/30 px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary-foreground/10"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to the assessment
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
              placeholder="Search organization, industry, or jurisdiction"
              className="w-full rounded-md border border-border bg-background py-2 pl-9 pr-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/30"
            />
          </div>

          {isLoading && (
            <div className="mt-10 flex items-center gap-2 text-muted-foreground">
              <Loader2 className="h-4 w-4 animate-spin" /> Loading saved assessments…
            </div>
          )}

          {error && (
            <p className="mt-10 text-sm font-medium text-red-700">
              Could not load assessment history. This page is restricted to administrators.
            </p>
          )}

          {!isLoading && !error && assessments.length === 0 && (
            <p className="mt-10 text-muted-foreground">
              No assessments saved yet. Run one from the AI Program Assessment.
            </p>
          )}

          {!isLoading && !error && assessments.length > 0 && (
            <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,22rem)_1fr]">
              <ul className="space-y-3">
                {filtered.map((a) => (
                  <li key={a.id}>
                    <button
                      type="button"
                      onClick={() => setSelectedId(a.id)}
                      className={`w-full rounded-lg border p-4 text-left transition-colors ${
                        selected?.id === a.id
                          ? "border-primary bg-secondary/50"
                          : "border-border bg-card hover:border-primary/50"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                          {formatDate(a.created_at)}
                        </span>
                        <span
                          className={`rounded-full border px-2 py-0.5 text-xs font-semibold ${tierBadge(a.risk_tier)}`}
                        >
                          {a.risk_tier} · {a.risk_percent}%
                        </span>
                      </div>
                      <p className="mt-2 font-display text-sm font-semibold text-card-foreground">
                        {a.organization || "Unnamed organization"}
                      </p>
                      <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                        {[a.industry, a.jurisdictions].filter(Boolean).join(" · ") ||
                          "No profile details provided"}
                      </p>
                    </button>
                  </li>
                ))}
              </ul>

              {selected && (
                <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                      {selected.organization || "Unnamed organization"}
                    </span>
                    {selected.industry && (
                      <span className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
                        {selected.industry}
                      </span>
                    )}
                    <span className="text-xs text-muted-foreground">
                      {formatDate(selected.created_at)}
                    </span>
                    {selected.report && (
                      <button
                        type="button"
                        onClick={() => downloadReport(selected)}
                        className="ml-auto inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground hover:opacity-90"
                      >
                        <Download className="h-3.5 w-3.5" /> Download .md
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => handleDelete(selected.id)}
                      className={`${selected.report ? "" : "ml-auto "}inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-xs font-semibold text-foreground hover:border-red-300 hover:text-red-700`}
                    >
                      <Trash2 className="h-3.5 w-3.5" /> Delete
                    </button>
                  </div>

                  <h2 className="mt-5 font-display text-lg font-semibold text-card-foreground">
                    Overall risk: {selected.risk_tier} ({selected.risk_percent}% of maximum)
                  </h2>
                  {selected.jurisdictions && (
                    <p className="mt-1 text-sm text-muted-foreground">
                      Jurisdictions: {selected.jurisdictions}
                    </p>
                  )}

                  {selected.score?.sections?.length ? (
                    <div className="mt-6 space-y-3">
                      <h3 className="font-display text-sm font-semibold text-card-foreground">
                        Risk by domain
                      </h3>
                      {selected.score.sections.map((section) => (
                        <div key={section.section}>
                          <div className="flex items-center justify-between text-sm">
                            <span className="font-medium">{section.section}</span>
                            <span className="text-muted-foreground">{section.percent}% risk</span>
                          </div>
                          <div className="mt-1 h-2 rounded-full bg-muted">
                            <div
                              className="h-2 rounded-full bg-primary"
                              style={{ width: `${section.percent}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : null}

                  <details className="mt-6 rounded-lg border border-border p-4">
                    <summary className="cursor-pointer font-display text-sm font-semibold text-card-foreground">
                      Questionnaire answers
                    </summary>
                    <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
                      {riskQuestions.map((question) => {
                        const option = question.options.find(
                          (item) => item.value === selected.answers?.[question.id],
                        );
                        return (
                          <li key={question.id}>
                            <span className="font-medium text-card-foreground">
                              {question.question}
                            </span>
                            <br />
                            {option?.label ?? "Not answered"}
                          </li>
                        );
                      })}
                    </ul>
                  </details>

                  {selected.report && (
                    <div className="mt-6 border-t border-border pt-6">
                      <MarkdownView text={selected.report} />
                    </div>
                  )}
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
