# Solution: Weather Application Using an API

[Back to Exercise](../02-weather-app.md)

## Reference Solution

```jsx
useEffect(() => {
  if (!city) return;
  const controller = new AbortController();
  setStatus('loading');
  fetch(`/api/weather?city=${encodeURIComponent(city)}`, { signal: controller.signal })
    .then((r) => { if (!r.ok) throw new Error('City not found'); return r.json(); })
    .then((data) => { setWeather(data); setStatus('success'); })
    .catch((err) => { if (err.name !== 'AbortError') setStatus('error'); });
  return () => controller.abort();
}, [city]);
```

## Explanation
`AbortController` cancels in-flight requests when `city` changes, preventing stale responses from overwriting newer ones.
