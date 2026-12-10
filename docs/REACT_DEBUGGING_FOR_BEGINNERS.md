# 🛠️ React Debugging for Beginners

Errors in the terminal or browser console (`F12` → Console) are clues, not roadblocks. Here are the 8 most common beginner React errors and how to fix them.

---

## 1. `ReferenceError: useState is not defined`
- **Broken Code:** `const [count, setCount] = useState(0);` (without importing `useState`)
- **Meaning:** JavaScript cannot find `useState` in this file.
- **Fix:** Add `import { useState } from 'react';` at the top of the file.

## 2. `TypeError: Cannot read properties of undefined (reading 'map')`
- **Broken Code:** `function List({ items }) { return items.map(...); }` called as `<List />`
- **Meaning:** `items` was `undefined`, and `undefined` has no `.map()` method.
- **Fix:** Provide a default prop: `function List({ items = [] })`.

## 3. JSX Adjacent Elements Error
- **Broken Code:** `return (<h1>Title</h1><p>Body</p>);`
- **Meaning:** A component must return one root element.
- **Fix:** Wrap in a Fragment: `return (<><h1>Title</h1><p>Body</p></>);`.

## 4. `The requested module does not provide an export named ...`
- **Broken Code:** `import { App } from './App';` when `App.jsx` uses `export default function App()`.
- **Fix:** Match default vs named import (`import App from './App';`).

## 5. State Appears Not to Update Immediately
- **Broken Code:** `setCount(count + 1); console.log(count);`
- **Meaning:** `setCount` schedules the next render; `count` in the current render closure stays unchanged until React re-renders.
- **Fix:** Use the new value directly (`const next = count + 1; setCount(next);`) or read it on the next render.

## 6. Warning: `Each child in a list should have a unique "key" prop`
- **Broken Code:** `{tasks.map((t) => <li>{t.title}</li>)}`
- **Fix:** Add a stable unique key: `{tasks.map((t) => <li key={t.id}>{t.title}</li>)}`.

## 7. Infinite `useEffect` Loop
- **Broken Code:** `useEffect(() => { setCount(count + 1); });` (no dependency array)
- **Meaning:** Updating state inside an effect with no dependency array triggers a re-render, which runs the effect again forever.
- **Fix:** Add the proper dependency array (`[]` or `[dep]`), or don't update state unconditionally in `useEffect`.

## 8. `fetch()` 404 Not Caught by `catch`
- **Broken Code:** `const res = await fetch('/api/missing'); const data = await res.json();`
- **Meaning:** `fetch()` resolves on HTTP `404`/`500`—it only rejects on network failure.
- **Fix:** Check `if (!res.ok) throw new Error(\`HTTP ${res.status}\`);` before `res.json()`.

---

## Try-It-Yourself Debugging Challenge
Find **two bugs** in this snippet before expanding the answer:
```jsx
function Greeting({ names }) {
  return names.map((n) => <p>{n}</p>);
}
```
<details>
<summary>Click to reveal the two bugs</summary>

1. Missing default value `names = []` (crashes if `names` is `undefined`).
2. Missing `key` prop on `<p key={n}>`.

</details>
