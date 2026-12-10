import { useState } from 'react';

export default function App() {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  return (
    <main>
      <h1>State &amp; Event Handling</h1>
      <p>Current Count: <strong>{count}</strong></p>
      <div className="row" style={{ marginBottom: '1rem' }}>
        <label htmlFor="step-select">Step:</label>
        <select
          id="step-select"
          value={step}
          onChange={(e) => setStep(Number(e.target.value))}
        >
          <option value={1}>1</option>
          <option value={5}>5</option>
          <option value={10}>10</option>
        </select>
      </div>
      <div className="row">
        <button type="button" onClick={() => setCount((c) => c + step)}>
          +{step}
        </button>
        <button type="button" className="secondary" onClick={() => setCount((c) => c - step)}>
          -{step}
        </button>
        <button type="button" className="secondary" onClick={() => setCount(0)}>
          Reset
        </button>
      </div>
    </main>
  );
}
