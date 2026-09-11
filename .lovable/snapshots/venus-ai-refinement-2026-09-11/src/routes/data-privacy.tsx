import { createFileRoute } from "@tanstack/react-router";
import { PracticeAreaPage, practiceAreaHead } from "@/components/PracticeAreaPage";
import { practiceAreaBySlug } from "@/lib/practice-areas";

const content = practiceAreaBySlug["/data-privacy"];

export const Route = createFileRoute("/data-privacy")({
  head: () => practiceAreaHead(content),
  component: () => <PracticeAreaPage content={content} />,
});
