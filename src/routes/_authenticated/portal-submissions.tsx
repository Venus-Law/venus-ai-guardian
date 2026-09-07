import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { toast } from "sonner";

import { AccessRestricted, AdminShell } from "@/components/AdminShell";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { getAdminStatus } from "@/lib/admin.functions";
import {
  listPortalSubmissions,
  reviewStatusLabels,
  reviewStatuses,
  setSubmissionReview,
  type ReviewStatus,
} from "@/lib/portal.functions";

export const Route = createFileRoute("/_authenticated/portal-submissions")({
  head: () => ({
    meta: [
      { title: "Portal Submissions | Venus AI Consulting" },
      {
        name: "description",
        content: "Internal review queue for inquiries and assessments submitted through the client portal.",
      },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Portal Submissions | Venus AI Consulting" },
      { property: "og:description", content: "Client portal review queue." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PortalSubmissionsPage,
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

function PortalSubmissionsPage() {
  const fetchStatus = useServerFn(getAdminStatus);
  const fetchItems = useServerFn(listPortalSubmissions);
  const saveReview = useServerFn(setSubmissionReview);
  const [drafts, setDrafts] = useState<Record<string, { status: ReviewStatus; note: string }>>({});
  const [savingKey, setSavingKey] = useState<string | null>(null);

  const status = useQuery({ queryKey: ["admin-status"], queryFn: () => fetchStatus({}) });
  const submissions = useQuery({
    queryKey: ["portal-submissions"],
    queryFn: () => fetchItems({}),
    enabled: status.data?.isAdmin === true,
    refetchInterval: 30_000,
  });

  const items = submissions.data?.items ?? [];

  async function save(key: string, id: string, kind: "inquiry" | "assessment", fallback: { status: ReviewStatus; note: string }) {
    const draft = drafts[key] ?? fallback;
    setSavingKey(key);
    try {
      await saveReview({ data: { id, kind, status: draft.status, note: draft.note } });
      toast.success("Status updated. The client sees it in their portal.");
      await submissions.refetch();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not update the status.");
    } finally {
      setSavingKey(null);
    }
  }

  return (
    <AdminShell title="Portal Submissions">
      {status.isLoading ? (
        <p className="text-sm text-muted-foreground">Checking access…</p>
      ) : !status.data?.isAdmin ? (
        <AccessRestricted />
      ) : (
        <>
          <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground">
            Client portal submissions
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {items.length} submission{items.length === 1 ? "" : "s"} from signed-in clients. Status
            changes and notes appear in their portal immediately.
          </p>

          {submissions.isLoading ? (
            <p className="mt-8 text-sm text-muted-foreground">Loading submissions…</p>
          ) : items.length === 0 ? (
            <p className="mt-8 rounded-lg border border-border bg-background p-8 text-sm text-muted-foreground">
              No portal submissions yet.
            </p>
          ) : (
            <ul className="mt-8 space-y-4">
              {items.map((item) => {
                const key = `${item.kind}-${item.id}`;
                const fallback = {
                  status: item.review_status,
                  note: item.admin_note ?? "",
                };
                const draft = drafts[key] ?? fallback;
                return (
                  <li key={key} className="rounded-lg border border-border bg-background p-5">
                    <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                      <span className="rounded-full border border-border px-2.5 py-0.5 uppercase tracking-wide">
                        {item.kind === "inquiry" ? "Inquiry" : "Assessment"}
                      </span>
                      <span>{formatDate(item.created_at)}</span>
                      <span className="font-medium text-foreground">
                        {reviewStatusLabels[item.review_status]}
                      </span>
                    </div>
                    <h2 className="mt-3 font-display text-lg font-semibold text-foreground">
                      {item.title}
                    </h2>
                    <p className="text-sm text-muted-foreground">{item.submitter}</p>
                    {item.detail && (
                      <p className="mt-2 whitespace-pre-wrap text-sm text-foreground">{item.detail}</p>
                    )}

                    <div className="mt-4 grid gap-3 sm:grid-cols-[220px_1fr]">
                      <Select
                        value={draft.status}
                        onValueChange={(value) =>
                          setDrafts((prev) => ({
                            ...prev,
                            [key]: { ...draft, status: value as ReviewStatus },
                          }))
                        }
                      >
                        <SelectTrigger aria-label="Review status">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {reviewStatuses.map((value) => (
                            <SelectItem key={value} value={value}>
                              {reviewStatusLabels[value]}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <Textarea
                        rows={2}
                        placeholder="Note to the client (optional)"
                        value={draft.note}
                        onChange={(event) =>
                          setDrafts((prev) => ({
                            ...prev,
                            [key]: { ...draft, note: event.target.value },
                          }))
                        }
                      />
                    </div>

                    <div className="mt-3">
                      <Button
                        size="sm"
                        disabled={savingKey === key}
                        onClick={() => void save(key, item.id, item.kind, fallback)}
                      >
                        {savingKey === key ? "Saving…" : "Update status"}
                      </Button>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </>
      )}
    </AdminShell>
  );
}
