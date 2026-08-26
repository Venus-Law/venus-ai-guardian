import { useMemo, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Download, LogOut, Search } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { listInquiries, getAdminStatus, type InquiryRow } from "@/lib/admin.functions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({
    meta: [
      { title: "Inquiry Console | Venus Consultants" },
      { name: "description", content: "Internal Venus Consultants console to review, search, and export contact inquiries." },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Inquiry Console | Venus Consultants" },
      { property: "og:description", content: "Internal console for contact inquiries." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AdminPage,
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

function toCsv(rows: InquiryRow[]) {
  const headers = ["Received", "Name", "Email", "Company", "Practice area", "Message"];
  const escape = (value: string) => `"${value.replace(/"/g, '""')}"`;
  const lines = rows.map((row) =>
    [
      row.created_at,
      row.name,
      row.email,
      row.company ?? "",
      row.practice_area,
      row.message,
    ]
      .map((cell) => escape(String(cell)))
      .join(","),
  );
  return [headers.map(escape).join(","), ...lines].join("\n");
}

function AdminPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const fetchInquiries = useServerFn(listInquiries);
  const fetchStatus = useServerFn(getAdminStatus);
  const [search, setSearch] = useState("");
  const [area, setArea] = useState("all");
  const [selected, setSelected] = useState<InquiryRow | null>(null);

  const status = useQuery({ queryKey: ["admin-status"], queryFn: () => fetchStatus({}) });
  const inquiries = useQuery({
    queryKey: ["inquiries"],
    queryFn: () => fetchInquiries({}),
    enabled: status.data?.isAdmin === true,
  });

  const rows = inquiries.data?.inquiries ?? [];

  const areas = useMemo(
    () => Array.from(new Set(rows.map((row) => row.practice_area))).sort(),
    [rows],
  );

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return rows.filter((row) => {
      const matchesArea = area === "all" || row.practice_area === area;
      const matchesTerm =
        !term ||
        [row.name, row.email, row.company ?? "", row.practice_area, row.message]
          .join(" ")
          .toLowerCase()
          .includes(term);
      return matchesArea && matchesTerm;
    });
  }, [rows, search, area]);

  async function handleSignOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    navigate({ to: "/auth", replace: true });
  }

  function handleExport() {
    const blob = new Blob([toCsv(filtered)], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `venus-law-inquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="min-h-screen bg-muted/40">
      <header className="border-b border-white/10 bg-primary">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="font-display text-lg font-semibold text-primary-foreground">
            Venus Consultants <span className="text-primary-foreground/60">· Inquiry Console</span>
          </div>
          <Button variant="secondary" size="sm" onClick={handleSignOut}>
            <LogOut className="mr-2 h-4 w-4" /> Sign out
          </Button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {status.isLoading ? (
          <p className="text-sm text-muted-foreground">Checking access…</p>
        ) : !status.data?.isAdmin ? (
          <div className="rounded-lg border border-border bg-background p-8">
            <h1 className="font-display text-2xl font-semibold text-foreground">Access restricted</h1>
            <p className="mt-2 text-sm text-muted-foreground">
              This account does not have administrator access to firm inquiries.
            </p>
          </div>
        ) : (
          <>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground">
                  Contact inquiries
                </h1>
                <p className="mt-1 text-sm text-muted-foreground">
                  {filtered.length} of {rows.length} inquiries shown
                </p>
              </div>
              <Button onClick={handleExport} disabled={filtered.length === 0}>
                <Download className="mr-2 h-4 w-4" /> Export CSV
              </Button>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search name, email, company, or message"
                  className="bg-background pl-9"
                  aria-label="Search inquiries"
                />
              </div>
              <Select value={area} onValueChange={setArea}>
                <SelectTrigger className="w-full bg-background sm:w-64" aria-label="Filter by service area">
                  <SelectValue placeholder="All service areas" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All service areas</SelectItem>
                  {areas.map((value) => (
                    <SelectItem key={value} value={value}>
                      {value}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="mt-6 overflow-hidden rounded-lg border border-border bg-background">
              {inquiries.isLoading ? (
                <p className="p-8 text-sm text-muted-foreground">Loading inquiries…</p>
              ) : filtered.length === 0 ? (
                <p className="p-8 text-sm text-muted-foreground">No inquiries match your filters.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-muted/60 text-xs uppercase tracking-wide text-muted-foreground">
                      <tr>
                        <th className="px-4 py-3 font-semibold">Received</th>
                        <th className="px-4 py-3 font-semibold">Name</th>
                        <th className="px-4 py-3 font-semibold">Email</th>
                        <th className="px-4 py-3 font-semibold">Company</th>
                        <th className="px-4 py-3 font-semibold">Practice area</th>
                        <th className="px-4 py-3 font-semibold">Message</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filtered.map((row) => (
                        <tr
                          key={row.id}
                          onClick={() => setSelected(row)}
                          className="cursor-pointer border-t border-border transition-colors hover:bg-muted/40"
                        >
                          <td className="whitespace-nowrap px-4 py-3 text-muted-foreground">
                            {formatDate(row.created_at)}
                          </td>
                          <td className="px-4 py-3 font-medium text-foreground">{row.name}</td>
                          <td className="px-4 py-3 text-muted-foreground">{row.email}</td>
                          <td className="px-4 py-3 text-muted-foreground">{row.company ?? "—"}</td>
                          <td className="px-4 py-3 text-muted-foreground">{row.practice_area}</td>
                          <td className="max-w-md truncate px-4 py-3 text-muted-foreground">{row.message}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {selected && (
              <div className="mt-6 rounded-lg border border-border bg-background p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="font-display text-xl font-semibold text-foreground">{selected.name}</h2>
                    <p className="text-sm text-muted-foreground">
                      {selected.email}
                      {selected.company ? ` · ${selected.company}` : ""} · {selected.practice_area} ·{" "}
                      {formatDate(selected.created_at)}
                    </p>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => setSelected(null)}>
                    Close
                  </Button>
                </div>
                <p className="mt-4 whitespace-pre-wrap text-sm leading-relaxed text-foreground">
                  {selected.message}
                </p>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
