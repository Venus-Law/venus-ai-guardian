import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

export type ClientRow = {
  id: string;
  name: string;
  email: string;
  company: string;
  industry: string;
  jurisdictions: string;
  status: string;
  notes: string;
  source: string;
  created_at: string;
  updated_at: string;
};

export type ClientSuggestion = {
  name: string;
  email: string;
  company: string;
  industry: string;
  jurisdictions: string;
  reason: string;
};

const text = (value: unknown, max = 300) => String(value ?? "").trim().slice(0, max);

// Quote PostgREST filter values and keep ilike metacharacters literal.
const postgrestPattern = (value: string) =>
  `"${value.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/%/g, "\\%").replace(/_/g, "\\_")}"`;

export const listClients = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data, error } = await context.supabase
      .from("clients")
      .select(
        "id, name, email, company, industry, jurisdictions, status, notes, source, created_at, updated_at",
      )
      .order("updated_at", { ascending: false })
      .limit(500)
      .returns<ClientRow[]>();
    if (error) throw new Error(error.message);
    return { clients: data ?? [] };
  });

export const saveClient = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: {
    id?: string;
    name?: string;
    email?: string;
    company?: string;
    industry?: string;
    jurisdictions?: string;
    status?: string;
    notes?: string;
    source?: string;
  }) => {
    const name = text(data?.name, 200);
    if (!name) throw new Error("A client name is required");
    return {
      id: data?.id ? String(data.id) : undefined,
      name,
      email: text(data?.email, 200),
      company: text(data?.company, 200),
      industry: text(data?.industry, 200),
      jurisdictions: text(data?.jurisdictions, 500),
      status: ["prospect", "active", "closed"].includes(String(data?.status))
        ? String(data?.status)
        : "prospect",
      notes: text(data?.notes, 5000),
      source: data?.source === "auto" ? "auto" : "manual",
    };
  })
  .handler(async ({ data, context }) => {
    const payload = {
      name: data.name,
      email: data.email,
      company: data.company,
      industry: data.industry,
      jurisdictions: data.jurisdictions,
      status: data.status,
      notes: data.notes,
      source: data.source,
      updated_at: new Date().toISOString(),
    };

    if (data.id) {
      const { data: row, error } = await context.supabase
        .from("clients")
        .update(payload)
        .eq("id", data.id)
        .select("id")
        .single();
      if (error) throw new Error(error.message);
      return { id: row.id as string };
    }

    const { data: row, error } = await context.supabase
      .from("clients")
      .insert(payload)
      .select("id")
      .single();
    if (error) throw new Error(error.message);
    return { id: row.id as string };
  });

export const deleteClient = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: { id: string }) => {
    if (!data?.id) throw new Error("Missing client id");
    return { id: String(data.id) };
  })
  .handler(async ({ data, context }) => {
    const { error } = await context.supabase.from("clients").delete().eq("id", data.id);
    if (error) throw new Error(error.message);
    return { ok: true as const };
  });

export type ClientActivity = {
  client: ClientRow;
  inquiries: {
    id: string;
    name: string;
    email: string;
    company: string | null;
    practice_area: string;
    message: string;
    created_at: string;
  }[];
  assessments: {
    id: string;
    organization: string;
    industry: string;
    jurisdictions: string;
    risk_tier: string;
    risk_percent: number;
    report: string;
    created_at: string;
  }[];
  proposals: {
    id: string;
    title: string;
    fee_structure: string;
    status: string;
    recipient_email: string;
    sent_at: string | null;
    created_at: string;
    body: string;
    scope: string;
  }[];
};

