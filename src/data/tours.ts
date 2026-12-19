import { PAY_ON_SPOT_FAQ_ANSWER, PAY_ON_SPOT_FAQ_QUESTION } from "@/data/payOnSpot"
import { PRIVATE_SHUTTLE_FAQ_QUESTION, privateShuttleFaqAnswer } from "@/data/privateShuttle"
import {
  COOKING_CLASS_PRICE_IDR,
  COOKING_CLASS_PRIVATE_COUPLE_IDR,
  COOKING_CLASS_PRIVATE_SOLO_IDR,
  COOKING_CLASS_STANDARD_PRICE_IDR,
  MELUKAT_PRICE_IDR,
} from "@/data/cultureSales"
import {
  GROUP_PURIFICATION_DISCOUNT_BY_GUESTS,
  GROUP_PURIFICATION_HERO,
  GROUP_PURIFICATION_INCLUDED,
  GROUP_PURIFICATION_PACKAGES,
  GROUP_PURIFICATION_SLUG,
  groupPurificationFromPerGuestIdr,
  groupPurificationFromPriceIdr,
} from "@/data/groupPurification"
import {
  SWING_HEAVEN_DRESS_HIRE_IDR,
  SWING_HEAVEN_KOI_POND_IDR,
  SWING_HEAVEN_LUNCH_DIFF_IDR,
  SWING_HEAVEN_LUNCH_PRICE_IDR,
  SWING_HEAVEN_PRICE_IDR,
  SWING_HEAVEN_SPOTS,
  SWING_HEAVEN_VENUE,
} from "@/data/swingHeaven"
import {
  ALOHA_ACTIVE_PACKAGE_IDR,
  ALOHA_ACTIVE_SPOTS,
  ALOHA_CARD_SURCHARGE_PCT,
  ALOHA_DRESS_HIRE_IDR,
  ALOHA_ENTRANCE_PACKAGE_IDR,
  ALOHA_OUTSIDE_PHOTOGRAPHER_FEE_IDR,
  ALOHA_OWN_DRESS_FEE_IDR,
  ALOHA_PHOTOGRAPHER_IDR,
  ALOHA_UBUD_SWING_PHOTOS,
  ALOHA_UBUD_SWING_VENUE,
} from "@/data/alohaUbudSwing"
import {
  GRIYA_BEJI_ADMISSION_DOMESTIC_IDR,
  GRIYA_BEJI_ADMISSION_INTL_IDR,
  GRIYA_BEJI_HEALING_IDR,
  GRIYA_BEJI_PALM_READING_IDR,
  GRIYA_BEJI_PURIFICATION_IDR,
  GRIYA_BEJI_VENUE,
} from "@/data/griyaBeji"
import {
  GIRLS_TRIP_AIRPORT_TRANSFER_IDR,
  GIRLS_TRIP_DRIVER_DAY_FROM_IDR,
  GIRLS_TRIP_SLUG,
} from "@/data/girlsTrip"
import {
  KECAK_DAYS_LABEL,
  KECAK_PHOTOS,
  KECAK_PRICE_IDR,
  KECAK_SHOW_WINDOW,
  KECAK_SLUG,
  KECAK_VENUE,
  ULUWATU_KECAK_ADULT_IDR,
} from "@/data/kecakUbud"
import { NUSA_PENIDA_TOUR } from "@/data/nusaPenida"
import { JAPANESE_GUIDE_TOUR } from "@/data/japaneseGuide"
import { TOUR_JA } from "@/data/tourJa"
import {
  PARK_WORKSHOP_TOURS,
} from "@/data/parkWorkshopTours"
import {
  UTV_BUGGY_ADDRESS,
  UTV_BUGGY_AREA,
  UTV_BUGGY_DURATION,
  UTV_BUGGY_GUEST_VIDEOS,
  UTV_BUGGY_MAP_URL,
  UTV_BUGGY_SINGLE_IDR,
  UTV_BUGGY_SINGLE_LIST_IDR,
  UTV_BUGGY_SITE,
  UTV_BUGGY_SLUG,
  UTV_BUGGY_TANDEM_IDR,
  UTV_BUGGY_TANDEM_LIST_IDR,
  UTV_BUGGY_VENUE,
} from "@/data/utvBuggy"
import {
  MOTORBIKE_AREA,
  MOTORBIKE_DURATION,
  MOTORBIKE_EAST_IDR,
  MOTORBIKE_EAST_LIST_IDR,
  MOTORBIKE_ENGINE,
  MOTORBIKE_KINTAMANI_IDR,
  MOTORBIKE_KINTAMANI_LIST_IDR,
  MOTORBIKE_NORTH_IDR,
  MOTORBIKE_NORTH_LIST_IDR,
  MOTORBIKE_PICKUP,
  MOTORBIKE_PRICE_ARTICLE_SLUG,
  MOTORBIKE_SOUTH_IDR,
  MOTORBIKE_SOUTH_LIST_IDR,
  MOTORBIKE_SOUTH_SHUTTLE_AREAS,
  MOTORBIKE_SOUTH_SHUTTLE_IDR,
  MOTORBIKE_TRIP_SLUG,
  MOTORBIKE_UBUD_IDR,
  MOTORBIKE_UBUD_LIST_IDR,
  MOTORBIKE_WATERFALL_IDR,
  MOTORBIKE_WATERFALL_LIST_IDR,
} from "@/data/motorbikeTrip"

const COOKING_PRIVATE_SOLO_DIFF =
  COOKING_CLASS_PRIVATE_SOLO_IDR - COOKING_CLASS_PRICE_IDR

export interface TourAddon {
  id: string
  name: string
  price: number
  description?: string
  isRequired?: boolean
}

export interface TourFaq {
  id: string
  question: string
  answer: string
}

export interface TourItineraryItem {
  id: string
  time: string
  title: string
  description: string
}

export interface TourReview {
  id: string
  authorName: string
  rating: number
  comment: string
  visitDate?: string
}

/** Browse taxonomy for travel & activities (not sports-only). */
export type TourCategoryId =
  | "adventure"
  | "food"
  | "culture"
  | "village"
  | "day-tour"

export const TOUR_CATEGORY_LABELS: Record<TourCategoryId, string> = {
  adventure: "Adventure",
  food: "Food & Workshops",
  culture: "Culture & Heritage",
  village: "Village & Nature",
  "day-tour": "Day Tours",
}

export interface Tour {
  id: string
  title: string
  slug: string
  category: TourCategoryId
  /** Optional area label shown on discovery cards (e.g. Ubud / Pejeng). */
  area?: string
  /** Above-the-fold venue chip (kitchen, arena, trailhead). */
  venue?: string
  /** Above-the-fold pickup chip (free Ubud, island-wide, surcharge). */
  pickup?: string
  /** Featured on homepage top-picks rail when true. */
  isTopPick?: boolean
  /** Shows the Most picked label (ATV, UTV, Kintamani dirt bike). */
  recommendedByTravelersPercent?: number
  duration: string
  basePrice: number
  childPrice?: number
  /** Google SERP title (≤60 chars). Falls back to `title`. */
  seoTitle?: string
  /** Google SERP meta description (≤160 chars). Falls back to `shortDescription`. */
  seoDescription?: string
  heroImage: {
    url: string
    alt: string
    width?: number
    height?: number
  }
  gallery: { url: string; alt: string }[]
  /** Small tap-to-enlarge photo grid rendered directly under the hero image. */
  heroThumbnails?: { url: string; alt: string }[]
  /** Guest mp4 clips under the hero (Vercel Blob or similar https). */
  heroVideos?: { url: string; label: string; poster?: string }[]
  shortDescription: string
  fullDescription: string
  highlights: string[]
  included: string[]
  notIncluded: string[]
  itinerary: TourItineraryItem[]
  activityOptions?: {
    name: string
    priceDiff: number
    description?: string
    /** Per-child price for this package. Falls back to `childPrice`. */
    childPrice?: number
    /** Minimum adults for this package. */
    minPax?: number
  }[]
  addons: TourAddon[]
  faqs: TourFaq[]
  reviews: TourReview[]
  getYourGuideUrl?: string
  youtubeVideoId?: string
}

const SWING_HEAVEN_GUEST_VIDEOS = [
  {
    url: "https://ozlaogfktmmzyjml.public.blob.vercel-storage.com/WhatsApp%20Video%202026-09-23%20at%2018.29.36.mp4",
    label: "Swing Heaven Bongkasa — guest swing clip",
    poster: "/images/adventures/swing-heaven-stairs.jpg",
  },
  {
    url: "https://ozlaogfktmmzyjml.public.blob.vercel-storage.com/WhatsApp%20Video%202026-09-23%20at%2018.29.54.mp4",
    label: "Swing Heaven Bongkasa — jungle swing clip",
    poster: "/images/adventures/swing-heaven-ayung.jpg",
  },
] as const

const BATUR_JEEP_GUEST_VIDEOS = [
  {
    url: "https://ozlaogfktmmzyjml.public.blob.vercel-storage.com/WhatsApp%20Video%202026-10-08%20at%2016.33.52.mp4",
    label: "Mount Batur private jeep — guest ride clip",
    poster: "/images/adventures/batur-jeep-yellow-jeep-lava-field.jpg",
  },
] as const



const SWING_HEAVEN_PHOTOS = [
  {
    url: "/images/adventures/swing-heaven-stairs.jpg",
    alt: "Guest in a flying dress on Stairs 2 Heaven at Swing Heaven Bali in Bongkasa",
  },
  {
    url: "/images/adventures/swing-heaven-ayung.jpg",
    alt: "Guest on a jungle swing over the Ayung River valley at Swing Heaven Bali",
  },
  {
    url: "/images/adventures/swing-heaven-heart-nest.jpg",
    alt: "Guest in a flying dress on the heart nest photo spot at Swing Heaven Bali",
  },
  {
    url: "/images/adventures/swing-heaven-onion-nest.jpg",
    alt: "Guest in a flying dress inside the onion nest at Swing Heaven Bali",
  },
  {
    url: "/images/adventures/swing-heaven-hanging-sofa.jpg",
    alt: "Three guests on the hanging sofa swing over the jungle at Swing Heaven Bali",
  },
  {
    url: "/images/adventures/swing-heaven-nest-dress.jpg",
    alt: "Guest in a long white flying dress beside a nest photo spot at Swing Heaven Bali",
  },
  {
    url: "/images/adventures/swing-heaven-bird-nest-reflection.jpg",
    alt: "Guest in a pink flying dress in the bird nest over a reflecting pool at Swing Heaven Bali",
  },
]

const ATV_TRACK_PHOTOS = [
  {
    url: "/images/adventures/atv-cave-tunnel-track.jpg",
    alt: "Riders exiting the authentic cave tunnel on the ATV track at All New Bali Adventure near Ubud",
  },
  {
    url: "/images/adventures/atv-river-crossing-single.jpg",
    alt: "Single ATV crossing a jungle river on the All New Bali Adventure track near Ubud",
  },
  {
    url: "/images/adventures/atv-canyon-wall-mud.jpg",
    alt: "Rider grinning on a muddy ATV track below a rock canyon wall near Ubud",
  },
  {
    url: "/images/adventures/atv-mud-splash-solo.jpg",
    alt: "Solo rider on a single ATV splashing through a mud pool",
  },
  {
    url: "/images/adventures/atv-tandem-parent-child.jpg",
    alt: "Parent driving a tandem ATV with a child behind through jungle mud",
  },
  {
    url: "/images/adventures/atv-bridge-convoy-pov.jpg",
    alt: "Rider POV following another ATV across a wooden jungle bridge",
  },
]

