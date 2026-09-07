import type { ReactNode } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { LogOut } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";

const nav = [
  { to: "/admin", label: "Overview" },
  { to: "/clients", label: "Clients" },
  { to: "/proposals", label: "Proposals" },
  { to: "/inquiries", label: "Inquiries" },
  { to: "/portal-submissions", label: "Portal submissions" },
  { to: "/risk-assessment-history", label: "Risk assessments" },
  { to: "/marketing-history", label: "Marketing reviews" },
  { to: "/broken-links", label: "Broken links" },
  { to: "/knowledge-base", label: "Knowledge base" },
] as const;

export function AdminShell({ title, children }: { title: string; children: ReactNode }) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  async function handleSignOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    navigate({ to: "/auth", replace: true });
  }

  return (
    <div className="min-h-screen bg-muted/40">
      <header className="border-b border-white/10 bg-primary">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="font-display text-lg font-semibold text-primary-foreground">
            Venus AI Consulting <span className="text-primary-foreground/60">· {title}</span>
          </div>
          <Button variant="secondary" size="sm" onClick={handleSignOut}>
            <LogOut className="mr-2 h-4 w-4" /> Sign out
          </Button>
        </div>
        <nav className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 pb-2 sm:px-6 lg:px-8">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="whitespace-nowrap rounded-md px-3 py-1.5 text-sm text-primary-foreground/70 transition-colors hover:bg-white/10 hover:text-primary-foreground"
              activeProps={{ className: "bg-white/15 text-primary-foreground" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">{children}</main>
    </div>
  );
}

export function AccessRestricted() {
  return (
    <div className="rounded-lg border border-border bg-background p-8">
      <h1 className="font-display text-2xl font-semibold text-foreground">Access restricted</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        This account does not have administrator access to firm data.
      </p>
    </div>
  );
}
