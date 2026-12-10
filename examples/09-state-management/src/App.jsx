import { create } from 'zustand';

const useBookmarkStore = create((set) => ({
  items: ['DAY-01: React Intro'],
  addItem: (title) =>
    set((state) => ({
      items: state.items.includes(title) ? state.items : [...state.items, title],
    })),
  clearAll: () => set({ items: [] }),
}));

export default function App() {
  const items = useBookmarkStore((s) => s.items);
  const addItem = useBookmarkStore((s) => s.addItem);
  const clearAll = useBookmarkStore((s) => s.clearAll);

  return (
    <main>
      <h1>Zustand Global Store</h1>
      <div className="row">
        <button type="button" onClick={() => addItem(`Lesson #${items.length + 1}`)}>
          Add Bookmark
        </button>
        <button type="button" className="secondary" onClick={clearAll}>
          Clear All
        </button>
      </div>
      <ul className="card">
        {items.length === 0 ? <li>No bookmarks</li> : items.map((item) => <li key={item}>{item}</li>)}
      </ul>
    </main>
  );
}
