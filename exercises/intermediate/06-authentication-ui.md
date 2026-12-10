# Authentication UI

> **Level:** Intermediate

## Problem Statement
Build a login form with loading state, error banner, and clear notes on backend verification.

## Requirements
- Disable submit while request is pending.
- Display server error messages accessibly.

## Expected Behavior
Submits credentials to an async handler and renders loading/error/authenticated states.

## Starter Code
```jsx
// TODO: LoginForm({ onLogin })
```

## Constraints
- Never hardcode secrets or verify passwords solely in frontend code.

## Edge Cases
- Network failure
- Invalid credentials

## Hints
<details>
<summary>Click to reveal hints</summary>

- Use `try / catch / finally` to reset `isSubmitting`.

</details>

## Evaluation Checklist
- [ ] All requirements are satisfied.
- [ ] Edge cases are handled without console errors.
- [ ] Semantic, accessible HTML is used.
- [ ] Solution tested locally in a Vite playground.

---

> **Ready to compare?** View the separated solution in [solutions/06-authentication-ui.md](solutions/06-authentication-ui.md) after attempting it yourself.
