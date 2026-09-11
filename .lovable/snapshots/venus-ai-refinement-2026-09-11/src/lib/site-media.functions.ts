import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

export const HOMEPAGE_VIDEO_KEY = "homepage_video";

/** Public: returns a temporary playback URL for the current homepage video, if any. */
export const getHomepageVideo = createServerFn({ method: "GET" }).handler(async () => {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

  const { data, error } = await supabaseAdmin
    .from("site_media")
    .select("path, content_type, updated_at")
    .eq("key", HOMEPAGE_VIDEO_KEY)
    .maybeSingle();

  if (error || !data) return { url: null as string | null, contentType: null as string | null };

  const signed = await supabaseAdmin.storage
    .from("site-media")
    .createSignedUrl(data.path, 60 * 60 * 24 * 7);

  return {
    url: signed.data?.signedUrl ?? null,
    contentType: (data.content_type as string | null) ?? null,
  };
});

/** Admin only: records the uploaded storage path as the homepage video. */
export const setHomepageVideo = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data) =>
    z
      .object({
        path: z.string().min(1).max(300),
        contentType: z.string().max(120).optional(),
      })
      .parse(data),
  )
  .handler(async ({ data, context }) => {
    const { data: roleRow, error: roleError } = await context.supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", context.userId)
      .eq("role", "admin")
      .maybeSingle();
    if (roleError) throw new Error(roleError.message);
    if (!roleRow) throw new Error("Admin access required.");

    const { error } = await context.supabase.from("site_media").upsert(
      {
        key: HOMEPAGE_VIDEO_KEY,
        path: data.path,
        content_type: data.contentType ?? null,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "key" },
    );
    if (error) throw new Error(error.message);

    return { ok: true };
  });
