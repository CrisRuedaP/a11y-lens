import React, { useEffect, useReducer } from "react";
import { addons, useParameter } from "@storybook/manager-api";
import { STORY_RENDERED } from "@storybook/core-events";
import { EmptyState } from "./EmptyState";
import { Panel } from "./Panel";
import { getStoryElement } from "../../core/analyze/getStoryElement";
import { getSnapshot } from "../../core/analyze/getSnapshot";
import { detectIssues } from "../../core/analyze/detectIssues";
import { mapIssues } from "../../core/explain/mapIssues";
import type { AccessibilitySnapshot, ExplainedIssue, Pattern, PanelProps } from "../../core/types";
import { A11Y_LENS_HIGHLIGHT, A11Y_LENS_CLEAR } from "../../core/types";

type PanelState =
  | { status: "idle" }
  | { status: "analyzing" }
  | { status: "ready"; props: PanelProps }
  | { status: "error"; message: string };

type PanelAction =
  | { type: "STORY_CHANGE" }
  | { type: "ANALYSIS_START" }
  | { type: "ANALYSIS_COMPLETE"; props: PanelProps }
  | { type: "ANALYSIS_ERROR"; message: string };

function panelReducer(_state: PanelState, action: PanelAction): PanelState {
  switch (action.type) {
    case "STORY_CHANGE":
      return { status: "idle" };
    case "ANALYSIS_START":
      return { status: "analyzing" };
    case "ANALYSIS_COMPLETE":
      return { status: "ready", props: action.props };
    case "ANALYSIS_ERROR":
      return { status: "error", message: action.message };
  }
}

const VALID_PATTERNS = new Set<Pattern>(["button", "input", "dialog"]);

function deriveComponentName(storyId: string): string {
  const segment = storyId.split("-")[0] ?? storyId;
  return segment.charAt(0).toUpperCase() + segment.slice(1);
}


const SEVERITY_ORDER: Record<ExplainedIssue["severity"], number> = { high: 0, medium: 1, low: 2 };

function sortBySeverity(issues: ExplainedIssue[]): ExplainedIssue[] {
  return issues.toSorted((a, b) => SEVERITY_ORDER[a.severity] - SEVERITY_ORDER[b.severity]);
}

function buildStatusText(issues: ExplainedIssue[], pattern: Pattern): string | null {
  if (issues.length === 0) return "No issues found";
  if (issues.length === 1) return `1 accessibility issue found in this ${pattern}`;
  return `${issues.length} accessibility issues found in this ${pattern}`;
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
  const [state, dispatch] = useReducer(panelReducer, { status: "idle" });
  const a11yLensParams = useParameter<{ pattern?: Pattern }>("a11yLens", {});

  const channel = addons.getChannel();
  const onHighlight = (selector: string) => channel.emit(A11Y_LENS_HIGHLIGHT, selector);
  const onClear = () => channel.emit(A11Y_LENS_CLEAR);

  useEffect(() => {
    const onStoryRendered = (storyId: string) => {
      channel.emit(A11Y_LENS_CLEAR);
      dispatch({ type: "STORY_CHANGE" });
      // 100ms lets the preview iframe finish rendering before we query the DOM
      setTimeout(() => {
        dispatch({ type: "ANALYSIS_START" });
        const root = getStoryElement();
        if (!root) {
          dispatch({ type: "ANALYSIS_ERROR", message: "Story root not found" });
          return;
        }

        const explicitPattern = a11yLensParams?.pattern;
        const segment = storyId.split("-")[0] as Pattern;
        const derivedPattern = VALID_PATTERNS.has(segment) ? segment : null;
        const pattern = explicitPattern ?? derivedPattern ?? "button";
        const patternFallback = !explicitPattern && !derivedPattern;
        if (patternFallback) {
          console.warn(
            `[a11y-lens] Could not determine pattern for "${storyId}". ` +
            `Falling back to "button". Add parameters.a11yLens.pattern to your story.`
          );
        }
        const detected = detectIssues(root, pattern);
        const issues: ExplainedIssue[] = sortBySeverity(mapIssues(detected));

        // Dialog pattern: always snapshot the dialog element, not a child.
        // Other patterns: use the highest-severity issue's element (issues is already sorted).
        const snapshotElement =
          (pattern === "dialog"
            ? root.querySelector('dialog, [role="dialog"]') ?? root
            : issues[0]?.element) ?? root;
        const snapshot: AccessibilitySnapshot = getSnapshot(snapshotElement);

        dispatch({
          type: "ANALYSIS_COMPLETE",
          props: {
            componentName: deriveComponentName(storyId),
            pattern,
            patternFallback,
            snapshot,
            issues,
            statusText: buildStatusText(issues, pattern),
            impactSummary: buildImpactSummary(issues),
          },
        });
      }, 100);
    };

    channel.on(STORY_RENDERED, onStoryRendered);
    return () => channel.off(STORY_RENDERED, onStoryRendered);
  }, [a11yLensParams, channel]);

  if (state.status === "ready") {
    return <Panel {...state.props} onHighlight={onHighlight} onClear={onClear} />;
  }

  return React.createElement(EmptyState, null);
}
