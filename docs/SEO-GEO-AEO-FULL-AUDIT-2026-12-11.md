# SEO / AEO / GEO Full Suite — Sekar Bali Activity

**Date:** 2026-12-11  
**Site:** https://www.sekarbaliactivity.com  
**Scope:** AI visibility · citability · keywords · competitors · GEO copy · booking conversion  
**seo:guard:** Passed (226 URLs unchanged)

---

## Executive verdict

Technical GEO and money-page citability are already strong. The bottleneck is still **WhatsApp conversion** (ChatGPT/`/book` deep links and sticky send), not more blog volume. This pass shipped booking deep-link collapse + one-tap price WhatsApp, cleaned GEO H2 labels, and refreshed the competitive/keyword map.

---

## 1) AI visibility baseline

### Technical (Measured)

| Check | Status |
|-------|--------|
| Homepage title / meta / OG | Present |
| Homepage JSON-LD blocks | 28 |
| `/robots.txt` AI bots (GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended, …) | Allowed |
| `/llms.txt` · `/sitemap.xml` | 200 |
| Indexed SEO lock (`seo:guard`) | Pass |

### Platform readiness (Estimated — structural, not live share-of-voice)

| Surface | Readiness | Notes |
|---------|----------:|-------|
| Google AI Overviews / AI Mode | 84 | Money pages + IDR tables + LocalBusiness |
| ChatGPT (web search) | 86 | Already ~22% of sessions (GA4 Sept–Oct); `/book` + `llms.txt` |
| Perplexity | 78 | Bots allowed; low session share — ignore until WA converts |
| Gemini | 82 | Google-Extended allowed |
| Copilot / Bing | 72 | IndexNow unused; not priority |

### Brand / query footprint (Measured via web SERP + site presence)

| Query theme | Sekar presence | Label |
|-------------|----------------|-------|
| ATV Ubud price / All New | Own blog + tour rank in SERP mix | Measured |
| ATV vs Kuber | Own spoke + competitor desks | Measured |
| Mount Batur jeep no hike | Competitors dominate price SERP; Sekar money page exists | Measured |
| Cooking class Ubud / Tumang | tumangbaliclass.com owns direct brand; Sekar books same kitchen | Measured |
| Brand “Sekar Bali Activity” | Homepage, `/book`, `/pricing.md` indexed | Measured |

**Live ChatGPT / Perplexity / AI Mode prompt panel:** not run this session (no authenticated probe). Treat readiness as **Estimated**. Re-test monthly prompts from the marketing plan after WA events have a week of data.

---

## 2) Citability scores (Estimated from live HTML 2026-12-11)

Rubric: Answer blocks 30% · Self-containment 25% · Structure 20% · Stats 15% · Uniqueness 10%.

| Page | Overall | Coverage note |
|------|--------:|---------------|
| `/tours/bali-atv-adventure` | **88** | Definition-first open + dense IDR + GEO H2 |
| `/tours/atv-rafting-combo` | **86** | Flagship floors 1.25M + mix rules |
| `/tours/balinese-cooking-class` | **87** | Petulu / pickup / promo tiers clear |
| `/tours/batur-sunrise-jeep-tour` | **85** | Strong TL;DR; H2 now “2026 facts” |
| `/tours/ubud-ricefield-cycling-tour` | **84** | Promo 550K + free pickup; H2 cleaned |
| `/blog/bali-atv-all-new-bali-adventure-location-guide` | **79** | Spoke handoff to money URL in first screen |
| `/book` (no params) | **55** | Catalog UX, not answer article |

### Strongest blocks
1. ATV / combo TL;DR with Sedang venue + published floors  
2. Cooking class answer-first (pasar + Petulu + free pickup)  
3. Jeep no-hike definition (~1,350m viewpoint, not summit)

### Remaining GEO gaps
- Jeep SERP still crowded by cheaper “from 550–600K” desks — win on **private sit-in honesty + inclusions**, not cheapest claim  
- Cooking brand often resolves to tumangbaliclass.com — keep Sekar as booker with TripAdvisor / chef attribution  
- Unprompted AI citation share: **N/A** this run

### GEO copy shipped this pass
- Replaced visible “facts AI can cite” H2s with “2026 facts” across `activityGeo`, jeep block, park/workshop, dirt-bike GEO corpora (human-facing; same extractable content).

---

## 3) Keyword + competitor gap (refresh)

### Priority keyword clusters → pages

