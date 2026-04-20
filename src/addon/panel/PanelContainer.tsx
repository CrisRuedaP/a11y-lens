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

function buildImpactSummary(issues: ExplainedIssue[]): string | null {
  if (issues.length === 0) return null;
  return `${issues.length} issue${issues.length !== 1 ? "s" : ""} affecting screen reader users`;
}

export function PanelContainer() {
  const [panelProps, setPanelProps] = useState<PanelProps | null>(null);

  useEffect(() => {
    const channel = addons.getChannel();

    const onStoryRendered = (storyId: string) => {
      setTimeout(() => {
        const root = getStoryElement();
        if (!root) {
          setPanelProps(null);
          return;
        }

        const pattern = derivePattern(storyId);
        const snapshot: AccessibilitySnapshot = getSnapshot(root);
        const issues: ExplainedIssue[] = mapIssues(detectIssues(root, pattern));

        setPanelProps({
          componentName: deriveComponentName(storyId),
          pattern,
          snapshot,
          issues,
          impactSummary: buildImpactSummary(issues),
          impactDetail: null,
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
