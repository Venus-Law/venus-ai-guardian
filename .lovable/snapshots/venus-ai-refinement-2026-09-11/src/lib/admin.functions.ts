import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

export type InquiryRow = {
  id: string;
  name: string;
  email: string;
  company: string | null;
  practice_area: string;
  ai_competency: string | null;
  legal_advice_interest: string | null;
  role: string | null;
  timeline: string | null;
  message: string;
  created_at: string;
};

export const getAdminStatus = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data, error } = await context.supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", context.userId)
      .eq("role", "admin")
      .maybeSingle();

    if (error) throw new Error(error.message);
    return { isAdmin: Boolean(data) };
  });

export const listInquiries = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    // RLS only exposes these rows to admins.
    const { data, error } = await context.supabase
      .from("contact_inquiries")
      .select(
        "id, name, email, company, practice_area, ai_competency, legal_advice_interest, role, timeline, message, created_at",
      )
      .order("created_at", { ascending: false })
      .returns<InquiryRow[]>();

    if (error) throw new Error(error.message);
    return { inquiries: data ?? [] };
  });

export type BrokenLinkRow = {
  id: string;
  tool_name: string;
  reported_url: string | null;
  page_url: string;
  note: string | null;
  created_at: string;
};

export const listBrokenLinkReports = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    // RLS restricts these rows to admins.
    const { data, error } = await context.supabase
      .from("broken_link_reports")
      .select("id, tool_name, reported_url, page_url, note, created_at")
      .order("created_at", { ascending: false })
      .limit(200)
      .returns<BrokenLinkRow[]>();

    if (error) throw new Error(error.message);
    return { reports: data ?? [] };
  });

export type AdminOverview = {
  inquiries: number;
  riskAssessments: number;
  marketingReviews: number;
  brokenLinks: number;
  clients: number;
  proposals: number;
  recentInquiries: { id: string; name: string; practice_area: string; created_at: string }[];
};

export const getAdminOverview = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }): Promise<AdminOverview> => {
    const count = async (
      table:
        | "contact_inquiries"
        | "risk_assessments"
        | "marketing_reviews"
        | "broken_link_reports"
        | "clients"
        | "proposals",
    ) => {
      const { count: total, error } = await context.supabase
        .from(table)
        .select("id", { count: "exact", head: true });
      if (error) throw new Error(error.message);
      return total ?? 0;
    };

    const [inquiries, riskAssessments, marketingReviews, brokenLinks, clients, proposals] =
      await Promise.all([
        count("contact_inquiries"),
        count("risk_assessments"),
        count("marketing_reviews"),
        count("broken_link_reports"),
        count("clients"),
        count("proposals"),
      ]);

    const { data: recent, error: recentError } = await context.supabase
      .from("contact_inquiries")
      .select("id, name, practice_area, created_at")
      .order("created_at", { ascending: false })
      .limit(5)
      .returns<{ id: string; name: string; practice_area: string; created_at: string }[]>();
    if (recentError) throw new Error(recentError.message);

    return {
      inquiries,
      riskAssessments,
      marketingReviews,
      brokenLinks,
      clients,
      proposals,
      recentInquiries: recent ?? [],
    };
  });
