# Solution: Optimistic Updates

[Back to Exercise](../03-optimistic-updates.md)

## Reference Solution

```jsx
// Save previous snapshot, apply optimistic state, await mutation, and restore snapshot in catch.
```

## Explanation
Snapshotting prior state guarantees reliable rollback when network mutations fail.
