import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Loader2, RefreshCw, Trash2, Upload } from "lucide-react";
import { toast } from "sonner";

import { Header } from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  addKnowledgeMaterial,
  deleteKnowledgeMaterial,
  listKnowledgeSources,
  reindexSiteContent,
} from "@/lib/kb.functions";

export const Route = createFileRoute("/_authenticated/knowledge-base")({
  head: () => ({
    meta: [
      { title: "Knowledge Base Admin | Venus AI Consulting" },
      {
        name: "description",
        content: "Internal console to index site content and upload materials for the assistant.",
      },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Knowledge Base Admin | Venus AI Consulting" },
      { property: "og:description", content: "Internal knowledge base management." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: KnowledgeBaseAdmin,
});

function KnowledgeBaseAdmin() {
  const queryClient = useQueryClient();
  const fetchSources = useServerFn(listKnowledgeSources);
  const reindex = useServerFn(reindexSiteContent);
  const addMaterial = useServerFn(addKnowledgeMaterial);
  const removeMaterial = useServerFn(deleteKnowledgeMaterial);

  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [content, setContent] = useState("");

  const sources = useQuery({
    queryKey: ["kb-sources"],
    queryFn: () => fetchSources({}),
  });

  const invalidate = () => queryClient.invalidateQueries({ queryKey: ["kb-sources"] });

  const reindexMutation = useMutation({
    mutationFn: () => reindex({}),
    onSuccess: (result) => {
      toast.success(`Indexed ${result.indexed} passages from the site`);
      void invalidate();
    },
    onError: (error: Error) => toast.error(error.message),
  });

  const uploadMutation = useMutation({
    mutationFn: () => addMaterial({ data: { title, url, content } }),
    onSuccess: (result) => {
      toast.success(`Added ${result.indexed} passages`);
      setTitle("");
      setUrl("");
      setContent("");
      void invalidate();
    },
    onError: (error: Error) => toast.error(error.message),
  });

  const deleteMutation = useMutation({
    mutationFn: (entryTitle: string) => removeMaterial({ data: { title: entryTitle } }),
    onSuccess: () => {
      toast.success("Material removed");
      void invalidate();
    },
    onError: (error: Error) => toast.error(error.message),
  });

  const entries = sources.data?.entries ?? [];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="mx-auto max-w-6xl px-4 pb-24 pt-32 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl font-semibold tracking-tight">Knowledge base</h1>
            <p className="mt-2 text-muted-foreground">
              Sources powering the assistant at <code className="text-sm">/knowledge</code>.
            </p>
          </div>
          <Button
            onClick={() => reindexMutation.mutate()}
            disabled={reindexMutation.isPending}
          >
            {reindexMutation.isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Indexing…
              </>
            ) : (
              <>
                <RefreshCw className="mr-2 h-4 w-4" /> Reindex site content
              </>
            )}
          </Button>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)]">
          <div className="space-y-4 rounded-lg border border-border bg-card p-6">
            <h2 className="font-display text-lg font-semibold">Upload material</h2>
            <div className="space-y-2">
              <Label htmlFor="kb-title">Title</Label>
              <Input
                id="kb-title"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                placeholder="AI vendor diligence checklist"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="kb-url">Link (optional)</Label>
              <Input
                id="kb-url"
                value={url}
                onChange={(event) => setUrl(event.target.value)}
                placeholder="/tools/vendor-assessments"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="kb-content">Content</Label>
              <Textarea
                id="kb-content"
                rows={12}
                value={content}
                onChange={(event) => setContent(event.target.value)}
                placeholder="Paste the text you want the assistant to draw on…"
              />
            </div>
            <Button
              className="w-full"
              onClick={() => uploadMutation.mutate()}
              disabled={uploadMutation.isPending || content.trim().length < 50 || title.length < 2}
            >
              {uploadMutation.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Embedding…
                </>
              ) : (
                <>
                  <Upload className="mr-2 h-4 w-4" /> Add to knowledge base
                </>
              )}
            </Button>
          </div>

          <div className="rounded-lg border border-border bg-card">
            <div className="border-b border-border px-6 py-4">
              <h2 className="font-display text-lg font-semibold">
                Indexed sources{" "}
                <span className="text-sm font-normal text-muted-foreground">
                  ({entries.length})
                </span>
              </h2>
            </div>

            {sources.isLoading && (
              <p className="flex items-center gap-2 px-6 py-8 text-sm text-muted-foreground">
                <Loader2 className="h-4 w-4 animate-spin" /> Loading…
              </p>
            )}

            {sources.error && (
              <p className="px-6 py-8 text-sm text-destructive">
                {(sources.error as Error).message}
              </p>
            )}

            {!sources.isLoading && entries.length === 0 && (
              <p className="px-6 py-8 text-sm text-muted-foreground">
                Nothing indexed yet. Run “Reindex site content” to load your pages.
              </p>
            )}

            <ul className="divide-y divide-border">
              {entries.map((entry) => (
                <li
                  key={`${entry.source}-${entry.title}`}
                  className="flex items-start justify-between gap-4 px-6 py-4"
                >
                  <div className="min-w-0">
                    <p className="truncate font-medium">{entry.title}</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {entry.source} · {entry.chunks} passage{entry.chunks === 1 ? "" : "s"}
                      {entry.url ? ` · ${entry.url}` : ""}
                    </p>
                  </div>
                  {entry.source === "Uploaded material" && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => deleteMutation.mutate(entry.title)}
                      disabled={deleteMutation.isPending}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}
