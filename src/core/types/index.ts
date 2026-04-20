export interface AccessibilitySnapshot {
  role: string;
  accessibleName: string | null;
  focusable: boolean;
}

export type Pattern = "button" | "input" | "dialog";

export interface DetectedIssue {
  issueId: string;
  pattern: Pattern;
  element: Element | null;
}

export interface ExplainedIssue {
  issueId: string;
  pattern: Pattern;
  title: string;
  // Previously reserved, now active
  what: string;
  affectedUsers: string;
  experience: string;
  why: string;
  fix: string;
  severity: "high" | "medium" | "low";
}

export interface PanelProps {
  componentName: string;
  pattern: Pattern;
  issues: ExplainedIssue[];
  snapshot: AccessibilitySnapshot;
  impactSummary: string | null;
  impactDetail: string | null;
}
