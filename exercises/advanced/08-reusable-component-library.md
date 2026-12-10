# Reusable Component Library

> **Level:** Advanced

## Problem Statement
Design a small, accessible UI kit (`Button`, `Input`, `Modal`, `Badge`) with consistent tokens.

## Requirements
- Support keyboard navigation and `Escape` to close `Modal`.
- Forward `ref` (or `ref` prop in React 19).

## Expected Behavior
Components compose cleanly and pass accessibility checks.

## Starter Code
```jsx
// TODO: UIKit components
```

## Constraints
- Use CSS variables for theme tokens.

## Edge Cases
- Modal focus management
- Missing accessible labels

## Hints
<details>
<summary>Click to reveal hints</summary>

- Use `useId()` to link `<label htmlFor>` and `<input id>`.

</details>

## Evaluation Checklist
- [ ] All requirements are satisfied.
- [ ] Edge cases are handled without console errors.
- [ ] Semantic, accessible HTML is used.
- [ ] Solution tested locally in a Vite playground.

---

> **Ready to compare?** View the separated solution in [solutions/08-reusable-component-library.md](solutions/08-reusable-component-library.md) after attempting it yourself.
