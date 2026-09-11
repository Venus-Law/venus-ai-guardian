import { z } from "zod";

export const practiceAreaOptions = [
  "AI Strategy",
  "AI Implementation",
  "AI Governance",
  "AI Tools & Solutions",
  "Other / Not sure",
] as const;

export const roleOptions = [
  "Founder / CEO",
  "COO / Operations",
  "General Counsel / Legal",
  "Technology leadership",
  "Finance / Investor",
  "Other",
] as const;

export const timelineOptions = [
  "Exploring — no fixed timeline",
  "Next 30 days",
  "This quarter",
  "Next 6 months",
] as const;

export const aiCompetencyOptions = [
  "Just getting started — little or no AI use yet",
  "Experimenting — a few people use AI tools informally",
  "Operational — AI is part of some regular workflows",
  "Advanced — AI is embedded across teams with oversight",
] as const;

export const contactFormSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").max(100, "Name is too long"),
  email: z.string().trim().email("Enter a valid email address").max(255, "Email is too long"),
  company: z.string().trim().max(150, "Company name is too long").optional().or(z.literal("")),
  role: z.enum(roleOptions, { message: "Select your role" }),
  practiceArea: z.enum(practiceAreaOptions, { message: "Select an area of interest" }),
  aiCompetency: z.enum(aiCompetencyOptions, { message: "Select where your team is today" }),
  timeline: z.enum(timelineOptions).optional(),
  message: z
    .string()
    .trim()
    .min(10, "Please share a few details (at least 10 characters)")
    .max(2000, "Message must be under 2000 characters"),
  // Honeypot: hidden from humans, filled in by most bots.
  website: z.string().max(0, "Submission rejected").optional().or(z.literal("")),
});


export type ContactFormValues = z.infer<typeof contactFormSchema>;
