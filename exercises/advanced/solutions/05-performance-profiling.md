# Solution: Performance Profiling

[Back to Exercise](../05-performance-profiling.md)

## Reference Solution

```jsx
// Colocate input state, wrap genuinely expensive child in memo(), and use startTransition for heavy filter updates.
```

## Explanation
State colocation often eliminates re-renders more cleanly than memoization alone.
