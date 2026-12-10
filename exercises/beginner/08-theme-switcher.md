# Theme Switcher

> **Level:** Beginner

## Problem Statement
Create a light/dark theme toggle that updates component styling and persists the choice in `localStorage`.

## Requirements
- Initialize theme from `localStorage` lazily.
- Toggle between `'light'` and `'dark'`.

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
- Invalid stored value
- First visit with empty storage

## Hints
<details>
<summary>Click to reveal hints</summary>

- Pass a function to `useState(() => ...)` for lazy initialization.

</details>

## Evaluation Checklist
- [ ] All requirements are satisfied.
- [ ] Edge cases are handled without console errors.
- [ ] Semantic, accessible HTML is used.
- [ ] Solution tested locally in a Vite playground.

---

> **Ready to compare?** View the separated solution in [solutions/08-theme-switcher.md](solutions/08-theme-switcher.md) after attempting it yourself.
