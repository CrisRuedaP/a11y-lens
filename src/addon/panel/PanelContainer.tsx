import React, { useEffect, useState } from "react";
import { addons } from "@storybook/manager-api";
import { STORY_RENDERED } from "@storybook/core-events";
import { EmptyState } from "./EmptyState";
import { getStoryElement } from "../../core/analyze/getStoryElement";
import { getSnapshot } from "../../core/analyze/getSnapshot";
import { detectIssues } from "../../core/analyze/detectIssues";
import { mapIssues } from "../../core/explain/mapIssues";
import type { AccessibilitySnapshot, Issue } from "../../core/types";

export function PanelContainer() {
  const [storyId, setStoryId] = useState<string | null>(null);
  const [snapshot, setSnapshot] = useState<AccessibilitySnapshot | null>(null);
  const [issueIds, setIssueIds] = useState<string[]>([]);
  const [issues, setIssues] = useState<Issue[]>([]);

  useEffect(() => {
    const channel = addons.getChannel();

    const onStoryRendered = (id: string) => {
      setStoryId(id);
      setTimeout(() => {
        const root = getStoryElement();
        if (root) {
          setSnapshot(getSnapshot(root));
          const detected = detectIssues(root);
          setIssueIds(detected);
          setIssues(mapIssues(detected));
        } else {
          setSnapshot(null);
          setIssueIds([]);
          setIssues([]);
        }
      }, 100);
    };

    channel.on(STORY_RENDERED, onStoryRendered);
    return () => channel.off(STORY_RENDERED, onStoryRendered);
  }, []);

  if (!storyId) {
    return React.createElement(EmptyState, null);
  }

  return (
    <div style={{
      padding: "16px",
      fontFamily: "system-ui, -apple-system, sans-serif",
      fontSize: "13px",
      color: "#1a1a1a",
      background: "#ffffff",
      minHeight: "100%",
    }}>
      <p style={{ margin: "0 0 8px", color: "#6b6b6b", fontSize: "11px", fontFamily: "ui-monospace, monospace" }}>
        Story: {storyId}
      </p>
      {snapshot ? (
        <table style={{ borderCollapse: "collapse", fontSize: "12px", marginBottom: "12px" }}>
          <tbody>
            {(
              [
                ["role", snapshot.role],
                ["accessibleName", snapshot.accessibleName ?? "(none)"],
                ["focusable", String(snapshot.focusable)],
              ] as [string, string][]
            ).map(([key, value]) => (
              <tr key={key}>
                <td style={{ color: "#6b6b6b", paddingRight: "16px", paddingBottom: "4px", fontFamily: "ui-monospace, monospace" }}>{key}</td>
                <td style={{ paddingBottom: "4px", fontFamily: "ui-monospace, monospace" }}>{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p style={{ margin: "0 0 12px", color: "#6b6b6b", fontSize: "12px" }}>No element found.</p>
      )}
      <p style={{ margin: "0 0 4px", fontSize: "10px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#6b6b6b" }}>
        Detected issues
      </p>
      {issueIds.length === 0 ? (
        <p style={{ margin: "0 0 12px", fontSize: "12px", color: "#6b6b6b", fontFamily: "ui-monospace, monospace" }}>[]</p>
      ) : (
        <ul style={{ margin: "0 0 12px", padding: 0, listStyle: "none" }}>
          {issueIds.map((id) => (
            <li key={id} style={{ fontSize: "12px", fontFamily: "ui-monospace, monospace", color: "#1a1a1a", paddingBottom: "2px" }}>
              – {id}
            </li>
          ))}
        </ul>
      )}
      {issues.length > 0 && (
        <>
          <p style={{ margin: "0 0 4px", fontSize: "10px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#6b6b6b" }}>
            Mapped issues
          </p>
          <ul style={{ margin: 0, padding: 0, listStyle: "none" }}>
            {issues.map((issue) => (
              <li key={issue.id} style={{ fontSize: "12px", color: "#1a1a1a", paddingBottom: "4px" }}>
                – {issue.title}
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
