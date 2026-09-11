import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/ai-governance")({
  beforeLoad: () => {
    throw redirect({ to: "/services/governance" });
  },
  component: () => null,
});
