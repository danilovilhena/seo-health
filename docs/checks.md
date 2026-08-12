# SEO Audit Check Catalog (research draft, 2026)

Severity key: **E** = error, **W** = warning, **I** = info.

## 1. Crawlability & Indexability

- `robots-txt-exists` — A robots.txt file exists at the domain root and returns 200. — W
- `robots-txt-valid` — The robots.txt file parses without syntax errors (per Lighthouse `robots-txt` audit). — E
- `robots-txt-not-5xx` — robots.txt does not return a 5xx code, which makes Google stop the crawl. — E
- `robots-blocks-important` — Robots rules do not block CSS, JS, or pages meant for the index. — E
- `robots-blocks-all` — robots.txt does not contain `Disallow: /` for all user agents. — E
- `sitemap-exists` — A sitemap.xml exists at a known location or is declared in robots.txt. — W
- `sitemap-valid-xml` — The sitemap parses as valid XML with the correct namespace. — E
- `sitemap-urls-200` — Sitemap URLs return 200, not 3xx, 4xx, or 5xx. — W
- `sitemap-urls-indexable` — Sitemap URLs are not noindexed, canonicalized away, or robots-blocked. — W
- `sitemap-coverage` — Indexable pages found in the crawl also appear in the sitemap (orphan-from-sitemap check). — I
- `sitemap-size-limits` — Each sitemap file stays under 50,000 URLs and 50 MB uncompressed. — W
- `sitemap-absolute-urls` — Sitemap uses absolute URLs on the canonical host and protocol. — W
- `sitemap-index-valid` — A sitemap index references only reachable child sitemaps. — E
- `status-4xx` — Crawled internal URLs do not return 4xx codes. — E
- `status-5xx` — Crawled internal URLs do not return 5xx codes. — E
- `status-soft-404` — Pages with "not found" content return a real 404, not 200. — W
- `redirect-chain` — No redirect passes through more than one hop. — W
- `redirect-loop` — No URL redirects back to itself directly or through a chain. — E
- `redirect-temporary` — Permanent moves use 301/308, not 302/307 or meta refresh. — W
- `meta-refresh-redirect` — No page uses a meta refresh tag as a redirect. — W
- `js-redirect` — No page redirects only through JavaScript. — W
- `canonical-present` — Each indexable page declares one canonical URL. — W
- `canonical-single` — A page does not declare multiple or conflicting canonical tags. — E
- `canonical-absolute` — The canonical URL is absolute and uses the live protocol and host. — W
- `canonical-target-ok` — The canonical target returns 200 and is itself indexable. — E
- `canonical-vs-noindex` — A page does not combine a self-canonical with a noindex directive. — W
- `canonical-header-vs-tag` — The HTTP `Link rel=canonical` header does not conflict with the HTML tag. — E
- `noindex-important` — Pages meant for search do not carry `noindex` in meta robots or X-Robots-Tag. — E
- `noindex-in-sitemap` — Noindexed pages do not appear in the sitemap. — W
- `nofollow-page-level` — Pages do not carry a page-level `nofollow` meta directive without intent. — W
- `robots-meta-conflict` — Meta robots and X-Robots-Tag headers do not give conflicting directives. — E
- `blocked-and-noindex` — A noindexed page is not also robots-blocked, since Google cannot see the noindex. — W
- `crawlable-links` — Links use `<a href>` with real URLs, not JS click handlers (Lighthouse `crawlable-anchors`). — E
- `pagination-links` — Paginated series expose crawlable next/previous links in HTML. — W
- `pagination-canonical` — Paginated pages self-canonicalize instead of pointing all pages at page 1. — W
- `url-parameters-dupes` — Parameter variants (sort, filter, session) do not create indexable duplicates. — W
- `url-length` — URLs stay under roughly 2,000 characters and avoid deep nesting. — I
- `url-uppercase-spaces` — URLs avoid uppercase letters, spaces, and non-ASCII characters without encoding. — I
- `crawl-depth` — Important pages sit within 3-4 clicks of the home page. — W
- `infinite-spaces` — Calendars, faceted filters, or relative links do not create infinite URL spaces. — W

## 2. On-page Metadata

