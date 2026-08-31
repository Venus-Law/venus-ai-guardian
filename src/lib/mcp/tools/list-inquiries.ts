import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { supabaseForUser } from "../supabase";

export default defineTool({
  name: "list_inquiries",
  title: "List contact inquiries",
  description:
    "List contact form inquiries submitted to Venus AI Consulting, newest first. Requires an admin account; optionally filter by service area or a search term matching name, email, company, or message.",
  inputSchema: {
    practice_area: z
      .string()
      .optional()
      .describe("Filter to one service area, e.g. 'Intellectual Property'."),
    search: z.string().optional().describe("Free-text search over name, email, company, and message."),
    limit: z.number().int().min(1).max(100).optional().describe("Maximum rows to return (default 25)."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: async ({ practice_area, search, limit }, ctx) => {
    if (!ctx.isAuthenticated()) {
      return { content: [{ type: "text", text: "Not authenticated" }], isError: true };
    }
    const supabase = supabaseForUser(ctx);
    let query = supabase
      .from("contact_inquiries")
      .select("id, name, email, company, practice_area, message, created_at")
      .order("created_at", { ascending: false })
      .limit(limit ?? 25);

    if (practice_area) query = query.eq("practice_area", practice_area);
    if (search) {
      const term = `%${search}%`;
      query = query.or(
        `name.ilike.${term},email.ilike.${term},company.ilike.${term},message.ilike.${term}`,
      );
    }

    const { data, error } = await query;
    if (error) return { content: [{ type: "text", text: error.message }], isError: true };

    const rows = data ?? [];
    return {
      content: [
        {
          type: "text",
          text: rows.length
            ? JSON.stringify(rows, null, 2)
            : "No inquiries matched (or this account is not an admin).",
        },
      ],
      structuredContent: { count: rows.length, inquiries: rows },
    };
  },
});
