import { useEffect, useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Check, Copy, RotateCcw, SendHorizonal, Sparkles, Library, BookOpen } from "lucide-react";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MarkdownView } from "@/components/MarkdownView";
import {
  PROMPT_GUARDRAILS,
  PROMPT_PRINCIPLES,
  SUITE_ENGAGEMENT_TYPES,
  SUITE_FRAMEWORKS,
  SUITE_TOOLS,
  SUPER_PROMPT_PARTS,
  USE_CASE_CATEGORIES,
  type SuiteTool,
} from "@/lib/prompting-suite";
import { breadcrumbScript } from "@/lib/breadcrumbs";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/prompting-suite")({
  head: () => ({
    meta: [
      { title: "AI Use Case & Prompting Suite | Venus Consultants" },
      {
        name: "description",
        content:
          "Interactive AI tools for contract analysis, risk scoring, and drafting — plus a use case library of 65+ real-world legal prompts and a precision prompting guide.",
      },
      { property: "og:title", content: "AI Use Case & Prompting Suite | Venus Consultants" },
      {
        property: "og:description",
        content:
          "Interactive AI tools for contract analysis, risk scoring, and drafting — plus a use case library of real-world legal prompts and a precision prompting guide.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      breadcrumbScript([
        { name: "AI Tools", path: "/ai-tools" },
        { name: "Tool Directory", path: "/tools" },
        { name: "AI Use Case & Prompting Suite", path: "/prompting-suite" },
      ]),
    ],
  }),
  component: PromptingSuitePage,
});

type TabId = "tools" | "usecases" | "guide";

const TABS: { id: TabId; label: string; icon: typeof Sparkles }[] = [
  { id: "tools", label: "AI Tools", icon: Sparkles },
  { id: "usecases", label: "Use Case Library", icon: Library },
  { id: "guide", label: "Prompt Guide", icon: BookOpen },
];

