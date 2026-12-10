# Custom `useFetch` Hook

> **Level:** Intermediate

## Problem Statement
Write a reusable `useFetch(url)` hook returning `{ data, isLoading, error, refetch }`.

## Requirements
- Use `AbortController` on cleanup.
- Support manual `refetch`.

## Expected Behavior
Components using `useFetch` handle loading, errors, and cancellation automatically.

## Starter Code
```jsx
export function useFetch(url) {
  // TODO
}
```

## Constraints
- Avoid infinite loops by keeping dependencies minimal (`url`, `reloadKey`).

## Edge Cases
- URL changes mid-request
- Non-2xx HTTP status

## Hints
<details>
<summary>Click to reveal hints</summary>

- Use a `reloadIndex` state counter incremented by `refetch()`.

</details>

## Evaluation Checklist
- [ ] All requirements are satisfied.
- [ ] Edge cases are handled without console errors.
- [ ] Semantic, accessible HTML is used.
- [ ] Solution tested locally in a Vite playground.

---

> **Ready to compare?** View the separated solution in [solutions/09-custom-usefetch.md](solutions/09-custom-usefetch.md) after attempting it yourself.
