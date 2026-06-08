const registry = new Map<string, Element>();
let counter = 0;

export function registerElement(el: Element): string {
  const uid = `a11y-lens-${++counter}`;
  registry.set(uid, el);
  el.setAttribute("data-a11y-lens-uid", uid);
  return uid;
}

export function getElement(uid: string): Element | null {
  return registry.get(uid) ?? null;
}

export function clearRegistry(): void {
  for (const el of registry.values()) {
    el.removeAttribute("data-a11y-lens-uid");
  }
  registry.clear();
  counter = 0;
}
