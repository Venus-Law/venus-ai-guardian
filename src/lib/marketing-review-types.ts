export type RiskLevel = "none" | "low" | "medium" | "high";

export type ReviewIssue = {
  severity: "high" | "medium" | "low";
  title: string;
  category: string;
  flaggedText?: string;
  risk: string;
  fix: string;
  regulatoryBasis?: string;
};

export type ReviewResult = {
  riskLevel: "low" | "medium" | "high";
  riskScore: number;
  summary: string;
  riskAreas: Record<string, RiskLevel>;
  issues: ReviewIssue[];
  clearances: string[];
  priorityActions: string[];
};
