# Solution: Expand/Collapse Component

[Back to Exercise](../10-expand-collapse.md)

## Reference Solution

```jsx
import { useState } from 'react';

export function Accordion({ title, children }) {
  const [open, setOpen] = useState(false);
  return (
    <section>
      <button type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)}>{title}</button>
      {open && <div>{children}</div>}
    </section>
  );
}
```

## Explanation
Using a semantic `<button>` with `aria-expanded` gives screen-reader and keyboard support out of the box.
