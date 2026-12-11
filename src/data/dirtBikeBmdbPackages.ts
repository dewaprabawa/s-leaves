/**
 * Extra Bali Mountain Dirt Bike Adventure packages scraped from balimountaindirtbike.com
 * (2026). Day tours keep hotel shuttle optional; multi-day + riding course follow host
 * inclusions (hotel nights / first–last-day transfer baked into the published rate).
 */

import type { Tour } from "@/data/tours"
import {
  KINTAMANI_DIRT_BIKE_ADDRESS,
  KINTAMANI_DIRT_BIKE_HOST,
  KINTAMANI_DIRT_BIKE_MAP_URL,
  KINTAMANI_DIRT_BIKE_SHUTTLE_IDR,
  KINTAMANI_DIRT_BIKE_SOLO_EXTRA_IDR,
} from "@/data/dirtBikeHost"

/** Host day-tour bike ladder (YZ listed at KTM price on route pages). */
export const BMDB_DAY_BIKE_PRICES = {
  klx150: 1_850_000,
  klx230: 2_500_000,
  yz250: 3_600_000,
  ktm: 3_600_000,
} as const

export const BMDB_2DAY_PRICES = {
  klx150: 4_000_000,
  klx230: 6_000_000,
  ktmYz: 8_000_000,
} as const

export const BMDB_3DAY_PRICES = {
  klx150: 6_000_000,
  klx230: 9_000_000,
  ktmYz: 12_000_000,
} as const

/** From-price: 3-hour Tabanan KLX 150 riding course. */
export const BMDB_COURSE_FROM_IDR = 1_500_000
export const BMDB_COURSE_SOLO_EXTRA_IDR = 500_000

export const DIRT_BIKE_DAY_ROUTE_SLUGS = [
  "dirt-bike-kintamani-black-lava",
  "dirt-bike-kintamani-forest",
  "dirt-bike-agung-red-river",
  "dirt-bike-savana-beach",
  "dirt-bike-batur-sunrise",
] as const

export const DIRT_BIKE_PACKAGE_SLUGS = [
  ...DIRT_BIKE_DAY_ROUTE_SLUGS,
  "dirt-bike-bali-2-days",
  "dirt-bike-bali-3-days",
  "dirt-bike-riding-course",
] as const

export type DirtBikePackageSlug = (typeof DIRT_BIKE_PACKAGE_SLUGS)[number]

export function isDirtBikeDayRoute(slug: string): boolean {
  return (DIRT_BIKE_DAY_ROUTE_SLUGS as readonly string[]).includes(slug)
}

export function isDirtBikeMultiDay(slug: string): boolean {
  return slug === "dirt-bike-bali-2-days" || slug === "dirt-bike-bali-3-days"
}

export function isDirtBikeRidingCourse(slug: string): boolean {
  return slug === "dirt-bike-riding-course"
}

const idr = (n: number) => n.toLocaleString("id-ID")

function hero(slug: string, alt: string) {
  return {
    url: `/images/adventures/${slug}.jpg`,
    alt,
    width: 1600,
    height: 1000,
  }
}

function dayFaqs(
  slug: string,
  title: string,
  routeBlurb: string,
  extra?: { question: string; answer: string },
) {
  const faqs = [
    {
      id: `faq-${slug}-1`,
      question: `How much is ${title}?`,
      answer: `From IDR ${idr(BMDB_DAY_BIKE_PRICES.klx150)} per rider (KLX/CRF 150) with Sekar Bali Activity — hosted by ${KINTAMANI_DIRT_BIKE_HOST}. KLX 230 IDR ${idr(BMDB_DAY_BIKE_PRICES.klx230)}; YZ 250 or KTM 250–350 IDR ${idr(BMDB_DAY_BIKE_PRICES.ktm)}. ${routeBlurb} WhatsApp guest count and date — no payment to inquire.`,
    },
    {
      id: `faq-${slug}-2`,
      question: "Is hotel pickup included?",
      answer: `No — pick-up & drop-off is not in the bike price. Hotel shuttle is IDR ${idr(KINTAMANI_DIRT_BIKE_SHUTTLE_IDR)} once per booking, or free self-meet at ${KINTAMANI_DIRT_BIKE_HOST} in Suter. Solo riders add IDR ${idr(KINTAMANI_DIRT_BIKE_SOLO_EXTRA_IDR)}.`,
    },
    {
      id: `faq-${slug}-3`,
      question: "Do you operate this dirt bike yourselves?",
      answer: `No. We book the published ${KINTAMANI_DIRT_BIKE_HOST} ticket and confirm it on WhatsApp — the same desk as ATV, cooking, and the Batur jeep. Their guide leads the track.`,
    },
  ]
  if (extra) faqs.push({ id: `faq-${slug}-4`, ...extra })
  return faqs
}

