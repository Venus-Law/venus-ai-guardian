import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Download, Search } from "lucide-react";
import { getAdminStatus, listBrokenLinkReports, type BrokenLinkRow } from "@/lib/admin.functions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AccessRestricted, AdminShell } from "@/components/AdminShell";

export const Route = createFileRoute("/_authenticated/broken-links")({
  head: () => ({
    meta: [
      { title: "Broken Link Reports | Venus AI Consulting" },
      { name: "description", content: "Internal console to review broken tool link reports submitted from the site." },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Broken Link Reports | Venus AI Consulting" },
      { property: "og:description", content: "Internal console for broken link reports." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: BrokenLinksPage,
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

function toCsv(rows: BrokenLinkRow[]) {
  const headers = ["Reported", "Tool", "Reported URL", "Page", "Note"];
  const escape = (value: string) => `"${value.replace(/"/g, '""')}"`;
  const lines = rows.map((row) =>
    [row.created_at, row.tool_name, row.reported_url ?? "", row.page_url, row.note ?? ""]
      .map((cell) => escape(String(cell)))
      .join(","),
  );
  return [headers.map(escape).join(","), ...lines].join("\n");
}

function BrokenLinksPage() {
  const fetchStatus = useServerFn(getAdminStatus);
  const fetchReports = useServerFn(listBrokenLinkReports);
  const [search, setSearch] = useState("");

  const status = useQuery({ queryKey: ["admin-status"], queryFn: () => fetchStatus({}) });
  const reports = useQuery({
    queryKey: ["broken-link-reports"],
    queryFn: () => fetchReports({}),
    enabled: status.data?.isAdmin === true,
  });

  const rows = reports.data?.reports ?? [];
  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return rows;
    return rows.filter((row) =>
      [row.tool_name, row.reported_url ?? "", row.page_url, row.note ?? ""]
        .join(" ")
        .toLowerCase()
        .includes(term),
    );
  }, [rows, search]);

  function handleExport() {
    const blob = new Blob([toCsv(filtered)], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `venus-broken-links-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <AdminShell title="Broken Links">
      {status.isLoading ? (
        <p className="text-sm text-muted-foreground">Checking access…</p>
      ) : !status.data?.isAdmin ? (
        <AccessRestricted />
      ) : (
        <>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground">
                Broken link reports
              </h1>
              <p className="mt-1 text-sm text-muted-foreground">
                {filtered.length} of {rows.length} reports shown
              </p>
            </div>
            <Button onClick={handleExport} disabled={filtered.length === 0}>
              <Download className="mr-2 h-4 w-4" /> Export CSV
            </Button>
          </div>

          <div className="relative mt-6">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search tool, URL, or note"
              className="bg-background pl-9"
              aria-label="Search broken link reports"
            />
          </div>

          <div className="mt-6 overflow-hidden rounded-lg border border-border bg-background">
            {reports.isLoading ? (
              <p className="p-8 text-sm text-muted-foreground">Loading reports…</p>
            ) : filtered.length === 0 ? (
              <p className="p-8 text-sm text-muted-foreground">No broken link reports yet.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-muted/60 text-xs uppercase tracking-wide text-muted-foreground">
                    <tr>
                      <th className="px-4 py-3 font-semibold">Reported</th>
                      <th className="px-4 py-3 font-semibold">Tool</th>
                      <th className="px-4 py-3 font-semibold">Reported URL</th>
                      <th className="px-4 py-3 font-semibold">Page</th>
                      <th className="px-4 py-3 font-semibold">Note</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((row) => (
                      <tr key={row.id} className="border-t border-border">
                        <td className="whitespace-nowrap px-4 py-3 text-muted-foreground">
                          {formatDate(row.created_at)}
                        </td>
                        <td className="px-4 py-3 font-medium text-foreground">{row.tool_name}</td>
                        <td className="max-w-xs truncate px-4 py-3 text-muted-foreground">
                          {row.reported_url ?? "—"}
                        </td>
                        <td className="max-w-xs truncate px-4 py-3 text-muted-foreground">{row.page_url}</td>
                        <td className="max-w-sm truncate px-4 py-3 text-muted-foreground">{row.note ?? "—"}</td>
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
