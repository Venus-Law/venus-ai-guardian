import { createFileRoute } from "@tanstack/react-router";
import { streamText } from "ai";
import { z } from "zod";

import {
  CHAT_MODEL,
  aiErrorResponse,
  createLovableAiGatewayProvider,
  getLovableAiGatewayRunId,
  getLovableApiKey,
} from "@/lib/ai-gateway.server";
import { getSuiteTool } from "@/lib/prompting-suite";

const schema = z.object({
  toolId: z.string(),
  messages: z
    .array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().max(20000) }))
    .min(1)
    .max(20),
});

export const Route = createFileRoute("/api/prompting-suite")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const input = schema.parse(await request.json());
          const tool = getSuiteTool(input.toolId);
          if (!tool) {
            return new Response(JSON.stringify({ error: "Unknown tool." }), {
              status: 400,
              headers: { "content-type": "application/json" },
            });
          }

          const gateway = createLovableAiGatewayProvider(
            getLovableApiKey(),
            getLovableAiGatewayRunId(request),
          );

          const result = streamText({
            model: gateway(CHAT_MODEL),
            system: tool.system,
            messages: input.messages,
          });

          return result.toTextStreamResponse();
        } catch (error) {
          console.error("[prompting-suite]", error);
          return aiErrorResponse(error);
        }
      },
    },
  },
});
