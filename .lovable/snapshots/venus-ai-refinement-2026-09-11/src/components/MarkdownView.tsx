import { Fragment } from "react";

function renderInline(text: string, keyPrefix: string) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).filter(Boolean);
  return parts.map((part, index) => {
    const key = `${keyPrefix}-${index}`;
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={key} className="font-semibold text-foreground">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`") && part.endsWith("`")) {
      return (
        <code key={key} className="rounded bg-muted px-1 py-0.5 text-[0.9em]">
          {part.slice(1, -1)}
        </code>
      );
    }
    return <Fragment key={key}>{part}</Fragment>;
  });
}

/** Minimal Markdown renderer for streamed AI output (headings, lists, paragraphs). */
export function MarkdownView({ text }: { text: string }) {
  const lines = text.split("\n");
  const blocks: React.ReactNode[] = [];
  let list: string[] = [];
  let ordered = false;

  const flushList = (key: string) => {
    if (!list.length) return;
    const items = list.map((item, index) => (
      <li key={`${key}-${index}`} className="leading-relaxed">
        {renderInline(item, `${key}-${index}`)}
      </li>
    ));
    blocks.push(
      ordered ? (
        <ol key={key} className="ml-5 list-decimal space-y-2 text-muted-foreground">
          {items}
        </ol>
      ) : (
        <ul key={key} className="ml-5 list-disc space-y-2 text-muted-foreground">
          {items}
        </ul>
      ),
    );
    list = [];
  };

  lines.forEach((raw, index) => {
    const line = raw.trimEnd();
    const key = `b-${index}`;

    if (!line.trim()) {
      flushList(`${key}-list`);
      return;
    }

    const bullet = line.match(/^\s*[-*]\s+(.*)$/);
    const numbered = line.match(/^\s*\d+[.)]\s+(.*)$/);
    if (bullet || numbered) {
      const nextOrdered = Boolean(numbered);
      if (list.length && nextOrdered !== ordered) flushList(`${key}-list`);
      ordered = nextOrdered;
      list.push((bullet?.[1] ?? numbered?.[1]) as string);
      return;
    }
    flushList(`${key}-list`);

    const heading = line.match(/^(#{1,4})\s+(.*)$/);
    if (heading) {
      const level = (heading[1] ?? "#").length;
      const content = renderInline(heading[2] ?? "", key);
      const className =
        level <= 2
          ? "mt-8 font-display text-2xl font-semibold tracking-tight text-foreground"
          : "mt-6 font-display text-lg font-semibold tracking-tight text-foreground";
      blocks.push(
        <p key={key} className={className}>
          {content}
        </p>,
      );
      return;
    }

    if (/^\s*(---|\*\*\*)\s*$/.test(line)) {
      blocks.push(<hr key={key} className="my-6 border-border" />);
      return;
    }

    if (line.startsWith(">")) {
      blocks.push(
        <blockquote
          key={key}
          className="border-l-2 border-primary/30 pl-4 text-muted-foreground italic"
        >
          {renderInline(line.replace(/^>\s?/, ""), key)}
        </blockquote>,
      );
      return;
    }

    blocks.push(
      <p key={key} className="leading-relaxed text-muted-foreground">
        {renderInline(line, key)}
      </p>,
    );
  });

  flushList("tail-list");

  return <div className="space-y-4">{blocks}</div>;
}
