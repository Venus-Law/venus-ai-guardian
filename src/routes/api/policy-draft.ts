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

const schema = z.object({
  docType: z.string().min(2).max(120),
  organization: z.string().max(200).optional().default(""),
  industry: z.string().max(200).optional().default(""),
  jurisdictions: z.string().max(300).optional().default(""),
  orgSize: z.string().max(100).optional().default(""),
  riskPosture: z.string().max(120).optional().default(""),
  standards: z.array(z.string().max(120)).max(20).default([]),
  dataTypes: z.array(z.string().max(120)).max(20).default([]),
  aiUseCases: z.string().max(4000).optional().default(""),
  notes: z.string().max(4000).optional().default(""),
});

export const Route = createFileRoute("/api/policy-draft")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const input = schema.parse(await request.json());
          const apiKey = getLovableApiKey();
          const gateway = createLovableAiGatewayProvider(
            apiKey,
            getLovableAiGatewayRunId(request),
          );

          const result = streamText({
            model: gateway(CHAT_MODEL),
            system: [
              "You are a senior lawyer at Venus AI, a boutique firm handling intellectual property, data privacy, and AI governance.",
              "You draft clear, usable internal policy documents for business, technology, governance, and compliance teams.",
              "Write in plain professional English, in Markdown, with numbered sections and short paragraphs.",
              "Structure every draft as: Purpose; Scope; Definitions; Roles and responsibilities; substantive requirements; Monitoring and enforcement; Review cadence; and an appendix listing open items the client must decide.",
              "Where a selected standard imposes a specific obligation, name the standard inline in brackets, e.g. [NIST AI RMF: GOVERN 1.1].",
              "Mark anything that needs a company-specific decision as **[DECISION NEEDED: ...]**.",
              "End with a short 'How to finalize this draft' checklist.",
              "Close with a one-line note that this is a starting draft for internal and legal review, not legal advice.",
            ].join(" "),
            prompt: [
              `Draft a: ${input.docType}`,
              `Organization: ${input.organization || "Not specified"}`,
              `Industry: ${input.industry || "Not specified"}`,
              `Size: ${input.orgSize || "Not specified"}`,
              `Jurisdictions / where people and data are located: ${input.jurisdictions || "Not specified"}`,
              `Risk posture: ${input.riskPosture || "Balanced"}`,
              `Standards and laws to align with: ${input.standards.join(", ") || "Use your judgment based on the jurisdictions above"}`,
              `Sensitive data categories involved: ${input.dataTypes.join(", ") || "Not specified"}`,
              `AI use cases in scope: ${input.aiUseCases || "Not specified"}`,
              `Additional context and constraints: ${input.notes || "None"}`,
            ].join("\n"),
          });

          return result.toTextStreamResponse();
        } catch (error) {
          console.error("[policy-draft]", error);
          return aiErrorResponse(error);
        }
      },
    },
  },
});
