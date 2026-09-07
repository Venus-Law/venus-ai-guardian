import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { FileText, Inbox, LinkIcon, Loader2, Send, ShieldCheck, Users } from "lucide-react";
import { getAdminOverview, getAdminStatus } from "@/lib/admin.functions";
import { listSubmissionFeed } from "@/lib/activity-feed.functions";
import { AccessRestricted, AdminShell } from "@/components/AdminShell";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({
    meta: [
      { title: "Admin Dashboard | Venus AI Consulting" },
      {
        name: "description",
        content:
          "Internal Venus AI Consulting dashboard for inquiries, risk assessments, marketing reviews, and broken link reports.",
      },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Admin Dashboard | Venus AI Consulting" },
      { property: "og:description", content: "Internal operations dashboard." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AdminDashboard,
});

const cards = [
  {
    key: "clients" as const,
    label: "Client profiles",
    to: "/clients",
    icon: Users,
    description: "Profiles, activity history, and proposal drafting.",
  },
  {
    key: "proposals" as const,
    label: "Proposals",
    to: "/proposals",
    icon: Send,
    description: "Drafted, sent, accepted, and declined proposals.",
  },
  {
    key: "inquiries" as const,
    label: "Contact inquiries",
    to: "/inquiries",
    icon: Inbox,
    description: "Review and export inbound contact form submissions.",
  },
  {
    key: "riskAssessments" as const,
    label: "Risk assessments",
    to: "/risk-assessment-history",
    icon: ShieldCheck,
    description: "Past AI Program Assessment runs and their reports.",
  },
  {
    key: "marketingReviews" as const,
    label: "Marketing reviews",
    to: "/marketing-history",
    icon: FileText,
    description: "Saved marketing content legal review results.",
  },
  {
    key: "brokenLinks" as const,
    label: "Broken link reports",
    to: "/broken-links",
    icon: LinkIcon,
    description: "Tool links visitors flagged as broken.",
  },
];

function formatDate(value: string) {
  return new Date(value).toLocaleString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

const kindLabel: Record<string, string> = {
  inquiry: "Inquiry",
  assessment: "Assessment",
  proposal: "Proposal",
};

const kindStyle: Record<string, string> = {
  inquiry: "bg-primary/10 text-primary border-primary/20",
  assessment: "bg-amber-100 text-amber-800 border-amber-200",
  proposal: "bg-emerald-100 text-emerald-800 border-emerald-200",
};

function SubmissionFeed() {
  const fetchFeed = useServerFn(listSubmissionFeed);
  const feed = useQuery({
    queryKey: ["admin-submission-feed"],
    queryFn: () => fetchFeed({}),
    refetchInterval: 20_000,
    refetchOnWindowFocus: true,
  });

  return (
    <section className="mt-10 rounded-lg border border-border bg-background">
      <header className="flex items-center justify-between gap-4 border-b border-border px-5 py-4">
        <div>
          <h2 className="font-display text-lg font-semibold text-foreground">Live submission feed</h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Inquiries, assessments, and proposals as they come in — refreshes automatically.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {feed.isFetching ? (
            <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
          ) : (
            <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
              <span className="h-2 w-2 rounded-full bg-emerald-500" /> Live
            </span>
          )}
          <button
            type="button"
            onClick={() => feed.refetch()}
            className="rounded-md border border-border px-2.5 py-1 text-xs font-medium text-foreground hover:bg-muted"
          >
            Refresh
          </button>
        </div>
      </header>

      {feed.isLoading ? (
        <p className="p-5 text-sm text-muted-foreground">Loading…</p>
      ) : feed.error ? (
        <p className="p-5 text-sm text-destructive">Could not load the feed. Try refreshing.</p>
      ) : (feed.data?.items.length ?? 0) === 0 ? (
        <p className="p-5 text-sm text-muted-foreground">Nothing submitted yet.</p>
      ) : (
        <ul className="max-h-[32rem] divide-y divide-border overflow-y-auto">
          {feed.data?.items.map((item) => (
            <li key={item.id} className="px-5 py-4">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`rounded-full border px-2 py-0.5 text-[11px] font-medium ${
                    kindStyle[item.kind] ?? "bg-muted text-muted-foreground border-border"
                  }`}
                >
                  {kindLabel[item.kind] ?? item.kind}
                </span>
                <span className="text-sm font-semibold text-foreground">{item.title}</span>
                {item.badge ? (
                  <span className="rounded border border-border px-1.5 py-0.5 text-[11px] text-muted-foreground">
                    {item.badge}
                  </span>
                ) : null}
                <span className="ml-auto whitespace-nowrap text-xs text-muted-foreground">
                  {formatDate(item.created_at)}
                </span>
              </div>
              {item.subtitle ? (
                <p className="mt-1 text-xs text-muted-foreground">{item.subtitle}</p>
              ) : null}
              {item.detail ? (
                <p className="mt-1.5 line-clamp-3 text-sm leading-relaxed text-foreground/80">
                  {item.detail}
                </p>
              ) : null}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}


function AdminDashboard() {
  const fetchStatus = useServerFn(getAdminStatus);
  const fetchOverview = useServerFn(getAdminOverview);

  const status = useQuery({ queryKey: ["admin-status"], queryFn: () => fetchStatus({}) });
  const overview = useQuery({
    queryKey: ["admin-overview"],
    queryFn: () => fetchOverview({}),
    enabled: status.data?.isAdmin === true,
  });

  return (
    <AdminShell title="Admin Dashboard">
      {status.isLoading ? (
        <p className="text-sm text-muted-foreground">Checking access…</p>
      ) : !status.data?.isAdmin ? (
        <AccessRestricted />
      ) : (
        <>
          <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground">
            Firm operations overview
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Everything submitted through the site, in one place.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {cards.map((card) => {
              const Icon = card.icon;
              const count = overview.data?.[card.key];
              return (
                <Link
                  key={card.key}
                  to={card.to}
                  className="rounded-lg border border-border bg-background p-5 transition-colors hover:border-primary/40 hover:bg-muted/40"
                >
                  <div className="flex items-center justify-between">
                    <Icon className="h-5 w-5 text-primary" />
                    <span className="font-display text-2xl font-semibold text-foreground">
                      {overview.isLoading ? "…" : (count ?? 0)}
                    </span>
                  </div>
                  <h2 className="mt-3 text-sm font-semibold text-foreground">{card.label}</h2>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{card.description}</p>
                </Link>
              );
            })}
          </div>

          <SubmissionFeed />

          <section className="mt-10 rounded-lg border border-border bg-background">
            <header className="flex items-center justify-between border-b border-border px-5 py-4">
              <h2 className="font-display text-lg font-semibold text-foreground">Latest inquiries</h2>
              <Link to="/inquiries" className="text-sm font-medium text-primary hover:underline">
                View all
              </Link>
            </header>
            {overview.isLoading ? (
              <p className="p-5 text-sm text-muted-foreground">Loading…</p>
            ) : (overview.data?.recentInquiries.length ?? 0) === 0 ? (
              <p className="p-5 text-sm text-muted-foreground">No inquiries yet.</p>
            ) : (
              <ul className="divide-y divide-border">
                {overview.data?.recentInquiries.map((row) => (
                  <li key={row.id} className="flex items-center justify-between gap-4 px-5 py-3 text-sm">
                    <span className="font-medium text-foreground">{row.name}</span>
                    <span className="text-muted-foreground">{row.practice_area}</span>
                    <span className="whitespace-nowrap text-xs text-muted-foreground">
                      {formatDate(row.created_at)}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </section>

        </>
      )}
    </AdminShell>
  );
}
