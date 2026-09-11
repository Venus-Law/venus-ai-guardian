import {
  negotiationPlaybook,
  legalDevNotifier,
  marketingContentReviewer,
  promptingSuite,
  ndaRiskAnalyzer,
  legalEscalationTracker,
  thoughtLeadershipWorkflow,
  roiTool,
  legalDraftingAssistant,
  teamHandbook,
  trainingModules,
  legalAiToolComparison,
  dailyTaskAutomations,
  vendorAssessment,
} from "@/lib/ai-tools";
import { toolSlug } from "@/lib/tool-details";

export type ToolSectionEntry = {
  slug: string;
  eyebrow: string;
  name: string;
  summary: string;
  href: string;
  items: { title: string; description: string }[];
  level: SkillLevel;
  /** "Available" tools run on this site; "Framework" items are methodologies we apply in engagements. */
  status: ToolStatus;
};

export type ToolStatus = "Available" | "Framework";

const baseToolSections: Omit<ToolSectionEntry, "slug" | "level" | "status">[] = [
  {
    eyebrow: "Playbook",
    name: negotiationPlaybook.name,
    summary: negotiationPlaybook.summary,
    href: negotiationPlaybook.href,
    items: negotiationPlaybook.modules,
  },
  {
    eyebrow: "Monitoring",
    name: legalDevNotifier.name,
    summary: legalDevNotifier.summary,
    href: legalDevNotifier.href,
    items: legalDevNotifier.features,
  },
  {
    eyebrow: "Review",
    name: marketingContentReviewer.name,
    summary: marketingContentReviewer.summary,
    href: marketingContentReviewer.href,
    items: marketingContentReviewer.checks,
  },
  {
    eyebrow: "Prompting Suite",
    name: promptingSuite.name,
    summary: promptingSuite.summary,
    href: promptingSuite.href,
    items: promptingSuite.areas,
  },
  {
    eyebrow: "Analyzer",
    name: ndaRiskAnalyzer.name,
    summary: ndaRiskAnalyzer.summary,
    href: ndaRiskAnalyzer.href,
    items: ndaRiskAnalyzer.checks,
  },
  {
    eyebrow: "Escalation",
    name: legalEscalationTracker.name,
    summary: legalEscalationTracker.summary,
    href: legalEscalationTracker.href,
    items: legalEscalationTracker.stages,
  },
  {
    eyebrow: "Thought Leadership",
    name: thoughtLeadershipWorkflow.name,
    summary: thoughtLeadershipWorkflow.summary,
    href: thoughtLeadershipWorkflow.href,
    items: thoughtLeadershipWorkflow.stages,
  },
  {
    eyebrow: "ROI",
    name: roiTool.name,
    summary: roiTool.summary,
    href: roiTool.href,
    items: roiTool.metrics,
  },
  {
    eyebrow: "Drafting",
    name: legalDraftingAssistant.name,
    summary: legalDraftingAssistant.summary,
    href: legalDraftingAssistant.href,
    items: legalDraftingAssistant.steps,
  },
  {
    eyebrow: "Handbook",
    name: teamHandbook.name,
    summary: teamHandbook.summary,
    href: teamHandbook.href,
    items: teamHandbook.sections,
  },
  {
    eyebrow: "Training",
    name: trainingModules.name,
    summary: trainingModules.summary,
    href: trainingModules.href,
    items: trainingModules.modules,
  },
  {
    eyebrow: "Comparison",
    name: legalAiToolComparison.name,
    summary: legalAiToolComparison.summary,
    href: legalAiToolComparison.href,
    items: legalAiToolComparison.axes,
  },
  {
    eyebrow: "Automation",
    name: dailyTaskAutomations.name,
    summary: dailyTaskAutomations.summary,
    href: dailyTaskAutomations.href,
    items: dailyTaskAutomations.tasks,
  },
  {
    eyebrow: "Vendor Assessment",
    name: vendorAssessment.name,
    summary: vendorAssessment.summary,
    href: vendorAssessment.href,
    items: vendorAssessment.dimensions,
  },
];

export const skillLevels = ["Beginner", "Intermediate", "Advanced"] as const;
export type SkillLevel = (typeof skillLevels)[number];

export const skillLevelBlurbs: Record<SkillLevel, string> = {
  Beginner: "Start here if your team is new to AI — learning, comparing, and building habits.",
  Intermediate: "For teams already using AI who want repeatable drafting and review workflows.",
  Advanced: "For programs with governance in place that need monitoring and oversight depth.",
};

const LEVEL_BY_EYEBROW: Record<string, SkillLevel> = {
  Training: "Beginner",
  Handbook: "Beginner",
  "Prompting Suite": "Beginner",
  Comparison: "Beginner",
  ROI: "Beginner",
  Playbook: "Intermediate",
  Review: "Intermediate",
  Drafting: "Intermediate",
  Analyzer: "Intermediate",
  Automation: "Intermediate",
  Escalation: "Intermediate",
  "Thought Leadership": "Intermediate",
  Monitoring: "Advanced",
  "Vendor Assessment": "Advanced",
};

export const toolSections: ToolSectionEntry[] = baseToolSections.map((section) => ({
  ...section,
  slug: toolSlug(section.name),
  level: LEVEL_BY_EYEBROW[section.eyebrow] ?? "Intermediate",
  status: section.href.startsWith("/") ? "Available" : "Framework",
}));

export const getToolSection = (slug: string) => toolSections.find((s) => s.slug === slug);
