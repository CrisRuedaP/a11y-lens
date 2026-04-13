import React, { useEffect, useState } from "react";
import { addons } from "@storybook/manager-api";
import { STORY_RENDERED } from "@storybook/core-events";
import { EmptyState } from "./EmptyState";

export function PanelContainer() {
  const [storyId, setStoryId] = useState<string | null>(null);

  useEffect(() => {
    const channel = addons.getChannel();
    const onStoryRendered = (id: string) => setStoryId(id);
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
      <p style={{ margin: 0, color: "#6b6b6b", fontSize: "11px", fontFamily: "ui-monospace, monospace" }}>
        Active story: {storyId}
      </p>
    </div>
  );
}
