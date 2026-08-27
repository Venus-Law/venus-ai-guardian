import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { AlertTriangle, ArrowRight, Loader2 } from "lucide-react";

import { isValidExternalUrl, probeExternalUrl } from "@/lib/external-link";

type ExternalToolLinkProps = {
  href?: string;
  label?: string;
  buttonClassName?: string;
  /** Run a reachability probe on mount and show a fallback if it fails. */
  probe?: boolean;
};

type LinkState = "checking" | "ok" | "unreachable";

const DEFAULT_BUTTON_CLASS =
  "inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90";

/**
 * Renders an "Open the tool" button for an external link with validation and
 * an optional reachability probe. If the link is missing or malformed, a
 * "Link unavailable" fallback with a contact CTA is shown instead. If a probe
 * is enabled and the host is unreachable, the button stays (so the user can
 * try anyway) with an amber fallback note offering to contact us.
 */
export function ExternalToolLink({
  href,
  label = "Open the tool",
  buttonClassName = DEFAULT_BUTTON_CLASS,
  probe = false,
}: ExternalToolLinkProps) {
  const valid = isValidExternalUrl(href);
  const [state, setState] = useState<LinkState>(probe ? "checking" : "ok");

  useEffect(() => {
    if (!valid || !probe || !href) return;
    let cancelled = false;
    setState("checking");
    probeExternalUrl(href).then((reachable) => {
      if (!cancelled) setState(reachable ? "ok" : "unreachable");
    });
    return () => {
      cancelled = true;
    };
  }, [href, valid, probe]);

  if (!valid) {
    return (
      <div className="inline-flex flex-col gap-2">
        <span className="inline-flex items-center rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground">
          Link unavailable
        </span>
        <p className="text-xs text-muted-foreground">
          This tool's link is being updated.{" "}
          <Link to="/" hash="contact" className="font-semibold text-primary hover:underline">
            Contact us
          </Link>{" "}
          for direct access.
        </p>
      </div>
    );
  }

  return (
    <div className="inline-flex flex-col gap-2">
      <a href={href} target="_blank" rel="noopener noreferrer" className={buttonClassName}>
        {state === "checking" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Checking link…
          </>
        ) : (
          <>
            {label}
            <ArrowRight className="h-4 w-4" />
          </>
        )}
      </a>
      {state === "unreachable" && (
        <div className="flex items-start gap-2 rounded-md border border-amber-500/40 bg-amber-500/10 px-3 py-2">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
          <p className="text-xs text-foreground/80">
            This tool's link isn't responding right now. You can try opening it
            directly, or{" "}
            <Link to="/" hash="contact" className="font-semibold text-primary hover:underline">
              contact us
            </Link>{" "}
            for an updated link.
          </p>
        </div>
      )}
    </div>
  );
}
