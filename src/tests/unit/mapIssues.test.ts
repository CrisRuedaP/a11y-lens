import { describe, it, expect } from "vitest";
import { mapIssues } from "../../core/explain/mapIssues";
import type { DetectedIssue } from "../../core/types";

describe("mapIssues", () => {
  it("returns [] for empty input", () => {
    expect(mapIssues([])).toEqual([]);
  });

  it("maps dialog missing-accessible-name to correct title", () => {
    const detected: DetectedIssue[] = [
      { issueId: "missing-accessible-name", pattern: "dialog", element: null, uid: "" },
    ];
    const result = mapIssues(detected);
    expect(result).toHaveLength(1);
    expect(result[0].element).toBeNull();
    expect(result[0].title).toBe("Dialog has no accessible name");
  });

  it("maps input missing-label to correct title", () => {
    const detected: DetectedIssue[] = [
      { issueId: "missing-label", pattern: "input", element: null, uid: "" },
    ];
    const result = mapIssues(detected);
    expect(result).toHaveLength(1);
    expect(result[0].element).toBeNull();
    expect(result[0].title).toBe("Input has no associated label");
  });

  it("maps button missing-accessible-name to correct title and medium severity", () => {
    const detected: DetectedIssue[] = [
      { issueId: "missing-accessible-name", pattern: "button", element: null, uid: "" },
    ];
    const result = mapIssues(detected);
    expect(result).toHaveLength(1);
    expect(result[0].element).toBeNull();
    expect(result[0].title).toBe("Button has no accessible name");
    expect(result[0].severity).toBe("medium");
  });
});
