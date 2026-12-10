# Form Validation

> **Level:** Beginner

## Problem Statement
Build a registration form with email and password validation and accessible error messages.

## Requirements
- Validate email format and password length >= 8 on submit.
- Show inline error messages with `role="alert"`.

## Expected Behavior
Invalid submissions display field errors; valid submissions show a confirmation message.

## Starter Code
```jsx
import { useState } from 'react';

export default function SignupForm() {
  // TODO
  return null;
}
```

## Constraints
- Use `noValidate` on `<form>` to test custom JS validation cleanly.

## Edge Cases
- Whitespace-only password
- Missing `@` in email

## Hints
<details>
<summary>Click to reveal hints</summary>

- Compute an `errors` object before calling `setErrors`.

</details>

## Evaluation Checklist
- [ ] All requirements are satisfied.
- [ ] Edge cases are handled without console errors.
- [ ] Semantic, accessible HTML is used.
- [ ] Solution tested locally in a Vite playground.

---

> **Ready to compare?** View the separated solution in [solutions/07-form-validation.md](solutions/07-form-validation.md) after attempting it yourself.
