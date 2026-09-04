import { useMemo, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Plus, Search, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { getAdminStatus } from "@/lib/admin.functions";
import {
  listClients,
  listClientSuggestions,
  saveClient,
  type ClientSuggestion,
} from "@/lib/clients.functions";
import { AccessRestricted, AdminShell } from "@/components/AdminShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export const Route = createFileRoute("/_authenticated/clients/")({
  head: () => ({
    meta: [
      { title: "Client profiles | Venus AI Consulting" },
      {
        name: "description",
        content: "Internal Venus AI Consulting console for client profiles and engagement history.",
      },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Client profiles | Venus AI Consulting" },
      { property: "og:description", content: "Internal console for client profiles." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ClientsPage,
});

const emptyForm = {
  name: "",
  email: "",
  company: "",
  industry: "",
  jurisdictions: "",
  status: "prospect",
  notes: "",
};

function ClientsPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const fetchStatus = useServerFn(getAdminStatus);
  const fetchClients = useServerFn(listClients);
  const fetchSuggestions = useServerFn(listClientSuggestions);
  const createClient = useServerFn(saveClient);

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);

  const status = useQuery({ queryKey: ["admin-status"], queryFn: () => fetchStatus({}) });
  const isAdmin = status.data?.isAdmin === true;

  const clients = useQuery({
    queryKey: ["clients"],
    queryFn: () => fetchClients({}),
    enabled: isAdmin,
  });
  const suggestions = useQuery({
    queryKey: ["client-suggestions"],
    queryFn: () => fetchSuggestions({}),
    enabled: isAdmin,
  });

  const save = useMutation({
    mutationFn: (data: typeof emptyForm & { source?: string }) => createClient({ data }),
    onSuccess: async (result) => {
      await queryClient.invalidateQueries({ queryKey: ["clients"] });
      await queryClient.invalidateQueries({ queryKey: ["client-suggestions"] });
      setForm(emptyForm);
      setShowForm(false);
      toast.success("Client saved");
      navigate({ to: "/clients/$id", params: { id: result.id } });
    },
    onError: (error: Error) => toast.error(error.message),
  });

  const rows = clients.data?.clients ?? [];
  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return rows;
    return rows.filter((row) =>
      [row.name, row.email, row.company, row.industry, row.status]
        .join(" ")
        .toLowerCase()
        .includes(term),
    );
  }, [rows, search]);

  function addSuggestion(suggestion: ClientSuggestion) {
    save.mutate({
      ...emptyForm,
      name: suggestion.name,
      email: suggestion.email,
      company: suggestion.company,
      industry: suggestion.industry,
      jurisdictions: suggestion.jurisdictions,
      source: "auto",
    });
  }

  return (
    <AdminShell title="Clients">
      {status.isLoading ? (
        <p className="text-sm text-muted-foreground">Checking access…</p>
      ) : !isAdmin ? (
        <AccessRestricted />
      ) : (
        <>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground">
                Client profiles
              </h1>
              <p className="mt-1 text-sm text-muted-foreground">
                {filtered.length} of {rows.length} profiles shown
              </p>
            </div>
            <Button onClick={() => setShowForm((value) => !value)}>
              <Plus className="mr-2 h-4 w-4" /> {showForm ? "Cancel" : "New client"}
            </Button>
          </div>

          {showForm && (
            <form
              className="mt-6 grid gap-4 rounded-lg border border-border bg-background p-6 sm:grid-cols-2"
              onSubmit={(event) => {
                event.preventDefault();
                save.mutate(form);
              }}
            >
              <div>
                <Label htmlFor="client-name">Contact name</Label>
                <Input
                  id="client-name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  required
                />
              </div>
              <div>
                <Label htmlFor="client-email">Email</Label>
                <Input
                  id="client-email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="client-company">Organization</Label>
                <Input
                  id="client-company"
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="client-industry">Industry</Label>
                <Input
                  id="client-industry"
                  value={form.industry}
                  onChange={(e) => setForm({ ...form, industry: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="client-jurisdictions">Jurisdictions</Label>
                <Input
                  id="client-jurisdictions"
                  value={form.jurisdictions}
                  onChange={(e) => setForm({ ...form, jurisdictions: e.target.value })}
                />
              </div>
              <div>
                <Label htmlFor="client-status">Status</Label>
                <Select
                  value={form.status}
                  onValueChange={(value) => setForm({ ...form, status: value })}
                >
                  <SelectTrigger id="client-status">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="prospect">Prospect</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="closed">Closed</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="sm:col-span-2">
                <Label htmlFor="client-notes">Notes</Label>
                <Textarea
                  id="client-notes"
                  rows={3}
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                />
              </div>
              <div className="sm:col-span-2">
                <Button type="submit" disabled={save.isPending}>
                  {save.isPending ? "Saving…" : "Save client"}
                </Button>
              </div>
            </form>
          )}

          {(suggestions.data?.suggestions.length ?? 0) > 0 && (
            <div className="mt-6 rounded-lg border border-border bg-background p-6">
              <h2 className="flex items-center gap-2 font-display text-lg font-semibold text-foreground">
                <Sparkles className="h-4 w-4 text-accent" /> Suggested from site activity
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                People who contacted you or completed an assessment but are not yet a client.
              </p>
              <ul className="mt-4 divide-y divide-border">
                {suggestions.data?.suggestions.map((suggestion) => (
                  <li
                    key={`${suggestion.email}-${suggestion.company}`}
                    className="flex flex-wrap items-center justify-between gap-3 py-3"
                  >
                    <div>
                      <p className="text-sm font-medium text-foreground">{suggestion.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {[suggestion.email, suggestion.company, suggestion.reason]
                          .filter(Boolean)
                          .join(" · ")}
                      </p>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => addSuggestion(suggestion)}
                      disabled={save.isPending}
                    >
                      Add as client
                    </Button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="relative mt-6">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search clients by name, email, organization"
              className="bg-background pl-9"
              aria-label="Search clients"
            />
          </div>

          <div className="mt-4 overflow-hidden rounded-lg border border-border bg-background">
            {clients.isLoading ? (
              <p className="p-8 text-sm text-muted-foreground">Loading clients…</p>
            ) : filtered.length === 0 ? (
              <p className="p-8 text-sm text-muted-foreground">
                No client profiles yet. Add one above, or pull one in from site activity.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-muted/60 text-xs uppercase tracking-wide text-muted-foreground">
                    <tr>
                      <th className="px-4 py-3 font-semibold">Client</th>
                      <th className="px-4 py-3 font-semibold">Organization</th>
                      <th className="px-4 py-3 font-semibold">Email</th>
                      <th className="px-4 py-3 font-semibold">Industry</th>
                      <th className="px-4 py-3 font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((row) => (
                      <tr key={row.id} className="border-t border-border hover:bg-muted/40">
                        <td className="px-4 py-3 font-medium text-foreground">
                          <Link to="/clients/$id" params={{ id: row.id }} className="hover:underline">
                            {row.name}
                          </Link>
                        </td>
                        <td className="px-4 py-3 text-muted-foreground">{row.company || "—"}</td>
                        <td className="px-4 py-3 text-muted-foreground">{row.email || "—"}</td>
                        <td className="px-4 py-3 text-muted-foreground">{row.industry || "—"}</td>
                        <td className="px-4 py-3 capitalize text-muted-foreground">{row.status}</td>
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
