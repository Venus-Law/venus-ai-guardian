import { createFileRoute } from "@tanstack/react-router";
import { PracticeAreaPage, practiceAreaHead } from "@/components/PracticeAreaPage";
import { practiceAreaBySlug } from "@/lib/practice-areas";

const content = practiceAreaBySlug["/ai-governance"];

export const Route = createFileRoute("/ai-governance")({
  head: () => practiceAreaHead(content),
  component: () => <PracticeAreaPage content={content} />,
});
