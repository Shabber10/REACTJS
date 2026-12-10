# Solution: Infinite Scrolling

[Back to Exercise](../04-infinite-scrolling.md)

## Reference Solution

```jsx
// Observe sentinelRef; when entry.isIntersecting && !isLoading && hasMore, increment page.
```

## Explanation
Guarding on `!isLoading && hasMore` prevents duplicate page requests while scrolling.
