import { useState } from 'react';

export default function App() {
  const [tasks, setTasks] = useState([
    { id: 1, title: 'Learn JSX', done: true },
    { id: 2, title: 'Build controlled form', done: false },
  ]);
  const [title, setTitle] = useState('');
  const [error, setError] = useState('');

  const handleAdd = (e) => {
    e.preventDefault();
    const trimmed = title.trim();
    if (trimmed.length < 3) {
      setError('Task title must be at least 3 characters.');
      return;
    }
    setTasks((prev) => [...prev, { id: Date.now(), title: trimmed, done: false }]);
    setTitle('');
    setError('');
  };

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  return (
    <main>
      <h1>Lists &amp; Controlled Forms</h1>
      <form onSubmit={handleAdd} className="row" noValidate>
        <label htmlFor="task-input">New Task:</label>
        <input
          id="task-input"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Write unit tests"
        />
        <button type="submit">Add</button>
      </form>
      {error && <p className="error" role="alert">{error}</p>}

      {tasks.length === 0 ? (
        <p className="card">No tasks yet.</p>
      ) : (
        <ul>
          {tasks.map((task) => (
            <li key={task.id} style={{ marginTop: '0.5rem' }}>
              <label>
                <input
                  type="checkbox"
                  checked={task.done}
                  onChange={() => toggleTask(task.id)}
                />{' '}
                <span style={{ textDecoration: task.done ? 'line-through' : 'none' }}>
                  {task.title}
                </span>
              </label>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
