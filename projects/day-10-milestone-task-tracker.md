# 🎯 Day 10 Milestone Project: Personal Task & Habit Tracker

> **Difficulty:** Beginner → Intermediate | **Prerequisites:** Days 01–10 (Components, Props, `useState`, Events, Lists, Forms, `useEffect`, Custom Hooks)

Before moving into Context API, Performance, and Routing (Days 11+), combine everything from Phases 1 and 2 into one cohesive application.

---

## Objective
Build a **Personal Task & Habit Tracker** that lets users add tasks, filter by status (`All`, `Active`, `Completed`), mark tasks complete, delete tasks, and persist them in `localStorage` via a custom `useLocalStorage` hook.

---

## Progressive Build Milestones

| Milestone | Goal | Files / Focus | Acceptance Criteria |
|:---:|:---|:---|:---|
| **1** | **Static UI** | `App.jsx` | Renders header, input form, filter buttons, and 2 hardcoded tasks |
| **2** | **Split Components** | `TaskForm.jsx`, `TaskItem.jsx`, `FilterBar.jsx` | Each component has one clear responsibility |
| **3** | **Props & Callbacks** | `App.jsx` → children | Parent passes `tasks` and `onToggle` / `onDelete` callbacks |
| **4** | **State & Interactivity** | `useState` in `App.jsx` | Add, toggle, delete, and filter tasks immutably |
| **5** | **Form Validation** | `TaskForm.jsx` | Rejects blank titles and shows `role="alert"` message |
| **6** | **Persistence (`useEffect` + Custom Hook)** | `hooks/useLocalStorage.js` | Tasks survive a browser refresh |
| **7** | **Empty State & Polish** | `App.jsx` | Shows friendly empty message when 0 tasks match the active filter |

---

## Verification Checklist
- [ ] Blank submissions are blocked with an accessible error message.
- [ ] Filtering does **not** mutate or delete the underlying `tasks` array.
- [ ] Refreshing the page preserves all tasks in `localStorage`.
- [ ] Zero React `key` warnings or console errors in Browser DevTools.
