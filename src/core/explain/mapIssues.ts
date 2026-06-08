import type { DetectedIssue, ExplainedIssue } from "../types";
import { getExplanation } from "./explanations";

export function mapIssues(detected: DetectedIssue[]): ExplainedIssue[] {
  return detected.map(({ issueId, pattern, element, uid }) => ({
    issueId,
    pattern,
    element,
    uid,
    ...getExplanation(pattern, issueId),
  }));
}
