import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

export type FeedItem = {
  id: string;
  kind: "inquiry" | "assessment" | "proposal";
  title: string;
  subtitle: string;
  detail: string;
  badge: string;
  created_at: string;
};

const LIMIT = 40;

/** Combined, newest-first feed of everything submitted through the site. */
export const listSubmissionFeed = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const supabase = context.supabase;

    const [inquiries, assessments, proposals] = await Promise.all([
      supabase
        .from("contact_inquiries")
        .select("id, name, email, company, practice_area, message, created_at")
        .order("created_at", { ascending: false })
        .limit(LIMIT),
      supabase
        .from("risk_assessments")
        .select("id, organization, industry, jurisdictions, risk_tier, risk_percent, created_at")
        .order("created_at", { ascending: false })
        .limit(LIMIT),
      supabase
        .from("proposals")
        .select("id, title, status, recipient_email, fee_structure, created_at, clients(name, company)")
        .order("created_at", { ascending: false })
        .limit(LIMIT),
    ]);

    const firstError = inquiries.error ?? assessments.error ?? proposals.error;
    if (firstError) throw new Error(firstError.message);

    const items: FeedItem[] = [];

    for (const row of inquiries.data ?? []) {
      items.push({
        id: `inquiry-${row.id}`,
        kind: "inquiry",
        title: row.name,
        subtitle: [row.company, row.email].filter(Boolean).join(" · "),
        detail: (row.message ?? "").slice(0, 240),
        badge: row.practice_area ?? "Inquiry",
        created_at: row.created_at,
      });
    }

    for (const row of assessments.data ?? []) {
      items.push({
        id: `assessment-${row.id}`,
        kind: "assessment",
        title: row.organization || "Unnamed organization",
        subtitle: [row.industry, row.jurisdictions].filter(Boolean).join(" · "),
        detail: `Risk tier ${row.risk_tier} · ${row.risk_percent}%`,
        badge: row.risk_tier ?? "Assessment",
        created_at: row.created_at,
      });
    }

    for (const row of proposals.data ?? []) {
      const client = (row as { clients?: { name?: string; company?: string } | null }).clients;
      items.push({
        id: `proposal-${row.id}`,
        kind: "proposal",
        title: row.title || "Untitled proposal",
        subtitle: [client?.name, client?.company, row.recipient_email].filter(Boolean).join(" · "),
        detail: row.fee_structure ? `Fee structure: ${row.fee_structure}` : "",
        badge: row.status ?? "draft",
        created_at: row.created_at,
      });
    }

    items.sort((a, b) => (a.created_at < b.created_at ? 1 : -1));

    return { items: items.slice(0, 60) };
  });
