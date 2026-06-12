import { addons } from "@storybook/preview-api";
import { STORY_RENDERED } from "@storybook/core-events";
import { A11Y_LENS_HIGHLIGHT, A11Y_LENS_CLEAR } from "../../core/types";

function injectStyles(): void {
  if (document.getElementById("a11y-lens-highlight-styles")) return;
  const style = document.createElement("style");
  style.id = "a11y-lens-highlight-styles";
  style.textContent = `
.a11y-lens-highlight {
  outline: 2px solid var(--a11y-lens-coral, #F0997B) !important;
  outline-offset: 2px !important;
  border-radius: 2px !important;
}`;
  document.head.appendChild(style);
}

injectStyles();

let highlighted: HTMLElement | null = null;

function applyHighlight(el: HTMLElement): void {
  clearHighlight();
  el.classList.add("a11y-lens-highlight");
  highlighted = el;
}

function clearHighlight(): void {
  if (!highlighted) return;
  highlighted.classList.remove("a11y-lens-highlight");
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