function dayBikeOptions() {
  const p = BMDB_DAY_BIKE_PRICES
  return [
    {
      name: "KLX / CRF 150cc",
      priceDiff: 0,
      description: `IDR ${idr(p.klx150)} per rider`,
    },
    {
      name: "KLX 230cc",
      priceDiff: p.klx230 - p.klx150,
      description: `IDR ${idr(p.klx230)} per rider`,
    },
    {
      name: "YZ 250cc",
      priceDiff: p.yz250 - p.klx150,
      description: `IDR ${idr(p.yz250)} per rider`,
    },
    {
      name: "KTM 250 / 300 / 350cc",
      priceDiff: p.ktm - p.klx150,
      description: `IDR ${idr(p.ktm)} per rider · clutch / off-road riders`,
    },
  ]
}

const DAY_INCLUDED = [
  "International-standard safety riding gear (head to toe)",
  "Cold drinks, coffee/tea, refreshment fruit, and lunch",
  "Motorcycle damage insurance and riding-gear cover",
  "Welcome drink",
  "Fuel",
  "All track entry tickets",
  "Guide / leader / sweeper",
  "Documentation by phone",
]

const DAY_NOT_INCLUDED = [
  `Hotel shuttle (IDR ${idr(KINTAMANI_DIRT_BIKE_SHUTTLE_IDR)} per booking) — or self-meet in Suter`,
  `Solo-rider surcharge (IDR ${idr(KINTAMANI_DIRT_BIKE_SOLO_EXTRA_IDR)}) when booking alone`,
  "Personal travel insurance",
  "Tips",
]

function dayTour(opts: {
  slug: string
  title: string
  seoTitle: string
  seoDescription: string
  area: string
  shortDescription: string
  routeHeading: string
  routeBody: string
  itinerary: { time: string; title: string; description: string }[]
  imageSlug: string
  imageAlt: string
  galleryExtras?: { slug: string; alt: string }[]
  extraFaq?: { question: string; answer: string }
  routeFaqBlurb: string
}): Tour {
  const image = hero(opts.imageSlug, opts.imageAlt)
  const gallery = [
    image,
    ...(opts.galleryExtras ?? []).map((extra) => hero(extra.slug, extra.alt)),
  ]
  const p = BMDB_DAY_BIKE_PRICES
  return {
    id: opts.slug,
    title: opts.title,
    slug: opts.slug,
    category: "adventure",
    area: opts.area,
    venue: `${KINTAMANI_DIRT_BIKE_HOST} · Suter, Kintamani`,
    pickup: `Hotel shuttle IDR ${idr(KINTAMANI_DIRT_BIKE_SHUTTLE_IDR)} per booking, or self-meet in Suter`,
    recommendedByTravelersPercent: 95,
    duration: "About 8 hours",
    basePrice: p.klx150,
    seoTitle: opts.seoTitle,
    seoDescription: opts.seoDescription,
    heroImage: image,
    gallery,
    shortDescription: opts.shortDescription,
    fullDescription: `A **guided full-day dirt-bike ride** (~8 hours) hosted by **${KINTAMANI_DIRT_BIKE_HOST}** (${KINTAMANI_DIRT_BIKE_ADDRESS}). Sekar Bali Activity books the seat; their guide leads the track.

### ${opts.routeHeading}
${opts.routeBody}

### What the bike price includes
- **Safety equipment** — international-standard riding gear from head to toe
- **Food & drink** — cold drinks, coffee/tea, refreshment fruit, and lunch
- **Bike insurance** — motorcycle damage insurance and riding gear cover
- Fuel, track tickets, guide / leader / sweeper, and phone documentation

**Pick-up & drop-off is not included** in the bike price. Add the hotel shuttle for **IDR ${idr(KINTAMANI_DIRT_BIKE_SHUTTLE_IDR)}** once per booking, or self-meet in Suter.

### Bike prices (IDR per rider)
| Bike | Price |
|---|---|
| KLX / CRF 150cc | ${idr(p.klx150)} |
| KLX 230cc | ${idr(p.klx230)} |
| YZ 250cc | ${idr(p.yz250)} |
| KTM 250 / 300 / 350cc | ${idr(p.ktm)} |

**All-in with shuttle:** one KLX/CRF 150 + hotel shuttle = **IDR ${idr(p.klx150 + KINTAMANI_DIRT_BIKE_SHUTTLE_IDR)}**. A **solo rider** adds **IDR ${idr(KINTAMANI_DIRT_BIKE_SOLO_EXTRA_IDR)}** (host surcharge).

Tell us **months on a clutch bike** so the guide matches beginner / intermediate / advanced lines. This is **not** Sedang ATV and **not** the Mount Batur sunrise jeep.`,
    highlights: [
      `Hosted by ${KINTAMANI_DIRT_BIKE_HOST}`,
      "Full day (~8 hours)",
      `KLX/CRF 150 from IDR ${idr(p.klx150)} · KTM/YZ IDR ${idr(p.ktm)}`,
      "Safety gear, lunch & drinks, bike insurance included",
      `Hotel shuttle IDR ${idr(KINTAMANI_DIRT_BIKE_SHUTTLE_IDR)} / booking or self-meet · solo +IDR ${idr(KINTAMANI_DIRT_BIKE_SOLO_EXTRA_IDR)}`,
    ],
    included: DAY_INCLUDED,
    notIncluded: DAY_NOT_INCLUDED,
    itinerary: opts.itinerary.map((item, i) => ({
      id: `iti-${opts.slug}-${i + 1}`,
      ...item,
    })),
    addons: [],
    faqs: dayFaqs(opts.slug, opts.title, opts.routeFaqBlurb, opts.extraFaq),
    reviews: [],
    activityOptions: dayBikeOptions(),
  }
}

