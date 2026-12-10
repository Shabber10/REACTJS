# Optimistic Updates

> **Level:** Advanced

## Problem Statement
Implement an optimistic like/status toggle that updates UI immediately and rolls back on failure.

## Requirements
- Revert to previous state if the async mutation rejects.
- Display a non-intrusive error message on rollback.

## Expected Behavior
UI responds in 0ms and cleanly restores prior state if the simulated server call fails.

## Starter Code
```jsx
// TODO: OptimisticToggle
```

## Constraints
- Capture `previousValue` before applying the optimistic change.

## Edge Cases
- Simulated API rejection
- Concurrent rapid clicks

## Hints
<details>
<summary>Click to reveal hints</summary>

- Use `useOptimistic` (React 19) or `try/catch` rollback (React 18 / TanStack Query `onError`).

</details>

## Evaluation Checklist
- [ ] All requirements are satisfied.
- [ ] Edge cases are handled without console errors.
- [ ] Semantic, accessible HTML is used.
- [ ] Solution tested locally in a Vite playground.

---

> **Ready to compare?** View the separated solution in [solutions/03-optimistic-updates.md](solutions/03-optimistic-updates.md) after attempting it yourself.
