import { useRef, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Loader2, MessageSquare, Send, Sparkles } from "lucide-react";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

import { MarkdownView } from "@/components/MarkdownView";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { breadcrumbScript } from "@/lib/breadcrumbs";
import { ToolPrivacyNotice } from "@/components/ToolPrivacyNotice";

export const Route = createFileRoute("/knowledge")({
  head: () => ({
    meta: [
      { title: "Ask Venus AI | Knowledge Assistant" },
      {
        name: "description",
        content:
          "Search Venus AI's service areas, representative matters, fee structures, and AI tooling with a retrieval-backed assistant that cites its sources.",
      },
      { property: "og:title", content: "Ask Venus AI | Knowledge Assistant" },
      {
        property: "og:description",
        content:
          "A Q&A assistant grounded in Venus AI's own pages and materials, with citations on every answer.",
      },
      { property: "og:type", content: "website" },
       { property: "og:url", content: "https://www.venusaipros.com/knowledge" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
     links: [{ rel: "canonical", href: "https://www.venusaipros.com/knowledge" }],
    scripts: [breadcrumbScript([{ name: "AI Tools", path: "/ai-tools" }, { name: "Knowledge Assistant", path: "/knowledge" }])],
  }),
  component: KnowledgePage,
});

type Source = { title: string; url: string | null; source: string };
type Turn = { role: "user" | "assistant"; content: string; sources?: Source[] };

const suggestions = [
  "What does an AI governance engagement with Venus AI look like?",
  "How do your fixed-fee arrangements work?",
  "What experience do you have with data breach response?",
  "Which AI tools do you offer for contract review?",
];

function KnowledgePage() {
  const [question, setQuestion] = useState("");
  const [turns, setTurns] = useState<Turn[]>([]);
  const [pending, setPending] = useState("");
  const [pendingSources, setPendingSources] = useState<Source[]>([]);
  const [isStreaming, setIsStreaming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement>(null);

  const ask = async (value: string) => {
    const trimmed = value.trim();
    if (trimmed.length < 3 || isStreaming) return;

    const history = turns.slice(-6).map(({ role, content }) => ({ role, content }));
    setTurns((current) => [...current, { role: "user", content: trimmed }]);
    setQuestion("");
    setPending("");
    setPendingSources([]);
    setError(null);
    setIsStreaming(true);

    let answer = "";
    let sources: Source[] = [];

    try {
      const response = await fetch("/api/kb-ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question: trimmed, history }),
      });

      if (!response.ok || !response.body) {
        let message = `Request failed (${response.status})`;
        try {
          const json = (await response.json()) as { error?: string };
          if (json.error) message = json.error;
        } catch {
          /* keep default */
        }
        throw new Error(message);
      }

      const rawSources = response.headers.get("X-KB-Sources");
      if (rawSources) {
        try {
          sources = JSON.parse(decodeURIComponent(rawSources)) as Source[];
          setPendingSources(sources);
        } catch {
          /* ignore malformed header */
        }
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      for (;;) {
        const { done, value: chunk } = await reader.read();
        if (done) break;
        answer += decoder.decode(chunk, { stream: true });
        setPending(answer);
        endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
      }

      setTurns((current) => [...current, { role: "assistant", content: answer, sources }]);
    } catch (askError) {
      setError((askError as Error).message);
    } finally {
      setPending("");
      setPendingSources([]);
      setIsStreaming(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      

      <section className="bg-primary">
        <div className="mx-auto max-w-7xl px-4 pb-16 pt-20 sm:px-6 sm:pb-20 sm:pt-28 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-primary-foreground/70">
              Knowledge Assistant
            </p>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight text-primary-foreground sm:text-5xl">
              Ask about our consulting services, and see where the answer came from.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/80">
              This assistant answers only from Venus AI's own pages and materials, and cites the
              sources behind every response. General information — not legal advice.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
           <div className="mb-6"><ToolPrivacyNotice stored={false} /></div>
          {turns.length === 0 && !isStreaming && (
            <div className="mb-8 grid gap-3 sm:grid-cols-2">
              {suggestions.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => void ask(item)}
                  className="rounded-lg border border-border bg-card p-4 text-left text-sm text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
                >
                  <Sparkles className="mb-2 h-4 w-4 text-primary" />
                  {item}
                </button>
              ))}
            </div>
          )}

          <div className="space-y-6">
            {turns.map((turn, index) => (
              <div
                key={`${turn.role}-${index}`}
                className={
                  turn.role === "user"
                    ? "ml-auto max-w-2xl rounded-lg bg-primary px-5 py-4 text-primary-foreground"
                    : "rounded-lg border border-border bg-card p-6"
                }
              >
                {turn.role === "user" ? (
                  <p className="leading-relaxed">{turn.content}</p>
                ) : (
                  <>
                    <MarkdownView text={turn.content} />
                    {turn.sources && turn.sources.length > 0 && (
                      <div className="mt-6 border-t border-border pt-4">
                        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                          Retrieved from
                        </p>
                        <ul className="mt-2 space-y-1 text-sm">
                          {turn.sources.map((source, sourceIndex) => (
                            <li key={`${source.title}-${sourceIndex}`}>
                              {source.url ? (
                                <a
                                  href={source.url}
                                  className="text-primary underline-offset-4 hover:underline"
                                >
                                  {source.title}
                                </a>
                              ) : (
                                <span className="text-muted-foreground">{source.title}</span>
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </>
                )}
              </div>
            ))}

            {isStreaming && (
              <div className="rounded-lg border border-border bg-card p-6">
                {pending ? (
                  <MarkdownView text={pending} />
                ) : (
                  <p className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Loader2 className="h-4 w-4 animate-spin" /> Searching the knowledge base…
                  </p>
                )}
                {pendingSources.length > 0 && (
                  <p className="mt-4 text-xs text-muted-foreground">
                    {pendingSources.length} passage{pendingSources.length === 1 ? "" : "s"}{" "}
                    retrieved
                  </p>
                )}
              </div>
            )}

            {error && (
              <p className="rounded-md border border-destructive/40 bg-destructive/5 p-4 text-sm text-destructive">
                {error}
              </p>
            )}
            <div ref={endRef} />
          </div>

          <form
            className="sticky bottom-6 mt-8 rounded-lg border border-border bg-card p-4 shadow-sm"
            onSubmit={(event) => {
              event.preventDefault();
              void ask(question);
            }}
          >
            <Textarea
              rows={3}
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter" && !event.shiftKey) {
                  event.preventDefault();
                  void ask(question);
                }
              }}
              placeholder="Ask about our service areas, matters, fees, or AI tooling…"
              className="resize-none border-0 p-0 shadow-none focus-visible:ring-0"
            />
            <div className="mt-3 flex items-center justify-between">
              <p className="flex items-center gap-2 text-xs text-muted-foreground">
                <MessageSquare className="h-3.5 w-3.5" /> Answers cite Venus AI sources
              </p>
              <Button type="submit" disabled={isStreaming || question.trim().length < 3}>
                {isStreaming ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <>
                    Ask <Send className="ml-2 h-4 w-4" />
                  </>
                )}
              </Button>
            </div>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
}