| Cluster | Intent | Own URL | Priority |
|---------|--------|---------|----------|
| ATV Ubud price / All New ATV | Commercial | `/tours/bali-atv-adventure` + price blogs | P0 protect |
| ATV + rafting Ubud | Commercial | `/tours/atv-rafting-combo` | P0 protect |
| Mount Batur jeep no hike | Commercial | `/tours/batur-sunrise-jeep-tour` | P0 — compete on private + inclusions |
| Cooking class Ubud price | Commercial | `/tours/balinese-cooking-class` | P0 |
| Ricefield cycling Ubud / free pickup | Commercial | `/tours/ubud-ricefield-cycling-tour` | P0 |
| Sedang vs Kuber | Informational → money | `/blog/bali-atv-vs-kuber-cave-2026` | Spoke OK |
| Rafting / tubing price | Commercial | existing price blogs | P1 |
| Jeep pickup times by area | Informational | **gap** (backlog) | Next spoke |

### Competitors (2026 SERP)

| Competitor | Threat | Gap vs Sekar |
|------------|--------|--------------|
| baliactivitytours.com | Same Sedang product shape, strong price tables | Parallel desk — differentiate on WhatsApp ops + combos |
| Kuber / basebali guides | Cave Premium narrative | Honest “we don’t sell Kuber” spokes already exist |
| Jeep desks (Balian, Mahayana, etc.) | Lower “from” stickers | Do **not** claim cheapest; stress private sit-in totals + pickup included |
| tumangbaliclass.com | Owns cooking entity | Sekar = booking channel; keep NAP/chef consistent |
| Aggregators (GYG / Klook) | Broad head terms | Win long-tail IDR + WhatsApp direct |

### Content gaps worth writing (only after `generate_lead` has data)

1. Mount Batur jeep pickup times by hotel area (Canggu / Seminyak / Ubud)  
2. Cooking class worth-it 2026 + vegetarian menu spoke  
3. Refresh ATV location blog CTA only — do **not** 301 while it still wins branded “All New” clicks  

---

## 4) GEO content optimizer summary

| Change | Before → After | Metric |
|--------|----------------|--------|
| GEO H2 labels | “facts AI can cite” → “2026 facts” | Estimated +2–4 citability (tone / extractability) |
| Money pages | Already answer-first + tables | Hold |
| FAQ schema | Keep Question nodes matching visible copy; no spam FAQPage for rich results | Hold |

**AI Query Coverage (Estimated):** P0 money queries have standalone answer blocks on-page. Citability probe vs unprompted citation: do not conflate.

---

## 5) Booking / WhatsApp implementation (shipped)

| Plan item | Status |
|-----------|--------|
| Collapse `/book?activity=` / `?combo=` to one SKU + Send on WhatsApp | **Shipped** |
| Sticky one-tap “WhatsApp this price” on money pages | **Shipped** (Consult secondary) |
| Email / phone optional on booking forms | **Shipped** (popup already optional; schema + BookingForm labels aligned) |
| Prefill WA with activity, URL, IDR, pickup | **Exists** + new `buildWhatsAppPriceSendUrl` |
| Consultation secondary | **Confirmed** |

### Ops still required (not code)
1. Confirm `generate_lead` in GA4 Realtime after one WA tap  
2. Instagram bio → money page (not `/experiences`)  
3. Tag WA chats: Google / ChatGPT / IG / Direct  
4. 15-minute reply SLA 08:00–20:00 WITA  

---

## 6) 30-day sequence (unchanged north star)

| Days | Focus | Done when |
|------|--------|-----------|
| 1–7 | Measure WA + bio + SLA | `generate_lead` visible |
| 8–14 | Deep-link `/book` + sticky send convert ChatGPT/Direct | Events by source |
| 15–30 | ATV blog → tour handoff check · 4 refreshes · LLM spot-check | First Events report |

**Do not:** paid ads before leads · new blog volume for its own sake · cheapest claims vs 235K–350K SERP · invent 999K packages.

---

## Files touched this pass

- `src/components/BookSalesCheckout.tsx` — focused deep-link checkout + sticky send  
- `src/app/(frontend)/book/page.tsx` — deep-link UX (H1 unchanged)  
- `src/components/TourBookingCard.tsx` — sticky WhatsApp this price  
- `src/lib/whatsapp.ts` — `buildWhatsAppPriceSendUrl`  
- `src/lib/validations/booking.ts` — email/phone optional  
- `src/components/BookingForm.tsx` — optional labels  
- `src/data/activityGeo.ts`, `dirtBikeBmdbGeo.ts`, `parkWorkshopGeo.ts`, `JeepGeoBlock.tsx` — H2 “2026 facts”

---

## Handoff

- **Primary next:** Verify one live WhatsApp tap → `generate_lead` in GA4 Realtime  
- **Then:** Monthly AI Mode + ChatGPT + Perplexity prompt panel (10–15 queries) with Cited / Referenced / Absent scores  
- **Content:** Jeep pickup-times spoke only after lead measurement exists  
