# Infinite Scrolling

> **Level:** Advanced

## Problem Statement
Use `IntersectionObserver` to load the next page of items when a sentinel element enters the viewport.

## Requirements
- Disconnect observer in `useEffect` cleanup.
- Stop observing when `hasMore` is `false`.

## Expected Behavior
Scrolling to the bottom loads the next batch without duplicate requests.

## Starter Code
```jsx
// TODO: InfiniteFeed
```

## Constraints
- Guard against firing multiple fetches while `isLoading` is `true`.

## Edge Cases
- Browser without IntersectionObserver
- Reaching end of list

## Hints
<details>
<summary>Click to reveal hints</summary>

- Attach a `ref` to a bottom `<div ref={sentinelRef} />`.

</details>

## Evaluation Checklist
- [ ] All requirements are satisfied.
- [ ] Edge cases are handled without console errors.
- [ ] Semantic, accessible HTML is used.
- [ ] Solution tested locally in a Vite playground.

---

> **Ready to compare?** View the separated solution in [solutions/04-infinite-scrolling.md](solutions/04-infinite-scrolling.md) after attempting it yourself.
