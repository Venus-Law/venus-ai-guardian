import { Link, useLocation } from "@tanstack/react-router";
import { ChevronRight } from "lucide-react";

import { toolSections } from "@/lib/tool-sections";

type Crumb = { label: string; to?: string };

const groupOf: Record<string, { label: string; to: string }> = {
  "/intellectual-property": { label: "Service Areas", to: "/intellectual-property" },
  "/data-privacy": { label: "Service Areas", to: "/data-privacy" },
  "/ai-governance": { label: "Service Areas", to: "/ai-governance" },
  "/tools": { label: "AI Tools", to: "/tools" },
  "/drafting-assistant": { label: "AI Tools", to: "/tools" },
  "/policy-generator": { label: "AI Tools", to: "/tools" },
  "/risk-assessment": { label: "AI Tools", to: "/tools" },
  "/knowledge": { label: "AI Tools", to: "/tools" },
  "/marketing-review": { label: "AI Tools", to: "/tools" },
  "/ai-tools": { label: "About Us", to: "/ai-tools" },
  "/team": { label: "About Us", to: "/ai-tools" },
  "/matters": { label: "About Us", to: "/ai-tools" },
  "/fees": { label: "About Us", to: "/ai-tools" },
};

const pageLabels: Record<string, string> = {
  "/intellectual-property": "Intellectual Property",
  "/data-privacy": "Data Privacy",
  "/ai-governance": "AI Governance",
  "/tools": "Tool Directory",
  "/drafting-assistant": "Contract Builder",
  "/policy-generator": "Policy Builder",
  "/risk-assessment": "AI Risk Assessment",
  "/knowledge": "Knowledge Assistant",
  "/marketing-review": "Marketing Legal Review",
  "/ai-tools": "Overview",
  "/team": "Our Team",
  "/matters": "Representative Matters",
  "/fees": "Engagement Models",
  "/search": "Search",
  "/connect": "Connect an Agent",
  "/privacy": "Privacy Policy",
  "/terms": "Terms of Use",
  "/cookie-policy": "Cookie Policy",
  "/auth": "Sign In",
  "/admin": "Admin",
  "/clients": "Clients",
  "/proposals": "Proposals",
  "/knowledge-base": "Knowledge Base",
  "/third-party-tools": "Third Party Tools Overview",
  "/needs-assessment": "Program Needs Assessment",
};

function titleize(segment: string) {
  return segment
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function buildTrail(pathname: string): Crumb[] {
  const clean = pathname.replace(/\/+$/, "") || "/";
  const segments = clean.split("/").filter(Boolean);
  const first = segments[0];
  if (!first) return [];

  const base = `/${first}`;
  const trail: Crumb[] = [];

  const group = groupOf[base];
  if (group) trail.push({ label: group.label, to: group.to });

  const label = pageLabels[base] ?? titleize(first);
  if (segments.length > 1) {
    trail.push({ label, to: base });
    const slug = segments[segments.length - 1] ?? "";
    const tool = toolSections.find((section) => section.slug === slug);
    const isId = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(slug);
    trail.push({ label: tool?.name ?? (isId ? "Profile" : titleize(slug)) });
  } else {
    trail.push({ label });
  }


  return trail;
}

export function Breadcrumbs() {
  const pathname = useLocation({ select: (location) => location.pathname });
  const trail = buildTrail(pathname);
  if (trail.length === 0) return null;

  return (
    <nav aria-label="Breadcrumb" className="border-b border-border bg-secondary/40 pt-16">
      <ol className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 px-4 py-3 text-sm sm:px-6 lg:px-8">
        <li className="flex items-center gap-2">
          <Link to="/" className="text-muted-foreground transition-colors hover:text-primary">
            Home
          </Link>
        </li>
        {trail.map((crumb, index) => {
          const isLast = index === trail.length - 1;
          return (
            <li key={`${crumb.label}-${index}`} className="flex items-center gap-2">
              <ChevronRight aria-hidden="true" className="h-4 w-4 text-muted-foreground/60" />
              {crumb.to && !isLast ? (
                <Link to={crumb.to} className="text-muted-foreground transition-colors hover:text-primary">
                  {crumb.label}
                </Link>
              ) : (
                <span aria-current={isLast ? "page" : undefined} className="font-medium text-foreground">
                  {crumb.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
