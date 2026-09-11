import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ClipboardCheck, Copy, Download, History, Loader2, X } from "lucide-react";
import { toast } from "sonner";

import { MarkdownView } from "@/components/MarkdownView";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAiStream } from "@/lib/use-ai-stream";
import { saveRiskAssessment } from "@/lib/risk-assessments.functions";
import { savePortalAssessment } from "@/lib/portal.functions";
import {
  riskQuestions,
  riskSections,
  scoreAssessment,
  type RiskAnswers,
} from "@/lib/risk-assessment";

const steps = [...riskSections];

const SUGGESTED_JURISDICTIONS = [
  "US",
  "EU",
  "UK",
  "Canada",
  "APAC",
  "LATAM",
  "Africa & Middle East",
];

type JurisdictionTagInputProps = {
  id: string;
  value: string[];
  onChange: (value: string[]) => void;
};

function JurisdictionTagInput({ id, value, onChange }: JurisdictionTagInputProps) {
  const [draft, setDraft] = useState("");

  const add = (raw: string) => {
    const tag = raw.trim();
    if (!tag) return;
    if (value.some((existing) => existing.toLowerCase() === tag.toLowerCase())) return;
    onChange([...value, tag]);
    setDraft("");
  };

  const remove = (tag: string) => {
    onChange(value.filter((existing) => existing !== tag));
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Enter" || event.key === ",") {
      event.preventDefault();
      add(draft);
    } else if (event.key === "Backspace" && !draft && value.length > 0) {
      const last = value[value.length - 1];
      if (last) remove(last);
    }
  };

  const suggestions = SUGGESTED_JURISDICTIONS.filter(
    (suggestion) => !value.some((existing) => existing.toLowerCase() === suggestion.toLowerCase()),
  );

  return (
    <div className="space-y-3">
      <div
        id={id}
        className="flex min-h-10 flex-wrap items-center gap-2 rounded-md border border-border bg-background px-3 py-2 text-sm focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-1"
      >
        {value.map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary"
          >
            {tag}
            <button
              type="button"
              onClick={() => remove(tag)}
              className="inline-flex items-center rounded-full p-0.5 hover:bg-primary/20"
              aria-label={`Remove ${tag}`}
            >
              <X className="h-3 w-3" />
            </button>
          </span>
        ))}
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={onKeyDown}
          onBlur={() => add(draft)}
          placeholder={value.length === 0 ? "Add a jurisdiction and press Enter" : ""}
          className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
        />
      </div>
      {suggestions.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {suggestions.map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              onClick={() => add(suggestion)}
              className="rounded-full border border-border px-2.5 py-1 text-xs text-muted-foreground transition-colors hover:border-primary hover:text-primary"
            >
              + {suggestion}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function AiProgramAssessment({
  idPrefix = "assessment",
  showHistoryLink = true,
  portal = false,
}: {
  idPrefix?: string;
  showHistoryLink?: boolean;
  /** Portal mode ties the saved report to the signed-in account. */
  portal?: boolean;
}) {
  const [step, setStep] = useState(0);
  const [organization, setOrganization] = useState("");
  const [industry, setIndustry] = useState("");
  const [jurisdictions, setJurisdictions] = useState<string[]>([]);
  const [answers, setAnswers] = useState<RiskAnswers>({});

  const { text, isStreaming, error, run } = useAiStream("/api/risk-report");

  const isProfileStep = step === 0;
  const sectionIndex = step - 1;
  const currentSection = steps[sectionIndex];
  const isReportStep = step === steps.length + 1;

  const sectionQuestions = useMemo(
    () => riskQuestions.filter((question) => question.section === currentSection),
    [currentSection],
  );

  const answeredCount = Object.keys(answers).length;
  const score = useMemo(() => scoreAssessment(answers), [answers]);
  const sectionComplete = sectionQuestions.every((question) => answers[question.id]);

  const submit = () => {
    setStep(steps.length + 1);
    void run({ organization, industry, jurisdictions: jurisdictions.join(", "), answers });
  };

  // Archive the run once streaming finishes. Saving from the client (rather
  // than the streaming endpoint) guarantees the write completes.
  const [saved, setSaved] = useState(false);
  const savedForRef = useRef<string>("");
  useEffect(() => {
    if (!isReportStep || isStreaming || !text || savedForRef.current === text) return;
    savedForRef.current = text;
    setSaved(false);
    (portal ? savePortalAssessment : saveRiskAssessment)({
      data: {
        organization,
        industry,
        jurisdictions: jurisdictions.join(", "),
        answers,
        score,
        report: text,
      },
    })
      .then(() => setSaved(true))
      .catch(() => toast.error("Could not archive this assessment."));
  }, [isReportStep, isStreaming, text, organization, industry, jurisdictions, answers, score, portal]);

  const download = () => {
    const blob = new Blob([text], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "ai-program-assessment.md";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="rounded-lg border border-border bg-card p-6 text-card-foreground sm:p-8">
      {isProfileStep && (
        <div className="space-y-6">
          <div>
            <h3 className="font-display text-2xl font-semibold tracking-tight">
              A little context first
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Optional, but it makes the report meaningfully sharper.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor={`${idPrefix}-org`}>Organization</Label>
              <Input
                id={`${idPrefix}-org`}
                value={organization}
                onChange={(event) => setOrganization(event.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor={`${idPrefix}-ind`}>Industry</Label>
              <Input
                id={`${idPrefix}-ind`}
                value={industry}
                onChange={(event) => setIndustry(event.target.value)}
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor={`${idPrefix}-jur`}>Jurisdictions</Label>
            <JurisdictionTagInput
              id={`${idPrefix}-jur`}
              value={jurisdictions}
              onChange={setJurisdictions}
            />
          </div>
        </div>
      )}

      {!isProfileStep && !isReportStep && (
        <div className="space-y-8">
          <div>
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
              Section {sectionIndex + 1} of {steps.length}
            </p>
            <h3 className="mt-2 font-display text-2xl font-semibold tracking-tight">
              {currentSection}
            </h3>
          </div>

          {sectionQuestions.map((question) => (
            <fieldset key={question.id} className="space-y-3">
              <legend className="font-medium">{question.question}</legend>
              {question.help && <p className="text-sm text-muted-foreground">{question.help}</p>}
              <div className="grid gap-2">
                {question.options.map((option) => {
                  const checked = answers[question.id] === option.value;
                  return (
                    <label
                      key={option.value}
                      className={`flex cursor-pointer items-start gap-3 rounded-md border p-3 text-sm transition-colors ${
                        checked ? "border-primary bg-primary/5" : "border-border hover:border-primary/40"
                      }`}
                    >
                      <input
                        type="radio"
                        name={`${idPrefix}-${question.id}`}
                        className="mt-1 accent-[var(--primary)]"
                        checked={checked}
                        onChange={() =>
                          setAnswers((current) => ({ ...current, [question.id]: option.value }))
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
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="rounded-md border border-border p-4">
              <p className="text-xs uppercase tracking-wider text-muted-foreground">Risk tier</p>
              <p className="mt-1 font-display text-2xl font-semibold">{score.tier}</p>
            </div>
            <div className="rounded-md border border-border p-4">
              <p className="text-xs uppercase tracking-wider text-muted-foreground">Risk score</p>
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
                {answeredCount}/{riskQuestions.length}
              </p>
            </div>
          </div>

          <div className="space-y-3">
            {score.sections.map((section) => (
              <div key={section.section}>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium">{section.section}</span>
                  <span className="text-muted-foreground">{section.percent}% risk</span>
                </div>
                <div className="mt-1 h-2 rounded-full bg-muted">
                  <div
                    className="h-2 rounded-full bg-primary"
                    style={{ width: `${section.percent}%` }}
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
              <Loader2 className="h-4 w-4 animate-spin" /> Writing your report…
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
                    toast.success("Report copied to clipboard");
                  }}
                >
                  <Copy className="mr-2 h-4 w-4" /> Copy
                </Button>
                <Button variant="outline" size="sm" onClick={download}>
                  <Download className="mr-2 h-4 w-4" /> Download .md
                </Button>
                {showHistoryLink && (
                  <Button variant="outline" size="sm" asChild>
                    <Link to="/risk-assessment-history">
                      <History className="mr-2 h-4 w-4" /> Past assessments
                    </Link>
                  </Button>
                )}
              </div>
              {saved && (
                <p className="mb-6 text-xs text-muted-foreground">
                  This assessment has been saved to your internal results archive.
                </p>
              )}
              <MarkdownView text={text} />
               <div className="mt-8 border-t border-border pt-6">
                 <p className="font-display text-lg font-semibold text-foreground">Ready to turn the findings into action?</p>
                 <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                   A founder can help prioritize the first pilot, controls, and measures that fit your organization.
                 </p>
                 <Button asChild className="mt-4">
                   <Link to="/" hash="contact">Talk With a Founder <ArrowRight className="ml-2 h-4 w-4" /></Link>
                 </Button>
               </div>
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
            disabled={!isProfileStep && !sectionComplete}
          >
            Continue <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        )}

        {step === steps.length && (
          <Button onClick={submit} disabled={!sectionComplete}>
            <ClipboardCheck className="mr-2 h-4 w-4" /> Generate risk report
          </Button>
        )}

        {isReportStep && !isStreaming && (
          <Button variant="outline" onClick={submit}>
            Regenerate report
          </Button>
        )}
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-2 text-xs">
        {["Your organization", ...steps, "Report"].map((label, index) => (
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
  );
}
