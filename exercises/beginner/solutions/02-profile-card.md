# Solution: Profile Card

[Back to Exercise](../02-profile-card.md)

## Reference Solution

```jsx
export function ProfileCard({ name, role, avatarUrl = 'https://via.placeholder.com/80', isOnline = false }) {
  return (
    <article>
      <img src={avatarUrl} alt={`${name} avatar`} width={64} height={64} />
      <h3>{name}</h3>
      <p>{role}</p>
      <span>{isOnline ? 'Online' : 'Offline'}</span>
    </article>
  );
}
```

## Explanation
Props destructuring with defaults handles optional `avatarUrl` and `isOnline` cleanly.