function PromptingSuitePage() {
  const [activeTab, setActiveTab] = useState<TabId>("tools");
  const [activeToolId, setActiveToolId] = useState(SUITE_TOOLS[0]!.id);
  const [injectedPrompt, setInjectedPrompt] = useState<string | null>(null);

  const activeTool = SUITE_TOOLS.find((tool) => tool.id === activeToolId) ?? SUITE_TOOLS[0]!;

  const handleUsePrompt = (prompt: string) => {
    setActiveToolId("contract");
    setActiveTab("tools");
    setInjectedPrompt(prompt);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="bg-primary">
        <div className="mx-auto max-w-7xl px-4 pb-14 pt-16 sm:px-6 sm:pt-24 lg:px-8">
          <Link
            to="/tools"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary-foreground/70 transition-colors hover:text-primary-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Tool directory
          </Link>
          <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-3xl">
              <p className="font-display text-sm font-semibold uppercase tracking-wider text-primary-foreground/70">
                Interactive Suite
              </p>
              <h1 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight text-primary-foreground sm:text-5xl">
                AI Use Case & Prompting Suite
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/80">
                Seven working tools, a library of real-world legal prompts, and the five principles of precision
                prompting — all in one place.
              </p>
            </div>
            <nav aria-label="Suite sections" className="flex rounded-md border border-primary-foreground/20 p-1">
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  aria-pressed={activeTab === tab.id}
                  className={cn(
                    "flex items-center gap-2 rounded px-4 py-2 text-sm font-medium transition-colors",
                    activeTab === tab.id
                      ? "bg-primary-foreground text-primary"
                      : "text-primary-foreground/80 hover:text-primary-foreground",
                  )}
                >
                  <tab.icon className="h-4 w-4" />
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              ))}
            </nav>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {activeTab === "tools" && (
            <div className="grid gap-8 lg:grid-cols-[240px_1fr_200px]">
              <aside className="lg:border-r lg:border-border lg:pr-6">
                <p className="font-display text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Tools
                </p>
                <div className="mt-4 flex flex-wrap gap-2 lg:flex-col lg:gap-1">
                  {SUITE_TOOLS.map((tool) => (
                    <button
                      key={tool.id}
                      type="button"
                      onClick={() => setActiveToolId(tool.id)}
                      aria-pressed={activeToolId === tool.id}
                      className={cn(
                        "rounded-md px-3 py-2 text-left transition-colors lg:border-l-2 lg:py-2.5",
                        activeToolId === tool.id
                          ? "bg-secondary font-semibold text-foreground lg:border-primary"
                          : "text-muted-foreground hover:bg-secondary/60 hover:text-foreground lg:border-transparent",
                      )}
                    >
                      <span className="flex items-center gap-2 text-sm">
                        <span aria-hidden="true">{tool.icon}</span>
                        {tool.label}
                      </span>
                      <span className="mt-0.5 hidden text-xs text-muted-foreground lg:block">{tool.short}</span>
                    </button>
                  ))}
                </div>
              </aside>

              <ToolPanel key={activeTool.id} tool={activeTool} injectedPrompt={injectedPrompt} onInjected={() => setInjectedPrompt(null)} />

              <aside className="hidden space-y-8 border-l border-border pl-6 lg:block">
                <div>
                  <p className="font-display text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Frameworks
                  </p>
                  <ul className="mt-3 space-y-1 text-sm text-muted-foreground">
                    {SUITE_FRAMEWORKS.map((framework) => (
                      <li key={framework}>{framework}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="font-display text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Engagement Types
                  </p>
                  <ul className="mt-3 space-y-1 text-sm text-muted-foreground">
                    {SUITE_ENGAGEMENT_TYPES.map((type) => (
                      <li key={type}>{type}</li>
                    ))}
                  </ul>
                </div>
                <div className="border-t border-border pt-6">
                  <p className="font-display text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Resources
                  </p>
                  <div className="mt-3 space-y-2">
                    <button
                      type="button"
                      onClick={() => setActiveTab("usecases")}
                      className="block text-sm font-medium text-primary hover:underline"
                    >
                      Use Case Library
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab("guide")}
                      className="block text-sm font-medium text-primary hover:underline"
                    >
                      Prompt Guide
                    </button>
                  </div>
                </div>
              </aside>
            </div>
          )}

          {activeTab === "usecases" && <UseCaseLibrary onUsePrompt={handleUsePrompt} />}
          {activeTab === "guide" && <PromptGuide />}
        </div>
      </section>

      <section className="border-t border-border bg-secondary/30 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm italic text-muted-foreground">
            Use case library and prompting principles adapted from{" "}
            <strong className="not-italic text-foreground">The L Suite</strong> · "Mastering AI Legal Prompts: Best
            Practices & Examples" · August 2025. Panelists: Alex Rindels (GC, Jasper) · Jason Sitomer (GC, TIFIN).{" "}
            <a
              href="https://www.lsuite.co"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-primary hover:underline"
            >
              lsuite.co ↗
            </a>
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}

type HistoryEntry = { user: string; assistant: string };

function ToolPanel({
  tool,
  injectedPrompt,
  onInjected,
}: {
  tool: SuiteTool;
  injectedPrompt: string | null;
  onInjected: () => void;
}) {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const outputRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (injectedPrompt) {
      setInput(injectedPrompt);
      onInjected();
    }
  }, [injectedPrompt, onInjected]);

  useEffect(() => {
    if (outputRef.current) outputRef.current.scrollTop = outputRef.current.scrollHeight;
  }, [output]);

  const run = async () => {
    const message = input.trim();
    if (!message || loading) return;
    setLoading(true);
    setOutput("");
    setError(null);
    setInput("");

    const messages = [
      ...history.flatMap((entry) => [
        { role: "user" as const, content: entry.user },
        { role: "assistant" as const, content: entry.assistant },
      ]),
      { role: "user" as const, content: message },
    ];

    try {
      const response = await fetch("/api/prompting-suite", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ toolId: tool.id, messages }),
      });
      if (!response.ok || !response.body) {
        let text = `Request failed (${response.status})`;
        try {
          const json = (await response.json()) as { error?: string };
          if (json.error) text = json.error;
        } catch {
          /* keep default */
        }
        throw new Error(text);
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let full = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        full += decoder.decode(value, { stream: true });
        setOutput(full);
      }
      setHistory((prev) => [...prev, { user: message, assistant: full }]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const clear = () => {
    setOutput("");
    setHistory([]);
    setInput("");
    setError(null);
  };

  return (
    <div className="flex min-w-0 flex-col gap-6">
      <div className="flex items-start justify-between gap-4 border-b border-border pb-5">
        <div>
          <h2 className="font-display text-2xl font-semibold text-foreground">
            <span aria-hidden="true" className="mr-2 text-primary">
              {tool.icon}
            </span>
            {tool.label}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">{tool.short}</p>
        </div>
        {(output || history.length > 0) && (
          <button
            type="button"
            onClick={clear}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Clear
          </button>
        )}
      </div>

      {(output || loading || error) && (
        <div
          ref={outputRef}
          aria-live="polite"
          className="max-h-[420px] min-h-[180px] overflow-y-auto rounded-xl border border-border bg-card p-6 shadow-sm"
        >
          {error ? (
            <p className="text-sm text-destructive">{error}</p>
          ) : (
            <>
              {loading && !output && (
                <div className="flex items-center gap-2 py-2" aria-label="Analyzing">
                  {[0, 1, 2].map((i) => (
                    <span
                      key={i}
                      className="h-2 w-2 animate-pulse rounded-full bg-primary"
                      style={{ animationDelay: `${i * 0.2}s` }}
                    />
                  ))}
                </div>
              )}
              <MarkdownView text={output} />
              {loading && output && <span className="animate-pulse text-primary">▌</span>}
            </>
          )}
        </div>
      )}

      <div className="flex flex-col gap-3">
        <textarea
          value={input}
          onChange={(event) => setInput(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) run();
          }}
          placeholder={tool.placeholder}
          rows={output ? 3 : 6}
          aria-label={`Input for ${tool.label}`}
          className="w-full resize-y rounded-md border border-border bg-card px-4 py-3 text-sm leading-relaxed text-foreground shadow-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/30"
        />
        <div className="flex items-center justify-between">
          <span className="text-xs text-muted-foreground">⌘↵ to run · Outputs are informational, not legal advice</span>
          <button
            type="button"
            onClick={run}
            disabled={loading || !input.trim()}
            className="inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <SendHorizonal className="h-4 w-4" />
            {loading ? "Analyzing…" : "Run analysis"}
          </button>
        </div>
      </div>
    </div>
  );
}

