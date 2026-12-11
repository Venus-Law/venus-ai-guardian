import { createFileRoute } from "@tanstack/react-router";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { AiProgramAssessment } from "@/components/AiProgramAssessment";
import { ToolPrivacyNotice } from "@/components/ToolPrivacyNotice";
import { breadcrumbScript } from "@/lib/breadcrumbs";

export const Route = createFileRoute("/risk-assessment")({
  head: () => ({
    meta: [
      { title: "AI Governance Risk Assessment | Venus AI" },
      {
        name: "description",
        content:
          "A guided 16-question AI governance assessment that scores your program by domain and returns a structured risk report with prioritized next steps.",
      },
      { property: "og:title", content: "AI Governance Risk Assessment | Venus AI" },
      {
        property: "og:description",
        content:
          "Answer a short questionnaire and get a scored risk profile plus a 0-30, 30-90, and 90-180 day remediation plan.",
      },
      { property: "og:type", content: "website" },
       { property: "og:url", content: "https://www.venusaipros.com/risk-assessment" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
     links: [{ rel: "canonical", href: "https://www.venusaipros.com/risk-assessment" }],
    scripts: [breadcrumbScript([{ name: "AI Tools", path: "/ai-tools" }, { name: "AI Governance Risk Assessment", path: "/risk-assessment" }])],
  }),
  component: RiskAssessmentPage,
});

function RiskAssessmentPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="bg-primary">
        <div className="mx-auto max-w-7xl px-4 pb-16 pt-20 sm:px-6 sm:pb-20 sm:pt-28 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-display text-sm font-semibold uppercase tracking-wider text-primary-foreground/70">
              AI Program Assessment
            </p>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight text-primary-foreground sm:text-5xl">
              Find out where your AI program actually stands.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-primary-foreground/80">
              Sixteen questions across governance, inventory, data, vendors, testing, and people.
              You get a scored risk profile by domain and a written report with sequenced next
              steps.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
           <div className="mb-6">
             <ToolPrivacyNotice stored storedDetail="Your answers and generated report are saved for authorized Venus AI review until deleted by an administrator." />
           </div>
          <AiProgramAssessment idPrefix="risk" />

          <p className="mt-6 text-xs text-muted-foreground">
             This assessment produces general information for planning purposes and is not legal advice. Submitting it
             does not create a consulting engagement.
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
