import { describe, expect, it } from "vitest";
import { contactFormSchema, inquiryAreaLabel } from "./contact-schema";

const base = { name: "Test User", email: "test@example.com", message: "We want help with an AI workflow." };

describe("consultation form rules", () => {
  it("accepts name, work email, and message without role, maturity, or timeline", () => {
    expect(contactFormSchema.safeParse(base).success).toBe(true);
  });
  it("requires the message", () => {
    expect(contactFormSchema.safeParse({ ...base, message: "" }).success).toBe(false);
  });
  it("keeps Shield alpha inquiries separate from consulting", () => {
    const shield = contactFormSchema.parse({ ...base, inquiryType: "shield_alpha" });
    expect(inquiryAreaLabel(shield)).toBe("Venus Shield Alpha Partnership");
    expect(contactFormSchema.parse(base).inquiryType).toBe("consulting");
  });
  it("rejects a filled honeypot", () => {
    expect(contactFormSchema.safeParse({ ...base, website: "spam" }).success).toBe(false);
  });
});
