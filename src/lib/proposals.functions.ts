import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

export type ProposalRow = {
  id: string;
  client_id: string;
  title: string;
  fee_structure: string;
  scope: string;
  body: string;
  status: string;
  recipient_email: string;
  sent_at: string | null;
  created_at: string;
  updated_at: string;
};

export type ProposalListRow = ProposalRow & { client_name: string; client_company: string };

const text = (value: unknown, max: number) => String(value ?? "").trim().slice(0, max);

export const listProposals = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }): Promise<{ proposals: ProposalListRow[] }> => {
    const { data, error } = await context.supabase
      .from("proposals")
      .select(
        "id, client_id, title, fee_structure, scope, body, status, recipient_email, sent_at, created_at, updated_at, clients(name, company)",
      )
      .order("created_at", { ascending: false })
      .limit(300);
    if (error) throw new Error(error.message);

    const rows = (data ?? []) as unknown as (ProposalRow & {
      clients: { name: string; company: string } | null;
    })[];

    return {
      proposals: rows.map(({ clients, ...row }) => ({
        ...row,
        client_name: clients?.name ?? "Unknown client",
        client_company: clients?.company ?? "",
      })),
    };
  });

export const saveProposal = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: {
    id?: string | undefined;
    clientId?: string | undefined;
    title?: string | undefined;
    feeStructure?: string | undefined;
    scope?: string | undefined;
    body?: string | undefined;
    recipientEmail?: string | undefined;
  }) => {
    if (!data?.id && !data?.clientId) throw new Error("Missing client");
    return {
      id: data.id ? String(data.id) : undefined,
      clientId: data.clientId ? String(data.clientId) : undefined,
      title: text(data.title, 200) || "Consulting proposal",
      feeStructure: text(data.feeStructure, 120),
      scope: text(data.scope, 5000),
      body: text(data.body, 100_000),
      recipientEmail: text(data.recipientEmail, 200),
    };
  })
  .handler(async ({ data, context }) => {
    const payload = {
      title: data.title,
      fee_structure: data.feeStructure,
      scope: data.scope,
      body: data.body,
      recipient_email: data.recipientEmail,
      updated_at: new Date().toISOString(),
    };

    if (data.id) {
      const { data: row, error } = await context.supabase
        .from("proposals")
        .update(payload)
        .eq("id", data.id)
        .select("id")
        .single();
      if (error) throw new Error(error.message);
      return { id: row.id as string };
    }

    const { data: row, error } = await context.supabase
      .from("proposals")
      .insert({ ...payload, client_id: data.clientId!, status: "draft" })
      .select("id")
      .single();
    if (error) throw new Error(error.message);
    return { id: row.id as string };
  });

export const setProposalStatus = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: { id: string; status: string }) => {
    if (!data?.id) throw new Error("Missing proposal id");
    const status = String(data.status);
    if (!["draft", "sent", "accepted", "declined"].includes(status)) {
      throw new Error("Unsupported status");
    }
    return { id: String(data.id), status };
  })
  .handler(async ({ data, context }) => {
    const { error } = await context.supabase
      .from("proposals")
      .update({ status: data.status, updated_at: new Date().toISOString() })
      .eq("id", data.id);
    if (error) throw new Error(error.message);
    return { ok: true as const };
  });

export const deleteProposal = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: { id: string }) => {
    if (!data?.id) throw new Error("Missing proposal id");
    return { id: String(data.id) };
  })
  .handler(async ({ data, context }) => {
    const { error } = await context.supabase.from("proposals").delete().eq("id", data.id);
    if (error) throw new Error(error.message);
    return { ok: true as const };
  });

