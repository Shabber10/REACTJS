# ⚡ DevPulse Pro (Capstone Application)

**DevPulse Pro** is a developer analytics and Kanban task-management dashboard built with **React 18**, **TypeScript**, **Vite**, **React Router v6**, **Zustand**, **TanStack Query v5**, **Recharts**, **Vitest**, and **React Testing Library**.

> **Data Layer Note:** DevPulse Pro uses an isolated mock API service (`src/services/taskService.ts`) backed by `localStorage` so the app works offline out of the box. It does **not** implement real-time WebSocket synchronization; to connect a real backend later, replace the functions inside `src/services/taskService.ts`.

---

## Features Implemented
- **Dashboard (`/`):** KPI cards (Total, Completed, In Progress, High Priority), Sprint progress bar, Recharts status bar chart, and recent activity feed.
- **Kanban Board (`/board`):** 4 columns (`Backlog`, `In Progress`, `Review`, `Done`), validated task creation, inline editing, deletion, search & priority filtering, HTML5 drag-and-drop, and **keyboard-accessible** `◀` / `▶` move buttons.
- **Analytics (`/analytics`):** Weekly velocity area chart (Recharts) and workload-by-assignee breakdown.
- **Settings (`/settings`):** Persistent light/dark theme toggle (Zustand `persist`) and demo data reset.
- **Code-Splitting & Error Resilience:** Lazy-loaded route pages wrapped in `Suspense` and `RouteErrorBoundary`.

---

## Folder Structure

```text
capstone/DevPulse-Pro/
├── .env.example
├── eslint.config.js
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── src/
    ├── components/AppLayout.tsx
    ├── hooks/useTasks.ts
    ├── pages/
    │   ├── AnalyticsPage.tsx
    │   ├── BoardPage.tsx
    │   ├── BoardPage.test.tsx
    │   ├── DashboardPage.tsx
    │   ├── DashboardPage.test.tsx
    │   └── SettingsPage.tsx
    ├── services/
    │   ├── taskService.ts
    │   └── taskService.test.ts
    ├── store/useUiStore.ts
    ├── styles/app.css
    ├── types/task.ts
    ├── App.tsx
    ├── main.tsx
    └── setupTests.ts
```

---

## Setup & Commands

```bash
cd capstone/DevPulse-Pro
cp .env.example .env
npm install
npm run dev
```

### Verification Commands
```bash
npm run lint     # ESLint + TypeScript checks
npm test         # Vitest + React Testing Library
npm run build    # TypeScript (tsc -b) + Vite production build
```

---

## Deployment
Build the static production bundle with `npm run build` (`dist/`), then deploy `dist/` to **Vercel**, **Netlify**, **Cloudflare Pages**, or an **Nginx** static container (with SPA fallback to `index.html`).
