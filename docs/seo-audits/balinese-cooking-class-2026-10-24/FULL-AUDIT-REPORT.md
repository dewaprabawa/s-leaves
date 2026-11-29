# Cooking class page audit

Scope: single-page SEO + GEO audit of https://www.sekarbaliactivity.com/tours/balinese-cooking-class
Fetched: 2026-10-24, HTTP 200. Score confidence: Medium (PageSpeed Insights was rate-limited).

## A) Audit summary

Overall: **Good (about 76/100)**. Do not rewrite this page. It is already indexable, on-intent, and citable. A title, H1, or URL change would make Google recrawl a page that does not need a new identity.

Top issues

1. Warning, Likely. Sekar’s published rate (shared IDR 450,000, private IDR 1,000,000 / 2,000,000) does not match the operator site snippet for Tumang (shared IDR 444,950, private IDR 700,000 / 1,400,000). AI answers will prefer the operator’s number if they disagree.
2. Warning, Confirmed. `AggregateRating` 5.0 / 1,500 reviews is attached to Sekar’s Product. Those reviews are TripAdvisor reviews of Tumang, not first-party Sekar reviews.
3. Info, Confirmed. The visible H2 “Cooking class Ubud — facts AI can cite” is written for machines. Google’s own AI guidance says write for people.

Top opportunities

1. Keep the URL, title, and H1. They already match “cooking class Ubud” plus price and free pickup.
2. If the Sekar sell rate is intentional, say “booked with Sekar” next to the price so it does not fight Tumang’s board.
3. Judge the page in Search Console (queries, position, CTR), not by waiting for a recrawl after a cosmetic edit.

## B) Findings

| Severity | Confidence | Finding | Evidence | Impact | Fix |
|---|---|---|---|---|---|
| Pass | Confirmed | Page is indexable | `meta robots` = index, follow. Canonical is the same URL. HTTP 200. | Google can keep the URL. | No change. |
| Pass | Confirmed | Title and H1 match the query | Title `Cooking Class Ubud \| Tumang · Free Pickup 450K` (46 characters). One H1: `Tumang Bali Cooking Class near Ubud`. | Clear SERP identity. | Leave both. A rewrite resets the snippet. |
| Pass | Confirmed | Description is in range | 149 characters. Names Tumang, market tour, 10+ dishes, max 8, IDR 450,000, free Ubud pickup. | Usable snippet. | Leave it. |
| Pass | Confirmed | Price is extractable | Visible table plus `AggregateOffer` lowPrice 450000, highPrice 2000000, four `Offer` nodes. | AI and Google can quote a number. | Only edit the numbers if the sell rate changed. |
| Warning | Likely | Price may disagree with Tumang’s own site | Web search snippet for tumangbaliclass.com on 2026-10-24: shared IDR 444,950; private IDR 700,000 for 1 adult and IDR 1,400,000 for 2. This page says 450,000 and 1,000,000 / 2,000,000. Direct fetch of Tumang timed out, so this is not confirmed from their HTML. | If both numbers circulate, AI cites the operator and guests think Sekar is wrong or marked up. | Confirm the live Tumang board. If Sekar’s rate is the real checkout price, label it as the Sekar booking rate. If it is stale, change only the figures. |
| Warning | Confirmed | Review markup is third-party | JSON-LD `aggregateRating.ratingValue` 5, `reviewCount` 1500 on the Product named Tumang Bali Cooking Class. Page copy attributes Traveler’s Choice 2026 to TripAdvisor. | Google can ignore or distrust self-serving ratings that are not your own reviews. | Keep the TripAdvisor sentence in prose with the outbound link. Do not add more review schema. |
| Pass | Confirmed | FAQ rich-result markup was not added | Nine `Question` nodes. No `FAQPage`. | Correct. FAQ rich results are not a commercial tactic. | Do not add FAQPage. |
| Pass | Confirmed | GEO files exist and bots are allowed | `llms.txt` HTTP 200, quality score 100/100 from the checker. `llms-full.txt` found. robots.txt allows GPTBot, ClaudeBot, PerplexityBot, Google-Extended. | Assistants can read the site. | No new AI file. |
| Info | Confirmed | One heading talks to machines | H2 text: `Cooking class Ubud — facts AI can cite`. | Harmless for ranking. Slightly unnatural for a person. | Rename later to `Cooking class in Ubud — quick facts` when you next edit this page. Not a reason to ship a change now. |
| Warning | Confirmed | Source photos are heavy JPEGs | `public/images/cooking/satay-class.jpg` is 357KB. Several others are 250–295KB. The live page serves them through `/_next/image`, and every content image has alt text. | Possible LCP cost. Not measured: PageSpeed was rate-limited. | Do not re-upload for SEO. Convert the hero to a smaller file only if Search Console shows a poor LCP URL. |
| Unknown | Hypothesis | Core Web Vitals | PageSpeed Insights returned `Rate limited by Google API`. | Cannot score LCP, INP, or CLS. | Check the URL in Search Console → Core Web Vitals, or rerun PageSpeed later. |
| Pass | Confirmed | Social tags are complete | og:title, og:description, og:image 1200×630, og:url, twitter:card summary_large_image. | Shares keep the right image. | No change. |
| Info | Confirmed | English only | `lang=en`. No hreflang. | Correct for a single-language site. | Do not add hreflang. |

