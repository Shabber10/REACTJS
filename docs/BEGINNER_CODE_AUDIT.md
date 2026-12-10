# 🔍 Beginner-First Code & Curriculum Prerequisite Audit

**Audit Date:** 2026-12-10  
**Scope:** All **127** lessons (`DAY-01`–`DAY-31`), **13** runnable examples (`examples/`), and **30** exercises (`exercises/`).

---

## 1. Strict Concept-Prerequisite Order

| Concept | First Taught | Must NOT Appear Before |
|:---|:---:|:---|
| Basic components & static JSX | Day 01–03 | — |
| JavaScript expressions `{}` & inline styles | Day 03 | Day 03 |
| Props & event handler callbacks | Day 04 | Day 04 |
| Conditional rendering (`? :`, `&&`, `null`) & `.map()` / `key` | Day 05 | Day 05 |
| `useState` & simple state updates | Day 06 | Day 06 |
| `useEffect` & external synchronization | Day 08 | Day 08 |
| `useRef`, `useId`, `useReducer` | Day 09 | Day 09 |
| Custom hooks | Day 10 | Day 10 |
| Context API | Day 11 | Day 11 |
| `React.memo`, `useMemo`, `useCallback` | Day 12 | Day 12 |

---

## 2. Premature Concept Usage Findings & Fixes

### Lessons (11 Flagged out of 127 Inspected)

| Day & Lesson | Concepts Used Early | Severity | Fix Applied | Status |
|:---|:---|:---:|:---|:---|
| `DAY-01/1. What is React and Evolution...md` | `useState`, `onClick`, ternary `? :`, `React.version`, inline `style={{}}`, arrow functions | **Critical** | Replaced counter demo with progressive Step 1–6 beginner component (`Hello, React!` → multi-element `div` → external CSS → static profile exercise), plus `Concepts Used` section. | Fixed |
| `DAY-01/3. Declarative vs Imperative UI Programming.md` | `useState`, `onClick`, `.map()`, ternary `? :` | **High** | Simplified primary example to pure static declarative vs imperative comparison without `useState`, `onClick`, or `.map()`. | Fixed |
| `DAY-01/4. React Virtual DOM, Fiber Architecture...md` | `useState`, `onClick`, `.map()` | **High** | Marked interactive VDOM demo as an optional preview and added a pure static JSX element object comparison first. | Fixed |
| `DAY-02/4. React Developer Tools Extension and StrictMode.md` | `useState`, `useEffect`, `useRef` | **High** | Replaced `useEffect`/`useRef` timer with a simple static component tree for inspecting Components in React DevTools. | Fixed |
| `DAY-03/2. Embedding Expressions, Objects, and Logic in JSX.md` | `.map()`, ternary `? :` | **Medium** | Replaced `.map()` and ternary in the primary example with direct variables, arithmetic, and string expressions (deferring `.map()`/ternary to Day 05). | Fixed |
| `DAY-03/3. JSX Attributes, ClassName, and Inline Styles.md` | ternary `? :` | **Medium** | Removed ternary from primary JSX attribute example (replaced with static `className` and `style` object). | Fixed |
| `DAY-03/4. React.Fragment and Short Syntax.md` | `.map()` | **Medium** | Replaced `.map()` table rows with explicit static `<tr>` Fragment rows. | Fixed |
| `DAY-04/1. Functional Components vs Legacy Class Components.md` | `useState`, `useEffect` | **High** | Replaced `useState`/`useEffect` timer with a pure props-only `Greeting` component comparison. | Fixed |
| `DAY-05/2. Preventing Component Rendering (returning null).md` | `useEffect` | **Medium** | Removed `useEffect` auto-dismiss timer from `FlashMessage` so the example focuses purely on `if (!message) return null`. | Fixed |
| `DAY-10/2. Creating Your First Custom Hook...md` | `useCallback` / `useMemo` | **Low** | Simplified custom hook example to use only `useState` and `useEffect`. | Fixed |
| `DAY-11/3. Building Modular Context Providers...md` | `useMemo` | **Low** | Removed premature `useMemo` from beginner Context provider example and linked Day 12 for memoization optimization. | Fixed |

### Examples & Exercises Audited

| Item | Premature Concept | Fix Applied | Status |
|:---|:---|:---|:---|
| `examples/01-jsx-and-components/src/App.jsx` | Used `.map()` before Day 05 | Replaced `.map()` with three explicit `<TopicCard />` JSX elements and updated `npm run build` verification. | Fixed & Built |
| `exercises/beginner/08-theme-switcher.md` & solution | Used `useEffect` (`localStorage` sync) in a Beginner exercise | Simplified to pure `useState` theme toggle so it requires zero Day 08 concepts; noted `localStorage` persistence as a Day 08+ bonus. | Fixed |
