# GSC Insights → query alignment (2026-12-07)

Source: Search Console Performance Insights (sc-domain:craigranchhomes.com), ~28-day window pasted 2026-12-07.

## Snapshot

| Metric | Value |
| --- | --- |
| Clicks | 12 |
| Impressions | 678 (↓24%) |
| Top country | United States (>99%) |

### Top pages (clicks)

1. `/` — 5
2. `/craig-ranch-hoa` — 4 (↑100%)
3. `/neighborhood` — 3 (↑50%)

### Rising queries (clicks)

- `craig ranch houses` — 2 (↑100%)
- `craig homes` — 1 (previously 0)
- `craig ranch community association` — 1 (previously 0)

## Interpretation

Impressions dipped while HOA and neighborhood gained click share. Query language is literal: searchers say **houses** and **community association**, not only “homes” / “HOA.” Align title, H1, FAQ, and keywords on the pages already winning clicks so CTR can improve without inventing thin new URLs.

## Changes shipped

- **HOA** (`/craig-ranch-hoa`): title/H1/FAQ/schema use “community association”; FAQ explains address-level association variance.
- **Homes** (`/homes`): title/H1/description target “Craig Ranch houses”; FAQ for houses search intent.
- **Home + neighborhood**: meta descriptions/keywords include houses / craig homes; neighborhood FAQ covers house types.
- Related-links label for HOA updated to match.

## Guardrails

- No self-serving AggregateRating.
- Fair Housing: square footage, amenities, named schools, commute—no protected-class proxies.
- Keep canonical host `https://www.craigranchhomes.com`.
