# 🔷 TypeScript with React

TypeScript adds static type checking to React so you catch prop typos, `undefined` runtime crashes, and invalid API payloads in your editor before running the browser.

> **Pedagogical Note:** Start with JavaScript if you are a beginner (Days 01–07). Introduce TypeScript once you are comfortable with components, props, `useState`, and `useEffect`.

---

## 1. Type Aliases vs Interfaces (Props Typing)

```tsx
// Interface (great for object/component props, extendable)
interface UserCardProps {
  id: number;
  name: string;
  role?: 'admin' | 'member'; // optional union type
  onSelect: (id: number) => void;
}

// Type alias (great for unions, tuples, primitives, or props)
type Status = 'idle' | 'loading' | 'error' | 'success';

export function UserCard({ id, name, role = 'member', onSelect }: UserCardProps) {
  return (
    <button type="button" onClick={() => onSelect(id)}>
      {name} ({role})
    </button>
  );
}
```

### JavaScript vs TypeScript Comparison
- **JavaScript:** `function UserCard({ id, name, onSelect })` — passing `id="abc"` fails silently or causes subtle bugs.
- **TypeScript:** Passing `id="abc"` fails immediately at compile time.

---

## 2. Typing `children` (`React.ReactNode`)

Avoid `React.FC` unless your team explicitly requires it; plain typed function components with `React.ReactNode` are simpler and work cleanly with generics:

```tsx
import type { ReactNode } from 'react';

interface CardProps {
  title: string;
  children: ReactNode;
}

export function Card({ title, children }: CardProps) {
  return (
    <section>
      <h2>{title}</h2>
      <div>{children}</div>
    </section>
  );
}
```

---

## 3. Typing Events

```tsx
import { useState, type ChangeEvent, type FormEvent } from 'react';

export function SearchForm() {
  const [query, setQuery] = useState('');

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setQuery(e.target.value);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={query} onChange={handleChange} aria-label="Search" />
    </form>
  );
}
```

---

## 4. Typing `useState` and `useReducer`

```tsx
// useState: inferred from primitive, explicit generic for null/unions
const [count, setCount] = useState(0); // inferred as number
const [user, setUser] = useState<User | null>(null);

// useReducer: discriminated union actions
type CounterState = { count: number };
type CounterAction =
  | { type: 'INCREMENT' }
  | { type: 'SET'; payload: number };

function reducer(state: CounterState, action: CounterAction): CounterState {
  switch (action.type) {
    case 'INCREMENT':
      return { count: state.count + 1 };
    case 'SET':
      return { count: action.payload };
  }
}
```

---

## 5. Typing Context Safely

```tsx
import { createContext, useContext, useState, type ReactNode } from 'react';

interface ThemeContextValue {
  theme: 'light' | 'dark';
  toggle: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
```

---

## 6. Custom Hooks, Generics & Utility Types

### Generic List Component
```tsx
interface ListProps<T> {
  items: T[];
  getKey: (item: T) => string | number;
  renderItem: (item: T) => React.ReactNode;
}

export function List<T>({ items, getKey, renderItem }: ListProps<T>) {
  return <ul>{items.map((item) => <li key={getKey(item)}>{renderItem(item)}</li>)}</ul>;
}
```

### API Response & Utility Types
```ts
interface Task {
  id: string;
  title: string;
  priority: 'low' | 'medium' | 'high';
  completed: boolean;
}

// Utility types for forms and patches
type CreateTaskInput = Omit<Task, 'id'>;
type UpdateTaskPatch = Partial<CreateTaskInput>;
type TaskSummary = Pick<Task, 'id' | 'title'>;
type CountsByPriority = Record<Task['priority'], number>;
```

### Type-Safe Routing & State (React Router + Zustand)
- Use `useParams<'projectId'>()` or validate route params explicitly.
- In Zustand: `create<StoreState>()((set) => ({ ... }))` (note the double invocation `()(...)` required for TypeScript middleware inference).
