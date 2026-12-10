# Solution: Simple Calculator

[Back to Exercise](../09-simple-calculator.md)

## Reference Solution

```jsx
import { useState } from 'react';

export default function Calculator() {
  const [a, setA] = useState('0');
  const [b, setB] = useState('0');
  const [op, setOp] = useState('+');
  const n1 = Number(a);
  const n2 = Number(b);
  let output = 'Invalid';
  if (!Number.isNaN(n1) && !Number.isNaN(n2)) {
    if (op === '+') output = n1 + n2;
    if (op === '-') output = n1 - n2;
    if (op === '*') output = n1 * n2;
    if (op === '/') output = n2 === 0 ? 'Cannot divide by zero' : n1 / n2;
  }
  return (
    <div>
      <input type="number" value={a} onChange={(e) => setA(e.target.value)} aria-label="First number" />
      <select value={op} onChange={(e) => setOp(e.target.value)} aria-label="Operator">
        <option value="+">+</option><option value="-">-</option><option value="*">*</option><option value="/">/</option>
      </select>
      <input type="number" value={b} onChange={(e) => setB(e.target.value)} aria-label="Second number" />
      <p>Result: {output}</p>
    </div>
  );
}
```

## Explanation
Deriving `output` directly from `a`, `b`, and `op` guarantees state never goes out of sync.
