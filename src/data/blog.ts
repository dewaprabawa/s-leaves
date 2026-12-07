import { SITE_URL } from '@/lib/seo'
import { buildWhatsAppContactUrl } from '@/lib/whatsapp'
import { COOKING_JEEP_CLUSTER_POSTS } from './clusterPostsCookingJeep'
import { ACTIVITY_CLUSTER_POSTS } from './clusterPostsActivities'
import { JEEP_COOKING_CYCLING_CLUSTER_POSTS } from './clusterPostsJeepCookingCycling'
import { SWING_CLUSTER_POSTS } from './clusterPostsSwing'
import { ALOHA_CLUSTER_POSTS } from './clusterPostsAloha'
import { GRIYA_BEJI_CLUSTER_POSTS } from './clusterPostsGriyaBeji'
import { GIRLS_TRIP_CLUSTER_POSTS } from './clusterPostsGirlsTrip'
import { PARK_WORKSHOP_CLUSTER_POSTS } from './clusterPostsParkWorkshop'
import { RAFTING_TUBING_CLUSTER_POSTS } from './clusterPostsRaftingTubing'
import { MOTORBIKE_CLUSTER_POSTS } from './clusterPostsMotorbike'
import { YEAR_END_CLUSTER_POSTS } from './clusterPostsYearEnd'
import { ADVENTURE_GAP_CLUSTER_POSTS } from './clusterPostsAdventureGaps'
import { ATV_JEEP_KEYWORD_CLUSTER_POSTS } from './clusterPostsAtvJeepKeywords'
import { LICENSED_GUIDE_CLUSTER_POSTS } from './clusterPostsLicensedGuide'
import { ATV_PREMIUM_CLUSTER_POSTS } from './clusterPostsAtvPremium'
import { PRIVATE_SHUTTLE_CLUSTER_POSTS } from './clusterPostsPrivateShuttle'
import { CAVE_ATV_CLUSTER_POSTS } from './clusterPostsCaveAtv'
import { KECAK_CLUSTER_POSTS } from './clusterPostsKecak'
import { MARKET_VISIT_CLUSTER_POSTS } from './clusterPostsMarketVisit'
import { ATV_BOOK_CLUSTER_POSTS } from './clusterPostsAtvBook'
import { TIRTA_CLUSTER_POSTS } from './clusterPostsTirta'
import { INSURANCE_TRUST_CLUSTER_POSTS } from './clusterPostsInsuranceTrust'

export type BlogPost = {
  slug: string
  title: string
  excerpt: string
  content: string
  publishedAt: string
  author: string
  image: string
  /** Complete SERP title (≤60). When set, metadata uses absolute to skip the site-name template. */
  seoTitle?: string
}

