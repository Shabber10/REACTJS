# Expand/Collapse Component

> **Level:** Beginner

## Problem Statement
Build an accessible Accordion item that expands and collapses its content.

## Requirements
- Use a `<button>` with `aria-expanded`.
- Conditionally render or toggle the panel content.

## Expected Behavior
Clicking the header toggles panel visibility and updates `aria-expanded`.

## Starter Code
```jsx
import { useState } from 'react';

export function Accordion({ title, children }) {
  // TODO
  return null;
}
```

## Constraints
- Do not use a `<div>` as the toggle trigger.

## Edge Cases
- Keyboard Enter/Space activation

## Hints
<details>
<summary>Click to reveal hints</summary>

- Native `<button>` handles Enter and Space automatically.

</details>

## Evaluation Checklist
- [ ] All requirements are satisfied.
- [ ] Edge cases are handled without console errors.
- [ ] Semantic, accessible HTML is used.
- [ ] Solution tested locally in a Vite playground.

---

> **Ready to compare?** View the separated solution in [solutions/10-expand-collapse.md](solutions/10-expand-collapse.md) after attempting it yourself.
