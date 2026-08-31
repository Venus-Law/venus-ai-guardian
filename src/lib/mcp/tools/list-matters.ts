import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { matters } from "@/lib/matters";

export default defineTool({
  name: "list_matters",
  title: "List representative matters",
  description:
    "List Venus AI Consulting's published representative matters (anonymized engagements), optionally filtered by category such as Intellectual Property, Data Privacy, or AI Governance.",
  inputSchema: {
    category: z.string().optional().describe("Filter by matter category."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: ({ category }) => {
    const rows = matters
      .filter((m) => !category || m.category.toLowerCase().includes(category.toLowerCase()))
      .map((m) => ({
        slug: m.slug,
        title: m.title,
        category: m.category,
        summary: m.summary,
        client: m.client,
        outcomes: m.outcomes,
      }));
    return {
      content: [{ type: "text", text: JSON.stringify(rows, null, 2) }],
      structuredContent: { count: rows.length, matters: rows },
    };
  },
});
