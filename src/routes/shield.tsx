import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/shield")({
  beforeLoad: () => {
    throw redirect({ to: "/venus-shield", statusCode: 301 });
  },
});
