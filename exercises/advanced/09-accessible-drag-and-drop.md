# Accessible Drag-and-Drop Interface

> **Level:** Advanced

## Problem Statement
Build a Kanban column mover supporting both pointer drag-and-drop and keyboard Move buttons/controls.

## Requirements
- Every draggable card must have keyboard-accessible move actions.
- Announce or reflect column changes clearly.

## Expected Behavior
Users can reorder/move cards with a mouse OR exclusively via keyboard.

## Starter Code
```jsx
// TODO: AccessibleKanban
```

## Constraints
- Never rely solely on HTML5 `draggable` without a keyboard alternative.

## Edge Cases
- Moving first/last item
- Screen reader focus after move

## Hints
<details>
<summary>Click to reveal hints</summary>

- Add 'Move Left' / 'Move Right' buttons or a `<select>` status control on each card.

</details>

## Evaluation Checklist
- [ ] All requirements are satisfied.
- [ ] Edge cases are handled without console errors.
- [ ] Semantic, accessible HTML is used.
- [ ] Solution tested locally in a Vite playground.

---

> **Ready to compare?** View the separated solution in [solutions/09-accessible-drag-and-drop.md](solutions/09-accessible-drag-and-drop.md) after attempting it yourself.
