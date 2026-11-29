# SEO Audit — Private Mount Batur Jeep Tour

- **URL:** https://www.sekarbaliactivity.com/tours/batur-sunrise-jeep-tour
- **Scope:** single-page audit (on-page, technical, schema, images, content, GEO), plus a light check of the 10 other jeep URLs in the sitemap for cannibalization.
- **Date:** 2026-10-08
- **Evidence:** live HTML fetch + `parse_html.py`, `readability.py`, `social_meta.py`, `redirect_checker.py`, `robots_checker.py`, `security_headers.py`, `llms_txt_checker.py`, sitemap fetch, GitHub commit statuses, and the source on `origin/main`.

## A) Audit Summary

**Overall: ~59 / 100 — Needs Improvement (score confidence: Medium).** No Core Web Vitals or Search Console data was available. The technical base is strong; the score is pulled down by stale live content, stock-only imagery, a title that duplicates a blog post, and schema details.

**Top 3 issues**
1. **The live page shows old prices and the old itinerary.** The production deploy of the PR #210 merge (`7fc5c54`) and the README commit after it (`cb90c7f`) were both **blocked by Vercel**. Live: "2M for 2 · 750K", itinerary "Sunrise → Return to Base Camp → Meal". Actual offer: 2.3M for 2 / 2.85M for 3, viewpoint → black lava, breakfast included.
2. **Every image is Unsplash stock.** That covers the hero, OG image, schema image and all 4 gallery images, and the hero repeats as the first gallery photo. There is no first-hand photo evidence on a page that competes on trust. Real guest photos exist in PR #209 (still open).
3. **The title duplicates the money blog post.** The tour page is "Batur Jeep No Hike | 2M for 2 · 750K"; `/blog/mount-batur-sunrise-jeep-tour-guide-2026` is "Batur Jeep No Hike | From 750K". The tour title also omits "Mount", "sunrise" and the brand.

**Top 3 opportunities**
1. Unblock the deploy (authorise in Vercel or redeploy `main`). That alone fixes prices, itinerary and dateModified everywhere: on-page, in the JSON-LD, the OG tags and llms content.
2. Swap the stock hero/OG/gallery for the real jeep photos, which makes the page visibly first-hand.
3. Retitle the tour page around "Mount Batur Sunrise Jeep Tour", and give the blog guide a distinct informational title.

## B) Findings Table

