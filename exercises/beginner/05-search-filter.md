# Search Filter

> **Level:** Beginner

## Problem Statement
Build a live search input that filters a list of items case-insensitively.

## Requirements
- Controlled `<input>` for search query.
- Display matching count and a 'No matches found' message when 0 items match.

## Expected Behavior
Typing filters the list immediately without mutating the original array.

## Starter Code
```jsx
import { useState } from 'react';

export default function SearchFilter({ items = [] }) {
  // TODO
  return null;
}
```

## Constraints
- Derive filtered items during render—do NOT store filtered results in `useEffect` + `useState`.

## Edge Cases
- Leading/trailing whitespace
- Uppercase/lowercase mismatch

## Hints
<details>
<summary>Click to reveal hints</summary>

- Use `query.trim().toLowerCase()`.

</details>

## Evaluation Checklist
- [ ] All requirements are satisfied.
- [ ] Edge cases are handled without console errors.
- [ ] Semantic, accessible HTML is used.
- [ ] Solution tested locally in a Vite playground.

---

> **Ready to compare?** View the separated solution in [solutions/05-search-filter.md](solutions/05-search-filter.md) after attempting it yourself.
