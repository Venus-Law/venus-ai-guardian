import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Copy, Download, FileText, Loader2, Square } from "lucide-react";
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
import {
  dataTypeOptions,
  orgSizes,
  policyDocTypes,
  policyStandards,
  riskPostures,
} from "@/lib/policy-drafter";
import { breadcrumbScript } from "@/lib/breadcrumbs";
import { ToolPrivacyNotice } from "@/components/ToolPrivacyNotice";

export const Route = createFileRoute("/policy-generator")({
  head: () => ({
    meta: [
      { title: "AI & Privacy Policy Builder | Venus AI" },
      {
        name: "description",
        content:
          "Generate a first-draft AI governance or data privacy policy from your own inputs and the standards you need to meet — NIST AI RMF, ISO 42001, EU AI Act, GDPR, US state privacy laws and more.",
      },
      { property: "og:title", content: "AI & Privacy Policy Builder | Venus AI" },
      {
        property: "og:description",
        content:
          "Answer a short set of questions and get a structured policy draft aligned to the standards you select, ready for internal and legal review.",
      },
      { property: "og:type", content: "website" },
       { property: "og:url", content: "https://www.venusaipros.com/policy-generator" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
     links: [{ rel: "canonical", href: "https://www.venusaipros.com/policy-generator" }],
    scripts: [breadcrumbScript([{ name: "AI Tools", path: "/ai-tools" }, { name: "Policy Builder", path: "/policy-generator" }])],
  }),
  component: PolicyGeneratorPage,
});

function PolicyGeneratorPage() {
  const [docType, setDocType] = useState(policyDocTypes[0]!.label);
  const [organization, setOrganization] = useState("");
  const [industry, setIndustry] = useState("");
  const [jurisdictions, setJurisdictions] = useState("");
  const [orgSize, setOrgSize] = useState(orgSizes[1]!);
  const [riskPosture, setRiskPosture] = useState(riskPostures[1]!);
  const [standards, setStandards] = useState<string[]>([
    "NIST AI Risk Management Framework (AI RMF 1.0)",
  ]);
  const [dataTypes, setDataTypes] = useState<string[]>([]);
  const [aiUseCases, setAiUseCases] = useState("");
  const [notes, setNotes] = useState("");

  const { text, isStreaming, error, run, stop } = useAiStream("/api/policy-draft");

  const toggle = (list: string[], setList: (value: string[]) => void, value: string) =>
    setList(list.includes(value) ? list.filter((item) => item !== value) : [...list, value]);

  const generate = () => {
    void run({
      docType,
      organization,
      industry,
      jurisdictions,
      orgSize,
      riskPosture,
      standards,
      dataTypes,
      aiUseCases,
      notes,
    });
  };

  const download = () => {
    const blob = new Blob([text], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${docType.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-draft.md`;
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
              Policy Builder
            </p>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight text-primary-foreground sm:text-5xl">
              A structured policy draft, built from your facts and your standards.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/80">
              Tell us the document you need, where you operate, and which frameworks you have to
              satisfy. You get a sectioned draft with the open decisions flagged — a starting point
              for counsel, not a substitute for it.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)] lg:px-8">
          <div className="space-y-6 rounded-lg border border-border bg-card p-6">
             <ToolPrivacyNotice stored={false} />
            <div className="space-y-2">
              <Label>Document type</Label>
              <Select value={docType} onValueChange={setDocType}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {policyDocTypes.map((type) => (
                    <SelectItem key={type.id} value={type.label}>
                      {type.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="text-xs text-muted-foreground">
                {policyDocTypes.find((type) => type.label === docType)?.description}
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="organization">Organization</Label>
                <Input
                  id="organization"
                  value={organization}
                  onChange={(event) => setOrganization(event.target.value)}
                  placeholder="Acme Health, Inc."
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="industry">Industry</Label>
                <Input
                  id="industry"
                  value={industry}
                  onChange={(event) => setIndustry(event.target.value)}
                  placeholder="Digital health"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="jurisdictions">Jurisdictions</Label>
              <Input
                id="jurisdictions"
                value={jurisdictions}
                onChange={(event) => setJurisdictions(event.target.value)}
                placeholder="US (CA, CO, TX), EU, UK"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>Size</Label>
                <Select value={orgSize} onValueChange={setOrgSize}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {orgSizes.map((size) => (
                      <SelectItem key={size} value={size}>
                        {size}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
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
            </div>

            <fieldset className="space-y-3">
              <legend className="text-sm font-medium">Standards to align with</legend>
              <div className="grid max-h-56 gap-2 overflow-y-auto pr-1">
                {policyStandards.map((standard) => (
                  <label key={standard} className="flex items-start gap-2 text-sm">
                    <Checkbox
                      checked={standards.includes(standard)}
                      onCheckedChange={() => toggle(standards, setStandards, standard)}
                    />
                    <span className="leading-snug text-muted-foreground">{standard}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset className="space-y-3">
              <legend className="text-sm font-medium">Sensitive data involved</legend>
              <div className="grid gap-2">
                {dataTypeOptions.map((type) => (
                  <label key={type} className="flex items-start gap-2 text-sm">
                    <Checkbox
                      checked={dataTypes.includes(type)}
                      onCheckedChange={() => toggle(dataTypes, setDataTypes, type)}
                    />
                    <span className="leading-snug text-muted-foreground">{type}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="space-y-2">
              <Label htmlFor="use-cases">AI use cases in scope</Label>
              <Textarea
                id="use-cases"
                rows={3}
                value={aiUseCases}
                onChange={(event) => setAiUseCases(event.target.value)}
                placeholder="Customer support copilot, resume screening, marketing copy generation…"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">Anything else we should reflect?</Label>
              <Textarea
                id="notes"
                rows={3}
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
                placeholder="Existing policies, board expectations, customer commitments…"
              />
            </div>

            <div className="flex gap-3">
              <Button onClick={generate} disabled={isStreaming} className="flex-1">
                {isStreaming ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Drafting…
                  </>
                ) : (
                  <>
                    <FileText className="mr-2 h-4 w-4" /> Generate draft
                  </>
                )}
              </Button>
              {isStreaming && (
                <Button variant="outline" onClick={stop}>
                  <Square className="h-4 w-4" />
                </Button>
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
                <FileText className="h-10 w-10 text-muted-foreground/40" />
                <p className="mt-4 max-w-sm text-sm text-muted-foreground">
                  Your draft will appear here. Every company-specific decision is flagged so you can
                  see exactly what still needs a human answer.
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

      <Footer />
    </div>
  );
}