export const TOURS: Tour[] = [
  {
    id: "bali-atv-adventure",
    title: "ATV at All New Bali Adventure near Ubud",
    slug: "bali-atv-adventure",
    category: "adventure",
    area: "Sedang / Ubud",
    venue: "All New Bali Adventure, Sedang — not the office",
    isTopPick: true,
    recommendedByTravelersPercent: 96,
    pickup: "Private shuttle IDR 400,000 Ubud / 650,000 south coast, or free self-meet",
    duration: "1.5 Hours (ride)",
    basePrice: 750000,
    childPrice: 700000,
    seoTitle: "Bali ATV Ubud | All New Bali Adventure · From 750K",
    seoDescription:
      "Book ATV Ubud tickets from 750K at All New Bali Adventure — ride price, lunch, insurance. Mud, cave tunnel, small man-made waterfall. Pickup 400K. WhatsApp — no deposit.",
    heroImage: {
      url: "/images/adventures/atv-mud-river-splash.jpg",
      alt: "Muddy quad bike river crossing at All New Bali Adventure near Ubud",
    },
    gallery: [
      {
        url: "/images/adventures/atv-cave-tunnel-track.jpg",
        alt: "Riders exiting the authentic cave tunnel on the ATV track at All New Bali Adventure near Ubud",
      },
      {
        url: "/images/adventures/atv-river-crossing-single.jpg",
        alt: "Single ATV crossing a jungle river on the All New Bali Adventure track near Ubud",
      },
      {
        url: "/images/adventures/atv-jungle-mud-track-riders.jpg",
        alt: "Group of riders on the jungle mud track at All New Bali Adventure near Ubud",
      },
      {
        url: "/images/adventures/atv-muddy-jungle-trail-pov.jpg",
        alt: "Rider POV on a muddy jungle trail following the guide at All New Bali Adventure",
      },
      {
        url: "/images/adventures/atv-mud-river-splash.jpg",
        alt: "Rider on a green ATV splashing through muddy water near Ubud",
      },
      {
        url: "/images/adventures/atv-arena-quad-fleet.jpg",
        alt: "Sport ATV quad bikes lined up at All New Bali Adventure in Sedang",
      },
      {
        url: "/images/adventures/atv-arena-briefing-base.jpg",
        alt: "ATV arena briefing base with rubber boots at All New Bali Adventure",
      },
      {
        url: "/images/adventures/atv-arena-entrance-sedang.jpg",
        alt: "Road entrance to the All New Bali Adventure ATV arena on Jl. Raya Krasan, Sedang",
      },
      {
        url: "/images/adventures/atv-adventure.jpg",
        alt: "Quad bike ATV ride through Bali jungle trails",
      },
    ],
    heroThumbnails: ATV_TRACK_PHOTOS,
    shortDescription:
      "Book ATV Ubud tickets for a muddy sport ATV at All New Bali Adventure — jungle mud, river crossings, small man-made waterfall section, and cave tunnel. Lunch, helmet, boots & insurance. From IDR 750K. WhatsApp — no deposit.",
    fullDescription: `**Looking for a Bali Quad Bike / ATV Ride Near Ubud?**

**Book ATV Ubud tickets** on WhatsApp — no payment to inquire. **Ubud ATV ride price** starts at **IDR 750,000**. This **Bali ATV tour Ubud** / **ATV Ubud Adventure** is a private muddy sport ATV ride through jungle mud, river crossings, a small man-made waterfall section, and our own cave tunnel at All New Bali Adventure. Every ride is designed for sensation, excitement, and joy — whether you go solo (single ATV) or share a tandem ATV with a partner. Beginner-friendly with a full safety briefing. Booking hub: [Book ATV Ubud tickets 2026](/blog/book-atv-ubud-tickets-2026). Bahasa harga: [Harga ATV Ubud 2026](/blog/harga-atv-ubud-2026). Arena price: [All New Bali Adventure price](/blog/all-new-bali-adventure-price-2026).

### ATV Arena Location: All New Bali Adventure — not the office
All ATV rides take place at **All New Bali Adventure** on **Jl. Raya Krasan, Sedang, Kec. Abiansemal** — the jungle arena near Ubud. This is where you meet your guide, get fitted with boot shoes and a helmet, and start the safety briefing.

**Do not go to the Sekar Bali office.** The office on Jalan Tunjung Biru, Banjar Kenderan is Google Business / admin only. There is no ATV track there. Self-meet at the Sedang arena, or book hotel pickup for IDR 400,000.

### Complete Bali Quad Bike (ATV) Trips
Hop on a powerful ATV and race scenic off-road trails with expert guides. Packages suit first-timers and thrill-seekers alike. After a safety briefing at All New Bali Adventure, you hit the track for an unforgettable ride through Bali's green countryside — lunch, helmet, boot shoes, and insurance included.

### Quad biking Ubud price (same as ATV)
**Quad bike** and **ATV** are the same machine here. **Quad biking Ubud price** in 2026: **IDR 750,000** (1), **725,000** (2), **700,000** (3+). Tandem **IDR 1,100,000**. Lunch, helmet, boots, insurance included. Hotel pickup is **IDR 400,000** or free self-meet. There is **no free quad biking Ubud** ride — “free” means no payment to inquire, free self-meet, and the [free ATV price calculator](/planners/atv-price-calculator).

### Our own cave tunnel — not the Gorilla Cave / Kuber parks
Our track has its **own authentic cave tunnel**: you ride out through the carved beast-mouth cave on the course at All New Bali Adventure in Sedang (see the track photos on this page). That is different from the **Gorilla Cave** and **Kuber** parks people search for — we do not sell those tickets, and this is not a waterfall-cave park. **Most ATV tracks in Bali do not have a big waterfall** — if you survey the muddy jungle arenas near Ubud, a tall waterfall-cave ride is the exception, not the rule. Our course is jungle mud, river crossings, its own cave tunnel, and a **small man-made waterfall section** on the track. Honest compare: [ATV vs Kuber cave](/blog/bali-atv-vs-kuber-cave-2026) · [Ubud quad biking 2026](/blog/ubud-quad-biking-price-2026). Want the big canyon falls the same day? Book **[ATV + Ayung rafting](/tours/atv-rafting-combo)** — the tall canyon waterfalls sit on the river; the ATV track keeps a small man-made waterfall section only.

### Why our ATV price is worth it
Cheaper ATV listings usually mean a shorter loop, older bikes, or gear and lunch charged later. Our published price — **IDR 750,000** single (725,000 each for 2, 700,000 each for 3+), **IDR 1,100,000** tandem — buys the full adventure:

- **New ATVs, great maintenance for performance** — quads are checked after every ride day (brakes, tyres, engine), so the bike pulls cleanly through mud and river instead of struggling. Performance is safety here.
- **A real 1.5-hour track, not a field loop** — jungle trails, deep muddy sections, real river crossings, our authentic cave tunnel, and a small man-made waterfall section, all in one course.
- **Everything included up front** — lunch, helmet, boot shoes, safety briefing, trail guide, and insurance for ages 6–65. No hidden add-ons at the arena.
- **Published prices, honest value** — the price on this page is the price on WhatsApp. No payment just to inquire, and a private shuttle is a clear IDR 400,000 once per booking (or meet free at the arena).

That combination — maintained bikes, a varied jungle/river/mud/cave track, and all-in pricing — is why the ride is worth it.

### Combine with River Tubing or Rafting
Want even more adventure? The flagship same-day is **[ATV + Ayung rafting](/tours/atv-rafting-combo)** — mud then Class II–III. From **IDR 1,250,000** at ticket floors; **10% mix** at checkout. Gentler water: [Wos River tubing](/tours/canyon-tubing). After the mud track, cool off on the river.

**Combo start times — latest 1:00 PM.** When ATV is paired with rafting or tubing on the same day, the latest start is **1:00 PM**. Why? The 1.5-hour ATV ride plus the ~15-minute transfer from the arena to the river must still reach the river's **final run of the day** — a 2:00 PM start would arrive too late. **ATV on its own has no such cap:** single and tandem ATV-only bookings keep every normal start time, including **1:00 PM and 2:00 PM**.

### Plan your ATV day
- [Muddy quad bike Ubud](/blog/ubud-muddy-quad-bike-atv-2026) — jungle puddles, river crossings, boots, photos
- [Good price ATV Ubud](/blog/good-price-atv-quad-bike-ubud-2026) — published 750K / 725K / 700K, not a 235K sticker
- [Book ATV Ubud tickets 2026](/blog/book-atv-ubud-tickets-2026) — tickets, ride price, reviews, waterfall honesty
- [Harga ATV Ubud 2026](/blog/harga-atv-ubud-2026) — Bahasa: 750K / 725K / 700K · tandem 1.1M
- [All New Bali Adventure price 2026](/blog/all-new-bali-adventure-price-2026) — official Sekar arena ticket vs 450K/USD listings
- [Ubud quad biking price 2026](/blog/ubud-quad-biking-price-2026) — price, reviews, waterfall, Gorilla Cave (honest)
- [ATV cost near Ubud 2026](/blog/how-much-does-atv-cost-bali-ubud-2026) — single IDR 750K vs tandem IDR 1.1M
- [Single vs tandem ATV](/blog/tandem-atv-ubud-price) — who should share, two-single vs one-bike math
- [All New Bali Adventure arena](/blog/bali-atv-all-new-bali-adventure-location-guide) — self-meet in Sedang vs hotel pickup IDR 400,000
- [Jungle mud vs cave/tunnel tracks](/blog/ubud-atv-track-types-mud-jungle-vs-cave-tunnel) — we are not Kuber or Dragon Cave
- [ATV + Ayung rafting](/tours/atv-rafting-combo) — flagship land + water day from 1.25M
- [ATV vs UTV](/blog/bali-atv-vs-utv-buggy-2026) — Sedang sit-on quad vs Pemogan sit-in hour
- [ATV + Wos River tubing](/blog/atv-river-tubing-wos-river-bali) — gentler river add-on
- [Private vs mass-market ATV](/blog/private-atv-vs-mass-market-ubud)
- [Swing Heaven Bongkasa](/tours/swing-heaven-bali) — same Abiansemal district, jungle-swing photos after the mud track

Message us on WhatsApp to book Single ATV, Tandem ATV, or an ATV + River Tubing combo for your preferred date.`,
    highlights: [
      "ATV arena at All New Bali Adventure",
      "Complete Bali quad bike (ATV) adventure",
      "Own authentic cave tunnel, small man-made waterfall section, river crossings & jungle mud",
      "New, well-maintained ATVs — checked for performance daily",
      "Optional river tubing on the Wos River",
      "Boot shoes, helmet, lunch & insurance for ages 6–65 included",
      "Suitable for beginners with full safety briefing",
    ],
    included: [
      "ATV ride (single or tandem)",
      "Boot shoes & helmet",
      "Simple menu lunch",
      "Insurance for ages 6–65",
      "Safety briefing and trail guide",
    ],
    notIncluded: [
      "Hotel pickup & drop-off (IDR 400,000 surcharge — optional)",
      "River tubing combo (optional — ask when booking)",
      "Personal expenses",
      "Gratuities",
    ],
    itinerary: [
      {
        id: "iti-atv-1",
        time: "Start",
        title: "Arrive at All New Bali Adventure",
        description:
          "Meet your guide at the All New Bali Adventure ATV arena in Sedang (Jl. Raya Krasan) — not the office in Banjar Kenderan. Get fitted with boot shoes and helmet, then the safety briefing.",
      },
      {
        id: "iti-atv-2",
        time: "Midway",
        title: "ATV Jungle Trail at All New Bali Adventure",
        description:
          "Race the ATV track at All New Bali Adventure through jungle paths, muddy stretches, and scenic river crossings packed with sensation and excitement.",
      },
      {
        id: "iti-atv-3",
        time: "Optional",
        title: "Wos River Tubing",
        description:
          "Combine your package with river tubing — explore the Wos River on a tube after your ATV adventure.",
      },
      {
        id: "iti-atv-4",
        time: "Finish",
        title: "Lunch & Wind Down",
        description:
          "Enjoy a simple menu lunch, change into dry clothes, and head back with unforgettable memories.",
      },
    ],
    activityOptions: [
      {
        name: "Single and/or Tandem ATV",
        priceDiff: 0,
        description: "Pick single bikes, tandem bikes, or both in one booking · from IDR 750,000 / single · 1,100,000 / tandem",
      },
      {
        name: "ATV + Ayung Rafting Combo",
        priceDiff: 0,
        description: "Flagship land + water · open /tours/atv-rafting-combo · 10% mix at checkout",
      },
      {
        name: "ATV + River Tubing Combo",
        priceDiff: 0,
        description: "Gentler Wos River tube after the ATV track · quote on WhatsApp",
      },
    ],
    addons: [],
    faqs: [
      {
        id: "faq-atv-1",
        question: "How much does an ATV ride near Ubud cost in 2026?",
        answer:
          "Single ATV starts from IDR 750,000 per person and tandem from IDR 1,100,000 for two sharing one bike. Packages include lunch, helmet, boot shoes, insurance (ages 6–65), and a safety briefing at All New Bali Adventure. Hotel pickup is optional at IDR 400,000; self-meet at the Sedang arena has no pickup fee.",
      },
      {
        id: "faq-atv-2",
        question: "Is this ATV tour beginner-friendly?",
        answer:
          "Yes. No riding experience is required. Guides give a full safety briefing before you start, and tandem ATVs are available if you prefer to ride with a partner.",
      },
      {
        id: "faq-atv-3",
        question: "Where is the ATV arena near Ubud?",
        answer:
          "All of our ATV rides run at All New Bali Adventure — a dedicated jungle arena on Jl. Raya Krasan, Sedang, Kec. Abiansemal, Kabupaten Badung, Bali 80352 (near Ubud). This is not the Sekar Bali office on Jalan Tunjung Biru, Banjar Kenderan — that pin is admin / Google Business only and has no ATV track. We are also not the Kuber tunnel or Dragon Cave tracks. Ask WhatsApp for the arena pin or hotel pickup (IDR 400,000).",
      },
      {
        id: "faq-atv-4",
        question: "What is included in the ATV price?",
        answer:
          "Guided ATV ride, boot shoes and helmet, simple menu lunch, insurance for ages 6–65, and an English-speaking safety briefing. Hotel pickup and Wos River tubing are optional add-ons — confirm when you book.",
      },
      {
        id: "faq-atv-5",
        question: "Can I combine ATV with river tubing or rafting?",
        answer:
          "Yes. The flagship same-day is ATV + Ayung rafting — from IDR 1,250,000 at published floors, 10% mix at checkout. Book: https://www.sekarbaliactivity.com/tours/atv-rafting-combo. Couple tandem + two rafts is IDR 2,000,000 before mix. Wos River tubing is the gentler add-on at the same 1.25M floors: https://www.sekarbaliactivity.com/book?combo=combo-atv-tubing. WhatsApp date and guest count. On combo days the latest start is 1:00 PM: the ATV ride plus the ~15-minute transfer to the river must still reach the river's final run of the day. ATV-only bookings are not capped and keep all normal times, including 2:00 PM.",
      },
      {
        id: "faq-atv-worth",
        question: "Why is your ATV price worth it?",
        answer:
          "The published price (single IDR 750,000; 725,000 each for 2; 700,000 each for 3+; tandem IDR 1,100,000) covers new, well-maintained ATVs checked for performance after every ride day, the full 1.5-hour All New Bali Adventure track — jungle, muddy sections, real river crossings, our authentic cave tunnel, and a small man-made waterfall section — plus lunch, helmet, boot shoes, a trail guide, safety briefing and insurance for ages 6–65, with no hidden fees. Cheaper listings usually mean a shorter loop, older bikes, or extras charged at the arena.",
      },
      {
        id: "faq-atv-cave",
        question: "Does your ATV track have a cave?",
        answer:
          "Yes — our Sedang track has its own authentic cave tunnel that you ride out through (see the photos on this page), alongside jungle mud, river crossings, and a small man-made waterfall section. It is our own course feature, not the Gorilla Cave or Kuber parks, which we do not sell.",
      },
      {
        id: "faq-atv-6",
        question: "What should I bring?",
        answer:
          "Bring a change of clothes or dry cloth, sunscreen, and cash for extras. A waterproof phone case helps for trail photos. Towels and changing space are available at the arena.",
      },
      {
        id: "faq-atv-7",
        question: "Do you provide insurance?",
        answer:
          "Yes. We provide insurance for guests aged 6–65 on our adventure packages.",
      },
      {
        id: "faq-atv-8",
        question: "Is this a muddy sport ATV / mud bike ride?",
        answer:
          "Yes — the All New Bali Adventure track includes jungle mud, soft soil, and river crossings on a 4-wheel sport ATV (quad). You stay on a stable four-wheel machine; no clutch or motocross bike balance required. Arena boots are included. Full muddy-ride notes: https://www.sekarbaliactivity.com/blog/ubud-muddy-quad-bike-atv-2026",
      },
      {
        id: "faq-atv-9",
        question: "Should I book a single ATV or a tandem?",
        answer:
          "Tandem ATV Ubud is IDR 1,100,000 for two on one bike. Two singles at the couple tier are IDR 1,450,000 — tandem saves IDR 350,000 if one guest will not drive. Book two singles if both want the throttle. Single alone starts at IDR 750,000. Say tandem or two singles in the first WhatsApp line. Full math: https://www.sekarbaliactivity.com/blog/tandem-atv-ubud-price",
      },
      {
        id: "faq-atv-book-tickets",
        question: "How do I book ATV Ubud tickets?",
        answer:
          "Open https://www.sekarbaliactivity.com/tours/bali-atv-adventure and WhatsApp date, guest count, single or tandem, and hotel pin. No payment to inquire. Ubud ATV ride price starts at IDR 750,000 with lunch. Hub: https://www.sekarbaliactivity.com/blog/book-atv-ubud-tickets-2026",
      },
      {
        id: "faq-atv-ride-price",
        question: "What is the Ubud ATV ride price in 2026?",
        answer:
          "Ubud ATV ride price with Sekar Bali Activity: IDR 750,000 (1), 725,000 each (2), 700,000 each (3+). Tandem IDR 1,100,000. Lunch, helmet, boots, insurance included. Pickup IDR 400,000 or self-meet. Book ATV Ubud price on WhatsApp — no deposit.",
      },
      {
        id: "faq-atv-harga-id",
        question: "Berapa harga ATV Ubud 2026?",
        answer:
          "Harga ATV Ubud: single IDR 750.000 (1), 725.000 (2), 700.000 (3+). Tandem IDR 1.100.000. Termasuk makan siang, helm, sepatu boot, asuransi. Antar hotel IDR 400.000 atau self-meet di All New Bali Adventure, Sedang. Pesan tiket: https://www.sekarbaliactivity.com/tours/bali-atv-adventure · panduan Bahasa: https://www.sekarbaliactivity.com/blog/harga-atv-ubud-2026 · hub EN: https://www.sekarbaliactivity.com/blog/book-atv-ubud-tickets-2026",
      },
      {
        id: "faq-atv-10",
        question: "How much is quad biking in Ubud?",
        answer:
          "Quad biking and ATV are the same product. 2026 price: IDR 750,000 (1), 725,000 (2), 700,000 (3+). Tandem IDR 1,100,000. Lunch and gear included at All New Bali Adventure. Pickup IDR 400,000 or self-meet. Full table: https://www.sekarbaliactivity.com/blog/ubud-quad-biking-price-2026",
      },
      {
        id: "faq-atv-11",
        question: "Is there free quad biking in Ubud?",
        answer:
          "No. The ride is from IDR 750,000. What is free: WhatsApp inquire with no deposit, self-meet at the Sedang arena (no pickup fee), 24-hour cancellation, and the ATV price calculator. Do not expect a complimentary quad.",
      },
      {
        id: "faq-atv-12",
        question: "Do you run an ATV tour Ubud waterfall or Gorilla Cave with lunch?",
        answer:
          "Lunch is included. Gorilla Cave and waterfall-cave ATV are other operators (Alasan, Kuber) — we do not sell those tickets. Most ATV tracks in Bali do not have a big waterfall. Our Sedang track is jungle mud, river crossings, its own authentic cave tunnel, and a small man-made waterfall section — not a big waterfall-cave park. For tall canyon waterfalls, book ATV + Ayung rafting from IDR 1,250,000. Compare: https://www.sekarbaliactivity.com/blog/bali-atv-vs-kuber-cave-2026",
      },
      {
        id: "faq-atv-13",
        question: "What are Ubud quad biking reviews like?",
        answer:
          "Guests book this as a beginner-friendly Ubud quad bike adventure. The money page labels it Most picked. We do not invent a review score. Lunch, helmet, boots, and insurance are on the card. WhatsApp — no payment to inquire.",
      },
      {
        id: "faq-atv-14",
        question: "What is a good price for ATV or quad bike near Ubud in 2026?",
        answer:
          "Our published good ATV price is IDR 750,000 for one rider, 725,000 each for two singles, and 700,000 each for three+. Lunch, helmet, boots, and insurance are included at All New Bali Adventure. Pickup is IDR 400,000 or self-meet. We do not match 235K–450K shared stickers that skip lunch. Full note: https://www.sekarbaliactivity.com/blog/good-price-atv-quad-bike-ubud-2026",
      },
      {
        id: "faq-atv-pay",
        question: PAY_ON_SPOT_FAQ_QUESTION,
        answer: PAY_ON_SPOT_FAQ_ANSWER,
      },
      {
        id: "faq-atv-shuttle",
        question: PRIVATE_SHUTTLE_FAQ_QUESTION,
        answer: privateShuttleFaqAnswer("optional"),
      },
    ],
    reviews: [],
  },
  {
    id: "atv-premium-package-bali",
    title: "ATV Premium Packages near Ubud — ATV or ATV + Rafting, Car or HiAce",
    slug: "atv-premium-package-bali",
    category: "adventure",
    area: "Sedang / Ubud",
    venue: "All New Bali Adventure, Sedang",
    pickup: "Private car (2–7) · HiAce (8–15) · or self-meet",
    duration: "1.5 Hours (ride) + shuttle · 5–7 hrs with rafting",
    basePrice: 2025000,
    seoTitle: "Best ATV Package Bali | Premium from 2,025,000",
    seoDescription:
      "Best ATV package for your group: Premium Trio/Squad/Crew from 2,025,000 or Land & River from 2,475,000. Not Kuber Premium. WhatsApp — no deposit.",
    heroImage: {
      url: "/images/adventures/atv-arena-quad-fleet.jpg",
      alt: "Sport ATV quad bikes lined up for a private group at All New Bali Adventure in Sedang",
    },
    gallery: [
      {
        url: "/images/adventures/atv-arena-quad-fleet.jpg",
        alt: "Sport ATV quad bikes lined up for a private group at All New Bali Adventure in Sedang",
      },
      {
        url: "/images/adventures/atv-mud-river-splash.jpg",
        alt: "Rider on a green ATV splashing through a muddy river crossing near Ubud",
      },
      {
        url: "/images/adventures/atv-mud-jungle-pov.jpg",
        alt: "Rider POV of a muddy jungle ATV track near Ubud",
      },
      {
        url: "/images/adventures/atv-arena-briefing-base.jpg",
        alt: "ATV arena briefing base with rubber boots at All New Bali Adventure",
      },
    ],
    heroThumbnails: ATV_TRACK_PHOTOS,
    shortDescription:
      "ATV-only (3–5) or Land & River ATV + rafting for 2–15. Car for 2–7 · private HiAce for 8–15. Shuttle from IDR 2,025,000 · self-meet from 1,665,000. 10% off. Christmas & NYE same rates.",
    fullDescription: `**What is the best ATV package Bali for a small group?** Match **guest count + shuttle + rafting**, then book the published IDR — not a slogan. Sekar’s **ATV premium package** is one WhatsApp booking: the right mix of **single and tandem ATVs** (or Land & River ATV + rafting for **2–15 guests**), lunch, gear and insurance — **10% off** booking the same parts separately. Choose **with private shuttle** (car for 2–7, **HiAce minibus for 8–15**) or **self-meet (no shuttle)**. **Not** Kuber’s “Premium” cave-upgrade ticket. We ride at **All New Bali Adventure** in Sedang near Ubud.

> **Key Takeaways**
> - **Best ATV package** here = the row that matches your group — we do **not** claim “best in Bali”
> - **With car — ATV-only (3 / 4 / 5):** IDR **2,025,000** · **2,655,000** · **3,240,000**
> - **Self-meet — ATV-only (3 / 4 / 5):** IDR **1,665,000** · **2,295,000** · **2,880,000**
> - **Land & River + car (2–7):** from IDR **2,475,000** (2) to **7,605,000** (7)
> - **Land & River + HiAce (8 / 10 / 12 / 15):** IDR **9,540,000** · **11,610,000** · **13,680,000** · **16,785,000**
> - **Christmas & New Year:** same published rates — no holiday surcharge · [holiday promo](/blog/atv-christmas-new-year-promo-ubud-2026)

### Best ATV package for your group (pick in 30 seconds)

| Your group | Book this | Why |
|---|---|---|
| **3–5 people**, one pair shares a bike, need a car | **ATV-only + shuttle** | Singles + one tandem + private car |
| **3–5 people**, already have a driver | **ATV-only self-meet** | Same bikes, no shuttle |
| **2–7 people**, ATV + rafting + car | **Land & River + car** | Single ATV + Ayung rafting each |
| **8–15 people**, ATV + rafting + bus | **Land & River + HiAce** | Same activities · private Toyota HiAce |
| **2–15**, ATV + rafting, own transport | **Land & River self-meet** | Same activities; you cover transfers |
| **Everyone wants a single**, ATV only | [Standard ATV page](/tours/bali-atv-adventure) | Premium ATV-only always includes one tandem |
| Comparing **Kuber Premium** cave tickets | [Premium vs Kuber](/blog/atv-premium-package-vs-kuber-premium-2026) | Different product — Payangan arena |
| Saw **Fun ATV Bali** in search | [Fun ATV vs All New](/blog/fun-atv-bali-vs-all-new-bali-adventure-2026) | Different Sukawati brand |

Use the **With private shuttle / Self-meet** toggle on the cards above, then tap **Book**. Checklist guide: [best ATV package / how to choose](/blog/best-atv-bali-ubud-2026).

### How to book (about 2 minutes)

1. Toggle **With private shuttle** or **Self-meet · no shuttle**.
2. Choose **ATV-only**, **Land & River (2–7)**, or **Group HiAce (8–15)**, then tap **Book [package]**.
3. Send **date**, **guest count**, **each rider’s age**, and **hotel pin** (shuttle) or confirm you self-meet.
4. **Pay at the venue** — cash, QRIS, or card. No deposit on WhatsApp.

Step-by-step: [How to book the ATV premium package](/blog/how-to-book-atv-premium-package-bali-2026). Groups of 8+: [ATV + rafting HiAce group](/blog/atv-rafting-group-hiace-ubud-2026). Holiday weeks: [Christmas & New Year ATV promo](/blog/atv-christmas-new-year-promo-ubud-2026).

### ATV-only — with private shuttle
Price is **per package**. One pair shares the tandem; everyone else rides a single.

| Package | Guests | Booked separately | Premium price | You save |
|---|---|---|---|---|
| **Premium Trio** | 3 | IDR 2,250,000 | **IDR 2,025,000** | IDR 225,000 |
| **Premium Squad** | 4 | IDR 2,950,000 | **IDR 2,655,000** | IDR 295,000 |
| **Premium Crew** | 5 | IDR 3,600,000 | **IDR 3,240,000** | IDR 360,000 |

### ATV-only — self-meet (no shuttle)
Same bikes, **10% off** without the IDR 400,000 car. Meet at **All New Bali Adventure**, Sedang.

| Package | Guests | Booked separately | Self-meet price | You save |
|---|---|---|---|---|
| **Premium Trio** | 3 | IDR 1,850,000 | **IDR 1,665,000** | IDR 185,000 |
| **Premium Squad** | 4 | IDR 2,550,000 | **IDR 2,295,000** | IDR 255,000 |
| **Premium Crew** | 5 | IDR 3,200,000 | **IDR 2,880,000** | IDR 320,000 |

### Land & River — private car (2–7 guests)
Every guest rides a **single ATV**, then rafts the **Ayung** (Class II–III). **No tubing.** Plan **5–7 hours**. Latest ATV start with rafting: **1:00 PM**.

| Package | Guests | Booked separately | Premium price | You save |
|---|---|---|---|---|
| **Land & River Duo** | 2 | IDR 2,750,000 | **IDR 2,475,000** | IDR 275,000 |
| **Land & River Trio** | 3 | IDR 3,850,000 | **IDR 3,465,000** | IDR 385,000 |
| **Land & River Squad** | 4 | IDR 5,000,000 | **IDR 4,500,000** | IDR 500,000 |
| **Land & River 5** | 5 | IDR 6,150,000 | **IDR 5,535,000** | IDR 615,000 |
| **Land & River 6** | 6 | IDR 7,300,000 | **IDR 6,570,000** | IDR 730,000 |
| **Land & River 7** | 7 | IDR 8,450,000 | **IDR 7,605,000** | IDR 845,000 |

### Land & River — private HiAce (8–15 guests)
Same single ATV + Ayung rafting for every guest. Pickup and return in a **private Toyota HiAce minibus** (IDR **1,400,000** in the package math) — not a shared tourist bus. Guide: [group HiAce package](/blog/atv-rafting-group-hiace-ubud-2026).

| Package | Guests | Booked separately | Premium price | You save |
|---|---|---|---|---|
| **Land & River 8** | 8 | IDR 10,600,000 | **IDR 9,540,000** | IDR 1,060,000 |
| **Land & River 10** | 10 | IDR 12,900,000 | **IDR 11,610,000** | IDR 1,290,000 |
| **Land & River 12** | 12 | IDR 15,200,000 | **IDR 13,680,000** | IDR 1,520,000 |
| **Land & River 15** | 15 | IDR 18,650,000 | **IDR 16,785,000** | IDR 1,865,000 |

### Land & River — self-meet (no car / no HiAce)
Same ATV + rafting; **you** cover hotel → Sedang and Sedang → Ayung (about 15 minutes) after lunch.

| Guests | Self-meet price |
|---|---|
| 2 / 3 / 4 | IDR **2,115,000** · **3,105,000** · **4,140,000** |
| 5 / 6 / 7 | IDR **5,175,000** · **6,210,000** · **7,245,000** |
| 8 / 10 / 12 / 15 | IDR **8,280,000** · **10,350,000** · **12,420,000** · **15,525,000** |

More on the river: [Ayung River rafting](/tours/whitewater-rafting). Full Land & River math: [ATV + rafting premium](/blog/atv-rafting-premium-package-2026).

### What “premium” means here (not Kuber Premium)

Google “ATV premium package Bali” and you often see **Kuber Premium** — a **per-ATV track upgrade**. **Our premium package is different:** a **group bundle** at **All New Bali Adventure** with optional private shuttle/HiAce and **10% off**. Waterfall on our track is a **small man-made section**. Compare: [ATV premium vs Kuber Premium](/blog/atv-premium-package-vs-kuber-premium-2026).

### Christmas & New Year’s Eve

**Same published package rates** on 24–26 December and 30 December–2 January — no holiday surcharge. Book early; prefer **morning** starts in wet season. Full holiday plan: [ATV Christmas & New Year promo Ubud 2026](/blog/atv-christmas-new-year-promo-ubud-2026).

### What is included
- **Car packages (2–7):** private car for your group only (hotel pickup + return)
- **HiAce packages (8–15):** private Toyota HiAce minibus — hotel → Sedang → Ayung → hotel
- **Self-meet packages:** no vehicle — meet at All New Bali Adventure (Land & River: you transfer to Ayung)
- **1.5-hour ATV** — jungle mud, river crossings, own cave tunnel, small man-made waterfall section
- Helmet, boot shoes, briefing, trail guide · lunch · insurance ages **6–65**
- Land & River: Ayung rafting gear + river guide

### Plan your day
- [How to book](/blog/how-to-book-atv-premium-package-bali-2026) · [Group HiAce 8–15](/blog/atv-rafting-group-hiace-ubud-2026) · [Christmas & NYE](/blog/atv-christmas-new-year-promo-ubud-2026)
- [Package math](/blog/atv-premium-package-bali-2026) · [Land & River](/blog/atv-rafting-premium-package-2026) · [vs Kuber](/blog/atv-premium-package-vs-kuber-premium-2026)

Different bike mix? Book on the [ATV ride page](/tours/bali-atv-adventure).`,
    highlights: [
      "Toggle: private shuttle or self-meet (no shuttle)",
      "ATV-only: singles + 1 tandem for 3, 4 or 5",
      "Land & River car: ATV + rafting for 2–7",
      "Land & River HiAce: ATV + rafting for 8–15",
      "10% off · Christmas & NYE same published rates",
      "Not Kuber Premium — All New Bali Adventure, Sedang",
    ],
    included: [
      "Private car (2–7) or private HiAce (8–15) on shuttle packages — or self-meet at Sedang",
      "1.5-hour ATV ride (singles + 1 tandem, or a single for every guest on Land & River)",
      "Ayung River rafting, Class II–III (Land & River packages)",
      "Boot shoes & helmet",
      "Simple menu lunch",
      "Insurance for ages 6–65",
      "Safety briefing and trail guide",
    ],
    notIncluded: [
      "River tubing",
      "Rafting on the ATV-only packages",
      "Shuttle / HiAce on self-meet packages",
      "Sedang ↔ Ayung transfer on Land & River self-meet",
      "Personal expenses",
      "Gratuities",
    ],
    itinerary: [
      {
        id: "iti-atv-premium-1",
        time: "Pickup",
        title: "Your private shuttle arrives",
        description:
          "Your own car (2–7 guests) or private HiAce minibus (8–15) collects the group at your hotel — not shared with other guests. The pickup time is confirmed on WhatsApp.",
      },
      {
        id: "iti-atv-premium-2",
        time: "Arrive",
        title: "Gear up at All New Bali Adventure",
        description:
          "Boot shoes, helmets and the safety briefing at the Sedang arena. Singles go to the solo riders; the tandem pair chooses who drives.",
      },
      {
        id: "iti-atv-premium-3",
        time: "1.5 hours",
        title: "Ride the jungle track",
        description:
          "Jungle mud, soft soil, river crossings, the track’s own cave tunnel, and a small man-made waterfall section — with a trail guide.",
      },
      {
        id: "iti-atv-premium-4",
        time: "Finish",
        title: "Lunch, then your shuttle home",
        description: "Change into dry clothes, simple menu lunch, then the same private car or HiAce takes you back to your hotel.",
      },
      {
        id: "iti-atv-premium-5",
        time: "Land & River",
        title: "Ayung rafting after lunch",
        description:
          "On Land & River packages, the private car or HiAce takes you from the ATV arena to the Ayung River — around 15 minutes — for Class II–III rafting with a river guide, then home. Combo days start by 1:00 PM at the latest, so the ATV ride plus transfer still reaches the river's final run of the day.",
      },
    ],
    addons: [],
    faqs: [
      {
        id: "faq-atv-premium-1",
        question: "How much is the ATV premium package?",
        answer:
          "With private car — ATV-only: Trio IDR 2,025,000 · Squad 2,655,000 · Crew 3,240,000. Land & River car (2–7): from 2,475,000 (2) to 7,605,000 (7). Land & River HiAce (8 / 10 / 12 / 15): 9,540,000 · 11,610,000 · 13,680,000 · 16,785,000. Self-meet drops the vehicle. Prices are per package, 10% off booking the same parts separately.",
      },
      {
        id: "faq-atv-premium-best",
        question: "What is the best ATV package for my group?",
        answer:
          "There is no single best ATV package in Bali — match guest count, shuttle need, and whether you want rafting. 3–5 with one tandem + car: Premium Trio / Squad / Crew from IDR 2,025,000. 2–7 wanting ATV + Ayung rafting: Land & River from 2,475,000. 8–15: Land & River HiAce from 9,540,000. Everyone wants a single ATV only: use the standard ATV page. Compare: https://www.sekarbaliactivity.com/blog/best-atv-bali-ubud-2026 · vs Kuber: https://www.sekarbaliactivity.com/blog/atv-premium-package-vs-kuber-premium-2026",
      },
      {
        id: "faq-atv-premium-choose",
        question: "Which package should I book — ATV-only or Land & River?",
        answer:
          "Book ATV-only (Trio / Squad / Crew) if you have 3–5 guests and one pair will share a tandem. Book Land & River if every guest wants their own single ATV plus Ayung rafting — sizes 2–7 use a private car; 8–15 use a private HiAce. If everyone wants a single ATV with no rafting, use the standard ATV page instead — the premium ATV-only line-up always includes one tandem.",
      },
      {
        id: "faq-atv-premium-hiace",
        question: "Do groups of 8–15 get a HiAce for pickup?",
        answer:
          "Yes. Land & River packages for 8, 10, 12 or 15 guests include a private Toyota HiAce minibus (about 10–15 seats) — hotel pickup, Sedang ATV, Ayung rafting, and return. It is not a shared tourist bus. The HiAce day rate in the package math is IDR 1,400,000. Self-meet skips the HiAce. Guide: https://www.sekarbaliactivity.com/blog/atv-rafting-group-hiace-ubud-2026",
      },
      {
        id: "faq-atv-premium-self-meet",
        question: "Can we book the ATV premium package without a shuttle?",
        answer:
          "Yes. Toggle Self-meet · no shuttle on this page. ATV-only self-meet starts at IDR 1,665,000 for 3 guests; Land & River self-meet starts at IDR 2,115,000 for 2 and goes up to 15 guests. Meet at All New Bali Adventure in Sedang. On Land & River self-meet you also cover the short transfer to the Ayung put-in after lunch.",
      },
      {
        id: "faq-atv-premium-book",
        question: "How do I book the ATV premium package?",
        answer:
          "Toggle shuttle or self-meet, tap Book on your package card, then send date, guest count, each rider’s age, and hotel pin (or confirm self-meet). We confirm the package total — same IDR as published here. Pay on the spot at the venue. No deposit to inquire. Guide: https://www.sekarbaliactivity.com/blog/how-to-book-atv-premium-package-bali-2026",
      },
      {
        id: "faq-atv-premium-xmas",
        question: "Do Christmas and New Year ATV packages cost more?",
        answer:
          "No. Christmas and New Year’s Eve use the same published premium package rates — no holiday surcharge. Dates around 24–26 December and 30 December–2 January fill early; book morning starts. Details: https://www.sekarbaliactivity.com/blog/atv-christmas-new-year-promo-ubud-2026",
      },
      {
        id: "faq-atv-premium-2",
        question: "What is the private shuttle?",
        answer:
          "For 2–7 guests: your own car and driver. For 8–15 on Land & River: a private HiAce minibus. Either way it is for your group only — not shared with other guests. It picks you up at your hotel, drives to All New Bali Adventure in Sedang, waits while you ride (and raft on Land & River), and takes you back. Self-meet packages skip the vehicle.",
      },
      {
        id: "faq-atv-premium-3",
        question: "How does the tandem work?",
        answer:
          "Two guests share one ATV: one drives and one sits behind. It suits a nervous rider, a child, or a couple who would rather ride together. Insurance covers ages 6–65 — send every rider's age on WhatsApp before you book.",
      },
      {
        id: "faq-atv-premium-4",
        question: "What is included?",
        answer:
          "Private car or HiAce (shuttle packages), 1.5-hour ATV (singles + one tandem on ATV-only, or a single for every guest on Land & River), boot shoes and helmet, simple lunch, safety briefing and trail guide, insurance for ages 6–65. Land & River also includes Ayung rafting gear and a river guide. Tubing is not included.",
      },
      {
        id: "faq-atv-premium-5",
        question: "We have 2 guests, or 8–15. Can we book a package?",
        answer:
          "Yes. Two guests book Land & River Duo (IDR 2,475,000 with car). Groups of 5–7 book Land & River 5 / 6 / 7 with a private car. Groups of 8, 10, 12 or 15 book Land & River HiAce packages from IDR 9,540,000. ATV-only packages stay at 3, 4 and 5 guests. Other bike mixes: book on the ATV ride page.",
      },
      {
        id: "faq-atv-premium-7",
        question: "Is there a premium ATV + rafting package?",
        answer:
          "Yes — Land & River. Every guest rides a single ATV, then rafts the Ayung River. Sizes 2–7 include a private car; 8–15 include a private HiAce. Duo IDR 2,475,000 · up to Land & River 15 at IDR 16,785,000 — 10% off booking separately. Tubing is not included. Rafting is typically for ages 7+; insurance covers ages 6–65.",
      },
      {
        id: "faq-atv-premium-6",
        question: "Is it the same ATV track as the standard ride?",
        answer:
          "Yes. Same 1.5-hour jungle mud track at All New Bali Adventure — river crossings, own cave tunnel, and a small man-made waterfall section — same lunch and gear. The package adds the private shuttle and a 10% saving on the bundle. It is not Kuber’s Premium cave-upgrade route.",
      },
      {
        id: "faq-atv-premium-kuber",
        question: "Is this the same as Kuber Premium ATV?",
        answer:
          "No. Kuber Premium is another operator’s per-ATV track upgrade (cave + waterfall route near Payangan). Our premium package is a group bundle at All New Bali Adventure in Sedang: bikes + private shuttle at 10% off. Compare: https://www.sekarbaliactivity.com/blog/atv-premium-package-vs-kuber-premium-2026",
      },
      {
        id: "faq-atv-premium-pay",
        question: PAY_ON_SPOT_FAQ_QUESTION,
        answer: PAY_ON_SPOT_FAQ_ANSWER,
      },
      {
        id: "faq-atv-premium-shuttle",
        question: PRIVATE_SHUTTLE_FAQ_QUESTION,
        answer: privateShuttleFaqAnswer("included"),
      },
    ],
    reviews: [],
  },
  {
    id: "atv-rafting-combo",
    title: "ATV + Ayung Rafting Combo near Ubud",
    slug: "atv-rafting-combo",
    category: "adventure",
    area: "Sedang + Ayung / Ubud",
    venue: "All New Bali Adventure, Sedang — not the office · then Ayung River",
    isTopPick: true,
    pickup: "Private shuttle IDR 400,000 Ubud / 650,000 south once, or free self-meet",
    duration: "5–7 Hours",
    basePrice: 1250000,
    seoTitle: "ATV + Rafting Ubud From 1.25M | Why Not 850K",
    seoDescription:
      "Sedang ATV + Ayung rafting from 1.25M (750K + 500K floors). Not an unnamed 850K sticker. 10% mix. Pickup 400K or self-meet. WhatsApp — no deposit.",
    heroImage: {
      url: "/images/adventures/atv-mud-river-splash.jpg",
      alt: "Muddy ATV near Ubud paired with Ayung River whitewater rafting",
    },
    gallery: [
      {
        url: "/images/adventures/atv-mud-river-splash.jpg",
        alt: "Muddy quad bike river crossing before Ayung rafting near Ubud",
      },
      {
        url: "/images/adventures/atv-mud-jungle-pov.jpg",
        alt: "Rider POV of the Sedang jungle mud ATV track",
      },
      {
        url: "/images/adventures/rafting-ayung-paddle-team.jpg",
        alt: "Ayung River rafting paddle team hitting Class II–III rapids near Ubud",
      },
    ],
    shortDescription:
      "Flagship land + water day: Sedang ATV at All New Bali Adventure, then Class II–III Ayung rafting. From IDR 1,250,000 at published ticket floors (ATV 750K + rafting 500K). 10% mix at checkout. Pickup IDR 400,000 once or self-meet.",
    fullDescription: `**Want mud and rapids in one WhatsApp thread?** This is our **flagship adventure day**. Morning [ATV at All New Bali Adventure](/tours/bali-atv-adventure) in Sedang — sit-on quad, jungle mud, river crossings, lunch. Afternoon [Ayung River rafting](/tours/whitewater-rafting) — Class II–III, helmet, life jacket, lunch, insurance. **Hotel pickup is IDR 400,000 once** for the adventure day, or free self-meet at each pin.

**ATV meet is the arena, not the office.** Self-meet at All New Bali Adventure, Jl. Raya Krasan, Sedang. Do not go to Jalan Tunjung Biru, Banjar Kenderan — that is the office pin only.

### 2026 from-price (what you can cite)

| Line | Published IDR |
| --- | --- |
| Single ATV (1 rider) | **750,000** (725,000 each for 2 · 700,000 for 3+) |
| Tandem ATV (2 on one bike) | **1,100,000** / bike |
| Ayung rafting | **500,000** list · **450,000** for 2+ (**min 2**) |
| Same-day mix (2 activities) | **10% off** the activity subtotal at checkout |
| Hotel pickup | **400,000** once · or self-meet |

**From-price on this page is IDR 1,250,000** — one ATV list + one rafting list. Rafting needs **two guests**. A typical couple on two singles is **IDR 2,350,000** before mix (**2,115,000** after 10%). One tandem + two rafting seats is **IDR 2,000,000** before mix (**1,800,000** after 10%). WhatsApp confirms the mix total. We do not invent a third “secret” bundle sticker.

### Why 1.25M — not an 850K combo sticker
Cheap **ATV + rafting** ads often sit around **IDR 850,000–1,100,000**. Those packages usually hide a shorter ATV loop, skip lunch on one ticket, or bury pickup inside a “free transfer” discount. Our **1.25M** from-price is the published **Sedang ATV 750K + Ayung rafting 500K** floor — named arena, Class II–III paddle, lunch on both tickets, and a clear **400K** pickup line (or free self-meet). Full compare: [ATV + rafting Ubud 2026](/blog/atv-rafting-combo-ubud-2026).

Book the checkout mix: [ATV + rafting](/book?combo=combo-atv-rafting). Couple share: [tandem ATV + rafting](/blog/atv-tandem-rafting-ubud-2026). Gentler water: [ATV + Wos tubing](/blog/atv-river-tubing-wos-river-bali). Sit-in hour instead of the quad: [ATV vs UTV](/blog/bali-atv-vs-utv-buggy-2026).

### How the day runs
1. **ATV first** — briefing, 1.5-hour mud ride, lunch at Sedang.
2. **Transfer (~15 minutes)** — the drive from the ATV arena to the Ayung River rafting base takes around **15 minutes**. That is why combo days start by **1:00 PM at the latest**: the ATV ride plus this transfer must still reach the river's final run of the day (a 2:00 PM start arrives too late). ATV-only bookings keep all normal times, including 2:00 PM. Same 400,000 pickup can cover both pins when you book the hotel collect.
3. **Rafting** — Class II–III splash, lunch on the river ticket, dry clothes after.

Beginner briefing on both tickets. No ATV licence. Rafting wants basic swimming confidence; ages typically **7+** on the river and insurance **6–65** on ATV.

### Want your own car for the day?
The [Land & River premium package](/tours/atv-premium-package-bali) bundles a single ATV and Ayung rafting for every guest with a **private shuttle just for your group** — 2 guests IDR 2,475,000, 3 guests IDR 3,465,000, 4 guests IDR 4,500,000, all in. That is 10% off the same ATV, rafting and pickup booked separately. No tubing.

**Ready?** Open [book ATV + rafting](/book?combo=combo-atv-rafting) or WhatsApp **date, guest count, single or tandem, hotel pin**. No payment to inquire.`,
    highlights: [
      "Flagship land + water day — one WhatsApp inbox",
      "Sedang ATV lunch + Ayung rafting lunch both on the tickets",
      "10% mix at checkout when you book both",
      "Pickup IDR 400,000 once or free self-meet",
    ],
    included: [
      "Sedang ATV (single or tandem) with lunch, helmet, boot shoes, insurance 6–65",
      "Ayung Class II–III rafting with lunch, helmet, life jacket, crew, insurance 6–65",
      "English safety briefing on both tickets",
    ],
    notIncluded: [
      "Hotel pickup & drop-off (IDR 400,000 once — optional)",
      "Personal expenses and gratuities",
    ],
    itinerary: [
      {
        id: "iti-combo-1",
        time: "Morning",
        title: "Sedang ATV",
        description:
          "Meet at All New Bali Adventure in Sedang (Jl. Raya Krasan) or hotel collect — not the office in Banjar Kenderan. Briefing, jungle mud, river crossings, lunch.",
      },
      {
        id: "iti-combo-2",
        time: "~15 min",
        title: "Transfer to Ayung",
        description:
          "Around 15 minutes by car from the ATV arena in Sedang to the Ayung River rafting base. Combo days start by 1:00 PM at the latest so this transfer still reaches the river's final run — we lock the exact rafting slot on WhatsApp.",
      },
      {
        id: "iti-combo-3",
        time: "Afternoon",
        title: "Ayung rafting",
        description:
          "Class II–III canyon, lunch on the rafting ticket, change, drop or self-depart.",
      },
    ],
    activityOptions: [
      {
        name: "ATV + Rafting (single ATV)",
        priceDiff: 0,
        description: "From IDR 1,250,000 list · 10% mix at checkout · rafting min 2",
      },
      {
        name: "ATV + Rafting (tandem ATV)",
        priceDiff: 350000,
        description: "1.1M bike + two 450K rafts = 2.0M before 10% · 1.8M after",
      },
    ],
    addons: [],
    faqs: [
      {
        id: "faq-atv-raft-1",
        question: "How much is ATV + rafting near Ubud?",
        answer:
          "Published floors are ATV from IDR 750,000 and Ayung rafting IDR 500,000 (IDR 450,000 for 2+, minimum 2). The from-price on this page is IDR 1,250,000 for one ATV list plus one rafting list. Booking both as a same-day mix takes 10% off the activity subtotal at checkout. Hotel pickup is IDR 400,000 once or self-meet. WhatsApp — no payment to inquire.",
      },
      {
        id: "faq-atv-raft-850k",
        question: "Why is your ATV + rafting from 1.25M when others advertise 850K?",
        answer:
          "We publish the Sedang ATV floor (from IDR 750,000) plus Ayung Class II–III rafting (IDR 500,000 list) as separate lines — from IDR 1,250,000 for one seat of each, then 10% off when you book both the same day. Cheaper 850K–1.1M stickers usually mean a shorter or unnamed ATV loop, lunch missing on one ticket, or pickup hidden in the discount. We will not invent a fake 999K package. Full compare: https://www.sekarbaliactivity.com/blog/atv-rafting-combo-ubud-2026",
      },
      {
        id: "faq-atv-raft-2",
        question: "Is ATV + rafting the same as ATV + tubing?",
        answer:
          "No. Rafting is a paddle team on Class II–III Ayung water. Tubing is a sit-on-tube float on the Wos River at the same 500,000 / 450,000-for-2+ list. Pick rafting for splash. Pick tubing if you want a gentler add-on.",
      },
      {
        id: "faq-atv-raft-3",
        question: "Can beginners book this combo?",
        answer:
          "Yes. ATV includes a flat-ground briefing; no licence. Rafting is beginner Class II–III with a crew. Basic swimming confidence is required on the river. Ages typically 7+ for rafting; ATV insurance covers 6–65.",
      },
      {
        id: "faq-atv-raft-start",
        question: "What is the latest start time for ATV + rafting?",
        answer:
          "1:00 PM at the latest. The 1.5-hour ATV ride plus the ~15-minute transfer from the Sedang arena to the Ayung River must still reach the river's final run of the day — a 2:00 PM start arrives too late, so the booking form removes it for combos. ATV-only bookings keep every normal start time, including 1:00 PM and 2:00 PM.",
      },
      {
        id: "faq-atv-raft-4",
        question: "Is hotel pickup included?",
        answer:
          "No. Pickup is IDR 400,000 once for the adventure day, or you self-meet at Sedang and at the Ayung put-in. Free Ubud pickup is only on cycling and Tumang cooking class.",
      },
      {
        id: "faq-atv-raft-pay",
        question: PAY_ON_SPOT_FAQ_QUESTION,
        answer: PAY_ON_SPOT_FAQ_ANSWER,
      },
      {
        id: "faq-atv-raft-shuttle",
        question: PRIVATE_SHUTTLE_FAQ_QUESTION,
        answer: privateShuttleFaqAnswer("optional"),
      },
    ],
    reviews: [],
  },
  {
    id: "batur-sunrise-jeep-tour",
    title: "Private Mount Batur Jeep Tour — Without Hiking",
    slug: "batur-sunrise-jeep-tour",
    category: "adventure",
    area: "Kintamani / Mount Batur",
    venue: "Crater-rim viewpoint, Mount Batur (~1,350m)",
    pickup: "Island-wide hotel pickup included",
    isTopPick: true,
    duration: "Sunrise 6–7 Hours · Sunset 4–5 Hours",
    basePrice: 1150000,
    seoTitle: "Mount Batur Jeep Without Hiking | 2.3M for 2",
    seoDescription:
      "Mount Batur sunrise without hiking: private sit-in jeep IDR 2,300,000 for 2. Tracking 1.8M for 2. Breakfast + island-wide pickup. WhatsApp — no deposit.",
    heroImage: {
      url: "https://images.unsplash.com/photo-1727335333476-8aa180978ff6?auto=format&fit=crop&w=1200&q=80",
      alt: "4x4 jeep ride up Mount Batur's volcanic tracks before sunrise",
      width: 1200,
      height: 630,
    },
    gallery: [
      {
        url: "https://images.unsplash.com/photo-1727335333476-8aa180978ff6?auto=format&fit=crop&w=1200&q=80",
        alt: "4x4 jeep ride up Mount Batur's volcanic tracks before sunrise",
      },
      {
        url: "https://images.unsplash.com/photo-1693821876313-dc573a92028c?auto=format&fit=crop&w=1200&q=80",
        alt: "Sunrise over Lake Batur seen from the Mount Batur crater rim",
      },
      {
        url: "https://images.unsplash.com/photo-1725946687006-e5cf87668fd9?auto=format&fit=crop&w=1200&q=80",
        alt: "Off-road vehicle parked on the volcanic terrain near Kintamani",
      },
      {
        url: "https://images.unsplash.com/photo-1508591086314-d7deb00cede9?auto=format&fit=crop&w=1200&q=80",
        alt: "Mount Batur summit rising above the morning clouds",
      },
    ],
    heroThumbnails: [
      {
        url: "/images/adventures/batur-jeep-black-lava-guests.jpg",
        alt: "Jeep tour guests standing on the black lava field below Mount Batur",
      },
      {
        url: "/images/adventures/batur-jeep-sunrise-roof-silhouette.jpg",
        alt: "Guest silhouetted on a jeep roof framing the sunrise over Lake Batur",
      },
      {
        url: "/images/adventures/batur-jeep-sunrise-lake-batur-guests.jpg",
        alt: "Driver and guests sitting on a 4x4 jeep at sunrise above Lake Batur",
      },
      {
        url: "/images/adventures/batur-jeep-yellow-jeep-lava-field.jpg",
        alt: "Guests sitting on a yellow 4x4 jeep in the Mount Batur lava field",
      },
    ],
    heroVideos: [...BATUR_JEEP_GUEST_VIDEOS],
    shortDescription:
      "Mount Batur sunrise without hiking — private 4×4 to a crater-rim viewpoint (~1,350m), not the summit trek. Sit-in IDR 2,300,000 for 2 guests (or 2,850,000 for 3). Tracking jeep IDR 1,800,000 for 2 · 750,000 pp at 3+. Breakfast + island-wide pickup included. Optional hot spring +150K / Toya Devasya +300K.",
    fullDescription: `**Want Mount Batur sunrise without hiking?** Book the **private sit-in jeep** — your 4×4 stays on volcanic tracks to an **eastern-flank crater-rim viewpoint (~1,350m)** near Kintamani for **sunrise or sunset** over **Lake Batur** and **Mount Agung**. This is **not** the classic 2-hour summit trek to 1,717m. **Price for 2:** sit-in **IDR 2,300,000** total · tracking **IDR 1,800,000** total. **Minimum 2 guests.** Choose **private jeep** (stay seated, no hike) or **private tracking jeep** (jeep plus a short guided walk — still not the summit). Sit-in for 3 is **IDR 2,850,000**; tracking 3+ is **IDR 750,000 per person**. The route is **(1) the sunrise or sunset viewpoint**, then **(2) the black lava field**. Driver, hot drink, **breakfast**, and **island-wide hotel pickup** are included; **lunch is optional**. Food is not cooked inside the 4×4 — breakfast is after the viewpoint. Compare: [jeep vs sunrise trek](/blog/mount-batur-jeep-vs-sunrise-trek).

### Private jeep or tracking jeep
**Private jeep** is the no-hike option: you stay in the 4×4 to a crater-rim viewpoint on Mount Batur’s eastern flank. **Private tracking jeep** is the trek variant: the same private jeep plus a guided walk to the viewpoint — **IDR 1,800,000 for 2 guests**, not a cheaper shared hike.

| | Private jeep | Private tracking jeep |
| --- | --- | --- |
| How you go | Stay seated in the 4×4 | Jeep + guided trek |
| Fitness | Sit in the jeep | Moderate walking |
| 2 guests (minimum) | IDR 2,300,000 total · 1,150,000 pp | IDR 1,800,000 total · 900,000 pp |
| 3 guests | IDR 2,850,000 total · 950,000 pp | IDR 750,000 per person |
| 4+ guests | IDR 950,000 per person | IDR 750,000 per person |
| Best for | Families, couples, skipping the hike | Guests who want a trek with jeep support |

The tracking jeep is still **not** the classic 2-hour Mount Batur **summit** trek — that is a different route. Side-by-side: [Mount Batur jeep vs sunrise trek](/blog/mount-batur-jeep-vs-sunrise-trek).

### Sunrise or sunset
Choose **sunrise** or **sunset** in the booking form — sit-in or tracking, minimum 2 guests. Sunrise and sunset use the same sit-in or tracking package for two guests.

**Sunrise:** pickup typically 02:00–03:00 AM (south Bali earliest, Ubud a little later). About 6–7 hours door to door.

**Sunset:** pickup typically 14:30–15:30. About 4–5 hours door to door. Same crater-rim viewpoint over Lake Batur and Mount Agung.

| | Sunrise | Sunset |
| --- | --- | --- |
| Pickup | 02:00–03:00 AM | 14:30–15:30 |
| Duration | ~6–7 hours | ~4–5 hours |
| Price | Sit-in or tracking 2-guest package · breakfast included | Sit-in or tracking 2-guest package · breakfast included |
| Batur hot spring | Optional +IDR 150,000 (ticket included) | Optional +IDR 150,000 (ticket included) |
| Toya Devasya | Optional +IDR 300,000 (ticket included) | Optional +IDR 300,000 (ticket included) |

Confirm the exact window on WhatsApp with your hotel area.

### How the Morning (or Afternoon) Works
We collect you from your hotel. At the Kintamani base camp you transfer into a rugged 4×4 with an experienced local driver, who navigates the dirt and lava-rock tracks toward the viewpoint while a hot drink is served. Private-jeep guests stay with the vehicle; tracking-jeep guests continue on foot with a guide.

### Jeep itinerary
1. **Sunrise or sunset viewpoint** — watch the light change over Lake Batur and Mount Agung from the crater-rim viewpoint.
2. **Black lava field** — the 4×4 drives you onto the black lava flows below Mount Batur for photos on the volcanic rock.

**Breakfast is always included** after the jeep — on private jeep and tracking jeep, sunrise or sunset. **Lunch is optional** — ask on WhatsApp if you want it added.

### Optional hot spring
After sunrise or sunset you can add either:

| Option | Price | Ticket |
| --- | --- | --- |
| Batur natural hot spring | **+IDR 150,000** per person | Included |
| **Toya Devasya** | **+IDR 300,000** per person | Included |

Choose one in the booking form on any jeep variant — you do not pay a second ticket at the gate.

### Optional Coffee Plantation Stop
On the way back we can swing by a local Kintamani coffee plantation for a short, no-obligation stop. For a dedicated ethical tasting near Ubud, see [Luwak Coffee Plantation (Umah Kuno)](/tours/luwak-coffee-plantation). Full sunrise itinerary: [Batur sunrise jeep guide 2026](/blog/mount-batur-sunrise-jeep-tour-guide-2026).

### Private Kintamani Day (promo)
A private full-day itinerary: **jeep or tracking**, **natural hot spring** (entrance ticket included), **breakfast included**, **Umah Kuno coffee**, and a **rice terrace** stop. Minimum 2 guests. **Promo IDR 1,300,000 per person** (was IDR 1,450,000). Hotel pickup included. Choose **Private Kintamani Day — Jeep** or **Private Kintamani Day — Tracking** in the booking form — **both include breakfast**.

| Stop | What you do |
| --- | --- |
| Jeep or tracking | Mount Batur crater-rim 4×4 — sit-in jeep or jeep + guided trek |
| Natural hot spring | Toya Devasya / Batur soak — **entrance ticket included** |
| Breakfast | Breakfast included after the jeep/trek and hot spring |
| Umah Kuno | Coffee tasting at the Bali Umah Kuno coffee place (Tampaksiring) |
| Rice terrace | Tegalalang (or nearby) rice-terrace stop, then hotel drop-off |

Typical clock: pre-dawn Batur jeep or trek → hot spring → breakfast → Umah Kuno → rice terrace → hotel.

### Group-Friendly Pricing
A private jeep costs the same whether two or three people ride, so the per-person rate drops the more guests you bring. Sit-in and tracking use **different packages** at every group size. **Minimum 2 guests.**

| Guests in one jeep | Sit-in (IDR) | Tracking (IDR) |
| --- | --- | --- |
| 2 (minimum) | 2,300,000 total · 1,150,000 pp · meal included | 1,800,000 total · 900,000 pp · meal included |
| 3 | 2,850,000 total · 950,000 pp · meal included | 750,000 pp · meal included |
| 4+ | 950,000 pp · meal included | 750,000 pp · meal included |
| Batur hot spring (any jeep) | +150,000 (ticket included) | +150,000 (ticket included) |
| Toya Devasya (any jeep) | +300,000 (ticket included) | +300,000 (ticket included) |
| Private Kintamani Day (jeep or tracking) | 1,300,000 promo (was 1,450,000) · breakfast included | 1,300,000 promo (was 1,450,000) · breakfast included |

Hotel pickup and drop-off are built into those rates (not the IDR 400,000 ATV/rafting pickup add-on). Message WhatsApp with your guest count for an exact quote.

### What to bring
Warm layer (it is cold on the rim before sunrise), closed shoes — especially on tracking jeep — phone/camera, swimwear and a towel if you add the hot spring or book Private Kintamani Day, and a little cash if you want coffee-plantation souvenirs. We handle the jeep, driver, entrance fee, hot drink, **breakfast**, and insurance for ages 6–65. Food is not cooked inside the 4×4 — the included breakfast is after the viewpoint (sunrise, sunset, tracking, and Private Kintamani Day).`,
    highlights: [
      "Private jeep — your vehicle, your group (sit-in or tracking)",
      "Sunrise or sunset over Lake Batur and Mount Agung",
      "Optional Batur hot spring +IDR 150,000 or Toya Devasya +IDR 300,000 (ticket included)",
      "Private Kintamani Day promo IDR 1,300,000 (breakfast + hot spring + Umah Kuno + rice terrace)",
      "Hot drink en route · breakfast always included · lunch optional",
      "Per-person price drops the more guests share a jeep",
    ],
    included: [
      "Private 4×4 jeep + experienced local driver",
      "Hotel pickup & drop-off",
      "Hot drink on the way",
      "Kintamani / Mount Batur area entrance fee",
      "Guided trek on the tracking jeep variant",
      "Hot-spring entrance ticket when you add Batur (+IDR 150,000) or Toya Devasya (+IDR 300,000), or on Private Kintamani Day",
      "Umah Kuno coffee tasting and rice-terrace stop on Private Kintamani Day",
      "Breakfast after the viewpoint (private jeep, tracking, sunrise, sunset, and Kintamani Day)",
      "Insurance for ages 6–65",
    ],
    notIncluded: [
      "Food cooked or served inside the 4×4 — the included breakfast is after the viewpoint",
      "Lunch — optional, arrange on WhatsApp",
      "Hot spring unless you add Batur (+IDR 150,000) or Toya Devasya (+IDR 300,000) — ticket is then included",
      "Coffee plantation purchases (the stop itself is free to visit)",
      "Personal expenses",
      "Gratuities",
    ],
    itinerary: [
      {
        id: "iti-jeep-viewpoint",
        time: "Sunrise ~06:00 · Sunset ~18:00",
        title: "1. Sunrise or sunset viewpoint",
        description:
          "Your private 4×4 climbs the volcanic tracks to the crater-rim viewpoint on Mount Batur's eastern flank (approx. 1,350m) to watch the sunrise or sunset over Lake Batur and Mount Agung. Sit-in guests stay with the jeep; tracking guests walk the last stretch with a guide.",
      },
      {
        id: "iti-jeep-black-lava",
        time: "After the viewpoint",
        title: "2. Black lava field",
        description:
          "The jeep drives down onto the black lava flows below Mount Batur for photos on the volcanic rock, then on to the included breakfast and your hotel drop-off.",
      },
      {
        id: "iti-kintamani-day-1",
        time: "02:30–03:00 (Private Kintamani Day)",
        title: "Hotel pickup — full-day private",
        description:
          "Minimum 2 guests. Promo IDR 1,300,000 per person (was IDR 1,450,000). Hotel pickup included. Choose jeep (sit-in) or tracking (jeep + trek) in the booking form.",
      },
      {
        id: "iti-kintamani-day-2",
        time: "Sunrise",
        title: "Jeep or tracking at Mount Batur",
        description:
          "Private 4×4 to the crater-rim viewpoint — stay in the jeep, or continue with a guided trek. Same private Kintamani Day promo rate either way.",
      },
      {
        id: "iti-kintamani-day-3",
        time: "Morning",
        title: "Natural hot spring (ticket included)",
        description:
          "Soak at Toya Devasya / Batur. The hot-spring entrance ticket is included in this itinerary — no second ticket at the gate.",
      },
      {
        id: "iti-kintamani-day-meal",
        time: "Late morning",
        title: "Breakfast included (jeep or tracking)",
        description:
          "Breakfast included on Private Kintamani Day — same on the jeep variant and the tracking variant, and the same breakfast inclusion as sunrise/sunset private jeep.",
      },
      {
        id: "iti-kintamani-day-4",
        time: "Late morning",
        title: "Umah Kuno coffee tasting",
        description:
          "Stop at the Bali Umah Kuno coffee place in Tampaksiring for a tasting (not the optional Kintamani roadside plantation on the short jeep).",
      },
      {
        id: "iti-kintamani-day-5",
        time: "Afternoon",
        title: "Rice terrace, then hotel drop-off",
        description:
          "Rice-terrace stop (typically Tegalalang), then private drop-off back at your hotel.",
      },
    ],
    addons: [],
    faqs: [
      {
        id: "faq-jeep-1",
        question: "How much does the private Mount Batur jeep cost?",
        answer:
          "Sit-in private jeep is IDR 2,300,000 for 2 guests (IDR 1,150,000 per person, minimum 2) or IDR 2,850,000 for 3 guests (IDR 950,000 per person; 4+ also IDR 950,000 each). Tracking jeep is IDR 1,800,000 for 2 guests (IDR 900,000 per person) and IDR 750,000 per person for 3 or more. Same prices at sunrise or sunset. Private jeep, driver, hotel pickup, a hot drink, and breakfast are included. Optional hot spring: Batur +IDR 150,000 or Toya Devasya +IDR 300,000 per person (ticket included). Message WhatsApp with your guest count for an exact quote.",
      },
      {
        id: "faq-jeep-2",
        question: "What time is hotel pickup?",
        answer:
          "Sunrise pickup is typically 02:00–03:00 AM depending on your hotel area — south Bali (Nusa Dua, Jimbaran, Kuta, Sanur, Seminyak, Canggu) leaves earliest, Ubud guests a little later. Sunset pickup is typically 14:30–15:30. We confirm your exact pickup time on WhatsApp once your date is booked.",
      },
      {
        id: "faq-jeep-3",
        question: "Do we hike up Mount Batur, or stay in the jeep?",
        answer:
          "Choose in the booking form. Private jeep: you stay in the 4×4 to a crater-rim viewpoint (~1,350m) — no hike. Sit-in is IDR 2,300,000 for 2 guests or IDR 2,850,000 for 3. Private tracking jeep: jeep plus a guided trek to the viewpoint, IDR 1,800,000 for 2 guests or IDR 750,000 per person for 3+. Minimum 2 guests. Neither option is the classic 2-hour Mount Batur summit trek.",
      },
      {
        id: "faq-jeep-track",
        question: "What is the tracking jeep sunrise variant?",
        answer:
          "Tracking jeep is the trek version of this private jeep: 4×4 plus a guided walk to the sunrise or sunset viewpoint. It is labelled private. For 2 guests tracking is IDR 1,800,000 (IDR 900,000 per person), not the sit-in IDR 2,300,000 package. IDR 750,000 per person for 3+.",
      },
      {
        id: "faq-jeep-sun",
        question: "Can we book sunset instead of sunrise?",
        answer:
          "Yes. Private jeep and tracking jeep are both available at sunrise or sunset. Sit-in and tracking keep the same prices at sunrise or sunset. Sunset pickup is typically 14:30–15:30. Choose Private Jeep Sunrise, Private Tracking Jeep Sunrise, Private Jeep Sunset, or Private Tracking Jeep Sunset in the booking form.",
      },
      {
        id: "faq-kintamani-day",
        question: "What is Private Kintamani Day, and how much does it cost?",
        answer:
          "Private Kintamani Day is a full-day private itinerary: jeep or tracking at Mount Batur, a natural hot spring (entrance ticket included), breakfast, Umah Kuno coffee tasting, and a rice-terrace stop. Minimum 2 guests. Promo IDR 1,300,000 per person (was IDR 1,450,000). Hotel pickup included. Breakfast is included on both the Jeep and Tracking options; lunch is optional. Choose Jeep or Tracking in the booking form.",
      },
      {
        id: "faq-jeep-hs",
        question: "Can we add a Batur hot spring, and is the ticket included?",
        answer:
          "Yes. Any jeep variant (private or tracking, sunrise or sunset) can add a Batur natural hot spring for IDR 150,000 per person, or Toya Devasya for IDR 300,000 per person, on top of the jeep rate. The entrance ticket is included in either add-on — you do not pay a second ticket at the gate.",
      },
      {
        id: "faq-jeep-4",
        question: "Is breakfast included?",
        answer:
          "Yes. Breakfast is included on every private jeep and tracking option — sunrise, sunset, and Private Kintamani Day. Food is not cooked inside the 4×4; you eat after the viewpoint. A hot drink on the way up is included. Lunch is optional — ask on WhatsApp if you want it added.",
      },
      {
        id: "faq-jeep-5",
        question: "Can we stop at a coffee plantation?",
        answer:
          "Yes — we offer an optional, no-obligation stop at a local Kintamani coffee plantation on the way back to the meeting point.",
      },
      {
        id: "faq-jeep-6",
        question: "Why does the per-person price drop with more guests?",
        answer:
          "A private jeep and driver cost the same whether two or three people ride along, so we split that flat cost across your group — on the sit-in jeep, 2 guests pay IDR 1,150,000 each (IDR 2,300,000 total) and 3 guests pay IDR 950,000 each (IDR 2,850,000 total). Tracking jeep is IDR 900,000 each for 2 and IDR 750,000 each for 3+. Minimum 2 guests.",
      },
      {
        id: "faq-jeep-7",
        question: "Is hotel pickup included on the Mount Batur jeep tour?",
        answer:
          "Yes. Hotel pickup and drop-off are included in the jeep price island-wide — Ubud, Canggu, Seminyak, Sanur, Kuta, Nusa Dua, and nearby areas. Sunrise pickup is usually 02:00–03:00 AM; sunset is typically 14:30–15:30. Confirmed on WhatsApp.",
      },
      {
        id: "faq-jeep-8",
        question: "Is the Mount Batur sunrise jeep tour suitable for families and non-hikers?",
        answer:
          "Yes — book private jeep if you want to stay seated in the 4×4 with no trek. Tracking jeep adds a guided walk and needs moderate fitness. Insurance covers ages 6–65.",
      },
      {
        id: "faq-jeep-9",
        question: "How long is the private Mount Batur jeep?",
        answer:
          "Sunrise is about 6–7 hours door to door. Sunset is about 4–5 hours. Both include hotel pickup, the jeep ride, time at the viewpoint, breakfast, optional coffee or hot spring, and drop-off. Private Kintamani Day (jeep or tracking) is a full day and also includes breakfast.",
      },
      {
        id: "faq-jeep-10",
        question: "What should I wear for a Batur jeep tour?",
        answer:
          "A warm layer (it is cold before sunrise at ~1,350m), closed shoes — required on tracking jeep — and a jacket you can peel off after the sun is up. Bring a camera. Breakfast is included after the viewpoint on jeep and tracking (sunrise, sunset, and Private Kintamani Day). A hot drink is included. Pack swimwear and a towel if you add the hot spring or book Kintamani Day.",
      },
      {
        id: "faq-jeep-11",
        question: "Do we reach the Mount Batur summit in the jeep?",
        answer:
          "No. Private jeep drives volcanic tracks to a crater-rim viewpoint on Mount Batur’s eastern flank (~1,350m). Tracking jeep adds a guided trek to the viewpoint, not the classic summit trail. Choose a trek operator if summit walking is the goal.",
      },
    ],
    reviews: [],
  },
  {
    id: "whitewater-rafting",
    title: "Ayung River Whitewater Rafting near Ubud",
    slug: "whitewater-rafting",
    category: "adventure",
    area: "Ayung River / Ubud",
    venue: "Ayung River canyon, Ubud",
    isTopPick: true,
    pickup: "Private shuttle IDR 400,000 Ubud / 650,000 south coast, or free self-meet",
    duration: "3 Hours",
    basePrice: 500000,
    childPrice: 450000,
    seoTitle: "Ayung River Rafting Ubud | 450K for 2+ · Lunch",
    seoDescription:
      "Ayung River rafting near Ubud, Class II–III. IDR 500,000, or 450,000 for 2+. Lunch included. Pickup 400K Ubud / 650K south. WhatsApp — no deposit.",
    heroImage: {
      url: "/images/adventures/rafting-ayung-paddle-team.jpg",
      alt: "Ayung River rafting paddle team hitting Class II–III rapids near Ubud",
      width: 1600,
      height: 1063,
    },
    gallery: [
      {
        url: "/images/adventures/rafting-ayung-paddle-team.jpg",
        alt: "Ayung River rafting paddle team hitting Class II–III rapids near Ubud",
      },
      {
        url: "/images/adventures/rafting-ayung-previous.jpg",
        alt: "Rafting crew navigating Bali river rapids",
      },
    ],
    shortDescription:
      "Ayung River rafting near Ubud is a guided Class II–III run. IDR 500,000 per person, or IDR 450,000 for 2+ (minimum 2). Lunch, helmet, life jacket, and insurance included. Hotel pickup IDR 400,000 Ubud / 650,000 south — or self-meet.",
    fullDescription: `**How much is Ayung River rafting near Ubud?** Sekar Bali Activity lists **IDR 500,000 per person**, or **IDR 450,000 per person for 2+ guests** (minimum 2) on **Class II–III** rapids. Helmet, life jacket, English-speaking crew, lunch, and insurance for ages 6–65 are included. **Hotel pickup is IDR 400,000 from Ubud or IDR 650,000 from the south coast**, or self-meet — not the free Ubud rule on cycling and cooking. Bahasa: [harga rafting Ubud 2026](/blog/harga-rafting-ubud-2026).

### 2026 price (what Google should cite)

| Guests | Price (IDR) | Included |
| --- | --- | --- |
| 2+ (discount) | **450,000** / person | Lunch, gear, guide, insurance |
| List | **500,000** / person | Same Class II–III run |
| Hotel pickup · Ubud | **400,000** | Optional · once per booking |
| Hotel pickup · south | **650,000** | Canggu / Seminyak / Kuta / Sanur / Nusa Dua |
| Self-meet | **0** | Free at the Ayung put-in |

Full table and honest vs-cheap-listings notes: [Ayung rafting Ubud price 2026](/blog/rafting-ubud-price-2026) · Bahasa: [harga rafting Ubud 2026](/blog/harga-rafting-ubud-2026). Route detail: [whitewater rafting near Ubud guide](/blog/bali-whitewater-rafting-near-ubud-guide).

### What to Expect on the River
Ayung River rafting near Ubud is a **guided Class II–III** paddle — splash and teamwork, not extreme Class IV+. After a safety briefing and gear fitting, your crew takes the raft through fun rapids and calm stretches. You pass jungle cliffs, waterfalls, and stone carvings on the canyon walls. Helmet, life jacket, lunch, and insurance for ages 6–65 sit in the ticket. Guests should have basic swimming confidence; ages typically 7+. This is **not** Wos River tubing and **not** a cheap shared/resident ticket in the IDR 235,000–350,000 band — we publish **IDR 500,000**, or **IDR 450,000 for 2+** (minimum 2), and we do not match those listings.

### A Great Standalone Adventure or Combo Day
Book this page when you only want the river. The flagship land-and-water day is **[ATV + Ayung rafting](/tours/atv-rafting-combo)** — from **IDR 1,250,000** at ticket floors, **10% mix** at checkout, pickup **IDR 400,000 Ubud / 650,000 south** once or self-meet. On combo days the latest start is **1:00 PM** — the ATV ride plus the ~15-minute transfer to the river must still reach the river's final run — while ATV-only bookings keep all normal times, including 2:00 PM. Gentler water on a tube: [Wos River tubing](/tours/canyon-tubing) at the same 500K / 450K-for-2+ list (lunch not included). Side-by-side: [rafting vs tubing vs ATV](/blog/rafting-vs-tubing-vs-atv-near-ubud). Check pickup first on the [hotel pickup checker](/planners/hotel-pickup-checker). WhatsApp locks the same-day slots.

**Available Schedules (last booking 12:00 PM):**
- **Morning:** 08:30 AM
- **Midday:** 11:00 AM
- **Last booking:** 12:00 PM — no later rafting starts`,
    highlights: [
      "Class II-III rapids with professional crew",
      "Jungle canyon scenery and waterfalls",
      "Life jackets and safety briefing included",
      "Lunch included after the ride",
    ],
    included: [
      "Professional rafting crew and guide",
      "Life jacket and safety equipment",
      "Safety briefing before launch",
      "Lunch after rafting",
      "Insurance for ages 6–65",
    ],
    notIncluded: [
      "Hotel pickup & drop-off (IDR 400,000 surcharge — optional)",
      "Personal expenses",
      "Gratuities",
    ],
    itinerary: [
      {
        id: "iti-raft-1",
        time: "Start",
        title: "Arrival & Safety Briefing",
        description:
          "Meet your river crew, get fitted with life jackets and helmets, and receive a clear safety briefing before launching.",
      },
      {
        id: "iti-raft-2",
        time: "On River",
        title: "Whitewater Rapids",
        description:
          "Paddle through Class II-III rapids surrounded by jungle cliffs, waterfalls, and ancient stone carvings.",
      },
      {
        id: "iti-raft-3",
        time: "Finish",
        title: "Lunch & Wind Down",
        description:
          "Change into dry clothes and enjoy a simple lunch after your rafting adventure.",
      },
    ],
    addons: [],
    faqs: [
      {
        id: "faq-raft-1",
        question: "Do I need rafting experience?",
        answer:
          "No. Our professional crew guides every raft and gives a full safety briefing before you launch. The route is suitable for beginners.",
      },
      {
        id: "faq-raft-2",
        question: "What should I bring?",
        answer:
          "Bring a change of clothes, sunscreen, and a waterproof phone case if you want photos. Towels and changing facilities are available after the trip.",
      },
      {
        id: "faq-raft-3",
        question: "Is hotel pickup included?",
        answer:
          "Hotel pickup is available for an additional IDR 400,000, or meet on site with no transport fee. Free Ubud pickup is included on the cycling tour and Tumang cooking class — not on rafting.",
      },
      {
        id: "faq-raft-4",
        question: "What is the minimum group size?",
        answer: "A minimum of 2 guests is required to run a rafting trip.",
      },
      {
        id: "faq-raft-5",
        question: "Do you provide insurance?",
        answer:
          "Yes. We provide insurance for guests aged 6–65 years old on our rafting packages.",
      },
      {
        id: "faq-raft-6",
        question: "How much does whitewater rafting near Ubud cost?",
        answer:
          "IDR 500,000 per person, or IDR 450,000 per person when 2 or more guests book (minimum 2). Lunch, helmet, life jacket, guide, and insurance for ages 6–65 are included. Hotel pickup is an optional IDR 400,000 add-on. The 2026 price table is on the Ayung rafting Ubud price article.",
      },
      {
        id: "faq-raft-7",
        question: "Is this Ayung River rafting near Ubud?",
        answer:
          "Yes. This is Class II–III whitewater rafting on the Ayung River / Ubud canyon — jungle cliffs, waterfalls, and stone carvings. Beginner-friendly with a full safety briefing. Pair with ATV the same day if you want a land-and-water combo.",
      },
      {
        id: "faq-raft-last",
        question: "What is the last rafting booking time?",
        answer:
          "For rafting on its own, the last bookable start is 12:00 PM — starts are 08:30, 11:00, and 12:00, and there is no 14:00 rafting start. On ATV + rafting combo days, the combo starts by 1:00 PM at the latest: the 1.5-hour ATV ride plus the ~15-minute transfer from the arena to the Ayung River must still reach the river's final run of the day, so a 2:00 PM combo start arrives too late. ATV-only bookings keep all normal times, including 2:00 PM.",
      },
      {
        id: "faq-raft-pay",
        question: PAY_ON_SPOT_FAQ_QUESTION,
        answer: PAY_ON_SPOT_FAQ_ANSWER,
      },
      {
        id: "faq-raft-shuttle",
        question: PRIVATE_SHUTTLE_FAQ_QUESTION,
        answer: privateShuttleFaqAnswer("optional"),
      },
    ],
    reviews: [],
  },
  {
    id: "canyon-tubing",
    title: "Wos River Canyon Tubing near Ubud",
    slug: "canyon-tubing",
    category: "adventure",
    area: "Wos River / Pejeng",
    venue: "Wos River canyon, Pejeng / Ubud",
    pickup: "Private shuttle IDR 400,000 Ubud / 650,000 south coast, or free self-meet",
    duration: "2.5 Hours",
    basePrice: 500000,
    childPrice: 450000,
    seoTitle: "Wos River Tubing Price | 500K · 450K 2+",
    seoDescription:
      "Wos River canyon tubing Ubud — IDR 500,000, or 450,000 for 2+. Life jacket, guide, insurance. Lunch not included. Pickup IDR 400K. Book WhatsApp.",
    heroImage: {
      url: "/images/adventures/canyon-tubing-waterfall-drop.jpg",
      alt: "Wos River canyon tubing group dropping a small waterfall near Ubud",
    },
    gallery: [
      {
        url: "/images/adventures/canyon-tubing-waterfall-drop.jpg",
        alt: "Wos River canyon tubing group dropping a small waterfall near Ubud",
      },
      {
        url: "/images/adventures/canyon-tubing-canyon-walls.jpg",
        alt: "Floating through a hidden Bali canyon on an inflatable tube",
      },
    ],
    shortDescription:
      "Drift through hidden canyons on an inflatable tube. Crystal-clear waters, moss-covered walls, and shafts of sunlight create a magical underground world.",
    fullDescription: `**How much is Wos River tubing near Ubud?** Sekar Bali Activity canyon tubing is **IDR 500,000 per person**, or **IDR 450,000 for 2+ guests**, on the **Wos River** — not the Ayung. Life jacket, English-speaking guide, and insurance for ages 6–65 are included. **Lunch is not included.** **Hotel pickup is IDR 400,000** or self-meet.

### 2026 price (what Google should cite)

| Guests | Price (IDR) | Included |
| --- | --- | --- |
| 1 | **500,000** | Tube, life jacket, guide, insurance |
| 2+ | **450,000** / person | Same Wos float |
| Hotel pickup | **400,000** | Optional · or self-meet free |
| Lunch | **Not included** | Eat before / after, or book ATV lunch |

Full table vs ticket-only listings: [Wos River tubing price 2026](/blog/wos-river-tubing-price-2026). Float detail: [canyon tubing near Ubud](/blog/bali-canyon-tubing-guide-ubud).

### What the float is
A nature guide leads the way while you drift through calm pools and gentle currents. Crystal-clear water, moss-covered rock walls, and shafts of sunlight make this one of the most photogenic adventures near Ubud. No paddle team and no Class II–III drops — that is [Ayung rafting](/tours/whitewater-rafting).

### Pair It with ATV
Many guests race the [All New Bali Adventure ATV](/tours/bali-atv-adventure) first, then cool off on the Wos. Same-day mix from-price is **IDR 1,250,000** (ATV 750K + tubing 500K); checkout takes **10% off**. Pickup **IDR 400,000 once** or self-meet. Same-day flow: [ATV + Wos River tubing](/blog/atv-river-tubing-wos-river-bali) · [checkout](/book?combo=combo-atv-tubing). Compare splash vs mud: [rafting vs tubing vs ATV](/blog/rafting-vs-tubing-vs-atv-near-ubud).

**Available Schedules:**
- Morning and afternoon departures available — message us to confirm your preferred time slot.`,
    highlights: [
      "Hidden canyon scenery",
      "Crystal-clear river water",
      "Life jacket and nature guide included",
      "Great ATV combo add-on",
    ],
    included: [
      "Inflatable tube and life jacket",
      "English-speaking nature guide",
      "Safety briefing",
      "Insurance for ages 6–65",
    ],
    notIncluded: [
      "Hotel pickup & drop-off (IDR 400,000 surcharge — optional)",
      "Personal expenses",
      "Gratuities",
    ],
    itinerary: [
      {
        id: "iti-tube-1",
        time: "Start",
        title: "Briefing & Gear Fitting",
        description:
          "Meet your guide, receive a safety briefing, and get fitted with a life jacket before entering the canyon.",
      },
      {
        id: "iti-tube-2",
        time: "On River",
        title: "Canyon Tubing",
        description:
          "Float through hidden canyons on an inflatable tube — crystal-clear water, moss-covered walls, and peaceful jungle scenery.",
      },
      {
        id: "iti-tube-3",
        time: "Finish",
        title: "Return & Wind Down",
        description:
          "Finish the float, change into dry clothes, and head back with unforgettable memories.",
      },
    ],
    addons: [],
    faqs: [
      {
        id: "faq-tube-1",
        question: "Do I need to know how to swim?",
        answer:
          "Basic water confidence is helpful, but life jackets are provided and guides stay with the group throughout the float.",
      },
      {
        id: "faq-tube-2",
        question: "Can I combine tubing with ATV?",
        answer:
          "Yes. ATV + Wos tubing from-price is IDR 1,250,000 at ticket floors. Same-day mix takes 10% off. Pickup IDR 400,000 once or self-meet. Book https://www.sekarbaliactivity.com/book?combo=combo-atv-tubing",
      },
      {
        id: "faq-tube-3",
        question: "What should I bring?",
        answer:
          "Bring a change of clothes, sunscreen, and a waterproof phone case. Towels and changing facilities are available at our base.",
      },
      {
        id: "faq-tube-4",
        question: "Is hotel pickup included?",
        answer:
          "Hotel pickup is available for an additional IDR 400,000, or meet on site with no transport fee. Free Ubud pickup is included on the cycling tour and Tumang cooking class — not on canyon tubing.",
      },
      {
        id: "faq-tube-5",
        question: "Do you provide insurance?",
        answer:
          "Yes. We provide insurance for guests aged 6–65 years old on our canyon tubing packages.",
      },
      {
        id: "faq-tube-6",
        question: "How much is canyon tubing near Ubud?",
        answer:
          "IDR 500,000 per person, or IDR 450,000 per person when 2 or more guests book. Life jacket, guide, and insurance for ages 6–65 are included. Lunch is not included. Hotel pickup is an optional IDR 400,000 add-on. The 2026 price table is on the Wos River tubing price article.",
      },
      {
        id: "faq-tube-pay",
        question: PAY_ON_SPOT_FAQ_QUESTION,
        answer: PAY_ON_SPOT_FAQ_ANSWER,
      },
      {
        id: "faq-tube-shuttle",
        question: PRIVATE_SHUTTLE_FAQ_QUESTION,
        answer: privateShuttleFaqAnswer("optional"),
      },
    ],
    reviews: [],
  },
  {
    id: "swing-heaven-bali",
    title: "Swing Heaven Bali Jungle Swing near Ubud",
    slug: "swing-heaven-bali",
    category: "adventure",
    area: SWING_HEAVEN_VENUE.area,
    venue: `${SWING_HEAVEN_VENUE.name}, ${SWING_HEAVEN_VENUE.address}`,
    isTopPick: true,
    pickup: "Required shuttle — IDR 400,000 Ubud / 650,000 south coast",
    duration: "1.5–2.5 Hours",
    basePrice: SWING_HEAVEN_PRICE_IDR,
    seoTitle: "Swing Heaven Bali Ubud | 14 Spots From 530K",
    seoDescription:
      "Swing Heaven Bali: 14 jungle spots from IDR 530K. Lunch 630K. Dress & koi 300K. Shuttle 400K Ubud / 650K south. WhatsApp.",
    heroImage: {
      url: "/images/adventures/swing-heaven-stairs.jpg",
      alt: "Guest in a flying dress on Stairs 2 Heaven at Swing Heaven Bali in Bongkasa near Ubud",
      width: 800,
      height: 1200,
    },
    heroThumbnails: SWING_HEAVEN_PHOTOS,
    gallery: SWING_HEAVEN_PHOTOS,
    heroVideos: [...SWING_HEAVEN_GUEST_VIDEOS],
    shortDescription:
      "Jungle swing park in Bongkasa near Ubud — 14 photo spots over the Ayung River valley. Package from IDR 530,000 or IDR 630,000 with lunch. Required shuttle IDR 400,000 from Ubud or IDR 650,000 from the south coast. Flying dress and koi pond boat IDR 300,000 each. Book via WhatsApp.",
    fullDescription: `**Swing Heaven Bali — jungle swings over the Ayung River (not Tegallalang)**

[Swing Heaven](https://swingheavens.com/) is a locally run jungle swing park on **Jl. Tangga Yuda, Bongkasa** (Abiansemal, Badung) — a short drive from Ubud, overlooking the **Ayung River valley**. This is **not** the Tegallalang rice-terrace swing strip. We book the park for you on one WhatsApp thread with ATV, rafting, cooking, and cycling.

### 2026 packages (per person)
| Package | Price | Includes |
|--------|-------|----------|
| Swing Heaven Package | **IDR ${SWING_HEAVEN_PRICE_IDR.toLocaleString("id-ID")}** (~USD 38) | All swings & photo spots, insurance, tea / coffee / water |
| Package + lunch | **IDR ${SWING_HEAVEN_LUNCH_PRICE_IDR.toLocaleString("id-ID")}** (~USD 45) | Same access + lunch |
| Required shuttle from Ubud | **IDR 400,000** | Once per booking · no self-meet |
| Required shuttle from south coast | **IDR 650,000** | Canggu, Kuta, Legian, Seminyak, Jimbaran, Sanur, Nusa Dua, Uluwatu |
| Flying dress hire | **IDR ${SWING_HEAVEN_DRESS_HIRE_IDR.toLocaleString("id-ID")}** | Optional — flowing photo dress |
| Koi pond boat photo | **IDR ${SWING_HEAVEN_KOI_POND_IDR.toLocaleString("id-ID")}** | Optional — ice tea, fruit platter, photos on **your phone**. Confirm lobby availability |

### Photo spots included
${SWING_HEAVEN_SPOTS.map((spot) => `- ${spot}`).join("\n")}

Take photos on **your own phone**. A professional photographer is not included. Park hours **${SWING_HEAVEN_VENUE.hours}**.

### Required shuttle
**Shuttle is required — no self-meet at Bongkasa.** **IDR 400,000** once from Ubud, or **IDR 650,000** once from the south coast (Canggu, Kuta, Legian, Seminyak, Jimbaran, Sanur, Nusa Dua, or Uluwatu). Your hotel pin sets the rate.

### Weather & refunds
The Swing Heaven ticket is **non-refundable** once issued. If rain or unsafe weather closes the park, the venue issues a **voucher valid 7 days** from the issue date — not a cash refund. Cancel **24 hours before** we have issued the ticket and our usual [cancellation policy](/cancellation-policy) still applies.

Card payments at the park (if you pay on site) add a **3% surcharge**. WhatsApp bookings with Sekar Bali Activity send payment instructions on official WhatsApp only — no card number and no published bank account on our website.

### Pair it with ATV, cooking, or rafting
Swing Heaven sits in Abiansemal, the same district as our [ATV arena](/tours/bali-atv-adventure). Ask WhatsApp to stack a morning swing with afternoon ATV or [Ayung River rafting](/tours/whitewater-rafting). For a jungle-photo + kitchen day, book morning Swing Heaven then afternoon [Tumang cooking](/tours/balinese-cooking-class) — [swing + cooking itinerary](/blog/swing-heaven-cooking-class-ubud) · [book the combo](/book?activity=combo-swing-cooking). This is **not** Happy Swing.

Commercial guides: [2026 prices for every option](/blog/swing-heaven-package-price-2026) · [what is a Bali jungle swing?](/blog/what-is-bali-jungle-swing-2026) · [why spend on a Bali swing?](/blog/why-spend-on-bali-swing-2026) · [Instagram moments](/blog/bali-swing-instagram-moments-2026) · [couples & honeymoon photos](/blog/bali-swing-couples-honeymoon-photos-2026) · [all 14 photo spots](/blog/swing-heaven-photo-spots-bali-2026) · [bird nest](/blog/swing-heaven-bird-nest-bali-2026) · [Swing + ATV same day](/blog/swing-heaven-atv-combo-ubud-2026). Still deciding: [Is the Bali Swing worth it?](/blog/is-bali-swing-worth-it) · [Swing Heaven vs Tegallalang](/blog/swing-heaven-vs-tegallalang-bali-swing) · [Bongkasa location](/blog/swing-heaven-bongkasa-location) · [Lunch package](/blog/bali-swing-with-lunch-ubud) · [Flying dress hire](/blog/flying-dress-hire-bali-swing) · [Swing Heaven Ubud guide](/blog/swing-heaven-bali-ubud-guide).`,
    highlights: [
      "14 jungle swings, nests, and photo spots over the Ayung valley",
      "From IDR 530,000 — insurance, tea/coffee/water",
      "Lunch package IDR 630,000 · flying dress hire IDR 300,000",
      "Required shuttle — IDR 400,000 Ubud / 650,000 south coast",
    ],
    included: [
      "Access to jungle swings and photo spots (14 listed spots)",
      "On-site insurance",
      "Tea, coffee, or water",
      "Required hotel shuttle (IDR 400,000 Ubud / 650,000 south coast)",
      "Lunch (lunch package only)",
    ],
    notIncluded: [
      "Flying dress hire (IDR 300,000 — optional)",
      "Koi pond boat photo with ice tea and fruit platter (IDR 300,000 — confirm availability)",
      "Professional photographer (use your own phone)",
      "Personal expenses and gratuities",
    ],
    itinerary: [
      {
        id: "iti-swing-1",
        time: "Arrive",
        title: "Check-in at Swing Heaven",
        description:
          "Our driver collects you at the hotel and drops you at Jl. Tangga Yuda, Bongkasa. Confirm package (with or without lunch) and any dress / koi-pond add-ons at the lobby. Self-meet is not offered.",
      },
      {
        id: "iti-swing-2",
        time: "Safety",
        title: "Briefing & harness",
        description:
          "Staff fit a harness for the high swings and explain how each nest, bed, and adrenaline swing works. No prior experience needed.",
      },
      {
        id: "iti-swing-3",
        time: "Photos",
        title: "Swings, nests & jungle beds",
        description:
          "Rotate through the listed photo spots — single and tandem swings, egg / heart / bird / onion nests, jungle bed, Titanic, stone, and Stairs 2 Heaven. Shoot on your own phone.",
      },
      {
        id: "iti-swing-4",
        time: "Finish",
        title: "Drink or lunch",
        description:
          "Tea, coffee, or water is included. Lunch-package guests sit down for the meal. Optional koi-pond boat photo is subject to lobby availability.",
      },
    ],
    activityOptions: [
      {
        name: "Swing Heaven Package (no lunch)",
        priceDiff: 0,
        description: `IDR ${SWING_HEAVEN_PRICE_IDR.toLocaleString("id-ID")} · swings, photo spots, insurance, tea/coffee/water`,
      },
      {
        name: "Swing Heaven Package + lunch",
        priceDiff: SWING_HEAVEN_LUNCH_DIFF_IDR,
        description: `IDR ${SWING_HEAVEN_LUNCH_PRICE_IDR.toLocaleString("id-ID")} · same access + lunch`,
      },
    ],
    addons: [
      {
        id: "flying-dress",
        name: "Flying dress hire",
        price: SWING_HEAVEN_DRESS_HIRE_IDR,
        description: "Optional flowing photo dress for nests and swings.",
      },
      {
        id: "koi-pond-boat",
        name: "Koi pond boat photo",
        price: SWING_HEAVEN_KOI_POND_IDR,
        description: "Ice tea and fruit platter. Photos on your phone. Confirm lobby availability.",
      },
    ],
    faqs: [
      {
        id: "faq-swing-1",
        question: "How much is Swing Heaven Bali near Ubud?",
        answer: `The Swing Heaven Package is IDR ${SWING_HEAVEN_PRICE_IDR.toLocaleString("id-ID")} per person (swings, photo spots, insurance, tea/coffee/water). The lunch package is IDR ${SWING_HEAVEN_LUNCH_PRICE_IDR.toLocaleString("id-ID")}. Flying dress hire is IDR ${SWING_HEAVEN_DRESS_HIRE_IDR.toLocaleString("id-ID")}. Optional koi pond boat photo is IDR ${SWING_HEAVEN_KOI_POND_IDR.toLocaleString("id-ID")} when the lobby has availability. Required shuttle is IDR 400,000 once per booking (Ubud and outside). No self-meet at Bongkasa.`,
      },
      {
        id: "faq-swing-2",
        question: "Where is Swing Heaven Bali?",
        answer: `${SWING_HEAVEN_VENUE.name} is at ${SWING_HEAVEN_VENUE.address} — Bongkasa, Abiansemal, a short drive from Ubud, overlooking the Ayung River valley. It is not the Tegallalang rice-terrace swing cluster.`,
      },
      {
        id: "faq-swing-3",
        question: "Is a photographer included?",
        answer:
          "No. Photos are on your own phone. Staff can help with angles on the swings. Flying dress hire is optional at IDR 300,000.",
      },
      {
        id: "faq-swing-4",
        question: "Is hotel pickup included?",
        answer:
          "Shuttle is required — no self-meet at Bongkasa. Flat IDR 400,000 once per booking from any hotel pin (Ubud and outside). Share your hotel address when you book.",
      },
      {
        id: "faq-swing-5",
        question: "Can I get a refund if it rains?",
        answer:
          "Once the Swing Heaven ticket is issued it is non-refundable. If the park closes for unsafe weather, the venue issues a voucher valid 7 days from the issue date. Cancel 24 hours before we issue the ticket and our usual cancellation policy applies.",
      },
      {
        id: "faq-swing-6",
        question: "Is this the famous Tegallalang Bali Swing?",
        answer:
          "No. Swing Heaven is a separate jungle park in Bongkasa over the Ayung River. For the Tegallalang road park we book Aloha Ubud Swing (Active Package IDR 450,000 including the required IDR 50,000 park fee) — a different ticket from this Bongkasa package.",
      },
      {
        id: "faq-swing-shuttle",
        question: PRIVATE_SHUTTLE_FAQ_QUESTION,
        answer: privateShuttleFaqAnswer("required"),
      },
    ],
    reviews: [],
  },
  {
    id: "aloha-ubud-swing",
    title: "Aloha Ubud Swing Tegallalang near Ubud",
    slug: "aloha-ubud-swing",
    category: "adventure",
    area: ALOHA_UBUD_SWING_VENUE.area,
    venue: `${ALOHA_UBUD_SWING_VENUE.name}, ${ALOHA_UBUD_SWING_VENUE.address}`,
    isTopPick: true,
    pickup: "Required shuttle — IDR 400,000 Ubud / 650,000 south coast",
    duration: "1.5–2.5 Hours",
    basePrice: ALOHA_ACTIVE_PACKAGE_IDR,
    seoTitle: "Aloha Ubud Swing | Active 450K · Tegallalang",
    seoDescription:
      "Aloha Ubud Swing Tegallalang: Active Package IDR 450K (8 activities + required 50K fee). Entrance 50K. Dress 300K. Photographer 300K. Shuttle 400K Ubud / 650K south. WhatsApp.",
    heroImage: {
      url: "/images/adventures/aloha-ubud-swing/single-swing.jpg",
      alt: "Guest on the single swing over the valley at Aloha Ubud Swing Tegallalang",
      width: 800,
      height: 1200,
    },
    heroThumbnails: [...ALOHA_UBUD_SWING_PHOTOS],
    gallery: [...ALOHA_UBUD_SWING_PHOTOS],
    shortDescription:
      "Aloha Ubud Swing on Jl. Raya Tegallalang — Active Package 1 IDR 450,000 (includes required IDR 50,000 park fee) with eight swings and photo spots once each. Entrance Package IDR 50,000 (chicken nest only). Required shuttle IDR 400,000 from Ubud or IDR 650,000 from the south coast. Optional dress and photographer add-ons. Book via WhatsApp.",
    fullDescription: `**Aloha Ubud Swing — Tegallalang valley swings (not Swing Heaven Bongkasa)**

[Aloha Ubud Swing](${ALOHA_UBUD_SWING_VENUE.website}) is a swing and photo park on **${ALOHA_UBUD_SWING_VENUE.address}** — the Tegallalang road north of Ubud. This is a **different park** from [Swing Heaven](/tours/swing-heaven-bali) in Bongkasa. We book Aloha for you on one WhatsApp thread with ATV, rafting, cooking, and cycling.

### 2026 packages (per person)
| Package | Price | Includes |
|--------|-------|----------|
| Active Package 1 | **IDR ${ALOHA_ACTIVE_PACKAGE_IDR.toLocaleString("id-ID")}** | All listed activities once each + **required IDR 50,000 park fee** (not optional) |
| Entrance Package | **IDR ${ALOHA_ENTRANCE_PACKAGE_IDR.toLocaleString("id-ID")}** | 1 Cute Chicken Nest only |
| Required shuttle from Ubud | **IDR 400,000** | Once per booking · no self-meet |
| Required shuttle from south coast | **IDR 650,000** | Canggu, Kuta, Legian, Seminyak, Jimbaran, Sanur, Nusa Dua, Uluwatu |
| Rental dress | **IDR ${ALOHA_DRESS_HIRE_IDR.toLocaleString("id-ID")}** | Optional — per dress / person |
| Own special dress fee | **IDR ${ALOHA_OWN_DRESS_FEE_IDR.toLocaleString("id-ID")}** | If you bring your own (must meet park safety standards) |
| Park photographer | **IDR ${ALOHA_PHOTOGRAPHER_IDR.toLocaleString("id-ID")}** | Optional — per person |
| Outside photographer fee | **IDR ${ALOHA_OUTSIDE_PHOTOGRAPHER_FEE_IDR.toLocaleString("id-ID")}** | Per guest if you bring your own photographer |

### Active Package activities (once each)
${ALOHA_ACTIVE_SPOTS.map((spot) => `- ${spot}`).join("\n")}

Park hours **${ALOHA_UBUD_SWING_VENUE.hours}**. Card payments at the park add a **${ALOHA_CARD_SURCHARGE_PCT}%** surcharge.

### Required shuttle
**Shuttle is required — no self-meet at Tegallalang.** **IDR 400,000** once from Ubud, or **IDR 650,000** once from the south coast (Canggu, Kuta, Legian, Seminyak, Jimbaran, Sanur, Nusa Dua, or Uluwatu). Your hotel pin sets the rate.

### Aloha vs Swing Heaven
Want the **Tegallalang** roadside valley park? Book Aloha. Want the **Bongkasa / Ayung** jungle park with 14 spots and optional lunch? Book [Swing Heaven](/tours/swing-heaven-bali). Comparison: [Aloha vs Swing Heaven](/blog/aloha-ubud-swing-vs-swing-heaven-2026).

Commercial guides: [2026 prices](/blog/aloha-ubud-swing-price-2026) · [Tegallalang guide](/blog/aloha-ubud-swing-tegallalang-guide-2026).`,
    highlights: [
      "Active Package IDR 450,000 — 8 activities + required IDR 50,000 park fee",
      "Entrance Package IDR 50,000 — chicken nest only",
      "Required shuttle — IDR 400,000 Ubud / 650,000 south coast",
      "Dress hire, own-dress fee, park or outside photographer add-ons",
    ],
    included: [
      "Active Package: adrenaline, libra, single, tandem, bed swing, chicken nest, bird nest, swan lovers (once each)",
      "Required IDR 50,000 park fee (included in the Active Package total — not optional)",
      "Or Entrance Package: 1 Cute Chicken Nest only",
      "Required hotel shuttle (IDR 400,000 Ubud / 650,000 south coast)",
    ],
    notIncluded: [
      "Rental dress (IDR 300,000 — optional)",
      "Own special dress fee (IDR 100,000 — if you bring your own)",
      "Park photographer (IDR 300,000 — optional)",
      "Outside photographer fee (IDR 100,000 per guest)",
      "Personal expenses and gratuities",
    ],
    itinerary: [
      {
        id: "iti-aloha-1",
        time: "Arrive",
        title: "Check-in at Aloha Ubud Swing",
        description:
          "Our driver collects you at the hotel and drops you at Jl. Raya Tegallalang. Confirm Active Package or Entrance Package and any dress / photographer add-ons at the lobby. Self-meet is not offered.",
      },
      {
        id: "iti-aloha-2",
        time: "Safety",
        title: "Briefing & harness",
        description:
          "Staff fit a harness for the high swings and explain each spot. No prior experience needed.",
      },
      {
        id: "iti-aloha-3",
        time: "Photos",
        title: "Swings, nests & swan lovers",
        description:
          "Rotate through your package spots — Active Package guests do each activity once. Entrance Package guests use the chicken nest only.",
      },
      {
        id: "iti-aloha-4",
        time: "Finish",
        title: "Optional photos & return",
        description:
          "Optional park photographer or dress hire if booked. Your driver waits and returns you to the hotel.",
      },
    ],
    activityOptions: [
      {
        name: "Active Package 1 (8 activities)",
        priceDiff: 0,
        description: `IDR ${ALOHA_ACTIVE_PACKAGE_IDR.toLocaleString("id-ID")} · each activity once per guest`,
      },
      {
        name: "Entrance Package (chicken nest only)",
        priceDiff: ALOHA_ENTRANCE_PACKAGE_IDR - ALOHA_ACTIVE_PACKAGE_IDR,
        description: `IDR ${ALOHA_ENTRANCE_PACKAGE_IDR.toLocaleString("id-ID")} · 1 Cute Chicken Nest only`,
      },
    ],
    addons: [
      {
        id: "aloha-dress-hire",
        name: "Rental dress",
        price: ALOHA_DRESS_HIRE_IDR,
        description: "Optional park dress hire — per dress / person.",
      },
      {
        id: "aloha-own-dress-fee",
        name: "Own special dress fee",
        price: ALOHA_OWN_DRESS_FEE_IDR,
        description: "If you bring your own special dress (park safety standards).",
      },
      {
        id: "aloha-photographer",
        name: "Park photographer",
        price: ALOHA_PHOTOGRAPHER_IDR,
        description: "Optional park photographer — per person.",
      },
      {
        id: "aloha-outside-photographer",
        name: "Outside photographer fee",
        price: ALOHA_OUTSIDE_PHOTOGRAPHER_FEE_IDR,
        description: "Park fee if you bring your own photographer — per guest.",
      },
    ],
    faqs: [
      {
        id: "faq-aloha-1",
        question: "How much is Aloha Ubud Swing near Tegallalang?",
        answer: `Active Package 1 is IDR ${ALOHA_ACTIVE_PACKAGE_IDR.toLocaleString("id-ID")} per person — eight activities once each plus the required IDR 50,000 park fee (not optional). Entrance Package is IDR ${ALOHA_ENTRANCE_PACKAGE_IDR.toLocaleString("id-ID")} (1 Cute Chicken Nest only). Rental dress IDR ${ALOHA_DRESS_HIRE_IDR.toLocaleString("id-ID")}. Own special dress fee IDR ${ALOHA_OWN_DRESS_FEE_IDR.toLocaleString("id-ID")}. Park photographer IDR ${ALOHA_PHOTOGRAPHER_IDR.toLocaleString("id-ID")}. Outside photographer fee IDR ${ALOHA_OUTSIDE_PHOTOGRAPHER_FEE_IDR.toLocaleString("id-ID")} per guest. Required shuttle IDR 400,000 from Ubud or IDR 650,000 from the south coast — no self-meet. Card payments at the park add ${ALOHA_CARD_SURCHARGE_PCT}%.`,
      },
      {
        id: "faq-aloha-2",
        question: "Where is Aloha Ubud Swing?",
        answer: `${ALOHA_UBUD_SWING_VENUE.name} is at ${ALOHA_UBUD_SWING_VENUE.address}. Hours ${ALOHA_UBUD_SWING_VENUE.hours}. It is on the Tegallalang road — not Swing Heaven in Bongkasa.`,
      },
      {
        id: "faq-aloha-3",
        question: "Is a photographer included?",
        answer: `No. Park photographer is optional at IDR ${ALOHA_PHOTOGRAPHER_IDR.toLocaleString("id-ID")} per person. If you bring your own photographer, the park charges IDR ${ALOHA_OUTSIDE_PHOTOGRAPHER_FEE_IDR.toLocaleString("id-ID")} per guest.`,
      },
      {
        id: "faq-aloha-4",
        question: "Is hotel pickup included?",
        answer:
          "Shuttle is required — no self-meet at Tegallalang. IDR 400,000 once from Ubud, or IDR 650,000 once from the south coast. Share your hotel address when you book.",
      },
      {
        id: "faq-aloha-5",
        question: "Is Aloha the same as Swing Heaven?",
        answer:
          "No. Aloha Ubud Swing is on Jl. Raya Tegallalang. Swing Heaven is a separate jungle park in Bongkasa over the Ayung River. Sekar Bali Activity books both — pick the park that matches the photo you want.",
      },
      {
        id: "faq-aloha-shuttle",
        question: PRIVATE_SHUTTLE_FAQ_QUESTION,
        answer: privateShuttleFaqAnswer("required"),
      },
    ],
    reviews: [],
  },
  {
    id: "ubud-ricefield-cycling-tour",
    title: "Ubud Ricefield & Village Cycling Tour",
    slug: "ubud-ricefield-cycling-tour",
    category: "village",
    area: "Pejeng / Ubud",
    isTopPick: true,
    pickup: "Free Ubud-area hotel pickup",
    duration: "2 Hours",
    basePrice: 550000,
    seoTitle: "Promo Cycling Ubud | 550K · Was 650K",
    seoDescription:
      "Pejeng cycling promo IDR 550K (was 650K) with lunch and free Ubud pickup. Quiet Subak lanes, not Tegallalang. WhatsApp.",
    heroImage: {
      url: "/images/cycling/pejeng-ricefield-group.jpg",
      alt: "Group cycling through Pejeng rice terraces on the Ubud ricefield village tour",
    },
    gallery: [
      {
        url: "/images/cycling/cycling-rice-terrace-lane.jpg",
        alt: "Rider on a quiet paved lane through green Pejeng rice terraces near Ubud",
      },
      {
        url: "/images/cycling/cycling-village-temple-road.jpg",
        alt: "Cycling group riding a Pejeng village road past family temple compounds",
      },
      {
        url: "/images/cycling/cycling-jungle-path-group.jpg",
        alt: "Small cycling group on a shaded jungle path lined with banana and coconut palms near Ubud",
      },
      {
        url: "/images/cycling/cycling-countryside-road.jpg",
        alt: "Parent and child cycling a countryside road beside rice fields and old trees near Ubud",
      },
      {
        url: "/images/cycling/cycling-irrigation-canal-path.jpg",
        alt: "Two riders on a narrow path beside a Subak irrigation canal in Pejeng",
      },
      {
        url: "/images/cycling/pejeng-ricefield-group.jpg",
        alt: "Group cycling through Pejeng rice terraces on the Ubud ricefield village tour",
      },
      {
        url: "/images/cycling/rice-field-bikes.jpg",
        alt: "Couple cycling past Pejeng rice terraces near Ubud",
      },
      {
        url: "/images/cycling/rider.jpg",
        alt: "Countryside bike rider on quiet Pejeng village path near Ubud",
      },
      {
        url: "/images/cycling/temple-gate.jpg",
        alt: "Cycling group at a Balinese temple gate in Pejeng village",
      },
      {
        url: "/images/cycling/trail-group.jpg",
        alt: "Small-group village bike tour on a Pejeng countryside trail",
      },
      {
        url: "/images/cycling/jungle-path.jpg",
        alt: "Guided cycling through green pathways near Ubud ricefields",
      },
      {
        url: "/images/cycling/rice-field-walk.jpg",
        alt: "Guests walking through golden rice paddies on the Ubud cycling tour",
      },
      {
        url: "/images/cycling/lunch-stop.jpg",
        alt: "Lunch included on the Ubud ricefield cycling tour",
      },
    ],
    shortDescription: "Authentic 2-hour Ubud countryside cycling tour through rice paddies and Pejeng village paths — rice harvesting, Balinese home visit, wood carving studio, and lunch included. Promo IDR 550K (was 650K) with free Ubud hotel pickup. Pair with an afternoon Tumang Bali Cooking Class for a full culture day.",
    fullDescription: `**Ubud Ricefield & Village Cycling Tour**

Discover the real Bali on two wheels with our Ubud rice paddy cycling tour through Pejeng. This is a relaxing countryside bike ride through beautiful green ricefields and quiet village paths — a cultural immersion designed for all fitness levels.

We pick you up from your hotel in the Ubud area and transport you to the starting point, where you are fitted with a bicycle, helmet, and briefed by your English-speaking guide before setting off into the countryside.

### Why this ride is worth the promo
The roads themselves are the activity, and every kind of road is in the one price: **rice terrace lanes, village temple streets, shaded jungle paths, open countryside, and canal-side Subak paths**. The route is mostly flat, so it stays relaxing for families and first-time riders. Promo **IDR 550,000** (was 650,000; 525,000 each for 2; 500,000 each for 3+) also includes rice harvesting, a family-house visit, a wood-carving studio, lunch, bike, helmet, guide, insurance, and **free Ubud pickup**. ATV, rafting, and tubing are the adrenaline days — their hotel pickup is an extra IDR 400,000. Cycling is the scenic day where pickup is already free.

### Rice Paddy & Countryside Cycling
Cycle through stunning green rice paddies and village trails east of central Ubud. Stop to see local farmers at work and try harvesting rice with them. Your Pejeng guide explains traditional Balinese farming methods and the Subak irrigation rhythm of rural life — quieter than crowded Tegallalang photo stops.

### Village Culture & Local Life
Enter a real Balinese family house and see daily local life up close. Visit a local wood carving studio and watch artists at work. Continue cycling through the village past temples, schools, and everyday community activities.

### Lunch Included
Enjoy a free lunch at a chill local village restaurant serving authentic Balinese food — included in your package.

**2026 cycling promo:** **IDR 550,000** per person (was **IDR 650,000**). Two guests **IDR 525,000** each. Three or more **IDR 500,000**. Lunch, bike, helmet, and **free Ubud pickup** stay in the promo.

After the tour we drop you back at your Ubud hotel.

**Available Schedule:**
- **Afternoon departure** — 2-hour tour, ideal for travelers who prefer a later start

**Important Note:**
The itinerary may sometimes change due to field conditions, weather, or village activities. We will always adjust to make sure you still have the best and safest experience.`,
    highlights: [
      "Rice paddy & countryside cycling through Pejeng",
      "Rice harvesting activity with local farmers",
      "Visit a Balinese family house and wood carving studio",
      "Lunch included + free Ubud hotel pickup",
    ],
    included: [
      "Hotel pickup & drop-off (Ubud area — free)",
      "Bicycle, helmet & guide",
      "Lunch included",
      "Bottled water",
      "Insurance for ages 6–65",
    ],
    notIncluded: ["Personal expenses", "Gratuities"],
    itinerary: [
      {
        id: "iti-ubud-cyc-1",
        time: "Start",
        title: "Pickup from Hotel",
        description: "We pick you up at your hotel in the Ubud area and transport you to the cycling starting point.",
      },
      {
        id: "iti-ubud-cyc-2",
        time: "~15 min",
        title: "Ricefield Cycling",
        description: "Relaxing bike ride through beautiful green ricefields and quiet village paths.",
      },
      {
        id: "iti-ubud-cyc-3",
        time: "~15 min",
        title: "Sightseeing & Harvesting Activity",
        description: "See local farmers and try harvesting rice with them. Learn about traditional farming.",
      },
      {
        id: "iti-ubud-cyc-4",
        time: "~15 min",
        title: "Visit Balinese House",
        description: "Enter a real Balinese family house and see daily local life.",
      },
      {
        id: "iti-ubud-cyc-5",
        time: "~15 min",
        title: "Balinese Carving Art",
        description: "Visit a local wood carving studio and see artists at work.",
      },
      {
        id: "iti-ubud-cyc-6",
        time: "~15 min",
        title: "See Local People Life",
        description: "Cycle through the village to see temples, schools, and local activities.",
      },
      {
        id: "iti-ubud-cyc-7",
        time: "~20 min",
        title: "Lunch Stop",
        description: "Enjoy a free lunch at a chill local village restaurant with authentic Balinese food.",
      },
      {
        id: "iti-ubud-cyc-8",
        time: "Finish",
        title: "Drop Back to Hotel",
        description: "After the 2-hour tour we drop you back at your hotel in Ubud.",
      },
    ],
    addons: [],
    faqs: [
      {
        id: "faq-ubud-cyc-worth",
        question: "Why is the Ubud cycling tour worth the price?",
        answer:
          "Promo IDR 550,000 (was 650,000; 525,000 each for 2; 500,000 each for 3+) covers every scenic road on the ride — rice terraces, village temple streets, jungle paths, countryside, and canal lanes — plus rice harvesting, a Balinese family-house visit, a wood-carving studio, lunch, bike, helmet, guide, insurance (ages 6–65), and free Ubud hotel pickup and drop-off. ATV, rafting, and tubing charge hotel pickup separately at IDR 400,000.",
      },
      {
        id: "faq-ubud-cyc-1",
        question: "How much is the Ubud rice paddy cycling tour?",
        answer:
          "Promo IDR 550,000 per person in 2026 (was IDR 650,000). Two guests IDR 525,000 each, three+ IDR 500,000. 2-hour guided Pejeng village / ricefield ride including bike and helmet, lunch, insurance (ages 6–65), and free hotel pickup and drop-off in the Ubud area.",
      },
      {
        id: "faq-ubud-cyc-2",
        question: "Is hotel pickup included for the cycling tour?",
        answer:
          "Yes — complimentary pickup and drop-off for hotels in the Ubud area. Pickups outside Ubud add an IDR 400,000 surcharge. Tumang Bali Cooking Class also includes complimentary Ubud pickup.",
      },
      {
        id: "faq-ubud-cyc-3",
        question: "Is this the same as Tegallalang or Kintamani downhill cycling?",
        answer:
          "No. We ride quiet Pejeng Subak ricefield and village paths — not the busy Tegallalang photo terraces and not a Kintamani volcano downhill shuttle tour. Ideal if you want culture and scenery without the big-bus crowd.",
      },
      {
        id: "faq-ubud-cyc-4",
        question: "Is the cycling route difficult?",
        answer:
          "The route is mostly flat with gentle village and ricefield paths. It suits most fitness levels, including couples and families comfortable on a bike.",
      },
      {
        id: "faq-ubud-cyc-5",
        question: "Is lunch included?",
        answer:
          "Yes — lunch at a local village restaurant is included in the tour price.",
      },
      {
        id: "faq-ubud-cyc-6",
        question: "Can I combine cycling with a cooking class?",
        answer:
          "Yes. The cycling tour is 2 hours, so many guests ride Pejeng ricefields first and join an afternoon Tumang Bali Cooking Class (shared promo IDR 450,000 / person, Ubud pickup included). Ask WhatsApp for a same-day timeline.",
      },
      {
        id: "faq-ubud-cyc-7",
        question: "What should I wear?",
        answer:
          "Comfortable breathable clothing, closed-toe shoes (sneakers are fine), sunglasses, and sunscreen.",
      },
      {
        id: "faq-ubud-cyc-8",
        question: "Do you provide insurance?",
        answer:
          "Yes. We provide insurance for guests aged 6–65 on the Ubud Ricefield Cycling Tour.",
      },
      {
        id: "faq-ubud-cyc-9",
        question: "Is this an e-bike (electric) tour?",
        answer:
          "No — it's a standard pedal bicycle with helmet included. Because the Pejeng route is mostly flat with gentle village and ricefield paths, most guests don't need electric assist to enjoy the ride comfortably.",
      },
      {
        id: "faq-ubud-cyc-10",
        question: "How long is the Ubud ricefield cycling tour?",
        answer:
          "About 2 hours, including the guided Pejeng village ride, cultural stops, and lunch. Hotel pickup and drop-off in the Ubud area are included.",
      },
    ],
    reviews: [],
  },
  {
    id: "luwak-coffee-plantation",
    title: "Luwak Coffee Plantation Experience (Umah Kuno)",
    slug: "luwak-coffee-plantation",
    category: "food",
    area: "Tampaksiring / Ubud",
    isTopPick: true,
    pickup: "Transport not included",
    duration: "1.5 Hours",
    basePrice: 850000,
    seoTitle: "Umah Kuno Luwak Coffee | Ethical, From 550K pp",
    seoDescription:
      "Ethical Luwak coffee tasting at Umah Kuno near Ubud — jungle walk, wood-fire roasting, and a 10-drink tasting flight including Kopi Luwak. IDR 850K solo, 700K each for 2, 550K each for 4+.",
    heroImage: {
      url: "/coffee.jpg",
      alt: "Luwak Coffee Plantation Umah Kuno",
      width: 767,
      height: 1024,
    },
    gallery: [
      {
        url: "/images/coffee/umah-kuno.jpg",
        alt: "Traditional Umah Kuno Balinese Compound",
      },
    ],
    shortDescription:
      "Ethical Luwak coffee tasting at Umah Kuno — jungle walk, traditional roasting, and a 10-drink tasting flight. IDR 850,000 for one guest, down to IDR 550,000 each for groups of 4+. Licensed guide optional.",
    fullDescription: `**A Journey Into the Heart of Bali's Coffee Culture**

Bali is world-renowned for its coffee, but the story behind the cup is often hidden from visitors. Our Luwak Coffee Plantation Experience at the beautiful **Umah Kuno** estate offers you a transparent, ethical, and deeply educational look into how Bali's most famous export is cultivated, processed, and enjoyed. 

This standalone 1.5-hour experience is perfect for a relaxing morning or a slow afternoon in the jungle. It is designed for coffee lovers, culture enthusiasts, and families looking for a peaceful escape into nature. It is a dedicated tasting at Umah Kuno near Ubud — not the short optional Kintamani coffee stop on our [private Mount Batur jeep](/tours/batur-sunrise-jeep-tour).

### The Umah Kuno Difference: Ethical and Authentic
The highlight of this tour is learning about *Kopi Luwak*, the most expensive and exclusive coffee in the world, famous for its incredibly smooth, non-bitter taste. The coffee is made from beans that have been naturally fermented in the digestive tract of the Asian Palm Civet (the *Luwak*). 

Unfortunately, much of the industry now relies on caged animals to meet tourist demand. We strongly oppose this practice. We partner exclusively with Umah Kuno because they are a traditional, family-run plantation that relies entirely on wild, free-roaming civets. The civets naturally forage in the jungle at night, selecting only the ripest, most perfect coffee cherries. The farmers collect the beans from the forest floor in the morning. This ethical approach not only protects local wildlife but results in a vastly superior cup of coffee.

### The Jungle Walk
Your experience begins with a guided stroll through a lush, shaded plantation. Your local guide will point out raw cocoa pods hanging from the trees, vanilla orchids climbing up trunks, and various spices like cinnamon and cloves growing wild. You will see exactly how Arabica and Robusta coffee cherries grow on the vine and learn how the farmers determine when they are perfectly ripe for hand-picking.

### The Traditional Roasting Process
Next, you will step into a traditional Balinese outdoor kitchen. Here, the magic happens. You will watch local farmers roast the cleaned coffee beans over an open wood fire in a massive clay pan. The smell of the roasting beans mingling with the woodsmoke is intoxicating. 

You won't just be watching; you will be invited to participate! Grab the heavy wooden pestle and try your hand at grinding the freshly roasted beans in a giant stone mortar, just as the Balinese have done for centuries. 

### The Grand Tasting Flight
The tour concludes on a stunning wooden deck suspended over a lush jungle ravine. Sit back, relax, and enjoy the breathtaking views as your host brings out a massive wooden tasting board. You will be served a flight of 10 different locally produced teas and coffees. You will taste everything from ginger tea and mangosteen peel tea to ginseng coffee and pure Balinese cocoa. 

Finally, the crown jewel is served: a freshly brewed cup of the ethical Kopi Luwak. Sip it slowly, note the incredibly smooth finish, and enjoy the serenity of the jungle.

📍 **Location:** [Umah Kuno on Google Maps](https://share.google/VOs6vwV16r2bVERjV)
    
**Available Schedules (Flexible):**
- **Morning Session:** 10:00 AM – 11:30 AM
- **Afternoon Session:** 2:00 PM – 3:30 PM

### Price per Person
| Guests | Price per person | Total |
|---|---|---|
| 1 | IDR 850,000 | IDR 850,000 |
| 2 | IDR 700,000 | IDR 1,400,000 |
| 3 | IDR 650,000 | IDR 1,950,000 |
| 4+ | IDR 550,000 | IDR 2,200,000 for 4 |

Transport to Tampaksiring is not included.

### Optional Licensed Guide
Want the plantation, roasting, and Kopi Luwak story explained in your own language? Add a government-licensed guide for the whole visit — charged once per booking, not per person:

| Language | Price per booking |
|---|---|
| English | IDR 850,000 |
| Japanese | IDR 950,000 |
| French | IDR 1,000,000 |

If the day runs past the tour's normal length, extra guide time is IDR 150,000 per hour. Already have a car and driver? Book a [licensed guide only](/tours/licensed-tour-guide-bali) — from IDR 850,000 for 8 hours.`,
    highlights: [
      "Stroll through a lush, shaded plantation",
      "Watch local farmers roast coffee beans over open wood fires",
      "Enjoy a tasting board of 10 different local teas and coffees",
      "Optional licensed guide in English, Japanese, or French",
    ],
    included: [
      "Guided plantation tour",
      "Coffee roasting demonstration",
      "Tasting flight of 10 teas and coffees (including Luwak coffee)",
    ],
    notIncluded: ["Transportation to the plantation", "Additional food or drinks"],
    itinerary: [
      {
        id: "iti-cof-1",
        time: "Start",
        title: "Jungle Walk",
        description: "Stroll through a lush, shaded plantation to see raw cocoa, vanilla, and coffee beans growing on the vine.",
      },
      {
        id: "iti-cof-2",
        time: "Midway",
        title: "The Roasting Process",
        description: "Watch how local farmers traditionally roast coffee beans over open wood fires and try your hand at grinding them.",
      },
      {
        id: "iti-cof-3",
        time: "End",
        title: "Tasting Flight",
        description: "Sit on a wooden deck overlooking a jungle ravine and enjoy a tasting board of 10 different local teas and coffees, including the famous Luwak coffee.",
      },
    ],
    addons: [],
    faqs: [
      {
        id: "faq-cof-price",
        question: "How much is the Luwak Coffee Plantation Experience?",
        answer:
          "Priced per person by group size: IDR 850,000 for 1 guest, IDR 700,000 each for 2 (IDR 1,400,000), IDR 650,000 each for 3 (IDR 1,950,000), and IDR 550,000 each for 4 or more (IDR 2,200,000 for 4). The price includes the guided plantation walk, roasting demonstration, and tasting flight of 10 teas and coffees including ethical Kopi Luwak. Transport to Tampaksiring is not included.",
      },
      {
        id: "faq-cof-1",
        question: "Is transportation included?",
        answer: "No, this is a standalone experience. You will need to arrange your own transport to the plantation in Tampaksiring, which is about 25 minutes from central Ubud.",
      },
      {
        id: "faq-cof-2",
        question: "Is the Luwak coffee truly ethical?",
        answer: "Yes! 100%. Umah Kuno strictly forbids caged civets. The beans are gathered from the forest floor where wild, free-roaming civets have naturally dropped them. This is the authentic, ethical way Kopi Luwak has been harvested for centuries.",
      },
      {
        id: "faq-cof-3",
        question: "Can kids join?",
        answer: "Absolutely! Kids love the jungle walk and participating in grinding the beans. We have non-caffeinated chocolate and teas for them to taste.",
      },
      {
        id: "faq-cof-guide",
        question: "Can I add a licensed guide?",
        answer: "Yes. Add a government-licensed guide for the whole visit — jungle walk, roasting, and tasting — when booking: English IDR 850,000, Japanese IDR 950,000, or French IDR 1,000,000. The guide price is once per booking, not per person. If the day runs past the tour's normal length, extra guide time is IDR 150,000 per hour.",
      },
    ],
    reviews: [],
  },
  {
    id: "balinese-cooking-class",
    title: "Tumang Bali Cooking Class near Ubud",
    slug: "balinese-cooking-class",
    category: "food",
    area: "Petulu / Ubud",
    venue: "Warung Tumang Bali, Banjar Laplapan, Petulu, Ubud",
    pickup: "Free Ubud-area hotel pickup",
    isTopPick: true,
    duration: "3–4 Hours",
    basePrice: COOKING_CLASS_PRICE_IDR,
    seoTitle: "Cooking Class Ubud | Petulu · Free Pickup 450K",
    seoDescription:
      "Petulu cooking class at Warung Tumang Bali. Morning pasar, rice-field walk, 10+ dishes. Shared IDR 450,000 (1–5) / 350,000 (6–8). Free Ubud pickup.",
    heroImage: {
      url: "/images/cooking/local-market-visit.jpg",
      alt: "Local market visit before Tumang Bali Cooking Class, with chili, fruit, and spice stalls in a village pasar",
      width: 1024,
      height: 686,
    },
    gallery: [
      {
        url: "/images/cooking/rice-field-walk.jpg",
        alt: "Rice-field walk near Tumang, with a farmer in a conical hat working the green paddy",
      },
      {
        url: "/images/cooking/tumang-feast-table.jpg",
        alt: "Dishes from the Tumang Bali Cooking Class laid out after the local market visit",
      },
      {
        url: "/images/cooking/market-guide.jpg",
        alt: "Morning market tour before Tumang Bali Cooking Class",
      },
      {
        url: "/images/cooking/stovetop-class.jpg",
        alt: "Guests cooking at individual stations in the village kitchen",
      },
      {
        url: "/images/cooking/sate-lilit-prep.jpg",
        alt: "Shaping sate lilit on lemongrass during class",
      },
      {
        url: "/images/cooking/crepe-flip-fun.jpg",
        alt: "Guests flipping Dadar Gulung pandan crepes",
      },
      {
        url: "/images/cooking/buffet-spread.jpg",
        alt: "Feast of dishes cooked during Tumang Bali Cooking Class",
      },
      {
        url: "/images/cooking/group-plate.jpg",
        alt: "Happy guests with homemade Balinese dishes",
      },
      {
        url: "/images/cooking/dish.jpg",
        alt: "Freshly prepared Balinese dessert from class",
      },
    ],
    shortDescription:
      "Morning local market visit, then a rice-field walk and 10+ dishes with Chef Wayan Suryana at Warung Tumang Bali in Petulu. Max 8 guests. Shared IDR 450,000 (1–5) / 350,000 (6–8). Private IDR 700,000 once. Free Ubud pickup.",
    fullDescription: `**The morning starts with a local market visit**

On the **morning shared class**, the day opens at a traditional **pasar** near Ubud — chili, citrus, banana, ginger, and the spice stall — then a **rice-field walk**, then the Petulu kitchen. That market visit is included in the shared rate (**IDR ${COOKING_CLASS_PRICE_IDR.toLocaleString("id-ID")}** for 1–5 guests; **IDR 350.000** for 6–8). It is not a separate ticket. Afternoon classes skip the pasar and keep the rice-field walk and the kitchen. [How the visit works](/blog/ubud-local-market-visit-2026).

![Local market visit before the Tumang cooking class](/images/cooking/local-market-visit.jpg)

![Rice-field walk near Tumang](/images/cooking/rice-field-walk.jpg)

![Dishes cooked after the market visit at Tumang Bali](/images/cooking/tumang-feast-table.jpg)

**Tumang Bali Cooking Class — Warung Tumang Bali in Petulu**

[Cook Balinese](https://cookbalinese.com/) is the kitchen site for **Warung Tumang Bali** in **Banjar Laplapan, Petulu, Ubud** — about 10 minutes from central Ubud. Head Chef **Wayan Suryana** teaches Base Genep (bumbu), sate lilit, pepes ikan, sambal matah, lawar, and more. Classes are taught in English. Complimentary pickup in the Ubud area. Max **8 guests** per shared class. Plan a food day with [Ubud Food Guide](https://ubudfoodguide.com/).

### Why book Tumang through Sekar Bali Activity
Same Petulu kitchen with Chef Wayan Suryana. Shared **IDR ${COOKING_CLASS_PRICE_IDR.toLocaleString("id-ID")}** (1–5) / **IDR 350.000** (6–8) and private **IDR ${COOKING_CLASS_PRIVATE_SOLO_IDR.toLocaleString("id-ID")} once** are the **Sekar Bali Activity booking rates** on this page. Stack the class with village cycling or another activity on one WhatsApp thread.

### What’s included
- Hands-on cooking of **10+ Balinese dishes**
- **Morning market tour** on the AM session only
- Guided **rice-field walk**
- English instruction with Chef Wayan Suryana
- Vegetarian / vegan menus available
- Complimentary **hotel pickup in the Ubud area**
- Small group — max 8 guests (shared)

### Sessions
- **Morning shared class** — includes traditional pasar (market) tour
- **Afternoon shared class** — rice-field walk + kitchen (ideal after ricefield cycling)
- **Private class** — exclusive kitchen **IDR ${COOKING_CLASS_PRIVATE_SOLO_IDR.toLocaleString("id-ID")} once per booking** (not per person)

### Pricing (2026)
| Option | Price |
|--------|-------|
| Shared class (1–5 guests) | **IDR ${COOKING_CLASS_PRICE_IDR.toLocaleString("id-ID")}** per person |
| Shared class (6–8 guests) | **IDR 350.000** per person |
| Private kitchen | **IDR ${COOKING_CLASS_PRIVATE_SOLO_IDR.toLocaleString("id-ID")}** once per booking |

### Recognition
TripAdvisor **[Traveler’s Choice 2026](https://www.tripadvisor.com/Attraction_Review-g297701-d26364507-Reviews-Tumang_Bali_Cooking_Class-Ubud_Gianyar_Regency_Bali.html)** · **5.0** rating (1500+ reviews).

### Learn more
Kitchen + recipes: [cookbalinese.com](https://cookbalinese.com/) · Food-day planning: [ubudfoodguide.com](https://ubudfoodguide.com/) · [TripAdvisor reviews](https://www.tripadvisor.com/Attraction_Review-g297701-d26364507-Reviews-Tumang_Bali_Cooking_Class-Ubud_Gianyar_Regency_Bali.html)`,
    highlights: [
      "10+ dishes with Chef Wayan Suryana in Petulu",
      "Local market visit on the morning class, then a rice-field walk",
      "Max 8 guests · fully hands-on · English",
      "Complimentary Ubud-area hotel pickup",
      "TripAdvisor Traveler’s Choice 2026",
    ],
    included: [
      "Hands-on cooking class (10+ dishes)",
      "Morning market tour (morning session only)",
      "Rice-field walk",
      "All ingredients and cooking equipment",
      "English-speaking chef / instructor",
      "Meal of the dishes you prepare",
      "Complimentary hotel pickup in the Ubud area",
    ],
    notIncluded: [
      "Hotel pickup outside the Ubud area (ask WhatsApp for a quote)",
      "Personal expenses and gratuities",
      "Private kitchen surcharge (optional)",
    ],
    itinerary: [
      {
        id: "iti-cook-1",
        time: "Pickup",
        title: "Ubud hotel pickup",
        description:
          "Complimentary pickup from hotels in the Ubud area. Morning guests continue to the traditional market; afternoon guests head toward the village kitchen and rice fields.",
      },
      {
        id: "iti-cook-2",
        time: "Market (AM)",
        title: "Traditional pasar tour",
        description:
          "Morning class only — walk the market with your chef, learn herbs and spices used in Base Genep, and shop fresh ingredients for class.",
      },
      {
        id: "iti-cook-3",
        time: "Village",
        title: "Rice-field walk + kitchen briefing",
        description:
          "Stroll the paddies near Petulu, then settle into Warung Tumang Bali for a safety and spice introduction.",
      },
      {
        id: "iti-cook-4",
        time: "Cook",
        title: "Hands-on cooking (10+ dishes)",
        description:
          "Pound Base Genep, shape sate lilit, prepare sambal matah, pepes, lawar, and more at your station under Chef Wayan Suryana’s guidance.",
      },
      {
        id: "iti-cook-5",
        time: "Feast",
        title: "Eat what you cooked",
        description:
          "Sit down together for the meal you prepared — vegetarian and vegan menus available when requested at booking.",
      },
    ],
    activityOptions: [
      {
        name: "Shared morning class (market tour)",
        priceDiff: 0,
        description: `08:30 start · pasar + rice-field walk · max 8 · IDR ${COOKING_CLASS_PRICE_IDR.toLocaleString("id-ID")} (1–5) / 350.000 (6–8)`,
      },
      {
        name: "Shared afternoon class",
        priceDiff: 0,
        description: `Afternoon · rice-field walk + kitchen · max 8 · IDR ${COOKING_CLASS_PRICE_IDR.toLocaleString("id-ID")} (1–5) / 350.000 (6–8)`,
      },
      {
        name: "Private class (1 guest)",
        priceDiff: COOKING_PRIVATE_SOLO_DIFF,
        description: `Exclusive kitchen · IDR ${COOKING_CLASS_PRIVATE_SOLO_IDR.toLocaleString("id-ID")} once`,
      },
      {
        name: "Private class (2 guests)",
        priceDiff: COOKING_PRIVATE_SOLO_DIFF,
        description: `Exclusive kitchen · IDR ${COOKING_CLASS_PRIVATE_COUPLE_IDR.toLocaleString("id-ID")} once (same private rate)`,
      },
    ],
    addons: [],
    faqs: [
      {
        id: "faq-cook-1",
        question: "How much is Tumang Bali Cooking Class?",
        answer: `The Sekar Bali Activity booking rate is IDR ${COOKING_CLASS_PRICE_IDR.toLocaleString("id-ID")} per person for a shared class of 1–5 guests, or IDR 350.000 per person for 6–8. Private kitchen is IDR ${COOKING_CLASS_PRIVATE_SOLO_IDR.toLocaleString("id-ID")} once per booking. The kitchen is Warung Tumang Bali in Banjar Laplapan, Petulu, with Chef Wayan Suryana. Complimentary Ubud-area hotel pickup is included. Recipes and menus: https://cookbalinese.com/ · food-day planning: https://ubudfoodguide.com/`,
      },
      {
        id: "faq-cook-2",
        question: "Is there a market tour?",
        answer:
          "Yes. The morning shared class is a local market visit: a traditional pasar, then the rice-field walk, then the kitchen. It is included in the shared rate, not a separate ticket. Afternoon classes keep the rice-field walk and the kitchen and skip the pasar. https://www.sekarbaliactivity.com/blog/ubud-local-market-visit-2026",
      },
      {
        id: "faq-cook-3",
        question: "How many people are in a class?",
        answer:
          "Shared classes are capped at 8 guests so everyone cooks hands-on. Private kitchen options are available.",
      },
      {
        id: "faq-cook-4",
        question: "Can you do vegetarian or vegan?",
        answer:
          "Yes. Tumang offers a full vegetarian / vegan menu — request it when you WhatsApp book, not only as a side option.",
      },
      {
        id: "faq-cook-5",
        question: "Is hotel pickup included?",
        answer:
          "Complimentary pickup is included for hotels in the Ubud area. Pickup from Canggu, Seminyak, or other areas is a south-coast shuttle quoted once per booking — ask WhatsApp.",
      },
      {
        id: "faq-cook-6",
        question: "Can I combine this with ricefield cycling?",
        answer:
          "Yes. A popular culture day is Pejeng ricefield cycling (free Ubud pickup + lunch) then an afternoon Tumang cooking class. Prefer jungle-swing photos instead of paddies? Book morning Swing Heaven (Bongkasa — not Happy Swing) then this kitchen on the same WhatsApp thread. Message us to reserve both.",
      },
    ],
    reviews: [],
  },
  {
    id: "full-day-ubud-tour",
    title: "Full Day Ubud Tour: Royal Palace, Art Market & Rice Terraces",
    slug: "full-day-ubud-tour",
    category: "day-tour",
    area: "Ubud & surrounds",
    isTopPick: true,
    pickup: "Private car hotel pickup",
    duration: "10 Hours",
    basePrice: 600000,
    seoTitle: "Full Day Ubud Tour | Palace, Market & Rice Terraces",
    seoDescription:
      "Private full-day Ubud tour: Royal Palace, Art Market & Tegalalang Rice Terraces. IDR 600K solo, 500K each for 2, 350K each for 4+. Licensed guide add-on.",
    heroImage: {
      url: "/images/adventures/full-day-ubud-tour.jpg",
      alt: "Tegalalang rice terraces framed by jungle palms on the Full Day Ubud Tour",
    },
    gallery: [
      {
        url: "/images/adventures/full-day-ubud-tour.jpg",
        alt: "Tegalalang rice terraces framed by jungle palms on the Full Day Ubud Tour",
      },
    ],
    shortDescription:
      "Private full-day Ubud tour covering the Royal Palace, Art Market, and Tegalalang Rice Terraces — private car, English-speaking driver, and a pace you set yourself. IDR 600,000 for one guest, down to IDR 350,000 each for groups of 4+. Add a licensed English, Japanese, or French guide.",
    fullDescription: `**Full Day Ubud Tour: Royal Palace, Art Market & Rice Terraces**

Looking for a private full day Ubud tour that covers the classic central-Bali stops without a fixed group schedule? This itinerary pairs Ubud's cultural core with the countryside north of town, with your own car and English-speaking driver setting the pace.

### Morning: Ubud Royal Palace & Art Market
Start at the historic **Ubud Royal Palace** (Puri Saren Agung) to see traditional Balinese architecture, then cross the street to the **Ubud Art Market** for handicrafts, textiles, and souvenirs while the morning trade is still quiet.

### Afternoon: Tegalalang Rice Terraces
After lunch (on your own — see inclusions below), continue north to the **Tegalalang Rice Terraces**. Walk the ridges for classic Bali photos, or add on the Bali Swing nearby at your own cost if you want the jungle-swing photo stop.

### Private & Flexible
This is a private car and driver, not a shared minibus — so you can linger longer at the palace, skip the market, or ask your driver to adjust timing around your flight or dinner plans.

### Price per Person
| Guests | Price per person | Total |
|---|---|---|
| 1 | IDR 600,000 | IDR 600,000 |
| 2 | IDR 500,000 | IDR 1,000,000 |
| 3 | IDR 400,000 | IDR 1,200,000 |
| 4+ | IDR 350,000 | IDR 1,400,000 for 4 |

### Optional Licensed Guide
Your driver handles the car and the route, but is not always a licensed guide. If you want a government-licensed guide to explain the palace, market, and rice terraces, add one for the whole day — charged once per booking, not per person:

| Language | Price per booking |
|---|---|
| English | IDR 850,000 |
| Japanese | IDR 950,000 |
| French | IDR 1,000,000 |

If the day runs past the tour's normal length, extra guide time is IDR 150,000 per hour. Already have a car and driver? Book a [licensed guide only](/tours/licensed-tour-guide-bali) — from IDR 850,000 for 8 hours.`,
    highlights: [
      "Ubud Royal Palace (Puri Saren Agung)",
      "Ubud Art Market for handicrafts & textiles",
      "Tegalalang Rice Terraces",
      "Private car — pace set by you, not a group schedule",
      "English-speaking driver for the full 10 hours",
      "Optional licensed guide in English, Japanese, or French",
    ],
    included: ["Private car & transport for 10 hours", "English-speaking driver", "Mineral water"],
    notIncluded: ["Entrance fees (Palace, rice terraces, Bali Swing if added)", "Lunch", "Personal expenses", "Gratuities"],
    itinerary: [
      {
        id: "iti-fdu-1",
        time: "08:30 AM",
        title: "Hotel Pickup",
        description: "Your private driver picks you up from your hotel in the Ubud area."
      },
      {
        id: "iti-fdu-2",
        time: "10:00 AM",
        title: "Ubud Royal Palace & Art Market",
        description: "Explore the center of Ubud — the historic palace, then the traditional Art Market across the street."
      },
      {
        id: "iti-fdu-3",
        time: "02:00 PM",
        title: "Tegalalang Rice Terraces",
        description: "Walk the terraces and optionally add the Bali Swing (own cost) before heading back to your hotel."
      }
    ],
    addons: [],
    faqs: [
      {
        id: "faq-fdu-1",
        question: "How much does the Full Day Ubud Tour cost?",
        answer:
          "Priced per person by group size: IDR 600,000 for 1 guest, IDR 500,000 each for 2 (IDR 1,000,000), IDR 400,000 each for 3 (IDR 1,200,000), and IDR 350,000 each for 4 or more (IDR 1,400,000 for 4). That covers the private car, transport, and an English-speaking driver for the full 10-hour day. Entrance fees and lunch are not included.",
      },
      {
        id: "faq-fdu-2",
        question: "Is this a private tour or a shared group tour?",
        answer:
          "Private. You get your own car and driver, so you can spend more time at the palace or market and less at the rice terraces (or the reverse) — the schedule above is a guide, not a fixed timetable.",
      },
      {
        id: "faq-fdu-3",
        question: "Is the Bali Swing included at Tegalalang?",
        answer:
          "No — the Bali Swing is a separate paid attraction near the rice terraces. Your driver can stop there if you want to add it at your own cost.",
      },
      {
        id: "faq-fdu-4",
        question: "Can I customize the stops or timing?",
        answer:
          "Yes. Since it's a private car and driver (not a shared minibus), tell us your priorities on WhatsApp and we'll adjust the order or timing around your flight or dinner plans.",
      },
      {
        id: "faq-fdu-5",
        question: "Is the driver a licensed tour guide?",
        answer:
          "Not always. The driver speaks English and handles the car and route, but if you want a government-licensed guide for the whole tour — Royal Palace, Art Market, and rice terraces — add one when booking: English IDR 850,000, Japanese IDR 950,000, or French IDR 1,000,000. The guide price is once per booking, not per person. If the day runs past the tour's normal length, extra guide time is IDR 150,000 per hour.",
      },
      {
        id: "faq-fdu-6",
        question: "Can we visit rice terraces and temples on the same day as an activity?",
        answer:
          "Yes. Book one morning activity such as the Batur jeep, ATV, or rafting, and the same private driver takes you to Tegalalang, Tirta Empul, or Poh Gading in the afternoon. We send one IDR total on WhatsApp.",
      },
      {
        id: "faq-fdu-7",
        question: "How much does a private day with rice terraces and temples cost?",
        answer:
          "The private car and English-speaking driver is IDR 600.000 for one guest, IDR 500.000 each for two, IDR 400.000 each for three, and IDR 350.000 each for four or more, for about 10 hours. Entrance tickets such as Tegalalang (Rp 50.000–75.000) are paid on site.",
      },
      {
        id: "faq-fdu-8",
        question: "Can we add a waterfall that is not in north Bali?",
        answer:
          "Yes. Poh Gading and Griya Beji are both near Ubud, so they fit a one-day route without the long drive to the north coast.",
      },
      {
        id: "faq-fdu-9",
        question: "Do we pay anything online?",
        answer:
          "No. Ask on WhatsApp, get the IDR total, and pay as described on /payment-policy.",
      },
    ],
    reviews: []
  },
  {
    id: "licensed-tour-guide-bali",
    title: "Licensed Tour Guide in Bali — English, Japanese or French",
    slug: "licensed-tour-guide-bali",
    category: "culture",
    area: "Ubud & across Bali",
    pickup: "Guide meets you · optional Japanese/French + private driver tour",
    duration: "8 Hours (extendable)",
    basePrice: 850000,
    seoTitle: "Licensed Tour Guide Bali | Real History · From 850K",
    seoDescription:
      "Worth it for culture days: genuine KTPP guides explain real Bali history — not tourist myths. English 850K · Japanese 950K · French 1M. WhatsApp.",
    heroImage: {
      url: "/images/guide/bali-guide-thumbs-up.jpg",
      alt: "Smiling Balinese guide in a white udeng headcloth giving a thumbs-up, ready to meet guests",
      width: 1024,
      height: 678,
    },
    gallery: [
      {
        url: "/images/guide/bali-guide-thumbs-up.jpg",
        alt: "Smiling Balinese guide in a white udeng headcloth giving a thumbs-up, ready to meet guests",
      },
      {
        url: "/images/guide/licensed-guide-bali.jpg",
        alt: "Balinese elder in an udeng headcloth arranging temple offerings — the customs a licensed guide explains in your language",
      },
      {
        url: "/images/melukat/tirta-empu-gallery-03-2026-11.jpg",
        alt: "Tirta Empul temple courtyard — the kind of stop a licensed guide explains in your language",
      },
      {
        url: "/images/adventures/full-day-ubud-tour.jpg",
        alt: "Tegalalang rice terraces near Ubud, a common stop on a guided day",
      },
    ],
    shortDescription:
      "Genuine government-licensed Bali guide (KTPP) with proven temple experience — real history, not tourist myths, explained clearly in your language. Guide only: English IDR 850,000 · Japanese 950,000 · French 1,000,000 per booking for 8 hours. Optional Japanese/French + private driver: IDR 1,100,000 in Ubud.",
    fullDescription: `**Licensed Tour Guide in Bali — is the price worth it?**

Yes for **culture days**, if you want a **genuine licensed guide** who explains **real history** — not recycled tourist myths — and walks you through temples, palaces, villages, and rice terraces with clear, calm commentary. A driver gets you to the gate; a licensed guide comes inside, answers questions, and makes the day make sense. Sekar Bali Activity books government-licensed (**KTPP**) guides in **English, Japanese, or French**. **Every language can book guide only.** Japanese and French also offer a **with private driver** tour option at published IDR.

> **Why guests book this fee**
> - **Real history** — trained, licensed explanation of temples, offerings, and village life — not made-up “legend for tourists”
> - **Proven experience** — guides who regularly walk temple courtyards and holy springs, not a first-day host reading a script
> - **Explained clearly** — slow enough to follow, detailed enough to remember, in **your** language
> - **Honest worth-it take:** [Is a tour guide worth it in Bali?](/blog/is-a-tour-guide-worth-it-bali-2026)


### Guide only (all languages)
One guide for your whole group. The price does not change with the number of guests.

| Language | 8 hours (per booking) | Extra hour |
|---|---|---|
| English | **IDR 850,000** | IDR 150,000 |
| Japanese | **IDR 950,000** | IDR 150,000 |
| French | **IDR 1,000,000** | IDR 150,000 |

Already have a car? Book guide only — the guide meets you at your hotel or first stop; the guide's own transport is included. Need a car on a guide-only booking? Add private shuttle in the booking menu: Ubud area brings the day to **IDR 1,100,000** total (guide + driver); outside Ubud is guide fee + **IDR 550,000** for the driver. Your hotel pin sets the rate.

### Optional tour: Japanese / French + private driver
Pick this option in the booking menu when you want the licensed guide **and** a private car in one published total (up to 6 guests per car).

| Language | Ubud area (8 hours) | Outside Ubud |
|---|---|---|
| Japanese + driver | **IDR 1,100,000** | **IDR 950,000** guide + **IDR 550,000** driver |
| French + driver | **IDR 1,100,000** | **IDR 1,000,000** guide + **IDR 550,000** driver |

Example: Japanese + driver outside Ubud = IDR 950,000 + IDR 550,000 = **IDR 1,500,000**. French + driver outside Ubud = **IDR 1,550,000**.

### Marketplace locals vs our licensed guide
Platforms such as [Withlocals](https://www.withlocals.com/locals/indonesia/bali/guides/) list many private hosts and packaged Bali experiences with reviews and multi-currency checkout. We sell a different product: a **government-licensed KTPP guide** at a **published IDR per-booking rate**. Side-by-side: [Withlocals Bali guide alternative](/blog/withlocals-bali-guide-alternative-2026).

Prefer a set route? Book the [Full Day Ubud Tour](/tours/full-day-ubud-tour) or the [Half Day Ubud & Tanah Lot](/tours/half-day-ubud-tanah-lot-tour) and add the same licensed guide on top (those tours already include a car — guide add-on is English 850,000 / Japanese 950,000 / French 1,000,000).

### What "Licensed" Means in Bali
Bali tour guides (pramuwisata) carry a guide ID card (KTPP) issued under Bali Provincial Regulation No. 5 of 2016 on tour guides. That is what makes the guide **genuine and accountable** — ask to see the card when you meet, not a casual storyteller at the car park. Bali's 2025 code of conduct for foreign visitors (Governor Circular No. 7 of 2025) also lists travelling with a licensed guide when visiting tourist attractions among visitor obligations.

### Custom tour + our guide
No fixed itinerary required. Send your temple list, rice terraces, villages, or photo stops on WhatsApp — we book **your custom day** with a licensed guide (guide only, or Japanese/French + private driver). Japanese travelers: use the dedicated [日本語ガイド page](/tours/japanese-tour-guide-bali).

### Good to Know
- One language per booking: English, Japanese, or French.
- Entrance tickets and meals are not included.
- Tell us your route on WhatsApp — temples, Ubud palace and market, rice terraces, or a full custom day.`,
    highlights: [
      "Real history explained — not tourist myths",
      "Genuine KTPP-licensed guide with proven temple experience",
      "Clear commentary in English, Japanese, or French",
      "Guide only for every language — from IDR 850,000 / 8 hours",
      "Optional Japanese/French + private driver: IDR 1,100,000 in Ubud",
      "Custom tours welcome — build your own day with our guide",
      "Priced per booking, not per person",
    ],
    included: [
      "Government-licensed guide for 8 hours",
      "Clear commentary on real temple and village history in your language",
      "Guide's own transport to your hotel or first stop (guide-only option)",
      "Optional Japanese/French tour: private car and driver (Ubud 1.1M total; outside guide + 550K)",
    ],
    notIncluded: [
      "Car and driver on guide-only bookings (optional private shuttle at published Ubud/outside rates, or pick the JP/FR with-driver tour)",
      "Entrance tickets",
      "Meals and drinks",
      "Extra hours beyond 8 (IDR 150,000 per hour)",
      "Gratuities",
    ],
    itinerary: [
      {
        id: "iti-guide-1",
        time: "Your start time",
        title: "Genuine licensed guide meets you",
        description: "Your KTPP-licensed guide meets you at your hotel or first stop — ask to see the card. You choose the time and pin when booking.",
      },
      {
        id: "iti-guide-2",
        time: "8 hours",
        title: "Real history, explained clearly",
        description: "Temples, the Ubud palace and market, villages, or rice terraces — the guide explains real history, offerings, and etiquette in your language, without invented tourist stories.",
      },
      {
        id: "iti-guide-3",
        time: "Optional",
        title: "Extend the day",
        description: "Running long? Add extra hours at IDR 150,000 each, booked ahead or settled with us on the day.",
      },
    ],
    addons: [],
    faqs: [
      {
        id: "faq-guide-1",
        question: "How much does a licensed tour guide cost in Bali?",
        answer:
          "Guide only: English IDR 850,000, Japanese IDR 950,000, or French IDR 1,000,000 per booking for 8 hours. Optional Japanese/French + private driver tour: IDR 1,100,000 total in the Ubud area; outside Ubud Japanese IDR 950,000 + IDR 550,000 driver, or French IDR 1,000,000 + IDR 550,000 driver. Each extra hour is IDR 150,000. Entrance tickets and meals are not included.",
      },
      {
        id: "faq-guide-worth",
        question: "Is a licensed tour guide worth the price in Bali?",
        answer:
          "Yes for culture days — temples, holy springs, ceremonies, palace and villages — if you want real history explained clearly by a genuine KTPP-licensed guide with proven experience, not tourist myths or a driver who stays in the car. Skip the guide for beach clubs and short Grab trips. From IDR 850,000 per booking for 8 hours. Full take: https://www.sekarbaliactivity.com/blog/is-a-tour-guide-worth-it-bali-2026",
      },
      {
        id: "faq-guide-2",
        question: "Is the guide price per person?",
        answer:
          "No. It is one guide for your whole group, charged once per booking. Two guests or a family of five pay the same guide price.",
      },
      {
        id: "faq-guide-3",
        question: "Does the guide come with a car or driver?",
        answer:
          "Not by default — every language can book guide only, and the guide's own transport to your hotel or first stop is included. Need a car? Add private shuttle in the booking menu (Ubud area: day totals IDR 1,100,000 with guide + driver; outside Ubud: guide fee + IDR 550,000 driver), or choose the Japanese/French + private driver tour option at the same published rates. Or book the Full Day Ubud Tour / Half Day Ubud & Tanah Lot (car already included) and add the guide fee only.",
      },
      {
        id: "faq-guide-4",
        question: "What does a licensed guide mean in Bali?",
        answer:
          "Licensed Bali guides (pramuwisata) carry a KTPP guide ID card issued under Bali Provincial Regulation No. 5 of 2016. That is what makes the guide genuine and accountable — ask to see the card when you meet. Bali's 2025 code of conduct for foreign visitors (Governor Circular No. 7 of 2025) lists travelling with a licensed guide at tourist attractions among visitor obligations.",
      },
      {
        id: "faq-guide-5",
        question: "How do extra hours work?",
        answer:
          "The booking covers 8 hours. Each extra hour is IDR 150,000, the same for English, Japanese, and French. Add hours when booking, or tell the guide on the day and settle with us.",
      },
      {
        id: "faq-guide-6",
        question: "Can I add a licensed guide to one of your tours instead?",
        answer:
          "Yes. On the Full Day Ubud Tour, Half Day Ubud & Tanah Lot, and Umah Kuno Luwak Coffee, the same guide is an add-on: English IDR 850,000, Japanese IDR 950,000, French IDR 1,000,000, once per booking for the whole scheduled tour (those products already include transport where applicable). Extra guide time at IDR 150,000 per hour only applies if the day runs past the tour's normal length.",
      },
      {
        id: "faq-guide-7",
        question: "Is this a Withlocals Bali alternative?",
        answer:
          "For travelers who want a government-licensed KTPP guide at a published IDR rate, yes. Withlocals is a marketplace of local hosts and packaged experiences with platform reviews and multi-currency checkout. We book licensed guides directly — guide only from IDR 850,000, plus an optional Japanese/French with-driver tour at IDR 1,100,000 in Ubud. Full comparison: https://www.sekarbaliactivity.com/blog/withlocals-bali-guide-alternative-2026",
      },
      {
        id: "faq-guide-custom",
        question: "Can I book a custom tour with your guide?",
        answer:
          "Yes. Send your temple list, rice terraces, villages, or photo stops on WhatsApp — we book your custom day with a licensed guide (guide only, or Japanese/French + private driver). Japanese travelers can use the dedicated Japanese page: https://www.sekarbaliactivity.com/tours/japanese-tour-guide-bali",
      },
    ],
    reviews: [],
  },
  {
    id: "half-day-ubud-tanah-lot-tour",
    title: "Half Day Trip: Explore Ubud Culture & Amazing Sunset at Tanah Lot Temple",
    slug: "half-day-ubud-tanah-lot-tour",
    category: "day-tour",
    area: "Ubud → Tanah Lot",
    pickup: "Private shuttle hotel collect (tickets not included)",
    duration: "6 Hours",
    basePrice: 850000,
    seoTitle: "Half Day Ubud & Tanah Lot Sunset | From IDR 550K pp",
    seoDescription:
      "Private half day: Ubud cultural stops then Tanah Lot sunset. IDR 850K solo, 700K each for 2, 550K each for 4+. Licensed guide add-on. Tickets extra.",
    heroImage: {
      url: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=1200&q=80",
      alt: "Tanah Lot Sunset",
    },
    gallery: [],
    shortDescription:
      "Half day private shuttle pairing Ubud cultural stops with a Tanah Lot sea-temple sunset — private car and English-speaking driver, IDR 850,000 for one guest down to IDR 550,000 each for groups of 4+. Add a licensed English, Japanese, or French guide. Temple tickets not included. Ideal if you're short on time.",
    fullDescription: `**Half Day Ubud & Tanah Lot Sunset — private shuttle only**

Short on time but don't want to miss the coast? This half day trip pairs an afternoon around Ubud with the classic Tanah Lot sunset — without committing to a full 10-hour day.

**The price covers the private shuttle (car + English-speaking driver) for about 6 hours and is charged per person by group size.** Temple entrance tickets at Ubud stops and **Tanah Lot are not included** — you pay those at the gate.

| Guests | Price per person | Total |
|---|---|---|
| 1 | IDR 850,000 | IDR 850,000 |
| 2 | IDR 700,000 | IDR 1,400,000 |
| 3 | IDR 650,000 | IDR 1,950,000 |
| 4+ | IDR 550,000 | IDR 2,200,000 for 4 |

### Afternoon: Ubud Surrounds
We start in the early afternoon with a private car and English-speaking driver, visiting cultural sites or temples around the Ubud area (tell us your interests on WhatsApp so your driver can prioritize accordingly).

### Sunset: Tanah Lot Temple
As the afternoon cools, we head to the coast and the iconic sea temple of **Tanah Lot**. Watching the sun dip below the Indian Ocean with the temple silhouetted in the foreground is one of Bali's most photographed sunsets.

### Why Choose the Half Day Option
If your schedule is tight — an early flight, a late arrival, or a full day already booked elsewhere — this half day version still delivers Ubud culture and the Tanah Lot sunset in about 6 hours.

### Optional Licensed Guide
Your driver handles the car and the route, but is not always a licensed guide. If you want a government-licensed guide to explain the Ubud temples and Tanah Lot, add one for the whole trip — charged once per booking, not per person:

| Language | Price per booking |
|---|---|
| English | IDR 850,000 |
| Japanese | IDR 950,000 |
| French | IDR 1,000,000 |

If the day runs past the tour's normal length, extra guide time is IDR 150,000 per hour. Already have a car and driver? Book a [licensed guide only](/tours/licensed-tour-guide-bali) — from IDR 850,000 for 8 hours.`,
    highlights: [
      "Private shuttle ~6 hours — IDR 850,000 solo, IDR 550,000 each for 4+",
      "Ubud cultural stops then Tanah Lot sunset",
      "Temple tickets not included (pay at the gate)",
      "English-speaking driver · hotel collect",
      "Optional licensed guide in English, Japanese, or French",
    ],
    included: [
      "Private shuttle (car & English-speaking driver) for 6 hours",
      "Hotel pickup and drop-off",
      "Mineral water",
    ],
    notIncluded: [
      "Entrance tickets (Ubud temples, Tanah Lot)",
      "Dinner",
      "Sarong rental if needed",
      "Personal expenses",
      "Gratuities",
    ],
    itinerary: [
      {
        id: "iti-hdu-1",
        time: "01:00 PM",
        title: "Hotel Pickup",
        description: "Start your half day trip with a private shuttle pickup from your hotel."
      },
      {
        id: "iti-hdu-2",
        time: "02:30 PM",
        title: "Ubud Surrounds",
        description: "Visit key cultural sites or temples around the Ubud area based on your interests. Entrance tickets paid on site."
      },
      {
        id: "iti-hdu-3",
        time: "05:00 PM",
        title: "Tanah Lot Temple Sunset",
        description: "Arrive at Tanah Lot to secure a good spot before sunset over the ocean. Tanah Lot ticket is paid at the gate."
      }
    ],
    addons: [],
    faqs: [
      {
        id: "faq-hdu-1",
        question: "How much does the half day Ubud & Tanah Lot tour cost?",
        answer:
          "Priced per person by group size: IDR 850,000 for 1 guest, IDR 700,000 each for 2 (IDR 1,400,000), IDR 650,000 each for 3 (IDR 1,950,000), and IDR 550,000 each for 4 or more (IDR 2,200,000 for 4). That covers the private car, transport, and an English-speaking driver for about 6 hours. Entrance tickets (temples and Tanah Lot) are not included; you pay them at the gate.",
      },
      {
        id: "faq-hdu-2",
        question: "What time does the tour start?",
        answer:
          "Typically an early-afternoon pickup (around 1:00 PM) so you reach Tanah Lot in time for sunset — exact start time can shift slightly by season since sunset time changes through the year. Confirm your date on WhatsApp for the recommended pickup time.",
      },
      {
        id: "faq-hdu-3",
        question: "Is this better than the full day Ubud tour?",
        answer:
          "It depends on your schedule. Choose this half day option if you have a flight, arrival, or another activity taking up the rest of your day — choose the full day tour if you want more time at the Royal Palace, Art Market, and Tegalalang Rice Terraces.",
      },
      {
        id: "faq-hdu-4",
        question: "Is the tour private or shared with other travelers?",
        answer:
          "Private — your own car and English-speaking driver, so timing can flex around sunset and your own pace. This rate is shuttle only; tickets stay separate.",
      },
      {
        id: "faq-hdu-5",
        question: "Are Tanah Lot tickets included?",
        answer:
          "No. The per-person rate covers the private shuttle only. Tanah Lot and any Ubud temple entrance fees are paid on site.",
      },
      {
        id: "faq-hdu-6",
        question: "Is the driver a licensed tour guide?",
        answer:
          "Not always. The driver speaks English and handles the car and route, but if you want a government-licensed guide for the whole trip — Ubud cultural stops and Tanah Lot — add one when booking: English IDR 850,000, Japanese IDR 950,000, or French IDR 1,000,000. The guide price is once per booking, not per person. If the day runs past the tour's normal length, extra guide time is IDR 150,000 per hour.",
      },
    ],
    reviews: []
  },
  {
    id: "tirta-empu-purification",
    title: "Tirta Empul Purification (Melukat)",
    slug: "tirta-empu-purification",
    category: "culture",
    area: "Tampaksiring / Ubud",
    venue: "Pura Tirta Empul — sacred water-spring temple",
    pickup: "Optional shuttle IDR 400K Ubud / 650K south · self-meet free",
    isTopPick: true,
    duration: "Approx. 2.5 Hours",
    basePrice: MELUKAT_PRICE_IDR,
    seoTitle: "Tirta Empul Melukat | Spiritual Tour 780K",
    seoDescription:
      "Exclusive spiritual melukat at Tirta Empul — about 2.5 hours. Ticket, sarong, offering, licensed guide, locker. No breakfast. IDR 780,000 / person. Shuttle optional. Cash or card.",
    heroImage: {
      url: "/images/melukat/tirta-empu-hero-2026-11-20.jpg",
      alt: "Guest under a sacred spout at Tirta Empul during guided melukat purification",
      width: 1200,
      height: 1600,
    },
    gallery: [
      {
        url: "/images/melukat/tirta-empu-hero-2026-11-20.jpg",
        alt: "Guest under a sacred spout at Tirta Empul during guided melukat purification",
      },
      {
        url: "/images/melukat/tirta-empu-hero-2026-11.jpg",
        alt: "Guests with licensed guide in sarong at Tirta Empul temple courtyard",
      },
      {
        url: "/images/melukat/tirta-empu-gallery-01-2026-11.jpg",
        alt: "Sacred spout line at Tirta Empul during a Balinese water purification ceremony",
      },
      {
        url: "/images/melukat/tirta-empu-gallery-02-2026-11.jpg",
        alt: "Guest in sarong under holy spring water at Tirta Empul melukat",
      },
      {
        url: "/images/melukat/tirta-empu-gallery-03-2026-11.jpg",
        alt: "Tirta Empul temple courtyard and purification pools near Tampaksiring",
      },
    ],
    shortDescription:
      "Exclusive spiritual tour at Tirta Empul — about 2.5 hours. Licensed guide, ticket, sarong, offering, and locker. No breakfast. IDR 780,000 per person.",
    fullDescription: `**Exclusive spiritual melukat at Tirta Empul**

Tirta Empul (Pura Tirta Empul, Tampaksiring) is one of Bali’s most legendary sacred water-spring temples. This booking is an **exclusive spiritual tour**: a licensed guide explains the meaning of melukat and walks you through the purification step by step — not a rushed photo stop.

In Balinese belief, purification is one way to clear a dirty vibe and negative aura. At Tirta Empul you experience an **authentic** holy-spring ritual the way local families still practice it: **sarong**, a **Balinese-style offering (canang)**, and the sequence under the sacred spouts.

**Never skip this journey if you come to Bali** — the spring water, the courtyards, and the living temple etiquette are hard to feel from a guidebook alone.

The ceremony is about **2.5 hours** at the temple. **Breakfast is not included** — eat before you arrive or after you finish.

### What IDR 780,000 per person includes
- Temple **ticket** (entrance)
- **Sarong** (and sash / bathing wrap as needed)
- **Offering** — prepared in the Balinese way
- **Licensed guide** who explains and guides you through purification
- **Locker** for dry clothes and valuables

### Shuttle and meeting point
Same flow as our adventure activities — **pickup from every Bali zone is an extra**:
- Optional private shuttle **IDR 400,000** from Ubud / Gianyar or **IDR 650,000** from the south coast (once per booking, pickup and return)
- **Self-meet** at Tirta Empul is free
- Prefer **your own driver**? That is free — no transport fee
- North / East Bali pins — quote on WhatsApp

Price tools: [best price Tirta Empul tour](/blog/best-price-tirta-empul-tour-2026) · [Tirta Empul price calculator](/planners/tirta-empul-price-calculator)

### Payment
Pay on the spot — **cash or card**. We never ask for card numbers on the website or on WhatsApp to inquire. Book via WhatsApp; no deposit required to ask availability.

### What happens
Meet your licensed guide at the temple (or after shuttle drop-off). Change into a sarong, present the offering, then enter the purification pools. You move spout to spout as the guide explains each step. Some fountains are skipped on purpose — follow the guide, not the photo queue. Use the locker for dry clothes; change after the ritual.

### What to wear and bring
Covered shoulders and a change of clothes. We supply the sarong and offering. See our [Bali temple dress code](/blog/bali-temple-dress-code). Women who are menstruating should not enter the inner courtyards or the pools — this is a living religious rule.

### Pairing ideas
Morning melukat, then [Luwak coffee at Umah Kuno](/tours/luwak-coffee-plantation) (Tampaksiring) or afternoon [Tumang cooking class](/tours/balinese-cooking-class). Quiet paddies: [Pejeng cycling](/tours/ubud-ricefield-cycling-tour).

### Coming with 4 or more?
Friends, family, or a retreat group: book the [group Tirta Empul purification](/tours/${GROUP_PURIFICATION_SLUG}) — **10–12% off** the published IDR ${MELUKAT_PRICE_IDR.toLocaleString("id-ID")} rate, one WhatsApp thread for everyone.

**Typical start:** 08:00 or 09:00 so you reach the spring before the mid-morning crowds.`,
    highlights: [
      "About 2.5 hours at legendary Tirta Empul",
      "Licensed guide through purification",
      "Ticket, sarong, offering, and locker included",
      "No breakfast · optional shuttle or free self-meet",
      "Pay on the spot — cash or card",
    ],
    included: [
      "Temple ticket (Tirta Empul entrance)",
      "Licensed guide through the purification",
      "Sarong (and sash / bathing wrap as needed)",
      "Balinese-style offering (canang)",
      "Locker for dry clothes and valuables",
    ],
    notIncluded: [
      "Private shuttle (optional IDR 400,000 Ubud / IDR 650,000 south — or self-meet / own driver free)",
      "Breakfast and lunch",
      "Personal expenses and gratuities",
      "Optional priest blessing beyond the standard guided ritual",
    ],
    activityOptions: [
      {
        name: "Tirta Empul spiritual melukat",
        priceDiff: 0,
        description:
          "Pura Tirta Empul, Tampaksiring — exclusive guided purification · ticket, sarong, offering, licensed guide, locker",
      },
    ],
    itinerary: [
      {
        id: "iti-melukat-1",
        time: "Meet",
        title: "Shuttle drop-off or self-meet at Tirta Empul",
        description:
          "Typical start 08:00 or 09:00. Optional private shuttle from your hotel, or meet at Pura Tirta Empul with your own driver / Grab — self-meet is free.",
      },
      {
        id: "iti-melukat-2",
        time: "Arrive",
        title: "Sarong, offering, locker, and briefing",
        description:
          "Meet your licensed guide. Store dry clothes in the locker, change into a sarong, prepare the Balinese-style offering, and hear which fountains to use — and which to skip.",
      },
      {
        id: "iti-melukat-3",
        time: "Ritual",
        title: "Melukat in the sacred spring pools",
        description:
          "Enter the purification pools and move under the sacred spouts in sequence. Cold mountain spring water. Your guide stays with you through each step of the spiritual cleansing.",
      },
      {
        id: "iti-melukat-4",
        time: "After",
        title: "Change and temple courtyards",
        description:
          "Return to the locker, change into dry clothes, and optionally walk the courtyards before your shuttle or driver takes you onward.",
      },
      {
        id: "iti-melukat-5",
        time: "Finish",
        title: "Return or continue your day",
        description:
          "Shuttle return if booked, or continue with your own driver — e.g. luwak tasting nearby or afternoon cooking in Tumang.",
      },
    ],
    addons: [],
    faqs: [
      {
        id: "faq-melukat-1",
        question: "How much is the Tirta Empul spiritual melukat?",
        answer:
          "IDR 780,000 per person. The rate includes temple ticket, sarong, Balinese-style offering, licensed guide, and locker. Optional private shuttle is IDR 400,000 from Ubud or IDR 650,000 from the south coast once per booking. Self-meet or your own driver is free. Breakfast and lunch are not included. Pay on the spot — cash or card.",
      },
      {
        id: "faq-melukat-2",
        question: "Is this an exclusive spiritual tour?",
        answer:
          "Yes — this is our exclusive spiritual melukat at Tirta Empul, Bali’s most legendary sacred water-spring temple. A licensed guide explains and guides you through purification. The temple grounds remain a public holy site, so other worshippers and visitors will be present; you are not renting the entire temple.",
      },
      {
        id: "faq-melukat-3",
        question: "Why do Balinese people do melukat?",
        answer:
          "In Balinese belief, purification is one way to clear a dirty vibe and negative aura. Tirta Empul is a living sacred spring where you see an authentic ritual — offering, sarong, and the spout sequence — not a staged show.",
      },
      {
        id: "faq-melukat-4",
        question: "What is included — ticket, sarong, offering, guide, locker?",
        answer:
          "Yes. IDR 780,000 covers temple ticket, sarong, Balinese-style offering, licensed guide, and locker. Shuttle is optional and priced separately.",
      },
      {
        id: "faq-melukat-5",
        question: "Is Tirta Empu the same as Tirta Empul?",
        answer:
          "Yes. Tirta Empu is the short name we use on this booking. Maps list the temple as Pura Tirta Empul in Tampaksiring, Gianyar — about 30–40 minutes north of Ubud.",
      },
      {
        id: "faq-melukat-6",
        question: "What should I wear for melukat?",
        answer:
          "A sleeved top that covers the shoulders, and a change of dry clothes. We provide the sarong and offering. Do not wear the dry temple sarong into the water — use the bathing wrap. Full rules: our Bali temple dress code guide.",
      },
      {
        id: "faq-melukat-7",
        question: "Is hotel shuttle included?",
        answer:
          "No — shuttle is optional, same as ATV and rafting. Add private shuttle IDR 400,000 from Ubud or IDR 650,000 from the south coast once per booking. Self-meet at Tirta Empul or arrive with your own driver for free.",
      },
      {
        id: "faq-melukat-8",
        question: "Can I pay cash or card?",
        answer:
          "Yes. Pay on the spot when you arrive — cash (IDR) or card. Card payments add a small surcharge; cash has no card fee. We never ask for card numbers on the website or on WhatsApp to inquire.",
      },
      {
        id: "faq-melukat-10",
        question: "How long is the Tirta Empul melukat?",
        answer:
          "About 2.5 hours at the temple — briefing, offering, purification under the spouts, and time to change. Shuttle drive time from your hotel is extra.",
      },
      {
        id: "faq-melukat-11",
        question: "Is breakfast included?",
        answer:
          "No. Breakfast and lunch are not included. The IDR 780,000 rate covers ticket, sarong, offering, licensed guide, and locker only.",
      },
      {
        id: "faq-melukat-12",
        question: "Is there a group discount for Tirta Empul melukat?",
        answer: `Yes — for 4 or more guests, book the group purification page. Published promo: 4 guests ${GROUP_PURIFICATION_DISCOUNT_BY_GUESTS[4]}% off, 6 guests ${GROUP_PURIFICATION_DISCOUNT_BY_GUESTS[6]}% off, 8–10 guests ${GROUP_PURIFICATION_DISCOUNT_BY_GUESTS[8]}% off vs IDR ${MELUKAT_PRICE_IDR.toLocaleString("id-ID")} each. Same inclusions. https://www.sekarbaliactivity.com/tours/${GROUP_PURIFICATION_SLUG}`,
      },
    ],
    reviews: [],
  },
  {
    id: GROUP_PURIFICATION_SLUG,
    title: "Group Tirta Empul Purification",
    slug: GROUP_PURIFICATION_SLUG,
    category: "culture",
    area: "Tampaksiring / Ubud",
    venue: "Pura Tirta Empul — sacred water-spring temple",
    pickup: "Optional shuttle IDR 400K Ubud / 650K south · self-meet free",
    isTopPick: false,
    duration: "Approx. 2.5 Hours",
    basePrice: groupPurificationFromPriceIdr(),
    seoTitle: "Group Tirta Empul Melukat | 10–12% Off",
    seoDescription:
      "Group purification at Tirta Empul for 4–10 guests — 10–12% off the 780K rate. Ticket, sarong, offering, licensed guide, locker. From IDR 702K / person. Shuttle optional.",
    heroImage: {
      url: GROUP_PURIFICATION_HERO.url,
      alt: GROUP_PURIFICATION_HERO.alt,
      width: GROUP_PURIFICATION_HERO.width,
      height: GROUP_PURIFICATION_HERO.height,
    },
    gallery: [
      {
        url: GROUP_PURIFICATION_HERO.url,
        alt: GROUP_PURIFICATION_HERO.alt,
      },
      {
        url: "/images/melukat/tirta-empu-hero-2026-11-20.jpg",
        alt: "Guest under a sacred spout at Tirta Empul during guided melukat purification",
      },
      {
        url: "/images/melukat/tirta-empu-hero-2026-11.jpg",
        alt: "Guests with licensed guide in sarong at Tirta Empul temple courtyard",
      },
      {
        url: "/images/melukat/tirta-empu-gallery-01-2026-11.jpg",
        alt: "Sacred spout line at Tirta Empul during a Balinese water purification ceremony",
      },
      {
        url: "/images/melukat/tirta-empu-gallery-02-2026-11.jpg",
        alt: "Guest in sarong under holy spring water at Tirta Empul melukat",
      },
      {
        url: "/images/melukat/tirta-empu-gallery-03-2026-11.jpg",
        alt: "Tirta Empul temple courtyard and purification pools near Tampaksiring",
      },
    ],
    shortDescription: `Group melukat at Tirta Empul for 4–10 guests — ${GROUP_PURIFICATION_DISCOUNT_BY_GUESTS[4]}–${GROUP_PURIFICATION_DISCOUNT_BY_GUESTS[8]}% off vs IDR ${MELUKAT_PRICE_IDR.toLocaleString("id-ID")} each. Same spiritual tour: ticket, sarong, offering, licensed guide, locker.`,
    fullDescription: `**Group purification at Tirta Empul — published promo for 4–10**

Bring friends, family, or a retreat circle to **Pura Tirta Empul** (Tampaksiring) for the same exclusive spiritual melukat as our [solo Tirta Empul page](/tours/tirta-empu-purification) — with a **standing group discount** on the published IDR ${MELUKAT_PRICE_IDR.toLocaleString("id-ID")} per-person rate.

| Guests | Promo | Per person (approx.) | Package total |
| --- | --- | --- | --- |
| 4 | ${GROUP_PURIFICATION_DISCOUNT_BY_GUESTS[4]}% off | IDR ${GROUP_PURIFICATION_PACKAGES[0].perGuestIdr.toLocaleString("id-ID")} | **IDR ${GROUP_PURIFICATION_PACKAGES[0].priceIdr.toLocaleString("id-ID")}** |
| 6 | ${GROUP_PURIFICATION_DISCOUNT_BY_GUESTS[6]}% off | IDR ${GROUP_PURIFICATION_PACKAGES[1].perGuestIdr.toLocaleString("id-ID")} | **IDR ${GROUP_PURIFICATION_PACKAGES[1].priceIdr.toLocaleString("id-ID")}** |
| 8 | ${GROUP_PURIFICATION_DISCOUNT_BY_GUESTS[8]}% off | IDR ${GROUP_PURIFICATION_PACKAGES[2].perGuestIdr.toLocaleString("id-ID")} | **IDR ${GROUP_PURIFICATION_PACKAGES[2].priceIdr.toLocaleString("id-ID")}** |
| 10 | ${GROUP_PURIFICATION_DISCOUNT_BY_GUESTS[10]}% off | IDR ${GROUP_PURIFICATION_PACKAGES[3].perGuestIdr.toLocaleString("id-ID")} | **IDR ${GROUP_PURIFICATION_PACKAGES[3].priceIdr.toLocaleString("id-ID")}** |

From-price on this page is **IDR ${groupPurificationFromPriceIdr().toLocaleString("id-ID")}** for 4 guests (≈ **IDR ${groupPurificationFromPerGuestIdr().toLocaleString("id-ID")}** each). Compare-at is always guests × IDR ${MELUKAT_PRICE_IDR.toLocaleString("id-ID")}.

### What every guest gets
${GROUP_PURIFICATION_INCLUDED.map((line) => `- ${line}`).join("\n")}

### Who this page is for
- **4–10 adults** who want one WhatsApp confirmation and one published total
- Families or friends who prefer to stay together under the guide
- Retreat / wellness groups who need clear group math before they fly

**1–3 guests** stay on the [standard Tirta Empul purification](/tours/tirta-empu-purification) at IDR ${MELUKAT_PRICE_IDR.toLocaleString("id-ID")} each — this group promo starts at 4.

### Shuttle
Optional — same as adventure days: **IDR 400,000** from Ubud or **IDR 650,000** from the south coast once per booking, or **free self-meet** / your own driver.

### Payment
Pay on the spot — cash or card. No deposit to inquire on WhatsApp.

**Typical start:** 08:00 or 09:00. Send date, guest count (4 / 6 / 8 / 10), and hotel pin or self-meet.`,
    highlights: [
      `4–10 guests · ${GROUP_PURIFICATION_DISCOUNT_BY_GUESTS[4]}–${GROUP_PURIFICATION_DISCOUNT_BY_GUESTS[8]}% off published 780K`,
      "Same Tirta Empul spiritual melukat as the solo page",
      "Ticket, sarong, offering, licensed guide, locker for every guest",
      "One WhatsApp booking for the whole group",
      "Optional shuttle · pay on the spot",
    ],
    included: [...GROUP_PURIFICATION_INCLUDED],
    notIncluded: [
      "Private shuttle (optional IDR 400,000 Ubud / IDR 650,000 south — or self-meet / own driver free)",
      "Breakfast and lunch",
      "Personal expenses and gratuities",
      "Optional priest blessing beyond the standard guided ritual",
    ],
    activityOptions: GROUP_PURIFICATION_PACKAGES.map((pkg) => ({
      name: `${pkg.name} (${pkg.discountPercent}% off)`,
      priceDiff: pkg.priceIdr - groupPurificationFromPriceIdr(),
      description: `${pkg.guests} guests · IDR ${pkg.priceIdr.toLocaleString("id-ID")} total · ≈ IDR ${pkg.perGuestIdr.toLocaleString("id-ID")} each · was IDR ${pkg.partsIdr.toLocaleString("id-ID")}`,
    })),
    itinerary: [
      {
        id: "iti-group-melukat-1",
        time: "Meet",
        title: "Group meet at Tirta Empul",
        description:
          "Typical start 08:00 or 09:00. Optional private shuttle for the whole group, or self-meet at Pura Tirta Empul.",
      },
      {
        id: "iti-group-melukat-2",
        time: "Arrive",
        title: "Sarong, offerings, lockers, and briefing",
        description:
          "Your licensed guide briefs everyone together — which spouts to use, which to skip, and how to move as a group without rushing worshippers.",
      },
      {
        id: "iti-group-melukat-3",
        time: "Ritual",
        title: "Group melukat in the sacred pools",
        description:
          "Enter the purification pools and move under the sacred spouts in sequence. Cold mountain spring water. The guide stays with your group through each step.",
      },
      {
        id: "iti-group-melukat-4",
        time: "After",
        title: "Change and courtyards",
        description:
          "Return to lockers, change into dry clothes, and optionally walk the courtyards before shuttle or your own driver continues the day.",
      },
    ],
    addons: [],
    faqs: [
      {
        id: "faq-group-melukat-1",
        question: "How much is group Tirta Empul purification?",
        answer: `From IDR ${groupPurificationFromPriceIdr().toLocaleString("id-ID")} for 4 guests (${GROUP_PURIFICATION_DISCOUNT_BY_GUESTS[4]}% off). 6 guests IDR ${GROUP_PURIFICATION_PACKAGES[1].priceIdr.toLocaleString("id-ID")} (${GROUP_PURIFICATION_DISCOUNT_BY_GUESTS[6]}% off). 8 guests IDR ${GROUP_PURIFICATION_PACKAGES[2].priceIdr.toLocaleString("id-ID")} and 10 guests IDR ${GROUP_PURIFICATION_PACKAGES[3].priceIdr.toLocaleString("id-ID")} (${GROUP_PURIFICATION_DISCOUNT_BY_GUESTS[8]}% off). Same inclusions as the solo melukat. Shuttle optional.`,
      },
      {
        id: "faq-group-melukat-2",
        question: "What is the minimum group size?",
        answer: `Four guests. Smaller parties book the standard Tirta Empul purification at IDR ${MELUKAT_PRICE_IDR.toLocaleString("id-ID")} per person: https://www.sekarbaliactivity.com/tours/tirta-empu-purification`,
      },
      {
        id: "faq-group-melukat-3",
        question: "Is the ritual private for our group only?",
        answer:
          "You share one licensed guide and one booking confirmation. Tirta Empul remains a public holy site — other worshippers and visitors will be present. You are not renting the entire temple.",
      },
      {
        id: "faq-group-melukat-4",
        question: "Is hotel shuttle included in the group promo?",
        answer:
          "No. The % off applies to the melukat package (ticket, sarong, offering, guide, locker). Optional private shuttle is IDR 400,000 from Ubud or IDR 650,000 from the south coast once per booking — or self-meet free.",
      },
      {
        id: "faq-group-melukat-5",
        question: "Can we pay on the spot?",
        answer:
          "Yes. Cash (IDR), QRIS, or card at the venue. Card payments add a 3% surcharge. No deposit to inquire on WhatsApp.",
      },
    ],
    reviews: [],
  },
  {
    id: "griya-beji-waterfall",
    title: "Griya Beji Waterfall Purification near Ubud",
    slug: "griya-beji-waterfall",
    category: "culture",
    area: GRIYA_BEJI_VENUE.area,
    venue: `${GRIYA_BEJI_VENUE.name}, ${GRIYA_BEJI_VENUE.address}`,
    isTopPick: true,
    pickup: "Private shuttle IDR 400,000 Ubud / 650,000 south, or free self-meet at Griya Beji",
    duration: "1–2.5 Hours",
    basePrice: GRIYA_BEJI_PURIFICATION_IDR,
    seoTitle: "Griya Beji Waterfall Ubud | From 300K",
    seoDescription:
      "Griya Beji waterfall purification near Ubud. Melukat IDR 300,000, palm reading 1M, mental healing 1.5M. Gate extra. Pickup 400K or self-meet. Not Tirta Empul.",
    heroImage: {
      url: "/images/adventures/griya-beji-waterfall.jpg",
      alt: "Guests at Taman Beji Griya Waterfall in Punggul, Abiansemal near Ubud",
      width: 1600,
      height: 1000,
    },
    gallery: [
      {
        url: "/images/adventures/griya-beji-waterfall.jpg",
        alt: "Guests gathered by the spring at Taman Beji Griya Waterfall",
      },
      {
        url: "/images/adventures/griya-beji-purification.jpg",
        alt: "Water purification (melukat) at sacred spring spouts near Ubud",
      },
      {
        url: "/images/adventures/griya-beji-ceremony.jpg",
        alt: "Temple offerings before a Griya Beji purification ceremony",
      },
    ],
    shortDescription:
      "Griya Beji Waterfall near Ubud is waterfall purification (melukat) at Taman Beji Griya in Punggul from IDR 300,000. Palm reading IDR 1,000,000. Mental healing IDR 1,500,000. Gate admission extra. Pickup IDR 400,000 or self-meet — not Tirta Empul or Pura Beji.",
    fullDescription: `**Griya Beji Waterfall — purification, palm reading, mental healing (not Tirta Empul)**

[Taman Beji Griya Waterfall](${GRIYA_BEJI_VENUE.siteUrl}) is a living shrine on **Jl. Mawar, Desa Punggul, Abiansemal** — a short drive from Ubud, in the same Badung district as our ATV arena. The park runs **waterfall melukat**, **palm reading**, and **mental healing**. This is **not** [Tirta Empul](/tours/tirta-empu-purification) (our exclusive spiritual melukat at **IDR 780,000** — ticket, sarong, offering, licensed guide, locker; shuttle optional).

### 2026 park menu (per person)
| Offering | Price | Notes |
|--------|-------|----------|
| Waterfall purification (melukat) | **IDR ${GRIYA_BEJI_PURIFICATION_IDR.toLocaleString("id-ID")}** | Offerings, prayer, spring-fed pool |
| Palm reading | **IDR ${GRIYA_BEJI_PALM_READING_IDR.toLocaleString("id-ID")}** | Hands + birth date · book ahead |
| Mental healing therapy | **IDR ${GRIYA_BEJI_HEALING_IDR.toLocaleString("id-ID")}** | Guided relaxation · not a medical clinic |
| International admission | **IDR ${GRIYA_BEJI_ADMISSION_INTL_IDR.toLocaleString("id-ID")}** | Domestic **IDR ${GRIYA_BEJI_ADMISSION_DOMESTIC_IDR.toLocaleString("id-ID")}** · extra at the gate |

Hours **${GRIYA_BEJI_VENUE.hours}**. We confirm the live board on WhatsApp before you transfer.

### Pickup
Hotel pickup is **IDR 400,000** (same adventure surcharge as ATV / rafting / tubing), or **self-meet at Griya Beji** with no transport fee. Village lanes into Punggul are narrow — a driver who knows Abiansemal helps. Check the [hotel pickup checker](/planners/hotel-pickup-checker) before you assume free Ubud transfer.

### Etiquette
Sarong and sash — swimwear is not ritual dress. Women who are menstruating should not enter the inner grounds or the purification pool. Keep voices low. Healing therapy is **not** a hospital clinic; the park asks guests with psychosis or dissociative disorders not to use hypnotherapy.

Honest comparison: [Griya Beji vs Tirta Empul](/blog/griya-beji-vs-tirta-empul-melukat) · [2026 price guide](/blog/griya-beji-waterfall-ubud-guide) · [palm reading](/blog/palm-reading-bali-griya-beji) · [mental healing](/blog/mental-healing-bali-griya-beji). Pair afternoon [Tumang cooking](/tours/balinese-cooking-class) on a [long driver day](/blog/long-private-driver-day-ubud-2026).`,
    highlights: [
      "Waterfall purification (melukat) from IDR 300,000",
      "Palm reading IDR 1,000,000 · mental healing IDR 1,500,000",
      "Punggul, Abiansemal — not Tirta Empul or Pura Beji",
      "Pickup IDR 400,000 or free self-meet",
    ],
    included: [
      "Chosen ritual or therapy (purification, palm reading, or mental healing)",
      "Park practitioner / pemangku for that offering",
    ],
    notIncluded: [
      "Gate admission (IDR 50,000 international / IDR 20,000 domestic)",
      "Hotel pickup (IDR 400,000 surcharge — optional)",
      "Sarong rental if you do not bring your own (confirm on site)",
      "Lunch and personal expenses",
    ],
    itinerary: [
      {
        id: "iti-griya-1",
        time: "Arrive",
        title: "Check-in at Griya Beji",
        description:
          "Self-meet at Jl. Mawar, Desa Punggul, or arrive with optional hotel pickup. Confirm purification, palm reading, and/or mental healing at the lobby.",
      },
      {
        id: "iti-griya-2",
        time: "Prepare",
        title: "Sarong, offering, intention",
        description:
          "Change into a sarong and sash. The park is a living shrine — swimwear is not the ritual dress.",
      },
      {
        id: "iti-griya-3",
        time: "Ritual",
        title: "Purification, reading, or healing",
        description:
          "Melukat in the spring-fed pool, sit for palm reading with your birth date, or join mental healing. Book the slots you want — they are separate prices.",
      },
      {
        id: "iti-griya-4",
        time: "Leave",
        title: "Change and return",
        description:
          "Dry clothes, then self-depart or return with our pickup. Pair the same district with ATV or Swing Heaven on WhatsApp.",
      },
    ],
    activityOptions: [
      {
        name: "Waterfall purification (melukat)",
        priceDiff: 0,
        description: "Ritual in the spring-fed pool — IDR 300,000. Gate admission extra.",
      },
      {
        name: "Palm reading",
        priceDiff: GRIYA_BEJI_PALM_READING_IDR - GRIYA_BEJI_PURIFICATION_IDR,
        description: "Hands + birth date — IDR 1,000,000. Book ahead.",
      },
      {
        name: "Mental healing therapy",
        priceDiff: GRIYA_BEJI_HEALING_IDR - GRIYA_BEJI_PURIFICATION_IDR,
        description: "Guided relaxation — IDR 1,500,000. Not a medical clinic.",
      },
    ],
    addons: [],
    faqs: [
      {
        id: "faq-griya-1",
        question: "How much is Griya Beji Waterfall purification near Ubud?",
        answer:
          "Waterfall purification (melukat) is IDR 300,000 per person on the 2026 park menu. International admission is IDR 50,000 (domestic IDR 20,000) extra at the gate. Hotel pickup is IDR 400,000 or self-meet in Punggul. Confirm the live board on WhatsApp.",
      },
      {
        id: "faq-griya-2",
        question: "Is Griya Beji the same as Pura Beji or Tirta Empul?",
        answer:
          "No. Taman Beji Griya Waterfall is in Desa Punggul, Abiansemal. Our Tirta Empul spiritual melukat is a different temple — IDR 780,000 with ticket, sarong, offering, licensed guide, and locker (shuttle optional). Do not treat the names as one park.",
      },
      {
        id: "faq-griya-3",
        question: "How much is palm reading at Griya Beji?",
        answer:
          "Palm reading is IDR 1,000,000 per person. Book ahead. Gate admission is extra. It is not medical or legal advice.",
      },
      {
        id: "faq-griya-4",
        question: "How much is mental healing at Griya Beji?",
        answer:
          "Mental healing / healing therapy is IDR 1,500,000 per person. It is guided relaxation, not a hospital clinic. The park asks guests with psychosis or dissociative disorders not to use hypnotherapy.",
      },
      {
        id: "faq-griya-shuttle",
        question: PRIVATE_SHUTTLE_FAQ_QUESTION,
        answer: privateShuttleFaqAnswer("optional"),
      },
    ],
    reviews: [],
  },
  {
    id: GIRLS_TRIP_SLUG,
    title: "Private Bali Itinerary: Family, Girls Trip & Long Driver Days",
    slug: GIRLS_TRIP_SLUG,
    category: "day-tour",
    area: "Ubud · Seminyak · Uluwatu · Kintamani",
    venue: "Your villa or hotel + the days we actually operate",
    pickup: "Private driver (car from IDR 600K/day · HiAce quote for 6+)",
    isTopPick: true,
    duration: "1 long day or 2–7 days",
    basePrice: GIRLS_TRIP_DRIVER_DAY_FROM_IDR,
    seoTitle: "Private Bali Itinerary | Family & Groups",
    seoDescription:
      "Family, girls trip, or any private group. Consultation only on WhatsApp — no booking form. We quote the driver, Swing Heaven, jeep, cooking, cycling. Clubs and spa stay yours.",
    heroImage: {
      url: "/images/adventures/private-bali-itinerary.jpg",
      alt: "Guest on a Bali clifftop looking over turquoise water on a private itinerary",
      width: 1600,
      height: 1000,
    },
    gallery: [
      {
        url: "/images/adventures/private-bali-itinerary.jpg",
        alt: "Guest on a Bali clifftop looking over turquoise water on a private itinerary",
      },
      {
        url: "/images/adventures/swing-heaven-ayung.jpg",
        alt: "Jungle swing photo stop on a private Bali itinerary at Swing Heaven Bongkasa",
      },
      {
        url: "/images/adventures/full-day-ubud-tour.jpg",
        alt: "Private-driver countryside day for a family or friend-group Bali itinerary",
      },
      {
        url: "/images/adventures/cycling.jpg",
        alt: "Pejeng ricefield cycling — a calm family morning on a multi-day private trip",
      },
    ],
    shortDescription:
      "Paste a family week, a girls trip, or one long private day. We book the driver (car from IDR 600,000 / day; HiAce quoted for 6+), plus Swing Heaven, Batur jeep, cooking, cycling, or the Sunday and Tuesday Kecak at Pura Dalem Kutuh Kaja. Beach clubs, spa, and Uluwatu Kecak seats stay on your cards.",
    fullDescription: `**Can you handle a private Bali itinerary — family week, girls trip, or one long driver day?** Yes. Paste the plan on WhatsApp. **Sekar Bali Activity** books the **private driver** plus the days we actually sell: **[Swing Heaven](/tours/swing-heaven-bali)**, **[Mount Batur jeep](/tours/batur-sunrise-jeep-tour)**, **[Tumang cooking](/tours/balinese-cooking-class)**, **[Pejeng cycling](/tours/ubud-ricefield-cycling-tour)**, **[Ubud Kecak at Kutuh Kaja](/tours/ubud-kecak-dance)**, ATV, Griya Beji, airport transfer. You keep beach clubs, nightclubs, spa, Uluwatu Kecak seats, and restaurant tables.

### Who this is for

| Group | Typical booked days | Pace |
| --- | --- | --- |
| **Family** | Jeep sunrise (no hike), cooking class, cycling, one swing photo stop | Early nights, kid snacks, HiAce if 5+ |
| **Girls / friends** | Swing + koi photo day, jeep or spa-adjacent driver day | Slack for outfits and group photos |
| **Couple** | One long Ubud day + jeep or Tanah Lot sunset | Private car, not a 12-seater |
| **Any private group** | 1 long day (10–14h) or 2–7 stacked driver days | You set the pins; we quote IDR |

This is **not** girls-only. A 6-lady Seminyak week is one sample. A family of four in Ubud for three slow days is the same desk.

### What “easy to handle” means

One thread. We return a **driver-day total + activity lines** with published IDR. We do **not** invent a fake all-inclusive luxury package, and we do **not** sell beach-club tables. The car still drops you at those pins.

| We book | You book | We skip |
| --- | --- | --- |
| Private car from **IDR ${GIRLS_TRIP_DRIVER_DAY_FROM_IDR.toLocaleString("id-ID")}** / day | FINNS, La Favela, Savaya | Nusa Penida on a short clock |
| HiAce / 10–12 seater **quote** for 6+ | Cretya, Taman Dedari, spa | Lovina dolphins |
| [Swing Heaven + koi](/tours/swing-heaven-bali) | Uluwatu + Kecak seats | Extra temples + mall days |
| [Batur jeep](/tours/batur-sunrise-jeep-tour) (pickup included) | Jewelry class, watersports | Three Kintamani cafés |
| Cooking / cycling / ATV / [Griya Beji](/tours/griya-beji-waterfall) | Villa dinners, kids’ rest time | Treating jeep as a summit hike |
| [DPS transfer](/transfers) from **IDR ${GIRLS_TRIP_AIRPORT_TRANSFER_IDR.toLocaleString("id-ID")}** | Club guest lists | Free pickup on swing/ATV/Griya unless a driver day is booked |

### Sample shapes

**One long private day:** hotel pickup → [Pejeng cycling](/tours/ubud-ricefield-cycling-tour) or [Swing Heaven](/tours/swing-heaven-bali) → lunch → [Tumang cooking](/tours/balinese-cooking-class) or a guest restaurant → drop. Same car, published activity IDR. Clock: [long driver day](/blog/long-private-driver-day-ubud-2026) · [cycling + cooking](/book?activity=combo-cycling-cooking) · [swing + cooking](/book?activity=combo-swing-cooking).

**Family 4-day:** arrival transfer → cooking + cycling → no-hike [Batur jeep](/tours/batur-sunrise-jeep-tour) → soft Ubud / [Griya Beji](/tours/griya-beji-waterfall) → airport. Guide: [family private itinerary](/blog/bali-family-private-itinerary-2026).

**Girls 6-day:** Seminyak social → Swing Heaven photo day → Uluwatu + Kecak → soft Ubud → jeep sunrise → water morning + airport. Guide: [6-day girls trip](/blog/bali-6-day-girls-trip-itinerary-2026).

More: [what we book vs you book](/blog/bali-private-itinerary-what-we-book-vs-you-book) · [what to skip](/blog/what-to-skip-on-a-6-day-bali-itinerary) · [long driver day](/blog/long-private-driver-day-ubud-2026)

### How to consult

**Consultation only** — there is no booking form or checkout for this itinerary. WhatsApp **group type (family / girls / friends / couple), dates, villa area, guest count + kids’ ages, car vs HiAce, and the day list**. No payment to inquire. After you agree on the quote, same invoice + official-WhatsApp payment flow as every other activity.`,
    highlights: [
      "Family, girls trip, friends, or couple — one WhatsApp itinerary desk",
      "One long private day or 2–7 stacked driver days",
      "Private driver from IDR 600,000 / car-day · HiAce quoted for 6+",
      "We book Swing Heaven, Batur jeep, cooking, cycling, ATV, Griya Beji, airport runs",
      "You keep clubs, spa, Uluwatu Kecak, and restaurant tables — we still drive those pins. The Kutuh Kaja Kecak is a published ticket.",
      "Honest skip list: Penida, Lovina, extra temples, mall days",
    ],
    included: [
      "WhatsApp itinerary desk — driver days + the activities we actually sell",
      "English-speaking private driver on the days you book",
      "Mineral water in the car",
      "Published IDR on Swing Heaven, Batur jeep, cooking, cycling, ATV, Griya Beji, airport transfer",
    ],
    notIncluded: [
      "FINNS, La Favela, Savaya, Cretya, Taman Dedari, spa, jewelry class, Uluwatu Kecak, watersports tickets",
      "HiAce / 10–12 seater rate (quoted — not the car-day from-price)",
      "Swing Heaven photographer (own phone) and park extras (koi boat, flying dress)",
      "Temple / beach-club / restaurant entrance and consumption",
      "Villa, cake, outfits, and night-club guest lists",
    ],
    itinerary: [
      {
        id: "iti-gt-1",
        time: "Long day A",
        title: "Private driver + one booked activity",
        description:
          "Hotel pickup, then Swing Heaven, cooking, cycling, or a guest restaurant. Same car all day. Clubs and spa tables stay yours.",
      },
      {
        id: "iti-gt-2",
        time: "Family stack",
        title: "Cooking + cycling or jeep sunrise",
        description:
          "Tumang cooking (free Ubud pickup) and Pejeng cycling, or a no-hike Batur jeep morning. Early villa return.",
      },
      {
        id: "iti-gt-3",
        time: "Girls-trip photo day",
        title: "Swing Heaven + koi boat",
        description:
          "Bongkasa 09:00–12:30. Photographer not included. Cut extra waterfalls first if the swing runs long.",
      },
      {
        id: "iti-gt-4",
        time: "South-coast day",
        title: "Uluwatu / Tanah Lot — driver only",
        description:
          "We drive. You buy temple and Kecak tickets, or book our half-day Tanah Lot car instead.",
      },
      {
        id: "iti-gt-5",
        time: "Sunrise day",
        title: "Kintamani jeep",
        description:
          "04:30-style pickup. Private 4×4 to the crater-rim viewpoint. Breakfast included. Not the summit hike.",
      },
      {
        id: "iti-gt-6",
        time: "Departure",
        title: "Airport or one short activity",
        description:
          "DPS transfer from IDR 700,000 / MPV, or a morning ATV/rafting if the flight is late.",
      },
    ],
    addons: [],
    faqs: [
      {
        id: "faq-gt-1",
        question: "Can you handle a family, girls trip, or any private multi-day itinerary?",
        answer:
          "Yes — consultation only. There is no booking form. Send group type, dates, villa area, guest count (and kids’ ages), and the day list on WhatsApp. We quote private driver days (car from IDR 600,000 / day; HiAce quoted for 6+) plus Swing Heaven, the Mount Batur jeep, cooking, cycling, ATV, or the Sunday and Tuesday Kecak at Pura Dalem Kutuh Kaja. Beach clubs, spa, Uluwatu Kecak, and watersports stay on your bookings. No payment to inquire.",
      },
      {
        id: "faq-gt-consult",
        question: "Can I book this itinerary in the website form?",
        answer:
          "No. Family weeks, girls trips, and any private long-day or multi-day plan are WhatsApp consultation only. Use the Consultation button — we do not run this product through the booking popup or /book checkout.",
      },
      {
        id: "faq-gt-2",
        question: "Do you book FINNS, La Favela, Cretya, or Savaya?",
        answer:
          "No. Those are guest reservations. Our driver can drop and wait. We only invoice activities and cars we actually operate.",
      },
      {
        id: "faq-gt-3",
        question: "How much is a private driver for a family or a group of 6?",
        answer:
          "A standard private car starts from IDR 600,000 per day. Families or six guests plus bags usually need a HiAce / 10–12 seater — that rate is quoted on WhatsApp, not the car-day figure.",
      },
      {
        id: "faq-gt-4",
        question: "Is Swing Heaven the Tegallalang Bali Swing?",
        answer:
          "No. We book Swing Heaven on Jl. Tangga Yuda, Bongkasa, over the Ayung River. Tegallalang is a different roadside product. Photos are on your own phone.",
      },
      {
        id: "faq-gt-5",
        question: "Is the Kintamani sunrise a hike?",
        answer:
          "No. The private jeep goes to a crater-rim viewpoint at about 1,350m. Tracking adds a guided walk at IDR 1,800,000 for 2 guests (sit-in is IDR 2,300,000 for 2). Neither is the 2-hour summit trek. Pickup is included island-wide.",
      },
    ],
    reviews: [],
  },
  {
    id: MOTORBIKE_TRIP_SLUG,
    title: "Bali Motorbike Tour — Scooter Day from Ubud",
    slug: MOTORBIKE_TRIP_SLUG,
    category: "day-tour",
    area: MOTORBIKE_AREA,
    pickup: MOTORBIKE_PICKUP,
    duration: MOTORBIKE_DURATION,
    basePrice: MOTORBIKE_UBUD_IDR,
    seoTitle: "Bali Motorbike Tour Ubud | Promo 450K",
    seoDescription:
      "Bali motorbike tour from Ubud. Guided 125–160cc scooter. Promo IDR 450K (was 550K). Tickets extra. Ride or pillion. Canggu shuttle 650K. Book on WhatsApp.",
    heroImage: {
      url: "/images/adventures/motorbike-tour-hero.jpg",
      alt: "Guest and Balinese guide smiling on a scooter selfie through Bali village streets on the motorbike tour",
      width: 1024,
      height: 686,
    },
    gallery: [
      {
        url: "/images/adventures/motorbike-tour-hero.jpg",
        alt: "Guest and Balinese guide smiling on a scooter selfie through Bali village streets on the motorbike tour",
      },
      {
        url: "/images/adventures/motorbike-tour-road.jpg",
        alt: "Guests riding pillion with their guide through Bali streets on the motorbike trip",
      },
      {
        url: "/images/adventures/motorbike-tour-group.jpg",
        alt: "Guests with their Balinese guide after the Bali motorbike traveling trip",
      },
      {
        url: "/images/adventures/motorbike-tour-ubud-street-selfie.jpg",
        alt: "Guest riding pillion with a helmeted Balinese guide past Ubud shops on the motorbike trip",
      },
    ],
    shortDescription:
      `A Bali motorbike tour is a guided ${MOTORBIKE_ENGINE} scooter day. Promo from IDR ${(MOTORBIKE_UBUD_IDR / 1000).toFixed(0)}K per bike (was IDR ${(MOTORBIKE_UBUD_LIST_IDR / 1000).toFixed(0)}K) — Ubud, waterfalls, Kintamani, South, North, or East. Tickets not included. Ride yourself (IDP recommended) or pillion. Pickup at your chosen area. Canggu / Jimbaran / Nusa Dua shuttle IDR ${(MOTORBIKE_SOUTH_SHUTTLE_IDR / 1000).toFixed(0)}K once per booking.`,
    fullDescription: `A **Bali motorbike tour** is a guided full-day ride on a **${MOTORBIKE_ENGINE} scooter**, not a jungle-mud ATV and not a private car with a driver. Sekar Bali Activity leads six public-road routes from the Ubud area. **Prices are per scooter.** The figures below are **2026 promo rates** — the bookable charge is unchanged; the “was” column is the compare-at list. Attraction entrance tickets and lunch stay on you. ${MOTORBIKE_PICKUP} — share the pin when you book. Shuttle from **${MOTORBIKE_SOUTH_SHUTTLE_AREAS}** is **IDR ${MOTORBIKE_SOUTH_SHUTTLE_IDR.toLocaleString("id-ID")} once per booking**, not the IDR 400,000 adventure surcharge. Ride your own bike (an International Driving Permit is recommended) or sit pillion.

### 2026 scooter promo (per bike)

| Destination | Promo / scooter | Was | Typical stops |
| --- | --- | --- | --- |
| Ubud | **${MOTORBIKE_UBUD_IDR.toLocaleString("id-ID")}** | ${MOTORBIKE_UBUD_LIST_IDR.toLocaleString("id-ID")} | Rice terrace, Ulun Petanu, Gunung Kawi, Umah Kuno, Monkey Forest |
| Ubud waterfalls | **${MOTORBIKE_WATERFALL_IDR.toLocaleString("id-ID")}** | ${MOTORBIKE_WATERFALL_LIST_IDR.toLocaleString("id-ID")} | Kanto Lampo, Tibumana, Suwat, Tukad Cepung, Tegenungan |
| Kintamani | **${MOTORBIKE_KINTAMANI_IDR.toLocaleString("id-ID")}** | ${MOTORBIKE_KINTAMANI_LIST_IDR.toLocaleString("id-ID")} | Sunrise view, Pura Jati Segara, optional hot spring, Penglipuran |
| South Bali | **${MOTORBIKE_SOUTH_IDR.toLocaleString("id-ID")}** | ${MOTORBIKE_SOUTH_LIST_IDR.toLocaleString("id-ID")} | Tanah Lot, Uluwatu, GWK, Melasti, optional Kedonganan dinner |
| North Bali | **${MOTORBIKE_NORTH_IDR.toLocaleString("id-ID")}** | ${MOTORBIKE_NORTH_LIST_IDR.toLocaleString("id-ID")} | Sangeh, Leke-Leke, Beratan Lake, Jatiluwih |
| East Bali | **${MOTORBIKE_EAST_IDR.toLocaleString("id-ID")}** | ${MOTORBIKE_EAST_LIST_IDR.toLocaleString("id-ID")} | Tukad Cepung, Besakih, Tirta Gangga, Taman Ujung, Virgin Beach |
| Canggu / Jimbaran / Nusa Dua shuttle | **${MOTORBIKE_SOUTH_SHUTTLE_IDR.toLocaleString("id-ID")}** | — | Once per booking · optional · not the IDR 400,000 ATV surcharge |

Included: ${MOTORBIKE_ENGINE} scooter, fuel, helmet, bottled water, English-speaking guide, pickup at your chosen area. **Not included:** temple / waterfall tickets, lunch, gratuities, Canggu / Jimbaran / Nusa Dua shuttle. Price breakdown: [Bali motorbike tour price 2026](/blog/${MOTORBIKE_PRICE_ARTICLE_SLUG}).

### Scooter vs private car vs ATV

| | This motorbike tour | [Full-day Ubud car](/tours/full-day-ubud-tour) | [Sedang ATV](/tours/bali-atv-adventure) |
| --- | --- | --- | --- |
| From price | **${MOTORBIKE_UBUD_IDR.toLocaleString("id-ID")}** / scooter | **600,000** (1 guest) · **350,000** each for 4+ | **750,000** / rider |
| You ride? | Yes, or pillion | No — driver | Yes, on a jungle-mud quad |
| Tickets | Extra | Extra | Arena day — lunch included |
| Pickup | Chosen area · Canggu / Jimbaran / Nusa Dua shuttle IDR ${MOTORBIKE_SOUTH_SHUTTLE_IDR.toLocaleString("id-ID")} | Hotel start | IDR 400,000 or self-meet |
| Best when | You want the road and photos | Kids, heat, or no license | You want mud, not public roads |

The [Kintamani dirt bike](/tours/dirt-bike-kintamani-black-lava) from IDR 1,850,000 is a guided enduro on lava — a different machine. Full compare: [motorbike tour vs private driver](/blog/bali-motorbike-tour-vs-private-driver-2026) · [scooter vs ATV](/blog/bali-scooter-tour-vs-atv-2026) · [motorbike vs dirt bike](/blog/bali-motorbike-tour-vs-dirt-bike-2026) · [which Bali wheels](/blog/which-bali-wheels-2026). Promo + shuttle: [motorbike tour price 2026](/blog/${MOTORBIKE_PRICE_ARTICLE_SLUG}). IDP or pillion: [motorbike IDP](/blog/bali-motorbike-tour-idp-license-2026).

### Ubud Traveling Trip — IDR ${MOTORBIKE_UBUD_IDR.toLocaleString("id-ID")} / scooter

![Emerald rice terraces near Ubud, Bali](/images/adventures/moto-ubud.jpg)

The Ubud Traveling Trip is Sekar Bali Activity’s entry **Bali motorbike tour from Ubud** — a guided public-road day on a ${MOTORBIKE_ENGINE} scooter, not a jungle-mud ATV and not a private-car circuit. Promo is **IDR ${MOTORBIKE_UBUD_IDR.toLocaleString("id-ID")} per scooter** (was ${MOTORBIKE_UBUD_LIST_IDR.toLocaleString("id-ID")}). Typical stops: a rice terrace, Ulun Petanu waterfall, Gunung Kawi Tampaksiring, Bali Umah Kuno (traditional old house), and Monkey Forest / Monkey River. Attraction tickets and lunch stay on you. Ride yourself (IDP recommended) or sit pillion. Pickup at your chosen area sits in this promo.

### Ubud Waterfall Trip — IDR ${MOTORBIKE_WATERFALL_IDR.toLocaleString("id-ID")} / scooter

![Bali jungle waterfall into a turquoise pool](/images/adventures/moto-ubud-waterfall.jpg)

The Ubud waterfall scooter tour is a public-road day to **five falls**, priced at **IDR ${MOTORBIKE_WATERFALL_IDR.toLocaleString("id-ID")} promo per scooter** (was ${MOTORBIKE_WATERFALL_LIST_IDR.toLocaleString("id-ID")}). Stops: Kanto Lampo, Tibumana, Suwat, Tukad Cepung, and Tegenungan. Entrance tickets at each fall are paid on site and are not in the scooter price. Lunch is a warung stop you pay yourself. This is not the Sedang ATV track and not a private-car waterfall circuit. Ride (IDP recommended) or pillion. Pickup at your chosen area.

### Kintamani Traveling Trip — IDR ${MOTORBIKE_KINTAMANI_IDR.toLocaleString("id-ID")} / scooter

![Sunrise over Mount Batur and Lake Batur in Kintamani](/images/adventures/moto-kintamani.jpg)

The Kintamani traveling trip is a **public-road ${MOTORBIKE_ENGINE} day** at **IDR ${MOTORBIKE_KINTAMANI_IDR.toLocaleString("id-ID")} promo per scooter** (was ${MOTORBIKE_KINTAMANI_LIST_IDR.toLocaleString("id-ID")}). Stops: sunrise peak view, Pura Jati Segara, optional natural hot spring, Penglipuran Village, and Tukad Cepung Waterfall. Tickets extra. It is not the [private Batur jeep](/tours/batur-sunrise-jeep-tour) (crater-rim 4×4, breakfast included) and not a [Kintamani dirt-bike enduro](/tours/dirt-bike-kintamani-black-lava). Ride or pillion. Pickup at your chosen area.

### South Bali Traveling Trip — IDR ${MOTORBIKE_SOUTH_IDR.toLocaleString("id-ID")} / scooter

![Uluwatu clifftop temple above the ocean in South Bali](/images/adventures/moto-south.jpg)

The South Bali traveling trip is a guided scooter day to **cliff temples and Melasti**, priced at **IDR ${MOTORBIKE_SOUTH_IDR.toLocaleString("id-ID")} promo per scooter** (was ${MOTORBIKE_SOUTH_LIST_IDR.toLocaleString("id-ID")}). Stops: Tanah Lot, Uluwatu, GWK, and Melasti Beach. Kedonganan seafood dinner is optional and paid separately. Temple tickets stay extra. This is still a public-road ${MOTORBIKE_ENGINE} day — not a private driver circuit and not Sedang ATV. If we collect you from Canggu, Jimbaran, or Nusa Dua, add the **IDR ${MOTORBIKE_SOUTH_SHUTTLE_IDR.toLocaleString("id-ID")} shuttle once per booking**.

### North Bali Traveling Trip — IDR ${MOTORBIKE_NORTH_IDR.toLocaleString("id-ID")} / scooter

![Ulun Danu Beratan lake temple in North Bali](/images/adventures/moto-north.jpg)

The North Bali traveling trip is the **longest western scooter loop**, priced at **IDR ${MOTORBIKE_NORTH_IDR.toLocaleString("id-ID")} promo per scooter** (was ${MOTORBIKE_NORTH_LIST_IDR.toLocaleString("id-ID")}). Stops: Sangeh Monkey Sanctuary, Leke-Leke Waterfall, Beratan Lake & Temple, and Jatiluwih. Tickets and lunch stay on you. Expect more saddle time than the Ubud day. Ride yourself (IDP recommended) or pillion. Pickup at your chosen area — not island-wide jeep pickup and not the IDR 400,000 ATV surcharge.

### East Bali Traveling Trip — IDR ${MOTORBIKE_EAST_IDR.toLocaleString("id-ID")} / scooter

![Tirta Gangga water palace stepping stones in East Bali](/images/adventures/moto-east.jpg)

The East Bali traveling trip is Sekar Bali Activity’s **highest published scooter promo** — **IDR ${MOTORBIKE_EAST_IDR.toLocaleString("id-ID")} per bike** (was ${MOTORBIKE_EAST_LIST_IDR.toLocaleString("id-ID")}). Stops: Tukad Cepung Waterfall, Besakih Mother Temple, Tirta Gangga, Taman Ujung Water Palace, and Virgin Beach. Attraction tickets are paid on site. This is a long public-road day on a ${MOTORBIKE_ENGINE}, not a dirt-bike enduro and not a private car. Ride or pillion. Pickup at your chosen area.

### Good to know
- Motorbikes are ${MOTORBIKE_ENGINE}s.
- Promo is per scooter and excludes attraction entrance tickets. Ubud promo **IDR ${MOTORBIKE_UBUD_IDR.toLocaleString("id-ID")}** (was ${MOTORBIKE_UBUD_LIST_IDR.toLocaleString("id-ID")}); East promo **IDR ${MOTORBIKE_EAST_IDR.toLocaleString("id-ID")}** (was ${MOTORBIKE_EAST_LIST_IDR.toLocaleString("id-ID")}).
- Pickup is at your chosen area — not free Ubud cycling/cooking pickup, not island-wide jeep pickup, and not the IDR 400,000 adventure surcharge.
- Shuttle from **${MOTORBIKE_SOUTH_SHUTTLE_AREAS}** is **IDR ${MOTORBIKE_SOUTH_SHUTTLE_IDR.toLocaleString("id-ID")} once per booking**. Skip it if your pin is already in the ride area.
- An International Driving Permit is recommended if you ride. Say pillion on WhatsApp if you do not want to drive.

Message WhatsApp with your **date, pickup pin, destination, ride or pillion**, and whether you need the Canggu / Jimbaran / Nusa Dua shuttle. Add scooters first on the [motorbike tour calculator](/planners/motorbike-tour-price).`,
    highlights: [
      "125–160cc automatic motorbikes/scooters",
      "Ubud promo IDR 450K (was 550K) · East promo IDR 800K (was 900K)",
      "Ride yourself (IDP recommended) or pillion",
      "Pickup at your chosen area · Canggu / Jimbaran / Nusa Dua shuttle IDR 650K",
      "Not Sedang ATV and not a private car day",
    ],
    included: [
      "Motorbike/scooter rental (125–160cc)",
      "Fuel for the route",
      "Local English-speaking guide",
      "Quality helmet",
      "Bottled water",
      "Pickup at your chosen area",
    ],
    notIncluded: [
      "Attraction entrance tickets (not included)",
      "Lunch & personal expenses",
      "Gratuities",
      `Shuttle from ${MOTORBIKE_SOUTH_SHUTTLE_AREAS} (IDR ${MOTORBIKE_SOUTH_SHUTTLE_IDR.toLocaleString("id-ID")} once per booking)`,
    ],
    activityOptions: [
      { name: "Ubud Traveling Trip", priceDiff: 0, description: `Per scooter (${MOTORBIKE_ENGINE}) · Rice terrace, Ulun Petanu waterfall, Gunung Kawi Tampaksiring, Bali Umah Kuno & Monkey Forest` },
      { name: "Ubud Waterfall Trip", priceDiff: MOTORBIKE_WATERFALL_IDR - MOTORBIKE_UBUD_IDR, description: `Per scooter (${MOTORBIKE_ENGINE}) · Kanto Lampo, Tibumana, Suwat, Tukad Cepung & Tegenungan waterfalls` },
      { name: "Kintamani Traveling Trip", priceDiff: MOTORBIKE_KINTAMANI_IDR - MOTORBIKE_UBUD_IDR, description: `Per scooter (${MOTORBIKE_ENGINE}) · Sunrise peak view, Pura Jati Segara, optional hot spring, Penglipuran Village & Tukad Cepung Waterfall` },
      { name: "South Bali Traveling Trip", priceDiff: MOTORBIKE_SOUTH_IDR - MOTORBIKE_UBUD_IDR, description: `Per scooter (${MOTORBIKE_ENGINE}) · Tanah Lot, Uluwatu, GWK, Melasti Beach & optional Kedonganan seafood sunset dinner` },
      { name: "North Bali Traveling Trip", priceDiff: MOTORBIKE_NORTH_IDR - MOTORBIKE_UBUD_IDR, description: `Per scooter (${MOTORBIKE_ENGINE}) · Sangeh Monkey Sanctuary, Leke-Leke Waterfall, Beratan Lake & Temple, Jatiluwih rice terrace` },
      { name: "East Bali Traveling Trip", priceDiff: MOTORBIKE_EAST_IDR - MOTORBIKE_UBUD_IDR, description: `Per scooter (${MOTORBIKE_ENGINE}) · Tukad Cepung Waterfall, Besakih, Tirta Gangga, Taman Ujung Water Palace & Virgin Beach` },
    ],
    itinerary: [
      {
        id: "iti-moto-1",
        time: "Morning",
        title: "Pickup & Safety Briefing",
        description: "Your guide meets you at your chosen pickup point, fits your helmet, and outlines the route for your selected destination. If you booked the Canggu / Jimbaran / Nusa Dua shuttle, the car collects you first.",
      },
      {
        id: "iti-moto-2",
        time: "Late Morning",
        title: "First temples, waterfalls, or viewpoints",
        description: "Ride the 125–160cc scooter to the first stops on your chosen route — rice terrace, waterfall, temple, or coast. Entrance tickets are paid on site and are not in the scooter promo.",
      },
      {
        id: "iti-moto-3",
        time: "Midday",
        title: "Local Lunch Stop",
        description: "Pause at a scenic local warung to refuel with authentic Balinese food (own expense).",
      },
      {
        id: "iti-moto-4",
        time: "Afternoon",
        title: "Afternoon stops on your chosen route",
        description: "Continue the rest of that destination’s list — remaining waterfalls, temples, villages, or beach — at a pace the group can hold. Tickets stay extra.",
      },
      {
        id: "iti-moto-5",
        time: "Evening",
        title: "Return to Pickup Point",
        description: "Wind back through the countryside and return to your pickup point.",
      },
    ],
    addons: [],
    faqs: [
      {
        id: "faq-moto-1",
        question: "What kind of motorbike do you use?",
        answer: "Comfortable 125–160cc automatic motorbikes/scooters — easy to ride and well suited to Bali's roads. This is not a dirt-bike enduro and not the Sedang ATV.",
      },
      {
        id: "faq-moto-2",
        question: "How is the price calculated?",
        answer: `Promo rates are per scooter by destination: Ubud IDR ${MOTORBIKE_UBUD_IDR.toLocaleString("id-ID")} (was ${MOTORBIKE_UBUD_LIST_IDR.toLocaleString("id-ID")}), Ubud Waterfall IDR ${MOTORBIKE_WATERFALL_IDR.toLocaleString("id-ID")} (was ${MOTORBIKE_WATERFALL_LIST_IDR.toLocaleString("id-ID")}), Kintamani IDR ${MOTORBIKE_KINTAMANI_IDR.toLocaleString("id-ID")} (was ${MOTORBIKE_KINTAMANI_LIST_IDR.toLocaleString("id-ID")}), South Bali IDR ${MOTORBIKE_SOUTH_IDR.toLocaleString("id-ID")} (was ${MOTORBIKE_SOUTH_LIST_IDR.toLocaleString("id-ID")}), North Bali IDR ${MOTORBIKE_NORTH_IDR.toLocaleString("id-ID")} (was ${MOTORBIKE_NORTH_LIST_IDR.toLocaleString("id-ID")}), and East Bali IDR ${MOTORBIKE_EAST_IDR.toLocaleString("id-ID")} (was ${MOTORBIKE_EAST_LIST_IDR.toLocaleString("id-ID")}). The promo is the bookable charge — we did not lower it. Attraction entrance tickets and lunch are not included. Shuttle from ${MOTORBIKE_SOUTH_SHUTTLE_AREAS} is IDR ${MOTORBIKE_SOUTH_SHUTTLE_IDR.toLocaleString("id-ID")} once per booking.`,
      },
      {
        id: "faq-moto-3",
        question: "Which destinations can I choose?",
        answer: "Ubud, Ubud Waterfall, Kintamani, South Bali, North Bali, or East Bali. Each trip is planned around that region's best spots — temples, waterfalls, rice terraces, and beaches.",
      },
      {
        id: "faq-moto-4",
        question: "Do I ride myself, and do I need an IDP?",
        answer: "A local English-speaking guide leads the way. You can ride your own scooter — an International Driving Permit is recommended — or ride pillion with a driver. Say which on WhatsApp.",
      },
      {
        id: "faq-moto-5",
        question: "Is pickup included and are tickets extra?",
        answer: `Pickup is at your chosen area — share the pin when booking. That meet is in the scooter promo. It is not free Ubud cycling/cooking pickup and not the IDR 400,000 adventure surcharge. Shuttle from ${MOTORBIKE_SOUTH_SHUTTLE_AREAS} is IDR ${MOTORBIKE_SOUTH_SHUTTLE_IDR.toLocaleString("id-ID")} once per booking. Attraction entrance tickets are paid on site.`,
      },
      {
        id: "faq-moto-shuttle",
        question: "How much is the shuttle from Canggu, Jimbaran, or Nusa Dua?",
        answer: `IDR ${MOTORBIKE_SOUTH_SHUTTLE_IDR.toLocaleString("id-ID")} once per booking when we collect you from Canggu, Jimbaran, or Nusa Dua. It is not the IDR 400,000 ATV/rafting surcharge and not island-wide jeep pickup. Skip it if your pin is already in the ride area. Tickets and lunch stay extra.`,
      },
      {
        id: "faq-moto-jp-cn",
        question: "Can Japanese, Korean, Chinese, or Middle East visitors book this in English?",
        answer: "Yes. The website, WhatsApp booking, and published prices stay in English and Indonesian rupiah. Guides speak English. You do not need Japanese, Korean, Chinese, or Arabic on the form. Ride yourself with an International Driving Permit, or say pillion. If you stay in Canggu, Jimbaran, or Nusa Dua, the shuttle is IDR 650,000 once per booking. https://www.sekarbaliactivity.com/blog/bali-tours-for-japanese-chinese-travelers-2026",
      },
      {
        id: "faq-moto-6",
        question: "Is this the same as a private car day or the Ubud ATV?",
        answer: "No. The Full Day Ubud Tour is a private car tour priced per person — IDR 600,000 for one guest, IDR 350,000 each for 4+. ATV at All New Bali Adventure is a jungle-mud quad from IDR 750,000 with lunch included. This is a public-road scooter day. Tickets stay extra here and on the car.",
      },
    ],
    reviews: [],
  },
  {
    id: UTV_BUGGY_SLUG,
    title: "UTV at Bali Buggy Adventures",
    slug: UTV_BUGGY_SLUG,
    category: "adventure",
    area: UTV_BUGGY_AREA,
    venue: UTV_BUGGY_VENUE,
    pickup: "Quoted on WhatsApp or self-meet",
    duration: UTV_BUGGY_DURATION,
    basePrice: UTV_BUGGY_SINGLE_IDR,
    recommendedByTravelersPercent: 96,
    seoTitle: "UTV Buggy Bali | Promo 850K · Tandem 1.1M",
    seoDescription:
      "Bali Buggy Adventures in Pemogan: 1-hour 7 km UTV. Lunch included. Promo single IDR 850,000 · tandem 1,100,000. WhatsApp.",
    heroImage: {
      url: "/images/adventures/utv-buggy-ricefield.jpg",
      alt: "Two UTV buggies splashing through a muddy ricefield track in Bali",
      width: 1600,
      height: 1000,
    },
    gallery: [
      {
        url: "/images/adventures/utv-buggy-ricefield.jpg",
        alt: "UTV buggies on a muddy ricefield track",
      },
      {
        url: "/images/adventures/utv-buggy-mud-splash.jpg",
        alt: "UTV buggy driver giving a thumbs-up through mud spray",
      },
      {
        url: "/images/adventures/utv-buggy-crocodile-gate.jpg",
        alt: "UTV buggy driving through the crocodile water-gate on the track",
      },
    ],
    shortDescription:
      "Bali Buggy Adventures in Pemogan, South Denpasar. About 1 hour / 7 km automatic UTV. Lunch included. Promo single IDR 850,000 · tandem IDR 1,100,000.",
    heroVideos: [...UTV_BUGGY_GUEST_VIDEOS],
    fullDescription: `**Want a 1-hour UTV, not a quad?** A **UTV buggy in Bali** with Sekar Bali Activity is a **sit-in automatic** ride at **[${UTV_BUGGY_VENUE}](${UTV_BUGGY_SITE})** in **Pemogan, South Denpasar** — about **1 hour on a 7 km** line: Crocodile Cave (Goa Buaya), water pits, rice fields, mud, circuit, fun speed, and jungle. Promo single **IDR ${UTV_BUGGY_SINGLE_IDR.toLocaleString("id-ID")}** (was ${UTV_BUGGY_SINGLE_LIST_IDR.toLocaleString("id-ID")}; driver 17+). Tandem **IDR ${UTV_BUGGY_TANDEM_IDR.toLocaleString("id-ID")}** (was ${UTV_BUGGY_TANDEM_LIST_IDR.toLocaleString("id-ID")}; passenger 6+). Lunch included. Guest ride clip sits under the hero photos.

> **Key Takeaways**
> - **Machine:** sit-in **automatic UTV** (steering wheel + cabin) — **not** a Sedang sit-on ATV quad
> - **Clock / distance:** about **1 hour** · **7 km** · Crocodile Cave water-gate, rice fields, mud, circuit, jungle
> - **2026 promo:** single **IDR ${UTV_BUGGY_SINGLE_IDR.toLocaleString("id-ID")}** (was ${UTV_BUGGY_SINGLE_LIST_IDR.toLocaleString("id-ID")}) · tandem **IDR ${UTV_BUGGY_TANDEM_IDR.toLocaleString("id-ID")}** (was ${UTV_BUGGY_TANDEM_LIST_IDR.toLocaleString("id-ID")}) · lunch in the ticket
> - **Ages:** driver **17+** and able to drive · tandem passenger **6+**
> - **Where:** ${UTV_BUGGY_ADDRESS} · hotel pickup **quoted** or self-meet

**Track / self-meet:** ${UTV_BUGGY_ADDRESS}. [Open in Maps](${UTV_BUGGY_MAP_URL}). Hotel pickup is **quoted** — do not assume it is in the from-price.

This is **not** [Sedang ATV](/tours/bali-atv-adventure) at All New Bali Adventure. Side-by-side: [ATV vs UTV](/blog/bali-atv-vs-utv-buggy-2026).

### What does the UTV track look like?

The published **7 km** line at Bali Buggy Adventures runs **Crocodile Cave (Goa Buaya)**, water pits, rice fields, mud, a speed circuit, and jungle. Crocodile Cave here is a **water-gate on the track**, not Kuber’s 400 m Payangan tunnel. Play the **guest ride clip** under the hero for real mud and ricefield pace before you WhatsApp.

### 2026 promo prices
| Rig | Promo | Was | Who |
|-----|-------|-----|-----|
| **Single UTV** | **IDR ${UTV_BUGGY_SINGLE_IDR.toLocaleString("id-ID")}** | ${UTV_BUGGY_SINGLE_LIST_IDR.toLocaleString("id-ID")} | One rider (driver, 17+) |
| **Tandem UTV** | **IDR ${UTV_BUGGY_TANDEM_IDR.toLocaleString("id-ID")}** | ${UTV_BUGGY_TANDEM_LIST_IDR.toLocaleString("id-ID")} | Two guests on one buggy (passenger 6+) |

### Already included
- Welcome drink
- Towel, soap, and shower
- Locker
- Insurance
- Lunch (fried rice or fried noodles)
- Safety gear (helmet and boots)
- Professional instructor

Hotel pickup is **quoted**. We book the seat; the track crew runs the briefing.

### Terms
1. The guest who **drives** must be able to drive.
2. Minimum age: **17** (driver) · **6** (passenger).
3. The buggy is **automatic** — easy to drive.
4. Duration about **1 hour** on a **7 km** track.
5. Track: Crocodile Cave, water pits, rice fields, mud, circuit, fun speed, jungle.

WhatsApp **date, guest count, and single or tandem**. No payment to inquire.`,
    highlights: [
      "About 1 hour · 7 km automatic UTV",
      "Crocodile Cave, rice fields, mud, circuit, fun speed, jungle",
      "Lunch (fried rice / fried noodles) plus welcome drink, locker, shower",
      "Driver 17+ · passenger 6+ · not Sedang ATV",
      "Guest ride clip on this page",
    ],
    included: [
      "Welcome drink",
      "Towel, soap, and shower",
      "Locker",
      "Insurance",
      "Lunch (fried rice or fried noodles)",
      "Safety gear (helmet and boots)",
      "Professional instructor",
    ],
    notIncluded: [
      "Hotel pickup unless quoted",
      "Sedang ATV tickets (different venue)",
    ],
    itinerary: [
      {
        id: "iti-utv-1",
        time: "Arrive",
        title: "Briefing + kit",
        description: "Welcome drink, helmet and boots, single or tandem. Driver must be 17+ and able to drive.",
      },
      {
        id: "iti-utv-2",
        time: "About 1 hour",
        title: "7 km track",
        description: "Crocodile Cave, water pits, rice fields, mud, circuit, fun speed, jungle.",
      },
      {
        id: "iti-utv-3",
        time: "Finish",
        title: "Lunch + shower",
        description: "Fried rice or fried noodles. Towel, soap, locker, rinse off the mud.",
      },
    ],
    activityOptions: [
      {
        name: "Single UTV Buggy",
        priceDiff: 0,
        description: `IDR ${UTV_BUGGY_SINGLE_IDR.toLocaleString("id-ID")} · 1 rider · about 1 hour / 7 km`,
      },
      {
        name: "Tandem UTV Buggy",
        priceDiff: UTV_BUGGY_TANDEM_IDR - UTV_BUGGY_SINGLE_IDR,
        description: `IDR ${UTV_BUGGY_TANDEM_IDR.toLocaleString("id-ID")} · 2 guests on one buggy · about 1 hour / 7 km`,
      },
    ],
    addons: [],
    faqs: [
      {
        id: "faq-utv-1",
        question: "How much is the UTV buggy?",
        answer:
          `Promo single UTV is IDR ${UTV_BUGGY_SINGLE_IDR.toLocaleString("id-ID")} (was ${UTV_BUGGY_SINGLE_LIST_IDR.toLocaleString("id-ID")}, one rider). Tandem is IDR ${UTV_BUGGY_TANDEM_IDR.toLocaleString("id-ID")} (was ${UTV_BUGGY_TANDEM_LIST_IDR.toLocaleString("id-ID")}) for two guests sharing one buggy. About 1 hour on a 7 km automatic track. Lunch (fried rice or fried noodles) is included. Pickup is quoted. WhatsApp — no payment to inquire.`,
      },
      {
        id: "faq-utv-2",
        question: "What is included?",
        answer:
          "Welcome drink; towel, soap, and shower; locker; insurance; lunch (fried rice or fried noodles); helmet and boots; and a professional instructor. Hotel pickup is not in the from-price unless we quote it.",
      },
      {
        id: "faq-utv-3",
        question: "What is the minimum age?",
        answer:
          "The driver must be 17 or older and able to drive. A passenger can be 6 or older on a tandem buggy. The buggy is automatic.",
      },
      {
        id: "faq-utv-4",
        question: "Is this the same as your Ubud ATV?",
        answer:
          "No. ATV at All New Bali Adventure in Sedang is a quad-bike jungle-mud ticket from IDR 750,000. This is a sit-in automatic UTV at Bali Buggy Adventures in Pemogan, South Denpasar, for about 1 hour / 7 km. Compare: https://www.sekarbaliactivity.com/blog/bali-atv-vs-utv-buggy-2026",
      },
      {
        id: "faq-utv-5",
        question: "Where is Bali Buggy Adventures?",
        answer:
          "Gg. Merta Shanti No.20 A, Pemogan, Denpasar Selatan, Kota Denpasar, Bali 80221. Venue site: https://balibuggyadventures.com. We book the ticket on WhatsApp; pickup is quoted or self-meet at that pin.",
      },
      {
        id: "faq-utv-6",
        question: "Is hotel pickup included?",
        answer:
          "Usually not in the from-price. We quote a private driver or you self-meet. Say your hotel area on WhatsApp.",
      },
      {
        id: "faq-utv-7",
        question: "What does the UTV ride look like?",
        answer:
          "About 1 hour on a 7 km automatic track at Bali Buggy Adventures in Pemogan: Crocodile Cave water-gate, water pits, rice fields, mud, circuit, fun speed, and jungle. A guest WhatsApp ride clip plays under the hero photos on this page so you can see the pace before you book.",
      },
    ],
    reviews: [],
  },
  {
    id: KECAK_SLUG,
    title: "Kecak Dance at Pura Dalem Kutuh Kaja, Ubud",
    slug: KECAK_SLUG,
    category: "culture",
    area: "Kutuh Kaja / Ubud",
    venue: `${KECAK_VENUE.name} — Jl. Tirta Tawar`,
    isTopPick: true,
    pickup: "Self-meet free · about 10 minutes on foot · shuttle IDR 400,000 Ubud / 650,000 south",
    duration: "1 Hour (19:00–20:00)",
    basePrice: KECAK_PRICE_IDR,
    childPrice: KECAK_PRICE_IDR,
    seoTitle: "Kecak Dance Ubud | Pura Dalem · Sun & Tue 100K",
    seoDescription:
      "Sunday and Tuesday Kecak at Pura Dalem Gede Kutuh Kaja, Jl. Tirta Tawar, Ubud. IDR 100,000 adult or child. English Ramayana. 10-minute walk or shuttle.",
    heroImage: KECAK_PHOTOS[0],
    gallery: [...KECAK_PHOTOS],
    heroThumbnails: [KECAK_PHOTOS[1]],
    shortDescription:
      "Sunday and Tuesday Kecak and fire dance in the Pura Dalem courtyard at Kutuh Kaja, central Ubud. IDR 100,000 per person. English telling of the Ramayana. About a 10-minute walk, or the usual hotel shuttle.",
    fullDescription: `**Want the Kecak inside a living Ubud temple, not the cliff sunset at Uluwatu?** This is the **Sunday and Tuesday** show at **${KECAK_VENUE.name}**, **${KECAK_VENUE.address}**. It runs **${KECAK_SHOW_WINDOW}**. The Sekar booking rate is **IDR ${KECAK_PRICE_IDR.toLocaleString("id-ID")} per person**, adult or child. [Open the pin](${KECAK_VENUE.mapUrl}).

### Why this night feels like Ubud
The courtyard sits in the middle of the temple banjar: a sacred **Pura Dalem**, a local chorus, and a story of Balinese life that most visitors never hear because they only know the Uluwatu name. Come around **18:30** and walk the temple before you sit. The chant, the fire, and the characters happen in that shrine. Guests talk about it on the walk back because the setting is close, quiet, and not a tourist amphitheater.

An **English explanation** runs with the performance so you can follow the **Ramayana** — Hanoman, Rama, Sinta, and Ravana — while the Kecak stays the Kecak.

### Getting there
Self-meet is free. From central Ubud it is about a **10-minute walk**. There is **parking for a big car**. A private shuttle is **IDR 400,000** from Ubud or **IDR 650,000** from the south coast, once per booking. The driver waits through the show.

### Not the Uluwatu show
Uluwatu is a daily sunset cliff amphitheater. Its show ticket is about **IDR ${ULUWATU_KECAK_ADULT_IDR.toLocaleString("id-ID")}** for adults, and the temple entrance is extra ([uluwatutemple.id](https://uluwatutemple.id/uluwatu-kecak-dance)). This ticket is **IDR 100,000**, **${KECAK_DAYS_LABEL} only**, in central Ubud. Full comparison: [Ubud Kecak vs Uluwatu](/blog/ubud-kecak-vs-uluwatu-2026).

Cover shoulders and knees. Women who are menstruating are asked not to enter the inner temple space. Book on WhatsApp — **no payment to inquire**.`,
    highlights: [
      "Sunday and Tuesday, 19:00–20:00",
      "Pura Dalem courtyard in central Ubud",
      "English telling of the Ramayana Kecak",
      "IDR 100,000 adult or child",
      "About a 10-minute walk, or hotel shuttle",
    ],
    included: [
      "Kecak and fire dance seat",
      "English explanation of the Ramayana",
      "Time in the Pura Dalem courtyard before the show",
    ],
    notIncluded: [
      "Hotel shuttle (IDR 400,000 Ubud / 650,000 south) — self-meet is free",
      "Dinner",
      "Uluwatu temple or Uluwatu Kecak tickets",
    ],
    itinerary: [
      {
        id: "kecak-arrive",
        time: "18:30",
        title: "Arrive at Pura Dalem",
        description:
          "Walk the temple courtyard at Kutuh Kaja. Self-meet is about 10 minutes on foot from central Ubud, or the shuttle drops you at the pin. Parking fits a big car.",
      },
      {
        id: "kecak-show",
        time: "19:00",
        title: "Kecak and fire",
        description:
          "One hour. The chorus, the Ramayana characters, and the fire circle, with an English explanation so the story is clear.",
      },
      {
        id: "kecak-return",
        time: "20:00",
        title: "Walk or shuttle back",
        description: "The show ends around 20:00. Walk back into Ubud, or the same car is waiting.",
      },
    ],
    addons: [],
    faqs: [
      {
        id: "faq-kecak-1",
        question: "When and where is the Ubud Kecak?",
        answer: `Sunday and Tuesday only, ${KECAK_SHOW_WINDOW}, at ${KECAK_VENUE.name}, ${KECAK_VENUE.address}. Map: ${KECAK_VENUE.mapUrl}`,
      },
      {
        id: "faq-kecak-2",
        question: "How much is the Kecak at Kutuh Kaja?",
        answer:
          "IDR 100,000 per person. The adult price and the child price are the same. That is the Sekar booking rate for this show.",
      },
      {
        id: "faq-kecak-3",
        question: "Can I walk there from Ubud?",
        answer:
          "Yes. Self-meet is free and the walk from central Ubud is about 10 minutes. Parking fits a big car. Hotel shuttle is IDR 400,000 from Ubud or IDR 650,000 from the south coast, once per booking.",
      },
      {
        id: "faq-kecak-4",
        question: "How is this different from the Uluwatu Kecak?",
        answer:
          "Uluwatu is a daily sunset show on a south-Bali cliff. The Uluwatu show ticket is about IDR 150,000 for adults, and temple entrance is extra. This show is Sunday and Tuesday at 19:00 inside Pura Dalem in central Ubud, at IDR 100,000, with an English telling of the legend. https://www.sekarbaliactivity.com/blog/ubud-kecak-vs-uluwatu-2026",
      },
      {
        id: "faq-kecak-5",
        question: "Is the story explained in English?",
        answer:
          "Yes. The performance includes an English explanation of the Ramayana so guests can follow Hanoman, Rama, Sinta, and Ravana while the Kecak chorus and fire dance continue.",
      },
      {
        id: "faq-kecak-shuttle",
        question: PRIVATE_SHUTTLE_FAQ_QUESTION,
        answer: privateShuttleFaqAnswer("optional"),
      },
    ],
    reviews: [],
  },
  ...PARK_WORKSHOP_TOURS,
  NUSA_PENIDA_TOUR,
  JAPANESE_GUIDE_TOUR,
]

