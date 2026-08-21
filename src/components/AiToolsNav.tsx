import { Link } from "@tanstack/react-router";

export const aiToolsLinks = [
  { label: "Overview", to: "/ai-tools" as const },
  { label: "Tool Directory", to: "/tools" as const },
  { label: "Policy Draft Generator", to: "/policy-generator" as const },
  { label: "AI Risk Assessment", to: "/risk-assessment" as const },
  { label: "Knowledge Assistant", to: "/knowledge" as const },
];

export function AiToolsNav() {
  return (
    <nav
      aria-label="AI Tools sections"
      className="border-b border-border bg-secondary/40 pt-16"
    >
      <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 py-3 sm:px-6 lg:px-8">

        {aiToolsLinks.map((link) => (
          <Link
            key={link.to}
            to={link.to}
            activeOptions={{ exact: link.to === "/ai-tools" }}
            activeProps={{ className: "bg-primary text-primary-foreground" }}
            inactiveProps={{ className: "text-muted-foreground hover:text-foreground" }}
            className="whitespace-nowrap rounded-md px-3 py-1.5 text-sm font-medium transition-colors"
          >
            {link.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
