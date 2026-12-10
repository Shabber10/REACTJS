# Simple Calculator

> **Level:** Beginner

## Problem Statement
Build a two-number calculator supporting `+`, `-`, `*`, and `/` with division-by-zero protection.

## Requirements
- Two numeric inputs and an operator selector.
- Display an error instead of `Infinity` or `NaN` when dividing by `0`.

## Expected Behavior
Computes results immediately and handles invalid/zero divisor inputs safely.

## Starter Code
```jsx
import { useState } from 'react';

export default function Calculator() {
  // TODO
  return null;
}
```

## Constraints
- Convert string inputs using `Number()`.

## Edge Cases
- Dividing by `0`
- Empty input fields

## Hints
<details>
<summary>Click to reveal hints</summary>

- Compute the result during render rather than storing `result` in state.

</details>

## Evaluation Checklist
- [ ] All requirements are satisfied.
- [ ] Edge cases are handled without console errors.
- [ ] Semantic, accessible HTML is used.
- [ ] Solution tested locally in a Vite playground.

---

> **Ready to compare?** View the separated solution in [solutions/09-simple-calculator.md](solutions/09-simple-calculator.md) after attempting it yourself.
