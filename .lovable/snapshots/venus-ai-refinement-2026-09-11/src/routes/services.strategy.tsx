import { createFileRoute } from "@tanstack/react-router";

import { ServicePage, serviceHead } from "@/components/ServicePage";
import { getServicePage } from "@/lib/services";

const content = getServicePage("strategy")!;

export const Route = createFileRoute("/services/strategy")({
  head: () => serviceHead(content),
  component: () => <ServicePage content={content} />,
});