export const getClientActivity = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: { id: string }) => {
    if (!data?.id) throw new Error("Missing client id");
    return { id: String(data.id) };
  })
  .handler(async ({ data, context }): Promise<ClientActivity> => {
    const { data: client, error } = await context.supabase
      .from("clients")
      .select(
        "id, name, email, company, industry, jurisdictions, status, notes, source, created_at, updated_at",
      )
      .eq("id", data.id)
      .single<ClientRow>();
    if (error) throw new Error(error.message);

    const clientEmail = client.email.trim();
    const clientCompany = client.company.trim();
    const inquiryFilters = [
      clientEmail ? `email.ilike.${postgrestPattern(clientEmail)}` : null,
      clientCompany ? `company.ilike.${postgrestPattern(clientCompany)}` : null,
    ].filter((filter): filter is string => Boolean(filter));

    const { data: inquiries, error: inquiriesError } = inquiryFilters.length
      ? await context.supabase
          .from("contact_inquiries")
          .select("id, name, email, company, practice_area, message, created_at")
          .or(inquiryFilters.join(","))
          .order("created_at", { ascending: false })
          .limit(500)
      : { data: [], error: null };
    if (inquiriesError) throw new Error(inquiriesError.message);

    const org = client.company || client.name;
    const { data: assessments } = await context.supabase
      .from("risk_assessments")
      .select("id, organization, industry, jurisdictions, risk_tier, risk_percent, report, created_at")
      .ilike("organization", org || "___no_match___")
      .order("created_at", { ascending: false })
      .limit(20);

    const { data: proposals } = await context.supabase
      .from("proposals")
      .select("id, title, fee_structure, status, recipient_email, sent_at, created_at, body, scope")
      .eq("client_id", client.id)
      .order("created_at", { ascending: false })
      .limit(500);

    return {
      client,
      inquiries: (inquiries ?? []) as ClientActivity["inquiries"],
      assessments: (assessments ?? []) as ClientActivity["assessments"],
      proposals: (proposals ?? []) as ClientActivity["proposals"],
    };
  });

export const listClientSuggestions = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }): Promise<{ suggestions: ClientSuggestion[] }> => {
    const [{ data: clients }, { data: inquiries }, { data: assessments }] = await Promise.all([
      context.supabase.from("clients").select("email, company, name"),
      context.supabase
        .from("contact_inquiries")
        .select("name, email, company, practice_area, created_at")
        .order("created_at", { ascending: false })
        .limit(200),
      context.supabase
        .from("risk_assessments")
        .select("organization, industry, jurisdictions, created_at")
        .order("created_at", { ascending: false })
        .limit(200),
    ]);

    const known = new Set<string>();
    for (const row of clients ?? []) {
      if (row.email) known.add(`e:${row.email.toLowerCase()}`);
      if (row.company) known.add(`c:${row.company.toLowerCase()}`);
      if (row.name) known.add(`c:${row.name.toLowerCase()}`);
    }

    const suggestions = new Map<string, ClientSuggestion>();

    for (const row of inquiries ?? []) {
      const email = (row.email ?? "").toLowerCase();
      const company = (row.company ?? "").trim();
      if (!email) continue;
      if (known.has(`e:${email}`) || (company && known.has(`c:${company.toLowerCase()}`))) continue;
      if (suggestions.has(`e:${email}`)) continue;
      suggestions.set(`e:${email}`, {
        name: row.name ?? email,
        email: row.email ?? "",
        company,
        industry: "",
        jurisdictions: "",
        reason: `Contact inquiry · ${row.practice_area ?? "General"}`,
      });
    }

    for (const row of assessments ?? []) {
      const org = (row.organization ?? "").trim();
      if (!org) continue;
      const key = `c:${org.toLowerCase()}`;
      if (known.has(key) || suggestions.has(key)) continue;
      const alreadyByEmail = Array.from(suggestions.values()).some(
        (item) => item.company.toLowerCase() === org.toLowerCase(),
      );
      if (alreadyByEmail) continue;
      suggestions.set(key, {
        name: org,
        email: "",
        company: org,
        industry: row.industry ?? "",
        jurisdictions: row.jurisdictions ?? "",
        reason: "Completed an AI Program Assessment",
      });
    }

    return { suggestions: Array.from(suggestions.values()).slice(0, 25) };
  });
