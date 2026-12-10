# Solution: Product List

[Back to Exercise](../04-product-list.md)

## Reference Solution

```jsx
export function ProductList({ products = [] }) {
  if (products.length === 0) return <p>No products available.</p>;
  return (
    <ul>
      {products.map((p) => (
        <li key={p.id}>
          {p.name} — ${p.price.toFixed(2)} ({p.inStock ? 'In Stock' : 'Out of Stock'})
        </li>
      ))}
    </ul>
  );
}
```

## Explanation
Early return handles the empty state cleanly and `key={p.id}` preserves item identity.
