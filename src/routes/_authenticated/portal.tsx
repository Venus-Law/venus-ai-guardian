import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Loader2, RefreshCw } from "lucide-react";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ContactForm } from "@/components/ContactForm";
import { AiProgramAssessment } from "@/components/AiProgramAssessment";
import {
  listMySubmissions,
  reviewStatusLabels,
  type ReviewStatus,
} from "@/lib/portal.functions";

export const Route = createFileRoute("/_authenticated/portal")({
  head: () => ({
    meta: [
      { title: "Client Portal | Venus AI" },
      {
        name: "description",
        content:
          "Submit inquiries and AI program assessments, and follow their review status with Venus AI.",
      },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Client Portal | Venus AI" },
      { property: "og:description", content: "Track your submissions and their review status." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PortalPage,
});

const statusStyles: Record<ReviewStatus, string> = {
  pending: "bg-muted text-muted-foreground",
  in_review: "bg-amber-100 text-amber-900",
  expert_review_completed: "bg-emerald-100 text-emerald-900",
};

function formatDate(value: string) {
  return new Date(value).toLocaleString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

type Tab = "submissions" | "inquiry" | "assessment";

function PortalPage() {
  const fetchMine = useServerFn(listMySubmissions);
  const [tab, setTab] = useState<Tab>("submissions");

  const mine = useQuery({
    queryKey: ["my-submissions"],
    queryFn: () => fetchMine({}),
    // Keep the visible list live without querying while another portal tab is open.
    refetchInterval: tab === "submissions" ? 30_000 : false,
  });

  const items = mine.data?.items ?? [];

  const tabs: { key: Tab; label: string }[] = [
    { key: "submissions", label: "My submissions" },
    { key: "inquiry", label: "New inquiry" },
    { key: "assessment", label: "New assessment" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="bg-primary">
        <div className="mx-auto max-w-5xl px-4 pb-12 pt-20 sm:px-6 sm:pb-16 sm:pt-28 lg:px-8">
          <p className="font-display text-sm font-semibold uppercase tracking-wider text-accent">
            Client Portal
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-primary-foreground">
            Your submissions and their status
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-primary-foreground/80">
            Send us an inquiry, run an AI program assessment, and follow each one as our team picks
            it up and completes an expert review.
          </p>
        </div>
      </section>

      <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="flex flex-wrap gap-2">
          {tabs.map((item) => (
            <Button
              key={item.key}
              variant={tab === item.key ? "default" : "outline"}
              size="sm"
              onClick={() => {
                setTab(item.key);
                if (item.key === "submissions") void mine.refetch();
              }}
            >
              {item.label}
            </Button>
          ))}
        </div>

        {tab === "submissions" && (
          <div className="mt-8">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-2xl font-semibold text-foreground">
                My submissions
              </h2>
              <Button variant="ghost" size="sm" onClick={() => void mine.refetch()}>
                {mine.isFetching ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <RefreshCw className="mr-2 h-4 w-4" />
                )}
                Refresh
              </Button>
            </div>

            {mine.isLoading ? (
              <p className="mt-6 text-sm text-muted-foreground">Loading your submissions…</p>
            ) : items.length === 0 ? (
              <p className="mt-6 rounded-lg border border-border bg-card p-8 text-sm text-muted-foreground">
                Nothing here yet. Start with a new inquiry or an AI program assessment.
              </p>
            ) : (
              <ul className="mt-6 space-y-4">
                {items.map((item) => (
                  <li
                    key={`${item.kind}-${item.id}`}
                    className="rounded-lg border border-border bg-card p-5"
                  >
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="rounded-full border border-border px-2.5 py-0.5 text-xs uppercase tracking-wide text-muted-foreground">
                        {item.kind === "inquiry" ? "Inquiry" : "Assessment"}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${statusStyles[item.review_status]}`}
                      >
                        {reviewStatusLabels[item.review_status]}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {formatDate(item.created_at)}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-lg font-semibold text-foreground">
                      {item.title}
                    </h3>
                    {item.detail && (
                      <p className="mt-1 text-sm text-muted-foreground">{item.detail}</p>
                    )}
                    {item.admin_note && (
                      <div className="mt-4 rounded-md border border-accent/40 bg-accent/10 p-3">
                        <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                          Note from Venus AI
                        </p>
                        <p className="mt-1 whitespace-pre-wrap text-sm text-foreground">
                          {item.admin_note}
                        </p>
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {tab === "inquiry" && (
          <div className="mt-8 rounded-xl bg-primary p-6 sm:p-8">
            <h2 className="font-display text-2xl font-semibold text-primary-foreground">
              Send a new inquiry
            </h2>
            <p className="mt-2 text-sm text-primary-foreground/70">
              It is saved to your account so you can follow its status here.
            </p>
            <div className="mt-6">
              <ContactForm portal onSubmitted={() => void mine.refetch()} />
            </div>
          </div>
        )}

        {tab === "assessment" && (
          <div className="mt-8">
            <h2 className="font-display text-2xl font-semibold text-foreground">
              Run an AI program assessment
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Your finished report is saved to your account and queued for expert review.
            </p>
            <div className="mt-6">
              <AiProgramAssessment idPrefix="portal" portal showHistoryLink={false} />
            </div>
          </div>
        )}

        <p className="mt-10 text-xs text-muted-foreground">
          Need something else?{" "}
          <Link to="/services" className="underline underline-offset-4">
            Browse our services
          </Link>
          .
        </p>
      </main>

      <Footer />
    </div>
  );
}