## C) Scores

| Category | Score | Why |
|---|---|---|
| Technical SEO | 90 | Indexable, self-canonical, sitemap declared in robots.txt, AI crawlers allowed. |
| Content | 82 | Real chef, menu, group cap, pickup rule, and a price table. Penalty for the possible price conflict with the operator site. |
| On-page SEO | 88 | One H1, keyword in title, description in range. Title is a little short of 50 characters and that is fine. |
| Schema | 78 | Product + offers are useful. Third-party AggregateRating is the deduction. |
| Images | 80 | Alt text is complete. Source JPEGs are larger than ideal. |
| GEO | 84 | Citable answer block, llms.txt, allowed bots. Price disagreement is the GEO risk. |
| Performance | Unknown | PageSpeed rate limit. |

Weighted total excluding performance: about **76/100 (Good)**.

## D) How to tell a good page from a bad page

Google’s crawl delay is not a quality score. A good page can sit unmoved for weeks. A bad page does not become good because you change the title and wait.

Check these without waiting for a recrawl:

1. Can Google keep the URL? HTTP 200, `index, follow`, canonical equals the URL you want in Google. This page passes.
2. Does the page answer the query in the first screen? Price, what’s included, where, and how to book. This page passes.
3. Is there one URL for the query? This money page should stay the only “book the class” URL. The vegetarian article and the price calculator can support it. Do not publish a second cooking-class tour page.
4. Are the facts stable? Chef, max 8, free Ubud pickup, morning market vs afternoon. Those are worth keeping.
5. Would a stranger trust the number? Open the operator’s own price and this page side by side. If they differ, that is the only edit that matters.
6. Is it actually getting searches? That answer is only in Google Search Console: impressions, average position, and CTR for this URL. A quiet page with good content is a competition or demand fact, not a reason to rewrite.

Change the page when one of these is true: it cannot be indexed, the price or place is wrong, two URLs fight for the same query, or Search Console shows impressions with a very low CTR on a misleading title. Do not change it because a crawl “has not happened yet.”

## E) Environment limits

- PageSpeed Insights was rate-limited. Performance score is Unknown.
- Tumang’s live HTML fetch timed out. The 444,950 / 700,000 comparison comes from a search snippet, confidence Likely.
- No Search Console export was available, so rankings and CTR are Unknown.
- Sitemap child files were not fully parsed after the Tumang fetch hung. robots.txt does declare `https://www.sekarbaliactivity.com/sitemap.xml`.
