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
import { riskQuestions, scoreAssessment } from "@/lib/risk-assessment";

const schema = z.object({
  organization: z.string().max(200).optional().default(""),
  industry: z.string().max(200).optional().default(""),
  jurisdictions: z.string().max(300).optional().default(""),
  answers: z.record(z.string(), z.string()),
});

export const Route = createFileRoute("/api/risk-report")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const input = schema.parse(await request.json());
          const score = scoreAssessment(input.answers);
          const apiKey = getLovableApiKey();
          const gateway = createLovableAiGatewayProvider(
            apiKey,
            getLovableAiGatewayRunId(request),
          );

          const responses = riskQuestions
            .map((question) => {
              const option = question.options.find(
                (item) => item.value === input.answers[question.id],
              );
              return `- [${question.section}] ${question.question}\n  Answer: ${option?.label ?? "Not answered"} (risk score ${option?.score ?? 3}/3)`;
            })
            .join("\n");

          const result = streamText({
            model: gateway(CHAT_MODEL),
            system: [
              "You are a senior AI governance counsel at Venus AI Consulting writing a risk assessment report for a client's in-house legal and compliance team.",
              "Write in Markdown, plain professional English, no filler.",
              "Use exactly these sections: ## Executive summary; ## Risk profile by domain; ## Top findings; ## Recommended next steps (0-30 days / 30-90 days / 90-180 days); ## Standards to map against; ## What we would need from you.",
              "In 'Top findings', give each finding a heading, a one-line 'Why it matters', and a concrete remediation.",
              "Every next step must have an owner role and a rough effort level (light / moderate / heavy).",
              "Reference NIST AI RMF, ISO/IEC 42001, the EU AI Act, and applicable US state privacy laws only where genuinely relevant to the answers given.",
              "When the jurisdiction is 'US' (without a specific state), treat it as covering all US federal and state jurisdictions, including but not limited to California (CCPA/CPRA), Colorado (CPA), Virginia (VCDPA), Connecticut (CTDPA), Utah (UCPA), Texas, New York, Illinois (BIPA), and any other emerging state AI or privacy laws. Discuss the full US regulatory landscape rather than a single state.",
              "Be candid about weak areas; do not soften them. End with one line noting this is an assessment, not legal advice.",
            ].join(" "),
            prompt: [
              `Organization: ${input.organization || "Not specified"}`,
              `Industry: ${input.industry || "Not specified"}`,
              `Jurisdictions: ${input.jurisdictions || "Not specified"}`,
              `Overall risk score: ${score.total}/${score.max} (${score.percent}% of maximum risk) — tier: ${score.tier}`,
              `Domain scores (higher = more risk): ${score.sections
                .map((section) => `${section.section} ${section.percent}%`)
                .join("; ")}`,
              "",
              "Questionnaire responses:",
              responses,
            ].join("\n"),
            onFinish: async ({ text }) => {
              // Persist the completed assessment so it can be revisited later.
              try {
                const { supabaseAdmin } = await import(
                  "@/integrations/supabase/client.server"
                );
                const { error: saveError } = await supabaseAdmin
                  .from("risk_assessments")
                  .insert({
                    organization: input.organization,
                    industry: input.industry,
                    jurisdictions: input.jurisdictions,
                    answers: input.answers,
                    score,
                    risk_tier: score.tier,
                    risk_percent: score.percent,
                    report: text,
                  });
                if (saveError) console.error("[risk-report] save failed", saveError);
              } catch (saveError) {
                console.error("[risk-report] save failed", saveError);
              }
            },
          });

          return result.toTextStreamResponse();
        } catch (error) {
          console.error("[risk-report]", error);
          return aiErrorResponse(error);
        }
      },
    },
  },
});
