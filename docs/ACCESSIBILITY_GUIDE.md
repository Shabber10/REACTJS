# ♿ Accessibility (a11y) & Semantic HTML Guide

Accessible React apps work for everyone—including keyboard-only users and screen reader users—and are easier to test with React Testing Library (`getByRole`, `getByLabelText`).

---

## 1. Semantic HTML First

Use the right native HTML element before adding custom JavaScript or ARIA:
- Use `<button type="button">` for actions (not `<div onClick>`).
- Use `<a href>` / `<Link to>` for navigation.
- Use `<main>`, `<header>`, `<nav>`, `<section>`, `<article>`, and `<footer>` for landmarks.
- Always pair `<label htmlFor={id}>` with `<input id={id}>` (use `useId()` for reusable components).

---

## 2. Keyboard Navigation & Focus Management

- Every interactive control must be reachable via `Tab` and operable with `Enter` or `Space`.
- Never remove `:focus-visible` outlines without providing an equally visible focus ring.
- **Modals & Dialogs:**
  - Close on `Escape`.
  - Trap focus inside the modal while open, or use native `<dialog>` / tested accessible primitives.
  - Return focus to the trigger button when the modal closes.

---

## 3. Using ARIA Appropriately

**First Rule of ARIA:** Do not use ARIA if a native HTML element already provides the semantics.

Useful ARIA patterns in React:
- `aria-expanded={isOpen}` on accordion/dropdown toggle buttons.
- `aria-selected={isActive}` on custom tab buttons (`role="tab"`).
- `role="alert"` or `aria-live="polite"` on dynamic validation errors and toast status messages.
- `aria-label="..."` on icon-only buttons (e.g., `<button type="button" aria-label="Close modal">✕</button>`).

---

## 4. Color Contrast & Forms

- Maintain at least **4.5:1** contrast for normal text and **3:1** for large text/UI icons.
- Never convey status by color alone (pair red borders with text/icons like `"Error: ..."`).
- Link field error text with `aria-describedby` and `aria-invalid={Boolean(error)}`.