function UseCaseLibrary({ onUsePrompt }: { onUsePrompt: (prompt: string) => void }) {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [filter, setFilter] = useState("all");
  const categories =
    filter === "all" ? USE_CASE_CATEGORIES : USE_CASE_CATEGORIES.filter((category) => category.id === filter);

  const copyPrompt = (text: string, id: string) => {
    void navigator.clipboard.writeText(text).then(() => {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    });
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="border-b border-border pb-5">
        <h2 className="font-display text-2xl font-semibold text-foreground">Use Case Library</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          65+ real-world prompts from in-house legal teams · Source: The L Suite
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {[{ id: "all", label: "All Categories" }, ...USE_CASE_CATEGORIES].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setFilter(item.id)}
            aria-pressed={filter === item.id}
            className={cn(
              "rounded-full border px-4 py-1.5 text-xs font-medium transition-colors",
              filter === item.id
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border text-muted-foreground hover:border-primary hover:text-primary",
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      {categories.map((category) => (
        <article key={category.id} className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
          <div className="flex items-center gap-3 border-b border-border px-6 py-4">
            <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-primary" />
            <h3 className="font-display text-lg font-semibold text-card-foreground">{category.label}</h3>
            <span className="ml-auto text-xs text-muted-foreground">{category.cases.length} use cases</span>
          </div>
          <div className="flex flex-wrap gap-2 px-6 py-4">
            {category.cases.map((useCase) => (
              <span
                key={useCase}
                className="rounded border border-border bg-secondary/60 px-2.5 py-1 text-xs text-secondary-foreground"
              >
                {useCase}
              </span>
            ))}
          </div>
          <div className="border-t border-border px-6 py-5">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                Example prompt
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => copyPrompt(category.prompt, category.id)}
                  className="inline-flex items-center gap-1.5 rounded border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  {copiedId === category.id ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  {copiedId === category.id ? "Copied" : "Copy"}
                </button>
                <button
                  type="button"
                  onClick={() => onUsePrompt(category.prompt)}
                  className="rounded border border-primary bg-primary/5 px-3 py-1.5 text-xs font-semibold text-primary transition-colors hover:bg-primary/10"
                >
                  Use in tool →
                </button>
              </div>
            </div>
            <pre className="max-h-44 overflow-y-auto whitespace-pre-wrap break-words rounded-md border border-border bg-secondary/40 p-4 font-mono text-xs leading-relaxed text-foreground">
              {category.prompt}
            </pre>
          </div>
        </article>
      ))}
    </div>
  );
}

function PromptGuide() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const principle = PROMPT_PRINCIPLES[activeIndex] ?? PROMPT_PRINCIPLES[0]!;

  const copy = () => {
    void navigator.clipboard.writeText(principle.example).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    });
  };

  return (
    <div className="flex flex-col gap-8">
      <div className="border-b border-border pb-5">
        <h2 className="font-display text-2xl font-semibold text-foreground">Precision Prompting Guide</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Five principles from GCs at Jasper & TIFIN · Source: The L Suite, Aug 2025
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
        {PROMPT_PRINCIPLES.map((item, index) => (
          <button
            key={item.num}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-pressed={activeIndex === index}
            className={cn(
              "rounded-lg border px-3 py-3 text-center transition-colors",
              activeIndex === index
                ? "border-primary bg-primary text-primary-foreground shadow-sm"
                : "border-border bg-card text-foreground hover:border-primary/50",
            )}
          >
            <div
              className={cn(
                "font-mono text-xs",
                activeIndex === index ? "text-primary-foreground/70" : "text-muted-foreground",
              )}
            >
              {item.num}
            </div>
            <div className="mt-1 font-display text-sm font-semibold leading-snug">{item.title}</div>
          </button>
        ))}
      </div>

      <article className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
        <div className="border-b border-border p-6">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Principle {principle.num}
          </p>
          <h3 className="mt-2 font-display text-xl font-semibold text-card-foreground">{principle.title}</h3>
          <p className="mt-3 font-display text-base italic text-primary">{principle.summary}</p>
          <p className="mt-3 leading-relaxed text-muted-foreground">{principle.detail}</p>
        </div>
        <div className="border-b border-border bg-secondary/40 px-6 py-4">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 shrink-0 font-mono text-xs uppercase tracking-widest text-primary">Pro tip</span>
            <p className="text-sm italic leading-relaxed text-foreground">{principle.tip}</p>
          </div>
        </div>
        <div className="p-6">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Example prompt
            </span>
            <button
              type="button"
              onClick={copy}
              className="inline-flex items-center gap-1.5 rounded border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? "Copied" : "Copy"}
            </button>
          </div>
          <pre className="max-h-60 overflow-y-auto whitespace-pre-wrap break-words rounded-md border border-border bg-secondary/40 p-4 font-mono text-xs leading-relaxed text-foreground">
            {principle.example}
          </pre>
        </div>
      </article>

      <article className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
        <div className="border-b border-border bg-secondary/40 p-6">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Framework</p>
          <h3 className="mt-1 font-display text-lg font-semibold text-card-foreground">The AI Super-Prompt Framework</h3>
          <p className="mt-1 text-sm italic text-muted-foreground">
            A modular template combining all five principles into a single reusable structure
          </p>
        </div>
        {SUPER_PROMPT_PARTS.map((part, index) => (
          <div
            key={part.num}
            className={cn("flex gap-4 px-6 py-4", index < SUPER_PROMPT_PARTS.length - 1 && "border-b border-border")}
          >
            <span className="pt-0.5 font-mono text-sm text-primary">{part.num}</span>
            <div>
              <h4 className="font-display text-base font-semibold text-card-foreground">{part.title}</h4>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{part.desc}</p>
            </div>
          </div>
        ))}
      </article>

      <article className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
        <div className="border-b border-border p-6">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">Risk & governance</p>
          <h3 className="mt-1 font-display text-lg font-semibold text-card-foreground">
            Guardrails for Responsible AI Use in Legal
          </h3>
        </div>
        {PROMPT_GUARDRAILS.map((guardrail, index) => (
          <div
            key={guardrail.title}
            className={cn("flex items-start gap-4 px-6 py-4", index < PROMPT_GUARDRAILS.length - 1 && "border-b border-border")}
          >
            <span
              aria-hidden="true"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-border bg-secondary/60 font-display text-sm font-semibold text-primary"
            >
              {index + 1}
            </span>
            <div>
              <h4 className="text-sm font-semibold text-card-foreground">{guardrail.title}</h4>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{guardrail.desc}</p>
            </div>
          </div>
        ))}
      </article>
    </div>
  );
}