export const draftProposal = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: {
    clientId?: string;
    feeStructure?: string;
    scope?: string;
    instructions?: string;
  }) => {
    if (!data?.clientId) throw new Error("Missing client");
    return {
      clientId: String(data.clientId),
      feeStructure: text(data.feeStructure, 120) || "Flat Fee Per Matter",
      scope: text(data.scope, 5000),
      instructions: text(data.instructions, 2000),
    };
  })
  .handler(async ({ data, context }) => {
    const { data: client, error } = await context.supabase
      .from("clients")
      .select("name, email, company, industry, jurisdictions, notes")
      .eq("id", data.clientId)
      .single();
    if (error) throw new Error(error.message);

    const org = client.company || client.name;
    const { data: assessments } = await context.supabase
      .from("risk_assessments")
      .select("risk_tier, risk_percent, report, created_at")
      .ilike("organization", org || "___no_match___")
      .order("created_at", { ascending: false })
      .limit(1);
    const assessment = assessments?.[0];

    const { streamText } = await import("ai");
    const { createLovableAiGatewayProvider, getLovableApiKey, CHAT_MODEL } = await import(
      "./ai-gateway.server"
    );
    const gateway = createLovableAiGatewayProvider(getLovableApiKey());

    const result = streamText({
      model: gateway(CHAT_MODEL),
      system: [
        "You draft consulting proposals for Venus AI Consulting, a boutique consulting firm advising on intellectual property, data privacy and protection, and AI operations, governance, and strategy.",
        "Venus AI Consulting is NOT a law firm: never use law-firm framing, never promise legal representation or legal advice, and refer to service areas and statements of work rather than practice areas.",
        "Write in clear, plain, professional English. Output Markdown with these sections: Overview, Understanding of Your Needs, Proposed Scope of Work, Approach and Timeline, Fees and Terms, Next Steps.",
        "Be concrete but never invent facts, dates, prices, or credentials that were not provided. Where a number is needed and unknown, use a clearly marked placeholder like [fee to confirm].",
      ].join(" "),
      prompt: [
        `Client contact: ${client.name}`,
        client.company ? `Organization: ${client.company}` : "",
        client.industry ? `Industry: ${client.industry}` : "",
        client.jurisdictions ? `Jurisdictions: ${client.jurisdictions}` : "",
        client.notes ? `Internal notes: ${client.notes}` : "",
        `Preferred fee structure: ${data.feeStructure}`,
        data.scope ? `Requested scope: ${data.scope}` : "",
        data.instructions ? `Additional instructions: ${data.instructions}` : "",
        assessment
          ? `Their AI Program Assessment result: ${assessment.risk_tier} risk at ${assessment.risk_percent}%. Report excerpt:\n${String(assessment.report).slice(0, 6000)}`
          : "No assessment on file for this client.",
      ]
        .filter(Boolean)
        .join("\n"),
    });

    const body = await result.text;
    return { body };
  });

export const sendProposal = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((data: { id: string; recipientEmail?: string; message?: string }) => {
    if (!data?.id) throw new Error("Missing proposal id");
    return {
      id: String(data.id),
      recipientEmail: text(data.recipientEmail, 200),
      message: text(data.message, 2000),
    };
  })
  .handler(async ({ data, context }) => {
    const { data: proposal, error } = await context.supabase
      .from("proposals")
      .select("id, title, body, fee_structure, recipient_email, clients(name, email)")
      .eq("id", data.id)
      .single();
    if (error) throw new Error(error.message);

    const client = (proposal as unknown as { clients: { name: string; email: string } | null })
      .clients;
    const to = data.recipientEmail || proposal.recipient_email || client?.email || "";
    if (!to || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(to)) {
      throw new Error("A valid recipient email address is required");
    }

    const { sendTemplateEmail } = await import("./email-templates/send-email");
    const result = await sendTemplateEmail("consulting-proposal", to, {
      idempotencyKey: `proposal-${proposal.id}-${Date.now()}`,
      replyTo: "mthorner@legalvenus.com",
      templateData: {
        recipientName: client?.name ?? "",
        title: proposal.title,
        feeStructure: proposal.fee_structure,
        message: data.message,
        body: proposal.body,
      },
    });

    if (!result.sent) {
      return { sent: false as const, reason: result.reason };
    }

    const { error: updateError } = await context.supabase
      .from("proposals")
      .update({
        status: "sent",
        sent_at: new Date().toISOString(),
        recipient_email: to,
        updated_at: new Date().toISOString(),
      })
      .eq("id", proposal.id);
    if (updateError) throw new Error(updateError.message);

    return { sent: true as const, to };
  });
