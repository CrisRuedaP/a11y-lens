import type { PanelProps } from "../../core/types";

export const mockDialogBroken: PanelProps = {
  componentName: "ConfirmDialog",
  pattern: "dialog",
  snapshot: {
    role: "dialog",
    accessibleName: null,
    focusable: true,
  },
  impactSummary: "2 issues affecting screen reader users",
  impactDetail: "1 of them makes this dialog hard to understand before interacting.",
  issues: [
    {
      id: "dialog-no-accessible-name",
      title: "Dialog has no accessible name",
      severity: "high",
      what: "This dialog has no accessible name.",
      affectedUsers: "Screen reader users",
      experience:
        "When the dialog opens, the screen reader announces 'dialog' but does not provide context about its purpose.",
      why: "Users cannot understand what the dialog is about before interacting with it.",
      fix: '<div role="dialog" aria-labelledby="dialog-title">\n  <h2 id="dialog-title">Confirm deletion</h2>\n</div>',
    },
    {
      id: "button-no-accessible-name",
      title: "Close button has no accessible name",
      severity: "medium",
      what: "This button has no accessible name.",
      affectedUsers: "Screen reader users",
      experience:
        "When focus reaches this button, the screen reader announces 'button' with no additional context. The user cannot tell what the button does.",
      why: "A button without a name cannot be identified or used confidently. It will appear in navigation lists without a useful label.",
      fix: '<button aria-label="Close dialog">\n  <XIcon />\n</button>',
    },
  ],
};

export const mockDialogMissingName: PanelProps = {
  componentName: "ConfirmDialog",
  pattern: "dialog",
  snapshot: {
    role: "dialog",
    accessibleName: null,
    focusable: true,
  },
  impactSummary: null,
  impactDetail: null,
  issues: [
    {
      id: "dialog-no-accessible-name",
      title: "Dialog has no accessible name",
      severity: "high",
      what: "This dialog has no accessible name.",
      affectedUsers: "Screen reader users",
      experience:
        "When the dialog opens, the screen reader announces 'dialog' but does not provide context about its purpose.",
      why: "Users cannot understand what the dialog is about before interacting with it.",
      fix: '<div role="dialog" aria-labelledby="dialog-title">\n  <h2 id="dialog-title">Confirm deletion</h2>\n</div>',
    },
  ],
};

export const mockDialogUnlabeledButton: PanelProps = {
  componentName: "ConfirmDialog",
  pattern: "dialog",
  snapshot: {
    role: "dialog",
    accessibleName: "Confirm deletion",
    focusable: true,
  },
  impactSummary: "1 issue affecting screen reader users",
  impactDetail: null,
  issues: [
    {
      id: "button-no-accessible-name",
      title: "Close button has no accessible name",
      severity: "medium",
      what: "This button has no accessible name.",
      affectedUsers: "Screen reader users",
      experience:
        "When focus reaches this button, the screen reader announces 'button' with no additional context. The user cannot tell what the button does.",
      why: "A button without a name cannot be identified or used confidently. It will appear in navigation lists without a useful label.",
      fix: '<button aria-label="Close dialog">\n  <XIcon />\n</button>',
    },
  ],
};

export const mockDialogFixed: PanelProps = {
  componentName: "ConfirmDialog",
  pattern: "dialog",
  snapshot: {
    role: "dialog",
    accessibleName: "Confirm deletion",
    focusable: true,
  },
  impactSummary: null,
  impactDetail: null,
  issues: [],
};

export const mockButtonBroken: PanelProps = {
  componentName: "IconButton",
  pattern: "button",
  snapshot: {
    role: "button",
    accessibleName: null,
    focusable: true,
  },
  impactSummary: "1 issue affecting screen reader users",
  impactDetail: null,
  issues: [
    {
      id: "button-no-accessible-name",
      title: "Button has no accessible name",
      severity: "medium",
      what: "This button has no accessible name.",
      affectedUsers: "Screen reader users",
      experience:
        "When focus reaches this button, the screen reader announces 'button' with no additional context. The user cannot tell what the button does.",
      why: "A button without a name cannot be identified or used confidently. It will appear in navigation lists without a useful label.",
      fix: '<button aria-label="Delete item">\n  <TrashIcon />\n</button>',
    },
  ],
};

export const mockButtonFixed: PanelProps = {
  componentName: "IconButton",
  pattern: "button",
  snapshot: {
    role: "button",
    accessibleName: "Delete item",
    focusable: true,
  },
  impactSummary: null,
  impactDetail: null,
  issues: [],
};
