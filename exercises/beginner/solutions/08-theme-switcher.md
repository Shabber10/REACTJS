# Solution: Theme Switcher

[Back to Exercise](../08-theme-switcher.md)

## Reference Solution

```jsx
import { useState } from 'react';

export default function ThemeSwitcher() {
  const [theme, setTheme] = useState('light');

  function toggleTheme() {
    setTheme((t) => (t === 'light' ? 'dark' : 'light'));
  }

  return (
    <div data-theme={theme}>
      <p>Theme: {theme}</p>
      <button type="button" onClick={toggleTheme}>
        Toggle Theme
      </button>
    </div>
  );
}
```

## Explanation
Uses only `useState` and a named click handler so beginners can practice state toggling before learning `useEffect`.
