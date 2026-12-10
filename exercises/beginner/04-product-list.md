# Product List

> **Level:** Beginner

## Problem Statement
Render a list of products with name, formatted price, and an 'In Stock' / 'Out of Stock' badge.

## Requirements
- Use `.map()` with stable `id` keys.
- Show an empty-state message when the product array is empty.

## Expected Behavior
Displays all products with formatted prices or an empty-state message.

## Starter Code
```jsx
export function ProductList({ products = [] }) {
  // TODO
  return null;
}
```

## Constraints
- Never use array index as `key` if items can reorder/filter.

## Edge Cases
- Empty `products` array
- Price of `0`

## Hints
<details>
<summary>Click to reveal hints</summary>

- Format prices with `price.toFixed(2)`.

</details>

## Evaluation Checklist
- [ ] All requirements are satisfied.
- [ ] Edge cases are handled without console errors.
- [ ] Semantic, accessible HTML is used.
- [ ] Solution tested locally in a Vite playground.

---

> **Ready to compare?** View the separated solution in [solutions/04-product-list.md](solutions/04-product-list.md) after attempting it yourself.