- `title-present` — Each page has exactly one non-empty `<title>` (Lighthouse `document-title`). — E
- `title-length` — The title is roughly 30-60 characters (about 200-580 px). — W
- `title-multiple` — The page does not contain more than one `<title>` element. — E
- `title-same-as-h1` — Title and H1 are not byte-identical across the whole site (template smell). — I
- `meta-description-present` — Each page has one non-empty meta description (Lighthouse `meta-description`). — W
- `meta-description-length` — The description is roughly 70-160 characters. — I
- `meta-description-multiple` — The page does not contain more than one meta description. — W
- `charset-declared` — A charset (UTF-8) is declared in the first 1024 bytes of the HTML. — E
- `viewport-present` — A `<meta name=viewport>` with `width=device-width` exists (Lighthouse `viewport`). — E
- `lang-attribute` — The `<html>` element has a valid `lang` attribute. — W
- `doctype-html` — The page declares `<!doctype html>` to avoid quirks mode. — W
- `favicon-present` — A favicon is declared or `/favicon.ico` returns 200. — I
- `apple-touch-icon` — An apple-touch-icon is declared for iOS bookmarks. — I
- `og-tags-present` — `og:title`, `og:description`, `og:image`, `og:url`, and `og:type` exist. — W
- `og-image-valid` — The og:image URL returns 200, is at least 1200x630, and is absolute. — W
- `og-url-matches-canonical` — `og:url` matches the canonical URL. — I
- `twitter-card-present` — `twitter:card` (plus title, description, image) exists or falls back to OG. — I
- `meta-keywords-useless` — The meta keywords tag is absent (it is ignored and signals stale SEO). — I
- `base-tag-safe` — A `<base>` tag, if present, does not break relative links or canonicals. — W
- `head-valid` — The `<head>` contains no invalid elements that make browsers close it early and drop meta tags. — E

## 3. Structured Data

- `jsonld-parses` — Every JSON-LD block parses as valid JSON. — E
- `schema-valid-types` — Structured data uses recognized schema.org types and properties. — W
- `schema-required-props` — Each Google-supported type includes its required properties (Rich Results rules). — E
- `schema-recommended-props` — Recommended properties are present for supported types. — I
- `schema-org-or-website` — The site declares `Organization` or `WebSite` markup on the home page. — I
- `schema-breadcrumb` — Pages deeper than the root include `BreadcrumbList` markup. — I
- `schema-article` — Editorial pages use `Article`/`BlogPosting` with author, dates, and image. — I
- `schema-product-offers` — Product pages include `Product` with `offers`, price, currency, and availability. — W
- `schema-localbusiness` — Location sites include `LocalBusiness` with address and opening hours. — I
- `schema-matches-content` — Markup describes content visible on the page (no markup-only reviews or FAQs). — E
- `schema-no-deprecated` — The site does not rely on retired rich-result types (HowTo, sitewide FAQ, Estimated Salary, etc.). — I
- `schema-duplicate-entities` — The page does not declare the same entity twice with conflicting data. — W
- `schema-image-urls-ok` — Image URLs inside markup return 200 and are absolute. — W
- `microdata-rdfa-mixed` — The page does not mix JSON-LD and microdata for the same entity with different values. — I

## 4. Content Quality

- `h1-present` — Each page has at least one H1. — W
- `h1-single` — The page has exactly one H1 (multiple H1s is an info-level flag). — I
- `h1-not-empty` — The H1 contains visible text, not an image without alt. — W
- `heading-order` — Heading levels do not skip (H2 does not follow H4 without structure). — I
- `heading-empty` — No heading element is empty. — I
- `img-alt-present` — Content images have non-empty `alt` attributes; decorative images have `alt=""`. — W
- `img-alt-quality` — Alt text is not a file name or keyword list. — I
- `word-count-thin` — Indexable pages have more than roughly 100-300 words of main content. — W
- `duplicate-titles` — No two indexable pages share the same title. — W
- `duplicate-descriptions` — No two indexable pages share the same meta description. — W
- `duplicate-h1` — No two indexable pages share the same H1. — I
- `duplicate-content` — No two pages have near-identical body content without canonicalization. — W
- `placeholder-content` — Pages do not contain lorem ipsum, "coming soon", or template placeholders. — E
- `spelling-basics` — Titles and descriptions are free of obvious encoding artifacts (mojibake, `&amp;amp;`). — I
- `readable-text-ratio` — The HTML-to-text ratio is not extreme (mostly markup, little content). — I
- `date-freshness` — Article dates in markup match visible dates and are not in the future. — I

## 5. Links

- `internal-broken` — Internal links do not point to 4xx/5xx URLs. — E
- `internal-redirected` — Internal links point at final URLs, not at redirects. — W
- `external-broken` — External links do not point to dead pages (checked with HEAD/GET). — W
- `orphan-pages` — Every sitemap/known page receives at least one internal link. — W
- `link-text-descriptive` — Anchor text is descriptive, not "click here" (Lighthouse `link-text`). — I
- `anchor-empty` — No `<a>` element lacks both text and an accessible name. — W
- `nofollow-internal` — Internal links do not carry `rel=nofollow` without intent. — W
- `outbound-external-attrs` — `target=_blank` links include `rel=noopener`. — I
- `links-to-http` — Internal links do not point at `http://` versions of the site. — W
- `excessive-links` — A page does not carry an extreme number of links (roughly >1,000). — I
- `link-to-noindex` — Internal navigation does not funnel heavily into noindexed pages. — I
- `localhost-or-dev-links` — No links point to localhost, staging, or dev hosts. — E