function multiDayTour(opts: {
  slug: string
  title: string
  seoTitle: string
  seoDescription: string
  days: 2 | 3
  prices: { klx150: number; klx230: number; ktmYz: number }
  shortDescription: string
  fullDescription: string
  itinerary: { time: string; title: string; description: string }[]
  imageSlug: string
  imageAlt: string
  highlights: string[]
  included: string[]
  notIncluded: string[]
  extraFaq?: { question: string; answer: string }
}): Tour {
  const image = hero(opts.imageSlug, opts.imageAlt)
  const p = opts.prices
  const faqs = [
    {
      id: `faq-${opts.slug}-1`,
      question: `How much is the Bali ${opts.days}-day dirt bike?`,
      answer: `From IDR ${idr(p.klx150)} per rider (KLX/CRF 150) with Sekar Bali Activity — hosted by ${KINTAMANI_DIRT_BIKE_HOST}. KLX 230 IDR ${idr(p.klx230)}; KTM 250–350 or YZ 250 IDR ${idr(p.ktmYz)}. Package includes hotel nights, gear, lunch, bike insurance, fuel, and first/last-day hotel transfer as published by the host. WhatsApp — no payment to inquire.`,
    },
    {
      id: `faq-${opts.slug}-2`,
      question: "Is hotel pickup included on the multi-day dirt bike?",
      answer: `Yes on the published ${opts.days}-day package: hotel pick-up on day 1 and drop-off on the last day, plus daily transfer before/after the ride. Dinner and personal travel insurance stay extra.`,
    },
    {
      id: `faq-${opts.slug}-3`,
      question: "Do you operate this dirt bike yourselves?",
      answer: `No. We book the published ${KINTAMANI_DIRT_BIKE_HOST} multi-day ticket and confirm it on WhatsApp. Their guides lead every riding day.`,
    },
  ]
  if (opts.extraFaq) faqs.push({ id: `faq-${opts.slug}-4`, ...opts.extraFaq })

  return {
    id: opts.slug,
    title: opts.title,
    slug: opts.slug,
    category: "adventure",
    area: "Kintamani · East Bali",
    venue: `${KINTAMANI_DIRT_BIKE_HOST} · multi-day enduro`,
    pickup: "Hotel pick-up day 1 + drop-off last day (in package)",
    recommendedByTravelersPercent: 96,
    duration: `${opts.days} days`,
    basePrice: p.klx150,
    seoTitle: opts.seoTitle,
    seoDescription: opts.seoDescription,
    heroImage: image,
    gallery: [image],
    shortDescription: opts.shortDescription,
    fullDescription: opts.fullDescription,
    highlights: opts.highlights,
    included: opts.included,
    notIncluded: opts.notIncluded,
    itinerary: opts.itinerary.map((item, i) => ({
      id: `iti-${opts.slug}-${i + 1}`,
      ...item,
    })),
    addons: [],
    faqs,
    reviews: [],
    activityOptions: [
      {
        name: "KLX / CRF 150cc",
        priceDiff: 0,
        description: `IDR ${idr(p.klx150)} per rider`,
      },
      {
        name: "KLX 230cc",
        priceDiff: p.klx230 - p.klx150,
        description: `IDR ${idr(p.klx230)} per rider`,
      },
      {
        name: "KTM 250–350 / YZ 250",
        priceDiff: p.ktmYz - p.klx150,
        description: `IDR ${idr(p.ktmYz)} per rider`,
      },
    ],
  }
}

