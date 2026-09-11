import { createFileRoute, redirect } from "@tanstack/react-router";

/** Legacy path — the capability is now "AI Tools & Solutions". */
export const Route = createFileRoute("/services/legal-tech")({
  beforeLoad: () => {
    throw redirect({ to: "/services/tools" });
  },
  component: () => null,
});
