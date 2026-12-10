# Contributing to REACTJS Masterclass

Thank you for helping improve this React learning platform! Every contribution—whether fixing a typo, clarifying an explanation, reporting a broken link, or adding a runnable example—makes the curriculum better for learners.

---

## Ways to Contribute

- **Fix technical inaccuracies:** Clarify React 18 vs React 19 behavior, compiler requirements, or hook edge cases.
- **Improve beginner clarity:** Add simpler analogies, beginner-level examples, or Mermaid diagrams.
- **Add or fix runnable examples:** Ensure code compiles and runs cleanly with Vite.
- **Report broken links or typos:** Open an issue or submit a targeted pull request.

---

## Markdown Formatting Rules

1. Use clear heading hierarchy (`#` for lesson title, `##` for major sections, `###` for subsections).
2. Always specify a language on fenced code blocks (`jsx`, `tsx`, `javascript`, `bash`, `mermaid`, `text`).
3. Keep internal links relative and URL-encoded when paths contain spaces or parentheses.
4. Preserve existing `[Previous Lesson]` and `[Next Lesson]` navigation links when editing lesson files.

---

## Code Example Standards

- Prefer functional components and modern Hooks.
- Clearly label whether an example targets **React 18**, **React 19**, or a framework like **Next.js**.
- Never invent APIs or describe untested code as tested.
- Use accessible semantic HTML (`<button>`, `<label>`, `<main>`) rather than clickable `<div>` elements.
- Keep comments focused on *why* a pattern is used rather than restating obvious syntax.

---

## Testing & Validation Requirements

Before opening a pull request:
1. Verify all internal Markdown links resolve to existing files.
2. If you modified or added a runnable project in `examples/` or `capstone/`, install dependencies, run tests (`npm test`), and verify the production build (`npm run build`).
3. Do not commit `node_modules/` or build artifacts (`dist/`).

---

## Reporting Issues & Suggesting Topics

Use the issue templates under `.github/ISSUE_TEMPLATE/` for:
- **Incorrect Explanation**
- **Broken Example**
- **Broken Link**
- **New Lesson Request**
