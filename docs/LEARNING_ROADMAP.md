# 🗺️ React JS Masterclass — Learning Roadmap

This roadmap organizes the 31-day curriculum into **6 progressive phases** so you always know what to learn first, what prerequisites apply, and how theory connects to hands-on practice.

---

## Before You Start

If you are new to modern JavaScript (ES6+), start with [JavaScript Prerequisites for React](JAVASCRIPT_PREREQUISITES.md). You do not need to memorize every JavaScript feature before exploring React, but understanding `const`/`let`, arrow functions, destructuring, `.map()`, `.filter()`, modules, and `async`/`await` will make every lesson much easier.

To track your daily study and spaced-repetition reviews, use [Progress Tracker](PROGRESS_TRACKER.md).

---

## Curriculum Overview

| Phase | Days | Focus | Target Level | Lessons |
|:---|:---:|:---|:---|:---:|
| **Phase 1: Foundations** | 01–05 | Web & React mental model, Vite tooling, JSX, components, props, conditional & list rendering | Beginner | 20 |
| **Phase 2: State & Core Hooks** | 06–10 | `useState`, events & controlled forms, `useEffect`, `useRef`/`useId`/`useReducer`, custom hooks | Beginner → Intermediate | 20 |
| **Phase 3: Architecture & Performance** | 11–17 | Context API, `memo`/`useMemo`/`useCallback`, concurrent features, `Suspense` & `lazy`, patterns, portals, validation | Intermediate | 28 |
| **Phase 4: Routing & App State** | 18–22 | React Router v6+, dynamic routes/loaders/actions, protected routes, Zustand & RTK, TanStack Query | Intermediate → Advanced | 21 |
| **Phase 5: Styling, APIs & React 19** | 23–27 | CSS Modules, Tailwind, themes, Framer Motion, Web APIs, React 19 Actions & Compiler, SSR/SSG/RSC/Next.js | Intermediate → Advanced | 20 |
| **Phase 6: Testing, DevOps & Capstone** | 28–31 | Vitest & React Testing Library, security & accessibility, Vite builds & CI/CD, DevPulse Pro capstone | Advanced | 18 |

---

## Detailed 31-Day Map

### Phase 1: React Fundamentals & Core Foundations (Days 01–05)
- **Day 01:** [Introduction to React and Modern Ecosystem](../DAY-01%20Introduction%20to%20React%20and%20Modern%20Ecosystem/1.%20What%20is%20React%20and%20Evolution%20%28React%200.3%20to%20React%2018%20and%20React%2019%29.md) — Why React exists, SPAs vs MPAs, declarative UI, Virtual DOM & Fiber overview.
- **Day 02:** [Modern React Tooling and Environment Setup](../DAY-02%20Modern%20React%20Tooling%20and%20Environment%20Setup/1.%20Creating%20Modern%20React%20Apps%20with%20Vite.md) — Vite project setup, folder structure, ESLint/Prettier/TS overview, React DevTools & `StrictMode`.
- **Day 03:** [JSX (JavaScript XML) In-Depth](../DAY-03%20JSX%20%28JavaScript%20XML%29%20In-Depth/1.%20JSX%20Fundamentals%2C%20Syntax%20Rules%2C%20and%20Transpilation.md) — JSX rules, expressions, attributes, `className`, styles, and Fragments.
- **Day 04:** [Components, Props, and Composition](../DAY-04%20Components%2C%20Props%2C%20and%20Composition/1.%20Functional%20Components%20vs%20Legacy%20Class%20Components.md) — Functional components, props, destructuring, callbacks, and `children`.
- **Day 05:** [Conditional Rendering and List Rendering](../DAY-05%20Conditional%20Rendering%20and%20List%20Rendering/1.%20Conditional%20Rendering%20Patterns%20%28if-else%2C%20ternary%2C%20logical%20AND%29.md) — Conditionals, returning `null`, `.map()`, and why `key` matters.

### Phase 2: State Management & Core Hooks (Days 06–10)
- **Day 06:** [State and the useState Hook](../DAY-06%20State%20and%20the%20useState%20Hook/1.%20Understanding%20Component%20State%20vs%20Props.md) — State vs props, immutability, object/array updates, functional updates.
- **Day 07:** [Event Handling and Synthetic Events](../DAY-07%20Event%20Handling%20and%20Synthetic%20Events/1.%20React%20SyntheticEvent%20System%20and%20Cross-Browser%20Wrapper.md) — Event handlers, arguments, controlled vs uncontrolled inputs.
- **Day 08:** [Side Effects and the useEffect Hook](../DAY-08%20Side%20Effects%20and%20the%20useEffect%20Hook/1.%20Understanding%20Component%20Lifecycle%20and%20Side%20Effects.md) — External synchronization, dependency arrays, cleanup, `AbortController`, avoiding loops.
- **Day 09:** [Advanced Built-in Hooks](../DAY-09%20Advanced%20Built-in%20Hooks%20%28useRef%2C%20useId%2C%20useReducer%29/1.%20The%20useRef%20Hook%20for%20DOM%20Access%20and%20Mutable%20Persistent%20State.md) — `useRef`, `forwardRef` / React 19 ref props, `useId`, `useReducer`.
- **Day 10:** [Custom Hooks and Logic Extraction](../DAY-10%20Custom%20Hooks%20and%20Logic%20Extraction/1.%20Rules%20of%20Hooks%20and%20Mental%20Model.md) — Rules of Hooks, `useToggle`, `useLocalStorage`, `useFetch`, hook composition.

