import type { Pattern } from "../types";

type ExplanationEntry = {
  title: string;
  what: string;
  affectedUsers: string;
  experience: string;
  why: string;
  severity: "high" | "medium" | "low";
};

const EXPLANATIONS: Record<string, ExplanationEntry> = {
  "button:missing-accessible-name": {
    title: "Button has no accessible name",
    what: "This button has no accessible name.",
    affectedUsers: "Screen reader users",
    experience:
      "When focus reaches this button, the screen reader announces 'button' with no additional context. The user cannot tell what the button does.",
    why: "A button without a name cannot be identified or used confidently. It will appear in navigation lists without a useful label.",
    severity: "high",
  },
  "dialog:missing-accessible-name": {
    title: "Dialog has no accessible name",
    what: "This dialog has no accessible name.",
    affectedUsers: "Screen reader users",
    experience:
      "When the dialog opens, the screen reader announces 'dialog' but does not provide context about its purpose.",
    why: "Users cannot understand what the dialog is about before interacting with it.",
    severity: "high",
  },
  "input:missing-label": {
    title: "Input has no associated label",
    what: "This input has no associated label.",
    affectedUsers: "Screen reader users and keyboard-only users",
    experience:
      "When focus moves to this field, the screen reader announces 'edit text' without describing its purpose.",
    why: "Without a label, filling out the form becomes guesswork and slows down navigation.",
    severity: "high",
  },
  "button:non-focusable-interactive": {
    title: "Interactive element cannot receive keyboard focus",
    what: "This interactive element cannot receive keyboard focus.",
    affectedUsers: "Keyboard-only users and screen reader users",
    experience:
      "Pressing Tab skips this element entirely. It cannot be reached or activated without a mouse.",
    why: "If an element cannot be reached with the keyboard, it is effectively inaccessible.",
    severity: "high",
  },
};

const FALLBACK: ExplanationEntry = {
  title: "Accessibility issue detected",
  what: "This element has an accessibility issue.",
  affectedUsers: "Assistive technology users",
  experience: "Users relying on assistive technology may be unable to interact with this element.",
  why: "Elements must be accessible to all users regardless of how they navigate.",
  severity: "medium",
};

export function getExplanation(pattern: Pattern, issueId: string): ExplanationEntry {
  return EXPLANATIONS[`${pattern}:${issueId}`] ?? FALLBACK;
}
