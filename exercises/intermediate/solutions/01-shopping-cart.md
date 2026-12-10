# Solution: Shopping Cart

[Back to Exercise](../01-shopping-cart.md)

## Reference Solution

```jsx
function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const existing = state.find((i) => i.id === action.item.id);
      if (existing) return state.map((i) => (i.id === action.item.id ? { ...i, qty: i.qty + 1 } : i));
      return [...state, { ...action.item, qty: 1 }];
    }
    case 'REMOVE':
      return state.filter((i) => i.id !== action.id);
    default:
      return state;
  }
}
```

## Explanation
A reducer centralizes cart invariants and prevents duplicate item rows.
