# Protected Routes

> **Level:** Intermediate

## Problem Statement
Implement a `ProtectedRoute` wrapper using React Router `<Navigate>` and `useLocation`.

## Requirements
- Redirect unauthenticated users to `/login` while preserving `state={{ from: location }}`.

## Expected Behavior
After logging in, the user is redirected back to their originally requested route.

## Starter Code
```jsx
import { Navigate, useLocation } from 'react-router-dom';
// TODO: ProtectedRoute
```

## Constraints
- Remember: hiding a route in the UI is UX, not backend authorization.

## Edge Cases
- Direct URL visit while logged out

## Hints
<details>
<summary>Click to reveal hints</summary>

- Pass `replace` on `<Navigate>` so Back doesn't loop.

</details>

## Evaluation Checklist
- [ ] All requirements are satisfied.
- [ ] Edge cases are handled without console errors.
- [ ] Semantic, accessible HTML is used.
- [ ] Solution tested locally in a Vite playground.

---

> **Ready to compare?** View the separated solution in [solutions/07-protected-routes.md](solutions/07-protected-routes.md) after attempting it yourself.
