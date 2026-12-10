# Reusable Data Table

> **Level:** Advanced

## Problem Statement
Create a generic sortable & filterable `DataTable` accepting `columns` and `data`.

## Requirements
- Support ascending/descending sort by column.
- Support custom cell renderers.

## Expected Behavior
Clicking column headers toggles sort direction and updates table order.

## Starter Code
```jsx
// TODO: DataTable({ columns, data })
```

## Constraints
- Do not mutate the `data` prop when calling `.sort()` (`[...data].sort(...)`).

## Edge Cases
- Empty dataset
- Null cell values

## Hints
<details>
<summary>Click to reveal hints</summary>

- Store `{ key, direction }` in `sortConfig` state.

</details>

## Evaluation Checklist
- [ ] All requirements are satisfied.
- [ ] Edge cases are handled without console errors.
- [ ] Semantic, accessible HTML is used.
- [ ] Solution tested locally in a Vite playground.

---

> **Ready to compare?** View the separated solution in [solutions/02-reusable-data-table.md](solutions/02-reusable-data-table.md) after attempting it yourself.
