import type { Issue } from "../types";

const ISSUE_MAP: Record<string, Issue> = {
  "missing-accessible-name": {
    id: "missing-accessible-name",
    title: "Button has no accessible name",
    severity: "high",
    // Reserved for Phase 3
    what: "",
    affectedUsers: "Screen reader users",
    experience:
      "When focus reaches this button, the screen reader announces 'button' with no additional context. The user cannot tell what the button does.",
    why: "A button without a name cannot be identified or used confidently. It will appear in navigation lists without a useful label.",
    fix: '<button>Save changes</button>\n\n<button aria-label="Close dialog">\n  <XIcon />\n</button>',
  },
  "missing-label": {
    id: "missing-label",
    title: "This input has no associated label",
    severity: "high",
    // Reserved for Phase 3
    what: "",
    affectedUsers: "Screen reader users and keyboard-only users",
    experience:
      "When focus moves to this field, the screen reader announces 'edit text' without describing its purpose.",
    why: "Without a label, filling out the form becomes guesswork and slows down navigation.",
    fix: '<label htmlFor="email">Email address</label>\n<input id="email" type="email" />\n\n<input type="email" aria-label="Email address" />',
  },
  "non-focusable-interactive": {
    id: "non-focusable-interactive",
    title: "Interactive element cannot receive keyboard focus",
    severity: "high",
    // Reserved for Phase 3
    what: "",
    affectedUsers: "Keyboard-only users and screen reader users",
    experience:
      "Pressing Tab skips this element entirely. It cannot be reached or activated without a mouse.",
    why: "If an element cannot be reached with the keyboard, it is effectively inaccessible.",
    fix: '<button onClick={handleClick}>Delete item</button>\n\n<div\n  role="button"\n  tabIndex={0}\n  onClick={handleClick}\n  onKeyDown={(e) => e.key === \'Enter\' && handleClick()}\n>\n  Delete item\n</div>',
  },
};

export function mapIssues(issueIds: string[]): Issue[] {
  return issueIds.flatMap((id) => {
    const issue = ISSUE_MAP[id];
    return issue ? [issue] : [];
  });
}
