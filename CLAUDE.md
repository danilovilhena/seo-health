# Instructions for AI agents

## Git

Never run git actions on your own. This covers commit, push, tag, branch, merge, rebase, reset, and opening pull requests. Do the work, then stop. Wait for the user to review and to say the exact git action to take. This rule has no exceptions: "the task is done" is not permission.

## Commit format

When the user asks for a commit, use Conventional Commits: `type(scope): subject`. One line only, no body, no footer. A `commit-msg` hook and CI reject anything else. See CONTRIBUTING.md for the allowed types.

## Project rules

- Read `CONTEXT.md` before you write code. Use its terms exactly.
- Read `docs/adr/` before you change architecture. Record new hard-to-reverse decisions there.
- Test coverage is 100% and the gate is enforced. Write real tests against real fixtures, not mocks that assert nothing.
- Code layout is fractal with one function per file. Tests live in a `test/` tree that mirrors `src/`, never inside `src/`. The conventions test in `test/conventions.test.ts` enforces this.
- Write functions as `const name = () => {}`, never `function name() {}`.
- A function needed by more than one package goes in `packages/shared`. Never duplicate a function across packages.
- Name things fully. `roundToOneDecimal`, not `round1`. No abbreviations in identifiers.
- Biome fails any function with cognitive complexity over 10. Refactor, do not suppress.
- The user leads the CLI flag surface and the dashboard visual design. Ask before shaping either.
- This repo is public. Never add secrets, tokens, or private data to any file.
