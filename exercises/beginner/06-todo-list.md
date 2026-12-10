# Todo List

> **Level:** Beginner

## Problem Statement
Create a todo list supporting add, toggle complete, and delete operations.

## Requirements
- Ignore blank/whitespace-only submissions.
- Toggle `done` immutably and delete by `id`.

## Expected Behavior
Users can add tasks, mark them complete, and remove them.

## Starter Code
```jsx
import { useState } from 'react';

export default function TodoApp() {
  // TODO
  return null;
}
```

## Constraints
- Never mutate the `todos` array with `.push()` or `.splice()`.

## Edge Cases
- Submitting empty input
- Deleting the last item

## Hints
<details>
<summary>Click to reveal hints</summary>

- Use `filter` for delete and `map` for toggle.

</details>

## Evaluation Checklist
- [ ] All requirements are satisfied.
- [ ] Edge cases are handled without console errors.
- [ ] Semantic, accessible HTML is used.
- [ ] Solution tested locally in a Vite playground.

---

> **Ready to compare?** View the separated solution in [solutions/06-todo-list.md](solutions/06-todo-list.md) after attempting it yourself.
