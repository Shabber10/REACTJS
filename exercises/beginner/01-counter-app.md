# Counter Application

> **Level:** Beginner

## Problem Statement
Build an interactive counter with increment, decrement, step size, and reset.

## Requirements
- Display current count starting at `0`.
- Support `+1`, `-1`, and `Reset` buttons.
- Prevent count from going below `0`.

## Expected Behavior
Clicking `+1` increases count; `-1` decreases down to `0`; `Reset` returns to `0`.

## Starter Code
```jsx
export default function Counter() {
  // TODO: add state
  return <div>Counter</div>;
}
```

## Constraints
- Use functional `useState` updates.
- Disable `-1` when count is `0`.

## Edge Cases
- Rapid multiple clicks
- Decrementing at `0`

## Hints
<details>
<summary>Click to reveal hints</summary>

- Use `setCount((prev) => Math.max(0, prev - 1))`.

</details>

## Evaluation Checklist
- [ ] All requirements are satisfied.
- [ ] Edge cases are handled without console errors.
- [ ] Semantic, accessible HTML is used.
- [ ] Solution tested locally in a Vite playground.

---

> **Ready to compare?** View the separated solution in [solutions/01-counter-app.md](solutions/01-counter-app.md) after attempting it yourself.
