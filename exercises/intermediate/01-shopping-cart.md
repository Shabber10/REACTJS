# Shopping Cart

> **Level:** Intermediate

## Problem Statement
Implement a shopping cart with add, quantity increment/decrement, remove, and derived subtotal.

## Requirements
- Prevent quantity < 1 (remove or disable).
- Derive total item count and subtotal price during render.

## Expected Behavior
Cart updates quantities and totals accurately without duplicate entries.

## Starter Code
```jsx
import { useReducer } from 'react';
// TODO: cartReducer + Cart component
```

## Constraints
- Use `useReducer` for predictable cart transitions.

## Edge Cases
- Adding an existing item increments quantity
- Empty cart state

## Hints
<details>
<summary>Click to reveal hints</summary>

- Handle `ADD`, `INCREMENT`, `DECREMENT`, and `REMOVE` actions.

</details>

## Evaluation Checklist
- [ ] All requirements are satisfied.
- [ ] Edge cases are handled without console errors.
- [ ] Semantic, accessible HTML is used.
- [ ] Solution tested locally in a Vite playground.

---

> **Ready to compare?** View the separated solution in [solutions/01-shopping-cart.md](solutions/01-shopping-cart.md) after attempting it yourself.
