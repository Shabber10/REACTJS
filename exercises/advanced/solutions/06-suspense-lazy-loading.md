# Solution: Suspense and Lazy Loading

[Back to Exercise](../06-suspense-lazy-loading.md)

## Reference Solution

```jsx
// Use lazy(() => import('./HeavyTab')) inside <ErrorBoundary><Suspense fallback={...}>...</Suspense></ErrorBoundary>.
```

## Explanation
Separate modules allow Vite/Rollup to split bundles, while ErrorBoundary prevents chunk failures from crashing the app.
