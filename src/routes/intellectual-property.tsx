import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/intellectual-property")({
  beforeLoad: () => {
    throw redirect({ to: "/services/strategy" });
  },
  component: () => null,
});
