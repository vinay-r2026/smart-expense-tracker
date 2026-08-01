#### **`AI_NOTES.md`**
```markdown
# AI Notes

1. AI vs. Written by Me: AI provided the Express boilerplate routes and test file structure. I implemented input handling, category normalization (`category.trim().toLowerCase()`), and precision rounding (`.toFixed(2)`).
2. Validations & Refinements: Separated Express routing (`app.js`) from server listening (`index.js`) to allow `supertest` to run clean, non-blocking unit tests.
3. Discarded Suggestions: Rejected AI suggestions to integrate MongoDB or Prisma. An in-memory store keeps execution instant and satisfies all project constraints.
4. I push the code to github using necessary git commands
