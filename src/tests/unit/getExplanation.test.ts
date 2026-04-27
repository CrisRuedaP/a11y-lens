import { describe, it, expect } from "vitest";
import { getExplanation } from "../../core/explain/explanations";

describe("getExplanation", () => {
  it('("button", "missing-accessible-name") → correct title and medium severity', () => {
    const result = getExplanation("button", "missing-accessible-name");
    expect(result.title).toBe("Button has no accessible name");
    expect(result.severity).toBe("medium");
  });

  it('("dialog", "missing-accessible-name") → correct title and high severity', () => {
    const result = getExplanation("dialog", "missing-accessible-name");
    expect(result.title).toBe("Dialog has no accessible name");
    expect(result.severity).toBe("high");
  });

  it('("input", "missing-label") → correct title and high severity', () => {
    const result = getExplanation("input", "missing-label");
    expect(result.title).toBe("Input has no associated label");
    expect(result.severity).toBe("high");
  });

  it('("button", "unknown-issue") → returns FALLBACK', () => {
    const result = getExplanation("button", "unknown-issue");
    expect(result.title).toBe("Accessibility issue detected");
  });

  it('("dialog", "missing-label") → returns FALLBACK', () => {
    const result = getExplanation("dialog", "missing-label");
    expect(result.title).toBe("Accessibility issue detected");
  });
});
