import { createServerFn } from "@tanstack/react-start";
import { contactFormSchema } from "./contact-schema";

export const submitInquiry = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => contactFormSchema.parse(data))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    const { error } = await supabaseAdmin.from("contact_inquiries").insert({
      name: data.name,
      email: data.email,
      company: data.company || null,
      practice_area: data.practiceArea,
      message: data.message,
    });

    if (error) {
      console.error("[contact] failed to store inquiry", error);
      throw new Error("We could not submit your inquiry. Please try again or email us directly.");
    }

    return { ok: true as const };
  });
