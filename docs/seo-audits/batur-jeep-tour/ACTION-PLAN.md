# Action Plan — Private Mount Batur Jeep Tour SEO

Ordered by impact and dependency. See `FULL-AUDIT-REPORT.md` for evidence.

## 1. Immediate (do today)

1. **Unblock the production deploy** *(owner: you, in Vercel)*
   - Vercel → project `s-leaves` (team `sekarbaliactivity`) → Deployments → authorise the blocked deployment for `7fc5c54` / `cb90c7f`, or "Redeploy" the latest `main`.
   - Long-term fix: add the `dewaprabawa` GitHub account to the Vercel team, so commits it authors aren't blocked.
   - Result: live prices (2.3M / 2.85M), the viewpoint → black lava itinerary, breakfast/lunch wording, JSON-LD offers and `dateModified` all update.

## 2. Quick wins (≤ 1 hour each)

2. **Retitle the tour page** (`seoTitle` in `src/data/tours.ts`)
   - Suggested: `Mount Batur Sunrise Jeep Tour, No Hike | 2.3M for 2` (51 chars).
   - Retitle the blog guide `/blog/mount-batur-sunrise-jeep-tour-guide-2026` to an informational angle, e.g. `Mount Batur Jeep Tour Guide 2026: Times, Route, Tips`, so the two pages stop sharing "Batur Jeep No Hike".
3. **Fix the Kintamani Day button price**
   - `getListPrice('kintamani-day')` returns the 1-guest tier (1.45M), but the bookable is `minPax: 2`. Use qty 2 for `kintamani-day` (as jeep already does) so buttons show 1.3M, matching the copy and JSON-LD.
4. **Fix the breadcrumb URL**
   - Level 2 `https://www.sekarbaliactivity.com/#experiences` → `https://www.sekarbaliactivity.com/experiences` in the tour page BreadcrumbList.
5. **Prioritise the hero image**
   - In `src/app/(frontend)/tours/[slug]/page.tsx`, replace the deprecated `priority` prop with `preload` (or `fetchPriority="high"`) on the hero `<Image>`. This helps LCP on every tour page.

## 3. High impact (this week)

6. **Replace stock photos with real ones**
   - Merge PR #209 (guest photo grid).
   - Set `heroImage` to a real jeep photo (16:9 crop, ≥1200 px wide) and add a 1200×630 crop for OG/schema.
   - Replace the 4 Unsplash `gallery` images with real Sekar Bali photos (black lava, crater-rim sunrise, jeep, guests), with new filenames because `/images` is cached immutably.
7. **Clarify per-person offers in JSON-LD**
   - Add `priceSpecification: { "@type": "UnitPriceSpecification", price, priceCurrency: "IDR", unitText: "per person" }` and `eligibleQuantity: { minValue: 2 }`, or express the 2-guest sit-in offer as the 2,300,000 package total.

## 4. Strategic / maintenance

8. **Deduplicate the FAQ**
   - Merge the 12 "facts AI can cite" Q&As and the 5 "Frequently Asked Questions" into one block. Keep the GEO block to the TLDR and price table. This trims repetition from ~4,300 words and 55 H3s.
9. **Simplify the TouristTrip itinerary**
   - Keep the jeep itinerary (viewpoint → black lava). Model Kintamani Day as its own offer/sub-trip instead of 6 extra steps in the same list.
10. **Verify after deploy**
    - Rich Results Test on the live URL; PageSpeed mobile run; GSC query check for "mount batur jeep tour" across the tour page and the blog guide.
