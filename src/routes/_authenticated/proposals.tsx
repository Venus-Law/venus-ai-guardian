import { useMemo, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Search } from "lucide-react";
import { getAdminStatus } from "@/lib/admin.functions";
import { listProposals } from "@/lib/proposals.functions";
import { AccessRestricted, AdminShell } from "@/components/AdminShell";
import { Input } from "@/components/ui/input";

export const Route = createFileRoute("/_authenticated/proposals")({
  head: () => ({
    meta: [
      { title: "Proposals | Venus AI Consulting" },
      {
        name: "description",
        content: "Internal Venus AI Consulting console for consulting proposals and their status.",
      },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Proposals | Venus AI Consulting" },
      { property: "og:description", content: "Internal proposal history console." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ProposalsPage,
});

function formatDate(value: string | null) {
  if (!value) return "—";
  return new Date(value).toLocaleString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function ProposalsPage() {
  const fetchStatus = useServerFn(getAdminStatus);
  const fetchProposals = useServerFn(listProposals);
  const [search, setSearch] = useState("");

  const status = useQuery({ queryKey: ["admin-status"], queryFn: () => fetchStatus({}) });
  const isAdmin = status.data?.isAdmin === true;
  const proposals = useQuery({
    queryKey: ["proposals"],
    queryFn: () => fetchProposals({}),
    enabled: isAdmin,
  });

  const rows = proposals.data?.proposals ?? [];
  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return rows;
    return rows.filter((row) =>
      [row.title, row.client_name, row.client_company, row.status, row.fee_structure]
        .join(" ")
        .toLowerCase()
        .includes(term),
    );
  }, [rows, search]);

  return (
    <AdminShell title="Proposals">
      {status.isLoading ? (
        <p className="text-sm text-muted-foreground">Checking access…</p>
      ) : !isAdmin ? (
        <AccessRestricted />
      ) : (
        <>
          <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground">
            Consulting proposals
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {filtered.length} of {rows.length} proposals shown
          </p>

          <div className="relative mt-6">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by client, title, or status"
              className="bg-background pl-9"
              aria-label="Search proposals"
            />
          </div>

          <div className="mt-4 overflow-hidden rounded-lg border border-border bg-background">
            {proposals.isLoading ? (
              <p className="p-8 text-sm text-muted-foreground">Loading proposals…</p>
            ) : filtered.length === 0 ? (
              <p className="p-8 text-sm text-muted-foreground">
                No proposals yet. Open a client profile to draft one.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-muted/60 text-xs uppercase tracking-wide text-muted-foreground">
                    <tr>
                      <th className="px-4 py-3 font-semibold">Proposal</th>
                      <th className="px-4 py-3 font-semibold">Client</th>
                      <th className="px-4 py-3 font-semibold">Fee structure</th>
                      <th className="px-4 py-3 font-semibold">Status</th>
                      <th className="px-4 py-3 font-semibold">Sent</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((row) => (
                      <tr key={row.id} className="border-t border-border hover:bg-muted/40">
                        <td className="px-4 py-3 font-medium text-foreground">{row.title}</td>
                        <td className="px-4 py-3 text-muted-foreground">
                          <Link
                            to="/clients/$id"
                            params={{ id: row.client_id }}
                            className="hover:underline"
                          >
                            {row.client_name}
                            {row.client_company ? ` · ${row.client_company}` : ""}
                          </Link>
                        </td>
                        <td className="px-4 py-3 text-muted-foreground">
                          {row.fee_structure || "—"}
                        </td>
                        <td className="px-4 py-3 capitalize text-muted-foreground">{row.status}</td>
                        <td className="px-4 py-3 text-muted-foreground">
                          {formatDate(row.sent_at)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}
    </AdminShell>
  );
}
