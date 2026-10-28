import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { composeInquiryMessage, contactFormSchema, inquiryAreaLabel } from "./contact-schema";
import type { RiskAnswers, RiskScore } from "./risk-assessment";

export const reviewStatuses = ["pending", "in_review", "expert_review_completed"] as const;
export type ReviewStatus = (typeof reviewStatuses)[number];

export const reviewStatusLabels: Record<ReviewStatus, string> = {
  pending: "Pending",
  in_review: "In Review",
  expert_review_completed: "Expert Review Completed",
};

export type PortalSubmission = {
  id: string;
  kind: "inquiry" | "assessment";
  title: string;
  detail: string;
  review_status: ReviewStatus;
  admin_note: string | null;
  reviewed_at: string | null;
  created_at: string;
};

function asStatus(value: string | null | undefined): ReviewStatus {
  return (reviewStatuses as readonly string[]).includes(value ?? "")
    ? (value as ReviewStatus)
    : "pending";
}

/** Everything the signed-in visitor has submitted, newest first. */
export const listMySubmissions = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { supabase, userId } = context;

    const [inquiries, assessments] = await Promise.all([
      supabase
        .from("contact_inquiries")
        .select("id, practice_area, message, review_status, admin_note, reviewed_at, created_at")
        .eq("submitted_by", userId)
        .order("created_at", { ascending: false })
        .limit(50),
      supabase
        .from("risk_assessments")
        .select(
          "id, organization, industry, risk_tier, risk_percent, report, review_status, admin_note, reviewed_at, created_at",
        )
        .eq("submitted_by", userId)
        .order("created_at", { ascending: false })
        .limit(50),
    ]);

    const firstError = inquiries.error ?? assessments.error;
    if (firstError) throw new Error(firstError.message);

    const items: PortalSubmission[] = [];

    for (const row of inquiries.data ?? []) {
      items.push({
        id: row.id,
        kind: "inquiry",
        title: row.practice_area || "Inquiry",
        detail: (row.message ?? "").slice(0, 300),
        review_status: asStatus(row.review_status),
        admin_note: row.admin_note ?? null,
        reviewed_at: row.reviewed_at ?? null,
        created_at: row.created_at,
      });
    }

    for (const row of assessments.data ?? []) {
      items.push({
        id: row.id,
        kind: "assessment",
        title: row.organization || "AI Program Assessment",
        detail: `Risk tier ${row.risk_tier} · ${row.risk_percent}%${row.industry ? ` · ${row.industry}` : ""}`,
        review_status: asStatus(row.review_status),
        admin_note: row.admin_note ?? null,
        reviewed_at: row.reviewed_at ?? null,
        created_at: row.created_at,
      });
    }

    items.sort((a, b) => (a.created_at < b.created_at ? 1 : -1));
    return { items };
  });

/** Portal inquiry: same validation as the public form, tied to the account. */
export const submitPortalInquiry = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: unknown) => contactFormSchema.parse(data))
  .handler(async ({ data, context }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("contact_inquiries").insert({
      name: data.name,
      email: data.email,
      company: data.company || null,
      practice_area: inquiryAreaLabel(data),
        inquiry_type: data.inquiryType,
        source_page: data.sourcePage || null,
        inquiry_context: data.context || null,
      message: composeInquiryMessage(data),
      submitted_by: context.userId,
      review_status: "pending",
    });
    if (error) throw new Error("We could not submit your inquiry. Please try again.");
    return { ok: true as const };
  });

const MAX_TEXT = 200_000;

/** Portal assessment archive: tied to the account so status can be tracked. */
export const savePortalAssessment = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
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
    return {
      organization: String(data.organization ?? "").slice(0, 200),
      industry: String(data.industry ?? "").slice(0, 200),
      jurisdictions: String(data.jurisdictions ?? "").slice(0, 500),
      answers,
      score: data.score,
      report: typeof data.report === "string" ? data.report.slice(0, MAX_TEXT) : "",
    };
  })
  .handler(async ({ data, context }) => {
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
      submitted_by: context.userId,
      review_status: "pending",
    });
    if (error) throw new Error(error.message);
    return { ok: true as const };
  });

/** Admin-only: set the review status and an optional note on a submission. */
export const setSubmissionReview = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: { id: string; kind: "inquiry" | "assessment"; status: string; note?: string }) => {
    if (!data?.id || typeof data.id !== "string") throw new Error("Invalid id");
    if (data.kind !== "inquiry" && data.kind !== "assessment") throw new Error("Invalid kind");
    if (!(reviewStatuses as readonly string[]).includes(data.status)) throw new Error("Invalid status");
    return {
      id: data.id,
      kind: data.kind,
      status: data.status as ReviewStatus,
      note: typeof data.note === "string" ? data.note.slice(0, 2000) : "",
    };
  })
  .handler(async ({ data, context }) => {
    // RLS: only admins may UPDATE these tables.
    const table = data.kind === "inquiry" ? "contact_inquiries" : "risk_assessments";
    const { error } = await context.supabase
      .from(table)
      .update({
        review_status: data.status,
        admin_note: data.note || null,
        reviewed_at: new Date().toISOString(),
      })
      .eq("id", data.id);
    if (error) throw new Error(error.message);
    return { ok: true as const };
  });

export type AdminPortalSubmission = PortalSubmission & {
  submitter: string;
};

/** Admin-only: submissions made by signed-in portal users. */
export const listPortalSubmissions = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const supabase = context.supabase;

    const [inquiries, assessments] = await Promise.all([
      supabase
        .from("contact_inquiries")
        .select(
          "id, name, email, company, practice_area, message, review_status, admin_note, reviewed_at, created_at, submitted_by",
        )
        .not("submitted_by", "is", null)
        .order("created_at", { ascending: false })
        .limit(100),
      supabase
        .from("risk_assessments")
        .select(
          "id, organization, industry, risk_tier, risk_percent, review_status, admin_note, reviewed_at, created_at, submitted_by",
        )
        .not("submitted_by", "is", null)
        .order("created_at", { ascending: false })
        .limit(100),
    ]);

    const firstError = inquiries.error ?? assessments.error;
    if (firstError) throw new Error(firstError.message);

    const items: AdminPortalSubmission[] = [];

    for (const row of inquiries.data ?? []) {
      items.push({
        id: row.id,
        kind: "inquiry",
        title: row.practice_area || "Inquiry",
        detail: (row.message ?? "").slice(0, 400),
        submitter: [row.name, row.company, row.email].filter(Boolean).join(" · "),
        review_status: asStatus(row.review_status),
        admin_note: row.admin_note ?? null,
        reviewed_at: row.reviewed_at ?? null,
        created_at: row.created_at,
      });
    }

    for (const row of assessments.data ?? []) {
      items.push({
        id: row.id,
        kind: "assessment",
        title: row.organization || "AI Program Assessment",
        detail: `Risk tier ${row.risk_tier} · ${row.risk_percent}%`,
        submitter: [row.organization, row.industry].filter(Boolean).join(" · ") || "Portal user",
        review_status: asStatus(row.review_status),
        admin_note: row.admin_note ?? null,
        reviewed_at: row.reviewed_at ?? null,
        created_at: row.created_at,
      });
    }

    items.sort((a, b) => (a.created_at < b.created_at ? 1 : -1));
    return { items };
  });
