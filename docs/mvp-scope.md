# MVP Scope

## Goal

Build a Storybook addon that explains **why accessibility issues matter** in a clear, actionable way for developers.

The addon should help developers understand the **user impact** of common accessibility problems while building UI components.

---

## Supported Patterns

The MVP focuses on a small set of high-impact patterns:

- Button
- Input / Form Field
- Dialog (Modal)

---

## Supported Issues

Only a limited set of issues is supported:

- Missing accessible name (button, dialog)
- Missing label (input)
- Non-focusable interactive element
- Incorrect role usage (basic cases)

---

## Out of Scope

The following are explicitly not included in the MVP:

- Browser extension or DevTools integration
- AI-generated explanations
- Full ARIA coverage
- Advanced reporting or exports
- CI integrations
- Story comparison
- Accessibility scoring systems
- Visual or audio simulations

---

## Definition of Done

The MVP is complete when this flow works:

1. Open Storybook
2. Navigate to a broken story (e.g. `Dialog/Broken`)
3. The addon panel shows:
   - detected role
   - accessible name
   - 1–3 issues
   - clear explanation of user impact
   - suggested React fix

4. Switch to a fixed story (`Dialog/Fixed`)
5. The panel reflects the improvement clearly
6. Basic tests pass

---

## Non-Goals

This project does not aim to:

- Replace existing accessibility tools
- Provide full compliance coverage
- Teach accessibility from scratch
- Enforce accessibility rules

---

## Success Criteria

The MVP is successful if:

- A developer immediately understands what is broken
- The impact is clear without reading documentation
- The fix is obvious and actionable
- The panel feels helpful, not noisy
