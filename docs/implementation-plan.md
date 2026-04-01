# Implementation Plan

## Approach

Build a working Storybook addon first, then incrementally add real analysis and explanations.

Avoid overengineering. Focus on delivering a clear, working demo early.

---

## Architecture

```
explain-a11y/
  .storybook/
  src/
    addon/
      panel/
      components/
      state/
    core/
      analyze/
      explain/
      patterns/
      react-fixes/
      types/
  stories/
  tests/
  docs/
```

---

## Phases

### Phase 1 — Addon UI (Mock Data)

- Create Storybook addon panel
- Render static UI
- Display mock analysis data
- Create demo stories (broken/fixed)

**Goal:** visible, interactive panel

---

### Phase 2 — Basic Analysis

- Read DOM from Storybook preview
- Extract:
  - role
  - accessible name
  - focusability

- Integrate automated checks

**Goal:** real data instead of mocks

---

### Phase 3 — Explanation Layer

- Implement `explainIssue()`
- Map issues to:
  - impact
  - explanation
  - fix

- Connect analysis → explanation → UI

**Goal:** meaningful output

---

### Phase 4 — Polish

- Add unit tests
- Add basic integration tests
- Improve UI clarity
- Clean up code

**Goal:** presentable MVP

---

## Key Decisions

- Analyze **rendered DOM**, not source code
- Keep core logic framework-agnostic
- Limit scope to a few patterns and issues
- Prioritize clarity over completeness

---

## Risks

- Scope creep (too many patterns or issues)
- Overengineering architecture too early
- Weak or inconsistent explanation quality

---

## Mitigation

- Strict MVP scope
- Limit supported issues
- Use content guidelines
- Ship early, iterate

---

## First Milestone

A working Storybook panel showing mock issues for:

- Button
- Input
- Dialog

With clear explanations and fixes.
