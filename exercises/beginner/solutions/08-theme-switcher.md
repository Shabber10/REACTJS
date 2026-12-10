# Solution: Theme Switcher

[Back to Exercise](../08-theme-switcher.md)

## Reference Solution

```jsx
import { useEffect, useState } from 'react';

export default function ThemeSwitcher() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');
  useEffect(() => {
    localStorage.setItem('theme', theme);
  }, [theme]);
  return (
    <div data-theme={theme}>
      <p>Theme: {theme}</p>
      <button type="button" onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}>Toggle Theme</button>
    </div>
  );
}
```

## Explanation
Lazy `useState` reads `localStorage` only once on mount; `useEffect` syncs updates back to storage.
