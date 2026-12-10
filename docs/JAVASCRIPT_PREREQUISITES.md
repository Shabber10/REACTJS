# 🟨 JavaScript Prerequisites for React (ES6+)

> **Recommended Entry Check:** If you can answer at least **5 of the 6** self-assessment questions below without guessing, you are ready for **Day 01**. Otherwise, read this guide first and complete each mini-exercise before starting React.

<details>
<summary>Quick Self-Assessment (6 Questions — Try Before Expanding Answers)</summary>

1. Why does `[1, 2, 3].map(n => n * 2)` return `[2, 4, 6]` while `.forEach(...)` returns `undefined`?
2. What is the value of `role` in `const { name, role = 'member' } = { name: 'Asha' }`?
3. How do you add `'Task 2'` to `const tasks = ['Task 1']` **without** mutating `tasks`?
4. Why does `const fn = (id) => { id: id }` return `undefined` instead of an object?
5. When using `fetch()`, why should you check `if (!response.ok)` even inside a `try/catch` block?
6. What is the difference between `export default Card` and `export function CardHeader()` when importing?

**Answers:**
1. `.map()` returns a new transformed array (which React uses to render JSX lists); `.forEach()` always returns `undefined`.
2. `'member'` (default destructuring fallback when the property is `undefined`).
3. `const nextTasks = [...tasks, 'Task 2'];` (spread syntax creates a new array).
4. Curly braces `{ ... }` open a function body; wrap object literals in parentheses: `(id) => ({ id })`.
5. `fetch()` only rejects on network failures; HTTP `404` or `500` responses still resolve unless you check `response.ok`.
6. Default exports are imported without braces (`import Card from './Card'`); named exports require braces (`import { CardHeader } from './Card'`).

</details>

React is JavaScript. Nearly every bug beginners hit in React—such as mutated state not re-rendering, missing returns in `.map()`, or `undefined` props—comes from a JavaScript concept rather than React itself.

---

## 1. `let` and `const` (Block-Scoped Variables)

### Simple Explanation
Use `const` for variables whose binding will not be reassigned, and `let` when you need to reassign a value. Avoid `var`.

### Analogy
`const` is like writing a name on a locker with permanent marker (the locker label stays the same, though items inside an array/object locker can still change unless you replace the whole object). `let` is a whiteboard label you can erase and rewrite.

### Syntax & Example
```js
const appName = 'DevPulse';
let count = 0;
count = count + 1;

const items = ['Task A'];
items.push('Task B'); // Allowed, but in React state we create a NEW array instead!
```

### Expected Output
`count` is `1`; `items` is `['Task A', 'Task B']`.

### Common Mistakes
- Reassigning a `const` variable (`appName = 'Other'` throws `TypeError: Assignment to constant variable`).
- Mutating arrays/objects directly in React state instead of creating a new copy.

### Practice Exercise
Declare a `const` array of two colors and a `let` variable `selectedIndex = 0`. Update `selectedIndex` to `1` and log the selected color.

---

## 2. Arrow Functions

### Simple Explanation
Arrow functions (`=>`) are a concise way to write functions and are used constantly in React for components, event handlers, and `.map()` callbacks.

### Analogy
A shorthand sticky note instead of a formal letter.

### Syntax & Example
```js
// Implicit return (single expression)
const double = (n) => n * 2;

// Explicit return (block body)
const greet = (name) => {
  const message = `Hello, ${name}!`;
  return message;
};

console.log(double(4));
console.log(greet('Asha'));
```

### Expected Output
```text
8
Hello, Asha!
```

### Common Mistakes
- Using `{ ... }` without `return` when you meant an implicit return: `items.map((item) => { <li>{item}</li> })` returns `undefined`!
- Returning an object literal implicitly without parentheses: `(id) => ({ id })` works; `(id) => { id }` does not.

### Practice Exercise
Write an arrow function `formatPrice(amount)` that returns `"$25.00"` for `25` using `.toFixed(2)`.

---

## 3. Template Literals

