# Solution: Paginated Data Table

[Back to Exercise](../03-paginated-table.md)

## Reference Solution

```jsx
const totalPages = Math.max(1, Math.ceil(rows.length / pageSize));
const safePage = Math.min(page, totalPages);
const visible = rows.slice((safePage - 1) * pageSize, safePage * pageSize);
```

## Explanation
Clamping `safePage` prevents blank pages when filters reduce the dataset.
