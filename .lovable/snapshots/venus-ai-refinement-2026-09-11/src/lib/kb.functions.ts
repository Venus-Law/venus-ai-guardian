import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

const materialSchema = z.object({
  title: z.string().min(2).max(200),
  url: z.string().max(500).optional().or(z.literal("")),
  content: z.string().min(50, "Paste at least a paragraph of material."),
});

async function assertAdmin(supabase: {
  from: (table: string) => any;
}, userId: string) {
  const { data, error } = await supabase
    .from("user_roles")
    .select("role")
    .eq("user_id", userId)
    .eq("role", "admin")
    .maybeSingle();
  if (error) throw new Error(error.message);
  if (!data) throw new Error("Admin access required.");
}

export const listKnowledgeSources = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await assertAdmin(context.supabase, context.userId);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const { data, error } = await supabaseAdmin
      .from("kb_documents")
      .select("source, title, url, created_at")
      .order("created_at", { ascending: false })
      .limit(2000);
    if (error) throw new Error(error.message);

    const grouped = new Map<
      string,
      { source: string; title: string; url: string | null; chunks: number; created_at: string }
    >();
    for (const row of data ?? []) {
      const key = `${row.source}::${row.title}`;
      const existing = grouped.get(key);
      if (existing) existing.chunks += 1;
      else grouped.set(key, { ...row, chunks: 1 });
    }

    return { entries: [...grouped.values()] };
  });

export const reindexSiteContent = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await assertAdmin(context.supabase, context.userId);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { buildSiteCorpus } = await import("./kb-content.server");
    const { embedTexts } = await import("./ai-gateway.server");

    const chunks = buildSiteCorpus();
    const vectors = await embedTexts(chunks.map((chunk) => chunk.content));

    const { error: deleteError } = await supabaseAdmin
      .from("kb_documents")
      .delete()
      .neq("source", "Uploaded material");
    if (deleteError) throw new Error(deleteError.message);

    for (let i = 0; i < chunks.length; i += 100) {
      const slice = chunks.slice(i, i + 100).map((chunk, index) => ({
        ...chunk,
        embedding: JSON.stringify(vectors[i + index]),
      }));
      const { error } = await supabaseAdmin.from("kb_documents").insert(slice);
      if (error) throw new Error(error.message);
    }

    return { indexed: chunks.length };
  });

export const addKnowledgeMaterial = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: unknown) => materialSchema.parse(data))
  .handler(async ({ context, data }) => {
    await assertAdmin(context.supabase, context.userId);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { chunkText } = await import("./kb-content.server");
    const { embedTexts } = await import("./ai-gateway.server");

    const parts = chunkText(data.content);
    const vectors = await embedTexts(parts.map((part) => `${data.title}\n\n${part}`));

    const rows = parts.map((part, index) => ({
      source: "Uploaded material",
      title: data.title,
      url: data.url || null,
      content: `${data.title}\n\n${part}`,
      embedding: JSON.stringify(vectors[index]),
    }));

    const { error } = await supabaseAdmin.from("kb_documents").insert(rows);
    if (error) throw new Error(error.message);

    return { indexed: rows.length };
  });

export const deleteKnowledgeMaterial = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: unknown) => z.object({ title: z.string().min(1) }).parse(data))
  .handler(async ({ context, data }) => {
    await assertAdmin(context.supabase, context.userId);
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const { error } = await supabaseAdmin
      .from("kb_documents")
      .delete()
      .eq("source", "Uploaded material")
      .eq("title", data.title);
    if (error) throw new Error(error.message);
    return { ok: true as const };
  });
