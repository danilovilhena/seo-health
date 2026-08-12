# Vite SPA with a Hono server over Next.js standalone

Our inspiration, check-site-meta, ships a full Next.js app inside its npm package with `output: 'standalone'`, and that pattern is proven. We chose a different shape: a Vite + React SPA (TanStack Router and Query, Tailwind, shadcn/ui) built to static files, served by a small Hono server that the CLI owns. Live progress flows over server-sent events.

## Why

- The CLI must own the process anyway (crawl engine, Lighthouse runs, SSE). With Next.js standalone we would run a second server just to render static UI.
- The static build keeps the published package small; Next.js standalone adds a compiled server runtime (~3 MB in check-site-meta before any real features).
- Hono's typed routes share types with TanStack Query in the dashboard, so the report schema stays one contract from engine to UI.
- Dev DX stays first class: Vite hot reload against the same Hono API.

## Considered options

- Next.js standalone (check-site-meta pattern): rejected for package size and the redundant server.
- TanStack Start: rejected for the same reason; we do not need SSR, and the CLI already owns the server.
