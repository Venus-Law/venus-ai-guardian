import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Flag, Check, Loader2 } from "lucide-react";
import { toast } from "sonner";

import { reportBrokenLink } from "@/lib/broken-link.functions";

type ReportBrokenLinkButtonProps = {
  toolName: string;
  href?: string | undefined;
  className?: string | undefined;
};

/**
 * Lets a visitor flag a tool link that no longer works. Sends the tool name,
 * the link itself, and the page it was reported from to our team.
 */
export function ReportBrokenLinkButton({ toolName, href, className }: ReportBrokenLinkButtonProps) {
  const send = useServerFn(reportBrokenLink);
  const [open, setOpen] = useState(false);
  const [note, setNote] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const submit = async () => {
    setSending(true);
    try {
      await send({
        data: {
          toolName,
          reportedUrl: href ?? "",
          pageUrl: typeof window === "undefined" ? "" : window.location.href,
          note,
        },
      });
      setSent(true);
      setOpen(false);
      toast.success("Thanks — we've sent this to our team for updating.");
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "We could not send this report. Please try again.",
      );
    } finally {
      setSending(false);
    }
  };

  if (sent) {
    return (
      <p className={`inline-flex items-center gap-1.5 text-xs text-muted-foreground ${className ?? ""}`}>
        <Check className="h-3.5 w-3.5" />
        Report sent — thank you.
      </p>
    );
  }

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground underline-offset-4 transition-colors hover:text-primary hover:underline ${className ?? ""}`}
      >
        <Flag className="h-3.5 w-3.5" />
        Report broken link
      </button>
    );
  }

  return (
    <div className="w-full max-w-md rounded-md border border-border bg-secondary/60 p-3">
      <p className="text-xs font-semibold text-foreground">Report a broken link</p>
      <p className="mt-1 text-xs text-muted-foreground">
        We'll receive the tool name ({toolName}) and this page's address.
      </p>
      <textarea
        value={note}
        onChange={(event) => setNote(event.target.value)}
        rows={2}
        maxLength={1000}
        placeholder="Optional: what happened when you opened it?"
        className="mt-2 w-full rounded-md border border-border bg-background px-3 py-2 text-xs text-foreground outline-none focus:ring-2 focus:ring-ring"
      />
      <div className="mt-2 flex items-center gap-2">
        <button
          type="button"
          onClick={submit}
          disabled={sending}
          className="inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-70"
        >
          {sending && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
          Send report
        </button>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="text-xs font-semibold text-muted-foreground hover:text-foreground"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
