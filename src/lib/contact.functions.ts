import { createServerFn } from "@tanstack/react-start";
import { composeInquiryMessage, contactFormSchema, inquiryAreaLabel } from "./contact-schema";

const WINDOW_MINUTES = 10;
const MAX_PER_WINDOW = 3;

export const submitInquiry = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => contactFormSchema.parse(data))
  .handler(async ({ data }) => {
    // Honeypot: silently accept so bots don't learn they were blocked.
    if (data.website && data.website.length > 0) {
      return { ok: true as const };
    }

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const since = new Date(Date.now() - WINDOW_MINUTES * 60_000).toISOString();
    const { count, error: countError } = await supabaseAdmin
      .from("contact_inquiries")
      .select("id", { count: "exact", head: true })
      .eq("email", data.email)
      .gte("created_at", since);

    if (countError) {
      console.error("[contact] rate limit check failed", countError);
    } else if ((count ?? 0) >= MAX_PER_WINDOW) {
      throw new Error(
        `You've sent several inquiries just now. Please wait a few minutes before submitting again, or email us directly.`,
      );
    }

    const { data: inserted, error } = await supabaseAdmin
      .from("contact_inquiries")
      .insert({
        name: data.name,
        email: data.email,
        company: data.company || null,
        practice_area: inquiryAreaLabel(data),
        inquiry_type: data.inquiryType,
        source_page: data.sourcePage || null,
        inquiry_context: data.context || null,
        message: composeInquiryMessage(data),
      })
      .select("id")
      .single();

    if (error) {
      console.error("[contact] failed to store inquiry", error);
      throw new Error("We could not submit your inquiry. Please try again or email us directly.");
    }

    const inquiryId = inserted?.id ?? crypto.randomUUID();
    const { sendTemplateEmail } = await import("@/lib/email-templates/send-email");
    const templateData = {
      name: data.name,
      email: data.email,
      company: data.company || "",
      serviceArea: inquiryAreaLabel(data),
      aiCompetency: "",
      legalAdviceInterest: data.sourcePage ? `Submitted from ${data.sourcePage}` : "",
      message: composeInquiryMessage(data),
    };

    try {
      await sendTemplateEmail("inquiry-notification", "philip@venusaipros.com", {
        templateData,
        idempotencyKey: `inquiry-notification-${inquiryId}`,
        replyTo: data.email,
      });
    } catch (emailError) {
      console.error("[contact] failed to send inquiry notification", emailError);
    }

    try {
      await sendTemplateEmail("inquiry-confirmation", data.email, {
        templateData,
        idempotencyKey: `inquiry-confirmation-${inquiryId}`,
        replyTo: "philip@venusaipros.com",
      });
    } catch (emailError) {
      console.error("[contact] failed to send inquiry confirmation", emailError);
    }

    return { ok: true as const };
  });
