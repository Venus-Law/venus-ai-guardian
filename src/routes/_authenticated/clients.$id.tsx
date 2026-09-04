import { useEffect, useMemo, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ArrowLeft, Send, Sparkles, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { getAdminStatus } from "@/lib/admin.functions";
import { deleteClient, getClientActivity, saveClient } from "@/lib/clients.functions";
import {
  deleteProposal,
  draftProposal,
  saveProposal,
  sendProposal,
  setProposalStatus,
} from "@/lib/proposals.functions";
import { feeStructures } from "@/lib/fee-structures";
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

export const Route = createFileRoute("/_authenticated/clients/$id")({
  head: () => ({
    meta: [
      { title: "Client profile | Venus AI Consulting" },
      {
        name: "description",
        content: "Internal Venus AI Consulting client profile with assessments and proposals.",
      },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Client profile | Venus AI Consulting" },
      { property: "og:description", content: "Internal client profile console." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ClientDetailPage,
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

function ClientDetailPage() {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const fetchStatus = useServerFn(getAdminStatus);
  const fetchActivity = useServerFn(getClientActivity);
  const updateClient = useServerFn(saveClient);
  const removeClient = useServerFn(deleteClient);
  const generateDraft = useServerFn(draftProposal);
  const persistProposal = useServerFn(saveProposal);
  const emailProposal = useServerFn(sendProposal);
  const updateStatus = useServerFn(setProposalStatus);
  const removeProposal = useServerFn(deleteProposal);

  const status = useQuery({ queryKey: ["admin-status"], queryFn: () => fetchStatus({}) });
  const isAdmin = status.data?.isAdmin === true;

  const activity = useQuery({
    queryKey: ["client-activity", id],
    queryFn: () => fetchActivity({ data: { id } }),
    enabled: isAdmin,
  });

  const client = activity.data?.client;

  const [profile, setProfile] = useState({
    name: "",
    email: "",
    company: "",
    industry: "",
    jurisdictions: "",
    status: "prospect",
    notes: "",
  });

  useEffect(() => {
    if (!client) return;
    setProfile({
      name: client.name,
      email: client.email,
      company: client.company,
      industry: client.industry,
      jurisdictions: client.jurisdictions,
      status: client.status,
      notes: client.notes,
    });
  }, [client]);

  const [proposalId, setProposalId] = useState<string | null>(null);
  const [title, setTitle] = useState("Consulting proposal");
  const [feeStructure, setFeeStructure] = useState(feeStructures[0]?.name ?? "");
  const [scope, setScope] = useState("");
  const [instructions, setInstructions] = useState("");
  const [body, setBody] = useState("");
  const [coverNote, setCoverNote] = useState("");
  const [recipient, setRecipient] = useState("");

  useEffect(() => {
    if (client && !recipient) setRecipient(client.email);
  }, [client, recipient]);

  const saveProfile = useMutation({
    mutationFn: () => updateClient({ data: { id, ...profile } }),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["client-activity", id] });
      await queryClient.invalidateQueries({ queryKey: ["clients"] });
      toast.success("Profile saved");
    },
    onError: (error: Error) => toast.error(error.message),
  });

  const deleteProfile = useMutation({
    mutationFn: () => removeClient({ data: { id } }),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["clients"] });
      toast.success("Client deleted");
      navigate({ to: "/clients" });
    },
    onError: (error: Error) => toast.error(error.message),
  });

  const draft = useMutation({
    mutationFn: () => generateDraft({ data: { clientId: id, feeStructure, scope, instructions } }),
    onSuccess: (result) => {
      setBody(result.body);
      toast.success("Draft ready — review and edit before sending");
    },
    onError: (error: Error) => toast.error(error.message),
  });

  const storeProposal = useMutation({
    mutationFn: () =>
      persistProposal({
        data: {
          id: proposalId ?? undefined,
          clientId: id,
          title,
          feeStructure,
          scope,
          body,
          recipientEmail: recipient,
        },
      }),
    onSuccess: async (result) => {
      setProposalId(result.id);
      await queryClient.invalidateQueries({ queryKey: ["client-activity", id] });
      await queryClient.invalidateQueries({ queryKey: ["proposals"] });
      toast.success("Proposal saved");
      return result;
    },
    onError: (error: Error) => toast.error(error.message),
  });

  const send = useMutation({
    mutationFn: async () => {
      const saved = await persistProposal({
        data: {
          id: proposalId ?? undefined,
          clientId: id,
          title,
          feeStructure,
          scope,
          body,
          recipientEmail: recipient,
        },
      });
      setProposalId(saved.id);
      return emailProposal({
        data: { id: saved.id, recipientEmail: recipient, message: coverNote },
      });
    },
    onSuccess: async (result) => {
      await queryClient.invalidateQueries({ queryKey: ["client-activity", id] });
      await queryClient.invalidateQueries({ queryKey: ["proposals"] });
      if (result.sent) toast.success(`Proposal sent to ${result.to}`);
      else toast.error("That address has opted out of emails from this site.");
    },
    onError: (error: Error) => toast.error(error.message),
  });

  const markStatus = useMutation({
    mutationFn: (data: { id: string; status: string }) => updateStatus({ data }),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["client-activity", id] });
      await queryClient.invalidateQueries({ queryKey: ["proposals"] });
    },
    onError: (error: Error) => toast.error(error.message),
  });

  const discard = useMutation({
    mutationFn: (proposal: string) => removeProposal({ data: { id: proposal } }),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["client-activity", id] });
      await queryClient.invalidateQueries({ queryKey: ["proposals"] });
      toast.success("Proposal deleted");
    },
    onError: (error: Error) => toast.error(error.message),
  });

  const latestAssessment = useMemo(() => activity.data?.assessments?.[0], [activity.data]);

  return (
    <AdminShell title="Client">
      {status.isLoading ? (
        <p className="text-sm text-muted-foreground">Checking access…</p>
      ) : !isAdmin ? (
        <AccessRestricted />
      ) : activity.isLoading ? (
        <p className="text-sm text-muted-foreground">Loading client…</p>
      ) : !client ? (
        <p className="text-sm text-muted-foreground">This client could not be found.</p>
      ) : (
        <>
          <Link
            to="/clients"
            className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="mr-1 h-4 w-4" /> All clients
          </Link>

          <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground">
                {client.name}
              </h1>
              <p className="mt-1 text-sm text-muted-foreground">
                {[client.company, client.email, client.industry].filter(Boolean).join(" · ") ||
                  "No organization details yet"}
              </p>
            </div>
            <Button
              variant="ghost"
              className="text-destructive"
              onClick={() => {
                if (confirm("Delete this client and all of its proposals?")) deleteProfile.mutate();
              }}
            >
              <Trash2 className="mr-2 h-4 w-4" /> Delete client
            </Button>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-3">
            <section className="rounded-lg border border-border bg-background p-6 lg:col-span-1">
              <h2 className="font-display text-lg font-semibold text-foreground">Profile</h2>
              <form
                className="mt-4 space-y-3"
                onSubmit={(event) => {
                  event.preventDefault();
                  saveProfile.mutate();
                }}
              >
                <div>
                  <Label htmlFor="p-name">Contact name</Label>
                  <Input
                    id="p-name"
                    value={profile.name}
                    onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="p-email">Email</Label>
                  <Input
                    id="p-email"
                    type="email"
                    value={profile.email}
                    onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="p-company">Organization</Label>
                  <Input
                    id="p-company"
                    value={profile.company}
                    onChange={(e) => setProfile({ ...profile, company: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="p-industry">Industry</Label>
                  <Input
                    id="p-industry"
                    value={profile.industry}
                    onChange={(e) => setProfile({ ...profile, industry: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="p-juris">Jurisdictions</Label>
                  <Input
                    id="p-juris"
                    value={profile.jurisdictions}
                    onChange={(e) => setProfile({ ...profile, jurisdictions: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="p-status">Status</Label>
                  <Select
                    value={profile.status}
                    onValueChange={(value) => setProfile({ ...profile, status: value })}
                  >
                    <SelectTrigger id="p-status">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="prospect">Prospect</SelectItem>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="closed">Closed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="p-notes">Notes</Label>
                  <Textarea
                    id="p-notes"
                    rows={4}
                    value={profile.notes}
                    onChange={(e) => setProfile({ ...profile, notes: e.target.value })}
                  />
                </div>
                <Button type="submit" disabled={saveProfile.isPending}>
                  {saveProfile.isPending ? "Saving…" : "Save profile"}
                </Button>
              </form>
            </section>

            <div className="space-y-6 lg:col-span-2">
              <section className="rounded-lg border border-border bg-background p-6">
                <h2 className="font-display text-lg font-semibold text-foreground">
                  Assessment reports
                </h2>
                {activity.data?.assessments.length === 0 ? (
                  <p className="mt-2 text-sm text-muted-foreground">
                    No AI Program Assessment on file for this organization yet.
                  </p>
                ) : (
                  <ul className="mt-4 space-y-4">
                    {activity.data?.assessments.map((row) => (
                      <li key={row.id} className="rounded-md border border-border p-4">
                        <p className="text-sm font-medium text-foreground">
                          {row.risk_tier} risk · {row.risk_percent}%
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {[row.industry, row.jurisdictions].filter(Boolean).join(" · ")} ·{" "}
                          {formatDate(row.created_at)}
                        </p>
                        <details className="mt-2">
                          <summary className="cursor-pointer text-sm text-muted-foreground">
                            Read report
                          </summary>
                          <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-foreground">
                            {row.report}
                          </p>
                        </details>
                      </li>
                    ))}
                  </ul>
                )}
              </section>

              <section className="rounded-lg border border-border bg-background p-6">
                <h2 className="font-display text-lg font-semibold text-foreground">Inquiries</h2>
                {activity.data?.inquiries.length === 0 ? (
                  <p className="mt-2 text-sm text-muted-foreground">
                    No contact form inquiries matched this client.
                  </p>
                ) : (
                  <ul className="mt-4 space-y-3">
                    {activity.data?.inquiries.map((row) => (
                      <li key={row.id} className="rounded-md border border-border p-4">
                        <p className="text-xs text-muted-foreground">
                          {row.practice_area} · {formatDate(row.created_at)}
                        </p>
                        <p className="mt-1 whitespace-pre-wrap text-sm text-foreground">
                          {row.message}
                        </p>
                      </li>
                    ))}
                  </ul>
                )}
              </section>

              <section className="rounded-lg border border-border bg-background p-6">
                <h2 className="font-display text-lg font-semibold text-foreground">
                  New consulting proposal
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {latestAssessment
                    ? `The draft will use their ${latestAssessment.risk_tier.toLowerCase()} risk assessment.`
                    : "Add scope notes below to shape the draft."}
                </p>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="pr-title">Proposal title</Label>
                    <Input
                      id="pr-title"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="pr-fee">Fee structure</Label>
                    <Select value={feeStructure} onValueChange={setFeeStructure}>
                      <SelectTrigger id="pr-fee">
                        <SelectValue placeholder="Choose a fee structure" />
                      </SelectTrigger>
                      <SelectContent>
                        {feeStructures.map((fee) => (
                          <SelectItem key={fee.slug} value={fee.name}>
                            {fee.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="sm:col-span-2">
                    <Label htmlFor="pr-scope">Scope</Label>
                    <Textarea
                      id="pr-scope"
                      rows={3}
                      value={scope}
                      onChange={(e) => setScope(e.target.value)}
                      placeholder="What work would this engagement cover?"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <Label htmlFor="pr-instructions">Drafting notes (optional)</Label>
                    <Textarea
                      id="pr-instructions"
                      rows={2}
                      value={instructions}
                      onChange={(e) => setInstructions(e.target.value)}
                      placeholder="Tone, timeline, anything to emphasize or avoid"
                    />
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-3">
                  <Button onClick={() => draft.mutate()} disabled={draft.isPending}>
                    <Sparkles className="mr-2 h-4 w-4" />
                    {draft.isPending ? "Drafting…" : "Generate draft"}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => storeProposal.mutate()}
                    disabled={!body || storeProposal.isPending}
                  >
                    Save draft
                  </Button>
                </div>

                <div className="mt-4">
                  <Label htmlFor="pr-body">Proposal</Label>
                  <Textarea
                    id="pr-body"
                    rows={18}
                    value={body}
                    onChange={(e) => setBody(e.target.value)}
                    placeholder="Generate a draft, or write the proposal here."
                    className="font-mono text-xs"
                  />
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div>
                    <Label htmlFor="pr-to">Send to</Label>
                    <Input
                      id="pr-to"
                      type="email"
                      value={recipient}
                      onChange={(e) => setRecipient(e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor="pr-note">Short cover note</Label>
                    <Input
                      id="pr-note"
                      value={coverNote}
                      onChange={(e) => setCoverNote(e.target.value)}
                      placeholder="Thank you for the conversation last week…"
                    />
                  </div>
                </div>

                <Button
                  className="mt-4"
                  onClick={() => send.mutate()}
                  disabled={!body || !recipient || send.isPending}
                >
                  <Send className="mr-2 h-4 w-4" />
                  {send.isPending ? "Sending…" : "Send proposal"}
                </Button>
              </section>

              <section className="rounded-lg border border-border bg-background p-6">
                <h2 className="font-display text-lg font-semibold text-foreground">
                  Proposal history
                </h2>
                {activity.data?.proposals.length === 0 ? (
                  <p className="mt-2 text-sm text-muted-foreground">
                    No proposals for this client yet.
                  </p>
                ) : (
                  <ul className="mt-4 space-y-3">
                    {activity.data?.proposals.map((row) => (
                      <li key={row.id} className="rounded-md border border-border p-4">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <p className="text-sm font-medium text-foreground">{row.title}</p>
                            <p className="text-xs capitalize text-muted-foreground">
                              {row.status}
                              {row.fee_structure ? ` · ${row.fee_structure}` : ""} · created{" "}
                              {formatDate(row.created_at)}
                              {row.sent_at ? ` · sent ${formatDate(row.sent_at)}` : ""}
                            </p>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => {
                                setProposalId(row.id);
                                setTitle(row.title);
                                setFeeStructure(row.fee_structure || feeStructure);
                                setScope(row.scope);
                                setBody(row.body);
                                if (row.recipient_email) setRecipient(row.recipient_email);
                                window.scrollTo({ top: 0, behavior: "smooth" });
                              }}
                            >
                              Open
                            </Button>
                            {row.status === "sent" && (
                              <>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() =>
                                    markStatus.mutate({ id: row.id, status: "accepted" })
                                  }
                                >
                                  Accepted
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() =>
                                    markStatus.mutate({ id: row.id, status: "declined" })
                                  }
                                >
                                  Declined
                                </Button>
                              </>
                            )}
                            <Button
                              size="sm"
                              variant="ghost"
                              className="text-destructive"
                              onClick={() => discard.mutate(row.id)}
                            >
                              Delete
                            </Button>
                          </div>
                        </div>
                        <details className="mt-2">
                          <summary className="cursor-pointer text-sm text-muted-foreground">
                            Read proposal
                          </summary>
                          <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-foreground">
                            {row.body}
                          </p>
                        </details>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            </div>
          </div>
        </>
      )}
    </AdminShell>
  );
}
