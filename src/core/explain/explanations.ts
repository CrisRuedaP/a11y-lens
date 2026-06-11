import type { Pattern } from "../types";

type ExplanationEntry = {
  title: string;
  what: string;
  affectedUsers: string;
  experience: string;
  why: string;
  fix: string;
  severity: "high" | "medium" | "low";
};

type ExplanationKey =
  `${"button" | "dialog" | "input"}:${"missing-accessible-name" | "missing-label" | "non-focusable-interactive"}`;

const FALLBACK: ExplanationEntry = {
  title: "Accessibility issue detected",
  what: "This element has an accessibility issue.",
  affectedUsers: "Assistive technology users",
  experience: "Users relying on assistive technology may be unable to interact with this element.",
  why: "Elements must be accessible to all users regardless of how they navigate.",
  fix: "",
  severity: "medium",
};

const EXPLANATIONS: Record<ExplanationKey, ExplanationEntry> = {
  "button:missing-accessible-name": {
    title: "Button has no accessible name",
    what: "This button has no accessible name.",
    affectedUsers: "Screen reader users",
    experience:
      "When focus reaches this button, the screen reader announces 'button' with no additional context. The user cannot tell what the button does.",
    why: "A button without a name cannot be identified or used confidently. It will appear in navigation lists without a useful label.",
    fix: `// Icon-only button — describe the action with aria-label
<button aria-label="Close dialog">
  <XIcon aria-hidden="true" />
</button>

// Button with visible text — the content is already the label
<button>Save changes</button>`,
    severity: "medium",
  },
  "button:missing-label": FALLBACK,
  "button:non-focusable-interactive": {
    title: "Interactive element cannot receive keyboard focus",
    what: "This interactive element cannot receive keyboard focus.",
    affectedUsers: "Keyboard-only users and screen reader users",
    experience:
      "Pressing Tab skips this element entirely. It cannot be reached or activated without a mouse.",
    why: "If an element cannot be reached with the keyboard, it is effectively inaccessible.",
    fix: `// Preferred: native <button> — focusable and activatable by default
<button onClick={handleClick}>Delete item</button>

// Alternative: div fallback — must add role, tabIndex, and keyboard handling
<div
  role="button"
  tabIndex={0}
  onClick={handleClick}
  onKeyDown={(e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleClick();
    }
  }}
>
  Delete item
</div>`,
    severity: "high",
  },
  "dialog:missing-accessible-name": {
    title: "Dialog has no accessible name",
    what: "This dialog has no accessible name.",
    affectedUsers: "Screen reader users",
    experience:
      "When the dialog opens, the screen reader announces 'dialog' but does not provide context about its purpose.",
    why: "Users cannot understand what the dialog is about before interacting with it.",
    fix: `// Preferred: native <dialog> with aria-labelledby pointing to its heading
<dialog aria-labelledby="dialog-title">
  <h2 id="dialog-title">Confirm deletion</h2>
  <p>This action cannot be undone.</p>
  <button>Delete</button>
  <button>Cancel</button>
</dialog>

// Alternative: div with role="dialog" when native <dialog> is not used
<div role="dialog" aria-labelledby="dialog-title" aria-modal="true">
  <h2 id="dialog-title">Confirm deletion</h2>
  <p>This action cannot be undone.</p>
  <button>Delete</button>
  <button>Cancel</button>
</div>
{/* ⚠️ aria-modal="true" does not trap focus automatically.
    You must implement focus trap in JavaScript, or use the
    native <dialog> element which handles this natively. */}`,
    severity: "high",
  },
  "dialog:missing-label": FALLBACK,
  "dialog:non-focusable-interactive": FALLBACK,
  "input:missing-accessible-name": FALLBACK,
  "input:missing-label": {
    title: "Input has no associated label",
    what: "This input has no associated label.",
    affectedUsers: "Screen reader users and keyboard-only users",
    experience:
      "When focus moves to this field, the screen reader announces 'edit text' without describing its purpose.",
    why: "Without a label, filling out the form becomes guesswork and slows down navigation.",
    fix: `// Preferred: visible <label> linked with htmlFor and a matching id
<label htmlFor="email">Email address</label>
<input id="email" type="email" />

// Alternative: aria-label when a visible label is not possible
<input type="email" aria-label="Email address" />`,
    severity: "high",
  },
  "input:non-focusable-interactive": FALLBACK,
};

export function getExplanation(pattern: Pattern, issueId: string): ExplanationEntry {
  const key = `${pattern}:${issueId}`;
  const result = (EXPLANATIONS as Record<string, ExplanationEntry | undefined>)[key];
  if (result === undefined) {
    console.warn(`[a11y-lens] No explanation found for "${key}". Using fallback.`);
    return FALLBACK;
  }
  return result;
}
