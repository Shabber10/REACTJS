import { useEffect, useState } from 'react';

function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = window.localStorage.getItem(key);
      return saved !== null ? JSON.parse(saved) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    window.localStorage.setItem(key, JSON.stringify(value));
  }, [key, value]);

  return [value, setValue];
}

function useToggle(initial = false) {
  const [open, setOpen] = useState(initial);
  const toggle = () => setOpen((prev) => !prev);
  return [open, toggle];
}

export default function App() {
  const [username, setUsername] = useLocalStorage('masterclass-user', 'Learner');
  const [showTips, toggleTips] = useToggle(true);

  return (
    <main>
      <h1>Custom Hooks</h1>
      <div className="row">
        <label htmlFor="name-input">Saved Name:</label>
        <input
          id="name-input"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <button type="button" className="secondary" onClick={toggleTips}>
          {showTips ? 'Hide Tips' : 'Show Tips'}
        </button>
      </div>
      {showTips && (
        <p className="card">
          Hello <strong>{username}</strong>! Refresh the page—your name stays saved in localStorage.
        </p>
      )}
    </main>
  );
}
