# a11y-lens

This is an early-stage project exploring a different approach to accessibility in Storybook.
Instead of just reporting violations, a11y-lens explains them:
who is affected, what the experience is like, why it matters,
and how to fix it.

## The problem

Most accessibility tools are good at detection, but they present issues as
a compliance checklist. They output messages like
"Element does not have an accessible name" — technically correct,
but easy to deprioritize.

The 2026 WebAIM Million report found that 95.9% of the top 1,000,000
homepages have detectable WCAG failures ([WebAIM Million Report](https://webaim.org/projects/million/)). The problem is not that
developers don't know how to fix issues. The problem is prioritization.

a11y-lens addresses this by making the human cost visible
at the moment the component is built.

## What it shows

For each story in Storybook, the A11y Lens panel shows:

- Detected role and accessible name
- Focusable state
- Issues with: who is affected, what they experience, why it matters
- A copy-pasteable React fix suggestion

Example panel entry for a dialog with no accessible name:

**Issue:** Dialog has no accessible name  
**Affects:** Screen reader users  
**Experience:** When the dialog opens, the screen reader announces "dialog" and moves focus inside — but doesn't say what it's about. Users lose the context they need before interacting.  
**Why it matters:** Without a name, users don't know what the dialog is about before interacting with it.  
**Fix:**

```jsx
<dialog aria-labelledby="dialog-title">
  <h2 id="dialog-title">Confirm deletion</h2>
  <p>Are you sure you want to delete this item?</p>
</dialog>
```

## When to use it

During component development in Storybook.
a11y-lens provides immediate, contextual feedback on accessibility
issues as you build — before they reach production.

## Supported patterns

- Button — missing accessible name, non-focusable interactive elements
- Input — missing label
- Dialog — missing accessible name

## How this differs from automated tools

a11y-lens may flag issues that automated tools like axe consider passing.

Automated tools validate whether elements meet technical accessibility rules.
a11y-lens focuses on how those elements are actually experienced by users.

For example, a button with only an emoji or an input that relies on placeholder text
may technically pass automated checks, but still create confusion for screen reader users.

## Current limitations

- Supports Button, Input, and Dialog patterns only
- Issue explanations are rule-based and not yet context-aware
- Focused on Storybook development workflows

## Installation (from source)

```bash
git clone https://github.com/CrisRuedaP/a11y-lens
cd a11y-lens
nvm install
nvm use
pnpm install
pnpm storybook
```

The project uses Node.js 26.13.0 LTS (see `.nvmrc`). Keep your Node.js installation
updated to receive security fixes.

Open Storybook at localhost:6006 and navigate to any story.
The A11y Lens tab appears in the addon panel.
Switch between broken and fixed stories to see the analysis update.

## Installation (npm)

```bash
pnpm add -D @crisruedap/a11y-lens
```

Add `"@crisruedap/a11y-lens"` to your `.storybook/main.js` addons array.

## Screenshots

<p align="center">
  <img src="docs/screenshots/panel-dialog.png" width="800" 
    alt="A11y Lens panel showing an accessibility issue explanation for a dialog component" />
</p>

> If the image doesn't load, [view it on GitHub](https://github.com/CrisRuedaP/a11y-lens#screenshots).

## Roadmap

Next:

- Context-aware dynamic fix suggestions
- Multi-issue grouping per element

Architecture:

- Move analysis logic to preview for direct DOM access

Explorations:

- Screen reader simulation
- Visual impairment simulations

## Tech stack

- React + TypeScript + Storybook (Vite)
- dom-accessibility-api for accessible name computation
- Vitest for unit and integration tests
- GitHub Actions for CI

## License

[MIT](LICENSE)
