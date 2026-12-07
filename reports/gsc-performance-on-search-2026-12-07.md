# GSC Performance on Search — craigranchhomes.com (2026-12-07)

Export: last 3 months · Web · Chart totals ≈ **54 clicks / 2,852 impressions**.

## Highest-ROI gaps

| Query / page | Signal | Action |
| --- | --- | --- |
| `century communities craig ranch` | **121 impressions, 0 clicks**, pos ~22 | Own on `/community` + `/new-construction-craig-ranch` |
| `/community` | **603 impressions, 3 clicks (0.5% CTR)** | Title/H1/FAQ rewrite for Century Communities + community intent |
| `craig ranch homes for sale` | 43 impressions, 0 clicks, pos ~15.5 | Strengthen `/buy-craig-ranch-homes` + `/homes` |
| `craig ranch real estate agent` | 14 impressions, 0 clicks, pos ~38 | Tighten `/craig-ranch-realtor` title/description |
| `/` | 1,195 impressions, 2.1% CTR | Description mentions houses for sale + Century Communities |
| Insights queries | houses / community association | Covered in prior commit on this branch |

## Noise (do not chase)

- `ranch style homes…`, `cascina ranch`, `rancho circle`, street addresses like `4650 ranch house road` — brand/geo confusion, not Craig Ranch community intent.
- Generic `homes for sale near me` / Clark County — low relevance for hyperlocal NAP site.

## Shipped in this PR branch

1. Insights alignment (houses / community association) on HOA, homes, home, neighborhood.
2. Performance alignment: community + new construction for Century Communities; buy + realtor + home meta for for-sale / agent queries.

## Success check (next GSC pull)

- `/community` CTR moves off ~0.5% toward ≥2%.
- `century communities craig ranch` gains clicks or better average position.
- `/homes` and `/buy-craig-ranch-homes` pick up `craig ranch homes for sale` impressions→clicks.
