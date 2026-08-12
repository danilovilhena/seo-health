# Contributing to SEO Health

Thank you for your interest. This guide tells you how to set up the project, what we expect from a change, and how to send it.

## Setup

Requirements: Node 22 or newer, and pnpm.

```sh
git clone https://github.com/danilovilhena/seo-health.git
cd seo-health
pnpm install
pnpm test
```

`pnpm install` also installs the git hooks.

## Project layout

- `packages/shared`: generic helpers used by more than one package. If a function is useful outside its package, it lives here. Never copy a function between packages.
- `packages/core`: the check engine, the report schema, and the scoring.
- `packages/cli`: the published `seo-health` package.
- `packages/dashboard`: the local web dashboard (Vite, React, Tailwind, shadcn on Base UI).

Read `CONTEXT.md` before you write code. It is the project glossary, and code must use its terms. Read `docs/adr/` before you change architecture.

## Quality gates

Every pull request must pass all of these. CI enforces them.

1. `pnpm lint`: Biome, lint plus format. It fixes what it can and errors on the rest. CI runs the read-only `pnpm lint:ci`.
2. `pnpm typecheck`: TypeScript strict mode.
3. `pnpm coverage`: tests with a 100% coverage threshold on every metric. This is not negotiable. Write real tests against real fixtures. Do not write mocks that assert nothing, and do not add exclusions to reach the number.

## Code conventions

- One function per file, in a fractal folder structure. The file name matches the export: `score/computeCategoryScore.ts`.
- Tests live in `test/`, a parallel tree that mirrors `src/`. `src/score/computeCategoryScore.ts` is tested by `test/score/computeCategoryScore.test.ts`. The conventions test enforces the layout.
- Write functions as `const name = () => {}`. Function declarations fail the conventions test.
- Name things fully: `roundToOneDecimal`, not `round1`.
- Biome fails any function with cognitive complexity over 10. Split the function instead of suppressing the rule.

## Commit messages

Every commit must follow [Conventional Commits](https://www.conventionalcommits.org/). A `commit-msg` hook checks this locally, and CI checks it again on every push and pull request.

The format is `type(scope): subject`, one line only. Commits with a body or footer are rejected. The scope is optional. Allowed types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`.

Examples:

```
feat(core): add canonical-target-ok check
fix(cli): treat a bare number as a localhost port
docs: record the sitemap diff decision in an ADR
```

## Sending a change

1. Fork the repo and create a branch from `main`.
2. Make the change, with tests.
3. Run `pnpm lint && pnpm typecheck && pnpm coverage`.
4. Open a pull request. Say what changed and why. Link the issue if one exists.

For a large change, open an issue first and describe the plan. This protects your time: a design conversation is cheap, a rejected pull request is not.

## Adding or changing a check

A check needs: a stable kebab-case id, a category, a severity, a weight, an implementation, fixture pages that pass and fail it, and a row in `docs/checks.md`. Keep check ids stable once released; agents and CI scripts depend on them.

## License

By contributing, you agree that your contributions are licensed under the MIT license.
