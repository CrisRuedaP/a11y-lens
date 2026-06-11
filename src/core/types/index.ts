export const A11Y_LENS_HIGHLIGHT = "a11y-lens/highlight";
export const A11Y_LENS_CLEAR = "a11y-lens/clear";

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
  uid: string;
}

export interface ExplainedIssue {
  issueId: string;
  pattern: Pattern;
  element: Element | null;
  uid: string;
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
  patternFallback: boolean;
  issues: ExplainedIssue[];
  snapshot: AccessibilitySnapshot;
  statusText: string | null;
  impactSummary: string | null;
}
