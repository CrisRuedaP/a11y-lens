import type { PanelProps } from "../../core/types";

export const mockProps: PanelProps = {
  componentName: "Button",
  pattern: "button",
  snapshot: {
    role: "button",
    accessibleName: null,
    focusable: true,
  },
  issues: [
    {
      id: "missing-accessible-name",
      title: "Missing accessible name",
      impact: "Screen reader announces 'button' with no context.",
      explanation:
        "When focus reaches this button, the screen reader announces 'button' with no additional context. The user cannot tell what the button does.",
      fix: '<button aria-label="Save changes">…</button>',
    },
  ],
};