### Phase 3: Context, Performance & Component Patterns (Days 11–17)
- **Day 11:** [Context API and Prop Drilling](../DAY-11%20Context%20API%20and%20Prop%20Drilling/1.%20The%20Problem%20of%20Prop%20Drilling%20in%20Deep%20Component%20Trees.md)
- **Day 12:** [Performance Optimization](../DAY-12%20Performance%20Optimization%20%28memo%2C%20useMemo%2C%20useCallback%29/1.%20Understanding%20React%20Re-render%20Triggers%20and%20Profiler.md)
- **Day 13:** [React 18 Concurrent Features](../DAY-13%20React%2018%20Concurrent%20Features/1.%20Understanding%20Concurrent%20React%20and%20Interruptible%20Rendering.md)
- **Day 14:** [Suspense, Error Boundaries, and Code-Splitting](../DAY-14%20Suspense%2C%20Error%20Boundaries%2C%20and%20Code-Splitting/1.%20Code-Splitting%20with%20React.lazy%20and%20Dynamic%20Imports.md)
- **Day 15:** [Advanced Component Patterns](../DAY-15%20Advanced%20Component%20Patterns/1.%20Compound%20Components%20Pattern.md)
- **Day 16:** [React Portals and Modal Dialogs](../DAY-16%20React%20Portals%20and%20Modal%20Dialogs/1.%20The%20React%20Portals%20API%20with%20ReactDOM.createPortal%28%29.md)
- **Day 17:** [Forms, Validation, and External Libraries](../DAY-17%20Forms%2C%20Validation%2C%20and%20External%20Libraries/1.%20Complex%20Multi-Step%20Form%20State%20Architectures.md)

### Phase 4: Routing & Application State (Days 18–22)
- **Day 18:** [Client-Side Routing with React Router v6+](../DAY-18%20Client-Side%20Routing%20with%20React%20Router%20v6%2B/1.%20Client-Side%20Routing%20Concepts%20and%20History%20API.md)
- **Day 19:** [Dynamic Routing, Loaders, and Actions](../DAY-19%20Dynamic%20Routing%2C%20Loaders%2C%20and%20Actions/1.%20Dynamic%20URL%20Parameters%20with%20useParams.md)
- **Day 20:** [Protected Routes, Authentication, and Navigation](../DAY-20%20Protected%20Routes%2C%20Authentication%2C%20and%20Navigation/1.%20Programmatic%20Navigation%20with%20useNavigate%20and%20Navigate.md)
- **Day 21:** [Global State Management (Zustand & Redux Toolkit)](../DAY-21%20Global%20State%20Management%20%28Zustand%20and%20Redux%20Toolkit%29/1.%20When%20to%20Use%20Global%20State%20Libraries%20vs%20Context.md)
- **Day 22:** [Server State and TanStack Query](../DAY-22%20Server%20State%20and%20React%20Query%20%28TanStack%20Query%29/1.%20Client%20State%20vs%20Server%20State%20Differentiation.md)

### Phase 5: Styling, Animations, Web APIs & React 19 (Days 23–27)
- **Day 23:** [Styling Solutions in React](../DAY-23%20Styling%20Solutions%20in%20React/1.%20CSS%20Modules%20for%20Scoped%20Component%20Styling.md)
- **Day 24:** [Animation and Micro-Interactions](../DAY-24%20Animation%20and%20Micro-Interactions/1.%20CSS%20Transitions%20and%20Keyframe%20Animations%20in%20React.md)
- **Day 25:** [Web APIs Integration in React](../DAY-25%20Web%20APIs%20Integration%20in%20React/1.%20Integrating%20ResizeObserver%20and%20IntersectionObserver%20in%20Hooks.md)
- **Day 26:** [React 19 Modern Features and Actions](../DAY-26%20React%2019%20Modern%20Features%20and%20Actions/1.%20React%2019%20Overview%20and%20Modern%20Compiler%20Concepts.md)
- **Day 27:** [Modern Full-Stack React and Next.js Architecture](../DAY-27%20Modern%20Full-Stack%20React%20and%20Next.js%20Architecture/1.%20Server-Side%20Rendering%20%28SSR%29%20vs%20Static%20Site%20Generation%20%28SSG%29%20vs%20CSR.md)

### Phase 6: Testing, Security, DevOps & Capstone (Days 28–31)
- **Day 28:** [Testing React Applications](../DAY-28%20Testing%20React%20Applications/1.%20Testing%20Pyramid%20and%20Philosophy%20%28React%20Testing%20Library%20and%20Vitest%29.md)
- **Day 29:** [Security, Accessibility (a11y), and Best Practices](../DAY-29%20Security%2C%20Accessibility%20%28a11y%29%2C%20and%20Best%20Practices/1.%20React%20Security%20and%20Cross-Site%20Scripting%20%28XSS%29%20Prevention.md)
- **Day 30:** [Deployment and DevOps for React](../DAY-30%20Deployment%20and%20DevOps%20for%20React/1.%20Building%20for%20Production%20with%20Vite.md)
- **Day 31:** [DevPulse Pro Capstone Documentation](../DAY-31%20Complete%20Real-World%20Project/1.%20Project%20Architecture%2C%20State%20Store%2C%20and%20Requirements.md)
