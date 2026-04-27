import { describe, it, expect, afterEach } from "vitest";
import { detectIssues } from "../../core/analyze/detectIssues";
import { mapIssues } from "../../core/explain/mapIssues";
import type { Pattern } from "../../core/types";

const roots: Element[] = [];

function makeRoot(html: string): Element {
  const div = document.createElement("div");
  div.innerHTML = html;
  document.body.appendChild(div);
  roots.push(div);
  return div;
}

afterEach(() => {
  roots.splice(0).forEach((el) => document.body.removeChild(el));
});

function run(html: string, pattern: Pattern) {
  const root = makeRoot(html);
  return mapIssues(detectIssues(root, pattern));
}

describe("pipeline: detectIssues → mapIssues", () => {
  it("input without label → 1 issue with correct title and severity", () => {
    const issues = run("<input type='text' />", "input");
    expect(issues).toHaveLength(1);
    expect(issues[0].title).toBe("Input has no associated label");
    expect(issues[0].severity).toBe("high");
  });

  it("input with label → 0 issues", () => {
    const issues = run(`<label for="x">Name</label><input id="x" type="text" />`, "input");
    expect(issues).toHaveLength(0);
  });

  it("dialog without accessible name → 1 issue with correct title and severity", () => {
    const issues = run(`<div role="dialog"><p>Content</p></div>`, "dialog");
    expect(issues).toHaveLength(1);
    expect(issues[0].title).toBe("Dialog has no accessible name");
    expect(issues[0].severity).toBe("high");
  });

  it("dialog with accessible name → 0 issues", () => {
    const issues = run(
      `<div role="dialog" aria-labelledby="t"><h2 id="t">Title</h2></div>`,
      "dialog"
    );
    expect(issues).toHaveLength(0);
  });

  it("button with emoji only → 1 issue with correct title and severity", () => {
    const issues = run("<button>🗑</button>", "button");
    expect(issues).toHaveLength(1);
    expect(issues[0].title).toBe("Button has no accessible name");
    expect(issues[0].severity).toBe("medium");
  });

  it("button with aria-label → 0 issues", () => {
    const issues = run(`<button aria-label="Delete item">🗑</button>`, "button");
    expect(issues).toHaveLength(0);
  });
});
