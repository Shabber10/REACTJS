# Suspense and Lazy Loading

> **Level:** Advanced

## Problem Statement
Implement route/tab code-splitting with real separate-file `React.lazy(() => import(...))`, `Suspense`, and `ErrorBoundary`.

## Requirements
- Place the lazy component in its own file.
- Wrap in `ErrorBoundary` + `Suspense`.

## Expected Behavior
Build output produces a separate chunk file and handles chunk load errors.

## Starter Code
```jsx
// TODO: LazyTabContainer
```

## Constraints
- Provide a retry mechanism in the ErrorBoundary.

## Edge Cases
- Network failure while fetching chunk

## Hints
<details>
<summary>Click to reveal hints</summary>

- Include a `resetError` method in ErrorBoundary.

</details>

## Evaluation Checklist
- [ ] All requirements are satisfied.
- [ ] Edge cases are handled without console errors.
- [ ] Semantic, accessible HTML is used.
- [ ] Solution tested locally in a Vite playground.

---

> **Ready to compare?** View the separated solution in [solutions/06-suspense-lazy-loading.md](solutions/06-suspense-lazy-loading.md) after attempting it yourself.
