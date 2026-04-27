import React, { useEffect, useState } from "react";
import { addons } from "@storybook/manager-api";
import { STORY_RENDERED } from "@storybook/core-events";
import { EmptyState } from "./EmptyState";
import { Panel } from "./Panel";
import { getStoryElement } from "../../core/analyze/getStoryElement";
import { getSnapshot } from "../../core/analyze/getSnapshot";
import { detectIssues } from "../../core/analyze/detectIssues";
import { mapIssues } from "../../core/explain/mapIssues";
import type { AccessibilitySnapshot, ExplainedIssue, Pattern, PanelProps } from "../../core/types";

const VALID_PATTERNS = new Set<Pattern>(["button", "input", "dialog"]);

function deriveComponentName(storyId: string): string {
  const segment = storyId.split("-")[0] ?? storyId;
  return segment.charAt(0).toUpperCase() + segment.slice(1);
}

function derivePattern(storyId: string): Pattern {
  const segment = storyId.split("-")[0] as Pattern;
  return VALID_PATTERNS.has(segment) ? segment : "button";
}

const SEVERITY_ORDER: Record<ExplainedIssue["severity"], number> = { high: 0, medium: 1, low: 2 };

function sortBySeverity(issues: ExplainedIssue[]): ExplainedIssue[] {
  return [...issues].sort((a, b) => SEVERITY_ORDER[a.severity] - SEVERITY_ORDER[b.severity]);
}

function buildImpactSummary(issues: ExplainedIssue[], pattern: Pattern): string | null {
if (issues.length === 0) return null;
  if (issues.length === 1) {
    if (pattern === "dialog") return "1 issue making this dialog unusable for screen reader users";
    if (pattern === "input") return "1 issue preventing this field from being identified";
    return "1 issue affecting screen reader users";
  }
  return `${issues.length} issues found`;
}

function buildImpactDetail(issues: ExplainedIssue[]): string | null {
  if (issues.length < 2) return null;
  const highCount = issues.filter((i) => i.severity === "high").length;
  const mediumCount = issues.filter((i) => i.severity === "medium").length;
  if (highCount > 0 && mediumCount > 0) {
    return `${highCount} high, ${mediumCount} medium severity`;
  }
  return null;
}

export function PanelContainer() {
  const [panelProps, setPanelProps] = useState<PanelProps | null>(null);

  useEffect(() => {
    const channel = addons.getChannel();

    const onStoryRendered = (storyId: string) => {
      setPanelProps(null);
      // 100ms lets the preview iframe finish rendering before we query the DOM
      setTimeout(() => {
        const root = getStoryElement();
        if (!root) {
          setPanelProps(null);
          return;
        }

        const pattern = derivePattern(storyId);
        const snapshot: AccessibilitySnapshot = getSnapshot(root);
        const issues: ExplainedIssue[] = sortBySeverity(mapIssues(detectIssues(root, pattern)));

        const impactSummary = buildImpactSummary(issues, pattern);
        setPanelProps({
          componentName: deriveComponentName(storyId),
          pattern,
          snapshot,
          issues,
          impactSummary,
          impactDetail: buildImpactDetail(issues),
        });
      }, 100);
    };

    channel.on(STORY_RENDERED, onStoryRendered);
    return () => channel.off(STORY_RENDERED, onStoryRendered);
  }, []);

  if (!panelProps) {
    return React.createElement(EmptyState, null);
  }

  return <Panel {...panelProps} />;
}
