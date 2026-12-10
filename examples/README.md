# ⚡ Runnable React Examples

This directory contains **13 focused, runnable Vite + React applications** paired with the 31-day curriculum. Each example has its own `package.json`, `package-lock.json`, `vite.config.js`, and `README.md`.

## Version Compatibility Policy

All runnable apps in `examples/` and `capstone/DevPulse-Pro/` are pinned via `package-lock.json` and tested against **Node.js 22+ LTS** with the following stable versions:
- **React / React DOM:** `^18.3.1` (Lessons in `DAY-26` explicitly mark React 19-specific APIs such as `useActionState`, `useFormStatus`, and `useOptimistic`)
- **Vite:** `^6.0.0` (`@vitejs/plugin-react` `^4.3.4`)
- **React Router:** `^6.28.0` (`08-routing`, `DevPulse-Pro`)
- **Zustand:** `^5.0.0` (`09-state-management`, `DevPulse-Pro`)
- **TanStack Query:** `^5.62.0` (`10-api-integration`, `DevPulse-Pro`)
- **Vitest + RTL:** `vitest ^2.1.8`, `@testing-library/react ^16.1.0`, `@testing-library/user-event ^14.5.2` (`13-testing`, `DevPulse-Pro`)

## Examples Index

| # | Directory | Topic | Related Days |
|:---:|:---|:---|:---:|
| 01 | [01-jsx-and-components/](01-jsx-and-components/README.md) | JSX expressions & functional components | Days 03–04 |
| 02 | [02-props-and-composition/](02-props-and-composition/README.md) | Props, callbacks, and `children` | Day 04 |
| 03 | [03-state-and-events/](03-state-and-events/README.md) | `useState` and event handling | Days 06–07 |
| 04 | [04-lists-and-forms/](04-lists-and-forms/README.md) | Lists, `key` prop, controlled forms & validation | Days 05, 07 |
| 05 | [05-hooks/](05-hooks/README.md) | `useEffect` cleanup, `useRef`, `useReducer` | Days 08–09 |
| 06 | [06-context/](06-context/README.md) | `createContext` and custom consumer hook | Day 11 |
| 07 | [07-custom-hooks/](07-custom-hooks/README.md) | `useLocalStorage` and `useToggle` | Day 10 |
| 08 | [08-routing/](08-routing/README.md) | React Router v6+ `createBrowserRouter` & `Outlet` | Days 18–19 |
| 09 | [09-state-management/](09-state-management/README.md) | Zustand global store & atomic selectors | Day 21 |
| 10 | [10-api-integration/](10-api-integration/README.md) | TanStack Query `useQuery` & cache refresh | Day 22 |
| 11 | [11-performance/](11-performance/README.md) | `React.memo`, `useMemo`, and `useTransition` | Days 12–13 |
| 12 | [12-suspense-and-lazy-loading/](12-suspense-and-lazy-loading/README.md) | Real Vite chunk splitting with `React.lazy`, `Suspense` & `ErrorBoundary` | Day 14 |
| 13 | [13-testing/](13-testing/README.md) | Component & interaction tests with Vitest + RTL | Day 28 |

## How to Run Any Example

```bash
cd examples/01-jsx-and-components
npm install
npm run dev
```

For production build verification:

```bash
npm run build
```

For `13-testing`:

```bash
npm test
```
