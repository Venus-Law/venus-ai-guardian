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
import { scoreVendorAssessment, vendorQuestions } from "@/lib/vendor-assessment";

const schema = z.object({
  vendor: z.string().max(200).optional().default(""),
  product: z.string().max(200).optional().default(""),
  useCase: z.string().max(600).optional().default(""),
  dataTypes: z.string().max(300).optional().default(""),
  answers: z.record(z.string(), z.string()),
});

export const Route = createFileRoute("/api/vendor-report")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const input = schema.parse(await request.json());
          const score = scoreVendorAssessment(input.answers);
          const apiKey = getLovableApiKey();
          const gateway = createLovableAiGatewayProvider(
            apiKey,
            getLovableAiGatewayRunId(request),
          );

          const responses = vendorQuestions
            .map((question) => {
              const option = question.options.find(
                (item) => item.value === input.answers[question.id],
              );
              return `- [${question.dimension}] ${question.question}\n  Answer: ${option?.label ?? "Not answered"} (risk score ${option?.score ?? 3}/3)`;
            })
            .join("\n");

          const result = streamText({
            model: gateway(CHAT_MODEL),
            system: [
              "You are a senior AI governance and implementation consultant at Venus AI writing a vendor AI assessment for technology, procurement, operations, and risk leaders.",
              "Write in Markdown, plain professional English, no filler.",
              "Use exactly these sections: ## Executive summary; ## Vendor risk scorecard; ## Top findings; ## Top priority; ## Contract requirements before approval; ## Recommended next steps; ## Decision record.",
              "In 'Top findings', give each finding a heading, a one-line 'Why it matters', and a concrete remediation.",
              "In 'Top priority', name the single most important issue to resolve before signing and state the required fix in one sentence.",
              "In 'Contract requirements', list the specific terms needed before approval (e.g. no training on customer data, deletion within 30 days, sub-processor change notice, data-breach liability carve-out).",
              "Every next step must have an owner role and a rough effort level (light / moderate / heavy).",
              "In 'Decision record', recommend one of: Approve, Approve with conditions, or Decline — with the reasoning preserved.",
              "Be candid about weak areas; do not soften them. End with one line noting this is an assessment, not legal advice.",
            ].join(" "),
            prompt: [
              `Vendor: ${input.vendor || "Not specified"}`,
              `Product: ${input.product || "Not specified"}`,
              `Intended use: ${input.useCase || "Not specified"}`,
              `Data the tool will touch: ${input.dataTypes || "Not specified"}`,
              `Overall risk score: ${score.total}/${score.max} (${score.percent}% of maximum risk) — tier: ${score.tier}`,
              `Dimension scores (higher = more risk): ${score.dimensions
                .map((d) => `${d.dimension} ${d.percent}%`)
                .join("; ")}`,
              "",
              "Questionnaire responses:",
              responses,
            ].join("\n"),
          });

          return result.toTextStreamResponse();
        } catch (error) {
          console.error("[vendor-report]", error);
          return aiErrorResponse(error);
        }
      },
    },
  },
});
