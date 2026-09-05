import { createFileRoute, notFound } from "@tanstack/react-router";

import { ServicePage, serviceHead } from "@/components/ServicePage";
import { getServicePage } from "@/lib/services";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const content = getServicePage(params.slug);
    if (!content) throw notFound();
    return { content };
  },
  head: ({ loaderData }) =>
    loaderData
      ? serviceHead(loaderData.content)
      : { meta: [{ title: "Services | Venus AI Consulting" }] },
  component: ServiceRoute,
});

function ServiceRoute() {
  const { content } = Route.useLoaderData();
  return <ServicePage content={content} />;
}
