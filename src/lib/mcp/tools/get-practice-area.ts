import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { servicePages } from "@/lib/services";

export default defineTool({
  name: "get_capability",
  title: "Get capability details",
  description:
    "Get Venus AI capability details, including services, outcomes, process, and FAQs. Omit the slug to list all capabilities.",
  inputSchema: {
    slug: z
      .enum(["strategy", "implementation", "governance", "tools"])
      .optional()
      .describe("Capability slug. Omit to return all capabilities."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: ({ slug }) => {
    const rows = servicePages
      .filter((p) => !slug || p.slug === slug)
      .map((p) => ({
        slug: p.slug,
        title: p.title,
        headline: p.headline,
        intro: p.intro,
        services: p.services,
        outcomes: p.outcomes,
        process: p.process,
        faqs: p.faqs,
      }));
    return {
      content: [{ type: "text", text: JSON.stringify(rows, null, 2) }],
      structuredContent: { count: rows.length, capabilities: rows },
    };
  },
});
