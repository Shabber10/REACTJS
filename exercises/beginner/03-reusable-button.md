# Reusable Button

> **Level:** Beginner

## Problem Statement
Build a `Button` component supporting `variant` (`primary`, `secondary`, `danger`), `disabled`, and `children`.

## Requirements
- Forward standard `<button>` props (`onClick`, `type`, `disabled`).
- Default `type` to `'button'` to prevent accidental form submits.

## Expected Behavior
Renders styled variants and respects `disabled` state.

## Starter Code
```jsx
export function Button({ variant = 'primary', children, ...rest }) {
  // TODO
  return null;
}
```

## Constraints
- Use rest/spread props (`...rest`).

## Edge Cases
- Undefined `variant`
- Button inside a `<form>`

## Hints
<details>
<summary>Click to reveal hints</summary>

- Map `variant` to a class or style object.

</details>

## Evaluation Checklist
- [ ] All requirements are satisfied.
- [ ] Edge cases are handled without console errors.
- [ ] Semantic, accessible HTML is used.
- [ ] Solution tested locally in a Vite playground.

---

> **Ready to compare?** View the separated solution in [solutions/03-reusable-button.md](solutions/03-reusable-button.md) after attempting it yourself.
