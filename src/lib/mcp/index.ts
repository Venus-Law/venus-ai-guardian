import { auth, defineMcp } from "@lovable.dev/mcp-js";
import listInquiriesTool from "./tools/list-inquiries";
import getInquiryTool from "./tools/get-inquiry";
import listMattersTool from "./tools/list-matters";
import getCapabilityTool from "./tools/get-practice-area";

const projectRef = import.meta.env["VITE_SUPABASE_PROJECT_ID"] ?? "project-ref-unset";

export default defineMcp({
  name: "venus-ai",
  title: "Venus AI",
  version: "0.1.0",
  instructions:
     "Tools for Venus AI. Use `get_capability` and `list_matters` for public company content. Inquiry tools require an authenticated administrator and return only information permitted for that account.",
  auth: auth.oauth.issuer({
    issuer: `https://${projectRef}.supabase.co/auth/v1`,
    acceptedAudiences: "authenticated",
  }),
  tools: [
    listInquiriesTool,
    getInquiryTool,
    listMattersTool,
     getCapabilityTool,
  ] as unknown as Parameters<typeof defineMcp>[0]["tools"],
});
