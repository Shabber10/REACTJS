import { memo, useMemo, useState, useTransition } from 'react';

const ITEMS = Array.from({ length: 4000 }, (_, i) => `Metric Record #${i + 1}`);

const SummaryBadge = memo(function SummaryBadge({ count }) {
  return (
    <span className="card" style={{ display: 'inline-block', marginTop: 0 }}>
      Matches: <strong>{count}</strong>
    </span>
  );
});

export default function App() {
  const [input, setInput] = useState('');
  const [query, setQuery] = useState('');
  const [isPending, startTransition] = useTransition();

  const filtered = useMemo(
    () => ITEMS.filter((item) => item.toLowerCase().includes(query.toLowerCase())),
    [query]
  );

  const handleChange = (e) => {
    const value = e.target.value;
    setInput(value);
    startTransition(() => setQuery(value));
  };

  return (
    <main>
      <h1>Performance &amp; Transitions</h1>
      <div className="row">
        <input
          value={input}
          onChange={handleChange}
          placeholder="Filter 4,000 records..."
          aria-label="Filter records"
        />
        <SummaryBadge count={filtered.length} />
        {isPending && <span>Updating...</span>}
      </div>
      <ul>
        {filtered.slice(0, 15).map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </main>
  );
}
