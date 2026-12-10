# Weather Application Using an API

> **Level:** Intermediate

## Problem Statement
Fetch weather data for a city with loading, error, and empty states plus `AbortController` cleanup.

## Requirements
- Show loading indicator while fetching.
- Handle non-OK HTTP responses and abort stale requests.

## Expected Behavior
Searching a city displays temperature/conditions or a clear error message.

## Starter Code
```jsx
import { useEffect, useState } from 'react';
// TODO: WeatherApp
```

## Constraints
- Check `if (!res.ok)` before calling `res.json()`.

## Edge Cases
- Rapid city changes causing race conditions
- 404 city not found

## Hints
<details>
<summary>Click to reveal hints</summary>

- Return `() => controller.abort()` in `useEffect` cleanup.

</details>

## Evaluation Checklist
- [ ] All requirements are satisfied.
- [ ] Edge cases are handled without console errors.
- [ ] Semantic, accessible HTML is used.
- [ ] Solution tested locally in a Vite playground.

---

> **Ready to compare?** View the separated solution in [solutions/02-weather-app.md](solutions/02-weather-app.md) after attempting it yourself.
