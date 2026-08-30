import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import type { RiskAnswers, RiskScore } from "./risk-assessment";

export type RiskAssessmentRow = {
  id: string;
  organization: string;
  industry: string;
  jurisdictions: string;
  answers: RiskAnswers;
  score: RiskScore;
  risk_tier: string;
  risk_percent: number;
  report: string;
  created_at: string;
};

export const listRiskAssessments = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    // RLS restricts these rows to admins.
    const { data, error } = await context.supabase
      .from("risk_assessments")
      .select(
        "id, organization, industry, jurisdictions, answers, score, risk_tier, risk_percent, report, created_at",
      )
      .order("created_at", { ascending: false })
      .limit(200)
      .returns<RiskAssessmentRow[]>();

    if (error) throw new Error(error.message);
    return { assessments: data ?? [] };
  });

export const deleteRiskAssessment = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: { id: string }) => {
    if (!data?.id || typeof data.id !== "string") throw new Error("Invalid id");
    return { id: data.id };
  })
  .handler(async ({ context, data }) => {
    const { error } = await context.supabase
      .from("risk_assessments")
      .delete()
      .eq("id", data.id);

    if (error) throw new Error(error.message);
    return { ok: true as const };
  });
