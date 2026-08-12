# TypeScript over a compiled language

We wanted the fastest possible tool and considered Go and Rust. We chose TypeScript on Node because the runtime cost lives in the network and in Chrome, not in the language: the crawler is I/O-bound and the performance checks run inside Lighthouse, which is a Node library. A Go or Rust binary would still have to shell out to Node for Lighthouse, and it would lose `npx seo-health` zero-install distribution to the npm-native SEO and frontend audience.

## Consequences

- Speed must come from design: concurrent fetching, streaming parsers, and a compact stored format. "It's Node" is never an accepted excuse for a slow path.
- The whole team (and every contributor) works in one language across the CLI, the check engine, and the dashboard.
