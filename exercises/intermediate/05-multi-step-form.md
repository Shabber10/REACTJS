# Multi-Step Form

> **Level:** Intermediate

## Problem Statement
Build a 3-step wizard form preserving field values when navigating Back and Next.

## Requirements
- Validate current step before advancing.
- Show summary on step 3 before final submit.

## Expected Behavior
Users can step forward/back without losing entered data.

## Starter Code
```jsx
import { useState } from 'react';
// TODO: MultiStepForm
```

## Constraints
- Keep form data in parent state across steps.

## Edge Cases
- Clicking Back after editing step 2

## Hints
<details>
<summary>Click to reveal hints</summary>

- Store `step` (`1..3`) and a single `formData` object.

</details>

## Evaluation Checklist
- [ ] All requirements are satisfied.
- [ ] Edge cases are handled without console errors.
- [ ] Semantic, accessible HTML is used.
- [ ] Solution tested locally in a Vite playground.

---

> **Ready to compare?** View the separated solution in [solutions/05-multi-step-form.md](solutions/05-multi-step-form.md) after attempting it yourself.