## 6. Performance (Core Web Vitals)

- `lcp` — Largest Contentful Paint is <= 2.5 s (field or lab). — E over 4 s, W over 2.5 s
- `cls` — Cumulative Layout Shift is <= 0.1. — E over 0.25, W over 0.1
- `inp` — Interaction to Next Paint is <= 200 ms (replaced FID in 2024). — W
- `ttfb` — Time to First Byte is <= 800 ms. — W
- `fcp` — First Contentful Paint is <= 1.8 s. — I
- `total-page-weight` — Total transfer size stays under roughly 2-3 MB. — W
- `image-oversized` — Images are not served larger than their display size. — W
- `image-modern-format` — Large images use WebP/AVIF or an equivalent. — I
- `image-dimensions-set` — `<img>` elements have width/height or aspect-ratio to prevent CLS. — W
- `image-lazy-loading` — Below-the-fold images use `loading=lazy`; the LCP image does not. — I
- `text-compression` — HTML, CSS, and JS are served with gzip or brotli. — W
- `cache-headers` — Static assets carry long-lived `Cache-Control` headers. — W
- `render-blocking` — CSS/JS in the head does not block first paint without need. — W
- `unminified-assets` — CSS and JS are minified. — I
- `too-many-requests` — The page does not make an extreme number of requests (roughly >150). — I
- `font-display` — Web fonts use `font-display: swap` or equivalent. — I
- `preconnect-key-origins` — Critical third-party origins use preconnect/dns-prefetch. — I
- `html-size` — The raw HTML document stays under roughly 1-2 MB (Googlebot caps around 15 MB). — W

## 7. Security & Serving

- `https-enforced` — All pages are served over HTTPS. — E
- `http-redirects-https` — Every `http://` URL 301-redirects to its `https://` twin. — E
- `certificate-valid` — The TLS certificate is valid, not expired, and matches the host. — E
- `mixed-content` — HTTPS pages load no `http://` scripts, styles, images, or iframes. — E for active, W for passive
- `hsts-header` — The site sends a `Strict-Transport-Security` header. — I
- `host-consistency` — Exactly one of www/non-www serves 200; the other redirects. — W
- `trailing-slash-consistency` — Slash and non-slash variants do not both return 200 without a canonical. — W
- `case-duplicates` — Uppercase URL variants redirect or canonicalize to the lowercase form. — I
- `security-headers` — `X-Content-Type-Options` and a frame-control header (CSP or X-Frame-Options) exist. — I
- `server-header-leak` — Responses do not leak detailed server/framework versions. — I
- `error-page-quality` — The 404 page returns 404, has navigation, and is not blank. — W

## 8. Mobile

- `viewport-mobile` — The viewport meta allows scaling (`user-scalable` not disabled, `maximum-scale` >= 5). — W
- `font-size-legible` — Body text renders at 12 px or larger on mobile. — W
- `tap-targets` — Interactive elements are at least ~24-48 px with spacing. — W
- `content-wider-than-screen` — No horizontal scroll at mobile widths. — W
- `responsive-images` — Images use `srcset`/`sizes` or scale within their container. — I
- `mobile-parity` — Mobile HTML contains the same primary content and links as desktop (mobile-first indexing). — W
- `interstitial-intrusive` — No full-screen interstitial hides content on mobile entry. — W
- `plugin-content` — The page does not need Flash or other plugins. — E

## 9. AI-Agent Readiness

- `ai-bots-not-blocked` — robots.txt does not block AI search/answer bots the site wants citations from (OAI-SearchBot, Claude-SearchBot, PerplexityBot, ChatGPT-User, Claude-User). — W
- `ai-training-policy-explicit` — robots.txt takes an explicit stance on training bots (GPTBot, ClaudeBot, Google-Extended, CCBot, Applebot-Extended, meta-externalagent) rather than an accidental default. — I
- `ai-bot-plugin-default` — No CMS plugin blocks AI bots through an unnoticed default toggle. — W
- `llms-txt-present` — An llms.txt file exists at the root and lists key pages in valid Markdown. — I
- `llms-txt-links-ok` — Links inside llms.txt resolve to 200 and to canonical URLs. — I
- `content-without-js` — Primary content and links are present in the raw HTML without JavaScript execution (most LLM crawlers do not render JS). — E
- `ssr-parity` — Rendered DOM and raw HTML agree on title, canonical, robots meta, and H1. — W
- `semantic-html` — The page uses `<main>`, `<article>`, `<nav>`, `<header>`, `<footer>` landmarks. — I
- `accessibility-tree-sane` — Interactive elements are real buttons/links with accessible names (agents drive the a11y tree). — I
- `rss-feed-present` — A blog/news site exposes an RSS/Atom feed via `<link rel=alternate>`. — I
- `feed-valid` — The declared feed parses and returns current items. — I
- `cdn-not-blocking-bots` — The CDN/WAF (Cloudflare and similar) does not challenge or 403 known AI and search bots. — W
- `content-behind-interaction` — Key content is not hidden behind tabs, accordions, or "load more" that need JS clicks. — W
- `machine-readable-facts` — Prices, dates, and specs appear as text/markup, not only inside images. — I

