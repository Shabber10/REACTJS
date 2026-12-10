import { useEffect, useReducer, useRef } from 'react';

function timerReducer(state, action) {
  switch (action.type) {
    case 'START':
      return { ...state, running: true };
    case 'PAUSE':
      return { ...state, running: false };
    case 'RESET':
      return { seconds: 0, running: false };
    case 'TICK':
      return { ...state, seconds: state.seconds + 1 };
    default:
      return state;
  }
}

export default function App() {
  const [state, dispatch] = useReducer(timerReducer, { seconds: 0, running: false });
  const inputRef = useRef(null);

  useEffect(() => {
    if (!state.running) return undefined;
    const id = setInterval(() => dispatch({ type: 'TICK' }), 1000);
    return () => clearInterval(id);
  }, [state.running]);

  return (
    <main>
      <h1>useEffect, useRef &amp; useReducer</h1>
      <div className="card">
        <p>Elapsed: <strong>{state.seconds}s</strong></p>
        <div className="row">
          <button type="button" onClick={() => dispatch({ type: state.running ? 'PAUSE' : 'START' })}>
            {state.running ? 'Pause' : 'Start'}
          </button>
          <button type="button" className="secondary" onClick={() => dispatch({ type: 'RESET' })}>
            Reset
          </button>
        </div>
      </div>

      <div className="card row">
        <input ref={inputRef} placeholder="Focus me via useRef" aria-label="Session note" />
        <button type="button" onClick={() => inputRef.current?.focus()}>
          Focus Input
        </button>
      </div>
    </main>
  );
}
