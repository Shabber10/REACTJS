# 🧠 How to Think Before Writing React Code

Beginners often stare at a blank `App.jsx` and wonder where to start. Use this **8-step checklist** before writing any code.

---

## The 8 Questions

1. **What should the screen display?** Sketch or list the visible UI pieces (header, input, list, summary).
2. **Which parts can become components?** Group repeating or self-contained UI blocks (e.g. `TaskItem`, `FilterBar`).
3. **What data do we need?** List the raw data (e.g. `tasks` array, `searchText` string).
4. **Which data changes when the user interacts?** Static labels don't need state; changing values do.
5. **Should this value be `props`, `state`, or derived?**
   - Passed from a parent? → **`props`**
   - Changes over time via user/API events? → **`state` (`useState`)**
   - Can be computed from existing props/state (e.g. `filteredTasks`, `totalCount`)? → **Compute during render—do NOT create extra state!**
6. **Which component should own the state?** Place state in the lowest common parent of all components that need it.
7. **What event triggers the update?** (`onClick`, `onChange`, `onSubmit`)
8. **How do we verify it works?** Build the **static UI first**, then add **state & events**, then test edge cases (empty list, blank input).

---

## Code-Reading & Prediction Exercises

Try predicting the output **before** expanding the answer!

### Prediction 1: Calling vs Passing an Event Handler
```jsx
function AlertButton() {
  const handleClick = () => console.log('Clicked!');
  return <button onClick={handleClick()}>Click me</button>;
}
```
<details>
<summary>Predict what happens when AlertButton mounts</summary>

`'Clicked!'` logs **immediately during render** (even before clicking), and clicking the button later does nothing because `handleClick()` returned `undefined`. Fix: `onClick={handleClick}`.

</details>

### Prediction 2: Multiple `setState` Calls in One Click
```jsx
function Counter() {
  const [count, setCount] = useState(0);
  const addThree = () => {
    setCount(count + 1);
    setCount(count + 1);
    setCount(count + 1);
  };
  return <button onClick={addThree}>{count}</button>;
}
```
<details>
<summary>Predict what count displays after one click</summary>

`1`, not `3`! In this render, `count` is `0`, so all three calls queue `setCount(0 + 1)`. Fix with functional updates: `setCount((c) => c + 1)`.

</details>

### Prediction 3: Derived Value vs State
```jsx
function Cart({ items }) {
  const total = items.reduce((sum, i) => sum + i.price, 0);
  return <p>Total: ${total}</p>;
}
```
<details>
<summary>Predict whether Cart needs useEffect to update total when items changes</summary>

No! Because `Cart` re-renders whenever `items` changes, `total` is recomputed automatically during render. No `useState` or `useEffect` is needed.

</details>
