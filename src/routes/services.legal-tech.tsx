import { createFileRoute } from "@tanstack/react-router";

import { ServicePage, serviceHead } from "@/components/ServicePage";
import { getServicePage } from "@/lib/services";

const content = getServicePage("legal-tech")!;

export const Route = createFileRoute("/services/legal-tech")({
  head: () => serviceHead(content),
  component: () => <ServicePage content={content} />,
});
