# Complex Form Architecture

> **Level:** Advanced

## Problem Statement
Build a schema-validated form (React Hook Form + Zod pattern) with dynamic array fields.

## Requirements
- Validate nested fields and display per-field errors.
- Support adding/removing dynamic items.

## Expected Behavior
Dynamic rows validate individually and submit clean typed data.

## Starter Code
```jsx
// TODO: DynamicInvoiceForm
```

## Constraints
- Keep validation schema separate from UI components.

## Edge Cases
- Removing all dynamic rows
- Submitting with invalid nested row

## Hints
<details>
<summary>Click to reveal hints</summary>

- Use `useFieldArray` (with RHF) or indexed reducer actions.

</details>

## Evaluation Checklist
- [ ] All requirements are satisfied.
- [ ] Edge cases are handled without console errors.
- [ ] Semantic, accessible HTML is used.
- [ ] Solution tested locally in a Vite playground.

---

> **Ready to compare?** View the separated solution in [solutions/07-complex-form-architecture.md](solutions/07-complex-form-architecture.md) after attempting it yourself.
