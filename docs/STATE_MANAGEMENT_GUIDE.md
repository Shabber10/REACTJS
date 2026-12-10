# 🧠 State Management & Data Fetching Comparison Guide

React offers multiple ways to store and synchronize state. **Context API, Zustand, Redux Toolkit, and TanStack Query are not interchangeable tools**—each solves a specific problem.

---

## Comparison Matrix

| Tool | Primary Purpose | Best For | When NOT to Use |
|:---|:---|:---|:---|
| **`useState`** | Local component UI state | Inputs, toggles, modals, single-component counters | Deeply shared global state or server caching |
| **Lifting State Up** | Sharing state between siblings | 2–3 nearby components needing synchronized state | Deeply nested trees with many unrelated intermediates |
| **`useReducer`** | Complex local state transitions | Multi-field forms, shopping carts, state machines | Simple boolean toggles or server data |
| **Context API** | Dependency injection / ambient values | Theme, locale, current auth user, compound components | High-frequency updates (causes all consumers to re-render) |
| **Zustand** | Lightweight client global state | Shared UI filters, sidebar state, client-only stores | Server API caching, pagination, background refetching |
| **Redux Toolkit (RTK)** | Structured enterprise client state | Large teams needing strict patterns, DevTools time-travel, RTK Query | Small apps where `useState` or Zustand suffices |
| **TanStack Query** | Server state & cache synchronization | REST/GraphQL fetching, caching, invalidation, optimistic updates, pagination | Purely local UI state (theme, modal open/closed) |

---

## Decision Rule of Thumb

1. **Does the data live on a backend server/API?** → Use **TanStack Query** (or RTK Query).
2. **Is the state only used by one component or its direct children?** → Use **`useState` / `useReducer`** or lift state up.
3. **Is it low-frequency ambient configuration (theme, auth context)?** → Use **Context API**.
4. **Is it shared client UI state updated frequently across distant routes?** → Use **Zustand** (or **Redux Toolkit**).
