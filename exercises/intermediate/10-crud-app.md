# CRUD Application

> **Level:** Intermediate

## Problem Statement
Build a full Create, Read, Update, Delete manager for contacts or tasks.

## Requirements
- Inline or modal edit mode.
- Confirmation or undo on delete.

## Expected Behavior
All four CRUD operations update state immutably and reflect immediately in the UI.

## Starter Code
```jsx
// TODO: CrudManager
```

## Constraints
- Keep `editingId` in state to switch a row into edit mode.

## Edge Cases
- Canceling an edit mid-way
- Duplicate entries

## Hints
<details>
<summary>Click to reveal hints</summary>

- Store `draftText` separately while editing so Cancel discards changes.

</details>

## Evaluation Checklist
- [ ] All requirements are satisfied.
- [ ] Edge cases are handled without console errors.
- [ ] Semantic, accessible HTML is used.
- [ ] Solution tested locally in a Vite playground.

---

> **Ready to compare?** View the separated solution in [solutions/10-crud-app.md](solutions/10-crud-app.md) after attempting it yourself.
