import { servicePages } from "@/lib/services";
import { matters } from "@/lib/matters";
import { feeStructures, feeFaqs } from "@/lib/fee-structures";
import { toolDetails } from "@/lib/tool-details";
import { toolSections } from "@/lib/tool-sections";

export type KbChunk = {
  source: string;
  title: string;
  url: string | null;
  content: string;
};

const flatten = (value: unknown): string => {
  if (value == null) return "";
  if (typeof value === "string") return value;
  if (typeof value === "number" || typeof value === "boolean") return String(value);
  if (Array.isArray(value)) return value.map(flatten).filter(Boolean).join("\n");
  if (typeof value === "object") {
    return Object.entries(value as Record<string, unknown>)
      .map(([key, item]) => {
        const text = flatten(item);
        return text ? `${key}: ${text}` : "";
      })
      .filter(Boolean)
      .join("\n");
  }
  return "";
};

/** Splits long text into ~1,200 character chunks on paragraph boundaries. */
export function chunkText(text: string, limit = 1200): string[] {
  const paragraphs = text.split(/\n{2,}|\n(?=\w+:)/g).map((part) => part.trim()).filter(Boolean);
  const chunks: string[] = [];
  let current = "";

  for (const paragraph of paragraphs) {
    if ((current + "\n" + paragraph).length > limit && current) {
      chunks.push(current);
      current = paragraph.slice(0, limit * 2);
    } else {
      current = current ? `${current}\n${paragraph}` : paragraph;
    }
  }
  if (current) chunks.push(current);
  return chunks.length ? chunks : [text.slice(0, limit)];
}

/** Builds the retrieval corpus from the site's own published content. */
export function buildSiteCorpus(): KbChunk[] {
  const chunks: KbChunk[] = [];

  const push = (source: string, title: string, url: string | null, body: string) => {
    for (const part of chunkText(body)) {
      chunks.push({ source, title, url, content: `${title}\n\n${part}` });
    }
  };

  push(
    "Product resources",
    "Venus Shield",
    "/venus-shield",
    "Venus Shield is an early-stage AI agent governance prototype preparing for pilot testing, not a production product or a guarantee of regulatory compliance. The resource center provides a prototype walkthrough with 12 core workflows and a healthcare overview reading guide for C-level, security, sales, and legal teams. Topics include identity, permissions, policy evaluation, human approval, and audit trails. Consulting inquiries go to /services/governance separately from Shield pilot interest. Confirm current document availability and engagement terms directly with Venus AI.",
  );
  push(
    "Leadership",
    "Venus AI co-founders",
    "/team",
    "Micah Thorner is Co-Founder and CEO of Venus AI, with more than 18 years of experience across technology, privacy, governance, in-house, intergovernmental, and law firm roles. Her background includes Roku, Adobe, work with the legal teams at Meta and TikTok, DLA Piper, the Hague Conference on Private International Law, and Ingenico ePayments. Yogesh Bhandari is Co-Founder and CTO, with a background in engineering leadership, cloud architecture, distributed systems, and applied AI. His professional experience includes CloudCheers, Gamemano, Veda Studios, AITC International, and Numeric Mind. Together they bring complementary strategy, governance, privacy, and technical implementation perspectives to Venus AI consulting.",
  );
  for (const page of servicePages) {
    push("Capability", page.title, page.path, flatten(page));
  }
  for (const matter of matters) {
    push("Representative matter", matter.title, `/matters/${matter.slug}`, flatten(matter));
  }
  for (const fee of feeStructures) {
    push("Fee structure", fee.name, "/fees", flatten(fee));
  }
  push(
    "Fee FAQ",
    "Fee questions",
    "/fees",
    feeFaqs.map((faq) => `${faq.question}\n${faq.answer}`).join("\n\n"),
  );
  for (const tool of toolDetails) {
    push("Tool detail", tool.slug, `/tools/${tool.slug}`, flatten(tool));
  }
  for (const section of toolSections) {
    push("Tool", section.name, `/tools/${section.slug}`, flatten(section));
  }

  return chunks;
}
