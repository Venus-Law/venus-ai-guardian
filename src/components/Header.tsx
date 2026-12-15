import { memo, useCallback, useState } from "react";
import { Link, linkOptions, useLocation } from "@tanstack/react-router";
import { ChevronDown, Menu, Search, X } from "lucide-react";
import logoMark from "@/assets/venus-flagship-logo.png.asset.json";

const serviceLinks = [
  { label: "All services", to: "/services" as const },
  { label: "AI Strategy", to: "/services/strategy" as const },
  { label: "AI Implementation", to: "/services/implementation" as const },
  { label: "AI Governance", to: "/services/governance" as const },
  { label: "AI Tools & Solutions", to: "/services/tools" as const },
  { label: "Venus Shield (pilot testing open for applications)", to: "/venus-shield" as const },
];

const industryLinks = [
  { label: "All industries", desc: "How we support regulated organizations", to: "/industries" as const },
  { label: "Financial Services", desc: "AI governance, vendor oversight, and controlled automation for banks, lenders, and insurers", to: "/industries/financial-services" as const, opts: linkOptions({ to: "/industries/$slug", params: { slug: "financial-services" } }) },
  { label: "Healthcare", desc: "Responsible AI around sensitive health data, clinical and non-clinical workflows", to: "/industries/healthcare" as const, opts: linkOptions({ to: "/industries/$slug", params: { slug: "healthcare" } }) },
  { label: "Legal Services", desc: "AI adoption, drafting workflows, and legal ops automation for firms and legal departments", to: "/industries/legal-services" as const, opts: linkOptions({ to: "/industries/$slug", params: { slug: "legal-services" } }) },
];

const howLinks = [
  { label: "Illustrative engagements", to: "/matters" as const },
  { label: "Engagement Models", to: "/fees" as const },
];

const aboutLinks = [{ label: "Our Team", to: "/team" as const }];

const resourceLinks = [
  { label: "AI Program Assessment", to: "/risk-assessment" as const },
  { label: "Insights", to: "/insights" as const },
  { label: "Tool Directory", to: "/tools" as const },
  { label: "Contract Builder", to: "/drafting-assistant" as const },
  { label: "Policy Builder", to: "/policy-generator" as const },
  { label: "Marketing Content Review", to: "/marketing-review" as const },
  { label: "Knowledge Assistant", to: "/knowledge" as const },
];

type NavLinkItem =
  | (typeof serviceLinks)[number]
  | (typeof industryLinks)[number]
  | (typeof howLinks)[number]
  | (typeof aboutLinks)[number]
  | (typeof resourceLinks)[number];
type NavGroup = { label: string; links: NavLinkItem[] } | { label: string; to: "/partners" };

const navGroups: NavGroup[] = [
  { label: "Services", links: serviceLinks },
  { label: "Partners", to: "/partners" },
  { label: "Regulated Industries", links: industryLinks },
  { label: "How We Help", links: howLinks },
  { label: "About", links: aboutLinks },
  { label: "Resources", links: resourceLinks },
];

function isLinkActive(pathname: string, to: string) {
  return pathname === to || pathname.startsWith(`${to}/`);
}




export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = useLocation({ select: (location) => location.pathname });
  const closeMenu = useCallback(() => setMobileOpen(false), []);
  const isHome = pathname === "/";

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-primary/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3">
          <img
            src={logoMark.url}
            alt="Venus AI"
            width={320}
            height={312}
            decoding="async"
            fetchPriority="high"
            className="h-14 w-auto"
          />
          {!isHome && (
            <span className="font-display text-xl font-semibold tracking-tight text-primary-foreground">
              Venus AI
            </span>
          )}
        </Link>

        <DesktopNavigation pathname={pathname} />

        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md text-primary-foreground lg:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      <div hidden={!mobileOpen} className="border-t border-white/10 bg-primary px-4 py-6 lg:hidden">
        <MobileNavigation pathname={pathname} onNavigate={closeMenu} />
      </div>
    </header>
  );
}


