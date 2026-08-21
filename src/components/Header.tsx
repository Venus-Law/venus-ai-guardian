import { useState } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import logoMark from "@/assets/venus-law-mark.webp.asset.json";

const navLinks = [
  { label: "Intellectual Property", to: "/intellectual-property" as const, hash: undefined },
  { label: "Data Privacy", to: "/data-privacy" as const, hash: undefined },
  { label: "AI Governance", to: "/ai-governance" as const, hash: undefined },
  { label: "AI Tools", to: "/ai-tools" as const, hash: undefined },
  { label: "Tools", to: "/tools" as const, hash: undefined },
  { label: "Policy Drafts", to: "/policy-generator" as const, hash: undefined },
  { label: "Risk Assessment", to: "/risk-assessment" as const, hash: undefined },
  { label: "Ask", to: "/knowledge" as const, hash: undefined },
  { label: "Matters", to: "/matters" as const, hash: undefined },
  { label: "Fees", to: "/fees" as const, hash: undefined },
  { label: "Contact", to: "/" as const, hash: "contact" },
];



export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === "/";

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-primary/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3">
          <img
            src={logoMark.url}
            alt="Venus Law"
            width={69}
            height={120}
            decoding="async"
            fetchPriority="high"
            className="h-14 w-auto"
          />
          {!isHome && (
            <span className="font-display text-xl font-semibold tracking-tight text-primary-foreground">
              Venus Law
            </span>
          )}
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              {...(link.hash ? { hash: link.hash } : {})}

              className="text-sm font-medium text-primary-foreground/80 transition-colors hover:text-primary-foreground"
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/" hash="contact"
            className="rounded-md bg-primary-foreground px-4 py-2 text-sm font-semibold text-primary transition-colors hover:bg-primary-foreground/90"
          >
            Schedule a call
          </Link>
        </nav>

        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md text-primary-foreground md:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/10 bg-primary px-4 py-6 md:hidden">
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                {...(link.hash ? { hash: link.hash } : {})}

                onClick={() => setMobileOpen(false)}
                className="text-base font-medium text-primary-foreground/80 transition-colors hover:text-primary-foreground"
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/" hash="contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 rounded-md bg-primary-foreground px-4 py-3 text-center text-base font-semibold text-primary"
            >
              Schedule a call
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
