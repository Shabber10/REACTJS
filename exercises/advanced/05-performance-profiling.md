# Performance Profiling

> **Level:** Advanced

## Problem Statement
Diagnose and fix a sluggish list/form using React DevTools Profiler, state colocation, `React.memo`, and `useTransition`.

## Requirements
- First isolate fast-changing input state from heavy child subtrees.
- Measure before/after render counts.

## Expected Behavior
Typing in the search box no longer triggers full-tree lag.

## Starter Code
```jsx
// TODO: Optimize SlowDashboard
```

## Constraints
- Prefer state colocation before adding `useMemo`/`useCallback`.

## Edge Cases
- Inline object/callback props breaking `React.memo`

## Hints
<details>
<summary>Click to reveal hints</summary>

- Move input state into a dedicated child component when siblings don't need it.

</details>

## Evaluation Checklist
- [ ] All requirements are satisfied.
- [ ] Edge cases are handled without console errors.
- [ ] Semantic, accessible HTML is used.
- [ ] Solution tested locally in a Vite playground.

---

> **Ready to compare?** View the separated solution in [solutions/05-performance-profiling.md](solutions/05-performance-profiling.md) after attempting it yourself.
