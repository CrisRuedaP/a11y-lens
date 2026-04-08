export interface AccessibilitySnapshot {
  role: string;
  accessibleName: string | null;
  focusable: boolean;
}

export interface Issue {
  id: string;
  title: string;
  impact: string;
  explanation: string;
  fix: string;
}

export type Pattern = "button" | "input" | "dialog";

export interface PanelProps {
  componentName: string;
  pattern: Pattern;
  issues: Issue[];
  snapshot: AccessibilitySnapshot;
}
