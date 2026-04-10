import React from "react";
import type { AccessibilitySnapshot, Issue, Pattern, PanelProps } from "../../core/types";

export type { AccessibilitySnapshot, Issue, Pattern, PanelProps };

// ── Design tokens ─────────────────────────────────────────────────────────────

const tokens = {
  bg: "#ffffff",
  bgSection: "#f7f7f7",
  border: "#e4e4e4",
  textPrimary: "#1a1a1a",
  textSecondary: "#6b6b6b",
  fontMono: "ui-monospace, 'Cascadia Code', 'Source Code Pro', monospace",
  fontSans: "system-ui, -apple-system, sans-serif",
  radius: "6px",
  green: "#97C459",
  coral: "#F0997B",
};

// ── Shared styles ─────────────────────────────────────────────────────────────

const sectionStyle: React.CSSProperties = {
  padding: "12px 16px",
  borderBottom: `1px solid ${tokens.border}`,
  fontFamily: tokens.fontSans,
};

const labelStyle: React.CSSProperties = {
  fontSize: "10px",
  fontWeight: 600,
  letterSpacing: "0.08em",
  textTransform: "uppercase",
  color: tokens.textSecondary,
  marginBottom: "4px",
};

// ── SummaryHeader ─────────────────────────────────────────────────────────────

function SummaryHeader({
  componentName,
  pattern,
  issueCount,
  impactSummary,
}: {
  componentName: string;
  pattern: Pattern;
  issueCount: number;
  impactSummary: string | null;
}) {
  const hasIssues = issueCount > 0;
  const statusText = impactSummary ?? (hasIssues
    ? `${issueCount} issue${issueCount !== 1 ? "s" : ""} found`
    : "No issues found");
  const dotColor = hasIssues ? tokens.coral : tokens.green;

  return (
    <div style={{ ...sectionStyle }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "6px" }}>
        <span style={{ fontWeight: 500, fontSize: "13px", color: tokens.textPrimary }}>
          {componentName}
        </span>
        <span style={{
          fontSize: "11px",
          fontWeight: 500,
          padding: "2px 8px",
          borderRadius: tokens.radius,
          background: tokens.bgSection,
          border: `1px solid ${tokens.border}`,
          color: tokens.textSecondary,
          fontFamily: tokens.fontMono,
        }}>
          {pattern}
        </span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "12px", color: tokens.textSecondary }}>
        <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: dotColor, flexShrink: 0, display: "inline-block" }} />
        {statusText}
      </div>
    </div>
  );
}

// ── ImpactBanner ──────────────────────────────────────────────────────────────

function ImpactBanner({ impactSummary, impactDetail }: { impactSummary: string | null; impactDetail: string | null }) {
  if (!impactSummary) return null;
  return (
    <div style={{
      ...sectionStyle,
      background: "#fffbf0",
      borderLeft: "3px solid #f0b429",
    }}>
      <div style={labelStyle}>Impact</div>
      <p style={{ margin: 0, fontSize: "13px", color: tokens.textPrimary, fontWeight: 500 }}>
        {impactSummary}
      </p>
      {impactDetail && (
        <p style={{ margin: "4px 0 0", fontSize: "12px", color: tokens.textSecondary }}>
          {impactDetail}
        </p>
      )}
    </div>
  );
}

// ── AccessibilitySnapshot ─────────────────────────────────────────────────────

function SnapshotCell({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <div style={labelStyle}>{label}</div>
      <div style={{ fontSize: "12px", color: tokens.textPrimary }}>{children}</div>
    </div>
  );
}

function Indicator({ pass, label }: { pass: boolean; label: string }) {
  const color = pass ? tokens.green : tokens.coral;
  const mark = pass ? "✓" : "✕";
  return (
    <span style={{ color, fontSize: "11px" }}>
      {mark}{" "}
      <span style={{ fontSize: "12px" }}>{label}</span>
    </span>
  );
}

