import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Cookie } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";

const STORAGE_KEY = "venuslaw.cookie-consent.v1";

export type CookiePreferences = {
  essential: true;
  functional: boolean;
  analytics: boolean;
  decidedAt: string;
};

const CATEGORIES = [
  {
    key: "essential" as const,
    name: "Strictly necessary",
    description:
      "Required for the site to work — sign-in state for internal pages, security, and basic navigation. These cannot be turned off.",
  },
  {
    key: "functional" as const,
    name: "Functional",
    description:
      "Remembers preferences and keeps the text you enter into AI tools in browser storage while you work.",
  },
  {
    key: "analytics" as const,
    name: "Analytics",
    description:
      "Aggregate, non-advertising measurement of which pages and tools are used, so we can improve them.",
  },
];

export function CookieConsent() {
  const [open, setOpen] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [functional, setFunctional] = useState(true);
  const [analytics, setAnalytics] = useState(false);

  useEffect(() => {
    try {
      if (!window.localStorage.getItem(STORAGE_KEY)) setOpen(true);
    } catch {
      setOpen(true);
    }
  }, []);

  const save = (prefs: { functional: boolean; analytics: boolean }) => {
    const value: CookiePreferences = {
      essential: true,
      functional: prefs.functional,
      analytics: prefs.analytics,
      decidedAt: new Date().toISOString(),
    };
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(value));
    } catch {
      /* storage unavailable — respect the choice for this session only */
    }
    setOpen(false);
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label="Cookie preferences"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-foreground/10 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80"
    >
      <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2">
              <Cookie className="h-4 w-4 text-accent" aria-hidden="true" />
              <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-foreground">
                Cookie preferences
              </h2>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              We use strictly necessary cookies to run this site. Functional and analytics cookies are
              optional — we never use advertising cookies or sell your information. Read our{" "}
              <Link to="/cookie-policy" className="text-foreground underline underline-offset-4">
                Cookie Policy
              </Link>
              .
            </p>

            {showDetails ? (
              <ul className="mt-4 space-y-4">
                {CATEGORIES.map((category) => {
                  const locked = category.key === "essential";
                  const checked =
                    category.key === "essential"
                      ? true
                      : category.key === "functional"
                        ? functional
                        : analytics;
                  return (
                    <li
                      key={category.key}
                      className="flex items-start justify-between gap-4 rounded-md border border-border bg-secondary/40 p-4"
                    >
                      <div>
                        <p className="font-display text-sm font-semibold text-foreground">{category.name}</p>
                        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                          {category.description}
                        </p>
                      </div>
                      <Switch
                        checked={checked}
                        disabled={locked}
                        aria-label={`${category.name} cookies`}
                        onCheckedChange={(next) => {
                          if (category.key === "functional") setFunctional(next);
                          if (category.key === "analytics") setAnalytics(next);
                        }}
                      />
                    </li>
                  );
                })}
              </ul>
            ) : null}
          </div>

          <div className="flex flex-col gap-2 sm:flex-row lg:shrink-0 lg:flex-col">
            <Button onClick={() => save({ functional: true, analytics: true })}>Accept all</Button>
            <Button variant="outline" onClick={() => save({ functional: false, analytics: false })}>
              Reject non-essential
            </Button>
            {showDetails ? (
              <Button variant="ghost" onClick={() => save({ functional, analytics })}>
                Save my choices
              </Button>
            ) : (
              <Button variant="ghost" onClick={() => setShowDetails(true)}>
                Manage categories
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
