# Paginated Data Table

> **Level:** Intermediate

## Problem Statement
Build a table that slices data into pages with Next/Previous controls and page indicator.

## Requirements
- Display `Page X of Y`.
- Disable Previous on page 1 and Next on the last page.

## Expected Behavior
Navigating pages displays the exact slice of rows.

## Starter Code
```jsx
import { useState } from 'react';
// TODO: PaginatedTable({ rows, pageSize = 5 })
```

## Constraints
- Clamp `page` if `rows` length shrinks.

## Edge Cases
- Empty `rows` array
- `rows.length` not divisible by `pageSize`

## Hints
<details>
<summary>Click to reveal hints</summary>

- Use `Math.max(1, Math.ceil(rows.length / pageSize))` for `totalPages`.

</details>

## Evaluation Checklist
- [ ] All requirements are satisfied.
- [ ] Edge cases are handled without console errors.
- [ ] Semantic, accessible HTML is used.
- [ ] Solution tested locally in a Vite playground.

---

> **Ready to compare?** View the separated solution in [solutions/03-paginated-table.md](solutions/03-paginated-table.md) after attempting it yourself.
