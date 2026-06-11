import React from "react";
import type { AccessibilitySnapshot, ExplainedIssue, Pattern, PanelProps } from "../../core/types";
import { patternExpectations } from "../../core/patterns/expectations";
import styles from "./Panel.module.css";

export type { AccessibilitySnapshot, ExplainedIssue, Pattern, PanelProps };

// ── SummaryHeader ─────────────────────────────────────────────────────────────

function SummaryHeader({
  componentName,
  pattern,
  patternFallback,
  issueCount,
  statusText,
}: {
  componentName: string;
  pattern: Pattern;
  patternFallback: boolean;
  issueCount: number;
  statusText: string | null;
}) {
  const hasIssues = issueCount > 0;

  return (
    <div className={styles.summaryHeader}>
      <div className={styles.summaryHeaderRow}>
        <span className={styles.componentName}>{componentName}</span>
        <span className={styles.patternBadge}>{pattern}</span>
      </div>
      <div className={styles.statusRow}>
        <span className={`${styles.statusDot} ${hasIssues ? styles.statusDotFail : styles.statusDotPass}`} />
        {statusText}
      </div>
      {patternFallback && (
        <p className={styles.patternFallbackNote}>
          Could not detect pattern — using &ldquo;button&rdquo; as default. Add a11yLens.pattern for correct analysis.
        </p>
      )}
    </div>
  );
}

// ── ImpactBanner ──────────────────────────────────────────────────────────────

function ImpactBanner({ impactSummary }: { impactSummary: string | null }) {
  if (!impactSummary) return null;
  return (
    <div className={styles.impactBanner}>
      <p className={styles.impactText}>{impactSummary}</p>
    </div>
  );
}

// ── AccessibilitySnapshot ─────────────────────────────────────────────────────

function SnapshotCell({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className={styles.snapCell}>
      <div className={styles.snapLabel}>{label}</div>
      <div className={styles.snapValue}>{children}</div>
    </div>
  );
}

function Indicator({ pass, label }: { pass: boolean; label: string }) {
  return (
    <span className={pass ? styles.indicatorPass : styles.indicatorFail}>
      {pass ? "✓" : "✕"}{" "}
      <span className={styles.indicatorLabel}>{label}</span>
    </span>
  );
}

function AccessibilitySnapshotSection({ snapshot, pattern }: { snapshot: AccessibilitySnapshot; pattern: Pattern }) {
  const showFocusable = pattern !== "dialog";
  return (
    <div className={styles.snapshotSection}>
      <div className={styles.sectionLabel}>Accessibility snapshot</div>
      <div className={`${styles.snapshotGrid} ${showFocusable ? styles.snapshotGrid3col : styles.snapshotGrid2col}`}>
        <SnapshotCell label="Role">
          <span className={styles.snapMono}>{snapshot.role}</span>
        </SnapshotCell>
        <SnapshotCell label="Accessible name">
          {snapshot.accessibleName !== null
            ? <Indicator pass={true} label={snapshot.accessibleName || '""'} />
            : <Indicator pass={false} label="Missing" />}
        </SnapshotCell>
        {showFocusable && (
          <SnapshotCell label="Focusable">
            <Indicator pass={snapshot.focusable} label={snapshot.focusable ? "Yes" : "No"} />
          </SnapshotCell>
        )}
      </div>
    </div>
  );
}

// ── ExplainedIssueList ────────────────────────────────────────────────────────

function ExplainedIssueCard({
  issue,
  onHighlight,
}: {
  issue: ExplainedIssue;
  onHighlight?: (selector: string) => void;
}) {
  const severityBarClass = {
    high: styles.severityHigh,
    medium: styles.severityMedium,
    low: styles.severityLow,
  }[issue.severity];

  const handleMouseEnter = () => {
    if (issue.uid && onHighlight) {
      onHighlight(issue.uid);
    }
  };

  return (
    <li className={styles.issueCard}>
      <div className={styles.issueHeader} onMouseEnter={handleMouseEnter}>
        <div className={`${styles.severityBar} ${severityBarClass}`} />
        <div className={styles.issueHeaderContent}>
          <strong className={`${styles.issueTitle} ${issue.severity === "high" ? styles.issueTitleHigh : ""}`}>
            {issue.title}
          </strong>
          <span className={styles.affectedBadge}>
            affects {issue.affectedUsers.toLowerCase()}
          </span>
        </div>
      </div>
      <div className={styles.issueBody}>
        {(
          [
            ["Experience", issue.experience],
            ["Why", issue.why],
          ] as [string, string][]
        ).map(([field, value]) => (
          <div key={field}>
            <div className={styles.fieldLabel}>{field}</div>
            <div className={styles.fieldText}>{value}</div>
          </div>
        ))}
        <div className={styles.fixBlock}>
          <div className={styles.fieldLabel}>Fix</div>
          <pre className={styles.fixCode}>{issue.fix}</pre>
        </div>
      </div>
    </li>
  );
}

function ExplainedIssueList({
  issues,
  onHighlight,
  onClear,
}: {
  issues: ExplainedIssue[];
  onHighlight?: (selector: string) => void;
  onClear?: () => void;
}) {
  return (
    <div className={styles.issuesSection} onMouseLeave={onClear}>
      <div className={styles.sectionLabel}>Issues</div>
      {issues.length === 0 ? (
        <p className={styles.noIssues}>No issues found.</p>
      ) : (
        <ul className={styles.issueList}>
          {issues.map((issue) => (
            <ExplainedIssueCard key={issue.issueId} issue={issue} onHighlight={onHighlight} />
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
    <div className={styles.patternSection}>
      <div className={styles.sectionLabel}>Expected behavior — {pattern}</div>
      <ul className={styles.patternList}>
        {expectations.map((item) => (
          <li key={item} className={styles.patternRow}>
            <span className={styles.patternCheck}>–</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ── Panel ─────────────────────────────────────────────────────────────────────

export function Panel({
  componentName,
  pattern,
  patternFallback,
  issues,
  snapshot,
  statusText,
  impactSummary,
  onHighlight,
  onClear,
}: PanelProps & { onHighlight?: (selector: string) => void; onClear?: () => void }) {
  return (
    <div className={styles.panel}>
      <SummaryHeader
        componentName={componentName}
        pattern={pattern}
        patternFallback={patternFallback}
        issueCount={issues.length}
        statusText={statusText}
      />
      <ImpactBanner impactSummary={impactSummary} />
      <AccessibilitySnapshotSection snapshot={snapshot} pattern={pattern} />
      <ExplainedIssueList issues={issues} onHighlight={onHighlight} onClear={onClear} />
      <PatternExpectations pattern={pattern} />
    </div>
  );
}