function AccessibilitySnapshotSection({ snapshot }: { snapshot: AccessibilitySnapshot }) {
  return (
    <div style={sectionStyle}>
      <div style={labelStyle}>Accessibility snapshot</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "12px", marginTop: "8px" }}>
        <SnapshotCell label="Role">
          <span style={{ fontFamily: tokens.fontMono }}>{snapshot.role}</span>
        </SnapshotCell>
        <SnapshotCell label="Accessible name">
          {snapshot.accessibleName !== null
            ? <Indicator pass={true} label={snapshot.accessibleName || '""'} />
            : <Indicator pass={false} label="Missing" />}
        </SnapshotCell>
        <SnapshotCell label="Focusable">
          <Indicator pass={snapshot.focusable} label={snapshot.focusable ? "Yes" : "No"} />
        </SnapshotCell>
      </div>
    </div>
  );
}

// ── IssueList ─────────────────────────────────────────────────────────────────

function IssueCard({ issue }: { issue: Issue }) {
  return (
    <li style={{
      padding: "12px",
      borderRadius: tokens.radius,
      background: tokens.bgSection,
      border: `1px solid ${tokens.border}`,
      fontSize: "13px",
      color: tokens.textPrimary,
    }}>
      <strong style={{ display: "block", marginBottom: "8px" }}>{issue.title}</strong>
      <table style={{ borderCollapse: "collapse", width: "100%", fontSize: "12px" }}>
        <tbody>
          <tr>
            <td style={{ color: tokens.textSecondary, paddingRight: "12px", paddingBottom: "4px", whiteSpace: "nowrap", verticalAlign: "top" }}>Who</td>
            <td style={{ paddingBottom: "4px" }}>{issue.affectedUsers}</td>
          </tr>
          <tr>
            <td style={{ color: tokens.textSecondary, paddingRight: "12px", paddingBottom: "4px", verticalAlign: "top" }}>Experience</td>
            <td style={{ paddingBottom: "4px" }}>{issue.experience}</td>
          </tr>
          <tr>
            <td style={{ color: tokens.textSecondary, paddingRight: "12px", paddingBottom: "4px", verticalAlign: "top" }}>Why</td>
            <td style={{ paddingBottom: "4px" }}>{issue.why}</td>
          </tr>
          <tr>
            <td style={{ color: tokens.textSecondary, paddingRight: "12px", verticalAlign: "top" }}>Fix</td>
            <td>
              <pre style={{ margin: 0, fontFamily: tokens.fontMono, fontSize: "11px", whiteSpace: "pre-wrap", wordBreak: "break-word" }}>
                {issue.fix}
              </pre>
            </td>
          </tr>
        </tbody>
      </table>
    </li>
  );
}

function IssueList({ issues }: { issues: Issue[] }) {
  return (
    <div style={sectionStyle}>
      <div style={labelStyle}>Issues</div>
      {issues.length === 0 ? (
        <p style={{ margin: 0, fontSize: "13px", color: tokens.textSecondary }}>No issues detected.</p>
      ) : (
        <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: "8px" }}>
          {issues.map((issue) => (
            <IssueCard key={issue.id} issue={issue} />
          ))}
        </ul>
      )}
    </div>
  );
}

// ── PatternExpectations ───────────────────────────────────────────────────────

function PatternExpectations({ pattern }: { pattern: Pattern }) {
  return (
    <details style={{ ...sectionStyle, cursor: "pointer" }}>
      <summary style={{ fontSize: "12px", fontWeight: 600, color: tokens.textSecondary, userSelect: "none" }}>
        Pattern expectations for <code style={{ fontFamily: tokens.fontMono }}>{pattern}</code>
      </summary>
      <p style={{ margin: "8px 0 0", fontSize: "12px", color: tokens.textSecondary }}>
        Expected requirements for this pattern will appear here.
      </p>
    </details>
  );
}

// ── Panel ─────────────────────────────────────────────────────────────────────

export function Panel({ componentName, pattern, issues, snapshot, impactSummary, impactDetail }: PanelProps) {
  return (
    <div style={{
      background: tokens.bg,
      minHeight: "100%",
      fontFamily: tokens.fontSans,
      fontSize: "13px",
      color: tokens.textPrimary,
    }}>
      <SummaryHeader
        componentName={componentName}
        pattern={pattern}
        issueCount={issues.length}
        impactSummary={impactSummary}
      />
      <ImpactBanner impactSummary={impactSummary} impactDetail={impactDetail} />
      <AccessibilitySnapshotSection snapshot={snapshot} />
      <IssueList issues={issues} />
      <PatternExpectations pattern={pattern} />
    </div>
  );
}