## 10. Tracking & Analytics

- `analytics-present` — An analytics tag (GA4, Plausible, Matomo, etc.) exists on all pages. — I
- `analytics-duplicate` — The same measurement ID does not load twice (double-counted sessions). — W
- `analytics-missing-pages` — No section of the site lacks the tag other pages carry. — W
- `tag-manager-plus-hardcoded` — GTM and a hardcoded copy of the same tag do not coexist. — W
- `consent-mechanism` — For EU-facing sites, a consent banner or Consent Mode signal exists before tracking fires. — I
- `tracking-blocking-render` — Analytics scripts load async/deferred, not render-blocking. — I
- `utm-in-internal-links` — Internal links do not carry UTM parameters (they corrupt session data and create URL dupes). — W

## 11. Internationalization

- `hreflang-valid-codes` — hreflang values use valid ISO 639-1 language and ISO 3166-1 region codes (Lighthouse `hreflang`). — E
- `hreflang-return-links` — Every hreflang target links back (reciprocity), or the pair is ignored. — E
- `hreflang-self-reference` — Each page includes itself in its hreflang set. — W
- `hreflang-x-default` — An `x-default` alternate exists for language selectors or fallbacks. — I
- `hreflang-target-ok` — hreflang targets return 200 and are indexable (not noindexed or canonicalized away). — E
- `hreflang-canonical-conflict` — hreflang URLs match the canonical of the target page. — W
- `hreflang-absolute` — hreflang URLs are absolute. — W
- `hreflang-single-source` — hreflang comes from one source (HTML, headers, or sitemap), without conflicts across sources. — W
- `lang-matches-content` — The declared `lang` matches the detected language of the body text. — W
- `geo-redirect-safe` — The site does not force-redirect by IP so crawlers can reach all locales. — W

## Headless browser vs plain HTTP fetch

Most checks work with a plain HTTP fetch and an HTML parser: all crawl, status, redirect, metadata, structured-data, link, hreflang, robots/sitemap, header, and llms.txt checks. A headless browser (Lighthouse/Playwright) is required for: `lcp`, `cls`, `inp`, `fcp`, render-blocking and font checks, `tap-targets`, `font-size-legible`, `content-wider-than-screen`, `ssr-parity`, `content-without-js` (compare raw HTML with rendered DOM), `js-redirect`, `mixed-content` at runtime, and detection of JS-injected analytics tags. `ttfb`, compression, caching, and asset-size checks work from raw HTTP but are more accurate in a browser. A practical design: HTTP fetch for the full crawl, plus a headless pass on a sample of representative pages.

## Sources

- [Lighthouse SEO audits explained (Unlighthouse)](https://unlighthouse.dev/learn-lighthouse/seo)
- [Google structured data search gallery](https://developers.google.com/search/docs/appearance/structured-data/search-gallery)
- [Google Search Central documentation updates](https://developers.google.com/search/updates)
- [Semrush Site Audit issues list](https://www.semrush.com/kb/542-site-audit-issues-list)
- [Semrush technical SEO checklist (incl. AI search)](https://www.semrush.com/blog/technical-seo-checklist/)
- [Ahrefs Site Audit](https://ahrefs.com/site-audit)
- [Ahrefs: most common technical SEO issues study](https://ahrefs.com/blog/site-audit-study/)
- [Screaming Frog SEO Spider (300+ issues)](https://www.screamingfrog.co.uk/seo-spider/)
- [AI crawler access control 2026 (robots.txt vs llms.txt)](https://www.digitalapplied.com/blog/ai-crawler-access-control-2026-robots-llms-txt-decision-matrix)
- [AI crawler accessibility audit guide 2026](https://ultrascout.ai/learn/ai-crawler-accessibility-2026-guide)
- [llms.txt full guide 2026](https://limy.ai/blog/llms.txt-in-2026-the-full-guide)
- [robots.txt for AI crawlers (GPTBot, ClaudeBot)](https://witscode.com/blogs/robots-txt-strategy-2026-managing-ai-crawlers)
- [Schema markup after March 2026](https://www.digitalapplied.com/blog/schema-markup-after-march-2026-structured-data-strategies)
- [Lighthouse and SEO in 2026 (incl. agentic browsing audit)](https://www.coredna.com/blogs/How-lighthouse-score-affect-2026)
