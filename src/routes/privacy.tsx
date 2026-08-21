import { createFileRoute } from "@tanstack/react-router";

import { LegalPage } from "@/components/LegalPage";
import { breadcrumbScript } from "@/lib/breadcrumbs";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | Venus Law" },
      {
        name: "description",
        content:
          "How Venus Law collects, uses, and protects information submitted through this website, including contact inquiries and AI tool inputs.",
      },
      { property: "og:title", content: "Privacy Policy | Venus Law" },
      {
        property: "og:description",
        content:
          "Our website privacy practices: what we collect, why, how long we keep it, and the choices available to you.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [breadcrumbScript([{ name: "Privacy Policy", path: "/privacy" }])],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Privacy Policy"
      intro="This policy explains what information Venus Law collects through this website, how we use it, and the choices you have. It applies to this site only, not to information exchanged under a signed engagement letter."
      updated="August 21, 2026"
      sections={[
        {
          heading: "1. Scope of this policy",
          paragraphs: [
            "Venus Law (\"Venus Law,\" \"we,\" \"us,\" or \"our\") is a boutique law firm advising on intellectual property, data privacy and protection, and AI operations, governance, and strategy. This policy describes how we handle information collected through this website, including our contact forms, AI tools, search, and knowledge assistant.",
            "It does not cover information exchanged with us under a signed engagement letter. Client information is governed by our engagement terms and by the professional duties of confidentiality that apply to lawyers.",
          ],
        },
        {
          heading: "Information we collect",
          paragraphs: [
            "We collect information you choose to give us and a limited amount of technical information generated when you use the site.",
          ],
          bullets: [
            "Contact details you submit through our forms — name, email address, company, practice area of interest, and the message you write.",
            "Content you enter into the AI tools on this site, such as policy generator inputs, risk assessment answers, and questions asked of the knowledge assistant.",
            "Materials you upload to the knowledge base, if you have been given access to that area.",
            "Standard technical data your browser sends, such as IP address, browser type, and pages visited, used to operate and secure the site.",
          ],
        },
        {
          heading: "How we use information",
          bullets: [
            "To respond to your inquiry and evaluate a possible engagement.",
            "To generate the output you requested from an AI tool and to return it to you.",
            "To operate, maintain, secure, and improve the website.",
            "To meet professional, legal, and recordkeeping obligations.",
          ],
        },
        {
          heading: "AI tools on this site",
          paragraphs: [
            "Some features on this site send the text you enter to a third-party AI model provider so it can generate a response. Do not enter confidential, privileged, or personally sensitive information into these tools.",
            "Output from these tools is a draft for informational purposes. It is not legal advice and is not reviewed by an attorney unless you engage us to do so.",
          ],
        },
        {
          heading: "Sharing",
          paragraphs: [
            "We do not sell your information. We share it only with service providers who host this site, deliver email, or supply the AI models behind our tools, and only as needed for those services. We may also disclose information where required by law or professional obligation.",
          ],
        },
        {
          heading: "Retention and security",
          paragraphs: [
            "We keep website inquiries for as long as needed to respond and to maintain our business records, then delete or archive them. We use reasonable administrative and technical measures to protect information on this site. No method of transmission or storage is perfectly secure.",
          ],
        },
        {
          heading: "No attorney-client relationship",
          paragraphs: [
            "Sending an inquiry through this site does not create an attorney-client relationship and does not make your message privileged. An engagement begins only when we have run a conflicts check and both of us have signed an engagement letter. Please do not send confidential information before then.",
          ],
        },
        {
          heading: "Your choices",
          paragraphs: [
            "You may ask us to access, correct, or delete the information you submitted through this site, and you may ask us to stop contacting you. Depending on where you live, you may have additional rights under laws such as the GDPR or the CCPA. Email us and we will respond within a reasonable time.",
          ],
        },
        {
          heading: "Changes to this policy",
          paragraphs: [
            "We may update this policy as the site or our practices change. The date at the top of the page shows when it was last revised.",
          ],
        },
      ]}
    />
  );
}
