# Solution: Counter Application

[Back to Exercise](../01-counter-app.md)

## Reference Solution

```jsx
import { useState } from 'react';

export default function Counter() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <p>Count: {count}</p>
      <button type="button" onClick={() => setCount((c) => c + 1)}>+1</button>
      <button type="button" disabled={count === 0} onClick={() => setCount((c) => Math.max(0, c - 1))}>-1</button>
      <button type="button" onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}
```

## Explanation
Functional updates avoid stale state on rapid clicks, and `Math.max(0, c - 1)` enforces the lower bound.
