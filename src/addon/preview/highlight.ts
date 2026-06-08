import { addons } from "@storybook/preview-api";
import { STORY_RENDERED } from "@storybook/core-events";
import { A11Y_LENS_HIGHLIGHT, A11Y_LENS_CLEAR } from "../../core/types";

let highlighted: HTMLElement | null = null;

function applyHighlight(el: HTMLElement): void {
  clearHighlight();
  el.style.outline = "2px solid #F0997B";
  el.style.outlineOffset = "2px";
  el.style.borderRadius = "2px";
  highlighted = el;
}

function clearHighlight(): void {
  if (!highlighted) return;
  highlighted.style.outline = "";
  highlighted.style.outlineOffset = "";
  highlighted.style.borderRadius = "";
  highlighted = null;
}

const channel = addons.getChannel();

channel.on(A11Y_LENS_HIGHLIGHT, (uid: string) => {
  const el = document.querySelector(`[data-a11y-lens-uid="${uid}"]`);
  if (el instanceof HTMLElement) applyHighlight(el);
});

channel.on(A11Y_LENS_CLEAR, clearHighlight);

// Clear highlight whenever a new story renders
channel.on(STORY_RENDERED, clearHighlight);
