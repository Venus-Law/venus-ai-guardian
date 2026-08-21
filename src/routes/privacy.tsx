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
          heading: "2. Information we collect",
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
          heading: "3. How we use information",
          paragraphs: [
            "We use the information above for the following purposes, and we do not use it for unrelated purposes without telling you first.",
          ],
          bullets: [
            "To respond to your inquiry, answer questions, and evaluate a possible engagement, including running a conflicts check.",
            "To generate the output you requested from an AI tool and return it to you.",
            "To operate, maintain, troubleshoot, secure, and improve the website and its tools.",
            "To send you information you asked for about our services.",
            "To meet professional, legal, tax, and recordkeeping obligations, and to establish or defend legal claims.",
          ],
        },
        {
          heading: "4. Legal bases for processing",
          paragraphs: [
            "Where the GDPR or a similar law applies to you, we rely on the following bases: your consent, where you voluntarily submit a form or enter content into a tool; our legitimate interests in operating a secure, useful website and responding to business inquiries; steps taken at your request before entering into a contract; and compliance with legal obligations. You may withdraw consent at any time, which does not affect processing already carried out.",
          ],
        },
        {
          heading: "5. Cookies and analytics",
          paragraphs: [
            "This site uses only the cookies and local storage needed to make it work — for example, keeping an administrator signed in to internal pages. We do not use advertising cookies and we do not sell or share information for cross-context behavioral advertising.",
            "Your browser sends standard log data with every request, such as IP address, browser type, referring page, and time of visit. We use this to keep the site running and to detect abuse, and we do not use it to build marketing profiles about you.",
          ],
        },
        {
          heading: "6. AI tools on this site",
          paragraphs: [
            "Features such as the policy draft generator, AI governance risk assessment, and knowledge assistant send the text you enter to a third-party AI model provider so it can generate a response. That provider processes your input to return the result.",
            "Do not enter confidential, privileged, trade secret, or sensitive personal information into these tools. If you have been given access to the internal knowledge base, only upload materials you are authorized to upload.",
            "Output from these tools is an automated draft for informational purposes. It is not legal advice, and it is not reviewed by an attorney unless you engage us to do so.",
          ],
        },
        {
          heading: "7. How we share information",
          paragraphs: [
            "We do not sell your personal information, and we do not rent or trade it. We share it only in these situations:",
          ],
          bullets: [
            "With service providers who host this website, run our database, deliver email, or supply the AI models behind our tools — limited to what they need to perform that service for us.",
            "With professional advisors, such as accountants or insurers, where reasonably necessary.",
            "Where required by law, court order, subpoena, or a regulatory or professional obligation.",
            "To protect the rights, safety, or property of Venus Law, our clients, or the public, including investigating suspected fraud or abuse of the site.",
            "In connection with a reorganization of the firm, subject to the confidentiality duties that apply to a law practice.",
          ],
        },
        {
          heading: "8. International visitors",
          paragraphs: [
            "Venus Law is based in the United States, and information submitted through this site is processed in the United States and in other countries where our service providers operate. Privacy laws in those countries may differ from those where you live. If you contact us from outside the United States, you understand that your information will be transferred and processed in the United States.",
          ],
        },
        {
          heading: "9. Retention",
          paragraphs: [
            "We keep website inquiries for as long as needed to respond and to maintain our business and conflicts records, and then delete or archive them. Inputs to the AI tools are retained only as needed to deliver the feature and to diagnose problems. Knowledge base materials are retained until an administrator removes them. Where a longer period is required by law or professional rules, we follow that period.",
          ],
        },
        {
          heading: "10. Security",
          paragraphs: [
            "Access to inquiries and internal materials is restricted to authorized firm personnel, and the underlying database enforces those restrictions at the record level. Site traffic is encrypted in transit. We review access periodically and limit it to what each person needs.",
            "No website, transmission method, or storage system is perfectly secure, so we cannot guarantee absolute security. Please use the phone number on this site if you need to share something sensitive before an engagement is in place.",
          ],
        },
        {
          heading: "11. No attorney-client relationship",
          paragraphs: [
            "Sending an inquiry through this site does not create an attorney-client relationship, and your message is not privileged. An engagement begins only after we have completed a conflicts check and both of us have signed an engagement letter. Please do not send confidential information before then.",
          ],
        },
        {
          heading: "12. Your rights and choices",
          paragraphs: [
            "You may ask us to access, correct, or delete the information you submitted through this site, ask for a copy of it, or ask us to stop contacting you. Depending on where you live, you may have additional rights under laws such as the GDPR, the UK GDPR, or the CCPA/CPRA — including the right to know what we collect, to request deletion, to correct inaccuracies, and to be free from discrimination for exercising those rights.",
            "To make a request, email mthorner@venuslaw.com with enough detail for us to locate your information. We will verify your request and respond within the time required by the law that applies to you. Some information must be retained where professional or legal obligations require it. If you are in the EU or UK, you also have the right to complain to your local supervisory authority.",
          ],
        },
        {
          heading: "13. Children",
          paragraphs: [
            "This site is intended for businesses and professionals. It is not directed to children under 16, and we do not knowingly collect information from them. If you believe a child has submitted information to us, contact us and we will delete it.",
          ],
        },
        {
          heading: "14. Third-party links and embedded tools",
          paragraphs: [
            "Some pages link to or embed third-party sites and tools. Those providers have their own privacy practices, and this policy does not cover them. Review their notices before submitting information to them.",
          ],
        },
        {
          heading: "15. Changes to this policy",
          paragraphs: [
            "We may update this policy as the site, our tools, or our practices change. The \"Last updated\" date at the top of this page shows when it was last revised. Material changes will be reflected on this page, and continued use of the site after an update means you accept the revised policy.",
          ],
        },
        {
          heading: "16. Contact us",
          paragraphs: [
            "Questions, requests, or complaints about this policy can be sent to Venus Law at mthorner@venuslaw.com or +1 (224) 830-3120, Silicon Valley, CA.",
          ],
        },
      ]}
    />
  );
}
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
