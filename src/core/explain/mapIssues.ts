import type { DetectedIssue, ExplainedIssue } from "../types";
import { getExplanation } from "./explanations";

export function mapIssues(detected: DetectedIssue[]): ExplainedIssue[] {
  return detected.map(({ issueId, pattern }) => {
    const explanation = getExplanation(pattern, issueId);
    return {
      issueId,
      pattern,
      ...explanation,
    };
  });
}
