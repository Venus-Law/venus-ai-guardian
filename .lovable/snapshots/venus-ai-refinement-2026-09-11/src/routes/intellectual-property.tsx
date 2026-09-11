import { createFileRoute } from "@tanstack/react-router";
import { PracticeAreaPage, practiceAreaHead } from "@/components/PracticeAreaPage";
import { practiceAreaBySlug } from "@/lib/practice-areas";

const content = practiceAreaBySlug["/intellectual-property"];

export const Route = createFileRoute("/intellectual-property")({
  head: () => practiceAreaHead(content),
  component: () => <PracticeAreaPage content={content} />,
});