### Simple Explanation
Backticks (`` ` ``) let you embed JavaScript expressions directly inside strings using `${...}` and write multi-line strings.

### Analogy
A fill-in-the-blank form where `${...}` is the blank slot.

### Syntax & Example
```js
const user = 'Sam';
const unread = 3;
const banner = `Welcome back, ${user}. You have ${unread} unread messages.`;
console.log(banner);
```

### Expected Output
`Welcome back, Sam. You have 3 unread messages.`

### Common Mistakes
- Using single quotes `'...'` or double quotes `"..."` instead of backticks `` `...` `` (then `${user}` prints literally).

### Practice Exercise
Build a dynamic CSS class string using a template literal for `isActive = true` that outputs `"btn btn-active"`.

---

## 4. Destructuring (Objects & Arrays)

### Simple Explanation
Destructuring unpacks properties from objects or elements from arrays into distinct variables. React uses this everywhere for `props` and `useState`.

### Analogy
Unpacking a labeled toolbox directly onto your workbench so you can grab `hammer` instead of saying `toolbox.hammer` every time.

### Syntax & Example
```js
// Object destructuring (used for props)
const user = { name: 'Elena', role: 'Admin' };
const { name, role, theme = 'light' } = user;

// Array destructuring (used for useState)
const pair = [0, () => {}];
const [count, setCount] = pair;

console.log(name, role, theme, count);
```

### Expected Output
`Elena Admin light 0`

### Common Mistakes
- Misspelling the property name in object destructuring (gives `undefined`).
- Forgetting that array destructuring is positional, whereas object destructuring is by property name.

### Practice Exercise
Destructure `title` and `priority` (default `'medium'`) from `{ title: 'Fix login bug' }`.

---

## 5. Spread and Rest Operators (`...`)

### Simple Explanation
The `...` syntax either **spreads** elements/properties out into a new array or object (essential for immutable React state updates) or **rests** remaining items into a variable.

### Analogy
Spread is emptying a bag onto a table to make a new copy; Rest is sweeping the leftover items into a separate pouch.

### Syntax & Example
```js
// Spread into a new array or object (immutable update)
const todos = ['Read docs', 'Write code'];
const nextTodos = [...todos, 'Run tests'];

const profile = { name: 'Leo', plan: 'free' };
const upgraded = { ...profile, plan: 'pro' };

// Rest in props
const { plan, ...publicProfile } = upgraded;
console.log(nextTodos, upgraded, publicProfile);
```

### Expected Output
`['Read docs', 'Write code', 'Run tests']`, `{ name: 'Leo', plan: 'pro' }`, `{ name: 'Leo' }`

### Common Mistakes
- Shallow copy trap: `{ ...obj }` only copies one level deep; nested objects still share references unless also copied.

### Practice Exercise
Given `user = { id: 1, name: 'Maya', role: 'viewer' }`, create a new object `updatedUser` with `role: 'editor'` without mutating `user`.

---

## 6. Array `map`, `filter`, and `reduce`

### Simple Explanation
- `.map()` transforms each item into a new array (used in React to turn data arrays into JSX lists).
- `.filter()` keeps items that pass a condition (used for search/filtering and deleting items).
- `.reduce()` combines an array into a single value (totals, grouping).

### Analogy
- `map`: assembly line painting every car.
- `filter`: security checkpoint letting only matching items through.
- `reduce`: cash register summing all items into one total.

### Syntax & Example
```js
const tasks = [
  { id: 1, title: 'Setup Vite', done: true, points: 2 },
  { id: 2, title: 'Build UI', done: false, points: 5 },
  { id: 3, title: 'Write Tests', done: false, points: 3 },
];

const titles = tasks.map((t) => t.title);
const pending = tasks.filter((t) => !t.done);
const totalPoints = tasks.reduce((sum, t) => sum + t.points, 0);

console.log(titles, pending.length, totalPoints);
```

### Expected Output
`['Setup Vite', 'Build UI', 'Write Tests']`, `2`, `10`

### Common Mistakes
- Using `.forEach()` in JSX instead of `.map()` (`.forEach()` returns `undefined`).
- Forgetting the initial value `0` in `.reduce()`.

### Practice Exercise
From `tasks` above, compute the total `points` of only the `done: false` tasks by chaining `.filter()` and `.reduce()`.

---

## 7. Object Operations (`Object.keys`, `Object.entries`, Optional Chaining, Nullish Coalescing)

### Simple Explanation
Modern object helpers let you iterate over key-value pairs safely and read nested properties without crashing when a value is `null` or `undefined`.

### Analogy
Optional chaining (`?.`) is knocking before entering a room—if the room doesn't exist, you stop safely instead of walking into a wall.

### Syntax & Example
```js
const settings = { theme: 'dark', notifications: { email: true } };

console.log(Object.keys(settings));
console.log(settings.notifications?.sms ?? false); // Safe fallback
```

### Expected Output
`['theme', 'notifications']` and `false`

### Common Mistakes
- Using `||` instead of `??` when `0` or `''` is a valid value (`0 || 10` evaluates to `10`, while `0 ?? 10` keeps `0`).

### Practice Exercise
Safely read `response.data?.user?.displayName` with a fallback of `'Anonymous'`.

---

## 8. ES Modules (`import` and `export`)

### Simple Explanation
ES Modules split code across files using `export` (named or `default`) and `import`. Every React component lives in a module.

### Analogy
Shipping containers: `export` labels what leaves a file; `import` brings it into another file.

### Syntax & Example
```js
// Button.js
export function PrimaryButton() {}
export default function Button() {}

// App.js
import Button, { PrimaryButton } from './Button';
```

### Expected Output
Both `Button` (default) and `PrimaryButton` (named) are available in `App.js`.

### Common Mistakes
- Wrapping a `default` export in `{ }` or omitting `{ }` for a named export.

### Practice Exercise
Create a mental or scratch example exporting one default `Card` component and two named helpers (`CardHeader`, `CardBody`), and write the `import` statement to bring all three into `App.jsx`.

---

## 9. Promises, `async`/`await`, and the Fetch API

### Simple Explanation
Network requests take time. A `Promise` represents a future result (pending, fulfilled, or rejected). `async`/`await` lets you write asynchronous `fetch()` code that reads top-to-bottom, with `try/catch` for errors.

### Analogy
Ordering food and getting a buzzer (`Promise`). You keep doing other work until it buzzes (`await`), and handle the case where the kitchen is out of stock (`catch`).

### Syntax & Example
```js
async function loadUsers() {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const data = await response.json();
    console.log('Loaded users:', data.length);
  } catch (error) {
    console.error('Failed to load users:', error.message);
  }
}
```

### Expected Output
`Loaded users: 10` (when online and API responds `200 OK`).

### Common Mistakes
- Forgetting that `fetch()` only rejects on network errors—HTTP `404` or `500` responses do **not** throw unless you check `if (!response.ok)`.
- Forgetting `await` before `response.json()`.

### Practice Exercise
Write an `async` function `fetchPost(id)` that fetches `/posts/${id}`, checks `response.ok`, and returns the parsed JSON.
