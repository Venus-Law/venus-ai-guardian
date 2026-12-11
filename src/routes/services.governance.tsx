import { createFileRoute } from "@tanstack/react-router";

import { ServicePage, serviceHead } from "@/components/ServicePage";
import { getServicePage } from "@/lib/services";

const content = getServicePage("governance");
if (!content) throw new Error("AI Governance service content is missing");
const governanceContent = content;

export const Route = createFileRoute("/services/governance")({
  head: () => serviceHead(governanceContent),
  component: () => <ServicePage content={governanceContent} />,
});
