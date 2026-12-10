# Solution: Todo List

[Back to Exercise](../06-todo-list.md)

## Reference Solution

```jsx
import { useState } from 'react';

export default function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState('');
  const addTodo = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    setTodos((prev) => [...prev, { id: Date.now(), text: text.trim(), done: false }]);
    setText('');
  };
  return (
    <div>
      <form onSubmit={addTodo}>
        <input value={text} onChange={(e) => setText(e.target.value)} aria-label="New todo" />
        <button type="submit">Add</button>
      </form>
      <ul>
        {todos.map((t) => (
          <li key={t.id}>
            <input type="checkbox" checked={t.done} onChange={() => setTodos((p) => p.map((x) => (x.id === t.id ? { ...x, done: !x.done } : x)))} />
            <span>{t.text}</span>
            <button type="button" onClick={() => setTodos((p) => p.filter((x) => x.id !== t.id))}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
```

## Explanation
Immutable array helpers (`spread`, `map`, `filter`) ensure React detects state changes reliably.
