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

const MAX_TEXT = 200_000;

export const saveRiskAssessment = createServerFn({ method: "POST" })
  .inputValidator((data: {
    organization?: string;
    industry?: string;
    jurisdictions?: string;
    answers?: RiskAnswers;
    score?: RiskScore;
    report?: string;
  }) => {
    if (!data || typeof data !== "object") throw new Error("Invalid payload");
    const answers = data.answers && typeof data.answers === "object" ? data.answers : {};
    if (Object.keys(answers).length === 0) throw new Error("Missing answers");
    if (!data.score || typeof data.score.percent !== "number") throw new Error("Missing score");
    const report = typeof data.report === "string" ? data.report.slice(0, MAX_TEXT) : "";
    return {
      organization: String(data.organization ?? "").slice(0, 200),
      industry: String(data.industry ?? "").slice(0, 200),
      jurisdictions: String(data.jurisdictions ?? "").slice(0, 500),
      answers,
      score: data.score,
      report,
    };
  })
  .handler(async ({ data }) => {
    // Public by design: any visitor completing the wizard archives their run.
    // RLS denies client writes, so this goes through the privileged client.
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("risk_assessments").insert({
      organization: data.organization,
      industry: data.industry,
      jurisdictions: data.jurisdictions,
      answers: data.answers,
      score: data.score,
      risk_tier: data.score.tier,
      risk_percent: data.score.percent,
      report: data.report,
    });
    if (error) throw new Error(error.message);
    return { ok: true as const };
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
