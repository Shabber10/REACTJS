# Profile Card

> **Level:** Beginner

## Problem Statement
Create a reusable `ProfileCard` component accepting `name`, `role`, `avatarUrl`, and `isOnline` props.

## Requirements
- Render user name, role, avatar with `alt` text, and an online/offline status badge.
- Provide a default avatar fallback if `avatarUrl` is omitted.

## Expected Behavior
Displays a clean profile card with accessible image alt text and status indicator.

## Starter Code
```jsx
export function ProfileCard({ name, role, avatarUrl, isOnline = false }) {
  // TODO
  return null;
}
```

## Constraints
- Do not mutate props.
- Include meaningful `alt` text.

## Edge Cases
- Missing `avatarUrl`
- Long user name

## Hints
<details>
<summary>Click to reveal hints</summary>

- Use default parameter values in props destructuring.

</details>

## Evaluation Checklist
- [ ] All requirements are satisfied.
- [ ] Edge cases are handled without console errors.
- [ ] Semantic, accessible HTML is used.
- [ ] Solution tested locally in a Vite playground.

---

> **Ready to compare?** View the separated solution in [solutions/02-profile-card.md](solutions/02-profile-card.md) after attempting it yourself.
