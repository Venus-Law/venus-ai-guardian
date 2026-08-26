import { defineTool } from "@lovable.dev/mcp-js";
import { z } from "zod";
import { practiceAreaPages } from "@/lib/practice-areas";

export default defineTool({
  name: "get_practice_area",
  title: "Get practice area details",
  description:
    "Get Venus Law practice-area content (services, outcomes, process, and FAQs). Omit the slug to list all practice areas.",
  inputSchema: {
    slug: z
      .enum(["/intellectual-property", "/data-privacy", "/ai-governance"])
      .optional()
      .describe("Practice area route slug. Omit to return all practice areas."),
  },
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  handler: ({ slug }) => {
    const rows = practiceAreaPages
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
      structuredContent: { count: rows.length, practiceAreas: rows },
    };
  },
});
