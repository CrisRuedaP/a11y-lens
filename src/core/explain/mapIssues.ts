import type { DetectedIssue, ExplainedIssue } from "../types";
import { getExplanation } from "./explanations";

const FIX_MAP: Record<string, string> = {
  "missing-accessible-name":
    '<button>Save changes</button>\n\n<button aria-label="Close dialog">\n  <XIcon />\n</button>',
  "missing-label":
    '<label htmlFor="email">Email address</label>\n<input id="email" type="email" />\n\n<input type="email" aria-label="Email address" />',
  "non-focusable-interactive":
    '<button onClick={handleClick}>Delete item</button>\n\n<div\n  role="button"\n  tabIndex={0}\n  onClick={handleClick}\n  onKeyDown={(e) => e.key === \'Enter\' && handleClick()}\n>\n  Delete item\n</div>',
};

export function mapIssues(detected: DetectedIssue[]): ExplainedIssue[] {
  return detected.map(({ issueId, pattern }) => {
    const explanation = getExplanation(pattern, issueId);
    return {
      issueId,
      pattern,
      ...explanation,
      fix: FIX_MAP[issueId] ?? "",
    };
  });
}
