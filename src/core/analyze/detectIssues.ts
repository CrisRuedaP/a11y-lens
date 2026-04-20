import type { DetectedIssue, Pattern } from "../types";

const hasAlphanumeric = (text: string) => /[a-z0-9]/i.test(text);

function hasUsefulName(el: Element): boolean {
  const ariaLabel = el.getAttribute("aria-label")?.trim();
  if (ariaLabel && hasAlphanumeric(ariaLabel)) return true;

  const labelledBy = el.getAttribute("aria-labelledby");
  if (labelledBy) {
    for (const id of labelledBy.split(/\s+/)) {
      const text = el.ownerDocument.getElementById(id)?.textContent?.trim() ?? "";
      if (hasAlphanumeric(text)) return true;
    }
  }

  const text = el.textContent?.trim() ?? "";
  if (hasAlphanumeric(text)) return true;

  return false;
}

// Dialogs must be named via aria-label or aria-labelledby — not from text content
function hasDialogName(el: Element): boolean {
  const ariaLabel = el.getAttribute("aria-label")?.trim();
  if (ariaLabel && hasAlphanumeric(ariaLabel)) return true;

  const labelledBy = el.getAttribute("aria-labelledby");
  if (labelledBy) {
    for (const id of labelledBy.split(/\s+/)) {
      const text = el.ownerDocument.getElementById(id)?.textContent?.trim() ?? "";
      if (hasAlphanumeric(text)) return true;
    }
  }

  return false;
}

function hasAccessibleLabel(input: Element): boolean {
  if (input.getAttribute("aria-label")?.trim()) return true;
  const labelledBy = input.getAttribute("aria-labelledby");
  if (labelledBy) {
    const doc = input.ownerDocument;
    return labelledBy.split(/\s+/).some((id) => doc.getElementById(id) !== null);
  }
  const id = input.getAttribute("id");
  if (id) {
    const doc = input.ownerDocument;
    if (doc.querySelector(`label[for="${CSS.escape(id)}"]`)) return true;
  }
  return false;
}

export function detectIssues(root: Element, pattern: Pattern): DetectedIssue[] {
  const issues: DetectedIssue[] = [];
  const seen = new Set<string>();

  const add = (issueId: string, element: Element | null) => {
    if (!seen.has(issueId)) {
      seen.add(issueId);
      issues.push({ issueId, pattern, element });
    }
  };

  // 0. Dialog without accessible name
  const dialogEl = root.matches('dialog, [role="dialog"]')
    ? root
    : root.querySelector('dialog, [role="dialog"]');
  if (dialogEl && !hasDialogName(dialogEl)) {
    add("missing-accessible-name", dialogEl);
  }

  // 1. Buttons without accessible names
  for (const btn of Array.from(root.querySelectorAll("button"))) {
    if (!hasUsefulName(btn)) {
      if (!seen.has("missing-accessible-name")) {
        seen.add("missing-accessible-name");
        issues.push({ issueId: "missing-accessible-name", pattern: "button", element: btn });
      }
      break;
    }
  }

  // 2. Inputs without labels
  for (const input of Array.from(root.querySelectorAll("input"))) {
    if (!hasAccessibleLabel(input)) {
      add("missing-label", input);
      break;
    }
  }

  // 3. div/span with role="button" but no tabIndex
  for (const el of Array.from(root.querySelectorAll('[role="button"]'))) {
    const tag = el.tagName;
    if ((tag === "DIV" || tag === "SPAN") && el.getAttribute("tabindex") === null) {
      add("non-focusable-interactive", el);
      break;
    }
  }

  return issues;
}
