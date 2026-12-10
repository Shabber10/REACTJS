# Solution: Search with Debounce

[Back to Exercise](../04-debounced-search.md)

## Reference Solution

```jsx
export function useDebounce(value, delay = 300) {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);
  return debounced;
}
```

## Explanation
Each keystroke clears the previous timeout so only the final value commits after `delay` ms.
