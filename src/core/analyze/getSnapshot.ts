import { computeAccessibleName } from "dom-accessibility-api";
import type { AccessibilitySnapshot } from "../types";

const PRIMARY_SELECTOR = 'button, input, select, textarea, a[href], dialog, [role]';

const NATURALLY_FOCUSABLE = new Set(["BUTTON", "A", "INPUT", "SELECT", "TEXTAREA"]);

const IMPLICIT_ROLES: Record<string, string> = {
  INPUT: "textbox",
  BUTTON: "button",
  A: "link",
  SELECT: "combobox",
  TEXTAREA: "textbox",
};

function getRole(el: Element): string {
  const explicit = el.getAttribute("role");
  if (explicit) return explicit;
  return IMPLICIT_ROLES[el.tagName] ?? el.tagName.toLowerCase();
}

function isFocusable(el: Element): boolean {
  const tabIndex = el.getAttribute("tabindex");
  if (tabIndex !== null) return parseInt(tabIndex, 10) >= 0;
  return NATURALLY_FOCUSABLE.has(el.tagName);
}

export function getSnapshot(root: Element): AccessibilitySnapshot {
  const el = root.querySelector(PRIMARY_SELECTOR) ?? root;
  const name = computeAccessibleName(el);
  return {
    role: getRole(el),
    accessibleName: name.trim() || null,
    focusable: isFocusable(el),
  };
}
