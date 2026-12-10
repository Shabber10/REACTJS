# 12 - Suspense, Error Boundaries & Real Code-Splitting

Demonstrates real Vite chunk splitting with lazy(() => import('./HeavyAnalytics.jsx')), Suspense, and an ErrorBoundary.

## Run Locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Expected Output

Clicking Load Analytics fetches a separate HeavyAnalytics JS chunk on demand inside Suspense + ErrorBoundary.
