# GSC exports analysis — craigranchhomes.com (2026-12-07)

Sources (uploaded Excel):

- Coverage Drilldown — Issue: **Page with redirect**
- Product snippets — Issue: **Missing field "aggregateRating"**
- Latest links / More sample links — external linking pages

## 1. Coverage: Page with redirect (3 URLs)

| URL | Last crawled | Status |
| --- | --- | --- |
| `http://craigranchhomes.com/` | 2026-11-29 | 308 → HTTPS apex → 301 → `https://www…` |
| `https://craigranchhomes.com/` | 2026-11-29 | 301 → `https://www.craigranchhomes.com/` |
| `http://www.craigranchhomes.com/` | 2026-11-10 | 308 → HTTPS www |

**Verdict:** Expected. Canonical host is `https://www.craigranchhomes.com`. GSC will keep listing the redirecting hosts as “Page with redirect”; that is informational, not a soft-404.

**Actions**

- Keep Search Console property on **https://www.craigranchhomes.com** (with sitemap for that host).
- Prefer single-hop apex→www in Vercel domain settings when possible (ops).
- Sister sites must link to **www** (not apex) so equity does not pass through a redirect hop.

## 2. Product snippets: Missing `aggregateRating`

- Chart: 1 affected item through early Nov 2026, then **0 from 2026-11-11 through 2026-12-05**.
- Table: empty (no remaining URLs).

**Verdict:** Cleared. Live site has **no `Product` JSON-LD**. Do **not** add self-serving `aggregateRating` on `LocalBusiness` / `Organization` — Google disallows star rich results for self-reviewed local businesses.

**Guardrail:** Never emit `@type: Product` for realtor services unless a real purchasable product has `offers` / `review` / `aggregateRating`. Use `Service` + `OfferCatalog` instead (already on hyperlocal landings).

## 3. Backlinks (Latest / sample links)

Primary referrers:

- **delwebbnorthranchhomes.com** (sitewide footer “Other communities” → Craig Ranch) — majority of rows
- nexuspages.com directory listing
- idcrawl.com/jan-duffy
- nowmobileauto.com (local business mention)

**Finding:** Del Webb linked `https://craigranchhomes.com` (apex). Fixed to `https://www.craigranchhomes.com` so crawls land on the canonical host without a hop.

**Craig Ranch reciprocal:** Footer now lists sister community links (including Del Webb) with HTTPS www URLs for network topical signals—without diluting Craig Ranch NAP.

## 4. What not to do from these exports

- Do not remove apex redirects (would break old links).
- Do not invent Product ratings to silence a cleared Product report.
- Do not treat “Page with redirect” count of 3 as a crawl budget emergency.
