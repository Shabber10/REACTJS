# Solution: Custom `useFetch` Hook

[Back to Exercise](../09-custom-usefetch.md)

## Reference Solution

```jsx
export function useFetch(url) {
  const [state, setState] = useState({ data: null, isLoading: true, error: null });
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const ctrl = new AbortController();
    setState((s) => ({ ...s, isLoading: true, error: null }));
    fetch(url, { signal: ctrl.signal })
      .then((r) => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return r.json(); })
      .then((data) => setState({ data, isLoading: false, error: null }))
      .catch((e) => { if (e.name !== 'AbortError') setState({ data: null, isLoading: false, error: e.message }); });
    return () => ctrl.abort();
  }, [url, tick]);
  return { ...state, refetch: () => setTick((t) => t + 1) };
}
```

## Explanation
Combining `url` and `tick` cleanly supports both reactive URL changes and imperative `refetch()`.
