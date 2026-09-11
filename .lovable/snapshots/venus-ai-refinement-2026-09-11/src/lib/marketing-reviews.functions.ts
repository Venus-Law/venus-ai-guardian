import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import type { ReviewResult } from "./marketing-review-types";

export type MarketingReviewRow = {
  id: string;
  material_type: string;
  jurisdiction: string;
  content: string;
  risk_level: string;
  risk_score: number;
  summary: string;
  result: ReviewResult;
  created_at: string;
};

export const listMarketingReviews = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    // RLS restricts these rows to admins.
    const { data, error } = await context.supabase
      .from("marketing_reviews")
      .select(
        "id, material_type, jurisdiction, content, risk_level, risk_score, summary, result, created_at",
      )
      .order("created_at", { ascending: false })
      .limit(200)
      .returns<MarketingReviewRow[]>();

    if (error) throw new Error(error.message);
    return { reviews: data ?? [] };
  });

export const deleteMarketingReview = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: { id: string }) => {
    if (!data?.id || typeof data.id !== "string") throw new Error("Invalid id");
    return { id: data.id };
  })
  .handler(async ({ context, data }) => {
    const { error } = await context.supabase
      .from("marketing_reviews")
      .delete()
      .eq("id", data.id);

    if (error) throw new Error(error.message);
    return { ok: true as const };
  });
