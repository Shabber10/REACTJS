# Search with Debounce

> **Level:** Intermediate

## Problem Statement
Create a `useDebounce(value, delay)` hook and use it to delay API searches until typing pauses.

## Requirements
- Cancel pending `setTimeout` on value change or unmount.

## Expected Behavior
API/filter runs only after the user stops typing for `delay` ms.

## Starter Code
```jsx
import { useEffect, useState } from 'react';
export function useDebounce(value, delay = 300) { /* TODO */ }
```

## Constraints
- Clean up timer with `clearTimeout`.

## Edge Cases
- Component unmounting before timer fires

## Hints
<details>
<summary>Click to reveal hints</summary>

- Return `() => clearTimeout(id)` from `useEffect`.

</details>

## Evaluation Checklist
- [ ] All requirements are satisfied.
- [ ] Edge cases are handled without console errors.
- [ ] Semantic, accessible HTML is used.
- [ ] Solution tested locally in a Vite playground.

---

> **Ready to compare?** View the separated solution in [solutions/04-debounced-search.md](solutions/04-debounced-search.md) after attempting it yourself.
