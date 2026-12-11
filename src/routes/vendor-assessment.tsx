import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ClipboardCheck, Copy, Download, Loader2 } from "lucide-react";
import { toast } from "sonner";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

import { MarkdownView } from "@/components/MarkdownView";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAiStream } from "@/lib/use-ai-stream";
import {
  scoreVendorAssessment,
  vendorDimensions,
  vendorQuestions,
  type VendorAnswers,
} from "@/lib/vendor-assessment";
import { breadcrumbScript } from "@/lib/breadcrumbs";
import { ToolPrivacyNotice } from "@/components/ToolPrivacyNotice";

export const Route = createFileRoute("/vendor-assessment")({
  head: () => ({
    meta: [
      { title: "AI Vendor Risk Assessment | Venus AI" },
      {
        name: "description",
        content:
          "A guided AI vendor risk assessment that scores an AI vendor across six risk dimensions and returns a structured scorecard, top priority, and contract requirements before approval.",
      },
      { property: "og:title", content: "AI Vendor Risk Assessment | Venus AI" },
      {
        property: "og:description",
        content:
          "Score an AI vendor across data, IP, liability, performance, compliance, and governance — get a risk scorecard, top priority, and contract requirements.",
      },
      { property: "og:type", content: "website" },
       { property: "og:url", content: "https://www.venusaipros.com/vendor-assessment" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
     links: [{ rel: "canonical", href: "https://www.venusaipros.com/vendor-assessment" }],
    scripts: [
      breadcrumbScript([
        { name: "AI Tools", path: "/ai-tools" },
        { name: "Vendor AI Assessment", path: "/vendor-assessment" },
      ]),
    ],
  }),
  component: VendorAssessmentPage,
});

const steps = [...vendorDimensions];

/** Map a risk percentage (0-100) to a semantic bar color. */
function riskBarClass(percent: number) {
  if (percent >= 65) return "bg-destructive";
  if (percent >= 40) return "bg-chart-5";
  if (percent >= 20) return "bg-chart-4";
  return "bg-accent";
}

function riskBadgeClass(tier: "Low" | "Moderate" | "Elevated" | "High") {
  if (tier === "High") return "bg-destructive/10 text-destructive";
  if (tier === "Elevated") return "bg-chart-5/15 text-chart-5";
  if (tier === "Moderate") return "bg-chart-4/15 text-chart-4";
  return "bg-accent/15 text-accent";
}

function VendorAssessmentPage() {
  const [step, setStep] = useState(0);
  const [vendor, setVendor] = useState("");
  const [product, setProduct] = useState("");
  const [useCase, setUseCase] = useState("");
  const [dataTypes, setDataTypes] = useState("");
  const [answers, setAnswers] = useState<VendorAnswers>({});

  const { text, isStreaming, error, run } = useAiStream("/api/vendor-report");

  const isProfileStep = step === 0;
  const dimensionIndex = step - 1;
  const currentDimension = steps[dimensionIndex];
  const isReportStep = step === steps.length + 1;

  const dimensionQuestions = useMemo(
    () => vendorQuestions.filter((question) => question.dimension === currentDimension),
    [currentDimension],
  );

  const answeredCount = Object.keys(answers).length;
  const score = useMemo(() => scoreVendorAssessment(answers), [answers]);
  const dimensionComplete = dimensionQuestions.every((question) => answers[question.id]);

  const submit = () => {
    setStep(steps.length + 1);
    void run({ vendor, product, useCase, dataTypes, answers });
  };

  const download = () => {
    const blob = new Blob([text], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "vendor-ai-assessment.md";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="bg-primary">
        <div className="mx-auto max-w-7xl px-4 pb-16 pt-20 sm:px-6 sm:pb-20 sm:pt-28 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-primary-foreground/70">
              Vendor AI Assessment
            </p>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight text-primary-foreground sm:text-5xl">
              Before you sign with an AI vendor, run it past our assessment.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/80">
              Twelve questions across data security, IP and training rights, liability, performance,
              compliance, and governance. You get a scored risk scorecard by dimension and a written
              report with the top priority and the contract terms to require before approval.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
           <div className="mb-6"><ToolPrivacyNotice stored={false} /></div>
          <div className="rounded-lg border border-border bg-card p-6 sm:p-8">
            {isProfileStep && (
              <div className="space-y-6">
                <div>
                  <h2 className="font-display text-2xl font-semibold tracking-tight">
                    Tell us about the vendor
                  </h2>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Optional, but it makes the report meaningfully sharper.
                  </p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="vendor">Vendor name</Label>
                    <Input
                      id="vendor"
                      value={vendor}
                      onChange={(event) => setVendor(event.target.value)}
                      placeholder="e.g. NeuralDesk AI"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="product">Product / model</Label>
                    <Input
                      id="product"
                      value={product}
                      onChange={(event) => setProduct(event.target.value)}
                      placeholder="e.g. Contract review assistant"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="useCase">Intended use</Label>
                  <Input
                    id="useCase"
                    value={useCase}
                    onChange={(event) => setUseCase(event.target.value)}
                    placeholder="What the tool will do for your team"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dataTypes">Data the tool will touch</Label>
                  <Input
                    id="dataTypes"
                    value={dataTypes}
                    onChange={(event) => setDataTypes(event.target.value)}
                    placeholder="e.g. Client matter files, employee data, public content"
                  />
                </div>
              </div>
            )}

            {!isProfileStep && !isReportStep && (
              <div className="space-y-8">
                <div>
                  <p className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                    Dimension {dimensionIndex + 1} of {steps.length}
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-semibold tracking-tight">
                    {currentDimension}
                  </h2>
                </div>

                {dimensionQuestions.map((question) => (
                  <fieldset key={question.id} className="space-y-3">
                    <legend className="font-medium">{question.question}</legend>
                    {question.help && (
                      <p className="text-sm text-muted-foreground">{question.help}</p>
                    )}
                    <div className="grid gap-2">
                      {question.options.map((option) => {
                        const checked = answers[question.id] === option.value;
                        return (
                          <label
                            key={option.value}
                            className={`flex cursor-pointer items-start gap-3 rounded-md border p-3 text-sm transition-colors ${
                              checked
                                ? "border-primary bg-primary/5"
                                : "border-border hover:border-primary/40"
                            }`}
                          >
                            <input
                              type="radio"
                              name={question.id}
                              className="mt-1 accent-[var(--primary)]"
                              checked={checked}
                              onChange={() =>
                                setAnswers((current) => ({
                                  ...current,
                                  [question.id]: option.value,
                                }))
                              }
                            />
                            <span className="leading-snug">{option.label}</span>
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>
                ))}
              </div>
            )}

            {isReportStep && (
              <div className="space-y-8">
                <div className="flex flex-wrap items-center gap-4">
                  <div className="rounded-md border border-border p-4">
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">
                      Overall risk
                    </p>
                    <p
                      className={`mt-2 inline-flex items-center rounded-full px-3 py-1 text-sm font-semibold ${riskBadgeClass(
                        score.tier,
                      )}`}
                    >
                      {score.tier} risk
                    </p>
                  </div>
                  <div className="rounded-md border border-border p-4">
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">
                      Risk score
                    </p>
                    <p className="mt-1 font-display text-2xl font-semibold">
                      {score.percent}
                      <span className="text-base text-muted-foreground">% of maximum</span>
                    </p>
                  </div>
                  <div className="rounded-md border border-border p-4">
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">
                      Questions answered
                    </p>
                    <p className="mt-1 font-display text-2xl font-semibold">
                      {answeredCount}/{vendorQuestions.length}
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  {score.dimensions.map((dimension) => (
                    <div key={dimension.dimension}>
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium">{dimension.dimension}</span>
                        <span className="text-muted-foreground">{dimension.percent}</span>
                      </div>
                      <div className="mt-1 h-2 rounded-full bg-muted">
                        <div
                          className={`h-2 rounded-full ${riskBarClass(dimension.percent)}`}
                          style={{ width: `${dimension.percent}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {error && (
                  <p className="rounded-md border border-destructive/40 bg-destructive/5 p-4 text-sm text-destructive">
                    {error}
                  </p>
                )}

                {isStreaming && !text && (
                  <p className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Loader2 className="h-4 w-4 animate-spin" /> Writing your assessment…
                  </p>
                )}

                {text && (
                  <div>
                    <div className="mb-6 flex flex-wrap gap-3">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          void navigator.clipboard.writeText(text);
                          toast.success("Assessment copied to clipboard");
                        }}
                      >
                        <Copy className="mr-2 h-4 w-4" /> Copy
                      </Button>
                      <Button variant="outline" size="sm" onClick={download}>
                        <Download className="mr-2 h-4 w-4" /> Download .md
                      </Button>
                    </div>
                    <MarkdownView text={text} />
                  </div>
                )}
              </div>
            )}

            <div className="mt-10 flex items-center justify-between border-t border-border pt-6">
              <Button
                variant="ghost"
                onClick={() => setStep((current) => Math.max(0, current - 1))}
                disabled={step === 0 || isStreaming}
              >
                <ArrowLeft className="mr-2 h-4 w-4" /> Back
              </Button>

              {step <= steps.length - 1 && (
                <Button
                  onClick={() => setStep((current) => current + 1)}
                  disabled={!isProfileStep && !dimensionComplete}
                >
                  Continue <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              )}

              {step === steps.length && (
                <Button onClick={submit} disabled={!dimensionComplete}>
                  <ClipboardCheck className="mr-2 h-4 w-4" /> Generate assessment
                </Button>
              )}

              {isReportStep && !isStreaming && (
                <Button variant="outline" onClick={submit}>
                  Regenerate assessment
                </Button>
              )}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-2 text-xs">
              {["Vendor profile", ...steps, "Report"].map((label, index) => (
                <span
                  key={label}
                  className={`rounded-full border px-3 py-1 ${
                    index === step
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border text-muted-foreground"
                  }`}
                >
                  {label}
                </span>
              ))}
            </div>
          </div>

          <p className="mt-6 text-xs text-muted-foreground">
             This assessment produces general information for planning purposes and is not legal advice. Submitting it
             does not create a consulting engagement.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
