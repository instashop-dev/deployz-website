# Compare pages: how to add a page

This folder holds the copy of the `/compare/` pages. The plan is `docs/COMPETITOR_PAGES_PLAN.md`. Read sections 5 (template), 6 (data model) and 7 (claim rules) before you write a page.

## Data model

| What | Where | Notes |
| --- | --- | --- |
| Competitor facts | `src/content/competitors/<slug>.yaml` | One file for each product. Each fact has a `value` and a `source` URL. The hub, every page, `/llms-full.txt` and the battle cards read this file. |
| Page copy | `src/content/compare/<slug>.yaml` | One file for each page. The page names its competitors by slug. Do not copy a competitor fact into the page copy. |
| Deployz facts | `src/lib/compare-facts.ts` | The Deployz column. Prices come from `src/lib/site.ts`. Each value must also be on `/llm-info/`. |
| Schema | `src/content.config.ts` (`competitors`, `compare`) | Lengths, formats and the "vs" rules. |
| Publication rules | `src/lib/compare.ts` | One check for routes, the sitemap and the llms files. |
| Layout | `src/components/site/compare/`, `src/pages/compare/[...slug].astro` | |

Page formats (`format`):

- `vs`: `/compare/<slug>/`, "Deployz vs X". Exactly one competitor. The title starts with "Deployz vs ".
- `alternatives`: `/compare/<slug>/`, "X alternatives". The first competitor is X.
- `build-vs-buy`: `/compare/<slug>/`, Deployz vs do it yourself. No competitors. It needs `reviewedBy` and `lastReviewed`.
- `hub`: `/compare/`. One file only (`hub.yaml`).

## Publication rules

- A file has `draft: true` by default. A draft is not built in production. It is not in the sitemap, `/llms.txt` or `/llms-full.txt`.
- A `vs`, `alternatives` or `build-vs-buy` page is public only when the page and all its competitors have `draft: false`.
- The hub is public when `hub.yaml` has `draft: false`. It shows only the published competitors. Until then, `/compare/` is not built, so production has no empty hub. Other pages do not link to `/compare/` in their breadcrumb until the hub is built.
- `npm run dev` shows all drafts, with a "Draft preview" notice and `noindex`. Open `http://localhost:4321/compare/` or `http://localhost:4321/compare/<slug>/`.
- `example-platform.yaml`, `deployz-vs-example-platform.yaml` and the text in `hub.yaml` are fixtures. Example Platform is not a real product. Keep the fixtures as drafts. Replace the hub text before you publish the hub.

## Add a "Deployz vs X" page

1. Copy `src/content/competitors/example-platform.yaml` to `src/content/competitors/<x>.yaml`. Set `slug`, `name`, `url` and `tier`.
2. Fill in the facts from primary sources only: the product's docs, pricing page, security page, changelog or `llms.txt`. Each fact gets a `source` URL. If a fact is not public, leave it out: the table shows "Not confirmed". For a price, set `unitPrice` and `unit`. The page calculates a total only when `unit` is `deployment` or `environment`. If the price is a starting price ("starts at", "from"), also set `priceIsMinimum: true`: the page then prints "from $500 a month", not an exact total.
3. Set `lastChecked` to the date of the check and `checkedBy` to the name of the person who checked.
4. Copy `src/content/compare/deployz-vs-example-platform.yaml` to `src/content/compare/deployz-vs-<x>.yaml`. Write the copy: `title`, `seoTitle` (60 characters or less), `description` (150 characters or less), `shortAnswer`, `sections` (each with `chooseDeployz` and `chooseOther`), `whenOtherBetter`, `whenDeployzBetter`, `moving` and 3 to 5 `faq` items. The page has no separate sources list: each competitor fact links to its source in the table.
5. Write competitor facts in neutral words. Inside a table cell, text about a competitor can use words such as "SOC 2" or "beta", because the site tests skip elements marked `data-competitor-fact`. Page copy (`sections`, `faq` and the other fields) gets the full Deployz claim checks.
6. Run `npm run compare:lint`, `npm run dev` and look at the page.
7. Get the claims report from a second reviewer (plan, section 7, rule 8).
8. To publish, set `draft: false` in the competitor file and in the page file. Then run `npm run compare:lint`, `npm run check`, `npm run build` and `npm run test:e2e`.

## Keep the facts current

- `npm run compare:lint` fails when a published competitor has a fact without an https source, no `checkedBy`, or a `lastChecked` date older than 120 days. It warns after 90 days. CI and the release checks run it.
- The date check is not in `astro build`. An old date does not block an urgent site fix.
- To update a fact, change the competitor file and set `lastChecked`. Every page that names the competitor gets the change. The sitemap `lastmod` of those pages uses the newer of the git date and `lastChecked`.
- Tracked links: each page has `data-cta="compare-<slug>-signup"` and `data-cta="compare-<slug>-readiness"` (`compare-hub-…` on the hub).
