# Solution: Protected Routes

[Back to Exercise](../07-protected-routes.md)

## Reference Solution

```jsx
export function ProtectedRoute({ isAuthenticated, children }) {
  const location = useLocation();
  if (!isAuthenticated) return <Navigate to="/login" replace state={{ from: location }} />;
  return children;
}
```

## Explanation
Preserving `location` lets the login page redirect back via `navigate(from, { replace: true })`.
