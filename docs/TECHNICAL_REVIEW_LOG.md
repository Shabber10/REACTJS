# 🔍 Technical Review Log (Phase 2)

This log records technical accuracy corrections, pedagogical improvements, metadata standardization, and Mermaid diagrams applied across the 127 lessons during Phase 2.

---

## 1. Global Enhancements (All 127 Lessons)

- **Difficulty & Estimated Time Metadata:** Added `> **Difficulty:** Beginner | Intermediate | Advanced | **Estimated Time:** ...` directly beneath the lesson H1 heading across all **127** lesson files (`Days 01–07` = Beginner, `Days 08–22` = Intermediate, `Days 23–31` = Advanced).
- **Revision Checklists:** Appended `## 14. Revision Checklist` with 4 self-verification checkboxes to all **127** lesson files.

---

## 2. Specific Technical Accuracy & Pedagogical Corrections

| Lesson File | Issue Found | Correction Applied |
|:---|:---|:---|
| `DAY-01/.../1. What is React and Evolution...md` | 1) Immediate jump into Fiber/Compiler without beginner analogy. 2) Claimed concurrent rendering prepares renders "in the background". 3) Claimed React Compiler "eliminates manual memoization". | Added a plain-English Beginner Mental Model note; clarified JS is single-threaded and concurrent rendering yields on the main thread; clarified React Compiler is an opt-in build-time plugin. |
| `DAY-01/.../4. React Virtual DOM, Fiber Architecture...md` | Needed clearer distinction between React Render/Commit and Browser Layout/Paint, plus a beginner note. | Added beginner mental model note and a Mermaid flowchart separating React Render, React Commit (`useLayoutEffect`), Browser Layout & Paint, and `useEffect`. |
| `DAY-04/.../4. Component Composition and the children Prop.md` | Visual diagram was ASCII-only. | Added a Mermaid component tree / props flow diagram. |
| `DAY-06/.../2. The useState Hook Fundamentals and Signatures.md` | Visual diagram was ASCII-only. | Added a Mermaid state update -> re-render cycle diagram. |
| `DAY-08/.../1. Understanding Component Lifecycle and Side Effects.md` | Needed explicit warning against using `useEffect` for derived state or event handling. | Clarified `useEffect` is for synchronizing with external systems; added a Mermaid render/commit/paint/effect lifecycle diagram. |
| `DAY-11/.../2. Creating and Consuming Context...md` | Needed React 19 `<Context value={...}>` note and visual diagram. | Added React 19 shorthand note and a Mermaid Context data flow diagram. |
| `DAY-12/.../1. Understanding React Re-render Triggers and Profiler.md` | Needed stronger guidance against premature memoization. | Explicitly advised measuring with Profiler first and not wrapping every component/function in `useMemo`/`useCallback` by default. |
| `DAY-13/.../1. Understanding Concurrent React and Interruptible Rendering.md` | 1) Described concurrent rendering as running "in the background". 2) `ConcurrentArchitectureDemo.jsx` used synchronous `setActiveTab` instead of `useTransition`. | Clarified single-threaded interruptible main-thread scheduling; updated `ConcurrentArchitectureDemo.jsx` to actually use `useTransition` and display `isPending`. |
| `DAY-13/.../3. Transitions and Non-Urgent Updates with useTransition.md` | Described `useTransition` as preparing results "in the background". | Updated wording to describe interruptible main-thread transition scheduling. |
| `DAY-14/.../1. Code-Splitting with React.lazy and Dynamic Imports.md` | Simulated `React.lazy` with `setTimeout` Promise without distinguishing it from real bundler chunking. | Clearly labeled the `setTimeout` Promise as a fallback-UI simulation, added a real separate-file `lazy(() => import('./HeavyAnalytics'))` example, and added a Mermaid diagram. |
| `DAY-18/.../2. Installing React Router and createBrowserRouter Setup.md` | Visual diagram was ASCII-only. | Added a Mermaid router navigation diagram. |
| `DAY-22/.../2. QueryClient, QueryProvider, and useQuery Hook.md` | Visual diagram was ASCII-only. | Added a Mermaid TanStack Query cache lifecycle diagram. |
| `DAY-26/.../1. React 19 Overview and Modern Compiler Concepts.md` | Claimed "Death of Manual Memoization" and implied React Compiler is automatic with React 19. | Clarified `babel-plugin-react-compiler` is an opt-in build-time plugin requiring toolchain setup, with bailout cases where manual memoization still applies. |
| `DAY-27/.../2. React Server Components (RSC) Architecture...md` | Did not state that RSCs cannot run natively in a plain Vite SPA. | Added explicit note that RSCs require a compatible framework/bundler (e.g., Next.js App Router) and added a Mermaid server/client boundary diagram. |
| `DAY-31/.../1. Project Architecture, State Store, and Requirements.md` | Visual diagram was ASCII-only. | Added a Mermaid DevPulse Pro architecture diagram. |
