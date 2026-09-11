import { createFileRoute } from "@tanstack/react-router";

import { ServicePage, serviceHead } from "@/components/ServicePage";
import { getServicePage } from "@/lib/services";

const content = getServicePage("tools")!;

export const Route = createFileRoute("/services/tools")({
  head: () => serviceHead(content),
  component: () => <ServicePage content={content} />,
});
