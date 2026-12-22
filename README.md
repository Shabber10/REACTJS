<div align="center">
  <h1>⚛️ Comprehensive React JS Masterclass</h1>
  <p><strong>A structured, 31-day React 18 &amp; React 19 curriculum taking learners from JavaScript prerequisites and React fundamentals to hooks, routing, state management, testing, and deployment.</strong></p>

  [![React Version](https://img.shields.io/badge/React-18%20%7C%2019-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev/)
  [![Vite](https://img.shields.io/badge/Vite-5.x%20%7C%206.x-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
  [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)
  [![Version 2.0](https://img.shields.io/badge/Version-2.0-success?style=flat-square)](docs/V2_FINAL_REPORT.md)
</div>

<br>

Welcome to the **Comprehensive React JS Masterclass**! This repository is structured into **31 learning days**, **127 Markdown lessons**, **6 progressive phases**, and **17 modular assessment files**.

> [!IMPORTANT]
> **New to Programming or JavaScript? Start Here!**
> React is a JavaScript library—learning React without JavaScript fundamentals (arrow functions, `map`/`filter`/`reduce`, destructuring, spread/rest, `import`/`export`, `async`/`await`, objects & arrays) leads to copying code without understanding it.
>
> - **Step 1 — Prerequisite:** [**JavaScript Masterclass (`Shabber10/JAVASCRIPT`)**](https://github.com/Shabber10/JAVASCRIPT) — Learn JavaScript fundamentals from zero to confident before starting React.
> - **Step 2 — Main Course:** **React JS Masterclass (`Shabber10/REACTJS`)** — Learn React from fundamentals to production applications.
>
> *If you don't know JavaScript yet, start with our [JavaScript Masterclass](https://github.com/Shabber10/JAVASCRIPT). If you already know JavaScript, take the [6-question JavaScript Readiness Check](docs/JAVASCRIPT_PREREQUISITES.md) first—if you score below 5/6, pause and complete Phases 1–4 of the JavaScript Masterclass before starting Day 01, because skipping these fundamentals is the #1 reason React beginners get stuck.*

> **Repository Status (Version 2.0):**  
> - **Curriculum & Assessments (127 lessons, 17 tests):** Documented, audited, and upgraded (Difficulty/Time metadata, Revision Checklists, Mermaid diagrams, collapsible test answers; see [docs/TECHNICAL_REVIEW_LOG.md](docs/TECHNICAL_REVIEW_LOG.md)).  
> - **Documentation & Guides:** Implemented (`LEARNING_ROADMAP.md`, `JAVASCRIPT_PREREQUISITES.md`, `STATE_MANAGEMENT_GUIDE.md`, `TYPESCRIPT_WITH_REACT.md`, `ACCESSIBILITY_GUIDE.md`, `PRODUCTION_FRONTEND_GUIDE.md`, `PROGRESS_TRACKER.md`, `CONTRIBUTING.md`, `CHANGELOG.md`).  
> - **Runnable Examples (`examples/`):** Implemented & build-verified (13 Vite + React apps, including real `React.lazy` chunk splitting and Vitest + RTL tests; see [examples/README.md](examples/README.md)).  
> - **Coding Exercises & Projects (`exercises/`, `projects/`):** Implemented (30 beginner/intermediate/advanced challenges with separated solutions; see [exercises/README.md](exercises/README.md) and [projects/README.md](projects/README.md)).  
> - **Testing & CI (`Tests/`, `scripts/`, `.github/workflows/`):** Implemented (Markdown, link, and example validators + GitHub Actions CI; see [Tests/README.md](Tests/README.md)).  
> - **DevPulse Pro Capstone (`capstone/DevPulse-Pro/`):** Implemented, linted, Vitest-tested (4/4 passing), and TypeScript/Vite build-verified locally using an isolated `localStorage` mock API; see [capstone/DevPulse-Pro/README.md](capstone/DevPulse-Pro/README.md). *(Not yet deployed to a live URL.)*

---

<!-- DEMO_START -->
## 🎬 Demo

![Demo](assets/demo.gif)

> [Watch HD Video (MP4)](assets/demo.mp4)
<!-- DEMO_END -->

## 🎯 Learning Goals & Technology Coverage

- **Core React (18 & 19):** JSX, components, props, state, events, hooks (`useState`, `useEffect`, `useRef`, `useReducer`, `useId`), custom hooks, Context API, concurrent features, `Suspense`, and React 19 Actions.
- **Ecosystem:** Vite, React Router v6+, Zustand, Redux Toolkit, TanStack Query v5, React Hook Form + Zod, CSS Modules, Tailwind CSS, Framer Motion, Vitest, and React Testing Library.
- **Estimated Total Study Time:** **~45–60 hours total** (~1.5–2 hours per day across 31 days, including lessons, runnable examples, 30 exercises, and the DevPulse Pro capstone).
- **Difficulty Levels:**
  - **Beginner (Days 01–07):** Prerequisites, JSX, components, props, conditionals, lists, `useState`, events.
  - **Intermediate (Days 08–22):** Effects, refs, custom hooks, Context, performance, concurrent features, `Suspense`, patterns, portals, forms, routing, global & server state.
  - **Advanced (Days 23–31):** Styling systems, animations, Web APIs, React 19, Next.js/RSC concepts, testing, security, accessibility, deployment, and capstone architecture.

---

## 🚀 Beginner-First Learning Philosophy & Study Method

> **Our Rule:** *We introduce one concept at a time. Every example starts with the simplest understandable implementation. Advanced syntax and professional patterns are introduced only after the learner understands the fundamentals.* (See [Beginner Code Audit](docs/BEGINNER_CODE_AUDIT.md) and [Beginner Code Review Checklist](docs/BEGINNER_CODE_REVIEW_CHECKLIST.md).)

Follow this recommended study loop for every topic:
**`Read → Predict → Type & Run → Modify → Debug → Practice → Build`**

1. **Check your environment:** Follow the **[Environment Setup Guide (SETUP.md)](SETUP.md)** to install Node.js LTS and configure VS Code + React DevTools.
2. **Pass the JavaScript Readiness Check (Recommended Entry Gate):** Complete the 6-question self-assessment in **[JavaScript Prerequisites (docs/JAVASCRIPT_PREREQUISITES.md)](docs/JAVASCRIPT_PREREQUISITES.md)** before starting Day 01.
3. **Learn how to think & debug in React:** Keep **[How to Think Before Writing React Code](docs/HOW_TO_THINK_IN_REACT.md)** and **[React Debugging for Beginners](docs/REACT_DEBUGGING_FOR_BEGINNERS.md)** open while coding.
4. **Follow the roadmap & milestone:** Use **[Learning Roadmap (docs/LEARNING_ROADMAP.md)](docs/LEARNING_ROADMAP.md)**, complete the **[Day 10 Milestone Project](projects/day-10-milestone-task-tracker.md)** after Phase 2, and track your study in **[Progress Tracker (docs/PROGRESS_TRACKER.md)](docs/PROGRESS_TRACKER.md)**.
5. **Core Engineering Guides:** Read **[State Management Comparison](docs/STATE_MANAGEMENT_GUIDE.md)**, **[TypeScript with React](docs/TYPESCRIPT_WITH_REACT.md)**, **[Accessibility Guide](docs/ACCESSIBILITY_GUIDE.md)**, and **[Real-World Frontend Guide](docs/PRODUCTION_FRONTEND_GUIDE.md)**.
6. **Navigate lessons, examples, exercises & tests:** Each lesson includes `[Previous Lesson]` and `[Next Lesson]` links; pair theory with **[examples/](examples/README.md)**, **[exercises/](exercises/README.md)**, **[projects/](projects/README.md)**, and **[Tests/](Tests/README.md)**.

---

## 📚 31-Day Curriculum (6 Phases)

### Phase 1: React Fundamentals and Core Foundations (Days 01–05)
| Day | Topic | Lessons | Start Here |
|:---:|:---|:---:|:---|
| **01** | Introduction to React and Modern Ecosystem | 4 | [1. What is React and Evolution (React 0.3 to React 18 and React 19).md](DAY-01%20Introduction%20to%20React%20and%20Modern%20Ecosystem/1.%20What%20is%20React%20and%20Evolution%20%28React%200.3%20to%20React%2018%20and%20React%2019%29.md) |
| **02** | Modern React Tooling and Environment Setup | 4 | [1. Creating Modern React Apps with Vite.md](DAY-02%20Modern%20React%20Tooling%20and%20Environment%20Setup/1.%20Creating%20Modern%20React%20Apps%20with%20Vite.md) |
| **03** | JSX (JavaScript XML) In-Depth | 4 | [1. JSX Fundamentals, Syntax Rules, and Transpilation.md](DAY-03%20JSX%20%28JavaScript%20XML%29%20In-Depth/1.%20JSX%20Fundamentals%2C%20Syntax%20Rules%2C%20and%20Transpilation.md) |
| **04** | Components, Props, and Composition | 4 | [1. Functional Components vs Legacy Class Components.md](DAY-04%20Components%2C%20Props%2C%20and%20Composition/1.%20Functional%20Components%20vs%20Legacy%20Class%20Components.md) |
| **05** | Conditional Rendering and List Rendering | 4 | [1. Conditional Rendering Patterns (if-else, ternary, logical AND).md](DAY-05%20Conditional%20Rendering%20and%20List%20Rendering/1.%20Conditional%20Rendering%20Patterns%20%28if-else%2C%20ternary%2C%20logical%20AND%29.md) |

### Phase 2: State Management and Core Hooks (Days 06–10)
| Day | Topic | Lessons | Start Here |
|:---:|:---|:---:|:---|
| **06** | State and the useState Hook | 4 | [1. Understanding Component State vs Props.md](DAY-06%20State%20and%20the%20useState%20Hook/1.%20Understanding%20Component%20State%20vs%20Props.md) |
| **07** | Event Handling and Synthetic Events | 4 | [1. React SyntheticEvent System and Cross-Browser Wrapper.md](DAY-07%20Event%20Handling%20and%20Synthetic%20Events/1.%20React%20SyntheticEvent%20System%20and%20Cross-Browser%20Wrapper.md) |
| **08** | Side Effects and the useEffect Hook | 4 | [1. Understanding Component Lifecycle and Side Effects.md](DAY-08%20Side%20Effects%20and%20the%20useEffect%20Hook/1.%20Understanding%20Component%20Lifecycle%20and%20Side%20Effects.md) |
| **09** | Advanced Built-in Hooks (useRef, useId, useReducer) | 4 | [1. The useRef Hook for DOM Access and Mutable Persistent State.md](DAY-09%20Advanced%20Built-in%20Hooks%20%28useRef%2C%20useId%2C%20useReducer%29/1.%20The%20useRef%20Hook%20for%20DOM%20Access%20and%20Mutable%20Persistent%20State.md) |
| **10** | Custom Hooks and Logic Extraction | 4 | [1. Rules of Hooks and Mental Model.md](DAY-10%20Custom%20Hooks%20and%20Logic%20Extraction/1.%20Rules%20of%20Hooks%20and%20Mental%20Model.md) |

### Phase 3: Context API, Performance, and Advanced Patterns (Days 11–17)
| Day | Topic | Lessons | Start Here |
|:---:|:---|:---:|:---|
| **11** | Context API and Prop Drilling | 4 | [1. The Problem of Prop Drilling in Deep Component Trees.md](DAY-11%20Context%20API%20and%20Prop%20Drilling/1.%20The%20Problem%20of%20Prop%20Drilling%20in%20Deep%20Component%20Trees.md) |
| **12** | Performance Optimization (memo, useMemo, useCallback) | 4 | [1. Understanding React Re-render Triggers and Profiler.md](DAY-12%20Performance%20Optimization%20%28memo%2C%20useMemo%2C%20useCallback%29/1.%20Understanding%20React%20Re-render%20Triggers%20and%20Profiler.md) |
| **13** | React 18 Concurrent Features | 4 | [1. Understanding Concurrent React and Interruptible Rendering.md](DAY-13%20React%2018%20Concurrent%20Features/1.%20Understanding%20Concurrent%20React%20and%20Interruptible%20Rendering.md) |
| **14** | Suspense, Error Boundaries, and Code-Splitting | 4 | [1. Code-Splitting with React.lazy and Dynamic Imports.md](DAY-14%20Suspense%2C%20Error%20Boundaries%2C%20and%20Code-Splitting/1.%20Code-Splitting%20with%20React.lazy%20and%20Dynamic%20Imports.md) |
| **15** | Advanced Component Patterns | 4 | [1. Compound Components Pattern.md](DAY-15%20Advanced%20Component%20Patterns/1.%20Compound%20Components%20Pattern.md) |
| **16** | React Portals and Modal Dialogs | 4 | [1. The React Portals API with ReactDOM.createPortal().md](DAY-16%20React%20Portals%20and%20Modal%20Dialogs/1.%20The%20React%20Portals%20API%20with%20ReactDOM.createPortal%28%29.md) |
| **17** | Forms, Validation, and External Libraries | 4 | [1. Complex Multi-Step Form State Architectures.md](DAY-17%20Forms%2C%20Validation%2C%20and%20External%20Libraries/1.%20Complex%20Multi-Step%20Form%20State%20Architectures.md) |

### Phase 4: Client-Side Routing and Application Architecture (Days 18–22)
| Day | Topic | Lessons | Start Here |
|:---:|:---|:---:|:---|
| **18** | Client-Side Routing with React Router v6+ | 4 | [1. Client-Side Routing Concepts and History API.md](DAY-18%20Client-Side%20Routing%20with%20React%20Router%20v6%2B/1.%20Client-Side%20Routing%20Concepts%20and%20History%20API.md) |
| **19** | Dynamic Routing, Loaders, and Actions | 5 | [1. Dynamic URL Parameters with useParams.md](DAY-19%20Dynamic%20Routing%2C%20Loaders%2C%20and%20Actions/1.%20Dynamic%20URL%20Parameters%20with%20useParams.md) |
| **20** | Protected Routes, Authentication, and Navigation | 4 | [1. Programmatic Navigation with useNavigate and Navigate.md](DAY-20%20Protected%20Routes%2C%20Authentication%2C%20and%20Navigation/1.%20Programmatic%20Navigation%20with%20useNavigate%20and%20Navigate.md) |
| **21** | Global State Management (Zustand and Redux Toolkit) | 4 | [1. When to Use Global State Libraries vs Context.md](DAY-21%20Global%20State%20Management%20%28Zustand%20and%20Redux%20Toolkit%29/1.%20When%20to%20Use%20Global%20State%20Libraries%20vs%20Context.md) |
| **22** | Server State and React Query (TanStack Query) | 4 | [1. Client State vs Server State Differentiation.md](DAY-22%20Server%20State%20and%20React%20Query%20%28TanStack%20Query%29/1.%20Client%20State%20vs%20Server%20State%20Differentiation.md) |

### Phase 5: Styling, Animations, and React 19 Architecture (Days 23–27)
| Day | Topic | Lessons | Start Here |
|:---:|:---|:---:|:---|
| **23** | Styling Solutions in React | 4 | [1. CSS Modules for Scoped Component Styling.md](DAY-23%20Styling%20Solutions%20in%20React/1.%20CSS%20Modules%20for%20Scoped%20Component%20Styling.md) |
| **24** | Animation and Micro-Interactions | 4 | [1. CSS Transitions and Keyframe Animations in React.md](DAY-24%20Animation%20and%20Micro-Interactions/1.%20CSS%20Transitions%20and%20Keyframe%20Animations%20in%20React.md) |
| **25** | Web APIs Integration in React | 4 | [1. Integrating ResizeObserver and IntersectionObserver in Hooks.md](DAY-25%20Web%20APIs%20Integration%20in%20React/1.%20Integrating%20ResizeObserver%20and%20IntersectionObserver%20in%20Hooks.md) |
| **26** | React 19 Modern Features and Actions | 4 | [1. React 19 Overview and Modern Compiler Concepts.md](DAY-26%20React%2019%20Modern%20Features%20and%20Actions/1.%20React%2019%20Overview%20and%20Modern%20Compiler%20Concepts.md) |
| **27** | Modern Full-Stack React and Next.js Architecture | 4 | [1. Server-Side Rendering (SSR) vs Static Site Generation (SSG) vs CSR.md](DAY-27%20Modern%20Full-Stack%20React%20and%20Next.js%20Architecture/1.%20Server-Side%20Rendering%20%28SSR%29%20vs%20Static%20Site%20Generation%20%28SSG%29%20vs%20CSR.md) |

### Phase 6: Testing, Production DevOps, and Capstone Project (Days 28–31)
| Day | Topic | Lessons | Start Here |
|:---:|:---|:---:|:---|
| **28** | Testing React Applications | 4 | [1. Testing Pyramid and Philosophy (React Testing Library and Vitest).md](DAY-28%20Testing%20React%20Applications/1.%20Testing%20Pyramid%20and%20Philosophy%20%28React%20Testing%20Library%20and%20Vitest%29.md) |
| **29** | Security, Accessibility (a11y), and Best Practices | 4 | [1. React Security and Cross-Site Scripting (XSS) Prevention.md](DAY-29%20Security%2C%20Accessibility%20%28a11y%29%2C%20and%20Best%20Practices/1.%20React%20Security%20and%20Cross-Site%20Scripting%20%28XSS%29%20Prevention.md) |
| **30** | Deployment and DevOps for React | 4 | [1. Building for Production with Vite.md](DAY-30%20Deployment%20and%20DevOps%20for%20React/1.%20Building%20for%20Production%20with%20Vite.md) |
| **31** | Complete Real-World Project: DevPulse Pro | 6 | [1. Project Architecture, State Store, and Requirements.md](DAY-31%20Complete%20Real-World%20Project/1.%20Project%20Architecture%2C%20State%20Store%2C%20and%20Requirements.md) |

---

## 🏆 Capstone Project: DevPulse Pro

On **Day 31**, the curriculum pairs with **[DevPulse Pro](capstone/DevPulse-Pro/README.md)**, a runnable React 18 + TypeScript + Vite developer analytics and Kanban dashboard using React Router v6, Zustand, TanStack Query v5, Recharts, ESLint, and Vitest + React Testing Library.

- **Architecture Docs:** [DAY-31 Complete Real-World Project](DAY-31%20Complete%20Real-World%20Project/1.%20Project%20Architecture%2C%20State%20Store%2C%20and%20Requirements.md)
- **Runnable App:** [capstone/DevPulse-Pro/](capstone/DevPulse-Pro/README.md) (mock `localStorage` API service; linted, tested, and build-verified locally)

---

## 📝 Modular Assessments (`Tests/`)

17 assessment files are available in **[Tests/](Tests/)**:

| # | Assessment Module | Link |
|:---:|:---|:---|
| **01** | React Fundamentals & JSX Architecture | [1. React Fundamentals and JSX Architecture Questions.md](Tests/1.%20React%20Fundamentals%20and%20JSX%20Architecture%20Questions.md) |
| **02** | Components, Props, and Immutability | [2. Components, Props, and Immutability Questions.md](Tests/2.%20Components%2C%20Props%2C%20and%20Immutability%20Questions.md) |
| **03** | State Management and the useState Hook | [3. State Management and the useState Hook Questions.md](Tests/3.%20State%20Management%20and%20the%20useState%20Hook%20Questions.md) |
| **04** | Event Handling, Forms, and User Interactions | [4. Event Handling, Forms, and User Interactions Questions.md](Tests/4.%20Event%20Handling%2C%20Forms%2C%20and%20User%20Interactions%20Questions.md) |
| **05** | Lifecycle, Side Effects, and useEffect | [5. Lifecycle, Side Effects, and useEffect Questions.md](Tests/5.%20Lifecycle%2C%20Side%20Effects%2C%20and%20useEffect%20Questions.md) |
| **06** | Advanced Hooks (useRef, useReducer) | [6. Advanced Hooks (useRef, useReducer) Questions.md](Tests/6.%20Advanced%20Hooks%20%28useRef%2C%20useReducer%29%20Questions.md) |
| **07** | Custom Hooks Architecture and Reusability | [7. Custom Hooks Architecture and Reusability Questions.md](Tests/7.%20Custom%20Hooks%20Architecture%20and%20Reusability%20Questions.md) |
| **08** | Context API and State Colocation | [8. Context API and State Colocation Questions.md](Tests/8.%20Context%20API%20and%20State%20Colocation%20Questions.md) |
| **09** | Performance Optimization (React.memo, useMemo, useCallback) | [9. Performance Optimization (React.memo, useMemo, useCallback) Questions.md](Tests/9.%20Performance%20Optimization%20%28React.memo%2C%20useMemo%2C%20useCallback%29%20Questions.md) |
| **10** | React 18 Concurrent Features and Suspense | [10. React 18 Concurrent Features and Suspense Questions.md](Tests/10.%20React%2018%20Concurrent%20Features%20and%20Suspense%20Questions.md) |
| **11** | Advanced Component Patterns (HOCs, Render Props, Compound Components) | [11. Advanced Component Patterns (HOCs, Render Props, Compound Components) Questions.md](Tests/11.%20Advanced%20Component%20Patterns%20%28HOCs%2C%20Render%20Props%2C%20Compound%20Components%29%20Questions.md) |
| **12** | React Router v6 Routing, Loaders, and Actions | [12. React Router v6 Routing, Loaders, and Actions Questions.md](Tests/12.%20React%20Router%20v6%20Routing%2C%20Loaders%2C%20and%20Actions%20Questions.md) |
| **13** | Global State Architecture (Zustand and Redux Toolkit) | [13. Global State Architecture (Zustand and Redux Toolkit) Questions.md](Tests/13.%20Global%20State%20Architecture%20%28Zustand%20and%20Redux%20Toolkit%29%20Questions.md) |
| **14** | Server State and Cache Management (TanStack Query) | [14. Server State and Cache Management (TanStack Query) Questions.md](Tests/14.%20Server%20State%20and%20Cache%20Management%20%28TanStack%20Query%29%20Questions.md) |
| **15** | Modern Styling, CSS Modules, and Tailwind CSS | [15. Modern Styling, CSS Modules, and Tailwind CSS Questions.md](Tests/15.%20Modern%20Styling%2C%20CSS%20Modules%2C%20and%20Tailwind%20CSS%20Questions.md) |
| **16** | React 19 Innovations, Server Components, and Actions | [16. React 19 Innovations, Server Components, and Actions Questions.md](Tests/16.%20React%2019%20Innovations%2C%20Server%20Components%2C%20and%20Actions%20Questions.md) |
| **17** | Automated Testing (Vitest, RTL) and Production Architecture | [17. Automated Testing (Vitest, RTL) and Production Architecture Questions.md](Tests/17.%20Automated%20Testing%20%28Vitest%2C%20RTL%29%20and%20Production%20Architecture%20Questions.md) |

---

## 🤝 Contributing, Changelog & License

- **Contributing:** Read [CONTRIBUTING.md](CONTRIBUTING.md) before submitting PRs or issue reports.
- **Changelog:** Track V2.0 progress in [CHANGELOG.md](CHANGELOG.md).
- **V2.0 Audit:** View the baseline technical & structural audit in [docs/V2_IMPLEMENTATION_AUDIT.md](docs/V2_IMPLEMENTATION_AUDIT.md).
- **License:** Distributed under the **MIT License** — see [LICENSE](LICENSE).
