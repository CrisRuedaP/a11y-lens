const hasAlphanumeric = (text: string) => /[a-z0-9]/i.test(text);

export function hasUsefulName(el: Element): boolean {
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