export const BLOG_POSTS: BlogPost[] = [
  ...INSURANCE_TRUST_CLUSTER_POSTS,
  ...TIRTA_CLUSTER_POSTS,
  ...ATV_BOOK_CLUSTER_POSTS,
  ...MARKET_VISIT_CLUSTER_POSTS,
  ...KECAK_CLUSTER_POSTS,
  ...CAVE_ATV_CLUSTER_POSTS,
  ...PRIVATE_SHUTTLE_CLUSTER_POSTS,
  ...ATV_PREMIUM_CLUSTER_POSTS,
  ...LICENSED_GUIDE_CLUSTER_POSTS,
  ...ATV_JEEP_KEYWORD_CLUSTER_POSTS,
  ...ADVENTURE_GAP_CLUSTER_POSTS,
  ...YEAR_END_CLUSTER_POSTS,
  ...MOTORBIKE_CLUSTER_POSTS,
  ...RAFTING_TUBING_CLUSTER_POSTS,
  ...PARK_WORKSHOP_CLUSTER_POSTS,
  ...GIRLS_TRIP_CLUSTER_POSTS,
  ...GRIYA_BEJI_CLUSTER_POSTS,
  ...ALOHA_CLUSTER_POSTS,
  ...SWING_CLUSTER_POSTS,
  ...ACTIVITY_CLUSTER_POSTS,
  {
    slug: 'tandem-atv-ubud-price',
    title: 'Tandem ATV Ubud 2026: 1.1M for Two vs Two Singles 1.45M',
    seoTitle: 'Tandem ATV Ubud 1.1M · Two Singles 1.45M',
    excerpt:
      'Tandem ATV Ubud is IDR 1,100,000 for two on one bike. Two singles are IDR 1,450,000. Save 350K if one guest will not drive. Pickup 400K or self-meet. WhatsApp.',
    publishedAt: '2026-11-14',
    author: 'Sekar Bali Activity',
    image: '/images/adventures/atv-adventure.jpg',
    content: `
**Tandem ATV Ubud price:** **IDR 1,100,000** for two people on one bike. **Two singles** at the couple tier are **IDR 1,450,000** (2 × 725,000). Tandem saves **IDR 350,000** when one guest is happy not to drive. A **Single ATV** alone starts at **IDR 750,000** (725,000 each for two · 700,000 each for 3+). We ride at **All New Bali Adventure** in Sedang — lunch, helmet, boots, insurance ages 6–65, **1.5-hour** ride. Pickup **IDR 400,000** or free self-meet. On WhatsApp say **tandem** or **two singles** in the first line. **No payment to inquire.**

> **Key Takeaways**
> - **Tandem ATV Ubud:** **1,100,000** / bike (2 guests) · more bikes: **1,060,000** / **1,030,000**
> - **Two singles:** **1,450,000** — pick this if both want the throttle
> - **Math:** tandem is **350,000 cheaper** than two singles when one guest will not drive
> - Single alone: **750,000** (1) · **725,000** (2) · **700,000** (3+)
> - Venue: **All New Bali Adventure**, Sedang — jungle mud + river crossings
> - Pickup **400,000** or free self-meet · WhatsApp — no deposit to ask
> - Bahasa harga: [harga ATV Ubud 2026](/blog/harga-atv-ubud-2026) · book hub: [Book ATV Ubud tickets](/blog/book-atv-ubud-tickets-2026)

## Quick answer: single or tandem?

| | Single ATV | Tandem ATV |
| --- | --- | --- |
| 2026 price | From **IDR 750,000** / rider | **IDR 1,100,000** / bike (2 guests) |
| Who sits | You steer your own quad | One driver + one passenger |
| Best for | Thrill, photos of *you* riding, solo guests | Couples, one nervous rider, cheaper pair total |
| Two-guest total | **IDR 1,450,000** (2 × 725,000) | **IDR 1,100,000** |
| Pickup | IDR 400,000 or self-meet | Same rule |
| Ride time | 1.5 hours | 1.5 hours |

Book the money page: [Bali ATV Adventure near Ubud](/tours/bali-atv-adventure). Full IDR table: [ATV cost near Ubud 2026](/blog/how-much-does-atv-cost-bali-ubud-2026). Arena brand: [All New Bali Adventure price](/blog/all-new-bali-adventure-price-2026).

## What you actually pay (verified 2026 tiers)

These numbers come from our published ATV list — not a “from” teaser.

**Single ATV** (one rider per bike):

| Riders | Price each (IDR) |
| --- | --- |
| 1 | **750,000** |
| 2 | **725,000** |
| 3+ | **700,000** |
| Child single (age-appropriate) | **700,000** |

**Tandem ATV** (price is **per bike**, two people on that bike):

| Tandem bikes | Price per bike (IDR) |
| --- | --- |
| 1 bike (2 guests) | **1,100,000** |
| 2 bikes | **1,060,000** |
| 3+ bikes | **1,030,000** |

Hotel pickup is **not** in those trail prices. Tick pickup for **IDR 400,000**, or meet us at the arena. Combo with [Wos River canyon tubing](/tours/canyon-tubing) is a same-day mix from **IDR 1,250,000** at floors, **10% off** at checkout: [ATV + tubing](/blog/atv-river-tubing-wos-river-bali).

## Is tandem worth it vs two singles?

**Yes, if one of you does not want the throttle.** Tandem is **IDR 350,000 less** than two adult singles at the 2-rider tier (1,100,000 vs 1,450,000). You still get the same briefing, lunch, gear, and mud track.

**No, if both of you want to drive.** Two singles are the honest buy. Sharing a seat looks cheaper until the passenger realises they wanted their own bike. Tell us that on WhatsApp and we book two singles.

We do **not** pretend tandem is “romantic so it must be better.” It is a seating and price choice.

## What both prices include

Same inclusions on single and tandem — you are not paying extra on tandem for lunch or gear:

| Included | Not included |
| --- | --- |
| Guided trail at All New Bali Adventure | Hotel pickup (optional **IDR 400,000**) |
| Boot shoes + helmet | Wos River tubing combo (ask WhatsApp) |
| Simple menu lunch | Personal expenses / tips |
| English safety briefing | |
| Insurance ages **6–65** | |

If a listing quotes a lower ATV number, ask whether lunch, insurance, and the **Sedang arena** are in the rate. We publish the trail price and the pickup fee as two lines.

## Who should share a tandem

Book tandem when:

- You are a **couple** and one person prefers the passenger seat
- One guest has **never sat on a machine** and wants a first look before a later single ride
- You want **one bill for two** at IDR 1,100,000

Stay on a **single** when:

- You came for the **mud-bike feel** — throttle, ruts, river crossings under your own hands
- You are **solo** (tandem needs two)
- Both guests are confident after the briefing

Insurance covers ages **6–65**. Send **ages** on WhatsApp so we assign adult single, child single, or tandem — we will not invent a “kids must tandem” rule in this article. If a child is more comfortable as passenger, say so and we confirm on the chat.

First ride? [Bali ATV for beginners](/blog/bali-atv-for-beginners-first-time-guide). Arena pin: [All New Bali Adventure location](/blog/bali-atv-all-new-bali-adventure-location-guide).

## Where you ride (and what tandem feels like)

All of our ATVs start at **All New Bali Adventure**, **Jl. Raya Krasan, Sedang, Kec. Abiansemal, Kabupaten Badung, Bali 80352**. Jungle paths, soft soil, river crossings on a **four-wheel sport ATV**. We are **not** the Kuber tunnel or Dragon Cave tracks.

On tandem the **front rider** steers after the English briefing. The **rear rider** holds the passenger position. The pace follows the least experienced person on the bike — same rule as a group of singles. Track styles: [jungle mud vs cave/tunnel](/blog/ubud-atv-track-types-mud-jungle-vs-cave-tunnel).

## Pickup, duration, who it is (not) for

- **Where:** Sedang arena near Ubud (southwest of central Ubud)
- **How long:** **1.5 hours** on the trail, plus briefing and lunch (optional tubing after)
- **Pickup:** **IDR 400,000** hotel collect, or **free self-meet**. This is **not** the complimentary Ubud pickup on [Pejeng cycling](/tours/ubud-ricefield-cycling-tour) or [Tumang cooking](/tours/balinese-cooking-class). Policy: [Ubud hotel pickup explained](/blog/ubud-hotel-pickup-bali-adventures-explained)
- **For:** beginners, couples, families who want mud and photos
- **Not for:** anyone who needs a cave/tunnel marketing photo, or who expected free Ubud transfer in the 750K / 1.1M rate

Want land then water? [ATV + Wos River tubing](/blog/atv-river-tubing-wos-river-bali). Couple paddle day: [tandem ATV + rafting](/blog/atv-tandem-rafting-ubud-2026). Comparing intensity: [rafting vs tubing vs ATV](/blog/rafting-vs-tubing-vs-atv-near-ubud).

## How to book on WhatsApp

1. Open [Bali ATV Adventure](/tours/bali-atv-adventure) or [Book](/book?activity=tandem-atv)
2. Send **1 or 2 riders**, **hotel or self-meet**, **date**, **ages**, **adult or child**
3. We reply with **single (from IDR 750,000)** vs **tandem (IDR 1,100,000 for two)** and whether pickup is **IDR 400,000**
4. **No payment to inquire** — WhatsApp Consultation first, then Book when you are ready

**Group of 3, 4 or 5 with one pair sharing?** The [ATV premium package](/tours/atv-premium-package-bali) bundles singles + 1 tandem + a private shuttle for your group only, 10% off booking separately — from IDR 2,025,000 for 3 guests. [How to split the group](/blog/group-atv-package-ubud-2026).

**Ready?** Message us from the [ATV money page](/tours/bali-atv-adventure) or start [WhatsApp checkout](/book). Say **tandem** or **two singles** in the first line so we do not quote the wrong bike.
`,
  },
  {
    slug: 'tirta-empu-melukat-ubud-guide',
    title: 'Tirta Empul Spiritual Melukat near Ubud (2026)',
    excerpt:
      'Exclusive spiritual purification at Tirta Empul — Bali’s legendary sacred spring. IDR 780,000 per person with ticket, sarong, offering, licensed guide, and locker. Shuttle optional. Cash or card.',
    publishedAt: '2026-09-20',
    author: 'Sekar Bali Activity',
    image: '/images/melukat/tirta-empu-hero-2026-11-20.jpg',
    seoTitle: 'Tirta Empul Melukat Guide | 780K',
    content: `
**How much is a Tirta Empul spiritual melukat near Ubud?** **IDR 780,000 per person** with Sekar Bali Activity. This is an **exclusive spiritual tour** at **Tirta Empul** — about **2.5 hours** at the temple. A **licensed guide** explains and walks you through purification. The rate includes **temple ticket**, **sarong**, a **Balinese-style offering**, and a **locker**. **Breakfast is not included.** Optional private shuttle is **IDR 400,000** from Ubud or **IDR 650,000** from the south coast; **self-meet** or **your own driver** is free. Pay on the spot — **cash or card**.

> **Key Takeaways**
> - **About 2.5 hours** at Tirta Empul · **no breakfast**
> - Exclusive spiritual tour with a **licensed guide** through purification
> - **IDR 780,000 / person** — ticket + sarong + offering + guide + locker
> - Shuttle optional (400K Ubud / 650K south) · self-meet free · cash or card
> - In Balinese belief, purification helps clear a dirty vibe and negative aura

---

## Why Tirta Empul?

**Tirta Empul** (we also write Tirta Empu) is the famous holy spring temple in Manukaya, Tampaksiring, Gianyar — about 30–40 minutes north of Ubud. Maps list it as **Pura Tirta Empul**. Here you see an **authentic** sacred-spring ritual: offering, sarong, and the spout sequence the way Balinese families still practice it.

A walk-in ticket only covers the grounds. It does not include a licensed guide who explains which fountains are for living guests and which are reserved for funeral rites. That is why we sell a **guided spiritual** package, not a temple-ticket markup.

**Not the same spring:** [Griya Beji Waterfall](/tours/griya-beji-waterfall) (Taman Beji Griya in **Punggul**) is a different park — waterfall purification from **IDR 300,000**, plus palm reading and mental healing. Side-by-side: [Griya Beji vs Tirta Empul](/blog/griya-beji-vs-tirta-empul-melukat).

## What is included in IDR 780,000

| Included | Not included |
| --- | --- |
| Temple ticket (entrance) | Private shuttle (optional 400K / 650K) |
| Licensed guide through purification | **Breakfast** |
| Sarong (and sash / bathing wrap as needed) | Lunch |
| Balinese-style offering (canang) | Personal expenses / tips |
| Locker for dry clothes and valuables | Extra priest blessing (optional) |

**Duration:** about **2.5 hours** at the temple (shuttle drive time extra).

Book the money page: [Tirta Empul Purification (Melukat)](/tours/tirta-empu-purification).

## What the morning looks like (~2.5 hours)

1. **Meet** — optional shuttle drop-off or self-meet at Tirta Empul (08:00 or 09:00).
2. **Briefing** — locker, sarong, offering, which spouts to use.
3. **Melukat** in the sacred spring pools (cold mountain water).
4. **Change** into dry clothes, short courtyard walk.
5. **Return** with shuttle or your own driver.

The pools are chest-deep for most adults. Tell us children’s ages on WhatsApp so we can judge comfort.

## Dress code and etiquette

Covered shoulders. We bring sarong and offering. Do **not** wear the dry temple sarong into the water — use the bathing wrap. Women who are menstruating should not enter the inner courtyards or the pools. Full rules: [Bali temple dress code](/blog/bali-temple-dress-code).

## Shuttle vs other pickup rules

Same flow as ATV and rafting: optional private shuttle **IDR 400,000** from Ubud or **IDR 650,000** from the south coast, or free self-meet / own driver. Cycling and Tumang cooking still use complimentary Ubud pickup; the Mount Batur jeep includes island-wide pickup. Policy: [Ubud hotel pickup explained](/blog/ubud-hotel-pickup-bali-adventures-explained).

## Pairing the same day

A Tampaksiring Tirta Empul morning sits next to [Umah Kuno luwak tasting](/tours/luwak-coffee-plantation). Afternoon [Tumang cooking class](/tours/balinese-cooking-class) also works after a morning ritual.

**Price tools:** [Best price Tirta Empul tour 2026](/blog/best-price-tirta-empul-tour-2026) · [Tirta Empul price calculator](/planners/tirta-empul-price-calculator) (pickup from every Bali zone as an extra).

**Ready to book?** Open [Tirta Empul Purification](/tours/tirta-empu-purification) or [book on WhatsApp](/book?activity=tirta-empu-purification) with date, hotel, and guest count. No payment to inquire.
`,
  },
  {
    slug: 'bali-atv-for-beginners-first-time-guide',
    title: 'Bali ATV for Beginners (2026)',
    seoTitle: 'First-Time ATV Ubud | From 750K',
    excerpt:
      'First-time All New ATV Bali from IDR 750,000 — no experience needed. Lunch in. Pickup 400K or self-meet. WhatsApp — no deposit.',
    publishedAt: '2026-09-09',
    author: 'Sekar Bali Activity',
    image: '/images/adventures/atv-adventure.jpg',
    content: `
**Can beginners ride a Bali ATV without experience?** Yes. Sekar Bali Activity runs beginner-friendly quad bike rides at **All New Bali Adventure** in Sedang, Abiansemal, near Ubud. A Single ATV starts at **IDR 750,000** (1 pax; lower tiers for 2+ and 3+) and a Tandem ATV starts at **IDR 1,100,000** (2 pax sharing one bike). Every ride includes an English-speaking safety briefing, boot shoes, helmet, a simple lunch, and insurance for ages 6–65. You do not need a riding licence or prior ATV experience.

> **Key Takeaways**
> - First-timers are the usual guest — the briefing covers throttle, brake, and trail etiquette before you start
> - Single ATV from IDR 750,000 · Tandem ATV from IDR 1,100,000 at All New Bali Adventure near Ubud
> - Included: boot shoes, helmet, lunch, insurance (ages 6–65), trail guide (1.5-hour ride)
> - Pickup is an optional booking checkbox (IDR 400,000); unchecked means meet at the arena

---

## Do you need ATV experience for a first ride in Bali?

No. Most guests on the [Bali ATV Adventure](/tours/bali-atv-adventure) have never sat on a quad bike. Guides start on flat ground at All New Bali Adventure, show you how the machine starts and stops, then lead the group onto jungle paths, muddy stretches, and shallow river crossings. The pace follows the least experienced rider, not the most confident one.

If you can sit upright and follow a guide, you can do this ride. The arena is a dedicated off-road track — not a public road — so you are not mixing with Bali scooter traffic. That is the main reason first-timers feel safer here than on a rented motorbike.

Worried about speed? You control the throttle after the briefing. Guides keep the group together and stop at photo spots and river crossings. If you want a passenger seat instead of the controls, book Tandem.

## Single ATV vs Tandem ATV for first-timers

| Option | Price | Riders | Why beginners pick it |
| --- | --- | --- | --- |
| Single ATV | From IDR 750,000 | 1 pax | You steer after the briefing |
| Single ATV (2 riders) | IDR 725,000 each | 2 singles | Same inclusions · group tier |
| Single ATV (3+) | IDR 700,000 each | 3+ | Same inclusions · group tier |
| Tandem ATV | From IDR 1,100,000 | 2 pax | One person drives; one rides as passenger |

Choose **Single** if you want the full sensation of steering yourself through mud and jungle. Choose **Tandem** if you are a couple, or if one guest prefers not to drive. Child Single ATV is **IDR 700,000** where age-appropriate — send ages on WhatsApp so the team assigns Adult or Child correctly.

Side-by-side IDR and who should share: [single vs tandem ATV Ubud price](/blog/tandem-atv-ubud-price). Need the full 2026 price list? See [Bali adventure packages and prices](/blog/bali-adventure-packages-prices-2026). Still choosing between land and water? Read [rafting vs tubing vs ATV near Ubud](/blog/rafting-vs-tubing-vs-atv-near-ubud).

## What happens at All New Bali Adventure

All Sekar Bali Activity ATV rides start at **All New Bali Adventure** — the jungle ATV arena on **Jl. Raya Krasan, Sedang, Kec. Abiansemal, Kabupaten Badung, Bali 80352**, near Ubud. This is where you meet your guide, get fitted with boot shoes and a helmet, and hear the safety briefing before the track. It is not a roadside rental stand, and it is not the corporate office pin in Banjar Kenderan.

A typical first-timer sequence:

1. Arrive at All New Bali Adventure (hotel pickup or self-meet)
2. Gear fitting — boot shoes and helmet sized to you
3. Safety briefing — English-speaking guide, no experience assumed
4. Guided trail — jungle paths, mud, and river crossings
5. Optional [canyon tubing](/tours/canyon-tubing) on the Wos River after the ATV session
6. Simple menu lunch and time to change into dry clothes

Ride time is **1.5 hours** for single or tandem, plus briefing and lunch. Arrival details and what the base looks like: [All New Bali Adventure location guide](/blog/bali-atv-all-new-bali-adventure-location-guide).

## What is included in the beginner ATV price

Your package price covers the guided ATV ride (single or tandem), boot shoes and helmet, a simple menu lunch, insurance for guests aged 6–65, and the safety briefing with a trail guide.

Not included:

- Hotel pickup (optional add-on — see below)
- River tubing combo (ask when you book; combo pricing is confirmed on WhatsApp)
- Personal expenses and gratuities

You do **not** pay upfront to inquire. Open the booking form on [sekarbaliactivity.com](https://www.sekarbaliactivity.com) or message WhatsApp **+62 817 7572 3663** with your name, adult or child, date, and activity.

## Hotel pickup or meet at the arena?

On the booking form, hotel pickup is an **optional checkbox** labelled “I need hotel pickup.”

- **Leave it unchecked** if you will self-meet. Go to All New Bali Adventure on Jl. Raya Krasan, Sedang, Abiansemal. Open the [meeting point map](https://www.google.com/maps/search/?api=1&query=Jl.+Raya+Krasan+Sedang+Abiansemal+Badung+Bali+80352). There is no pickup surcharge when you meet at the arena.
- **Check the box** to add hotel pickup for **IDR 400,000**.
- **Free Ubud pickup** is only on the [Ubud Ricefield Cycling Tour](/tours/ubud-ricefield-cycling-tour) (promo IDR 550,000, was 650,000, with lunch) and Tumang Bali Cooking Class — not on ATV, [whitewater rafting](/tours/whitewater-rafting), or tubing.

If you stay in central Ubud and have a driver or scooter, self-meet is often simpler. If you stay farther out or do not want to navigate Sedang lanes, tick the pickup box and the surcharge is added in the WhatsApp message. Full policy: [Ubud hotel pickup for Bali adventures](/blog/ubud-hotel-pickup-bali-adventures-explained).

## What first-time riders should bring

Trails get muddy. Pack changing clothes or a dry cloth, sunscreen, and some cash for extras. A waterproof phone case is optional but useful at river crossings. Towels and changing facilities are at the base — you do not need to bring your own towel.

Closed-toe shoes are replaced by the boot shoes provided at the arena, so you can arrive in sandals if you prefer and change on site. Leave jewellery and loose bags in a dry bag or at the hotel.

Step-by-step message format: [How to book a Bali adventure on WhatsApp](/blog/how-to-book-bali-adventure-whatsapp).

## After the track: tubing, rafting, or a slower day

Many first-timers add [canyon tubing](/tours/canyon-tubing) on the Wos River after the ATV session — land then water from **IDR 1,250,000** at floors, **10% mix**. The combo flow is in [ATV + River Tubing](/blog/atv-river-tubing-wos-river-bali).

Prefer more splash than mud? [Whitewater rafting](/tours/whitewater-rafting) near Ubud is IDR 500,000 on Class II–III rapids with gear, guide, and lunch. Want culture instead of motors? The [Ubud Ricefield Cycling Tour](/tours/ubud-ricefield-cycling-tour) is promo IDR 550,000 (was 650,000) with lunch and free Ubud pickup.

## How to book your first Bali ATV

1. Open [Bali ATV Adventure](/tours/bali-atv-adventure)
2. Choose Single or Tandem, then tap Book
3. Leave “I need hotel pickup” unchecked to self-meet, or check it for IDR 400,000 pickup
4. Send name, adult/child, date, and guest count on WhatsApp
5. We confirm the tier rate — **no payment to inquire**

**Book now** — [Bali ATV Adventure at All New Bali Adventure](/tours/bali-atv-adventure).
`
  },
  {
    slug: 'how-much-does-atv-cost-bali-ubud-2026',
    title: 'ATV Price in Bali / Ubud (2026)',
    seoTitle: 'ATV Adventures Bali Price | From 750K',
    excerpt:
      'ATV adventures Bali price 2026: single from IDR 750,000 · tandem 1.1M at All New Bali Adventure. Lunch and gear in. Pickup 400K or self-meet. Book WhatsApp.',
    publishedAt: '2026-09-03',
    author: 'Sekar Bali Activity',
    image: '/images/adventures/atv-adventure.jpg',
    content: `
**How much does an ATV adventure in Bali cost?** With Sekar Bali Activity in 2026, a **Single ATV** starts at **IDR 750,000** (IDR 725,000 each for 2 · IDR 700,000 for 3+) and a **Tandem ATV** is **IDR 1,100,000** for two on one bike. Packages at **All New Bali Adventure** include lunch, boot shoes, helmet, insurance, and a full safety briefing. Hotel pickup is **IDR 400,000** from Ubud / **IDR 650,000** from the south coast — or free self-meet.

> **Key Takeaways**
> - **ATV adventures Bali price (Sekar):** Single **IDR 750,000** (1) · **725,000** (2) · **700,000** (3+)
> - Tandem ATV: **IDR 1,100,000** for 2 pax sharing one quad
> - Included: lunch, boot shoes, helmet, insurance, English-speaking guide
> - Pickup: **IDR 400,000** Ubud / **650,000** south — or self-meet free
> - Run the numbers: [ATV price calculator](/planners/atv-price-calculator)
> - Book on WhatsApp — **no upfront payment** to inquire

---

## ATV adventures Bali price (2026)

Searching **ATV adventures Bali price** usually means: what does a guided Ubud-area quad day cost once lunch, gear, and pickup are clear? Here is the published Sekar ladder at **All New Bali Adventure** in Sedang — not a third-party sticker for another arena.

| Adventure option | Guests | From price (IDR) | What’s included |
| --- | --- | --- | --- |
| Single ATV adventure | 1 | **750,000** | 1.5h track · lunch · gear · insurance · briefing |
| Single ATV adventure | 2 | **725,000** each | Same · group tier |
| Single ATV adventure | 3+ | **700,000** each | Same · group tier |
| Tandem ATV adventure | 2 sharing | **1,100,000** | Same · one bike for two |
| Hotel pickup (optional) | — | **400,000** Ubud / **650,000** south | Or free self-meet at Sedang |
| [ATV + Ayung rafting](/tours/atv-rafting-combo) | Same day | from **1,250,000** | 10% mix · rafting min 2 |
| [ATV premium package](/tours/atv-premium-package-bali) | 3–5 | from **2,025,000** | Singles + 1 tandem + private shuttle · 10% off |

Arena ticket detail: [All New Bali Adventure price](/blog/all-new-bali-adventure-price-2026). Instant math: [ATV price calculator](/planners/atv-price-calculator). Book: [Bali ATV Adventure](/tours/bali-atv-adventure).

## Bali ATV Price Table (Ubud / Pejeng, 2026)

| Package | Guests | From price (IDR) | What’s included |
| --- | --- | --- | --- |
| Single ATV | 1 | 750,000 | Lunch, gear, insurance, briefing |
| Single ATV | 2 | 725,000 each | Same inclusions · group tier |
| Single ATV | 3+ | 700,000 each | Same inclusions · group tier |
| Tandem ATV | 2 sharing | 1,100,000 | Same inclusions · one bike for two |
| Optional pickup | — | 400,000 Ubud / 650,000 south | Hotel pickup charge |
| Canyon tubing add-on | Ask | 500,000 · 450,000 for 2+ | Wos River float after ATV |

Aggregator listings often hide whether lunch, insurance, or pickup are extras. Our [adventure packages page](/blog/bali-adventure-packages-prices-2026) and [ATV tour guide](/blog/bali-atv-tour-ubud-guide) keep IDR totals transparent before you message WhatsApp. Comparing Sukawati’s Fun ATV brand? [Fun ATV Bali vs All New](/blog/fun-atv-bali-vs-all-new-bali-adventure-2026).

## What “From IDR 750K” Actually Buys

At **All New Bali Adventure** (our activity base on Jl. Raya Krasan, Sedang, Abiansemal near Ubud) you get:

1. Safety briefing and English-speaking guide  
2. Boot shoes and helmet fitted on site  
3. Guided jungle / mud / river-crossing trail ride  
4. Simple menu lunch after the ride  
5. Insurance on the included package  

You do **not** need prior ATV experience. First ride? Read the [Bali ATV for beginners guide](/blog/bali-atv-for-beginners-first-time-guide). See the [All New Bali Adventure location guide](/blog/bali-atv-all-new-bali-adventure-location-guide) for directions and self-meet tips.

## Hidden Costs to Watch (Industry-Wide)

When comparing Bali ATV prices, ask:

- Is **lunch** included?  
- Are **boot shoes + helmet** included or rented?  
- Is **insurance** mentioned?  
- Is the arena **All New Bali Adventure** or a different track?  
- Is **hotel pickup** in the base price or IDR 50K–120K extra?  

Sekar Bali Activity lists pickup separately so the trail price stays honest — details in [Ubud hotel pickup explained](/blog/ubud-hotel-pickup-bali-adventures-explained).

## Single vs Tandem: Which Price Fits You?

- **Single** — one person controls the ATV; best for thrill-seekers and solo travelers  
- **Tandem** — two share one bike; popular with couples and friends who want photos together  

Who should share, and whether tandem beats two singles on IDR: [single vs tandem ATV Ubud price](/blog/tandem-atv-ubud-price). Compare intensity with rafting and tubing in [Rafting vs Tubing vs ATV](/blog/rafting-vs-tubing-vs-atv-near-ubud).

## Want a Full Day? Add Wos River Tubing

After the track, many guests add **river tubing on the Wos River** for a land-and-water day. Combo planning: [ATV + River Tubing guide](/blog/atv-river-tubing-wos-river-bali).

## How to Book the Exact Price on WhatsApp

1. Tap **Book ATV on WhatsApp** on [sekarbaliactivity.com](/)  
2. Send name, adult/child, hotel, date, guest count  
3. We confirm the tier rate and pickup total — **no payment to inquire**  

Step-by-step: [How to book on WhatsApp](/blog/how-to-book-bali-adventure-whatsapp).

**Booking for 3–5 with one tandem?** The [ATV premium package](/tours/atv-premium-package-bali) is IDR 2,025,000 (3 guests), 2,655,000 (4) or 3,240,000 (5) with a private group shuttle — 10% off the same parts booked separately. [Package math](/blog/atv-premium-package-bali-2026).

**Ready to lock a 2026 ATV adventures Bali price?** Book the [Bali ATV Adventure](/tours/bali-atv-adventure), run the [ATV price calculator](/planners/atv-price-calculator), or open the [ATV premium package](/tours/atv-premium-package-bali) for groups of 3–5.
`
  },
  {
    slug: 'is-ubud-cycling-tour-worth-it',
    title: 'Is an Ubud Cycling Tour Worth It?',
    seoTitle: 'Is Ubud Cycling Worth It? | Promo 550K',
    excerpt:
      'Ricefield cycling in Pejeng vs Tegallalang crowds — promo IDR 550K (was 650K) with free Ubud pickup and lunch. Honest pros, cons, and who should skip it.',
    publishedAt: '2026-09-03',
    author: 'Sekar Bali Activity',
    image: '/images/cycling/rice-field-bikes.jpg',
    content: `
**Is an Ubud cycling tour worth it?** Yes — if you want **quiet rice paddies, village culture, and lunch included**, not another crowded Tegallalang photo stop. Sekar Bali Activity’s **Ubud Ricefield Cycling Tour** is **promo IDR 550,000** per person (was **IDR 650,000**) with **free Ubud hotel pickup**, lunch, bike, helmet, guide, and insurance through **Pejeng** village paths.

> **Key Takeaways**
> - Worth it for culture travelers, couples, and families who want a gentle 2-hour village ride  
> - **Promo IDR 550,000** (was 650,000) · free Ubud pickup · **lunch included** · insurance  
> - Route: **Pejeng** countryside / rice paddy paths — not mass Tegallalang traffic  
> - Skip it if you only want motors/mud — book [ATV](/tours/bali-atv-adventure) instead  
> - Pair with an afternoon [Tumang cooking class](/blog/cycling-cooking-class-ubud-full-day-itinerary) for a full culture day  
> - Book on WhatsApp — no upfront payment to inquire

---

## Who Gets the Most Value

| Traveler | Worth it? | Why |
| --- | --- | --- |
| Couples / honeymooners | Yes | Slow pace, village photos, lunch included |
| Families with kids (comfortable on bikes) | Yes | Gentle paths; cultural stops |
| Fitness cyclists seeking climbs | Maybe not | Route is mostly flat / downhill village riding |
| Adrenaline-only guests | Prefer ATV / rafting | See [comparison guide](/blog/rafting-vs-tubing-vs-atv-near-ubud) |
| Guests tired of Tegallalang crowds | Yes | Pejeng Subak paths stay quieter |

## What You Actually Get for Promo IDR 550,000 (Was 650,000)

- Free hotel pickup & drop-off in the **Ubud area** (only this tour includes free pickup)  
- Bicycle, helmet, English-speaking guide  
- Lunch at a local village restaurant  
- Seasonal rice harvesting, Balinese home visit, wood carving stop  
- Insurance  

Full itinerary: [Ubud Ricefield Cycling Tour guide 2026](/blog/ubud-ricefield-cycling-tour-guide-2026).

## Pejeng vs Tegallalang: Why Location Matters

Many “Ubud cycling” reviews complain about traffic and selfie crowds. Our ride stays in **Pejeng** — historic village east of central Ubud with living Subak terraces. Side-by-side: [Pejeng vs Tegallalang cycling](/blog/pejeng-rice-terrace-cycling-vs-tegallalang).

## Honest Cons

- **Not a mountain-bike climb** — expect relaxed village paths  
- **About 2 hours** — plan sun protection and comfortable clothes  
- **Cooking class transfer** (if combo) is separate — cycling drop-off returns you to your hotel first  

## Make It a Culture Combo Day

Morning 2-hour ricefield cycling + afternoon Tumang Bali Cooking Class is one of the highest-intent searches near Ubud. Full plan: [Cycling & cooking class itinerary](/blog/cycling-cooking-class-ubud-full-day-itinerary).

## Verdict

If your Bali day goal is **authentic village time with logistics handled**, an Ubud / Pejeng cycling tour is worth the promo IDR 550,000 (was 650,000) — especially with free pickup and lunch included. It is a **pedal bike**, not an e-bike — [e-bike vs pedal](/blog/ebike-vs-pedal-ubud-cycling-tour). Families: [Pejeng cycling with kids](/blog/ubud-cycling-tour-for-families). Pair it with a village kitchen: [cooking class Ubud price 2026](/blog/cooking-class-ubud-price-2026-worth-it). If you want mud and motors, spend that day on [ATV at All New Bali Adventure](/blog/how-much-does-atv-cost-bali-ubud-2026) instead.

**Ready to decide?** Book [Ubud Ricefield Cycling](/tours/ubud-ricefield-cycling-tour) on WhatsApp, add [Tumang Bali Cooking Class](/tours/balinese-cooking-class), or open [Book](/book) with your hotel and date.
`
  },
  {
    slug: 'private-atv-vs-mass-market-ubud',
    title: 'Private vs Mass-Market ATV Near Ubud',
    excerpt:
      'Private / small-group ATV at All New Bali Adventure vs big-bus quads — clear IDR pricing, WhatsApp booking, and a Sedang (Abiansemal) base near Ubud.',
    publishedAt: '2026-09-03',
    author: 'Sekar Bali Activity',
    image: '/images/adventures/atv-adventure.jpg',
    content: `
**What’s the difference between a private ATV near Ubud and a mass-market quad tour?** Private / small-group operators emphasize **clear arena location, inclusions, and WhatsApp confirmation** — not the cheapest anonymous listing. Sekar Bali Activity runs beginner-friendly ATV at **All New Bali Adventure** in Sedang, Abiansemal from **IDR 750,000**, with lunch, gear, and insurance included and **no upfront payment** to inquire.

> **Key Takeaways**
> - Mass listings often bury pickup fees, lunch, and which arena you ride  
> - Private / small-group focus: safety briefing, English guide, transparent IDR tiers  
> - Our arena: **All New Bali Adventure** · activity base on **Jl. Raya Krasan, Sedang** (Abiansemal) near Ubud  
> - Corporate office (GBP) ≠ activity base — see [Contact](/contact) for address roles  
> - Combos: ATV + Wos River tubing for a full land-and-water day  
> - Book direct on WhatsApp to lock price before you pay

---

## Side-by-Side: What Guests Notice

| Factor | Mass-market style | Sekar Bali Activity approach |
| --- | --- | --- |
| Booking | Aggregator cart, unclear operator | WhatsApp with name, date, price prefilled |
| Price clarity | “From $XX” with add-ons later | IDR tiers published; pickup listed separately |
| Group feel | Large mixed groups | Private / small-group pacing |
| Arena | Sometimes unspecified | Always **All New Bali Adventure** |
| Inclusions | Variable | Lunch, boot shoes, helmet, insurance |
| Local story | Generic “Bali ATV” | Pejeng-based team + village cycling/culture |

## Why “Private ATV Ubud” Searches Convert

Travelers typing **private ATV Ubud**, **beginner ATV Ubud**, or **Bali quad bike tour Ubud** usually want:

1. A real address / map pin for the arena  
2. Proof lunch and gear are included  
3. A human reply before paying  

Our answers live on the [ATV Ubud guide](/blog/bali-atv-tour-ubud-guide), [beginner first-ride guide](/blog/bali-atv-for-beginners-first-time-guide), [price breakdown](/blog/how-much-does-atv-cost-bali-ubud-2026), and [arena directions](/blog/bali-atv-all-new-bali-adventure-location-guide).

## Don’t Confuse Corporate Pin With the Track

Google Business Profile / corporate office is in **Banjar Kenderan**. Self-drive ATV guests meet at the **Sedang activity base (All New Bali Adventure)** on Jl. Raya Krasan, Kec. Abiansemal, Kabupaten Badung, Bali 80352 — not the corporate pin. Full NAP roles: [Contact page](/contact).

## When a Larger Operator Might Fit

Choose a big-group operator if you only want the lowest headline price and don’t mind mixed groups or unclear extras. Choose Sekar Bali if you want **WhatsApp clarity**, Pejeng basing, and optional culture days like [cycling + cooking](/blog/cycling-cooking-class-ubud-full-day-itinerary).

## Next Step

Compare packages on [prices 2026](/blog/bali-adventure-packages-prices-2026), then book [Bali ATV Adventure](/tours/bali-atv-adventure), pair with [ricefield cycling](/tours/ubud-ricefield-cycling-tour), or open [Book](/book) — free to inquire.
`
  },
  {
    slug: 'bali-atv-tour-ubud-guide',
    title: 'Bali ATV Tour Near Ubud (2026)',
    seoTitle: 'ATV Ubud Guide | Arena, Trails & Combos',
    excerpt: 'ATV near Ubud from IDR 750K — trails, lunch, gear, insurance. Optional Wos tubing. WhatsApp booking, no upfront payment.',
    publishedAt: '2026-08-30',
    author: 'Sekar Bali Activity',
    image: '/images/adventures/atv-adventure.jpg',
    content: `
**What is the best way to book a Bali ATV tour near Ubud?** Book a beginner-friendly Single or Tandem ATV ride at **All New Bali Adventure** in Sedang, Abiansemal with gear, lunch, and insurance included. Sekar Bali Activity offers Single ATV from **IDR 750,000** (group tiers lower) and Tandem ATV from **IDR 1,100,000**, with optional **Wos River tubing** after the track.

> **Key Takeaways**
> - Single ATV from IDR 750,000 (1 pax); tier rates for 2+ / 3+; Tandem from IDR 1,100,000 (2 pax)
> - Included: guided ATV ride, boot shoes, helmet, lunch, insurance, safety briefing
> - Hotel pickup optional (IDR 400,000) or self-meet at All New Bali Adventure
> - Bring: changing clothes / dry cloth, sunscreen, cash, waterproof phone case (optional)
> - Optional combo: race the ATV track, then tube the Wos River
> - Book via WhatsApp — no upfront payment to inquire

---

## 2026 ATV Price Table (Ubud / Pejeng)

| Package | Guests | From price (IDR) | Notes |
| --- | --- | --- | --- |
| Single ATV | 1 | 750,000 | Own quad · lunch + gear + insurance |
| Single ATV | 2 | 725,000 each | Same inclusions · group tier |
| Single ATV | 3+ | 700,000 each | Same inclusions · group tier |
| Tandem ATV | 2 sharing | 1,100,000 | One bike for two · same inclusions |
| ATV + Wos tubing | ask | combo quote | Trail first, then river float |

Prices match our live [Bali ATV Adventure](/tours/bali-atv-adventure) page. Confirm the day’s rate on WhatsApp before you ride.

## Why Pejeng / Ubud for ATV?

Sedang (Abiansemal, Badung) sits southwest of central Ubud, so transfer times stay practical and the trails reach jungle paths, muddy tracks, and river crossings without a long haul north. Riders get a full safety briefing — **no prior ATV experience is required**. First ride? Read the [Bali ATV for beginners guide](/blog/bali-atv-for-beginners-first-time-guide). Our Google Business / corporate pin is in Banjar Kenderan; the ATV meet point is the activity base at **Jl. Raya Krasan, Sedang** (All New Bali Adventure), not the office pin.

## What Is Included

| Include | Details |
| --- | --- |
| Guided ATV trail ride | Single or tandem through jungle, mud, and river crossings |
| Boot shoes, helmet & insurance | Fitted at base before the ride |
| Simple menu lunch | Served after the adventure |
| Safety briefing & guide | English-speaking — beginner-friendly |
| Optional hotel pickup | IDR 400,000 hotel pickup charge |

**Not included:** personal expenses, gratuities, out-of-area pickup surcharges, and tubing unless you choose the combo.

## What To Bring

1. **Changing clothes or a dry cloth** — trails get muddy  
2. **Sunscreen** — for open trail sections  
3. **Cash for extras** — snacks, souvenirs, or tips  
4. **Waterproof phone case** (optional) — handy for trail photos  

Towels and changing facilities are available at the base.

## ATV + Wos River Tubing Combo

Want a fuller day? After the ATV track, add **river tubing on the Wos River** — land then water from **IDR 1,250,000** at floors, **10% mix**. Details: [ATV + River Tubing guide](/blog/atv-river-tubing-wos-river-bali).

## Who It Is For

Couples, friends, and first-timers staying in/near Ubud. Children can join when age-appropriate — tell us ages when you message so we assign Adult or Child correctly.

## How to Book on WhatsApp

Message us with **name, adult/child, hotel or meet preference, activity (Single / Tandem / combo), and date**. No deposit is required to inquire.

**CTA:** Open the [Bali ATV Adventure tour page](/tours/bali-atv-adventure) and tap WhatsApp, or see [how WhatsApp booking works](/blog/how-to-book-bali-adventure-whatsapp). Full 2026 rate notes: [How much does an ATV cost in Bali](/blog/how-much-does-atv-cost-bali-ubud-2026).
`
  },
  {
    slug: 'atv-river-tubing-wos-river-bali',
    title: 'ATV + Tubing Ubud 2026: Gentler Land Then Wos River',
    seoTitle: 'ATV + Tubing Ubud | From 1.25M',
    excerpt:
      'Book ATV + Wos River tubing near Ubud. From 1.25M at floors. 10% mix at checkout. Pickup 400K or self-meet — not free. WhatsApp.',
    publishedAt: '2026-08-30',
    author: 'Sekar Bali Activity',
    image: '/images/adventures/canyon-tubing.jpg',
    content: `
**How much is ATV + river tubing near Ubud in 2026?** Sekar Bali Activity sequences **[Sedang ATV](/tours/bali-atv-adventure)** then **[Wos River canyon tubing](/tours/canyon-tubing)**. Single ATV starts at **IDR 750,000**. Tubing is **IDR 500,000**, or **IDR 450,000 for 2+**. The **from-price is IDR 1,250,000** — one ATV list plus one tubing list. Book both as a same-day mix and checkout takes **10% off** the two activity lines. Hotel pickup is **IDR 400,000 once** or free self-meet — **not** complimentary Ubud pickup. WhatsApp — **no payment to inquire**.

> **Key Takeaways**
> - Gentler land + water: **mud, then a sit-on-tube** · no paddle crew
> - ATV from **750,000** · tubing **500,000** / **450,000** for 2+
> - From-price **1,250,000** · **10% mix** at checkout
> - Couple two singles: **2,350,000** before mix · **2,115,000** after 10%
> - Couple tandem + two tubes: **2,000,000** before mix · **1,800,000** after 10%
> - Pickup **400,000** once · **not** free Ubud pickup
> - ATV lunch is on the ATV ticket · **tubing lunch is not included**
> - Want Class II–III instead? [ATV + Ayung rafting](/blog/atv-rafting-combo-ubud-2026)

## What you pay (ATV + tubing)

| Line | IDR |
| --- | --- |
| Single ATV | **750,000** (1) · **725,000** (2) · **700,000** (3+) |
| Tandem ATV | **1,100,000** / bike |
| Wos tubing | **500,000** list · **450,000** for 2+ |
| Same-day mix | **10%** off the two activity lines |
| Pickup | **400,000** once · or self-meet |

Same ticket math as the rafting mix. The difference is the **river**: tubing is a guided inflatable-tube float on the **Wos**, not Ayung Class II–III. Lunch sits on the **ATV** ticket only.

Book: [ATV money page](/tours/bali-atv-adventure) · [tubing money page](/tours/canyon-tubing) · [checkout mix](/book?combo=combo-atv-tubing).

## Why book tubing instead of rafting

Book **ATV + tubing** when someone wants water after the mud **without** a paddle team. Kids and first-timers who are nervous about rapids usually prefer the tube. Book **[ATV + rafting](/tours/atv-rafting-combo)** when the group wants splash and a crew. Side-by-side: [rafting vs tubing vs ATV](/blog/rafting-vs-tubing-vs-atv-near-ubud).

We do **not** sell cave ATV, Gorilla Cave, or a waterfall tunnel. The Sedang track has a **small man-made waterfall section**; the tall canyon waterfalls people search for sit on the **Ayung raft**.

## How the day runs

1. **ATV first** at All New Bali Adventure, Jl. Raya Krasan, Sedang — not the Banjar Kenderan office. Briefing, mud, river crossings, lunch on the ATV ticket.
2. **Transfer** — WhatsApp locks the Wos slot. Same **400,000** hotel collect can cover both pins.
3. **Tubing** — life jacket, guide, sit-on-tube, insurance 6–65. Change into dry clothes. Eat before you float if you want a second meal — it is **not** on the tubing ticket.

Water levels can flip the order. We confirm on the chat.

## Who it is for

Beginners, couples, and families who want a cooler second half. Send **ages** so we assign single, tandem, or child ATV. Never ridden? [Bali ATV for beginners](/blog/bali-atv-for-beginners-first-time-guide). Sharing a bike? [Tandem ATV price](/blog/tandem-atv-ubud-price) · couples who also want rapids: [tandem + rafting](/blog/atv-tandem-rafting-ubud-2026).

## How to book

1. Open [ATV + tubing checkout](/book?combo=combo-atv-tubing)
2. WhatsApp **date, guest count, single or tandem, hotel or self-meet**
3. We confirm the two IDR lines + any **400,000** pickup — **no deposit to ask**

**Ready?** Start the [mix checkout](/book?combo=combo-atv-tubing) or add tubing on the [ATV](/tours/bali-atv-adventure) and [canyon tubing](/tours/canyon-tubing) threads. Want the flagship paddle day instead? [ATV + rafting](/tours/atv-rafting-combo).
`
  },
  {
    slug: 'how-to-book-bali-adventure-whatsapp',
    title: 'Book a Bali Adventure on WhatsApp',
    excerpt: 'What to send on WhatsApp — name, adult/child, hotel, activity, and price — so Sekar Bali Activity can confirm fast.',
    publishedAt: '2026-08-30',
    author: 'Sekar Bali Activity',
    image: '/images/adventures/hero-banner.jpg',
    content: `
**How do you book Sekar Bali Activity on WhatsApp?** Tap Book on the website, fill the short form, and WhatsApp opens with a ready message including your **name, adult/child type, location, activity, and price**. Or message +62 817 7572 3663 directly with the same details.

> **Key Takeaways**
> - No upfront payment is required to inquire
> - Include: name · age · Adult or Child · hotel/pickup · activity · price
> - Add children ages if kids are joining
> - We reply during operating hours, usually within minutes

---

## What to Include in Your WhatsApp Message

| Field | Example |
| --- | --- |
| Name | Sarah Kim |
| Age | 29 |
| Guest type | Adult |
| Adults / Children | 2 adults, 1 child (age 9) |
| Activity | Single ATV Ride |
| Date & time | 2026-09-12 · 09:00 |
| Location | Maya Ubud Resort |
| Price | IDR 750,000 |

## Why These Details Matter

Accurate **age** and **Adult/Child** selection sets the right rate. **Location** confirms free Ubud pickup vs out-of-area surcharge. **Activity + price** prevents mix-ups between Single ATV, Tandem, rafting, tubing, or cycling.

## Website Booking Form

On [sekarbaliactivity.com](/) tap **Book Now** or **Book This Experience**. The popup asks for name, adult/child, map pin + hotel name, date, and guest counts — then sends everything to WhatsApp in one tap.

## Contact

- WhatsApp: +62 817 7572 3663  
- Email: sekarprivatebaliactivity@gmail.com  
- Start checkout: [Book](/book)
- Popular trips: [ATV](/tours/bali-atv-adventure) · [Cycling](/tours/ubud-ricefield-cycling-tour) · [Cooking class](/tours/balinese-cooking-class)
`
  },
  {
    slug: 'history-of-pejeng-bali-ancient-kingdom',
    title: "The History of Pejeng: Bali's Ancient Kingdom Near Ubud",
    excerpt: "Discover the hidden history of Pejeng, once the center of the mighty Pejeng Kingdom. Learn why this small village holds some of Bali's most significant archaeological treasures.",
    publishedAt: "2026-08-04",
    author: "Sekar Bali Activity",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80",
    content: `
## A Village Frozen in Time

When most travelers think of Bali's cultural heart, Ubud immediately comes to mind. But just a few kilometers east lies **Pejeng**, a village that predates the modern concept of tourism by centuries. In fact, long before Ubud became a sanctuary for yogis and digital nomads, Pejeng was the epicenter of power in ancient Bali.

If you join our [Ubud Ricefield Cycling Tour](/tours/ubud-ricefield-cycling-tour), you aren't just riding through random rice paddies—you are cycling through the remnants of a kingdom.

## The Pejeng Kingdom (13th - 14th Century)

During the late 13th and 14th centuries, the Pejeng Kingdom ruled over central Bali. The most famous king of this era was Dalem Bedaulu (the "Pig-Headed King"). According to legend, he possessed mystical powers but ultimately fell to the expanding Majapahit Empire from Java in 1343.

The Majapahit conquest forever changed Balinese culture, introducing new forms of Hinduism, architecture, and art. However, Pejeng retained its deep, ancient roots, which you can still feel today when walking through the village.

## The Moon of Pejeng

The most famous artifact in the village is the **Moon of Pejeng** (Bulan Pejeng), the largest single-cast bronze kettledrum in the world. Housed high up in the Penataran Sasih Temple, it is believed to be over 2,000 years old, predating the Hindu-Buddhist era of Bali!

Legend says the drum was originally a wheel of the chariot that drove the moon across the sky. One night, it fell to earth and landed in a tree in Pejeng, glowing so brightly that local thieves couldn't steal under the cover of darkness. In frustration, one thief climbed the tree and urinated on it to extinguish the light. The drum exploded, killing the thief, and fell to the ground where it remains today.

## Experience Pejeng Today

Today, Pejeng is a quiet, authentic village that offers a stark contrast to the busy streets of Ubud. The community relies heavily on traditional agriculture, specifically the ancient *Subak* irrigation system.

When you book a tour with **Sekar Bali Activity**, you are hosted by locals whose families have lived in Pejeng for generations. We take pride in showing you the hidden temples, the lush rice terraces, and sharing a meal around our family table.

Ready to explore the ancient kingdom? Book your [Ubud Ricefield Cycling Tour](/tours/ubud-ricefield-cycling-tour) with us today and experience Bali at a village pace.
    `
  },
  {
    slug: 'what-is-the-subak-system-bali',
    title: "What is the Subak System? Understanding Bali's Ancient Irrigation",
    seoTitle: 'What Is the Subak System? | Pejeng Cycling',
    excerpt: "The lush green rice terraces of Bali aren't just beautiful—they are a marvel of ancient engineering and community cooperation known as the Subak system.",
    publishedAt: "2026-08-11",
    author: "Sekar Bali Activity",
    image: "https://images.unsplash.com/photo-1552033501-8316dfc633a1?auto=format&fit=crop&w=1200&q=80",
    content: `
## More Than Just Irrigation

If you have ever gazed at the cascading green rice terraces of Bali, you have witnessed the **Subak** system in action. Recognized by UNESCO as a World Heritage concept, the Subak is often described simply as an irrigation system. However, for the Balinese people, it is a complex social, religious, and agricultural ecosystem that has sustained the island for over a thousand years.

When you join our [Ubud Ricefield Cycling Tour](/tours/ubud-ricefield-cycling-tour), you will cycle directly through these ancient waterways, and our local guides will show you exactly how this incredible system functions.

## The Philosophy of Tri Hita Karana

The Subak system is deeply rooted in the Balinese philosophy of *Tri Hita Karana*, which translates to the "three causes of well-being." This philosophy dictates that harmony must be maintained between three realms:
1. **Humans and God** (Parahyangan)
2. **Humans and Humans** (Pawongan)
3. **Humans and Nature** (Palemahan)

In the context of the Subak, this means that water is not viewed as a commodity to be hoarded, but as a divine gift from the goddess of water, Dewi Danu.

## How the Subak Works

At its core, a Subak is a cooperative organization of farmers who share water from a single source, usually a river or a spring. 

Water is directed from the source through a network of canals, tunnels (often dug by hand through solid rock), and bamboo pipes. The water flows into a primary temple, where it is blessed before cascading down through the terraces. Every farmer in the Subak gets exactly what they need—no more, no less. If a farmer at the top of the hill takes too much water, the farmers at the bottom will suffer, and the entire cooperative will intervene to restore balance.

## The Role of Water Temples

You cannot have a Subak without a water temple. Every Subak cooperative is anchored by a *Pura Ulun Suwi* (water temple), where farmers gather to pray, make offerings, and coordinate planting schedules. By synchronizing their planting and harvesting across massive areas of land, the farmers naturally control pests without the need for chemical pesticides!

## See It For Yourself

The best way to understand the scale and genius of the Subak is to experience it at a slow pace. As you cycle along the narrow mud paths separating the paddies on our tour, you'll hear the gentle babble of water flowing from terrace to terrace, and you'll likely spot farmers making small offerings of rice and flowers (*canang sari*) at the edge of their fields.

Ready to see this living heritage up close? Join us in Pejeng and cycle through the heart of Bali's ancient Subak!
    `
  },
  {
    slug: '5-essential-balinese-spices',
    title: "5 Balinese Spices for Cooking Class",
    seoTitle: '5 Balinese Spices | Tumang Cooking Class',
    excerpt: "Turmeric, galangal, lemongrass, candlenut, kencur — the Base Genep spices you pound in Tumang Bali Cooking Class.",
    publishedAt: "2026-08-18",
    author: "Sekar Bali Activity",
    image: "https://images.unsplash.com/photo-1596649845347-f58c73c2ea6f?auto=format&fit=crop&w=1200&q=80",
    content: `
## The Secret to Balinese Flavor

If you have tasted authentic Balinese food, you know that the flavors are complex, deeply aromatic, and utterly unforgettable. The secret behind almost every traditional dish—from *Ayam Betutu* to *Sate Lilit*—is a master spice paste known as **Base Genep** (pronounced *Bah-say Guh-nup*).

When you book [Tumang Bali Cooking Class](/tours/balinese-cooking-class), one of the first skills you learn is how to make Base Genep from scratch using a traditional stone mortar and pestle (*ulekan*). 

Here are 5 of the essential spices you will be working with:

## 1. Galangal (Lengkuas)

Galangal is a rhizome that looks similar to ginger but tastes completely different. While ginger is spicy and warm, galangal is sharp, piney, and almost citrusy. It has a tough, woody texture, which means it requires some serious pounding in the mortar to release its aromatic oils. 

## 2. Turmeric (Kunyit)

Turmeric is the heart and soul of Base Genep. It gives Balinese food its vibrant, golden-yellow color and provides a deep, earthy flavor. In Balinese culture, turmeric is also highly valued for its medicinal properties and is frequently used in traditional *Jamu* (herbal tonics) to reduce inflammation and boost immunity. *Warning: It will stain your fingers yellow!*

## 3. Lemongrass (Sereh)

Lemongrass provides the high, bright notes that cut through the richness of coconut milk and heavy meats. In our cooking class, you'll learn exactly how to prepare it: you must bruise the stalks heavily with the back of a knife to release the fragrant oils before tying it in a knot and dropping it into your simmering stews.

## 4. Candlenut (Kemiri)

Candlenuts look like macadamia nuts, but you shouldn't eat them raw! When roasted or fried and ground into a paste, candlenuts act as a natural thickener. They give Balinese curries and sauces their rich, creamy texture and a subtle, nutty undertone. 

## 5. Lesser Galangal (Kencur)

This is perhaps the most unique flavor in Balinese cooking. Kencur is a tiny rhizome that packs a massive punch. It has a distinctive, pungent, almost camphor-like aroma that immediately identifies a dish as truly Balinese. A little goes a long way, but without it, Base Genep is incomplete!

## Ready to Cook?

Reading about these spices is one thing, but smelling them as you pound them together in a stone mortar is an experience you won't forget. In our [Balinese Cooking Class](/tours/balinese-cooking-class), our local chefs will guide you through the creation of 5 authentic dishes, all starting with these incredible raw ingredients. Prefer a full culture day? Pair it with the [Ubud Ricefield Cycling Tour](/tours/ubud-ricefield-cycling-tour) or [book both](/book) on WhatsApp.
    `
  },
  {
    slug: 'luwak-coffee-ethical-sourcing',
    title: "Ethical Luwak Coffee in Pejeng",
    excerpt: "Cage-free vs commercial Luwak in Bali — how Umah Kuno wild-harvests beans in Pejeng and which red flags to avoid.",
    publishedAt: "2026-08-25",
    author: "Sekar Bali Activity",
    image: "https://images.unsplash.com/photo-1559525839-b184a4d698c7?auto=format&fit=crop&w=1200&q=80",
    content: `
## The Legend of Kopi Luwak

Kopi Luwak (Luwak Coffee) is famous worldwide for two things: its incredibly smooth, non-bitter taste, and its bizarre production process. 

The coffee is made from beans that have been eaten, digested, and excreted by the Asian Palm Civet (the *Luwak*). The enzymes in the civet's digestive tract break down the proteins that give coffee its bitterness, resulting in an exceptionally smooth cup.

Because the traditional process of foraging for these beans on the forest floor is so labor-intensive, Kopi Luwak became the most expensive coffee in the world.

## The Problem with Modern Production

Unfortunately, as demand skyrocketed, the industry shifted. Today, a vast majority of the "Kopi Luwak" sold to tourists in Bali comes from caged civets. These animals are often kept in poor conditions and force-fed a diet of only coffee cherries, which leads to malnutrition and distress. 

As responsible hosts, we believe that experiencing Bali's agricultural heritage should never come at the expense of animal welfare.

## How Umah Kuno Does It Differently

This is why our [Luwak Coffee Plantation Experience](/tours/luwak-coffee-plantation) takes place exclusively at **Umah Kuno**.

Umah Kuno is a traditional, family-run plantation that refuses to cage civets. Instead, they rely on wild, free-roaming civets that naturally visit their sprawling jungle property at night. The civets are free to roam, eat a varied, natural diet of fruits and insects, and only select the absolute ripest coffee cherries as a snack. 

The farmers then forage for the beans in the morning, just as their ancestors did. This produces a vastly superior cup of coffee, and more importantly, allows the wildlife to remain wild.

## The Roasting Process

During our experience, you will see exactly how these wild-sourced beans are processed. After being meticulously cleaned and sun-dried, the beans are roasted by hand over an open wood fire in a traditional Balinese kitchen. You'll even have the chance to grab the wooden pestle and help grind the roasted beans yourself!

## Taste the Difference

When you sit down on the wooden deck overlooking the jungle ravine with your tasting flight, you can enjoy your Kopi Luwak with a clear conscience. You are supporting ethical farming practices, protecting local wildlife, and tasting coffee exactly the way it was meant to be enjoyed.

## Visit Umah Kuno on a Pejeng day

Pair an ethical tasting with village adventures we run from Pejeng:

- [Luwak Coffee Plantation](/tours/luwak-coffee-plantation) — cage-free tasting walkthrough
- [Ubud Ricefield Cycling Tour](/tours/ubud-ricefield-cycling-tour) — Subak lanes + lunch
- [Balinese Cooking Class](/tours/balinese-cooking-class) — Base Genep dinner class
- Or [book on WhatsApp](/book) with your hotel and preferred date
    `
  },
  {
    slug: "ubud-travel-guide-escape-crowds-2026",
    title: "Ubud Travel Guide: How to Escape the Crowds in 2026",
    excerpt: "Ubud is famous worldwide, which means the center is often packed. Here is our local guide on how to experience the real, quiet, and spiritual side of Ubud.",
    publishedAt: "2026-08-01T08:00:00Z",
    author: "Sekar Bali Activity Team",
    image: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=1200&q=80",
    content: `
If you look up "Ubud" on social media today, you will see beautiful jungle swings, lush rice terraces, and aesthetic cafes. What the pictures *don't* show you is the heavy traffic on Jalan Raya Ubud, the packed sidewalks, and the hour-long waits to get into popular restaurants.

As locals who were born and raised just a few kilometers outside of central Ubud, we love that our home is celebrated globally. However, we also know that many travelers leave feeling a bit overwhelmed by the crowds, missing out on the "slow travel" experience they came looking for.

Here is our local guide on how to truly escape the crowds and experience the authentic, spiritual side of Ubud in 2026.

### 1. Stay Just Outside the Center (The "15-Minute Rule")

You do not need to book a hotel directly on Monkey Forest Road or Jalan Bisma to enjoy Ubud. In fact, we recommend against it. Look for accommodations in the surrounding villages like **Pejeng**, **Tegallalang** (away from the main road), **Penestanan**, or **Nyuh Kuning**. 

By staying just 10-15 minutes outside the center by scooter or taxi, you wake up to the sounds of roosters and flowing rivers rather than honking cars. 

### 2. Skip the Commercial Mega-Tours

There are dozens of massive tour operators that pack 30+ people into a bus and shuttle them between the biggest tourist traps. Instead, look for micro-tours operated by local families. 

For example, instead of renting a bicycle on a crowded main road, you can join our [Ubud Ricefield Cycling Tour](/tours/ubud-ricefield-cycling-tour). We ride through the quiet, ancient village of Pejeng, navigating secret paths through the Subak rice terraces where you won't see another tourist all morning. 

### 3. Visit Temples During "Off-Peak" Hours

If you want to visit famous sites like Tirta Empul or Goa Gajah, timing is everything. Most large tour groups arrive between 10:00 AM and 2:00 PM. 

If you arrive right when the gates open (usually around 7:00 AM or 8:00 AM), you will have the temple almost entirely to yourself. The morning light is better for photography, and the temperature is much cooler.

### 4. Swap the Crowded Cafes for a Village Kitchen

Ubud has incredible world-class restaurants, but if you want to understand the soul of Balinese culture, you need to taste food cooked over a traditional wood fire. 

Skip the crowded brunch spots for one day and join a [Traditional Balinese Cooking Class](/tours/balinese-cooking-class). You will learn how to grind spices with a stone mortar, cook authentic dishes, and share a meal with a local family in their home compound.

### 5. Explore the "Other" Rice Terraces

Tegallalang Rice Terrace is stunning, but it is heavily commercialized with giant swings, zip-lines, and entry fees at every corner. 

Bali is covered in rice terraces. You can find equally beautiful, completely empty terraces by just taking a walk around villages like Pejeng or Campuhan. Walk without a destination, smile at the farmers, and you will find the peace you are looking for.

***

**Ready for slow travel?** Skip the crowds and let our family show you the real Bali. Book an authentic, private experience with [Sekar Bali Activity](/) today.
`
  },
  {
    slug: "morning-vs-afternoon-tours-bali",
    title: "Morning vs. Afternoon Tours in Bali: Which is Better?",
    excerpt: "Trying to plan your Bali itinerary? We break down the pros, cons, and weather patterns to help you choose the best time for your activities.",
    publishedAt: "2026-08-15T08:00:00Z",
    author: "Sekar Bali Activity Team",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80",
    content: `
When booking activities in Bali, you are almost always faced with a choice: do you want to start in the morning or the afternoon? 

As local guides who have run tours at all hours of the day, we are often asked which time slot is better. The truth is, it depends entirely on the activity, the season, and your travel style. 

Here is our definitive guide to choosing between morning and afternoon tours in Bali.

### The Case for Morning Tours (7:00 AM – 1:00 PM)

In general, morning is the absolute best time to be active in Bali. 

**The Pros:**
* **Cooler Temperatures:** Bali is close to the equator. By 1:00 PM, the sun is blazing and the humidity peaks. Mornings (especially before 10:00 AM) are significantly cooler and much more comfortable for physical activities.
* **Clearer Skies:** During the wet season (November to April), rain almost always falls in the late afternoon. Mornings are usually bright, sunny, and clear.
* **Fewer Crowds:** Most tourists are still eating breakfast at their hotels at 8:00 AM. If you start early, you get the roads and the sights to yourself.
* **Local Life is Active:** Traditional markets, like the one we visit on our [Ubud Ricefield Cycling Tour](/tours/ubud-ricefield-cycling-tour), only operate in the early morning. It is the best time to see the island waking up.

**Best Activities for the Morning:**
* Cycling tours
* Volcano hikes (Mt. Batur)
* Temple visits
* Traditional market tours

### The Case for Afternoon Tours (2:00 PM – 7:00 PM)

While mornings are great for physical activity, afternoons have a completely different, more relaxed energy.

**The Pros:**
* **Sleep In:** You are on vacation! Afternoon tours mean you can enjoy a slow breakfast, lounge by the pool, and take your time.
* **Golden Hour Photography:** The light in Bali becomes soft and golden around 4:30 PM. This is the absolute best time for taking beautiful, warm photos.
* **Cooling Down:** If you book a late afternoon activity, the temperature starts dropping as your tour progresses, rather than heating up.
* **Sunset Views:** Afternoon tours often perfectly transition into sunset viewing, which is a daily ritual in Bali.

**Best Activities for the Afternoon:**
* [Traditional Cooking Classes](/#adventures) (Ending with dinner!)
* [Luwak Coffee Tastings](/#adventures) (A great afternoon pick-me-up)
* Spa treatments
* Beach walks

### So, Which Should You Choose?

If you are booking a highly active outdoor experience, like our **Pejeng Cycling Tour**, we strongly recommend the **morning slot**. You will beat the heat, avoid the heavy traffic, and see the local morning market at its busiest.

If you are booking a more relaxed cultural experience, like our **Balinese Cooking Class**, the **afternoon slot** is incredibly special. You get to spend the late afternoon preparing food, and then you sit down to enjoy a fresh, home-cooked feast just as the sun sets over the village.

***

No matter when you decide to explore, our family is ready to welcome you. Check out our [Full List of Experiences](/#adventures) to find the perfect addition to your Bali itinerary.
`
  },
  {
    slug: "perfect-one-day-ubud-itinerary",
    title: "The Perfect One-Day Ubud Itinerary: Royal Palace to Tanah Lot Sunset",
    excerpt: "Short on time? Here is exactly how to spend one full day in Ubud, covering the Royal Palace, Art Market, Rice Terraces, and ending with a spectacular sunset at Tanah Lot.",
    publishedAt: "2026-08-04",
    author: "Sekar Bali Activity Team",
    image: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=1200&q=80",
    content: `
**What is the best way to spend one full day in Ubud?** The ideal full day Ubud tour itinerary starts at 9:00 AM at the historic Ubud Royal Palace and the adjacent Art Market for morning cultural exploration. By midday, travelers should escape the town center and head to the Tegalalang Rice Terraces for iconic views and optional jungle swings. Finally, to maximize a single day, hire a private driver in the late afternoon to travel from Ubud to the coast, arriving at Tanah Lot Temple by 5:30 PM to witness one of Bali's most famous and breathtaking ocean sunsets. This exact route combines central culture, agricultural heritage, and coastal beauty into a single 10-hour experience.

### Why You Need a Plan
Ubud is beautiful, but it can be overwhelming. If you only have one day to spare, you cannot afford to waste time haggling with taxis or getting stuck in traffic. Having a solid *full day ubud tour* plan is critical.

### Morning: Central Culture
Start your day at the **Ubud Royal Palace** (Puri Saren Agung). It is located right at the main intersection of town. After admiring the traditional architecture, walk directly across the street to the **Ubud Art Market**. This is the perfect time to buy souvenirs, as the market is less crowded and vendors are eager for their first sale of the day.

### Midday: The Lush Terraces
By lunchtime, the center of Ubud gets hot and crowded. Escape to the north to visit the famous **Tegalalang Rice Terraces**. Here you can walk along the ridges, take photos, and even try an *atv ride bali swing tour* if you are feeling adventurous.

*(Want us to handle the driving? Book our [Full Day Ubud Tour: Royal Palace, Art Market & Rice Terraces](/#adventures) today!)*

### Afternoon: The Journey to the Coast
If you only have one day, you might think you have to choose between the jungle of Ubud and the ocean. You don't! 

In the late afternoon, make the journey westward toward the coast. The drive takes about 1.5 hours, giving you a chance to rest in air conditioning. 

### Evening: Tanah Lot Sunset
Arrive at **Tanah Lot Temple** by 5:00 PM. This ancient sea temple sits on a dramatic rock formation rising out of the Indian Ocean. Secure a spot on the cliffs, order a fresh coconut, and watch the sky explode in color as the sun dips below the horizon.

*(Short on time? We offer a dedicated [Half Day Trip: Explore Ubud Culture & Amazing Sunset at Tanah Lot Temple](/#adventures) that perfectly times this experience for you!)*
`
  },
  {
    slug: "best-time-to-visit-bali",
    title: "Best Time to Visit Bali for Culture and Weather",
    excerpt: "Trying to plan your Bali itinerary? Here is a breakdown of the best months to visit for perfect weather and cultural festivals.",
    publishedAt: "2026-08-04",
    author: "Sekar Bali Activity Team",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80",
    content: `
**What is the best time to visit Bali?** For travelers seeking the perfect balance of dry weather and vibrant cultural festivals, the absolute best time to visit Bali is between May and August. During these months, humidity drops significantly and rain is rare, making it ideal for outdoor excursions like our [Full Day Ubud Tour](/#adventures). Furthermore, this window aligns with the Bali Arts Festival (June-July), offering visitors unparalleled access to traditional dances, gamelan performances, and local artistry in Denpasar and Ubud. While September and October are also pleasant, visiting during the peak dry season guarantees clear skies for iconic photos at the Tegalalang Rice Terraces and Mount Batur.

### The Dry Season (April - October)
The dry season is the most popular time to visit Bali. The weather is sunny, the ocean is generally clear, and the humidity is bearable. 
- **May, June, and September** are considered the "sweet spots." You get excellent weather but slightly fewer crowds than July and August.
- **July and August** are the busiest months. If you visit during this time, we highly recommend booking your tours well in advance.

### The Wet Season (November - March)
Don't let the word "wet" scare you away. The wet season in Bali usually means intense, short downpours in the late afternoon, followed by clear skies. 
- **December and January** are incredibly busy due to the holidays, despite the rain.
- **February and March** are quieter and offer lush, incredibly green rice terraces, perfect for photography.

### When to Book Cultural Tours
If your main goal is to experience Balinese culture, any time of year is excellent. Ceremonies and temple anniversaries (*Odalan*) happen year-round according to the 210-day Balinese Pawukon calendar. 
`
  },
  {
    slug: "bali-temple-dress-code",
    title: "Bali Temple Dress Code Guide",
    seoTitle: 'Bali Temple Dress Code | Melukat Ready',
    excerpt: "Sarong, sash, covered shoulders — what temples require in Bali, plus what we provide on tours. Avoid gate turnaways.",
    publishedAt: "2026-08-05",
    author: "Sekar Bali Activity Team",
    image: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=1200&q=80",
    content: `
**What is the dress code for temples in Bali?** Both men and women must cover legs below the knee with a *kamen* (sarong) and tie a *selendang* (sash) at the waist. Shoulders and upper arms must be covered — no tank tops, sleeveless shirts, or beachwear. When you visit temples with Sekar Bali Activity (for example on a [Half Day Tanah Lot sunset stop](/#adventures)), we bring clean sarongs and sashes so you are not pushed into buying tourist-mark-up fabric at the gate.

> **Quick checklist before you enter**
> - Sarong covering knees to ankles  
> - Sash tied at the waist  
> - Sleeved top covering shoulders  
> - Remove hat inside the inner courtyard when asked  
> - Do not enter the jeroan (innermost courtyard) during menstruation — this is a living religious rule, not a tourist suggestion  

---

### Why temples enforce dress codes

Balinese Hindu temples are active prayer spaces, not outdoor museums. Families from Pejeng, Ubud, and Gianyar bring daily offerings; priests (*pemangku*) lead ceremonies on the 210-day Pawukon calendar. Clothing signals respect for *suci* (ritual purity). Locals notice guests who arrive in beachwear — and gate staff will turn you away or rent you a sarong at a premium.

From our Pejeng base we regularly stop at village temples and run private [Tirta Empu / Tirta Empul melukat](/tours/tirta-empu-purification) mornings in Tampaksiring. The pattern is the same every time: covered legs, sash on, quiet voices near the shrine.

### The three pieces that matter

**1. Sarong (*kamen*)**  
Wrap fabric so it falls to the ankles. Men and women both wear one. A beach sarong is fine if it is opaque and long enough; sheer cover-ups are not.

**2. Sash (*selendang*)**  
Tied over the sarong at the waist. It marks the boundary between the “upper” and “lower” body in temple symbolism. Staff at major sites will help you tie it if you ask.

**3. Upper body**  
T-shirt or shirt with sleeves. Avoid deep necklines. Sport bras alone or crop tops will not pass.

**Shoes:** You usually keep sandals on in outer courtyards; follow the local lead if a pavilion asks you to remove them.

### What we see guests get wrong

1. **Wearing the sash like a scarf around the neck** — it belongs at the waist.  
2. **Rolling the sarong above the knee** for photos — gate attendants will stop you.  
3. **Assuming “tourist temple” rules are softer** — Tanah Lot, Uluwatu, and Tirta Empul still enforce coverage.  
4. **Buying the first sarong at the parking lot** — prices are higher than Ubud market stalls; borrow ours on a guided stop when you can.

### Renting vs bringing your own

Tanah Lot, Tirta Empul, and Uluwatu offer rental or loan sarongs at the entrance. Quality varies and queues build mid-morning. If you travel with a private driver on our [Full Day Ubud Tour](/#adventures), we pack clean sarongs and sashes in the car so you move straight from village roads to the courtyard without a retail stop.

For independent visits, a simple cotton sarong from an Ubud stall (often under IDR 50,000) pays for itself after two temples.

### Temple etiquette beyond clothing

- Walk clockwise around shrines unless a priest directs otherwise.  
- Do not stand higher than the priest or climb on *meru* roofs for photos.  
- Point with your thumb or open hand, not a single finger, when asking directions.  
- If a ceremony is underway, wait at the outer wall until invited closer.  
- Drones are usually banned inside temple compounds — ask first.

These habits matter as much as the sarong when you cycle past village temples on rice-paddy lanes in Pejeng.

### After temples: a Pejeng day that fits the same respect

Temple mornings pair well with slow village time:

- **Ride the paddies:** [Ubud ricefield cycling tour](/tours/ubud-ricefield-cycling-tour) — lunch included, free Ubud hotel pickup, small group on Subak paths (not the Tegallalang swing strip).  
- **Cook:** [Tumang Bali Cooking Class](/tours/balinese-cooking-class) — market tour (AM), 10+ dishes, shared promo IDR 450,000 / person (was IDR 506,370) with Ubud pickup.  
- **Need mud and engines instead?** [Private ATV near Ubud](/tours/bali-atv-adventure) at All New Bali Adventure — still book via WhatsApp with name, date, and hotel.

Coming from the airport first? Skim our [DPS to Ubud transfer guide](/blog/bali-airport-transfer-guide-dps-to-ubud), then plan temple clothes before your first courtyard stop.

### A note from Pejeng guides

Guests who stay east of Ubud often combine Tirta Empul or a village temple with the same day’s cycling. We keep spare sashes in the cycling van because Subak lanes pass shrines where a short prayer stop is normal — you should already be covered before you roll past. If you are only doing ATV mud tracks that day, temple clothes still matter for any side stop your driver suggests.

For families: children wear the same sarong/sash rules at major temples. Ask us for a child-length sash when you WhatsApp your ages.

Bring a light long-sleeve layer for early temple visits — stone courtyards stay cool before 9am, then heat builds fast. We would rather you over-cover and roll sleeves later than argue with gate staff over bare shoulders. Keep water and a small towel in your bag — Tirta Empul courtyards get wet, and Pejeng village paths get dusty by late morning.

### Book with clear questions

Message WhatsApp with your temple stop (if any), preferred adventure, and hotel area. We confirm sarong provision, pickup rules, and IDR pricing in one thread — no surprise “dress rental” add-ons at the gate.
`
  },
  {
    slug: "is-bali-swing-worth-it",
    title: "Is the Bali Swing Worth It? An Honest Review",
    excerpt: "You have seen the photos all over Instagram, but is the famous Bali Swing actually worth your time and money? Here is an honest local review — including Swing Heaven in Bongkasa from IDR 530,000.",
    publishedAt: "2026-08-06",
    author: "Sekar Bali Activity Team",
    image: '/images/adventures/bali-swing-rice-terrace.jpg',
    content: `
**Is the Bali Swing worth the money?** It depends on whether you want curated jungle photos or a quiet cultural day. For Instagram-style shots, a dedicated swing park is the product: harnessed high swings, nest frames, and flowing dresses. Sekar Bali Activity books **[Swing Heaven Bali](/tours/swing-heaven-bali)** in **Bongkasa** (Ayung River valley) from **IDR 530,000** (lunch package **IDR 630,000**) — not the Tegallalang rice-terrace strip. If you want village paths and lunch without a photo queue, book [Pejeng ricefield cycling](/tours/ubud-ricefield-cycling-tour) instead.

> **Key Takeaways**
> - Book Swing Heaven if photos are the goal — **IDR 530,000** / **IDR 630,000** with lunch
> - It is in **Bongkasa**, not Tegallalang
> - Dress hire **IDR 300,000** · photos on **your phone**
> - Required shuttle **IDR 400,000 Ubud / 650,000 south** — no self-meet
> - Peak-season waits still happen; go early
> - Skip it if you want culture over content — cycling + cooking is the better day

### Two different “Bali Swing” products

The phrase “Bali Swing” is an industry, not one park. Dozens of venues sit around **Tegallalang**. **Swing Heaven** is a separate jungle park on **Jl. Tangga Yuda, Bongkasa**. We sell the Bongkasa park because the IDR is published, lunch is optional, and it pairs with ATV in the same Abiansemal district. How the product works: [What is a Bali jungle swing?](/blog/what-is-bali-jungle-swing-2026).

**The pros (Swing Heaven):**
- Listed photo spots (swings, nests, jungle beds, Stairs 2 Heaven) in one ticket
- Insurance and a drink included; lunch package on the board
- Short drive from Ubud; required private shuttle **IDR 400,000** (Ubud) or **650,000** (south coast)

**The cons:**
- It is still a commercial photo park — not a temple or a village
- Waits grow in peak hours
- Ticket is non-refundable once issued; rain days get a 7-day voucher
- No professional photographer in the rate

### The verdict

If you are travelling with teens, on a honeymoon, or you specifically want the jungle-swing photo, **do it at Swing Heaven** and go in the morning. Full spend math: [Why spend on a Bali swing?](/blog/why-spend-on-bali-swing-2026). Social frames: [Instagram moments](/blog/bali-swing-instagram-moments-2026) · [couples / honeymoon](/blog/bali-swing-couples-honeymoon-photos-2026). Book the [Swing Heaven money page](/tours/swing-heaven-bali) or read the [2026 price and pickup guide](/blog/swing-heaven-bali-ubud-guide). Side-by-side with the terrace parks: [Swing Heaven vs Tegallalang](/blog/swing-heaven-vs-tegallalang-bali-swing). If you only want rice terraces without a swing ticket, walk Tegalalang on the [Full Day Ubud Tour](/tours/full-day-ubud-tour) and skip the extra.

**Book Swing Heaven** — [from IDR 530,000](/tours/swing-heaven-bali).
`
  },
  {
    slug: "top-5-traditional-balinese-foods",
    title: "Top 5 Traditional Balinese Foods You Must Try",
    seoTitle: 'Top 5 Balinese Foods | Cook Them at Tumang',
    excerpt: "From slow-roasted chicken to spicy sambal, here are the top 5 authentic Balinese dishes you need to taste during your holiday.",
    publishedAt: "2026-08-07",
    author: "Sekar Bali Activity Team",
    image: "https://images.unsplash.com/photo-1596649845347-f58c73c2ea6f?auto=format&fit=crop&w=1200&q=80",
    content: `
**What is the best traditional food in Bali?** The most iconic and culturally significant traditional Balinese food is **Ayam Betutu**, a whole chicken heavily marinated in a complex spice paste (Base Genep), wrapped in banana leaves, and slow-roasted for up to 12 hours. Other absolute must-try dishes include **Babi Guling** (spit-roasted suckling pig), **Sate Lilit** (minced meat wrapped around lemongrass stalks), **Lawar** (a vibrant salad of long beans, grated coconut, and rich spices), and the ubiquitous **Sambal Matah** (a raw, spicy shallot and lemongrass relish). To truly appreciate these complex flavors, travelers can learn to prepare them from scratch by booking [Tumang Bali Cooking Class](/tours/balinese-cooking-class).

### 1. Ayam Betutu (Slow-Cooked Spiced Chicken)
This is the king of Balinese cuisine. The secret is the *Base Genep* spice paste, which is stuffed inside the chicken and rubbed all over the skin before a long, slow roasting process. The meat becomes incredibly tender and intensely flavorful.

### 2. Sate Lilit (Balinese Satay)
Unlike traditional satay where chunks of meat are skewered, *Sate Lilit* is made from minced chicken, pork, or fish mixed with grated coconut and spices, then molded around a flat bamboo stick or lemongrass stalk before grilling.

### 3. Lawar (Traditional Salad)
Lawar is a mix of finely chopped vegetables (usually green beans or jackfruit), grated coconut, and minced meat, all bound together with rich herbs and spices. It is a staple at every Balinese ceremony.

### 4. Sambal Matah (Raw Relish)
You will find this on almost every table in Bali. It is a fresh, raw mixture of shallots, lemongrass, bird's eye chilies, kaffir lime, and coconut oil. It is spicy, citrusy, and addictive.

### 5. Babi Guling (Suckling Pig)
Usually reserved for special ceremonies, Babi Guling is famous for its crispy skin and tender meat, achieved by slow-roasting the pig over an open fire while basting it with coconut water and spices.

*(Want to learn how to cook Sate Lilit, Lawar, and Sambal Matah? Join [Tumang Bali Cooking Class](/tours/balinese-cooking-class)!)*
`
  },
  {
    slug: "how-to-get-around-ubud",
    title: "How to Get Around Ubud: Transport Guide 2026",
    excerpt: "Navigating the narrow, busy streets of Ubud can be challenging. Here is everything you need to know about private drivers, scooters, and ride-sharing apps.",
    publishedAt: "2026-08-08",
    author: "Sekar Bali Activity Team",
    image: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=1200&q=80",
    content: `
**How do you get around in Ubud, Bali?** The safest and most efficient way to get around Ubud in 2026 is by hiring a private driver for full-day excursions or using authorized ride-sharing apps (like Grab or Gojek) for short, point-to-point trips within the town center. While renting a scooter offers maximum flexibility and is very popular, it is only recommended for highly experienced riders with an international license due to the heavy traffic, steep ravines, and unpredictable road conditions surrounding the Ubud area. For travelers planning to visit multiple dispersed sites in one day, booking a comprehensive package like our [Full Day Ubud Tour](/#adventures) is the most cost-effective option, as it includes private, air-conditioned transport and completely eliminates the stress of navigation and parking.

### 1. Private Drivers (Best for Day Trips)
If you want to visit waterfalls, rice terraces, and temples outside of the town center, hiring a private driver for the day is the standard. It costs between $40-$60 USD for 10 hours. Your driver handles the traffic, knows the shortcuts, and waits for you at every stop.

### 2. Ride-Sharing Apps (Grab and Gojek)
These apps are the "Uber of Indonesia." You can order a car or a scooter-taxi right from your phone. 
*Note:* In central Ubud, local taxi syndicates heavily restrict ride-sharing cars from doing pickups. However, Gojek scooter-taxis are generally allowed everywhere and are the fastest way to beat central traffic.

### 3. Renting a Scooter
Renting a scooter costs about $5-$8 USD per day. It is cheap and fun, but please be honest about your riding ability. The roads around Ubud are narrow, winding, and crowded. Always wear a helmet, ensure your travel insurance covers riding, and carry an International Driving Permit.

### 4. Walking
Central Ubud (Jalan Raya Ubud, Monkey Forest Road, Hanoman Street) is very walkable. However, sidewalks are often uneven or non-existent once you leave the main commercial triangles, so comfortable walking shoes are a must!
`
  },
  {
    slug: "inside-balinese-cooking-class-pejeng",
    title: "Inside Tumang Bali Cooking Class Near Ubud",
    seoTitle: 'Inside Tumang Kitchen | Market & 10 Dishes',
    excerpt:
      "Market tour, rice-field walk, Base Genep, and 10+ dishes — what happens in Tumang Bali Cooking Class (promo IDR 450,000 / person; was IDR 506,370).",
    publishedAt: "2026-09-08",
    author: "Sekar Bali Activity Team",
    image: "/images/cooking/stovetop-class.jpg",
    content: `
**What happens in Tumang Bali Cooking Class near Ubud?** [Tumang Bali Cooking Class](/tours/balinese-cooking-class) is a family-run, hands-on village kitchen with Chef Wayan Suryana — morning market tour on AM sessions, rice-field walk, 10+ dishes, max 8 guests, English instruction, and complimentary Ubud-area pickup. Promo **IDR 450,000** / person (was IDR 506,370); private **IDR 1,000,000** per person. TripAdvisor Traveler’s Choice 2026.

> **Key Takeaways**
> - Shared class promo: **IDR 450,000** / person · max **8** guests · Ubud pickup included  
> - Private: **IDR 1,000,000** / person · **IDR 2,000,000** for 2  
> - Morning = market tour + kitchen; afternoon pairs well with Pejeng ricefield cycling  
> - Fully hands-on stations — not a hotel demo  
> - Book via Sekar Bali Activity WhatsApp — no upfront payment to inquire  

![Local guide explaining fresh market ingredients](/images/cooking/market-guide.jpg)

### 1. Morning Market Walk (AM sessions)

Great Balinese food starts at the pasar. On morning shared classes, guests walk a traditional market with the host — smell, touch, and sample galangal, turmeric, lemongrass, kaffir lime, and bird’s eye chilies before cooking.

Afternoon sessions skip the market and go straight into the rice-field walk and kitchen — ideal after [Pejeng ricefield cycling](/tours/ubud-ricefield-cycling-tour).

![Shaping traditional Balinese Sate Lilit skewers](/images/cooking/sate-lilit-prep.jpg)

### 2. Base Genep, Sate Lilit & 10+ Dishes

In the open-air kitchen, each guest works at their own station. You pound **Base Genep**, mold **Sate Lilit**, build sambals, and cook a full spread of classic dishes under Chef Wayan Suryana’s English instruction.

![Guests flipping Dadar Gulung pandan crepes](/images/cooking/crepe-flip-fun.jpg)

### 3. Dadar Gulung & Stovetop Fun

Dessert often includes **Dadar Gulung** — green pandan crepes with palm-sugar coconut. Flipping crepes over individual burners is the photo moment of the class.

![Traditional Balinese buffet feast](/images/cooking/buffet-spread.jpg)

### 4. The Family Feast

After cooking, the group sits family-style and eats what everyone prepared — cold drinks, tropical fruit, and conversation included in the shared experience.

### Prices & Booking (2026)

| Option | Price | Notes |
| --- | --- | --- |
| Shared morning / afternoon | **IDR 450,000** promo / person | Max 8 · Ubud pickup |
| Private (1 guest) | **IDR 1,000,000** | Exclusive kitchen |
| Private (2 guests) | **IDR 2,000,000** | Total for two |

Price verdict: [Is a cooking class in Ubud worth it?](/blog/cooking-class-ubud-price-2026-worth-it). Pair with cycling the same day: [Cycling + Tumang cooking itinerary](/blog/cycling-cooking-class-ubud-full-day-itinerary). Kitchen: [cookbalinese.com](https://cookbalinese.com/) · food day: [ubudfoodguide.com](https://ubudfoodguide.com/).

**Ready to cook?** [Book Tumang Bali Cooking Class](/tours/balinese-cooking-class) or message [WhatsApp](${buildWhatsAppContactUrl(`${SITE_URL}/blog/inside-balinese-cooking-class-pejeng`)}).
`
  },
  {
    slug: "pejeng-rice-terrace-cycling-vs-tegallalang",
    title: "Pejeng vs Tegallalang Cycling",
    excerpt: "Quiet Pejeng Subak lanes vs busy Tegallalang photo terraces — which Ubud rice-field day fits you. Lunch + free Ubud pickup on our ride.",
    publishedAt: "2026-08-16",
    author: "Sekar Bali Activity Team",
    image: "https://images.unsplash.com/photo-1552033501-8316dfc633a1?auto=format&fit=crop&w=1200&q=80",
    content: `
**Which is better for travelers in Ubud: cycling through Pejeng village or visiting Tegallalang Rice Terrace?** For travelers seeking quiet immersion, authentic cultural connection, and peaceful paved paths without tourist crowds, **Pejeng village cycling** is the superior choice. Located just 15 minutes east of Ubud, Pejeng offers uncrowded, flat Subak rice terrace routes alongside historical 13th-century water temples. In contrast, **Tegallalang** is ideal for short photo-ops and high-energy attractions like jungle swings, but suffers from steep stairways, heavy traffic, and commercial entry fees at every ridge.

> **Key Takeaways (TL;DR)**
> - **Pejeng Cycling**: Zero commercial swings, flat riding paths, authentic local farmers, integrated morning market visits, and historic water temples.
> - **Tegallalang**: Iconic steep views, Instagram swings, heavy tour bus traffic, multiple entry ticket booths, and stair climbing.
> - **Best Strategy**: Do Pejeng for your active morning cultural tour and stop briefly at Tegallalang if you want specific swing photography.

---

### 1. Crowds & Atmosphere: Peace vs. Commercial Buzz

When riding through **Pejeng**, you share narrow Subak paths with local rice farmers tending their crops and village families making morning offerings (*Canang Sari*). You will rarely see another tourist group on the trail.

In contrast, **Tegallalang** receives thousands of visitors daily. The main road is lined with souvenir shops, cafes, and loud music from swing venues. If your goal is "slow travel" and relaxation, Pejeng delivers the true countryside experience.

### 2. Terrain & Activity Type: Gentle Cycling vs. Steep Climbing

- **Ubud Ricefield Cycling Tour**: Paved, gently sloping village lanes and dirt ridge paths suitable for families, couples, and seniors. Our [Ubud Ricefield Cycling Tour](/tours/ubud-ricefield-cycling-tour) includes comfortable mountain bikes, helmets, and a dedicated local guide.
- **Tegallalang Walking**: Requires climbing hundreds of steep concrete steps down into the ravine and up the opposing ridge. It can be exhausting in 30°C (86°F) heat.

### 3. Cultural Value & Subak Heritage

While both locations use the UNESCO-recognized **Subak** cooperative irrigation system, Pejeng allows you to witness the system in active, everyday operation. You will see how water flows from ancient 14th-century temple dams like *Penataran Sasih* into community fields without modern machinery.

***

**Ready to ride the quiet side of Ubud?** Book the [Ubud ricefield cycling tour](/tours/ubud-ricefield-cycling-tour) — lunch included, free Ubud hotel pickup, Pejeng Subak lanes (not the Tegallalang swing strip). Pair with an afternoon [Tumang Bali Cooking Class](/tours/balinese-cooking-class) for a full culture day.
`
  },
  {
    slug: "what-is-base-genep-balinese-spice-paste-guide",
    title: "What Is Base Genep Spice Paste?",
    seoTitle: 'What Is Base Genep? | Cook It at Tumang',
    excerpt: "Base Genep explained — 15-spice Balinese paste, why hand-pounding matters, and where to cook it in Pejeng.",
    publishedAt: "2026-08-19",
    author: "Sekar Bali Activity Team",
    image: "/images/cooking/stovetop-class.jpg",
    content: `
**What is Base Genep in Balinese cuisine?** Base Genep (pronounced *Bah-say Guh-nup*) is the foundational 15-ingredient spice paste used across Balinese cooking to flavor curries, meats, satay (*Sate Lilit*), and roasted dishes like *Ayam Betutu*. Combining galangal, yellow turmeric, lesser galangal (*kencur*), ginger, lemongrass, candlenuts, shallots, garlic, and aromatic seeds, Base Genep balances the four elemental flavors of Balinese philosophy (spicy, bitter, sweet, and pungent) while acting as a natural digestive tonic (*Jamu*).

> **Key Takeaways (TL;DR)**
> - **Core Rhizomes**: Galangal, Turmeric, Ginger, and Lesser Galangal (*Kencur*).
> - **Aromatic Seeds**: Coriander seeds, white pepper, black pepper, and nutmeg.
> - **Traditional Tool**: Always ground manually using a heavy granite mortar and pestle (*ulekan*) to release essential oils without scorching the spices.
> - **Hands-On Experience**: Included as step one in [Tumang Bali Cooking Class](/tours/balinese-cooking-class).

---

### The 4 Pillars of Base Genep Spices

Balinese cuisine categorizes spices by color and cosmic energy according to ancient Ayurvedic and Balinese Hindu manuscripts (*Lontar*):

1. **Yellow (Kunyit / Turmeric)**: Symbolizes warmth and purity; acts as a powerful anti-inflammatory antioxidant.
2. **White (Lengkuas / Galangal)**: Provides sharp, piney notes that cut through rich coconut milk.
3. **Red (Cabai / Chili)**: Adds heat and stimulates metabolism.
4. **Black/Dark (Kencur & Spices)**: Pungent and earthy, aiding digestion and stomach comfort.

### Why Mortar & Pestle Beats a Food Processor

In our [Balinese Cooking Class](/tours/balinese-cooking-class), we teach guests why electric food processors are avoided by traditional cooks. High-speed blades shear the cell walls of fresh rhizomes and heat up the mixture, bittering the delicate volatile oils. 

Hand-pounding with a stone mortar (*ulekan*) crushes the fibers gently, releasing deep, aromatic fragrance without overheating the paste.

![Guests pounding Base Genep in a stone mortar](/images/cooking/market-guide.jpg)

### Where to Experience Base Genep in Ubud

Nothing matches the experience of smelling Base Genep as it sizzles in coconut oil over an open flame in a traditional outdoor kitchen. 

Book your seat at [Tumang Bali Cooking Class](/tours/balinese-cooking-class) near Ubud — make Base Genep from scratch and cook 10+ dishes (shared promo IDR 450,000 / person (was IDR 506,370) with Ubud pickup). Add [ricefield cycling](/tours/ubud-ricefield-cycling-tour) earlier the same day, or open [Book](/book) to send dates on WhatsApp.
`
  },
  {
    slug: "bali-airport-transfer-guide-dps-to-ubud",
    title: "DPS to Ubud Transfer Guide",
    excerpt: "Private DPS→Ubud transfer from IDR 700,000: 60–90 min, avoid arrival-hall touts. Pre-book with flight tracking — no surge surprises.",
    publishedAt: "2026-08-21",
    author: "Sekar Bali Activity Team",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80",
    content: `
**What is the best way to travel from Bali Airport (DPS) to Ubud?** The safest, most stress-free option for arriving travelers is booking a pre-arranged **private airport transfer**. The drive from Ngurah Rai International Airport (DPS) to Ubud takes approximately **60 to 90 minutes** depending on traffic via the Sanur bypass route. Pre-booked private transfers with Sekar Bali Activity are a fixed flat rate of **IDR 700,000**, including flight tracking, toll fees, luggage assistance, and a dedicated driver holding a name sign inside the arrival hall.

> **Key Takeaways (TL;DR)**
> - **Distance**: 37 km (23 miles) from DPS Airport to central Ubud / Pejeng.
> - **Travel Time**: 60 min (early morning / late night) to 105 min (peak afternoon traffic 3 PM - 7 PM).
> - **Avoid Airport Touts**: Unregulated airport hawkers inside the arrival hall often charge 600,000 - 800,000 IDR ($40-$55 USD).
> - **Fixed Pre-Booking**: Secure flat-rate pricing from **IDR 700,000** with our [Private Airport Transfers](/transfers).

---

### Comparison of DPS to Ubud Transport Options

| Option | Fixed Price (IDR) | Pros | Cons |
| --- | --- | --- | --- |
| **Private Driver (Pre-booked)** | 700,000 | Name sign at arrivals, flight tracking, flat rate, AC vehicle | Requires booking 24h prior |
| **Official Airport Taxi Desk** | 450,000 - 550,000 | Legitimate desk | Queue lines can exceed 45 minutes during peak flights |
| **Arrival Hall Touts** | 600,000 - 800,000+ | Immediate departure | Unregulated, aggressive bargaining required |
| **Ride-Share Apps (Grab/Gojek)** | 320,000 - 400,000 | App convenience | Must walk to distant pickup zone; surge pricing during rain |

### 3 Essential Arrival Tips for First-Time Bali Visitors

1. **Meet Your Driver Past Customs**: After passing baggage claim and customs, walk past the currency exchange booths toward the designated **Driver Meeting Area**. Your pre-booked driver will be holding a clear sign with your name.
2. **Flight Tracking Included**: When you book through [Sekar Bali Activity Transfers](/transfers), we track your flight number in real-time. If your flight is delayed 2 hours, your driver automatically adjusts arrival time without extra penalty fees.
3. **Combine Airport Pickups with Tours**: Arriving early in the morning? Many guests combine their airport transfer with a stop at Tanah Lot or a [Tumang Bali Cooking Class](/tours/balinese-cooking-class) the same day.

### After you land: plan your first Ubud adventures

Once you settle in Ubud / Pejeng, most guests book:

- [Bali ATV Adventure](/tours/bali-atv-adventure) at All New Bali Adventure (from IDR 750K)
- [Ubud Ricefield Cycling Tour](/tours/ubud-ricefield-cycling-tour) with free Ubud hotel pickup (promo IDR 550K, was 650K)
- [Tumang Bali Cooking Class](/tours/balinese-cooking-class) — shared promo IDR 450,000 / person (was IDR 506,370) with Ubud pickup

Or open [Book](/book) and send the WhatsApp form — no upfront payment to inquire.

***

**Need a smooth ride to Ubud?** Book your reliable [Private Airport Transfer](/transfers) with Sekar Bali Activity today for flat-rate peace of mind.
`
  },
  {
    slug: "authentic-balinese-village-etiquette-for-travelers",
    title: "Authentic Balinese Village Etiquette: 7 Cultural Rules Every Traveler Should Know",
    excerpt: "Navigating village life in Pejeng and Ubud with respect. Learn traditional rules for temple visits, daily offerings (Canang Sari), local homes, and Banjar customs.",
    publishedAt: "2026-08-23",
    author: "Sekar Bali Activity Team",
    image: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=1200&q=80",
    content: `
**What cultural etiquette rules should travelers follow when visiting Balinese villages like Pejeng?** When visiting authentic Balinese villages, travelers should always wear a sarong (*kamen*) and waist sash (*selendang*) in temples, avoid stepping on floor offerings (*Canang Sari*), use their right hand when giving or receiving items, remove shoes before entering family compound homes, and dress modestly with covered shoulders. These small acts of respect honor local *Banjar* (community council) traditions and foster warm hospitality from local villagers.

> **Key Takeaways (TL;DR)**
> - **Never Step on Offerings**: *Canang Sari* are small palm-leaf boxes with flowers placed on sidewalks and pathways. Walk around them carefully.
> - **Use Your Right Hand**: The left hand is traditionally considered impolite for handing over money or greeting people.
> - **Temple Attire**: Sarong + sash mandatory for all genders; shoulders covered.
> - **Head is Sacred**: Avoid touching anyone's head (including children), as the head is revered as the highest spiritual point of the body.

---

### 1. Respecting Canang Sari Offerings

Every morning and afternoon, Balinese women place small, hand-woven palm leaf baskets containing colorful flowers, rice, and incense on ground walkways, doorsteps, and temple altars. 

If you accidentally step on an unlit offering, don't panic! Simply say a quiet *"Ma'af"* (sorry). However, never step directly on active offerings with burning incense.

### 2. Visiting Family Compounds & Local Homes

When joining our [Balinese Cooking Class](/#adventures) or visiting a local Pejeng family compound, always take off your sandals or shoes at the entrance of the sleeping and kitchen pavilions. 

Greetings are usually given with a gentle nod and a smile, or by placing your hands together at chest height (*Om Swastiastu*).

### 3. Cycling & Walking Through Village Trails

When cycling on narrow village trails during our [Ubud Ricefield Cycling Tour](/tours/ubud-ricefield-cycling-tour), dismount your bicycle if passing through an active temple ceremony or village procession (*Melasti*). Ringing bike bells or rushing through a religious gathering is considered disrespectful.

***

**Want to experience authentic village life with local hosts?** Explore Pejeng with born-and-raised local guides on our [Full Day & Half Day Experiences](/#adventures).
`
  },
  {
    slug: "how-to-spot-ethical-luwak-coffee-in-bali",
    title: "Spot Ethical Luwak Coffee in Bali",
    excerpt: "Cage-free vs commercial Luwak farms near Ubud — wild harvest signs, tasting tips at Umah Kuno, and how to book a Pejeng visit.",
    publishedAt: "2026-08-27",
    author: "Sekar Bali Activity Team",
    image: "https://images.unsplash.com/photo-1559525839-b184a4d698c7?auto=format&fit=crop&w=1200&q=80",
    content: `
**How can travelers ensure their Luwak coffee tasting in Bali is ethical and cage-free?** Ethical Luwak coffee comes exclusively from **wild, free-roaming Asian Palm Civets** that forage naturally for coffee cherries in open jungle ecosystems at night. To spot ethical sourcing in Bali, look for plantations that **do not display caged civets in tourist viewing pens**, harvest beans seasonally from forest floors, and allow guests to walk through natural shade-grown gardens like **Umah Kuno** in Pejeng. Cage-free coffee yields superior taste because wild civets pick only the absolute ripest, sweet coffee cherries.

> **Key Takeaways (TL;DR)**
> - **Red Flag**: Any plantation keeping civets in small wire cages for tourist display or photo-ops.
> - **Wild Sourcing**: Natural civets eat a varied diet of wild fruits, insects, and ripe cherries, resulting in chemical-free digestive fermentation.
> - **Flavor Difference**: Wild Luwak coffee is smooth, naturally low in acidity, and caramel-toned without bitter aftertastes.
> - **Ethical Visit**: Book our [Luwak Coffee Plantation Experience](/#adventures) at Umah Kuno.

---

### Cage-Free vs. Caged Luwak Coffee Comparison

| Feature | Wild Harvested (Umah Kuno) | Caged Commercial Farms |
| --- | --- | --- |
| **Civet Welfare** | 100% Free-roaming in open jungle | Confined in wire cages |
| **Diet** | Balanced: Papaya, banana, insects & ripe cherries | Force-fed only coffee cherries |
| **Bean Selection** | Civets pick only the top 1% ripest cherries | Unripe cherries mixed in |
| **Taste Profile** | Ultra-smooth, complex, low acid, chocolate-caramel notes | Harsh, bitter notes from forced diet |
| **Animal Display** | No animals in cages; natural habitat tour | Caged animals used for tourist selfies |

### Traditional Hand-Roasting over Open Fire

At **Umah Kuno**, wild-harvested beans are washed, solar-dried, and hand-roasted over an open wood fire in clay pans. Guests can participate in roasting and grinding beans using heavy wooden pestles.

![Roasting Luwak coffee beans hand-roasted over wood fire](/images/cooking/stovetop-class.jpg)

### Book an Ethical Coffee Tasting in Pejeng

Enjoy a tasting flight of wild Luwak coffee and traditional Balinese herbal teas overlooking the Pejeng jungle ravine.

Book the [Luwak Coffee Plantation](/tours/luwak-coffee-plantation) tasting, or build a Pejeng day with [ricefield cycling](/tours/ubud-ricefield-cycling-tour) and a [Balinese cooking class](/tours/balinese-cooking-class). Start on [Book](/book) if you already know your date.
`
  },
  {
    slug: 'ubud-ricefield-cycling-tour-guide-2026',
    title: 'Ubud Cycling Tour Guide 2026',
    excerpt: 'Ubud ricefield cycling — promo IDR 550K (was 650K), free hotel pickup, lunch, and the Pejeng village itinerary step by step.',
    publishedAt: '2026-09-01',
    author: 'Sekar Bali Activity',
    image: '/images/adventures/cycling.jpg',
    content: `
**How much does the Ubud Ricefield Cycling Tour cost?** Sekar Bali Activity offers the 2-hour Ubud Ricefield Cycling Tour for **promo IDR 550,000 per person** (was **IDR 650,000**), including **free hotel pickup within Ubud**, lunch, plus a guided ride through Pejeng rice terraces and village life.

> **Key Takeaways**
> - **Promo IDR 550,000** per person (was 650,000) — 525,000 (2) · 500,000 (3+) — free Ubud hotel pickup (Tumang cooking class also includes complimentary Ubud pickup)
> - 8-step itinerary: ricefield cycling, harvesting, Balinese house visit, carving art, and local village life
> - Lunch included at a local village restaurant
> - Gentle village paths — suitable for families, couples, and first-time cyclists
> - Book via WhatsApp or tap **Details** in the booking popup to preview the full itinerary

---

## Why Choose the Ubud Ricefield Cycling Tour?

Unlike crowded main-road bike rentals, this tour follows quiet village lanes east of central Ubud through **Pejeng** — one of Bali's oldest cultural areas. You cycle past Subak irrigation channels, meet local families, and see rice harvesting in season without rushing through tourist hotspots.

## 2-Hour Itinerary (8 Steps)

1. **Hotel pickup** — free within Ubud (other areas may incur a surcharge)
2. **Ricefield cycling** — gentle trails through green terraces
3. **Sightseeing & harvesting activity** — seasonal hands-on experience
4. **Visit a Balinese house** — see traditional compound life
5. **Balinese carving art** — watch or try local craftsmanship
6. **See local people life** — village pace, not tourist buses
7. **Lunch stop** — village restaurant meal included
8. **Drop back to hotel** — relaxed end to a 2-hour cultural ride

## What Is Included

| Include | Details |
| --- | --- |
| Free Ubud pickup & drop-off | Included on cycling — Tumang cooking also includes complimentary Ubud pickup; ATV/rafting/tubing add a hotel pickup charge |
| Mountain bike & helmet | Comfortable bikes for village paths |
| English-speaking local guide | Born-and-raised Pejeng guides |
| Lunch | One meal at a local village restaurant |
| Village experiences | House visit, carving, harvesting (seasonal) |

## Who Is This Tour For?

Families with children, couples wanting a slower Bali day, and anyone who prefers culture over adrenaline. If you want mud and motors instead, see our [Bali ATV Adventure at All New Bali Adventure](/tours/bali-atv-adventure) or combine land and water with [ATV + Wos River tubing](/blog/atv-river-tubing-wos-river-bali).

## How to Book

Tap **Book Now** on the homepage, select **Ubud Ricefield Cycling Tour**, and use the **Details** button in the booking popup to read the full itinerary without leaving the form. Or open the [full tour page](/tours/ubud-ricefield-cycling-tour) and message us on WhatsApp with your date and hotel.

Want a full cultural day? Pair this ride with an afternoon [Tumang Bali Cooking Class](/tours/balinese-cooking-class) — see the [Cycling & Cooking Class Ubud itinerary](/blog/cycling-cooking-class-ubud-full-day-itinerary).

**Ready to ride?** [Book the Ubud Ricefield Cycling Tour](/tours/ubud-ricefield-cycling-tour) — promo IDR 550,000 (was 650,000) with lunch and free Ubud pickup.
`
  },
  {
    slug: 'bali-whitewater-rafting-near-ubud-guide',
    title: 'Whitewater Rafting Near Ubud: Rapids, Prices & Booking Guide (2026)',
    excerpt: 'Plan a Bali whitewater rafting day near Ubud — Class II–III rapids, IDR 500,000 per person, safety gear included, and how to combine rafting with ATV or cycling.',
    publishedAt: '2026-09-01',
    author: 'Sekar Bali Activity',
    image: '/images/adventures/rafting.jpg',
    content: `
**How much does whitewater rafting near Ubud cost?** Sekar Bali Activity offers whitewater rafting at **IDR 500,000 per person**, or **IDR 450,000** when 2 or more guests book (minimum 2), including safety equipment, professional guides, and a post-ride lunch. **Hotel pickup is IDR 400,000 from Ubud or IDR 650,000 from the south coast**, or self-meet — it is not the free Ubud rule on cycling and cooking. Full 2026 IDR table: [Ayung rafting Ubud price](/blog/rafting-ubud-price-2026) · Bahasa: [harga rafting Ubud 2026](/blog/harga-rafting-ubud-2026).

> **Key Takeaways**
> - **IDR 500,000** · **IDR 450,000** for 2+ (min 2) on Class II–III rapids
> - Includes helmet, life jacket, safety briefing, guide, and lunch
> - Best for ages 7+ with basic swimming confidence
> - Pair with [ATV jungle trails](/tours/bali-atv-adventure) or [canyon tubing](/tours/canyon-tubing) for a multi-activity day
> - Use the booking popup **Details** button to preview the rafting itinerary before you confirm

---

## What to Expect on the River

After hotel pickup and a safety briefing, you paddle through jungle-lined rapids with an experienced guide. The route balances splashy sections with calmer stretches so first-timers can enjoy the ride without extreme whitewater.

## Typical Rafting Day Flow

1. Self-meet at the Ayung put-in, or hotel pickup (**IDR 400,000**)
2. Arrival, gear fitting, and safety briefing
3. Guided whitewater run on Class II–III rapids
4. Lunch and return transfer

## What Is Included

| Include | Details |
| --- | --- |
| Professional river guide | English-speaking, safety-focused |
| Helmet & life jacket | Fitted before launch |
| Lunch | Served after the river section |
| Insurance | Covered on the package |

## Build a Full Adventure Day

Many guests book rafting as one half of a bigger Bali adventure:

- **Land + water:** [Bali ATV at All New Bali Adventure](/tours/bali-atv-adventure) in the morning, rafting in the afternoon
- **Gentle float alternative:** [Canyon tubing](/tours/canyon-tubing) on the Wos River — lower intensity than rafting
- **Culture day:** [Ubud Ricefield Cycling Tour](/tours/ubud-ricefield-cycling-tour) with free Ubud pickup and lunch included

Compare all options in our [Bali adventure packages & prices guide](/blog/bali-adventure-packages-prices-2026).

## How to Book

Open the [Whitewater Rafting tour page](/tours/whitewater-rafting), tap **Book Now**, and send your name, date, group size, and pickup hotel on WhatsApp. Need help choosing between rafting and tubing? Read [ATV + River Tubing on the Wos River](/blog/atv-river-tubing-wos-river-bali).

**Book rafting near Ubud** — [Whitewater Rafting — IDR 500,000, or 450,000 for 2+](/tours/whitewater-rafting).
`
  },
  {
    slug: 'bali-canyon-tubing-guide-ubud',
    title: 'Bali Canyon Tubing Near Ubud: Wos River Float, Prices & Tips (2026)',
    seoTitle: 'Canyon Tubing Ubud | 500K · 450K 2+',
    excerpt: 'Canyon tubing Bali on the Wos River — IDR 500,000, or IDR 450,000 for 2+. Beginner-friendly. Pickup 400K or self-meet. Book WhatsApp.',
    publishedAt: '2026-09-01',
    author: 'Sekar Bali Activity',
    image: '/images/adventures/canyon-tubing.jpg',
    content: `
**What is canyon tubing in Bali?** Canyon tubing is a guided float down the **Wos River** on an inflatable tube, passing jungle canyon walls and calm crystal water. Sekar Bali Activity offers canyon tubing at **IDR 500,000 per person**, or **IDR 450,000** when 2 or more guests book — a gentler water adventure than whitewater rafting, ideal for couples and families. **Lunch is not included.** **Hotel pickup is IDR 400,000** or self-meet. Full 2026 table: [Wos River tubing price](/blog/wos-river-tubing-price-2026).

> **Key Takeaways**
> - **IDR 500,000** · **IDR 450,000** for 2+ on the Wos River
> - Beginner-friendly — no rafting paddle skills required
> - Popular combo: [ATV jungle track](/tours/bali-atv-adventure) first, then tube the river
> - Bring a change of clothes; towels available at base
> - Preview the itinerary in the booking popup via **Details**

---

## Canyon Tubing vs Whitewater Rafting

| | Canyon Tubing | Whitewater Rafting |
| --- | --- | --- |
| **Intensity** | Gentle float, canyon scenery | Class II–III rapids, more splash |
| **Price** | IDR 500,000 · 450,000 for 2+ | IDR 500,000 · 450,000 for 2+ (min 2) |
| **Best for** | First-timers, couples | Thrill-seekers, ages 7+ |
| **Tour page** | [Canyon Tubing](/tours/canyon-tubing) | [Whitewater Rafting](/tours/whitewater-rafting) |

## Typical Tubing Flow

1. Self-meet at the Wos canyon, or hotel pickup (**IDR 400,000**)
2. Briefing and gear fitting
3. Guided canyon tubing on the Wos River
4. Change into dry clothes — lunch is **not** in this ticket

## ATV + Tubing Combo (Most Popular)

The classic land-and-water day: race quad bikes through jungle mud at **All New Bali Adventure**, then cool off on the Wos River. Read the full combo guide: [ATV + River Tubing on the Wos River](/blog/atv-river-tubing-wos-river-bali).

## What to Bring

- Changing clothes or dry outfit
- Sunscreen for open sections
- Waterproof phone case (optional)
- Cash for extras

## How to Book

Visit the [Canyon Tubing Adventure page](/tours/canyon-tubing) or select tubing in the homepage booking form. Tap **Details** in the popup to see the itinerary without navigating away.

**Float the Wos River** — [Book Canyon Tubing — IDR 500,000, or 450,000 for 2+](/tours/canyon-tubing).
`
  },
  {
    slug: 'bali-adventure-packages-prices-2026',
    title: 'Bali Adventure Prices 2026',
    seoTitle: 'Bali Activity Prices 2026 | From 450K',
    excerpt: 'ATV from IDR 750K, rafting and tubing 500K (450K for 2+), ricefield cycling promo 550K (was 650K), private Mount Batur jeep sit-in 2.3M for 2 / 2.85M for 3 / tracking 1.8M for 2 / 750K (3+ tracking), Kintamani Day 1.3M promo, Tirta Empul 780K, Luwak 850K solo / 550K each for 4+, cooking 450K, full-day Ubud 600K solo / 350K each for 4+ — 2026 package prices in one place.',
    publishedAt: '2026-09-01',
    author: 'Sekar Bali Activity',
    image: '/images/adventures/hero-banner.jpg',
    content: `
**What do Bali adventure tours cost near Ubud in 2026?** Shopping **best price ATV / rafting / cycling / scooter** first? Use the [published best-rate hub](/blog/best-price-atv-rafting-cycling-scooter-ubud-2026). Sekar Bali Activity publishes transparent IDR pricing: **Single ATV from IDR 750,000**, **Tandem ATV from IDR 1,100,000**, **Whitewater Rafting IDR 500,000 (IDR 450,000 for 2+)**, **Canyon Tubing IDR 500,000 (IDR 450,000 for 2+)**, **Ubud Ricefield Cycling Tour promo IDR 550,000 (was 650,000)**, **Mount Batur sit-in jeep IDR 2,300,000 for 2 (minimum) · IDR 2,850,000 for 3 · tracking IDR 1,800,000 for 2 · tracking IDR 750,000 per person for 3+** (optional hot spring +IDR 150,000 with ticket), **Private Kintamani Day promo IDR 1,300,000** (was IDR 1,450,000; min 2), **Tumang Bali Cooking Class promo from IDR 450,000** (shared, Ubud pickup included), **Tirta Empul Purification IDR 780,000**, **Luwak Coffee Plantation IDR 850,000 for one guest, 550,000 each for 4+** (transport not included), **Full Day Ubud Tour IDR 600,000 for one guest (350,000 each for 4+)**, and **Half Day Ubud & Tanah Lot IDR 850,000 for one guest (550,000 each for 4+)**.

> **Key Takeaways**
> - All prices in Indonesian Rupiah (IDR) — no hidden booking fees to inquire
> - **Free Ubud pickup** on ricefield cycling and Tumang cooking; **private shuttle included** on Tirta Empu melukat; **island-wide pickup included** on the private Mount Batur jeep and Private Kintamani Day; ATV/rafting/tubing add IDR 400,000 hotel pickup
> - Every tour includes gear, guide, and insurance where listed on the tour page
> - Book on WhatsApp — send name, hotel, activity, and price
> - Tap **Details** in the booking popup to preview any tour itinerary instantly

---

## 2026 Price List (Near Ubud)

| Adventure | Price | Per | Tour Page |
| --- | --- | --- | --- |
| Single ATV | IDR 750,000 | 1 pax | [Bali ATV Adventure](/tours/bali-atv-adventure) |
| Tandem ATV | IDR 1,100,000 | 2 pax | [Bali ATV Adventure](/tours/bali-atv-adventure) |
| Whitewater Rafting | IDR 500,000 · 450,000 for 2+ | person | [Whitewater Rafting](/tours/whitewater-rafting) |
| Canyon Tubing | IDR 500,000 · 450,000 for 2+ | person | [Canyon Tubing](/tours/canyon-tubing) |
| Swing Heaven Bali | IDR 530,000 · 630,000 with lunch | person | [Swing Heaven](/tours/swing-heaven-bali) |
| Griya Beji Waterfall (melukat) | IDR 300,000 · palm 1,000,000 · healing 1,500,000 | person · Punggul · admission extra | [Griya Beji](/tours/griya-beji-waterfall) |
| Ubud Ricefield Cycling | Promo IDR 550,000 (was 650,000) | person | [Cycling Tour](/tours/ubud-ricefield-cycling-tour) |
| Mount Batur sit-in jeep | IDR 2,300,000 for 2 (min) · 2,850,000 for 3 · 950,000 (3+) | 2-guest package, private 4×4 | [Batur Jeep](/tours/batur-sunrise-jeep-tour) |
| Mount Batur tracking jeep | IDR 1,800,000 for 2 (min) · 750,000 (3+) | 2-guest package, jeep + trek | [Batur Jeep](/tours/batur-sunrise-jeep-tour) |
| Private Kintamani Day | IDR 1,300,000 promo (was 1,450,000) | person (min 2) | [Batur Jeep](/tours/batur-sunrise-jeep-tour) |
| Tumang Bali Cooking Class | IDR 450,000 promo | person shared | [Cooking Class](/tours/balinese-cooking-class) |
| Tirta Empul Purification (Melukat) | IDR 780,000 | person · ticket, sarong, offering, licensed guide, locker · shuttle optional | [Tirta Empu Melukat](/tours/tirta-empu-purification) |
| Luwak Coffee Plantation (Umah Kuno) | IDR 850,000 (1 guest) · 550,000 each (4+) | person | [Luwak Coffee](/tours/luwak-coffee-plantation) |
| Full Day Ubud Tour | IDR 600,000 (1 guest) · 350,000 each (4+) | private car | [Full Day Ubud](/tours/full-day-ubud-tour) |
| Half Day Ubud & Tanah Lot | IDR 850,000 (1 guest) · 550,000 each (4+) | private shuttle · tickets not included | [Half Day Tanah Lot](/tours/half-day-ubud-tanah-lot-tour) |

## Pickup Policy

- **Ubud Ricefield Cycling Tour:** Free pickup and drop-off within Ubud
- **Tumang Bali Cooking Class:** Complimentary Ubud-area pickup (shared & private)
- **Tirta Empul Purification (Melukat):** IDR 780,000 / person · shuttle optional (400K Ubud / 650K south) or self-meet free
- **Private Mount Batur jeep / Private Kintamani Day:** Hotel pickup included island-wide (not the IDR 400,000 add-on)
- **ATV, rafting, tubing:** Pickup available; **IDR 400,000** hotel pickup charge applies
- **Luwak Coffee Plantation:** Transport not included — arrange your own ride to Tampaksiring / Umah Kuno
- **Full Day / Half Day private tours:** Private car & driver included in the from-price; entrance fees extra

## Popular Combos & Pairings

1. **ATV + Wos River tubing** — jungle mud then river float. Guide: [ATV + River Tubing combo](/blog/atv-river-tubing-wos-river-bali) · Book: [Bali ATV Adventure](/tours/bali-atv-adventure)
2. **Cycling + Tumang cooking** — rice paddies then village kitchen. [Full itinerary](/blog/cycling-cooking-class-ubud-full-day-itinerary)
3. **Rafting + cycling** — adrenaline morning, cultural afternoon. [Rafting guide](/blog/bali-whitewater-rafting-near-ubud-guide) · [Cycling guide](/blog/ubud-ricefield-cycling-tour-guide-2026)
4. **ATV only** — best for first-time quad riders. [Bali ATV tour guide](/blog/bali-atv-tour-ubud-guide)
5. **Private Mount Batur jeep** — no-hike 4×4 to a crater-rim viewpoint near Kintamani. [Jeep guide](/blog/mount-batur-sunrise-jeep-tour-guide-2026) · [Jeep vs trek](/blog/mount-batur-jeep-vs-sunrise-trek)

## What Every Package Includes

Most adventures include hotel transfer (see pickup policy), safety gear, English-speaking guide, and lunch. The cycling tour includes **lunch** plus free Ubud pickup. Confirm inclusions on each tour page or via the booking **Details** button.

## How to Book (Fastest Path)

1. Open [sekarbaliactivity.com](/)
2. Tap **Book Now** on your chosen activity
3. Tap **Details** in the popup to read the full itinerary
4. Fill the form and send to WhatsApp — or read [How to Book on WhatsApp](/blog/how-to-book-bali-adventure-whatsapp)

**Compare and book** — [View all adventures on the homepage](/#adventures) or go direct to any [tour detail page](/tours/bali-atv-adventure).
`
  },
  {
    slug: 'bali-atv-all-new-bali-adventure-location-guide',
    title: 'All New Bali Adventure Location (Sedang Pin)',
    seoTitle: 'All New Bali Adventure Location | Sedang',
    excerpt:
      'Directions to All New Bali Adventure in Sedang. Book the ATV from 750K on the tour page — this URL is the pin only.',
    publishedAt: '2026-09-02',
    author: 'Sekar Bali Activity',
    image: '/images/adventures/atv-arena-entrance-sedang.jpg',
    content: `
**Where is All New Bali Adventure?** This page is **directions only**. Book the ride on [Bali ATV Adventure](/tours/bali-atv-adventure) — **All New ATV Bali from IDR 750,000**, lunch in. All ATV rides booked through Sekar Bali Activity meet at **All New Bali Adventure** on **Jl. Raya Krasan, Sedang, Kec. Abiansemal, Kabupaten Badung, Bali 80352**, near Ubud. The arena’s own site is [allnewbaliadventure.com](https://allnewbaliadventure.com/). We book the ride (WhatsApp, published IDR) — we do not operate the park.

> **Key Takeaways**
> - **Arena name:** All New Bali Adventure — **not the Sekar Bali office**
> - **Do not go to** Jalan Tunjung Biru, Banjar Kenderan (office / Google Business only)
> - **Official arena site:** [allnewbaliadventure.com](https://allnewbaliadventure.com/)
> - **Book here:** [Bali ATV Adventure](/tours/bali-atv-adventure) — WhatsApp from IDR 750,000 (this page is directions only)
> - **Single ATV:** IDR 750,000 · **Tandem ATV:** IDR 1,100,000
> - **Included:** lunch, boot shoes, helmet, insurance, safety briefing
> - **Pickup:** IDR 400,000 hotel pickup or free self-meet (cycling and Tumang cooking include free Ubud pickup)

---

## What Is All New Bali Adventure?

All New Bali Adventure is the jungle ATV arena where Sekar Bali Activity runs all quad bike tours. This is not a roadside rental — it is a purpose-built off-road track through jungle paths, muddy stretches, and river crossings with professional guides and on-site gear fitting.

**The arena is not the office.** Guests who open the Sekar Bali Google pin land at Jalan Tunjung Biru, Banjar Kenderan. That is admin only. Self-meet ATV at **Jl. Raya Krasan, Sedang**.

![Road entrance to the All New Bali Adventure ATV arena on Jl. Raya Krasan, Sedang](/images/adventures/atv-arena-entrance-sedang.jpg)

## What Happens When You Arrive

No riding experience is required — the first-timer flow is in the [Bali ATV for beginners guide](/blog/bali-atv-for-beginners-first-time-guide).

1. **Meet your guide** at the All New Bali Adventure base
2. **Gear fitting** — boot shoes and helmet sized for you
3. **Safety briefing** — English-speaking guide explains controls (no experience needed)
4. **ATV trail ride** — single or tandem through the jungle track
5. **Optional Wos River tubing** — float the river after the ATV session
6. **Lunch** — simple menu meal and change into dry clothes

## How to Get There

- **Hotel pickup:** Available for IDR 400,000. Book via [Bali ATV Adventure](/tours/bali-atv-adventure).
- **Self-drive:** Jl. Raya Krasan, Sedang, Kec. Abiansemal, Kabupaten Badung, Bali 80352. Message WhatsApp with your hotel for exact pickup time.
- **Free Ubud pickup:** Not included on ATV — free Ubud pickup applies to [ricefield cycling](/tours/ubud-ricefield-cycling-tour) and [Tumang cooking class](/tours/balinese-cooking-class).

## Single vs Tandem at All New Bali Adventure

| Option | Price | Best for |
| --- | --- | --- |
| Single ATV | IDR 750,000 (1 pax) | Solo riders wanting full control |
| Tandem ATV | IDR 1,100,000 (2 pax) | Couples and friends sharing one quad |

## Combine ATV with River Tubing

After the track at All New Bali Adventure, many guests add [Wos River tubing](/tours/canyon-tubing) for a land-and-water day. Read the full combo guide: [ATV + River Tubing](/blog/atv-river-tubing-wos-river-bali).

**Book ATV at All New Bali Adventure** — [Bali ATV Adventure from IDR 750,000](/tours/bali-atv-adventure).
`
  },
  {
    slug: 'ubud-hotel-pickup-bali-adventures-explained',
    title: 'Ubud Hotel Pickup for Bali Adventures: Free vs Surcharge Explained (2026)',
    excerpt: 'Which Sekar Bali Activity tours include pickup? Cycling and Tumang cooking (Ubud). Swing Heaven (driver included). Tirta Empu melukat (private shuttle). Private Mount Batur jeep (island-wide). ATV, rafting, tubing, and Griya Beji add IDR 400,000.',
    publishedAt: '2026-09-02',
    author: 'Sekar Bali Activity',
    image: '/images/adventures/cycling.jpg',
    content: `
**Which Bali tours include free Ubud hotel pickup?** The **Ubud Ricefield Cycling Tour** (promo IDR 550,000, was 650,000) and **Tumang Bali Cooking Class** (promo IDR 450,000 / person; was IDR 506,370) include complimentary hotel pickup within Ubud. **Swing Heaven** includes a **hotel driver in the ticket** (required — no self-meet). **Tirta Empul Purification (Melukat)** uses optional shuttle (**IDR 400,000** Ubud / **IDR 650,000** south) or free self-meet — IDR 780,000 per person covers ticket, sarong, offering, licensed guide, and locker. The **private Mount Batur jeep** includes hotel pickup **island-wide** in the jeep price. ATV, whitewater rafting, canyon tubing, and **Griya Beji Waterfall** do not — IDR 400,000 hotel pickup charge applies (or self-meet at the venue).

> **Key Takeaways**
> - **Free Ubud pickup:** Ricefield cycling + Tumang Bali Cooking Class
> - **Optional shuttle (same as ATV):** Tirta Empul melukat (IDR 780,000 / person · ticket, guide, sarong, offering, locker)
> - **Island-wide pickup included:** private Mount Batur jeep
> - **Private shuttle:** IDR 400,000 from Ubud · IDR 650,000 from the south coast (ATV, rafting, tubing, Griya Beji)
> - **Swing Heaven:** required shuttle — same zone rates (no self-meet)
> - **Cycling outside Ubud:** IDR 400,000 surcharge (e.g. Seminyak, Canggu, Kuta)
> - **Motorbike Canggu / Jimbaran / Nusa Dua shuttle:** IDR 650,000 once per booking
> - **Private shuttle:** your driver waits during the activity and drives you back — no Grab needed. Own driver or Grab is always fine (self-meet free)
> - **Booking:** Set your hotel pin in the booking popup map

---

## Pickup Policy by Activity

| Activity | Free Ubud Pickup | Outside Ubud |
| --- | --- | --- |
| Ubud Ricefield Cycling Tour | ✅ Yes | +IDR 400,000 |
| Tumang Bali Cooking Class | ✅ Yes | Ask WhatsApp |
| Tirta Empul Purification (Melukat) | Optional 400K / 650K or self-meet free | Ask WhatsApp |
| Private Mount Batur jeep | ✅ Island-wide (included) | Included in jeep price |
| Single / Tandem ATV | ❌ No | +IDR 400,000 |
| Whitewater Rafting | ❌ No | +IDR 400,000 |
| Canyon Tubing | ❌ No | +IDR 400,000 |
| Swing Heaven Bali (Bongkasa) | ✅ Yes — driver included (required) | Included in the ticket |
| Griya Beji Waterfall (Punggul) | ❌ No — self-meet free | +IDR 400,000 |
| Bali Motorbike Tour | ✅ Chosen-area pickup in the scooter promo | Canggu / Jimbaran / Nusa Dua shuttle **IDR 650,000** once per booking |

## Why Cycling Includes Free Pickup

The cycling tour is a 2-hour village experience starting from Pejeng. Pickup within Ubud is built into the promo IDR 550,000 price (was 650,000) along with lunch. See the [cycling tour guide](/blog/ubud-ricefield-cycling-tour-guide-2026).

## Tumang Cooking Class Pickup

Tumang Bali Cooking Class includes complimentary pickup for hotels in the Ubud area on shared and private sessions. Details: [Tumang cooking class](/tours/balinese-cooking-class).

## Tirta Empu Melukat Shuttle

The [Tirta Empul Purification (Melukat)](/tours/tirta-empu-purification) rate (**IDR 780,000 per person**) includes ticket, sarong, offering, licensed guide, and locker. Shuttle is optional (IDR 400,000 Ubud / IDR 650,000 south) or self-meet free. Guide: [Tirta Empu melukat near Ubud](/blog/tirta-empu-melukat-ubud-guide).

## Mount Batur Jeep Pickup (Island-Wide)

The [private Mount Batur jeep](/tours/batur-sunrise-jeep-tour) includes hotel pickup and drop-off from Ubud, Canggu, Seminyak, Sanur, Kuta, Nusa Dua, and nearby areas — typically 02:00–03:00 AM. You do **not** pay the IDR 400,000 ATV/rafting pickup add-on. South Bali leaves earliest; Ubud is a little later. Confirm the exact time on WhatsApp.

## Private Shuttle: Your Driver Waits for You

The private shuttle (**IDR 400,000 from Ubud**, or **IDR 650,000 from the south coast**) is a **private car for your group only** — not a shared bus. Your driver collects you at your hotel, **waits while you do the activity**, and drives you back. There is no Grab or Gojek to order there and back, and no waiting for an app ride at a rural venue after rafting. We work with quality local drivers we trust, so you can focus on the activity.

Prefer your own driver, a Grab, or a Gojek? That is always fine — self-meet at the venue has no transport fee (Swing Heaven is the exception: its shuttle is required). Side-by-side costs: [private shuttle vs Grab](/blog/private-shuttle-vs-grab-bali-activities-2026).

## How Pickup Works When You Book

1. Tap **Book Now** on [sekarbaliactivity.com](/)
2. Pin your hotel on the map in the booking popup
3. The form shows **Within Ubud: Free Pickup** (cycling / Tumang cooking) or the IDR 400,000 hotel pickup charge
4. Send to WhatsApp — your price includes any pickup fee

## ATV Pickup to All New Bali Adventure

ATV rides run at **All New Bali Adventure** arena. Most guests book hotel pickup for IDR 400,000 rather than self-driving. Details: [All New Bali Adventure location guide](/blog/bali-atv-all-new-bali-adventure-location-guide).

## Swing Heaven Pickup (Bongkasa)

[Swing Heaven](/tours/swing-heaven-bali) is on **Jl. Tangga Yuda, Bongkasa** — not the Tegallalang strip. **Required shuttle is IDR 400,000** once per booking (Ubud and outside) — no self-meet. Share the hotel pin on WhatsApp. Pin and timing: [Swing Heaven Bongkasa location](/blog/swing-heaven-bongkasa-location).

## Griya Beji Pickup (Punggul)

[Griya Beji Waterfall](/tours/griya-beji-waterfall) is on **Jl. Mawar, Desa Punggul** — not Tirta Empul. Hotel pickup is the same **IDR 400,000** adventure surcharge, or self-meet at the park. Pin and prices: [Griya Beji Ubud guide](/blog/griya-beji-waterfall-ubud-guide).

## Motorbike shuttle from Canggu, Jimbaran, or Nusa Dua

The [Bali motorbike tour](/tours/bali-motorbike-traveling-trip) includes pickup at your chosen area in the scooter promo. If we collect you from **Canggu, Jimbaran, or Nusa Dua**, add **IDR 650,000 once per booking**. That is not the IDR 400,000 ATV/rafting surcharge. Skip it if your pin is already in the ride area. Table: [motorbike tour price 2026](/blog/bali-motorbike-tour-price-2026).

**Book with the right pickup** — [Ubud Ricefield Cycling (free Ubud pickup)](/tours/ubud-ricefield-cycling-tour) · [Tirta Empul melukat (shuttle optional)](/tours/tirta-empu-purification) · [private Mount Batur jeep (pickup included)](/tours/batur-sunrise-jeep-tour) · [ATV at All New Bali Adventure](/tours/bali-atv-adventure) · [Swing Heaven (required shuttle IDR 400K)](/tours/swing-heaven-bali) · [Griya Beji Waterfall (IDR 400K or self-meet)](/tours/griya-beji-waterfall) · [Bali motorbike tour (Canggu / Jimbaran / Nusa Dua shuttle IDR 650K)](/tours/bali-motorbike-traveling-trip).
`
  },
  {
    slug: 'rafting-vs-tubing-vs-atv-near-ubud',
    title: 'Rafting vs Tubing vs ATV Near Ubud',
    excerpt: 'Compare rafting, Wos tubing, and ATV near Ubud — prices, intensity, duration, and best combos.',
    publishedAt: '2026-09-02',
    author: 'Sekar Bali Activity',
    image: '/images/adventures/hero-banner.jpg',
    content: `
**What is the best adventure near Ubud — ATV, rafting, or tubing?** It depends on your style: **ATV** (from IDR 750,000) for jungle mud and quad bikes at All New Bali Adventure; **rafting** (IDR 500,000, or IDR 450,000 for 2+) for Class II–III rapids; **canyon tubing** (IDR 500,000, or IDR 450,000 for 2+) for a gentle Wos River float. Sekar Bali Activity offers all three with WhatsApp booking.

> **Key Takeaways**
> - **Most adrenaline:** Single ATV at All New Bali Adventure
> - **Most splash:** Whitewater rafting (Class II–III)
> - **Most relaxed water:** Canyon tubing on the Wos River
> - **Best value + free pickup:** Ubud Ricefield Cycling (promo IDR 550,000, was 650,000, lunch included, free Ubud pickup)
> - **Best combos:** **[ATV + Ayung rafting](/tours/atv-rafting-combo)** (flagship, from 1.25M) · ATV + Wos tubing (gentler) · [Cycling + cooking class Ubud](/blog/cycling-cooking-class-ubud-full-day-itinerary)

---

## Side-by-Side Comparison

| | ATV | Rafting | Canyon Tubing | Cycling |
| --- | --- | --- | --- | --- |
| **Price** | IDR 750K+ | IDR 500K · 450K for 2+ | IDR 500K · 450K for 2+ | Promo 550K (was 650K) |
| **Intensity** | High | Medium–High | Low–Medium | Low |
| **Duration** | 1.5 hrs | 3 hours | 2.5 hours | 2 hours |
| **Environment** | Jungle mud track | River rapids | River float | Rice terraces |
| **Free Ubud pickup** | No | No | No | Yes |
| **Tour page** | [ATV](/tours/bali-atv-adventure) | [Rafting](/tours/whitewater-rafting) | [Tubing](/tours/canyon-tubing) | [Cycling](/tours/ubud-ricefield-cycling-tour) |

## Who Should Choose ATV?

Choose [Bali ATV Adventure](/tours/bali-atv-adventure) if you want mud, motors, and jungle trails. Beginners welcome — full briefing at All New Bali Adventure. Couples often pick tandem (IDR 1,100,000 for 2 pax).

## Who Should Choose Rafting?

Choose [Whitewater Rafting](/tours/whitewater-rafting) if you want team paddling through rapids. Best for ages 7+ with basic swimming confidence. More intense than tubing.

## Who Should Choose Canyon Tubing?

Choose [Canyon Tubing](/tours/canyon-tubing) for a calm float through jungle canyon walls. Cheapest water activity and the natural partner for an [ATV + tubing combo](/blog/atv-river-tubing-wos-river-bali).

## Who Should Choose Cycling?

Choose [Ubud Ricefield Cycling](/tours/ubud-ricefield-cycling-tour) for culture over adrenaline — village paths, Balinese house visit, lunch included, and free Ubud pickup (also included on Tumang cooking class).

## Best Combo Days

1. **[ATV + Ayung rafting](/tours/atv-rafting-combo)** — flagship mud-then-Class-II–III day from **IDR 1,250,000**, **10% mix** at checkout ([price story](/blog/atv-rafting-combo-ubud-2026))
2. **ATV + tubing** — morning quad bikes, afternoon Wos River float ([gentler add-on](/blog/atv-river-tubing-wos-river-bali))
3. **Cycling + Tumang cooking** — rice paddies by day, village kitchen in the afternoon ([full itinerary](/blog/cycling-cooking-class-ubud-full-day-itinerary))
4. **Full price comparison** — [Bali adventure packages 2026](/blog/bali-adventure-packages-prices-2026)

**Ready to book?** Open the [ATV + rafting money page](/tours/atv-rafting-combo) or compare all tours on the [homepage](/#experiences).
`
  },
  {
    slug: 'cycling-cooking-class-ubud-full-day-itinerary',
    title: 'Cycling + Tumang Cooking Class Day in Ubud',
    seoTitle: 'Cycling + Cooking Ubud | Promo 550K + 450K',
    excerpt:
      'Pejeng ricefield cycling (promo IDR 550K, was 650K, free Ubud pickup) plus Tumang cooking (promo 450K) — one WhatsApp day. No deposit to inquire.',
    publishedAt: '2026-09-03',
    author: 'Sekar Bali Activity',
    image: '/images/cycling/rice-field-bikes.jpg',
    content: `
**What is the best cycling and cooking class combo in Ubud?** Pair Sekar Bali Activity’s **Ubud Ricefield Cycling Tour** (promo IDR 550,000, was 650,000 — free Ubud hotel pickup, lunch included) with **Tumang Bali Cooking Class** (shared promo IDR 450,000 / person (was IDR 506,370) — market tour on morning sessions, rice-field walk, 10+ dishes, max 8 guests, complimentary Ubud pickup) for a full cultural day near Ubud.

> **Key Takeaways**
> - Competitor-style combo day: **rice paddy cycling** first, **Tumang cooking class** in the afternoon
> - Cycling: **promo IDR 550,000** / person (was 650,000) · free Ubud pickup · bike, helmet, guide, lunch, insurance
> - Tumang cooking: **IDR 450,000** promo / person · Ubud pickup included · 10+ dishes · max 8 guests
> - Private Tumang kitchen: **IDR 1,000,000** per person (**IDR 2,000,000** for 2 guests)
> - Route is **gentle Pejeng village / countryside cycling** — not a crowded Tegallalang photo stop
> - Book both on WhatsApp in one message for the same date — no upfront payment to inquire

---

## Why Travelers Search “Cycling & Cooking Class Ubud”

Operators like ubudcyclingtour.com and multi-day packages on ByFood and Bali Travel Life rank for **cycling cooking class Ubud** because guests want activity *and* culture in one day. Sekar Bali Activity delivers the same intent with Pejeng ricefield cycling plus **[Tumang Bali Cooking Class](https://tumangbaliclass.com/balinese-cooking-class-ubud)** — TripAdvisor Traveler’s Choice 2026.

## Full-Day Sample Itinerary

| Time | What you do | Product |
| --- | --- | --- |
| Morning (2 hours) | Free hotel pickup (Ubud), bike fitting, Pejeng ricefield ride, village stops, lunch | [Ubud Ricefield Cycling Tour](/tours/ubud-ricefield-cycling-tour) |
| Late morning | Drop back to hotel to freshen up | Cycling |
| Afternoon class | Tumang kitchen: rice-field walk, Base Genep, 10+ dishes, feast | [Tumang Bali Cooking Class](/tours/balinese-cooking-class) |

Prefer a morning Tumang class with market tour? Book cooking first, then a lighter afternoon ride — ask WhatsApp to flip the order.

## What’s Included (Each Part)

### Ricefield / countryside cycling (2 hours)

| Include | Details |
| --- | --- |
| Free Ubud hotel pickup & drop-off | Built into the cycling package |
| Bicycle, helmet & English-speaking guide | All fitness levels — mostly flat village paths |
| Lunch | One meal at a village restaurant |
| Cultural stops | Harvesting (seasonal), family house, carving studio |
| Insurance | Included |

### Tumang Bali Cooking Class (afternoon or morning)

| Include | Details |
| --- | --- |
| Hands-on cooking (10+ dishes) | Chef Wayan Suryana · English instruction |
| Morning market tour | AM shared session only |
| Rice-field walk | Village kitchen near Ubud |
| Complimentary Ubud-area pickup | Shared & private options |
| Max 8 guests (shared) | Fully hands-on stations |

## Prices 2026 (Transparent IDR)

| Experience | From price | Notes |
| --- | --- | --- |
| Ubud Ricefield Cycling Tour | **Promo IDR 550,000** / person (was 650,000) | 525,000 (2) · 500,000 (3+) |
| Tumang Bali Cooking Class (shared) | **IDR 450,000** promo / person | Ubud pickup included |
| Tumang private (1 guest) | **IDR 1,000,000** | Exclusive kitchen · **IDR 2,000,000** for 2 |
| Same-day combo (both) | Ask via WhatsApp | We confirm availability for one date |

Competitor combo packages online often list ~USD 90–130. Our transparent IDR rates let you book **direct via WhatsApp** without aggregator markups.

## Who This Day Is For

- Couples and small groups who want **culture over adrenaline**
- Travelers comparing **Pejeng village cycling** vs Tegallalang crowds
- Food lovers who want a real **cooking class Ubud** with market tour options
- Guests who already booked ATV/rafting and want a slower second day — see also [Pejeng vs Tegallalang](/blog/pejeng-rice-terrace-cycling-vs-tegallalang)

Prefer mud and motors instead? Start with [Bali ATV for Ubud](/blog/bali-atv-tour-ubud-guide) or the [ATV + Wos River tubing combo](/blog/atv-river-tubing-wos-river-bali).

## How to Book the Combo on WhatsApp

1. Tap **Book** on [sekarbaliactivity.com](/) or message +62 817 7572 3663  
2. Send: **name, adult/child counts, hotel, date, “cycling + Tumang cooking”**  
3. We confirm timing for ricefield cycling pickup and your Tumang session  
4. No upfront payment is required to inquire  

Cooking-only verdict: [Cooking class Ubud price 2026 — is it worth it?](/blog/cooking-class-ubud-price-2026-worth-it). Full cycling details: [Ubud Ricefield Cycling Tour guide](/blog/ubud-ricefield-cycling-tour-guide-2026). Operator site: [tumangbaliclass.com](https://tumangbaliclass.com/).

**Ready for a full cultural day?** Book [ricefield cycling](/tours/ubud-ricefield-cycling-tour) and [Tumang Bali Cooking Class](/tours/balinese-cooking-class) together via WhatsApp.
`
  },
  {
    slug: 'ubud-atv-track-types-mud-jungle-vs-cave-tunnel',
    title: 'Ubud ATV Tracks Explained: Jungle Mud Trail vs Cave & Tunnel Routes',
    seoTitle: 'Ubud ATV Tracks | Jungle Mud vs Cave',
    excerpt:
      'Ubud ATV operators run different track styles — jungle mud + river crossings vs cave/tunnel routes. What each feels like, and how to pick the right one.',
    publishedAt: '2026-09-09',
    author: 'Sekar Bali Activity',
    image: '/images/adventures/atv-adventure.jpg',
    content: `
**Are all Ubud ATV tours the same track?** No. "ATV near Ubud" covers several genuinely different tracks and terrain styles run by separate operators, not one shared trail. The two most common styles travelers compare are a **jungle mud + river-crossing trail** (our track at All New Bali Adventure) and **cave/tunnel-style routes** run by other Ubud-area operators such as Kuber Bali Adventure or the Dragon Cave circuit. Neither is "better" in general — they suit different riders.

> **Key Takeaways**
> - Ubud has multiple separate ATV arenas, not one shared track — always confirm which operator and location you booked
> - Jungle mud + river-crossing style (our track): muddy soil, river crossings, jungle canopy, optional Wos River tubing after
> - Cave/tunnel style (other Ubud operators): a signature cave or tunnel section plus waterfall and rice-field views
> - We are **not** the Kuber tunnel or Dragon Cave tracks — our arena is **All New Bali Adventure** in Sedang, Abiansemal
> - Single ATV from IDR 750,000, tandem from IDR 1,100,000 — lunch, gear, insurance included
> - Book on WhatsApp — no upfront payment to inquire

---

## Why This Matters Before You Book

Aggregator listings and social media often blur which arena a photo or review actually came from — "ATV Ubud" is used as a generic label by several unrelated operators. If you arrive expecting a cave/tunnel route and your booking is actually a jungle mud track (or the reverse), your day feels off even though nothing went "wrong." Confirming the track style in advance avoids that mismatch.

## Track Style 1: Jungle Mud & River-Crossing (Our Track)

At **All New Bali Adventure** — our activity base on Jl. Raya Krasan, Sedang, Kec. Abiansemal, Kabupaten Badung, Bali 80352 — the ride is built around:

- Jungle canopy trails with soft soil and mud sections
- River crossings on the quad itself
- A stable 4-wheel sport ATV (no clutch or motocross balance needed)
- Optional **Wos River tubing** immediately after the track for a land-and-water day

This style suits riders who want mud, splash, and a "got dirty and loved it" photo at the end, plus the option to keep the adventure going in the water. See the full [ATV Ubud guide](/blog/bali-atv-tour-ubud-guide), the [muddy quad bike photos](/blog/ubud-muddy-quad-bike-atv-2026), and [ATV + Wos River tubing combo](/blog/atv-river-tubing-wos-river-bali).

## Track Style 2: Cave & Tunnel Routes (Other Ubud Operators)

Some other Ubud-area ATV operators — Kuber Bali Adventure and the Dragon Cave circuit among them — build their signature experience around a dedicated cave or historic tunnel section, usually paired with a waterfall stop and rice-field views. If a friend's photo or review mentions riding through a tunnel or cave, that's almost certainly this style of track, not ours.

Both styles are legitimate ways to experience an ATV in the Ubud area — the difference is terrain character, not safety or quality. Choose based on what you actually want to ride through: mud and river crossings, or a cave/tunnel centerpiece.

## Quick Comparison

| Factor | Jungle Mud & River (our track) | Cave & Tunnel (other operators) |
| --- | --- | --- |
| Signature feature | River crossings + mud trail | Cave or tunnel passage |
| Arena | All New Bali Adventure, Sedang | Separate operator arenas elsewhere near Ubud |
| Good combo | ATV + Wos River tubing same day | Varies by operator |
| Booking with us | WhatsApp, no upfront payment | Not applicable — different operator |

## How to Confirm You're Booking Our Track

1. Look for **All New Bali Adventure** as the named arena in your confirmation
2. Check the address: Jl. Raya Krasan, Sedang, Kec. Abiansemal, Kabupaten Badung, Bali 80352
3. If your WhatsApp confirmation doesn't mention that address, ask us before you pay — we're not the Kuber tunnel or Dragon Cave tracks

Full location detail: [All New Bali Adventure location guide](/blog/bali-atv-all-new-bali-adventure-location-guide).

## Pricing on Our Track (2026)

| Package | From price (IDR) | Includes |
| --- | --- | --- |
| Single ATV | 750,000 | Lunch, boot shoes, helmet, insurance |
| Tandem ATV | 1,100,000 | Same inclusions, one bike for two |
| ATV + Wos River tubing | Ask via WhatsApp | Trail first, then river float |

Full breakdown: [How much does an ATV cost near Ubud](/blog/how-much-does-atv-cost-bali-ubud-2026).

## Who Should Choose Which Style

- **Choose jungle mud + river crossings (us)** if you want mud, water, a tubing add-on, and a Pejeng/Sedang-based small local team you can reach on WhatsApp before paying.
- **Choose a cave/tunnel-style operator** if a cave or tunnel passage is the specific highlight you're after — book directly with that operator so pricing and inclusions match their track, not ours.

## Book Our Track on WhatsApp

Message us with **name, adult/child, hotel or self-meet preference, Single or Tandem, and date**. No deposit is required to inquire — see [how WhatsApp booking works](/blog/how-to-book-bali-adventure-whatsapp).

**Ready to ride the mud and river-crossing track?** Book the [Bali ATV Adventure](/tours/bali-atv-adventure) at All New Bali Adventure, or compare it with mass-market operators in [Private vs Mass-Market ATV](/blog/private-atv-vs-mass-market-ubud).
`
  },
  {
    slug: 'mount-batur-sunrise-jeep-tour-price-guide-2026',
    title: 'Private Mount Batur Jeep Price Guide (2026)',
    seoTitle: 'Batur Jeep Price Tiers 2026 | 2 vs 3+ Guests',
    excerpt:
      'Mount Batur private jeep prices near Kintamani for 2026 — 2-guest minimum, pair and group IDR tiers, hot spring add-on, and pickup timing.',
    publishedAt: '2026-09-09',
    author: 'Sekar Bali Activity',
    image: 'https://images.unsplash.com/photo-1727335333476-8aa180978ff6?auto=format&fit=crop&w=1200&q=80',
    content: `
**How much does the private Mount Batur jeep cost in 2026?** With Sekar Bali Activity, **your private** 4×4 jeep to Mount Batur near Kintamani is **minimum 2 guests**. **Sit-in** is **IDR 2,300,000 for 2 guests** (**IDR 1,150,000 per person**) or **IDR 2,850,000 for 3** (**IDR 950,000 per person**). **Tracking** (jeep + guided trek) is **IDR 1,800,000 for 2 guests** (**IDR 900,000 per person**). Tracking is **IDR 750,000 per person** for 3 or more guests in one jeep. Sunrise or sunset. Hotel pickup, a hot drink, a sit-down **breakfast**, and the Kintamani entrance fee are included. Optional Batur hot spring is **+IDR 150,000 per person** with the **entrance ticket included**.

> **Key Takeaways**
> - Private · **minimum 2 guests**
> - Sit-in 2 guests: **IDR 2,300,000** total (**IDR 1,150,000** per person)
> - Sit-in 3 guests: **IDR 2,850,000** total (**IDR 950,000** per person)
> - Tracking 2 guests: **IDR 1,800,000** total (**IDR 900,000** per person)
> - 3+ guests sharing: **IDR 750,000 per person** — best per-person rate
> - Optional hot spring: **+IDR 150,000 per person** (ticket included)
> - Included: hotel pickup, driver, hot drink, sit-down meal, entrance fee
> - Breakfast is after the viewpoint — not cooked inside the 4×4
> - Book on WhatsApp — no upfront payment to inquire

---

## Mount Batur Jeep Tour Price Table (2026)

| Option | Guests | Package (IDR) | Per person | What's included |
| --- | --- | --- | --- | --- |
| Sit-in jeep | 2 sharing (minimum) | 2,300,000 | 1,150,000 | Pickup, driver, hot drink, breakfast, entrance fee |
| Tracking jeep | 2 sharing (minimum) | 1,800,000 | 900,000 | Same inclusions · jeep + guided trek |
| Sit-in or tracking | 3+ sharing | from 2,250,000 | 750,000 | Same inclusions · best per-person rate |
| Hot spring add-on | any jeep | +150,000 pp | 150,000 | Any private jeep · entrance ticket included |

Why does the price drop per person as the group grows? A private jeep and driver cost the same flat amount whether two or three people ride along, so Sekar Bali Activity splits that fixed cost across the group instead of charging a flat per-seat rate like a shared shuttle would.

## What the Price Actually Includes

1. Hotel pickup between roughly 02:00–03:00 AM (timing depends on your area)
2. Private 4×4 jeep and English-speaking driver for the volcanic-track climb
3. Hot drink on the way up to the crater-rim viewpoint
4. Sunrise over Lake Batur and Mount Agung
5. Breakfast after the viewpoint (included)
6. Kintamani area entrance fee
7. Drop-off back at your hotel by around 09:30 AM

An optional, no-obligation stop at a local Kintamani coffee plantation can be added on the way back — see [jeep vs sunrise trek](/blog/mount-batur-jeep-vs-sunrise-trek) for how this compares to the classic hiking route.

## Hidden Costs to Watch (Industry-Wide)

When comparing Mount Batur sunrise tour prices, ask:

- Is **breakfast** included, or do you need to bring a snack? (On our jeep, a sit-down **breakfast is included** after the viewpoint.)
- Is the **entrance fee** included or an extra charge on arrival?
- Is it a **private jeep** or a shared minibus to a trailhead?
- Is **hotel pickup** included for your specific area, or an extra fee?

Sekar Bali Activity confirms the exact pickup time and total price on WhatsApp before you commit — no deposit required to ask.

## Jeep Tour vs the Classic Trekking Hike

If you're deciding between the jeep and the traditional Mount Batur sunrise trek, read the full comparison in [Jeep vs sunrise trek](/blog/mount-batur-jeep-vs-sunrise-trek).

## How to Book the Exact Price on WhatsApp

1. Tap **Book Private Jeep** on the [private Mount Batur jeep](/tours/batur-sunrise-jeep-tour) page
2. Send your hotel/area, date, and guest count
3. We confirm the tier rate and exact pickup time — no payment to inquire

**Ready to lock a 2026 price?** Book the [private Mount Batur jeep](/tours/batur-sunrise-jeep-tour) or compare it with our [cooking class](/tours/balinese-cooking-class) and [cycling tour](/tours/ubud-ricefield-cycling-tour) for a multi-day Bali itinerary. Compare routes: [jeep vs sunrise trek](/blog/mount-batur-jeep-vs-sunrise-trek).
`
  },
  ...COOKING_JEEP_CLUSTER_POSTS,
  ...JEEP_COOKING_CYCLING_CLUSTER_POSTS,
]
