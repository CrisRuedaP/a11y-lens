import type { DetectedIssue, ExplainedIssue } from "../types";
import { getExplanation } from "./explanations";

export function mapIssues(detected: DetectedIssue[]): ExplainedIssue[] {
  return detected.map(({ issueId, pattern, element }) => ({
    issueId,
    pattern,
    element,
    ...getExplanation(pattern, issueId),
  }));
}
