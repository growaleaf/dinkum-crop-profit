# Dinkum Crop Profit Calculator

Static page. Shows every crop's season, days to grow, regrow interval, seed cost, sell price, profit per harvest and profit per day. Click a column header to sort, or filter by season. A planner below lets you pick a season, a plot count and days available to see total profit per crop for that run.

## Data

Parsed from `../source_bloxodes.html` (bloxodes.com/wiki/dinkum/crops, page states "Updated on November 18, 2026", fetched 2026-11-30) via `../parse.py` into `../parsed.json`, then embedded in `data.js`.

16 crops covered by the source, grouped by season: Year-round 3, Spring 2, Spring and Summer 2, Summer 3, Summer and Autumn 1, Autumn 2, Autumn and Winter 1, Winter 2. All parsed, no anomalies. Prices follow the source as published, including the two outsized seed costs on Coffee Bean (13,600 Dinks) and Mighty Spread (300,000 Dinks) &mdash; both net negative at current sell price. Figures are not adjusted or sanity-corrected; they are reported as scraped.

Profit per harvest is sell price minus seed cost. Profit per day divides that by days to grow, counting only the first harvest &mdash; it understates regrow crops, which keep earning without buying a new seed. The planner computes a season total instead: single-harvest crops are replanted (new seed cost) every time they fit in the days available; regrow crops are bought once and regrow on the interval the source states.

## Files

- `index.html` &mdash; the page
- `data.js` &mdash; the 16 crops' data plus the shared `computeHarvests` planner function (also usable from Node via `module.exports`)
- `test.js` &mdash; known-answer tests, run with `node test.js`

## Caveat

Single source, game version unstated. Seed cost and sell price may change with in-game shop updates. Verify in game before committing real playtime.
