# Production-Ready Dashboard

> **Level:** Advanced

## Problem Statement
Combine routing, Zustand UI filters, TanStack Query data caching, ErrorBoundary, and Vitest tests into a mini dashboard.

## Requirements
- Separate API service functions from UI components.
- Include at least 2 Vitest + RTL tests.

## Expected Behavior
Dashboard loads, filters, handles errors gracefully, and passes tests.

## Starter Code
```jsx
// TODO: MiniProductionDashboard
```

## Constraints
- Keep client state (filters) separate from server cache (TanStack Query).

## Edge Cases
- API error state
- Empty filter results

## Hints
<details>
<summary>Click to reveal hints</summary>

- Colocate service functions in `services/api.js`.

</details>

## Evaluation Checklist
- [ ] All requirements are satisfied.
- [ ] Edge cases are handled without console errors.
- [ ] Semantic, accessible HTML is used.
- [ ] Solution tested locally in a Vite playground.

---

> **Ready to compare?** View the separated solution in [solutions/10-production-dashboard.md](solutions/10-production-dashboard.md) after attempting it yourself.
