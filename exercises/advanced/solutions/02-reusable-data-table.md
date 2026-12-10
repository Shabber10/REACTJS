# Solution: Reusable Data Table

[Back to Exercise](../02-reusable-data-table.md)

## Reference Solution

```jsx
// Copy `[...data]` before sorting and support optional `column.render(row)`.
```

## Explanation
Copying the array before `.sort()` avoids mutating caller props.
