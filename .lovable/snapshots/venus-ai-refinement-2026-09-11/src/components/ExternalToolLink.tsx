import { Link } from "@tanstack/react-router";
import { AlertTriangle, ArrowRight } from "lucide-react";

import { isValidExternalUrl } from "@/lib/external-link";
import { ReportBrokenLinkButton } from "@/components/ReportBrokenLinkButton";

type ExternalToolLinkProps = {
  href?: string;
  /** Name of the tool, used when a visitor reports the link as broken. */
  toolName?: string;
  label?: string;
  buttonClassName?: string;
  /**
   * Show a helper note explaining what to do if the external page does not
   * open or load. Use for third-party links (e.g. Perplexity) whose pages can
   * expire or be blocked from loading.
   */
  helper?: boolean;
};

const DEFAULT_BUTTON_CLASS =
  "inline-flex items-center gap-2 rounded-md bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90";

/**
 * Renders an "Open the tool" button for an external link with validation and
 * an optional load-failure helper. If the link is missing or malformed, a
 * "Link unavailable" fallback with a contact CTA is shown instead. When
 * `helper` is set, a small note tells the user what to do if the page does not
 * open — covering expired or blocked third-party links without relying on an
 * unreliable cross-origin reachability probe.
 */
export function ExternalToolLink({
  href,
  toolName,
  label = "Open the tool",
  buttonClassName = DEFAULT_BUTTON_CLASS,
  helper = false,
}: ExternalToolLinkProps) {
  const valid = isValidExternalUrl(href);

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
        {toolName && <ReportBrokenLinkButton toolName={toolName} href={href} />}
      </div>
    );
  }

  return (
    <div className="inline-flex flex-col gap-2">
      <a href={href} target="_blank" rel="noopener noreferrer" className={buttonClassName}>
        {label}
        <ArrowRight className="h-4 w-4" />
      </a>
      {helper && (
        <div className="flex items-start gap-2 rounded-md border border-border bg-secondary/60 px-3 py-2">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
          <p className="text-xs text-muted-foreground">
            If the page doesn't open or load, the link may have expired.{" "}
            <Link to="/" hash="contact" className="font-semibold text-primary hover:underline">
              Contact us
            </Link>{" "}
            for an updated link.
          </p>
        </div>
      )}
      {toolName && <ReportBrokenLinkButton toolName={toolName} href={href} />}
    </div>
  );
}