export function getTourBySlug(slug: string): Tour | undefined {
  return TOURS.find((tour) => tour.slug === slug)
}

export function getAllTourSlugs(): string[] {
  return TOURS.map((tour) => tour.slug)
}

export function getTourCategoryLabel(category: TourCategoryId): string {
  return TOUR_CATEGORY_LABELS[category]
}

export function getToursByCategory(category: TourCategoryId): Tour[] {
  return TOURS.filter((tour) => tour.category === category)
}

export function getTopPickTours(): Tour[] {
  return TOURS.filter((tour) => tour.isTopPick)
}

export function getTravelerRecommendPercent(slug: string): number | undefined {
  return getTourBySlug(slug)?.recommendedByTravelersPercent
}

export function searchTours(query: string, limit = 8): Tour[] {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
  if (terms.length === 0) return []

  const matches = TOURS.map((tour) => {
    const ja = TOUR_JA[tour.slug]
    const haystack = [
      tour.title,
      tour.shortDescription,
      tour.area ?? "",
      TOUR_CATEGORY_LABELS[tour.category],
      ja?.title ?? "",
      ja?.short ?? "",
      ...tour.highlights,
    ]
      .join(" ")
      .toLowerCase()

    const matchedTerms = terms.filter((term) => haystack.includes(term)).length
    return { tour, matchedTerms }
  }).filter((entry) => entry.matchedTerms > 0)

  // Rank tours that match more of the typed words higher, so multi-word
  // queries (e.g. "atv ubud tour") still surface the best match even when
  // no single field contains that exact phrase verbatim.
  matches.sort((a, b) => b.matchedTerms - a.matchedTerms)

  return matches.slice(0, limit).map((entry) => entry.tour)
}