// Keep link trees stable: opening the menu only changes the surrounding visibility.
const DesktopNavigation = memo(function DesktopNavigation({ pathname }: { pathname: string }) {
  return (
<nav aria-label="Main" className="hidden items-center gap-5 lg:flex">
          {navGroups.map((group) => {
            if ("to" in group) {
              const active = isLinkActive(pathname, group.to);
              return (
                <Link
                  key={group.label}
                  to={group.to}
                  aria-current={active ? "page" : undefined}
                  className={`border-b-2 py-2 text-sm font-medium transition-colors hover:text-primary-foreground ${
                    active
                      ? "border-primary-foreground text-primary-foreground"
                      : "border-transparent text-primary-foreground/80"
                  }`}
                >
                  {group.label}
                </Link>
              );
            }
            const groupActive = group.links.some((link) => isLinkActive(pathname, link.to));
            return (
            <div key={group.label} className="group relative">
              <button
                type="button"
                aria-current={groupActive ? "true" : undefined}
                className={`flex items-center gap-1 border-b-2 py-2 text-sm font-medium transition-colors hover:text-primary-foreground ${
                  groupActive
                    ? "border-primary-foreground text-primary-foreground"
                    : "border-transparent text-primary-foreground/80"
                }`}
              >
                {group.label}
                <ChevronDown className="h-4 w-4" />
              </button>
              <div className={`invisible absolute left-0 top-full z-50 min-w-56 rounded-md border border-border bg-background py-2 opacity-0 ${group.links.some((l) => "desc" in l) ? "w-80" : ""} shadow-lg transition-opacity group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100`}>
                {group.links.map((link) => (
                  <Link
                    key={link.to}
                    {...("opts" in link ? link.opts : { to: link.to })}
                    aria-current={isLinkActive(pathname, link.to) ? "page" : undefined}
                    className={`block px-4 py-2 text-sm transition-colors hover:bg-secondary hover:text-foreground ${
                      isLinkActive(pathname, link.to)
                        ? "bg-secondary font-semibold text-foreground"
                        : "text-muted-foreground"
                    }`}
                  >
                    {link.label}
                    {"desc" in link && (
                      <span className="mt-0.5 block text-xs font-normal leading-snug text-muted-foreground">
                        {link.desc}
                      </span>
                    )}
                  </Link>
                ))}
              </div>
            </div>
            );
          })}
          <Link
            to="/search"
            search={{ q: "" }}
            aria-label="Search the site"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md text-primary-foreground/80 transition-colors hover:bg-white/10 hover:text-primary-foreground"
          >
            <Search className="h-5 w-5" />
          </Link>
          <Link
            to="/" hash="contact"
            className="rounded-md bg-primary-foreground px-4 py-2 text-sm font-semibold text-primary transition-colors hover:bg-primary-foreground/90"
          >
            Talk With a Founder
          </Link>
        </nav>
  );
});

const MobileNavigation = memo(function MobileNavigation({
  pathname,
  onNavigate,
}: {
  pathname: string;
  onNavigate: () => void;
}) {
  return (
<nav className="flex flex-col gap-6">
            {navGroups.map((group) => {
              if ("to" in group) {
                const active = isLinkActive(pathname, group.to);
                return (
                  <Link
                    key={group.label}
                    to={group.to}
                    onClick={onNavigate}
                    aria-current={active ? "page" : undefined}
                    className={`text-base font-medium transition-colors hover:text-primary-foreground ${
                      active
                        ? "text-primary-foreground underline decoration-2 underline-offset-4"
                        : "text-primary-foreground"
                    }`}
                  >
                    {group.label}
                  </Link>
                );
              }
              return (
                <div key={group.label}>
                  <p className="font-display text-xs font-semibold uppercase tracking-wider text-primary-foreground/50">
                    {group.label}
                  </p>
                  <div className="mt-3 flex flex-col gap-3">
                    {group.links.map((link) => (
                      <Link
                        key={link.to}
                        {...("opts" in link ? link.opts : { to: link.to })}
                        onClick={onNavigate}
                        aria-current={isLinkActive(pathname, link.to) ? "page" : undefined}
                        className={`text-base font-medium transition-colors hover:text-primary-foreground ${
                          isLinkActive(pathname, link.to)
                            ? "text-primary-foreground underline decoration-2 underline-offset-4"
                            : "text-primary-foreground/80"
                        }`}
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
            <Link
              to="/search"
              search={{ q: "" }}
              onClick={onNavigate}
              className="flex items-center gap-2 text-base font-medium text-primary-foreground/80"
            >
              <Search className="h-4 w-4" />
              Search
            </Link>
            <Link
              to="/portal"
              onClick={onNavigate}
              className="text-sm font-medium text-primary-foreground/70"
            >
              Client Portal
            </Link>

            <Link
              to="/" hash="contact"
              onClick={onNavigate}
              className="mt-2 rounded-md bg-primary-foreground px-4 py-3 text-center text-base font-semibold text-primary"
            >
              Talk With a Founder
            </Link>
          </nav>
  );
});
