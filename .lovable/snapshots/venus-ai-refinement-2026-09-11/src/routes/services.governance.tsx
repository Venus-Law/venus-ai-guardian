import { createFileRoute } from "@tanstack/react-router";

import { ServicePage, serviceHead } from "@/components/ServicePage";
import { getServicePage } from "@/lib/services";

const content = getServicePage("governance")!;

export const Route = createFileRoute("/services/governance")({
  head: () => serviceHead(content),
  component: () => <ServicePage content={content} />,
});
