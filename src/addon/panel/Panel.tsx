import React from "react";
import type { AccessibilitySnapshot, ExplainedIssue, Pattern, PanelProps } from "../../core/types";
import { patternExpectations } from "../../core/patterns/expectations";

export type { AccessibilitySnapshot, ExplainedIssue, Pattern, PanelProps };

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
}: {
  componentName: string;
  pattern: Pattern;
  issueCount: number;
}) {
  const hasExplainedIssues = issueCount > 0;
  const statusText = hasExplainedIssues
    ? `${issueCount} issue${issueCount !== 1 ? "s" : ""} affecting screen reader users`
    : "No issues found";
  const dotColor = hasExplainedIssues ? tokens.coral : tokens.green;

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
      background: "rgba(240,153,123,0.08)",
      borderBottom: `1px solid ${tokens.border}`,
    }}>
      <p style={{ margin: 0, fontSize: "12px", color: tokens.textSecondary }}>
        {impactSummary}
      </p>
      {impactDetail && (
        <p style={{ margin: "4px 0 0", fontSize: "11px", color: tokens.textSecondary }}>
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

// ── ExplainedIssueList ─────────────────────────────────────────────────────────────────

const severityBarColor: Record<ExplainedIssue["severity"], string> = {
  high: tokens.coral,
  medium: "#FAC775",
  low: tokens.border,
};

const severityTitleColor: Record<ExplainedIssue["severity"], string> = {
  high: "#D85A30",
  medium: tokens.textPrimary,
  low: tokens.textPrimary,
};

function ExplainedIssueCard({ issue }: { issue: ExplainedIssue }) {
  return (
    <li style={{
      borderRadius: tokens.radius,
      background: tokens.bgSection,
      border: `1px solid ${tokens.border}`,
      fontSize: "13px",
      color: tokens.textPrimary,
      overflow: "hidden",
    }}>
      {/* Header: severity bar + title + badge */}
      <div style={{
        display: "flex",
        alignItems: "stretch",
        borderBottom: `1px solid ${tokens.border}`,
      }}>
        <div style={{ width: "3px", flexShrink: 0, background: severityBarColor[issue.severity] }} />
        <div style={{ padding: "10px 12px" }}>
          <strong style={{ display: "block", fontSize: "13px", marginBottom: "4px", color: severityTitleColor[issue.severity] }}>{issue.title}</strong>
          <span style={{
            fontSize: "10px",
            padding: "2px 7px",
            borderRadius: tokens.radius,
            background: tokens.bg,
            border: `1px solid ${tokens.border}`,
            color: tokens.textSecondary,
          }}>
            affects {issue.affectedUsers.toLowerCase()}
          </span>
        </div>
      </div>
      {/* Body: Experience, Why, Fix */}
      <div style={{ padding: "10px 12px", display: "flex", flexDirection: "column", gap: "10px" }}>
        {(
          [
            ["Experience", issue.experience],
            ["Why", issue.why],
          ] as [string, string][]
        ).map(([field, value]) => (
          <div key={field}>
            <div style={{ ...labelStyle, marginBottom: "2px" }}>{field}</div>
            <div style={{ fontSize: "12px", color: tokens.textPrimary }}>{value}</div>
          </div>
        ))}
        <div>
          <div style={{ ...labelStyle, marginBottom: "2px" }}>Fix</div>
          <pre style={{
            margin: 0,
            padding: "8px",
            fontFamily: tokens.fontMono,
            fontSize: "11px",
            whiteSpace: "pre-wrap",
            wordBreak: "break-word",
            color: tokens.textPrimary,
            background: tokens.bg,
            border: `1px solid ${tokens.border}`,
            borderRadius: tokens.radius,
          }}>
            {issue.fix}
          </pre>
        </div>
      </div>
    </li>
  );
}

function ExplainedIssueList({ issues }: { issues: ExplainedIssue[] }) {
  return (
    <div style={sectionStyle}>
      <div style={labelStyle}>Issues</div>
      {issues.length === 0 ? (
        <p style={{ margin: 0, fontSize: "13px", color: tokens.textSecondary }}>No issues detected.</p>
      ) : (
        <ul style={{ margin: 0, padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: "8px" }}>
          {issues.map((issue) => (
            <ExplainedIssueCard key={issue.issueId} issue={issue} />
          ))}
        </ul>
      )}
    </div>
  );
}

// ── PatternExpectations ───────────────────────────────────────────────────────

function PatternExpectations({ pattern }: { pattern: Pattern }) {
  const expectations = patternExpectations[pattern];
  return (
    <div style={sectionStyle}>
      <div style={labelStyle}>Expected behavior — {pattern.toUpperCase()}</div>
      <ul style={{ margin: "6px 0 0", padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: "4px" }}>
        {expectations.map((item) => (
          <li key={item} style={{ display: "flex", gap: "8px", fontSize: "12px", color: tokens.textSecondary }}>
            <span style={{ flexShrink: 0 }}>–</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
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
      />
      <ImpactBanner impactSummary={impactSummary} impactDetail={impactDetail} />
      <AccessibilitySnapshotSection snapshot={snapshot} />
      <ExplainedIssueList issues={issues} />
      <PatternExpectations pattern={pattern} />
    </div>
  );
}
