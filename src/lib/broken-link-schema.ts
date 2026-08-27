import { z } from "zod";

export const brokenLinkReportSchema = z.object({
  toolName: z.string().trim().min(1, "Tool name is required").max(200),
  reportedUrl: z.string().trim().max(2000).optional().default(""),
  pageUrl: z.string().trim().min(1).max(2000),
  note: z.string().trim().max(1000).optional().default(""),
});

export type BrokenLinkReportInput = z.infer<typeof brokenLinkReportSchema>;
