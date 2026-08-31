import { auth, defineMcp } from "@lovable.dev/mcp-js";
import listInquiriesTool from "./tools/list-inquiries";
import getInquiryTool from "./tools/get-inquiry";
import listMattersTool from "./tools/list-matters";
import getPracticeAreaTool from "./tools/get-practice-area";

const projectRef = import.meta.env["VITE_SUPABASE_PROJECT_ID"] ?? "project-ref-unset";

export default defineMcp({
  name: "guarded-intellect",
  title: "Guarded Intellect",
  version: "0.1.0",
  instructions:
    "Tools for the Venus AI Consulting site. Use `get_practice_area` and `list_matters` for firm content, and `list_inquiries` / `get_inquiry` to review contact-form submissions (admin accounts only).",
  auth: auth.oauth.issuer({
    issuer: `https://${projectRef}.supabase.co/auth/v1`,
    acceptedAudiences: "authenticated",
  }),
  tools: [
    listInquiriesTool,
    getInquiryTool,
    listMattersTool,
    getPracticeAreaTool,
  ] as unknown as Parameters<typeof defineMcp>[0]["tools"],
});
