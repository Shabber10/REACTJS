# Theme Switcher

> **Level:** Beginner

## Problem Statement
Create a light/dark theme toggle that updates component styling and persists the choice in `localStorage`.

## Requirements
- Initialize theme to `'light'`.
- Toggle between `'light'` and `'dark'` on button click.
- *(Optional Day 08+ bonus: persist the theme in `localStorage` once you have learned `useEffect`.)*

## Expected Behavior
Theme persists across page reloads.

## Starter Code
```jsx
import { useState } from 'react';

export default function ThemeSwitcher() {
  // TODO
  return null;
}
```

## Constraints
- Handle `localStorage` errors gracefully.

## Edge Cases
- Passing a string `'light'` or `'dark'` to `data-theme`.
- Updating theme cleanly with a functional updater.

## Hints
<details>
<summary>Click to reveal hints</summary>

- Use `setTheme((t) => (t === 'light' ? 'dark' : 'light'))`.

</details>

## Evaluation Checklist
- [ ] All requirements are satisfied.
- [ ] Edge cases are handled without console errors.
- [ ] Semantic, accessible HTML is used.
- [ ] Solution tested locally in a Vite playground.

---

> **Ready to compare?** View the separated solution in [solutions/08-theme-switcher.md](solutions/08-theme-switcher.md) after attempting it yourself.
