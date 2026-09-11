import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/data-privacy")({
  beforeLoad: () => {
    throw redirect({ to: "/services/governance" });
  },
  component: () => null,
});
