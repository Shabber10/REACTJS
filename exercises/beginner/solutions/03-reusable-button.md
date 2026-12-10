# Solution: Reusable Button

[Back to Exercise](../03-reusable-button.md)

## Reference Solution

```jsx
export function Button({ variant = 'primary', type = 'button', children, ...rest }) {
  return (
    <button type={type} data-variant={variant} {...rest}>
      {children}
    </button>
  );
}
```

## Explanation
Spreading `...rest` lets consumers pass `onClick`, `disabled`, or `aria-*` without listing every prop.
