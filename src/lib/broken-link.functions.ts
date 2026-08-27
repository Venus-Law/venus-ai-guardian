import { createServerFn } from "@tanstack/react-start";

import { brokenLinkReportSchema } from "./broken-link-schema";

export const reportBrokenLink = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => brokenLinkReportSchema.parse(data))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const { error } = await supabaseAdmin.from("broken_link_reports").insert({
      tool_name: data.toolName,
      reported_url: data.reportedUrl || null,
      page_url: data.pageUrl,
      note: data.note || null,
    });

    if (error) {
      console.error("[broken-link] failed to store report", error);
      throw new Error("We could not send this report. Please try again or email us directly.");
    }

    return { ok: true as const };
  });
