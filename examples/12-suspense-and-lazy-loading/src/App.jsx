import { Component, Suspense, lazy, useState } from 'react';

const HeavyAnalytics = lazy(() => import('./HeavyAnalytics.jsx'));

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return <p className="error">Failed to load component chunk.</p>;
    }
    return this.props.children;
  }
}

export default function App() {
  const [show, setShow] = useState(false);

  return (
    <main>
      <h1>React.lazy, Suspense &amp; ErrorBoundary</h1>
      <button type="button" onClick={() => setShow((s) => !s)}>
        {show ? 'Hide Analytics' : 'Load Analytics Chunk'}
      </button>

      {show && (
        <ErrorBoundary>
          <Suspense fallback={<p className="card">Loading chunk...</p>}>
            <HeavyAnalytics />
          </Suspense>
        </ErrorBoundary>
      )}
    </main>
  );
}
