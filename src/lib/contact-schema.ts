import { z } from "zod";

export const practiceAreaOptions = [
  "Intellectual Property",
  "Data Privacy & Protection",
  "AI Operations & Governance",
  "Other / Not sure",
] as const;

export const contactFormSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100, "Name is too long"),
  email: z.string().trim().email("Enter a valid email address").max(255, "Email is too long"),
  company: z.string().trim().max(150, "Company name is too long").optional().or(z.literal("")),
  practiceArea: z.enum(practiceAreaOptions, { message: "Select a service area" }),
  message: z
    .string()
    .trim()
    .min(10, "Please share a few details (at least 10 characters)")
    .max(2000, "Message must be under 2000 characters"),
  // Honeypot: hidden from humans, filled in by most bots.
  website: z.string().max(0, "Submission rejected").optional().or(z.literal("")),
});


export type ContactFormValues = z.infer<typeof contactFormSchema>;
