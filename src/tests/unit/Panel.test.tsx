import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { Panel } from "../../addon/panel/Panel";
import type { ExplainedIssue, PanelProps } from "../../core/types";

function buildIssue(overrides: Partial<ExplainedIssue> = {}): ExplainedIssue {
  return {
    issueId: "missing-accessible-name",
    pattern: "button",
    element: null,
    uid: "uid-1",
    title: "Button has no accessible name",
    what: "This button has no accessible name.",
    affectedUsers: "Screen reader users",
    experience: "When focus reaches this button, the user cannot tell what it does.",
    why: "A button without a name cannot be identified.",
    fix: '<button aria-label="Close">...</button>',
    severity: "medium",
    ...overrides,
  };
}

function buildProps(overrides: Partial<PanelProps> = {}): PanelProps {
  return {
    componentName: "Button",
    pattern: "button",
    patternFallback: false,
    issues: [],
    snapshot: { role: "button", accessibleName: "Submit", focusable: true },
    statusText: "No issues found",
    impactSummary: null,
    ...overrides,
  };
}

describe("Panel", () => {
  it("renders issue title", () => {
    render(<Panel {...buildProps({ issues: [buildIssue()] })} />);
    expect(screen.getByText("Button has no accessible name")).toBeInTheDocument();
  });

  it("renders snapshot fields", () => {
    render(
      <Panel
        {...buildProps({
          snapshot: { role: "dialog", accessibleName: "Confirm deletion", focusable: false },
          pattern: "dialog",
        })}
      />
    );
    expect(screen.getAllByText("dialog").length).toBeGreaterThan(0);
    expect(screen.getByText("Confirm deletion")).toBeInTheDocument();
  });

  it('renders "No issues found" for fixed stories', () => {
    render(<Panel {...buildProps({ issues: [] })} />);
    expect(screen.getByText("No issues found.")).toBeInTheDocument();
  });

  it("shows pattern fallback note when patternFallback is true", () => {
    render(<Panel {...buildProps({ patternFallback: true, pattern: "button" })} />);
    expect(screen.getByText(/Could not detect pattern/)).toBeInTheDocument();
  });

  it("does not show fallback note when pattern is explicit", () => {
    render(<Panel {...buildProps({ patternFallback: false })} />);
    expect(screen.queryByText(/Could not detect pattern/)).toBeNull();
  });

  it("renders experience and why fields", () => {
    const issue = buildIssue({
      experience: "The user cannot tell what this button does.",
      why: "Buttons must have names to be usable.",
    });
    render(<Panel {...buildProps({ issues: [issue] })} />);
    expect(screen.getByText("The user cannot tell what this button does.")).toBeInTheDocument();
    expect(screen.getByText("Buttons must have names to be usable.")).toBeInTheDocument();
  });

  it("renders fix code block", () => {
    const issue = buildIssue({ fix: '<button aria-label="Save">Save</button>' });
    render(<Panel {...buildProps({ issues: [issue] })} />);
    expect(screen.getByText('<button aria-label="Save">Save</button>')).toBeInTheDocument();
  });
});
