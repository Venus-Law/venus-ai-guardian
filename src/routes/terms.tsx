import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/LegalPage";
import { breadcrumbScript } from "@/lib/breadcrumbs";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Use | Venus Law" },
      {
        name: "description",
        content:
          "The terms that govern your use of the Venus Law website, including our AI tools, content ownership, and disclaimers.",
      },
      { property: "og:title", content: "Terms of Use | Venus Law" },
      {
        property: "og:description",
        content:
          "Rules for using the Venus Law website and its AI tools, plus important disclaimers about legal advice.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [breadcrumbScript([{ name: "Terms of Use", path: "/terms" }])],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Terms of Use"
      intro="These terms govern your use of the Venus Law website and the tools available on it. By using the site, you agree to them. If you do not agree, please do not use the site."
      updated="August 21, 2026"
      sections={[
        {
          heading: "Informational purposes only",
          paragraphs: [
            "Everything on this site — including practice area pages, representative matters, fee structures, articles, and AI tool output — is general information, not legal advice. It may not reflect the most current law and may not apply to your situation. Do not act or refrain from acting based on this site without consulting qualified counsel.",
          ],
        },
        {
          heading: "No attorney-client relationship",
          paragraphs: [
            "Using this site, submitting a form, or running one of our tools does not create an attorney-client relationship. We take on clients only after a conflicts check and a signed engagement letter. Information you send before then is not treated as confidential or privileged.",
          ],
        },
        {
          heading: "Using the AI tools",
          bullets: [
            "The policy generator, risk assessment, knowledge assistant, and related tools produce automated drafts that require review by a qualified professional before use.",
            "Do not submit confidential, privileged, trade secret, or sensitive personal information into these tools.",
            "You are responsible for the inputs you provide and for how you use any output.",
            "Do not use the tools to break the law, infringe rights, or attempt to disrupt, probe, or overload the site.",
          ],
        },
        {
          heading: "Representative matters and results",
          paragraphs: [
            "Descriptions of prior matters are anonymized and simplified. Prior results do not guarantee or predict a similar outcome in any future matter.",
          ],
        },
        {
          heading: "Intellectual property",
          paragraphs: [
            "The content, design, text, and graphics on this site are owned by Venus Law or used with permission. You may view and print pages for your own reference. Reproducing, republishing, or distributing site content for other purposes requires our written permission. Trademarks shown belong to their respective owners.",
          ],
        },
        {
          heading: "Third-party links and embeds",
          paragraphs: [
            "Some pages link to or embed third-party tools and websites. We do not control that content and are not responsible for it. Your use of a third-party service is governed by that provider's own terms and privacy policy.",
          ],
        },
        {
          heading: "Availability and disclaimers",
          paragraphs: [
            "The site is provided on an \"as is\" and \"as available\" basis. We do not warrant that it will be uninterrupted, error-free, or that content or tool output will be accurate or complete. To the fullest extent permitted by law, Venus Law is not liable for any loss arising from your use of this site.",
          ],
        },
        {
          heading: "Jurisdiction and advertising notice",
          paragraphs: [
            "This site may be considered attorney advertising in some jurisdictions. Our attorneys are licensed to practice only in the jurisdictions where they are admitted, and nothing here is an offer to practice law where we are not admitted. These terms are governed by the laws of the State of California, without regard to conflict of laws rules.",
          ],
        },
        {
          heading: "Changes to these terms",
          paragraphs: [
            "We may revise these terms at any time. Continued use of the site after a change means you accept the revised terms. The date at the top of the page shows when they were last revised.",
          ],
        },
      ]}
    />
  );
}
