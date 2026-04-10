export interface AccessibilitySnapshot {
  role: string;
  accessibleName: string | null;
  focusable: boolean;
}

export interface Issue {
  id: string;
  title: string;
  severity: "high" | "medium" | "low";
  // Reserved for richer issue explanations in Phase 3
  what: string;
  affectedUsers: string;
  experience: string;
  why: string;
  fix: string;
}

export type Pattern = "button" | "input" | "dialog";

export interface PanelProps {
  componentName: string;
  pattern: Pattern;
  issues: Issue[];
  snapshot: AccessibilitySnapshot;
  impactSummary: string | null;
  impactDetail: string | null;
}
