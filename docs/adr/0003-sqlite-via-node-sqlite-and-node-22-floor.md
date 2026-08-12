# SQLite via node:sqlite, Node 22 floor

Runs must scale to millions of pages without slowing the dashboard or bloating the stored format. We store every run as a SQLite database (`.seo-health/runs/<timestamp>.db`) through the built-in `node:sqlite` module, and we set the supported Node floor at 22. Node 20 reached end of life in April 2026, so the floor is cheap; in exchange we get indexed queries over millions of findings with zero native dependencies, which protects single-package `npx` distribution.

## Considered options

- `better-sqlite3`: keeps Node 20 but adds a native dependency that can fail at install time on uncommon platforms.
- NDJSON files plus in-memory aggregates: no database, but no indexed queries, and aggregate state would not survive a crash mid-run.

## Consequences

- The report API reads aggregates and paginated slices from SQLite; the full findings set is never loaded into memory or sent to the browser at once.
- A finding is written, and visible to the dashboard and the CLI, the moment its page finishes. No batching that delays visibility.
