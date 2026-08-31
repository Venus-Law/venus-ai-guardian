import { createFileRoute } from "@tanstack/react-router";
import { streamText } from "ai";
import { z } from "zod";

import {
  CHAT_MODEL,
  aiErrorResponse,
  createLovableAiGatewayProvider,
  embedTexts,
  getLovableAiGatewayRunId,
  getLovableApiKey,
} from "@/lib/ai-gateway.server";

const schema = z.object({
  question: z.string().min(3).max(1000),
  history: z
    .array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().max(6000) }))
    .max(10)
    .default([]),
});

type Match = {
  id: string;
  source: string;
  title: string;
  url: string | null;
  content: string;
  similarity: number;
};

export const Route = createFileRoute("/api/kb-ask")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const input = schema.parse(await request.json());
          const apiKey = getLovableApiKey();
          const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

          const [vector] = await embedTexts([input.question]);
          const { data, error } = await supabaseAdmin.rpc("match_kb_documents", {
            query_embedding: JSON.stringify(vector),
            match_count: 8,
          });
          if (error) throw new Error(error.message);

          const matches = ((data ?? []) as Match[]).filter((match) => match.similarity > 0.25);

          const context = matches
            .map(
              (match, index) =>
                `[${index + 1}] ${match.title} (${match.source}${match.url ? `, ${match.url}` : ""})\n${match.content}`,
            )
            .join("\n\n---\n\n");

          const gateway = createLovableAiGatewayProvider(
            apiKey,
            getLovableAiGatewayRunId(request),
          );

          const result = streamText({
            model: gateway(CHAT_MODEL),
            system: [
              "You are the Venus AI Consulting knowledge assistant. Venus AI Consulting is a boutique firm handling intellectual property, data privacy, and AI governance.",
              "Answer only from the supplied context passages. If the context does not cover the question, say so plainly and suggest contacting Venus AI Consulting.",
              "Cite the passages you used as bracketed numbers, e.g. [2], and finish with a 'Sources' list naming the titles and links you cited.",
              "Be concise: a short direct answer first, then supporting detail. Markdown is fine.",
              "Never invent case outcomes, fees, or legal conclusions. Note that this is general information, not legal advice, when the question seeks advice.",
            ].join(" "),
            messages: [
              ...input.history.map((message) => ({
                role: message.role,
                content: message.content,
              })),
              {
                role: "user" as const,
                content: `Context passages:\n\n${context || "(no matching passages)"}\n\nQuestion: ${input.question}`,
              },
            ],
          });

          const sources = matches.map((match) => ({
            title: match.title,
            url: match.url,
            source: match.source,
          }));

          return result.toTextStreamResponse({
            headers: {
              "X-KB-Sources": encodeURIComponent(JSON.stringify(sources)),
              "Access-Control-Expose-Headers": "X-KB-Sources",
            },
          });
        } catch (error) {
          console.error("[kb-ask]", error);
          return aiErrorResponse(error);
        }
      },
    },
  },
});
