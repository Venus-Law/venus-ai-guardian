import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

export type InquiryRow = {
  id: string;
  name: string;
  email: string;
  company: string | null;
  practice_area: string;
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
      .select("id, name, email, company, practice_area, message, created_at")
      .order("created_at", { ascending: false })
      .returns<InquiryRow[]>();

    if (error) throw new Error(error.message);
    return { inquiries: data ?? [] };
  });
