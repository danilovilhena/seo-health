# SEO Health

Local-first SEO audit. Crawl a site, run the full check catalog, and get a health score from 0 to 100.

> **Status: early development.** The architecture is settled and documented. The engine is under construction.

```sh
npx seo-health example.com
```

## What it will do

- **Audit anything, including localhost.** `npx seo-health 3000` audits your dev server. No hosted service, no CORS, your pages never leave your machine.
- **A large check catalog.** About 150 checks in 11 categories: crawlability, metadata, structured data, content, links, performance, security, mobile, AI-agent readiness, tracking, and internationalization. See [docs/checks.md](./docs/checks.md).
- **Two modes, one report.** The default opens a local dashboard with live progress. `--ci` prints the report to the terminal, applies thresholds like `--min-score 80`, and returns exit codes for pipelines and agents.
- **Built for scale.** Findings stream into SQLite as each page finishes. A crawl of millions of pages stays fast in the dashboard.
- **Performance first.** Lighthouse runs by default on a representative sample of pages, and the dashboard can extend it to every page.

## Documentation

- [CONTEXT.md](./CONTEXT.md): the project glossary.
- [docs/checks.md](./docs/checks.md): the check catalog.
- [docs/adr/](./docs/adr/): architecture decision records.

## Development

Requirements: Node >= 22, pnpm.

```sh
pnpm install
pnpm test        # run all tests
pnpm coverage    # run tests with the enforced 100% coverage gate
pnpm typecheck
```

The repo is a pnpm monorepo: `packages/core` (check engine and scoring), `packages/cli` (the published `seo-health` package), `packages/dashboard` (the local web UI), and `packages/shared` (helpers used by more than one package).

## License

[MIT](./LICENSE)
