import { useState } from 'react';

function Panel({ title, children }) {
  return (
    <section className="card">
      <h2>{title}</h2>
      <div>{children}</div>
    </section>
  );
}

function ActionButton({ label = 'Click', onAction }) {
  return (
    <button type="button" onClick={onAction}>
      {label}
    </button>
  );
}

export default function App() {
  const [status, setStatus] = useState('Waiting for action...');

  return (
    <main>
      <h1>Props &amp; Composition</h1>
      <Panel title="User Actions">
        <p>{status}</p>
        <div className="row">
          <ActionButton label="Save Draft" onAction={() => setStatus('Draft saved!')} />
          <ActionButton label="Publish" onAction={() => setStatus('Published!')} />
        </div>
      </Panel>
    </main>
  );
}