export const BMDB_EXTRA_DIRT_BIKE_TOURS: Tour[] = [
  dayTour({
    slug: "dirt-bike-kintamani-forest",
    title: "Dirt Bike — Kintamani Forest Full Day",
    seoTitle: "Kintamani Forest Dirt Bike | From IDR 1.85M",
    seoDescription:
      "Guided Kintamani pine-forest dirt bike with Bali Mountain Dirt Bike Adventure. KLX 150 1.85M to KTM 3.6M. Lunch, gear & insurance incl. Shuttle extra.",
    area: "Suter · Abang Hill · Kintamani",
    shortDescription:
      "Guided full-day dirt bike through Kintamani pine forest on the slopes of Abang Hill — Lake Batur viewpoints, temples, orange orchards. From IDR 1,850,000 (KLX/CRF 150). Lunch, gear, and bike insurance included. Hotel shuttle not included.",
    routeHeading: "Kintamani Forest route",
    routeBody:
      "Pine forest on the **Abang Hill** slopes with Lake Batur and mountain viewpoints from several angles. The line also passes temples, villages, sacred fountains, and **Kintamani orange orchards** — easy sections for first dirt days through more technical stretches for experienced riders.",
    routeFaqBlurb: "Pine forest + Abang Hill slopes with Lake Batur views.",
    imageSlug: "dirt-bike-pine-forest-pair-v2",
    imageAlt: "Group of dirt bike riders on a Kintamani forest trail",
    galleryExtras: [
      {
        slug: "dirt-bike-jungle-trail-rider-v2",
        alt: "Dirt bike rider on a jungle trail in Bali",
      },
      {
        slug: "dirt-bike-forest-group-three-v2",
        alt: "Three dirt bike riders posing on a Bali forest trail",
      },
    ],
    itinerary: [
      {
        time: "Morning",
        title: "Meet in Suter · gear up",
        description: `Welcome drink at ${KINTAMANI_DIRT_BIKE_HOST}. Bike fit, full safety gear, level check.`,
      },
      {
        time: "Morning–midday",
        title: "Pine forest + Abang slopes",
        description: "Forest tracks with Lake Batur and mountain viewpoints; orange orchard and village sections.",
      },
      {
        time: "Midday",
        title: "Lunch",
        description: "Sit-down lunch on the route with drinks and fruit (included).",
      },
      {
        time: "Afternoon",
        title: "Technical forest lines",
        description: "Harder stretches after lunch for riders who want them; beginner line stays open.",
      },
      {
        time: "Late afternoon",
        title: "Return to base",
        description: "Kit return in Suter. Shuttle guests ride back; self-meet guests leave from the base.",
      },
    ],
    extraFaq: {
      question: "Is this the same as the black-lava dirt bike?",
      answer:
        "Same host and same bike ladder, different track emphasis. Black lava prioritises open volcanic sand around Mount Batur; this ticket leans into pine forest on Abang Hill with orchard and temple sections. Compare both on WhatsApp.",
    },
  }),

  dayTour({
    slug: "dirt-bike-agung-red-river",
    title: "Dirt Bike — Mt Agung Forest & Red River",
    seoTitle: "Mt Agung Dirt Bike | Red River From 1.85M",
    seoDescription:
      "East Bali dirt bike on Mt Agung red earth and river crossings with Bali Mountain Dirt Bike Adventure. From IDR 1.85M. Lunch + gear incl. Shuttle extra.",
    area: "East Bali · Mount Agung",
    shortDescription:
      "Guided full-day dirt bike on Mount Agung’s red-earth forest and river crossings in East Bali. From IDR 1,850,000 (KLX/CRF 150). Lunch, gear, and bike insurance included. Hotel shuttle not included.",
    routeHeading: "Mount Agung & Red River route",
    routeBody:
      "East Bali on the slopes of **Mount Agung** — red earth, river crossings, temple approaches, and big-mountain views. A different colour and feel from Kintamani black lava; better for riders who want red-land trails and river sections rather than open volcanic sand.",
    routeFaqBlurb: "East Bali red earth + river crossings on Mount Agung slopes.",
    imageSlug: "dirt-bike-jungle-trail-rider-v2",
    imageAlt: "Dirt bike rider on an open volcanic track in Bali",
    galleryExtras: [
      {
        slug: "dirt-bike-forest-group-three-v2",
        alt: "Dirt bike group on a Bali forest enduro trail",
      },
      {
        slug: "dirt-bike-pine-forest-pair-v2",
        alt: "Two dirt bike riders on a pine forest trail in Bali",
      },
    ],
    itinerary: [
      {
        time: "Morning",
        title: "Meet · gear up · transfer east",
        description: `Brief at ${KINTAMANI_DIRT_BIKE_HOST} (or meet point confirmed on WhatsApp), then the Agung / red-river start.`,
      },
      {
        time: "Morning–midday",
        title: "Red earth + river",
        description: "Red-land forest tracks and river crossings with Mount Agung viewpoints.",
      },
      {
        time: "Midday",
        title: "Lunch",
        description: "Sit-down lunch on the route (included).",
      },
      {
        time: "Afternoon",
        title: "Temple / forest loop",
        description: "Continue toward temple approaches and forest lines before return.",
      },
      {
        time: "Late afternoon",
        title: "Return",
        description: "Kit return. Shuttle or self-meet as booked.",
      },
    ],
    extraFaq: {
      question: "Is this near Ubud or Kintamani?",
      answer:
        "The ride is East Bali on Mount Agung slopes — farther than the Suter black-lava day. Base briefing is still with Bali Mountain Dirt Bike Adventure; confirm meet vs shuttle on WhatsApp.",
    },
  }),

  dayTour({
    slug: "dirt-bike-savana-beach",
    title: "Dirt Bike — Savana & Beach",
    seoTitle: "Bali Savana Beach Dirt Bike | From 1.85M",
    seoDescription:
      "Guided savana and beach dirt bike day with Bali Mountain Dirt Bike Adventure. Wide fast tracks from IDR 1.85M. Lunch + gear incl. Shuttle extra.",
    area: "West / coastal Bali",
    shortDescription:
      "Guided full-day dirt bike on open savana and beach-lane tracks — warmer weather, wide lines, beginner-friendly open sections, village to waterfall. From IDR 1,850,000. Lunch, gear, and bike insurance included. Hotel shuttle not included.",
    routeHeading: "Savana & beach route",
    routeBody:
      "Warmer **savana and beach-lane** terrain with wide tracks that suit riders who want speed and open space. Fewer tight obstacles than forest singletrack — strong for beginners who already clutch, plus a village-to-waterfall stretch.",
    routeFaqBlurb: "Open savana and beach-lane tracks with a waterfall approach.",
    imageSlug: "dirt-bike-beach-wheelie-v2",
    imageAlt: "Dirt bike riders on an open trail in Bali",
    galleryExtras: [
      {
        slug: "dirt-bike-forest-group-three-v2",
        alt: "Dirt bike riders on an open trail in Bali",
      },
      {
        slug: "dirt-bike-jungle-trail-rider-v2",
        alt: "Dirt bike rider on a jungle trail in Bali",
      },
    ],
    itinerary: [
      {
        time: "Morning",
        title: "Meet · gear up",
        description: `Brief and kit at ${KINTAMANI_DIRT_BIKE_HOST} or the confirmed coastal meet.`,
      },
      {
        time: "Morning–midday",
        title: "Savana lanes",
        description: "Wide open tracks — good rhythm for beginners and faster riders.",
      },
      {
        time: "Midday",
        title: "Lunch",
        description: "Sit-down lunch on the route (included).",
      },
      {
        time: "Afternoon",
        title: "Beach lane + waterfall approach",
        description: "Coastal / beach-lane riding and village stretch toward a waterfall.",
      },
      {
        time: "Late afternoon",
        title: "Return",
        description: "Kit return. Shuttle or self-meet as booked.",
      },
    ],
    extraFaq: {
      question: "Is this better for beginners than black lava?",
      answer:
        "Often yes for riders who want wide, open lines with fewer tight forest obstacles. You still need basic clutch control. Black lava is the open volcanic sand playground; savana/beach is warmer coastal-style open track.",
    },
  }),

  dayTour({
    slug: "dirt-bike-batur-sunrise",
    title: "Dirt Bike — Batur Sunrise",
    seoTitle: "Batur Sunrise Dirt Bike | From IDR 1.85M",
    seoDescription:
      "Guided Mount Batur sunrise dirt bike on black lava with Bali Mountain Dirt Bike Adventure. From IDR 1.85M. Lunch + gear incl. Not the jeep. Shuttle extra.",
    area: "Mount Batur · Kintamani",
    shortDescription:
      "Guided dirt bike on Mount Batur’s wide black-lava field timed for sunrise — same bike ladder from IDR 1,850,000. Lunch, gear, and bike insurance included. Hotel shuttle not included. Not the private Batur jeep.",
    routeHeading: "Batur sunrise dirt-bike route",
    routeBody:
      "Wide **black-lava** playground on Mount Batur timed so you ride through **sunrise** light. Open volcanic sand suits freestyle lines and first dirt days; this is still a **clutch dirt bike**, not the private sit-in jeep to a crater-rim viewpoint.",
    routeFaqBlurb: "Mount Batur black lava timed for sunrise — not the jeep.",
    imageSlug: "dirt-bike-batur-lava-sunset-v2",
    imageAlt: "Dirt bike rider kicking up black lava sand at Mount Batur",
    galleryExtras: [
      {
        slug: "dirt-bike-black-lava-pair-v2",
        alt: "Dirt bike riders on black lava volcanic sand near Mount Batur",
      },
      {
        slug: "dirt-bike-forest-group-three-v2",
        alt: "Dirt bike group on a Bali enduro trail",
      },
    ],
    itinerary: [
      {
        time: "Pre-dawn / early",
        title: "Early meet · gear up",
        description: `Early start for sunrise on the lava. Confirm pickup time on WhatsApp. Kit at ${KINTAMANI_DIRT_BIKE_HOST}.`,
      },
      {
        time: "Sunrise",
        title: "Black-lava sunrise ride",
        description: "Open volcanic sand around Mount Batur in sunrise light — pace matches the group.",
      },
      {
        time: "Morning",
        title: "Continue lava / photo stops",
        description: "More lava bowls and viewpoints after sunrise.",
      },
      {
        time: "Midday",
        title: "Lunch",
        description: "Sit-down lunch on the route (included).",
      },
      {
        time: "Afternoon",
        title: "Return to base",
        description: "Kit return in Suter. Shuttle or self-meet as booked.",
      },
    ],
    extraFaq: {
      question: "Is this the Mount Batur sunrise jeep?",
      answer:
        "No. The jeep is a private 4×4 to a crater-rim viewpoint (~1,350 m) with breakfast and island-wide pickup. This is a guided dirt bike on black lava timed for sunrise — you ride a geared bike. Different sports.",
    },
  }),

  multiDayTour({
    slug: "dirt-bike-bali-2-days",
    title: "Dirt Bike — Bali 2 Days Ride",
    seoTitle: "Bali 2-Day Dirt Bike | From IDR 4M",
    seoDescription:
      "2-day Bali enduro with Bali Mountain Dirt Bike Adventure: Batur lava, Kintamani, Tianyar beach. From IDR 4M KLX 150. Hotel + gear incl.",
    days: 2,
    prices: BMDB_2DAY_PRICES,
    shortDescription:
      "Two-day guided enduro with Bali Mountain Dirt Bike Adventure — Batur volcano, lava lake, Kintamani, Tulisan, Tianyar beach. From IDR 4,000,000 (KLX/CRF 150). Hotel night, gear, lunch, bike insurance, and first/last-day hotel transfer included.",
    fullDescription: `A **2-day guided dirt-bike expedition** hosted by **${KINTAMANI_DIRT_BIKE_HOST}**. Trails include **Batur volcano**, Batur lava lake, **Kintamani**, Tulisan, and **Tianyar beach**. Sekar Bali Activity books the published package; their guides lead both days.

### Bike prices (IDR per rider, package)
| Bike | Price |
|---|---|
| KLX / CRF 150cc | ${idr(BMDB_2DAY_PRICES.klx150)} |
| KLX 230cc | ${idr(BMDB_2DAY_PRICES.klx230)} |
| KTM 250–350 / YZ 250 | ${idr(BMDB_2DAY_PRICES.ktmYz)} |

### In the package
Hotel night, safety gear, bike insurance, fuel, lunch, guide / sweeper, minibus to start points, **hotel pick-up day 1 and drop-off day 2**.

### Not included
Dinner, personal travel insurance, tips.

Compare single-day [black lava](/tours/dirt-bike-kintamani-black-lava) or the [3-day ride](/tours/dirt-bike-bali-3-days) if you want a longer itinerary.`,
    imageSlug: "dirt-bike-forest-group-three-v2",
    imageAlt: "Dirt bike riders above Lake Batur on a multi-day Bali enduro",
    highlights: [
      "2 riding days · Batur lava to Tianyar beach",
      `From IDR ${idr(BMDB_2DAY_PRICES.klx150)} (KLX/CRF 150)`,
      "Hotel night + gear + lunch + bike insurance included",
      "Hotel pick-up day 1 · drop-off day 2",
    ],
    included: [
      "2 days guided dirt bike",
      "1 hotel night (host-selected)",
      "International-standard safety gear",
      "Bike insurance + fuel",
      "Lunch a la carte / on-route meals",
      "Guide / coach / sweeper",
      "Minibus to base camp / start points",
      "Hotel pick-up day 1 + drop-off day 2",
    ],
    notIncluded: ["Dinner", "Personal travel insurance", "Tips", "Extra hotel nights"],
    itinerary: [
      {
        time: "Day 1",
        title: "Batur · lava · Kintamani",
        description: "Hotel pick-up, gear up, ride Batur volcano / lava lake / Kintamani lines. Overnight at host hotel.",
      },
      {
        time: "Day 2",
        title: "Tulisan · Tianyar beach · return",
        description: "Second riding day toward Tulisan / Tianyar beach trails, then hotel drop-off.",
      },
    ],
    extraFaq: {
      question: "How is this different from two single days?",
      answer: `The 2-day package bundles a hotel night and first/last-day hotel transfer into one published rate from IDR ${idr(BMDB_2DAY_PRICES.klx150)}. Two separate full-day tickets would be two bike fees plus shuttle each day — ask WhatsApp which math fits your dates.`,
    },
  }),

  multiDayTour({
    slug: "dirt-bike-bali-3-days",
    title: "Dirt Bike — Bali 3 Days Ride",
    seoTitle: "Bali 3-Day Dirt Bike | From IDR 6M",
    seoDescription:
      "3-day Bali enduro with Bali Mountain Dirt Bike Adventure: Batur, Agung savana/beach, Abang bamboo. From IDR 6M. 2 hotel nights incl.",
    days: 3,
    prices: BMDB_3DAY_PRICES,
    shortDescription:
      "Three-day guided enduro with Bali Mountain Dirt Bike Adventure — Day 1 Batur & Kintamani forest, Day 2 Agung / savana / beach, Day 3 bamboo forest & Mount Abang. From IDR 6,000,000 (KLX/CRF 150). Two hotel nights, gear, meals on ride days, and first/last-day transfer included.",
    fullDescription: `A **3-day guided dirt-bike expedition** hosted by **${KINTAMANI_DIRT_BIKE_HOST}**.

### Itinerary
- **Day 1** — Batur volcano & Kintamani forest
- **Day 2** — Karangasem forest, Mount Agung, savana and beach
- **Day 3** — Bamboo forest & Mount Abang technical with lake views

### Bike prices (IDR per rider, package)
| Bike | Price |
|---|---|
| KLX / CRF 150cc | ${idr(BMDB_3DAY_PRICES.klx150)} |
| KLX 230cc | ${idr(BMDB_3DAY_PRICES.klx230)} |
| KTM 250–350 / YZ 250 | ${idr(BMDB_3DAY_PRICES.ktmYz)} |

### In the package
**2 hotel nights** in Kintamani (host-selected), breakfast before ride days, lunch / soft drinks on the ride, unlimited fuel, international safety gear, bike + gear damage insurance, professional rider guide, daily transfer before/after the ride, **hotel pick-up day 1 and drop-off day 3**, phone photos/videos.

### Not included
Dinner, personal travel insurance, tips.

Shorter option: [2-day ride](/tours/dirt-bike-bali-2-days). Single-day classic: [black lava](/tours/dirt-bike-kintamani-black-lava).`,
    imageSlug: "dirt-bike-black-lava-pair-v2",
    imageAlt: "Multi-day Bali dirt bike riders with Mount Batur views",
    highlights: [
      "3 riding days · Batur → Agung → Abang",
      `From IDR ${idr(BMDB_3DAY_PRICES.klx150)} (KLX/CRF 150)`,
      "2 hotel nights in Kintamani included",
      "Hotel pick-up day 1 · drop-off day 3",
    ],
    included: [
      "3 days guided dirt bike",
      "2 hotel nights in Kintamani (host-selected)",
      "Breakfast before ride days",
      "Lunch / soft drinks on the ride",
      "International-standard safety gear",
      "Unlimited bike fuel",
      "Motorcycle + riding-gear damage insurance",
      "Professional rider guide",
      "Daily transfer before/after the ride",
      "Hotel pick-up day 1 + drop-off day 3",
      "Phone photos/videos from the guide",
    ],
    notIncluded: ["Dinner", "Personal travel insurance", "Tips"],
    itinerary: [
      {
        time: "Day 1",
        title: "Batur volcano & Kintamani forest",
        description: "Hotel pick-up, basecamp gear-up, ride Batur & Kintamani forest. Overnight Kintamani hotel.",
      },
      {
        time: "Day 2",
        title: "Agung · savana · beach",
        description: "Karangasem forest, Mount Agung, savana and beach tracks. Overnight Kintamani hotel.",
      },
      {
        time: "Day 3",
        title: "Bamboo forest & Mount Abang",
        description: "Technical bamboo / Abang lines with lake views, then hotel drop-off.",
      },
    ],
  }),

  (() => {
    const slug = "dirt-bike-riding-course"
    const image = hero(
      "dirt-bike-pine-forest-pair-v2",
      "Dirt bike riding course students on a practice track in Bali",
    )
    return {
      id: slug,
      title: "Dirt Bike Riding Course",
      slug,
      category: "adventure" as const,
      area: "Tabanan · Batur black sand",
      venue: `${KINTAMANI_DIRT_BIKE_HOST} Training Center`,
      pickup: "Return hotel transfer included in the published course rate",
      recommendedByTravelersPercent: 94,
      duration: "3 or 5 hours riding (+ transfer window)",
      basePrice: BMDB_COURSE_FROM_IDR,
      seoTitle: "Bali Dirt Bike Riding Course | From IDR 1.5M",
      seoDescription:
        "BMDB dirt bike riding course in Tabanan or Batur black sand. From IDR 1.5M (3hr KLX 150). Gear, lunch, instructor, transfer incl.",
      heroImage: image,
      gallery: [image],
      shortDescription:
        "Structured dirt-bike riding course with Bali Mountain Dirt Bike Adventure — Level 1–3 or private coaching at Tabanan or Batur black sand. From IDR 1,500,000 (3-hour KLX 150 at Tabanan). Gear, lunch, instructor, and return hotel transfer included. Min 2 riders; solo +IDR 500,000.",
      fullDescription: `**Learn to ride** with **${KINTAMANI_DIRT_BIKE_HOST}** Training Center — Tabanan course field or **Batur volcano black sand**. Sekar Bali Activity books the published course; instructors run Level 1–3 or private sessions.

### Levels
1. **Level 1 — Basic skills** — throttle, brakes, clutch/gears, body position, terrain basics (never ridden or first clutch)
2. **Level 2 — Skills builder** — most popular; street/adventure riders stepping into dirt technique
3. **Level 3 — Advanced** — wheelie, jump, slide, technical singletrack tune-up
4. **Private** — one-on-one, any level

### From-prices (IDR per person)
| Course | Bike | Price |
|---|---|---|
| 3 hours Tabanan | KLX 150 | **${idr(BMDB_COURSE_FROM_IDR)}** |
| 3 hours Tabanan | KLX 180 | 1,600,000 |
| 3 hours Tabanan | KLX 230 / 250 | 1,850,000 |
| 5 hours Tabanan | KLX 150 | 1,750,000 |
| 5 hours Tabanan | KLX 180 | 2,000,000 |
| 5 hours Tabanan | KLX 230 / 250 | 2,250,000 |
| 3 hours Batur black sand | KLX 180 / CRF 150 | 1,600,000 |
| 3 hours Batur black sand | KLX 230 / 250 | 2,000,000 |
| 5 hours Batur + Kintamani fun trails | KLX 150 / CRF 150 | 1,750,000 |
| 5 hours Batur + Kintamani fun trails | KLX 230 / 250 | 2,250,000 |

**Minimum 2 riders.** Solo rider add-on **IDR ${idr(BMDB_COURSE_SOLO_EXTRA_IDR)}**. Same rate for Level 1–3. Door-to-door window ~7 hours (3-hour ride) or ~9 hours (5-hour ride). Pickup typically 07:30–08:00.

### Included
Bike, full riding gear, instructor, curriculum, refreshments, lunch, guide/sweeper fees, return AC hotel transfer, photos/videos, motorcycle damage insurance.

Send height, weight, gear sizes, course duration, area (Tabanan vs Batur), and bike choice on WhatsApp.

After the course, book a full-day [black lava](/tours/dirt-bike-kintamani-black-lava) or [Kintamani forest](/tours/dirt-bike-kintamani-forest) ride.`,
      highlights: [
        "Level 1–3 + private coaching",
        "Tabanan or Batur black sand",
        `From IDR ${idr(BMDB_COURSE_FROM_IDR)} (3hr KLX 150)`,
        "Gear, lunch, instructor, hotel transfer included",
        `Min 2 riders · solo +IDR ${idr(BMDB_COURSE_SOLO_EXTRA_IDR)}`,
      ],
      included: [
        "Dirt bike for the booked slot",
        "Full riding gear head to toe",
        "Professional instructor + guide/sweeper",
        "Curriculum + refreshments",
        "Lunch",
        "Return AC hotel transfer",
        "Photos and videos during the course",
        "Motorcycle damage insurance",
      ],
      notIncluded: [
        `Solo-rider surcharge (IDR ${idr(BMDB_COURSE_SOLO_EXTRA_IDR)}) when booking alone`,
        "Personal travel insurance",
        "Tips",
      ],
      itinerary: [
        {
          id: `iti-${slug}-1`,
          time: "07:30–08:00",
          title: "Hotel pick-up",
          description: "Return AC transfer from your hotel (in the published course rate).",
        },
        {
          id: `iti-${slug}-2`,
          time: "Morning",
          title: "Briefing + drills",
          description: "Level-matched coaching on Tabanan field or Batur black sand.",
        },
        {
          id: `iti-${slug}-3`,
          time: "Mid-course",
          title: "Lunch + continue",
          description: "Lunch included; 5-hour slots add Kintamani fun-trail time on the Batur option.",
        },
        {
          id: `iti-${slug}-4`,
          time: "Return",
          title: "Drop-off",
          description: "Kit return and hotel drop-off (~7h or ~9h door-to-door).",
        },
      ],
      addons: [],
      faqs: [
        {
          id: `faq-${slug}-1`,
          question: "How much is a Bali dirt bike riding course?",
          answer: `From IDR ${idr(BMDB_COURSE_FROM_IDR)} per person for a 3-hour Tabanan course on a KLX 150 with ${KINTAMANI_DIRT_BIKE_HOST}. Longer slots and bigger bikes run IDR 1,600,000–2,250,000. Min 2 riders; solo +IDR ${idr(BMDB_COURSE_SOLO_EXTRA_IDR)}. Gear, lunch, instructor, and hotel transfer included.`,
        },
        {
          id: `faq-${slug}-2`,
          question: "Is hotel transfer included in the riding course?",
          answer:
            "Yes — return air-conditioning hotel transfer is in the published course rate. Door-to-door is about 7 hours for a 3-hour ride or 9 hours for a 5-hour ride.",
        },
        {
          id: `faq-${slug}-3`,
          question: "Do I need clutch experience before the course?",
          answer:
            "Level 1 is built for riders who have never ridden a motorcycle/scooter before. Level 2 suits street and adventure riders. Level 3 is for experienced dirt riders. Say your level on WhatsApp.",
        },
      ],
      reviews: [],
      activityOptions: [
        {
          name: "3hr Tabanan · KLX 150",
          priceDiff: 0,
          description: `IDR ${idr(BMDB_COURSE_FROM_IDR)} · beginner height ≤175cm / weight ≤75kg typical`,
          minPax: 2,
        },
        {
          name: "3hr Tabanan · KLX 180",
          priceDiff: 100_000,
          description: "IDR 1,600,000",
          minPax: 2,
        },
        {
          name: "3hr Tabanan · KLX 230/250",
          priceDiff: 350_000,
          description: "IDR 1,850,000",
          minPax: 2,
        },
        {
          name: "5hr Tabanan · KLX 150",
          priceDiff: 250_000,
          description: "IDR 1,750,000",
          minPax: 2,
        },
        {
          name: "5hr Batur + forest · KLX 150/CRF",
          priceDiff: 250_000,
          description: "IDR 1,750,000 · black sand + Kintamani fun trails",
          minPax: 2,
        },
        {
          name: "5hr Batur + forest · KLX 230/250",
          priceDiff: 750_000,
          description: "IDR 2,250,000",
          minPax: 2,
        },
      ],
    } satisfies Tour
  })(),
]

/** Map pin copy for booking card self-meet on day routes. */
export const BMDB_SELF_MEET = {
  name: KINTAMANI_DIRT_BIKE_HOST,
  address: KINTAMANI_DIRT_BIKE_ADDRESS,
  mapUrl: KINTAMANI_DIRT_BIKE_MAP_URL,
} as const
