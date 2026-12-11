import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Copy,
  Download,
  FileText,
  Library,
  Loader2,
  ScrollText,
  Square,
} from "lucide-react";
import { toast } from "sonner";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MarkdownView } from "@/components/MarkdownView";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAiStream } from "@/lib/use-ai-stream";
import { breadcrumbScript } from "@/lib/breadcrumbs";
import { ToolPrivacyNotice } from "@/components/ToolPrivacyNotice";
import {
  clausesFor,
  draftDocTypes,
  draftStandards,
  precedentsFor,
  reviewerRoles,
  riskPostures,
} from "@/lib/drafting";

export const Route = createFileRoute("/drafting-assistant")({
  head: () => ({
    meta: [
      { title: "Contract Builder | Venus AI" },
      {
        name: "description",
        content:
           "Turn an intake brief into a structured first draft of contracts, policies, and governance documents for qualified human review.",
      },
      { property: "og:title", content: "Contract Builder | Venus AI" },
      {
        property: "og:description",
        content:
           "Capture the intake brief, choose a baseline, assemble clause positions, and get a risk-flagged first draft for qualified review.",
      },
      { property: "og:type", content: "website" },
       { property: "og:url", content: "https://www.venusaipros.com/drafting-assistant" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
     links: [{ rel: "canonical", href: "https://www.venusaipros.com/drafting-assistant" }],
    scripts: [
      breadcrumbScript([
        { name: "AI Tools", path: "/tools" },
        { name: "Contract Builder", path: "/drafting-assistant" },
      ]),
    ],
  }),
  component: DraftingAssistantPage,
});

const steps = [
  { id: 1, label: "Intake brief capture", icon: FileText },
  { id: 2, label: "Precedent selection", icon: Library },
  { id: 3, label: "Clause assembly", icon: ScrollText },
] as const;

function DraftingAssistantPage() {
  const [step, setStep] = useState(1);
  const [docTypeId, setDocTypeId] = useState(draftDocTypes[0]!.id);
  const [matterName, setMatterName] = useState("");
  const [parties, setParties] = useState("");
  const [counterpartyRole, setCounterpartyRole] = useState("");
  const [jurisdictions, setJurisdictions] = useState("");
  const [riskPosture, setRiskPosture] = useState<string>(riskPostures[1]);
  const [commercialTerms, setCommercialTerms] = useState("");
  const [dataAndAi, setDataAndAi] = useState("");
  const [constraints, setConstraints] = useState("");
  const [standards, setStandards] = useState<string[]>([]);
  const [reviewer, setReviewer] = useState(reviewerRoles[0]!);
  const [selectedPrecedents, setSelectedPrecedents] = useState<string[]>([]);
  const [selectedClauses, setSelectedClauses] = useState<string[]>([]);
  const [fallbackClauses, setFallbackClauses] = useState<string[]>([]);

  const docType = draftDocTypes.find((type) => type.id === docTypeId)!;
  const precedents = useMemo(() => precedentsFor(docTypeId), [docTypeId]);
  const clauses = useMemo(() => clausesFor(docTypeId), [docTypeId]);

  const { text, isStreaming, error, run, stop } = useAiStream("/api/drafting-draft");

  const toggle = (list: string[], setList: (value: string[]) => void, value: string) =>
    setList(list.includes(value) ? list.filter((item) => item !== value) : [...list, value]);

  const changeDocType = (id: string) => {
    setDocTypeId(id);
    setSelectedPrecedents([]);
    setSelectedClauses(clausesFor(id).map((clause) => clause.id));
    setFallbackClauses([]);
  };

  // Default all applicable clause standards on first render for the initial doc type.
  useMemo(() => {
    if (selectedClauses.length === 0 && fallbackClauses.length === 0) {
      setSelectedClauses(clausesFor(docTypeId).map((clause) => clause.id));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const generate = () => {
    void run({
      docType: docType.label,
      matterName,
      parties,
      counterpartyRole,
      jurisdictions,
      riskPosture,
      commercialTerms,
      dataAndAi,
      constraints,
      standards,
      reviewer,
      precedents: precedents
        .filter((precedent) => selectedPrecedents.includes(precedent.id))
        .map(({ name, jurisdiction, posture, description }) => ({
          name,
          jurisdiction,
          posture,
          description,
        })),
      clauses: clauses
        .filter((clause) => selectedClauses.includes(clause.id))
        .map(({ id, label, standard, fallback }) => ({
          label,
          standard,
          fallback,
          useFallback: fallbackClauses.includes(id),
        })),
    });
  };

  const download = () => {
    const blob = new Blob([text], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${docType.label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-first-draft.md`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="bg-primary">
        <div className="mx-auto max-w-7xl px-4 pb-20 pt-20 sm:px-6 sm:pb-24 sm:pt-28 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-primary-foreground/70">
              Contract Builder
            </p>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight text-primary-foreground sm:text-5xl">
              From intake brief to a defensible first draft.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/80">
              Capture the matter facts, select a vetted precedent baseline, and assemble
              pre-approved clause positions. Every draft comes back risk-flagged. Drafts are not sent to anyone
              for review — they must be reviewed by your own qualified attorney before use. A starting point, not a
              finished product.
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-border bg-secondary/30">
        <div className="mx-auto flex max-w-7xl flex-wrap gap-4 px-4 py-6 sm:px-6 lg:px-8">
          {steps.map((item) => {
            const Icon = item.icon;
            const active = step === item.id;
            const done = step > item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setStep(item.id)}
                aria-current={active ? "step" : undefined}
                className={`inline-flex items-center gap-2 rounded-md border px-4 py-2 text-sm font-semibold transition-colors ${
                  active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-card text-muted-foreground hover:border-primary hover:text-primary"
                }`}
              >
                {done ? <CheckCircle2 className="h-4 w-4" /> : <Icon className="h-4 w-4" />}
                {item.id}. {item.label}
              </button>
            );
          })}
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,460px)_minmax(0,1fr)] lg:px-8">
           <div className="lg:col-span-2"><ToolPrivacyNotice stored={false} /></div>
          <div className="space-y-6 rounded-lg border border-border bg-card p-6">
            {step === 1 && (
              <>
                <div className="space-y-2">
                  <Label>Document type</Label>
                  <Select value={docTypeId} onValueChange={changeDocType}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {draftDocTypes.map((type) => (
                        <SelectItem key={type.id} value={type.id}>
                          {type.category} · {type.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <p className="text-sm text-muted-foreground">{docType.description}</p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="matter">Matter name</Label>
                  <Input
                    id="matter"
                    value={matterName}
                    onChange={(event) => setMatterName(event.target.value)}
                    placeholder="Acme — vendor onboarding 2026"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="parties">Parties</Label>
                  <Input
                    id="parties"
                    value={parties}
                    onChange={(event) => setParties(event.target.value)}
                    placeholder="Acme Health, Inc. and Northwind AI, LLC"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="role">Our client's role</Label>
                  <Input
                    id="role"
                    value={counterpartyRole}
                    onChange={(event) => setCounterpartyRole(event.target.value)}
                    placeholder="Customer buying an AI vendor's platform"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="jurisdictions">Governing law & jurisdictions</Label>
                  <Input
                    id="jurisdictions"
                    value={jurisdictions}
                    onChange={(event) => setJurisdictions(event.target.value)}
                    placeholder="Delaware law; users in the US, UK, and EU"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Risk posture</Label>
                  <Select value={riskPosture} onValueChange={setRiskPosture}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {riskPostures.map((posture) => (
                        <SelectItem key={posture} value={posture}>
                          {posture}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="commercial">Commercial terms & deal facts</Label>
                  <Textarea
                    id="commercial"
                    rows={3}
                    value={commercialTerms}
                    onChange={(event) => setCommercialTerms(event.target.value)}
                    placeholder="3-year term, $480k ACV, annual prepay, 99.9% uptime commitment…"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="data-ai">Data & AI in scope</Label>
                  <Textarea
                    id="data-ai"
                    rows={3}
                    value={dataAndAi}
                    onChange={(event) => setDataAndAi(event.target.value)}
                    placeholder="Patient records, EU employee data, an LLM-based triage assistant…"
                  />
                </div>

                <div className="space-y-3">
                  <Label>Standards to align with</Label>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {draftStandards.map((standard) => (
                      <label key={standard} className="flex items-start gap-2 text-sm">
                        <Checkbox
                          checked={standards.includes(standard)}
                          onCheckedChange={() => toggle(standards, setStandards, standard)}
                        />
                        <span className="leading-snug text-muted-foreground">{standard}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="constraints">Constraints & known objections</Label>
                  <Textarea
                    id="constraints"
                    rows={3}
                    value={constraints}
                    onChange={(event) => setConstraints(event.target.value)}
                    placeholder="Counterparty refuses uncapped IP indemnity; board requires no model training…"
                  />
                </div>

                <div className="space-y-2">
                  <Label>Route the draft to</Label>
                  <Select value={reviewer} onValueChange={setReviewer}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {reviewerRoles.map((role) => (
                        <SelectItem key={role} value={role}>
                          {role}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <div>
                  <h2 className="font-display text-xl font-semibold text-foreground">
                    Precedent library
                  </h2>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Vetted baselines matched to {docType.label}. Select the closest approved
                    template — the draft is built from it rather than from a blank page.
                  </p>
                </div>
                <div className="space-y-3">
                  {precedents.length === 0 && (
                    <p className="rounded-md border border-dashed border-border p-4 text-sm text-muted-foreground">
                      No library precedent maps to this document type yet. The draft will be built
                      from neutral market-standard structure and flagged as unbaselined.
                    </p>
                  )}
                  {precedents.map((precedent) => (
                    <label
                      key={precedent.id}
                      className={`flex cursor-pointer gap-3 rounded-md border p-4 transition-colors ${
                        selectedPrecedents.includes(precedent.id)
                          ? "border-primary bg-secondary/40"
                          : "border-border hover:border-primary/50"
                      }`}
                    >
                      <Checkbox
                        checked={selectedPrecedents.includes(precedent.id)}
                        onCheckedChange={() =>
                          toggle(selectedPrecedents, setSelectedPrecedents, precedent.id)
                        }
                      />
                      <span className="space-y-1">
                        <span className="block text-sm font-semibold text-foreground">
                          {precedent.name}
                        </span>
                        <span className="block text-xs uppercase tracking-wide text-muted-foreground">
                          {precedent.jurisdiction} · {precedent.posture}
                        </span>
                        <span className="block text-sm leading-relaxed text-muted-foreground">
                          {precedent.description}
                        </span>
                      </span>
                    </label>
                  ))}
                </div>
              </>
            )}

            {step === 3 && (
              <>
                <div>
                  <h2 className="font-display text-xl font-semibold text-foreground">
                    Clause assembly
                  </h2>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Include the clause positions this document needs. Switch any clause to the
                     approved fallback position where the counterparty has pushed back.
                  </p>
                </div>
                <div className="space-y-3">
                  {clauses.map((clause) => {
                    const included = selectedClauses.includes(clause.id);
                    const usingFallback = fallbackClauses.includes(clause.id);
                    return (
                      <div
                        key={clause.id}
                        className={`rounded-md border p-4 transition-colors ${
                          included ? "border-primary bg-secondary/40" : "border-border"
                        }`}
                      >
                        <label className="flex cursor-pointer gap-3">
                          <Checkbox
                            checked={included}
                            onCheckedChange={() =>
                              toggle(selectedClauses, setSelectedClauses, clause.id)
                            }
                          />
                          <span className="space-y-1">
                            <span className="block text-sm font-semibold text-foreground">
                              {clause.label}
                            </span>
                            <span className="block text-sm leading-relaxed text-muted-foreground">
                              <strong className="text-foreground/80">Standard:</strong>{" "}
                              {clause.standard}
                            </span>
                            <span className="block text-sm leading-relaxed text-muted-foreground">
                              <strong className="text-foreground/80">Fallback:</strong>{" "}
                              {clause.fallback}
                            </span>
                          </span>
                        </label>
                        {included && (
                          <label className="mt-3 flex items-center gap-2 pl-7 text-sm text-muted-foreground">
                            <Checkbox
                              checked={usingFallback}
                              onCheckedChange={() =>
                                toggle(fallbackClauses, setFallbackClauses, clause.id)
                              }
                            />
                            Use the fallback position for this clause
                          </label>
                        )}
                      </div>
                    );
                  })}
                </div>
              </>
            )}

            <div className="flex flex-wrap gap-3 border-t border-border pt-6">
              {step > 1 && (
                <Button variant="outline" onClick={() => setStep(step - 1)}>
                  <ArrowLeft className="mr-2 h-4 w-4" /> Back
                </Button>
              )}
              {step < 3 && (
                <Button className="flex-1" onClick={() => setStep(step + 1)}>
                  Continue <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              )}
              {step === 3 && (
                <>
                  <Button onClick={generate} disabled={isStreaming} className="flex-1">
                    {isStreaming ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Assembling draft…
                      </>
                    ) : (
                      <>
                        <FileText className="mr-2 h-4 w-4" /> Generate first draft
                      </>
                    )}
                  </Button>
                  {isStreaming && (
                    <Button variant="outline" onClick={stop}>
                      <Square className="h-4 w-4" />
                    </Button>
                  )}
                </>
              )}
            </div>
          </div>

          <div className="rounded-lg border border-border bg-card p-6 sm:p-8">
            {error && (
              <p className="rounded-md border border-destructive/40 bg-destructive/5 p-4 text-sm text-destructive">
                {error}
              </p>
            )}

            {!text && !error && (
              <div className="flex h-full min-h-[320px] flex-col items-center justify-center text-center">
                <ScrollText className="h-10 w-10 text-muted-foreground/40" />
                <p className="mt-4 max-w-sm text-sm text-muted-foreground">
                  Your first draft will appear here with risk notes inline, a defined-term and
                   cross-reference check, and a routing summary for the qualified reviewer.
                </p>
              </div>
            )}

            {text && (
              <>
                <div className="mb-6 flex flex-wrap gap-3">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      void navigator.clipboard.writeText(text);
                      toast.success("Draft copied to clipboard");
                    }}
                  >
                    <Copy className="mr-2 h-4 w-4" /> Copy
                  </Button>
                  <Button variant="outline" size="sm" onClick={download}>
                    <Download className="mr-2 h-4 w-4" /> Download .md
                  </Button>
                </div>
                <MarkdownView text={text} />
              </>
            )}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-secondary/30 py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm leading-relaxed text-muted-foreground">
            Venus AI LLC provides consulting and technical
             advisory services. Drafts produced here are AI-assisted starting points for qualified
             human review and finalization — they are not finished documents and are not legal advice.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
