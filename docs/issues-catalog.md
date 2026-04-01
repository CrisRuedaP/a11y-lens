# Issues Catalog

## 1. Button without accessible name

**What's happening**
This button has no accessible name.

**Who is affected**
Screen reader users.

**What they experience**
When focus reaches this button, the screen reader announces "button" with no additional context. The user cannot tell what the button does.

**Why it matters**
A button without a name cannot be identified or used confidently. It will appear in navigation lists without a useful label.

**Fix in React**

```jsx
<button>Save changes</button>

<button aria-label="Close dialog">
  <XIcon />
</button>
```

---

## 2. Input without label

**What's happening**
This input has no associated label.

**Who is affected**
Screen reader users and keyboard-only users.

**What they experience**
When focus moves to this field, the screen reader announces "edit text" without describing its purpose.

**Why it matters**
Without a label, filling out the form becomes guesswork and slows down navigation.

**Fix in React**

```jsx
<label htmlFor="email">Email address</label>
<input id="email" type="email" />

<input type="email" aria-label="Email address" />
```

---

## 3. Dialog without accessible name

**What's happening**
This dialog has no accessible name.

**Who is affected**
Screen reader users.

**What they experience**
When the dialog opens, the screen reader announces "dialog" but does not provide context about its purpose.

**Why it matters**
Users cannot understand what the dialog is about before interacting with it.

**Fix in React**

```jsx
<div role="dialog" aria-labelledby="dialog-title">
  <h2 id="dialog-title">Confirm deletion</h2>
</div>

<div role="dialog" aria-label="Confirm deletion" />
```

---

## 4. Interactive element not focusable

**What's happening**
This interactive element cannot receive keyboard focus.

**Who is affected**
Keyboard-only users and screen reader users.

**What they experience**
Pressing Tab skips this element entirely. It cannot be reached or activated without a mouse.

**Why it matters**
If an element cannot be reached with the keyboard, it is effectively inaccessible.

**Fix in React**

```jsx
<button onClick={handleClick}>Delete item</button>

<div
  role="button"
  tabIndex={0}
  onClick={handleClick}
  onKeyDown={(e) => e.key === 'Enter' && handleClick()}
>
  Delete item
</div>
```
