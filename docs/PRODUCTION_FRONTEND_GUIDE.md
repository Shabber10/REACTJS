# 🌐 Real-World Frontend Engineering Guide

This guide covers the practical production skills that bridge React tutorials and professional frontend engineering.

---

## 1. Responsive Web Design & Modern CSS

- **Mobile-First Breakpoints:** Write base styles for small screens, then layer `@media (min-width: 768px)` / Tailwind `md:` and `lg:` rules.
- **Flexbox (`display: flex`):** Ideal for 1D rows/columns (navbars, button groups, card headers).
- **CSS Grid (`display: grid`):** Ideal for 2D layouts (dashboards, responsive card grids with `grid-template-columns: repeat(auto-fit, minmax(260px, 1fr))`).
- **Styling Systems:**
  - **CSS Modules (`.module.css`):** Zero-runtime scoped styles built into Vite.
  - **Tailwind CSS:** Rapid utility-first styling with consistent spacing/color tokens.
  - **Design Tokens:** Store colors, radii, and spacing in CSS custom properties (`--color-surface`, `--color-text`) so light/dark theming is effortless.

---

## 2. The Four UI States (Every Data-Driven View)

Every component fetching or mutating data should explicitly handle:
1. **Loading State:** Skeletons or spinners (`aria-busy="true"`).
2. **Empty State:** Clear message + primary call-to-action when `items.length === 0`.
3. **Error State:** Friendly fallback with a Retry button (never swallow errors silently).
4. **Success State:** The rendered data.

---

## 3. API Integration, Pagination, Search & File Uploads

- **Always check `response.ok`** when using `fetch()`—HTTP `404`/`500` responses do not reject automatically.
- **Cancel stale requests** with `AbortController` in `useEffect`, or use **TanStack Query** for caching, deduplication, and retries.
- **File Uploads:** Use `<input type="file">`, validate file size/MIME type on both client and server, and send `FormData` (do not set `Content-Type: multipart/form-data` manually when using `fetch`—let the browser set the boundary).

---

## 4. Environment Variables & Secrets

- In Vite, only variables prefixed with `VITE_` (`import.meta.env.VITE_API_URL`) are exposed to browser code.
- **CRITICAL SECURITY RULE:** Anything bundled into a React frontend is **publicly visible** to anyone opening DevTools. **Never** put database passwords, private API keys, or JWT signing secrets in `VITE_*` variables or frontend code. Keep secrets on your backend server.

---

## 5. Authentication vs Authorization

- **Authentication:** Verifying *who* the user is (login, tokens/cookies).
- **Authorization:** Verifying *what* the user is allowed to do (roles, permissions).
- **Frontend Route Guards (`<ProtectedRoute />`):** Hiding a route or button in React improves **UX**, but it is **NOT security**. A user can always inspect or bypass client-side JavaScript. Your **backend API must verify authentication tokens and permissions on every request**.

---

## 6. Browser Storage, Logging & Security

- **`localStorage` / `sessionStorage`:** Great for non-sensitive UI preferences (theme, sidebar collapsed state). Avoid storing high-privilege secrets where XSS could read them; prefer `HttpOnly`, `Secure`, `SameSite` cookies for session tokens when possible.
- **XSS Prevention:** React escapes `{value}` expressions automatically, but avoid `dangerouslySetInnerHTML` unless HTML is sanitized with a library like DOMPurify, and validate `href` URLs against `javascript:` schemes.
- **Error Reporting:** Wrap top-level routes in an **Error Boundary** and log unexpected failures to a monitoring service (e.g., Sentry) without leaking PII or secrets.
