import { z } from "zod";

export const practiceAreaOptions = [
  "Implementation",
  "Legal Tech & Tools",
  "Governance",
  "Strategy",
  "Other / Not sure",
] as const;

export const aiCompetencyOptions = [
  "Just getting started — little or no AI use yet",
  "Experimenting — a few people use AI tools informally",
  "Operational — AI is part of some regular workflows",
  "Advanced — AI is embedded across teams with oversight",
] as const;

export const legalAdviceInterestOptions = [
  "Yes — I want access to legal advice as part of this",
  "No — consulting support only",
  "Not sure yet",
] as const;

export const contactFormSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100, "Name is too long"),
  email: z.string().trim().email("Enter a valid email address").max(255, "Email is too long"),
  company: z.string().trim().max(150, "Company name is too long").optional().or(z.literal("")),
  practiceArea: z.enum(practiceAreaOptions, { message: "Select a service area" }),
  aiCompetency: z.enum(aiCompetencyOptions, { message: "Select where your team is today" }),
  legalAdviceInterest: z
    .enum(legalAdviceInterestOptions, { message: "Select an option" })
    .optional(),
  message: z
    .string()
    .trim()
    .min(10, "Please share a few details (at least 10 characters)")
    .max(2000, "Message must be under 2000 characters"),
  // Honeypot: hidden from humans, filled in by most bots.
  website: z.string().max(0, "Submission rejected").optional().or(z.literal("")),
});


export type ContactFormValues = z.infer<typeof contactFormSchema>;
