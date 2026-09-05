import { createFileRoute } from "@tanstack/react-router";

import { ServicePage, serviceHead } from "@/components/ServicePage";
import { getServicePage } from "@/lib/services";

const content = getServicePage("implementation")!;

export const Route = createFileRoute("/services/implementation")({
  head: () => serviceHead(content),
  component: () => <ServicePage content={content} />,
});
