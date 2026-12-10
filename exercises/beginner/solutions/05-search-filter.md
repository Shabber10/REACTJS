# Solution: Search Filter

[Back to Exercise](../05-search-filter.md)

## Reference Solution

```jsx
import { useState } from 'react';

export default function SearchFilter({ items = [] }) {
  const [query, setQuery] = useState('');
  const filtered = items.filter((item) => item.toLowerCase().includes(query.trim().toLowerCase()));
  return (
    <div>
      <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search..." aria-label="Search" />
      {filtered.length === 0 ? <p>No matches found.</p> : <ul>{filtered.map((i) => <li key={i}>{i}</li>)}</ul>}
    </div>
  );
}
```

## Explanation
Computing `filtered` directly during render avoids redundant state and `useEffect` synchronization bugs.
