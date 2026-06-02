/**
 * Returns a CSS selector that identifies the given element within the document.
 * Used to pass element identity across the Storybook channel (manager → preview).
 */
export function getSelector(el: Element): string {
  // Best-effort selector used for preview highlighting via Storybook channel.
  // Prefers stable attributes (id, role) and falls back to structural positioning.
  //
  // Known limitation:
  // Positional selectors (nth-child) are not stable and may break or
  // point to incorrect elements if DOM structure changes.
  //
  // Future direction:
  // Replace selector-based resolution with stable element identifiers
  // (e.g. data attributes with unique IDs) to guarantee 1:1 mapping.

  if (el.id) return `#${el.id}`;
  const role = el.getAttribute("role");
  if (role) return `[role="${role}"]`;

  const parent = el.parentElement;
  if (!parent) return el.tagName.toLowerCase();

  const index = Array.from(parent.children).indexOf(el) + 1;
  return `${el.tagName.toLowerCase()}:nth-child(${index})`;
}