| Area | Severity | Confidence | Finding | Evidence | Fix |
|---|---|---|---|---|---|
| Content / Trust | ⚠️ Warning (top priority) | Confirmed | The live page shows outdated prices and itinerary | Live title "2M for 2 · 750K"; JSON-LD sit-in offer `price: 1000000`; GitHub status for `7fc5c54` and `cb90c7f` = "Vercel: Deployment was blocked"; the last successful prod deploy was `85bdef2` (#208) | Authorise the blocked deployment in Vercel (or redeploy `main` from the dashboard). Long-term, link the `dewaprabawa` GitHub account to the `sekarbaliactivity` Vercel team so commits it authors deploy |
| Images / E-E-A-T | ⚠️ Warning | Confirmed | Hero, OG, schema image and gallery are all Unsplash stock | `heroImage.url` and all 4 `gallery[].url` are `images.unsplash.com/...`; `og:image` is the same Unsplash URL; gallery[0] = hero | Use real Sekar Bali jeep photos (e.g. `/images/adventures/batur-jeep-*.jpg` from PR #209) for the hero (16:9 crop), the OG image (1200×630) and the gallery; merge PR #209 |
| On-page | ⚠️ Warning | Confirmed | Title is near-identical to a blog post's | Tour: "Batur Jeep No Hike \| 2M for 2 · 750K". Blog guide: "Batur Jeep No Hike \| From 750K" | Make the tour own the commercial query and the blog own the informational one (see Action Plan) |
| On-page | ⚠️ Warning | Confirmed | Title misses the main entity and modifiers | 36 chars live / 44 on `main`; no "Mount", "sunrise", "Bali" or brand | e.g. "Mount Batur Sunrise Jeep Tour, No Hike \| 2.3M for 2" (51 chars) |
| Schema | ⚠️ Warning | Confirmed | Kintamani Day price disagrees between the buttons and the offers | Booking buttons: "Private Kintamani Day — Jeep IDR 1.450.000"; JSON-LD offer and copy: 1,300,000. The bookable has `minPax: 2`, and `getListPrice` returns the 1-guest tier (1.45M), which nobody can book | Show the 2+ rate (1.3M) on Kintamani buttons (use qty 2 for `kintamani-day` in `getListPrice`, as jeep already does) |
| Schema | ⚠️ Warning | Confirmed | Breadcrumb level 2 is a fragment URL | `"item": "https://www.sekarbaliactivity.com/#experiences"` | Point it to `https://www.sekarbaliactivity.com/experiences` (a real, indexable page) |
| Schema | ⚠️ Warning | Confirmed | Offer prices are per person but named as group packages | `"name": "Sit-in private jeep — 2 guests (minimum)", "price": 1000000` (after #210: 1,150,000 for a 2.3M package) | Add `priceSpecification` with `unitText: "per person"` and `eligibleQuantity` (minValue 2), or price the 2-guest package as a total |
| Schema | ℹ️ Info | Confirmed | The itinerary mixes three products in one list | 16 `ListItem`s covering sunrise, sunset and Kintamani Day in one sequence (on `main`: 2 jeep steps + 6 Kintamani steps) | Keep TouristTrip itinerary to the jeep (viewpoint → black lava); describe Kintamani Day as its own `Offer`/`subTrip` |
| Content | ⚠️ Warning | Confirmed | FAQ content is duplicated on the page | 12 Q&A in the "facts AI can cite" block plus 5 in "Frequently Asked Questions"; duplicates include "What is the tracking jeep sunrise variant?", sunset booking and price; 55 H3s; 4,336 words | Merge into one FAQ block; keep the GEO facts block to TLDR + price table |
| Performance | ⚠️ Warning | Likely | The hero (the likely LCP element) is not prioritised | Hero `<Image ... priority>` in `tours/[slug]/page.tsx`; rendered `<img>` has no `fetchpriority`; the only image preload in `<head>` is `logo.png`. Next 16 docs: "`priority` has been deprecated in favor of `preload`" | Replace `priority` with `preload` (or `fetchPriority="high"`) on the tour hero; applies to every tour page |
| Performance | ℹ️ Unknown | — | Core Web Vitals not measured | PageSpeed Insights API rate-limited (2 retries) | Re-run PSI later or with an API key; check the GSC CWV report |
| Technical | ✅ Pass | Confirmed | Indexable, canonical, no redirects | 200 in 209 ms, 0 hops; `index, follow`; self-canonical; `lang="en"`; in `sitemap.xml` | — |
| Technical | ✅ Pass | Confirmed | Security headers | HTTPS, HSTS preload, CSP, XFO, nosniff, Referrer-Policy, Permissions-Policy (100/100) | — |
| Technical / GEO | ✅ Pass | Confirmed | Crawlers and AI discovery | robots.txt allows Googlebot and all major AI bots; sitemap declared; `llms.txt` + `llms-full.txt` (100/100); WebPage `speakable` | — |
| On-page | ✅ Pass | Confirmed | H1, URL, meta description | One H1 "Private Mount Batur Jeep Tour"; descriptive hyphenated slug; description 125 chars live, 152 on `main` with prices | — |
| Social | ✅ Pass | Confirmed | OG / Twitter complete | All OG and Twitter tags present, 1200×630 image (social score 92) | Swap the image for a real photo (see above) |
| Images | ✅ Pass | Confirmed | Alt text and formats | 7/7 images have descriptive alt text; `next/image` serves AVIF/WebP; below-fold images lazy | — |
| Internal links | ✅ Pass | Confirmed | Strong cluster support | 8 jeep articles/planner each link to the tour 5–12×; all self-canonical | — |
| Content | ✅ Pass | Confirmed | Readable, specific, fresh | Flesch 64.7, grade 8.2; concrete IDR tables, pickup times, driver quotes section; `dateModified` present | — |

## C) Category Scores (directional)

| Category | Weight | Score | Why |
|---|---|---|---|
| Technical SEO | 25% | 81 | Clean indexing, security, robots, sitemap (+); production deploy blocked (−) |
| Content Quality | 20% | 47 | Deep, specific, readable (+); stale live prices, stock-only visuals, duplicated FAQ (−) |
| On-Page SEO | 15% | 47 | H1, URL, canonical, cluster links (+); title short, missing entity, duplicated by a blog post (−) |
| Schema | 15% | 40 | TouristTrip + AggregateOffer + Breadcrumb + WebPage (+); Kintamani price mismatch, fragment breadcrumb, ambiguous per-person offers, stock image (−) |
| Performance | 10% | n/a | PSI rate-limited; hero priority hint likely missing |
| Images | 10% | 62 | Alt text, AVIF/WebP, lazy loading (+); 100% stock, hero duplicated in gallery (−) |
| GEO | 5% | 80 | llms.txt, facts block, speakable, AI crawlers allowed (+); live facts stale (−) |

Overall ≈ 59 (re-weighted over the 90% with data).

## D) Unknowns and Follow-ups

- **Core Web Vitals:** re-run `pagespeed.py --strategy mobile` (or with an API key) to confirm the LCP impact of the missing hero priority.
- **Cannibalization:** confirmed at title level only. Check GSC → Performance → query "mount batur jeep tour" / "batur jeep no hike" to see whether the tour page and `/blog/mount-batur-sunrise-jeep-tour-guide-2026` swap rankings.
- **Rich results:** run Google's Rich Results Test on the live URL after the deploy to confirm TouristTrip/Product parsing and that offer prices match visible prices.
- **Reviews:** there is no `aggregateRating` / `review`. Only add these if real, first-party reviews are shown on the page (never self-serving or invented ratings).

## Environment Limitations

- PageSpeed Insights API returned "Rate limited" (retried twice), so no CWV values are reported.
- No Search Console or analytics access, so no traffic, ranking or indexing-coverage claims are made.
