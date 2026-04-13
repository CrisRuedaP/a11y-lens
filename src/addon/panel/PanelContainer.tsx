import React, { useEffect, useState } from "react";
import { addons } from "@storybook/manager-api";
import { STORY_RENDERED } from "@storybook/core-events";
import { EmptyState } from "./EmptyState";
import { getStoryElement } from "../../core/analyze/getStoryElement";
import { getSnapshot } from "../../core/analyze/getSnapshot";
import type { AccessibilitySnapshot } from "../../core/types";

export function PanelContainer() {
  const [storyId, setStoryId] = useState<string | null>(null);
  const [snapshot, setSnapshot] = useState<AccessibilitySnapshot | null>(null);

  useEffect(() => {
    const channel = addons.getChannel();

    const onStoryRendered = (id: string) => {
      setStoryId(id);
      setTimeout(() => {
        const el = getStoryElement();
        if (el) setSnapshot(getSnapshot(el));
        else setSnapshot(null);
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
        <table style={{ borderCollapse: "collapse", fontSize: "12px" }}>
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
        <p style={{ margin: 0, color: "#6b6b6b", fontSize: "12px" }}>No element found.</p>
      )}
    </div>
  );
}
