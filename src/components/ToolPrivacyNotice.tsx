import { Database, LockKeyhole, Sparkles } from "lucide-react";
import { Link } from "@tanstack/react-router";

type ToolPrivacyNoticeProps = {
  stored: boolean;
  storedDetail?: string;
};

export function ToolPrivacyNotice({ stored, storedDetail }: ToolPrivacyNoticeProps) {
  return (
    <aside className="rounded-lg border border-border bg-secondary/40 p-4" aria-label="Privacy and security information">
      <div className="flex items-start gap-3">
        <LockKeyhole className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
        <div>
          <h3 className="font-display text-sm font-semibold text-foreground">Before you submit</h3>
          <ul className="mt-2 space-y-2 text-xs leading-relaxed text-muted-foreground">
            <li className="flex gap-2">
              <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              Your entries are sent to our AI model provider to generate the requested result.
            </li>
            <li className="flex gap-2">
              <Database className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {stored
                ? storedDetail ?? "Your entries and result are saved for authorized Venus AI review."
                : "Venus AI does not save your entries or result to a tool-history database."}
            </li>
          </ul>
          <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
            Do not submit confidential, privileged, trade-secret, or sensitive personal information. See our{" "}
            <Link to="/privacy" className="font-semibold text-primary underline-offset-4 hover:underline">
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </div>
    </aside>
  );
}