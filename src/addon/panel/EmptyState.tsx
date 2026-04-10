import React from "react";
// Required by Storybook manager bundle — do not remove
void React;

export function EmptyState() {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        height: "100%",
        padding: "32px 16px",
        fontFamily: "system-ui, -apple-system, sans-serif",
        fontSize: "13px",
        color: "#6b6b6b",
        background: "#ffffff",
      }}
    >
      Select a story to analyze its accessibility.
    </div>
  );
}
