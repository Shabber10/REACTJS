# Compound Components

> **Level:** Advanced

## Problem Statement
Build a `Tabs` compound component (`Tabs`, `Tabs.List`, `Tabs.Tab`, `Tabs.Panel`) sharing state via Context.

## Requirements
- Throw a helpful error if subcomponents are used outside `<Tabs>`.
- Support keyboard navigation or `aria-selected`.

## Expected Behavior
Consumers compose `<Tabs.Tab>` and `<Tabs.Panel>` declaratively without prop drilling.

## Starter Code
```jsx
// TODO: Tabs compound component
```

## Constraints
- Use Context for internal coordination.

## Edge Cases
- Using `<Tabs.Tab>` outside `<Tabs>`

## Hints
<details>
<summary>Click to reveal hints</summary>

- Attach subcomponents as properties on `Tabs`.

</details>

## Evaluation Checklist
- [ ] All requirements are satisfied.
- [ ] Edge cases are handled without console errors.
- [ ] Semantic, accessible HTML is used.
- [ ] Solution tested locally in a Vite playground.

---

> **Ready to compare?** View the separated solution in [solutions/01-compound-components.md](solutions/01-compound-components.md) after attempting it yourself.
