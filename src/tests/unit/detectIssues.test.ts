import { describe, it, expect } from "vitest";
import { detectIssues } from "../../core/analyze/detectIssues";

// Returns a wrapper div — detectIssues uses querySelectorAll (descendants only),
// so root must be a parent of the target element, not the element itself.
function wrap(html: string): Element {
  const div = document.createElement("div");
  div.innerHTML = html;
  return div;
}

// Returns the element itself — used for dialog, which detectIssues matches via root.matches()
function el(html: string): Element {
  const div = document.createElement("div");
  div.innerHTML = html;
  return div.firstElementChild!;
}

describe("detectIssues — button pattern", () => {
  it("returns missing-accessible-name for emoji-only button", () => {
    const root = wrap("<button>🗑</button>");
    const issues = detectIssues(root, "button");
    expect(issues).toHaveLength(1);
    expect(issues[0].issueId).toBe("missing-accessible-name");
  });

  it("returns [] for button with aria-label", () => {
    const root = wrap('<button aria-label="Delete item">🗑</button>');
    expect(detectIssues(root, "button")).toEqual([]);
  });

  it("returns [] for button with visible text", () => {
    const root = wrap("<button>Submit</button>");
    expect(detectIssues(root, "button")).toEqual([]);
  });
});

describe("detectIssues — input pattern", () => {
  it("returns missing-label for unlabelled input", () => {
    const root = wrap("<input type='text' />");
    const issues = detectIssues(root, "input");
    expect(issues).toHaveLength(1);
    expect(issues[0].issueId).toBe("missing-label");
  });

  it("returns [] for input with matching <label htmlFor>", () => {
    const container = document.createElement("div");
    container.innerHTML = `<label for="x">Name</label><input id="x" type="text" />`;
    document.body.appendChild(container);
    expect(detectIssues(container, "input")).toEqual([]);
    document.body.removeChild(container);
  });
});

describe("detectIssues — dialog pattern", () => {
  it("returns missing-accessible-name for div[role=dialog] without label", () => {
    const dialog = el('<div role="dialog"><p>Content</p></div>');
    const issues = detectIssues(dialog, "dialog");
    expect(issues).toHaveLength(1);
    expect(issues[0].issueId).toBe("missing-accessible-name");
  });

  it("returns [] for div[role=dialog] with aria-labelledby pointing to existing element", () => {
    const container = document.createElement("div");
    container.innerHTML = `
      <div role="dialog" aria-labelledby="dlg-title">
        <h2 id="dlg-title">Confirm deletion</h2>
      </div>`;
    document.body.appendChild(container);
    const dialog = container.querySelector('[role="dialog"]')!;
    expect(detectIssues(dialog, "dialog")).toEqual([]);
    document.body.removeChild(container);
  });
});
