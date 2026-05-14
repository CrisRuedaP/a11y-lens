import React, { useEffect, useState } from "react";
import { addons, useParameter } from "@storybook/manager-api";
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

function buildStatusText(issues: ExplainedIssue[], pattern: Pattern): string | null {
  if (issues.length === 0) return "No issues found";
  if (issues.length === 1) {
    if (pattern === "dialog") return "1 issue making this dialog unusable for screen reader users";
    if (pattern === "input") return "1 issue preventing this field from being identified";
    return "1 issue affecting screen reader users";
  }
  return `${issues.length} issues found`;
}

function buildImpactSummary(issues: ExplainedIssue[]): string | null {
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
  const a11yLensParams = useParameter<{ pattern?: Pattern }>("a11yLens", {});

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

        const pattern = a11yLensParams?.pattern ?? derivePattern(storyId);
        const detected = detectIssues(root, pattern);
        const issues: ExplainedIssue[] = sortBySeverity(mapIssues(detected));

        // Dialog pattern: always snapshot the dialog element, not a child.
        // Other patterns: use the first detected element (the one with the issue).
        // MVP: uses first detected element.
        // TODO Phase 5: propagate element through ExplainedIssue
        // and use issues[0] after severity sort for consistency.
        const dialogEl = pattern === "dialog"
          ? root.querySelector('dialog, [role="dialog"]') ?? root
          : null;
const firstWithElement = detected.find((d) => d.element);
        const snapshotElement = dialogEl ?? firstWithElement?.element ?? root;
        const snapshot: AccessibilitySnapshot = getSnapshot(snapshotElement);

        setPanelProps({
          componentName: deriveComponentName(storyId),
          pattern,
          snapshot,
          issues,
          statusText: buildStatusText(issues, pattern),
          impactSummary: buildImpactSummary(issues),
        });
      }, 100);
    };

    channel.on(STORY_RENDERED, onStoryRendered);
    return () => channel.off(STORY_RENDERED, onStoryRendered);
  }, [a11yLensParams]);

  if (!panelProps) {
    return React.createElement(EmptyState, null);
  }

  return <Panel {...panelProps} />;
}
