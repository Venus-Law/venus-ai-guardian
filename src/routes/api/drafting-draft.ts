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
  docType: z.string().min(2).max(160),
  matterName: z.string().max(200).optional().default(""),
  parties: z.string().max(400).optional().default(""),
  counterpartyRole: z.string().max(120).optional().default(""),
  jurisdictions: z.string().max(300).optional().default(""),
  riskPosture: z.string().max(120).optional().default(""),
  commercialTerms: z.string().max(4000).optional().default(""),
  dataAndAi: z.string().max(4000).optional().default(""),
  constraints: z.string().max(4000).optional().default(""),
  precedents: z
    .array(
      z.object({
        name: z.string().max(200),
        jurisdiction: z.string().max(120),
        posture: z.string().max(120),
        description: z.string().max(600),
      }),
    )
    .max(6)
    .default([]),
  clauses: z
    .array(
      z.object({
        label: z.string().max(160),
        standard: z.string().max(600),
        fallback: z.string().max(600),
        useFallback: z.boolean().default(false),
      }),
    )
    .max(20)
    .default([]),
  standards: z.array(z.string().max(160)).max(20).default([]),
  reviewer: z.string().max(120).optional().default(""),
});

export const Route = createFileRoute("/api/drafting-draft")({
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
              "You are a senior drafting consultant at Venus AI, an AI governance, data protection, and IP consultancy.",
              "You assemble structured FIRST DRAFTS of contracts, policies, and governance documents from an intake brief, a selected precedent baseline, and pre-approved clause positions.",
              "You are not providing legal advice or legal representation. Every draft is a starting point that must be reviewed and finalized by a qualified attorney chosen by the user.",
              "Output Markdown only. Open with a 'Draft header' block listing: document type, matter, parties, governing law, precedent baseline(s) used, risk posture, and the assigned reviewer.",
              "Then output the document body with numbered sections and sub-sections, defined terms capitalized and used consistently, and correct internal cross-references.",
              "Draft each selected clause position using the organization's stated standard position, or the fallback position when the intake says the fallback is selected. Do not invent positions outside those inputs without flagging them.",
              "After each clause that carries judgment, insert an indented risk note in the form: > **Risk note:** ... and mark unresolved items as **[DECISION NEEDED: ...]**.",
              "Finish with three sections: 'Risk flag summary' (table of clause, position used, risk level, open question), 'Consistency & defined-term check' (defined terms used, any cross-reference or numbering issues detected), and 'Qualified review routing' (what the reviewer must confirm before use, with the intake brief summarized in bullets).",
              "Close with one line: this is an AI-assisted first draft for attorney review and finalization, not a finished document and not legal advice.",
            ].join(" "),
            prompt: [
              `Document type: ${input.docType}`,
              `Matter: ${input.matterName || "Not specified"}`,
              `Parties: ${input.parties || "Not specified"}`,
              `Our client's role / posture toward counterparty: ${input.counterpartyRole || "Not specified"}`,
              `Governing law and jurisdictions in scope: ${input.jurisdictions || "Not specified"}`,
              `Risk posture: ${input.riskPosture || "Balanced"}`,
              `Standards and laws to align with: ${input.standards.join(", ") || "Use judgment based on the jurisdictions above"}`,
              `Commercial terms and deal facts: ${input.commercialTerms || "Not specified"}`,
              `Data, personal information, and AI systems involved: ${input.dataAndAi || "Not specified"}`,
              `Constraints, must-haves, and known counterparty objections: ${input.constraints || "None"}`,
              `Assigned reviewing attorney: ${input.reviewer || "Unassigned — flag this"}`,
              "",
              "Precedent baseline(s) selected from the approved library:",
              input.precedents.length
                ? input.precedents
                    .map(
                      (precedent) =>
                        `- ${precedent.name} (${precedent.jurisdiction}, ${precedent.posture}): ${precedent.description}`,
                    )
                    .join("\n")
                : "- None selected; note this as a gap and draft from neutral market-standard structure.",
              "",
              "Clause positions to assemble:",
              input.clauses.length
                ? input.clauses
                    .map(
                      (clause) =>
                        `- ${clause.label} — use the ${clause.useFallback ? "FALLBACK" : "STANDARD"} position. Standard: ${clause.standard} Fallback: ${clause.fallback}`,
                    )
                    .join("\n")
                : "- None selected; assemble the clauses the document type ordinarily requires and flag each as unreviewed.",
            ].join("\n"),
          });

          return result.toTextStreamResponse();
        } catch (error) {
          console.error("[drafting-draft]", error);
          return aiErrorResponse(error);
        }
      },
    },
  },
});
