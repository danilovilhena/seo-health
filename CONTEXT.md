# SEO Health

A local-first SEO audit tool. It crawls a site, runs a large catalog of checks, and reports a health score through a CLI report or a local web dashboard.

## Language

**Check**:
A single verification with a stable id, a severity, and a weight. Example: `title-present`.
_Avoid_: Audit, rule, test

**Category**:
A named group of checks with its own 0 to 100 score. Example: Crawlability.
_Avoid_: Section, group

**Severity**:
How bad a failed check is: `error`, `warning`, or `info`.
_Avoid_: Level, priority

**Health Score**:
The overall 0 to 100 score for a run. A weighted mean of the category scores.
_Avoid_: Grade, rating, SEO score

**Finding**:
The result of one check on one page or on the site: pass, fail, or not run, plus details.
_Avoid_: Issue, result, violation

**Target**:
The URL or URLs under audit. A target can be a single page, a list of pages, or a whole site.
_Avoid_: Input, subject

**Run**:
One execution of the check engine against a target. A run produces a report.

**Report**:
The structured output of a run: findings, category scores, and the health score. One schema serves both the CLI and the dashboard.

**Fast checks**:
Checks that need only HTTP fetches and HTML parsing. They run first and finish quickly.

**Lighthouse pass**:
The headless-browser checks (Core Web Vitals and friends). It runs after the fast checks and streams results into an open dashboard.

**Site mode**:
A run that discovers the target's pages itself, through a crawl plus the sitemap. The diff between the two sources is itself a finding.
_Avoid_: Crawl mode, full mode

**Page mode**:
A run against only the URLs the user gave: one URL or a comma-separated list. No discovery.
_Avoid_: Single mode, URL mode

**CI mode**:
The mode behind the `--ci` flag. It prints the report to the terminal (pretty text on a TTY, JSON when piped or with `--json`), applies thresholds, and returns exit codes: 0 pass, 1 below threshold, 2 tool error. Without `--ci`, the CLI serves the dashboard and gating is off.
_Avoid_: Headless mode, agent mode

**Dashboard mode**:
The default mode. The CLI serves a local web dashboard that shows the report and live progress.
_Avoid_: Visual mode, UI mode
