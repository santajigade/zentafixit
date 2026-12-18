# Daily guide run (2 guides per day)

Run this once per day. Work in the repo clone at /home/claude/zentafixit.

## 1. Set up
1. `cd /home/claude/zentafixit && git pull && npm ci`
2. Read `AUTHORING.md` and `design/batch2-brief.md` (the writing rules) in full, and two example posts: `src/content/blog/gfci-outlet-keeps-tripping.md` and `src/content/blog/breaker-keeps-tripping.md`.
3. Every guide needs 2 or 3 authority links (AUTHORING.md "Authority links"; checked URLs in `design/authority-urls.txt`, verify any new one with WebFetch and add it there). Verified own-site link lists: `design/calc-urls.txt` and `design/ib-urls.txt` (use these paths instead of the /home/claude/... paths mentioned in older briefs). Internal links: only to guides that exist in `src/content/blog/` (URL `/<category>/<slug>/`).

## 2. Pick today's topics (seasonal first)
Santaji's decision (2026-11-30): put seasonal topics first so guides have a better chance in Google Discover.
1. Check today's month (US seasons). Examples: Dec to Feb furnaces, heat pumps, frozen pipes, space heaters, generators, ice dams, holiday lights; Mar to May sump pumps, AC tune-ups, lawn equipment, allergies and air quality; Jun to Aug AC not cooling, dehumidifiers, storms and power outages, pools; Sep to Nov furnace startup, smoke and CO alarms, gutters, winterizing.
2. Of today's 2 guides, make at least 1 fit the current season. (Santaji cut the daily count from 4 to 3 on 2026-11-30 and from 3 to 2 on 2026-12-09.) Take seasonal topics from anywhere in the unchecked lines of `design/topic-queue.md` first, then fill the rest with the first unchecked lines in order. Skip any line that is clearly out of season (for example AC topics in winter) and leave it unchecked for later.
3. If the queue has fewer than 2 unchecked seasonal topics, add new high-search-volume US seasonal problems to the `## Seasonal` section of the queue first (slugs must not clash with existing guides or subcategory slugs, categories must exist in `src/data/categories.ts`), then pick from them.
4. If fewer than 2 unchecked lines remain overall, add new high-search-volume US home and tech problems to the queue (spread across categories).
5. Keep titles plain and accurate (no clickbait): Discover penalizes sensational titles.

## 3. Write each guide
For each topic: the `.md` guide, 2 diagrams in `public/images/posts/<slug>-<name>.svg`, and a featured image `design/featured/<slug>.svg`, exactly as the rules say. Troubleshooting posts keep the default; explainer or how-to posts get `fixcheck: false`. Set `pubDate` to today. Auto-approve (Santaji's decision, 2026-11-08): add `reviewedBy: Santaji Gadepatil` and `reviewedDate: <today IST>` right after `pubDate` so the guides publish immediately.

## 4. Render and check
1. `node design/render-featured.cjs`, then convert each new PNG in `public/images/featured/` to `.webp` (quality 82) and `.jpg` (quality 85) with Pillow, and delete the PNGs.
2. No em or en dashes in any new file.
3. `rm -rf .astro node_modules/.astro && npx astro build --outDir dist-preview` must succeed, and each new guide must be in the output.
4. Serve dist-preview, open each new guide in Playwright, and check: 2 diagrams, featured image, troubleshooter buttons, no text running past a diagram edge or overlapping other text. Fix anything you find.
5. Tick the 3 topics `[x]` in `design/topic-queue.md`.

## 5. Publish
Commit with message `Add 2 guides: <slugs>` (use the real count if any were left out) and push to main. The push deploys to the live site via GitHub Actions ("Build and deploy to Hostinger"); confirm that run succeeds. Never push a failing build. If a guide cannot pass every check, leave it out (do not tick it) and publish the rest.

## 6. Report
Send Santaji a short message: the titles with live URLs (`https://zentafixit.com/<category>/<slug>/`), any facts worth checking, anything skipped, and a reminder to request indexing in Google Search Console. Keep it short and use no dashes.
