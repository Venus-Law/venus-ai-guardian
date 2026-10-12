import { z } from "zod";

/** Kept for admin/legacy views that still reference these labels. */
export const practiceAreaOptions = [
  "AI Strategy",
  "AI Implementation",
  "AI Governance",
  "AI Tools & Solutions",
  "Other / Not sure",
] as const;

export const inquiryTypes = ["consulting", "shield_alpha"] as const;
export type InquiryType = (typeof inquiryTypes)[number];

export const contactFormSchema = z.object({
  inquiryType: z.enum(inquiryTypes).default("consulting"),
  name: z.string().trim().min(1, "Please enter your name").max(100, "Name is too long"),
  email: z.string().trim().email("Enter a valid work email address").max(255, "Email is too long"),
  company: z.string().trim().max(150, "Name is too long").optional().or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(10, "Please share a few details (at least 10 characters)")
    .max(2000, "Message must be under 2000 characters"),
  /** Captured automatically: the page the visitor submitted from. */
  sourcePage: z.string().max(300).optional().or(z.literal("")),
  /** Captured automatically: service or industry context of that page. */
  context: z.string().max(150).optional().or(z.literal("")),
  // Honeypot: hidden from humans, filled in by most bots.
  website: z.string().max(0, "Submission rejected").optional().or(z.literal("")),
});

export type ContactFormInput = z.input<typeof contactFormSchema>;
export type ContactFormValues = z.infer<typeof contactFormSchema>;

/** Area label stored with the inquiry: page context if known, otherwise the inquiry type. */
export function inquiryAreaLabel(values: Pick<ContactFormValues, "inquiryType" | "context">) {
  if (values.inquiryType === "shield_alpha") return "Venus Shield Alpha Partnership";
  return values.context?.trim() || "Consulting inquiry";
}
