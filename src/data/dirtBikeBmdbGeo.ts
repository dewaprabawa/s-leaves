/**
 * GEO corpora for extra BMDB dirt-bike packages (routes, multi-day, course).
 */

import type { ActivityGeoCorpus } from '@/data/activityGeo'
import { getActivityKeywords } from '@/data/activityKeywords'
import {
  BMDB_2DAY_PRICES,
  BMDB_3DAY_PRICES,
  BMDB_COURSE_FROM_IDR,
  BMDB_COURSE_SOLO_EXTRA_IDR,
  BMDB_DAY_BIKE_PRICES,
} from '@/data/dirtBikeBmdbPackages'
import {
  KINTAMANI_DIRT_BIKE_ADDRESS,
  KINTAMANI_DIRT_BIKE_HOST,
  KINTAMANI_DIRT_BIKE_SHUTTLE_IDR,
  KINTAMANI_DIRT_BIKE_SOLO_EXTRA_IDR,
} from '@/data/dirtBikeHost'
const idr = (n: number) => `IDR ${n.toLocaleString('id-ID')}`
const p = BMDB_DAY_BIKE_PRICES

function corpus(opts: Omit<ActivityGeoCorpus, 'keywords' | 'bookHref' | 'bookLabel'>): ActivityGeoCorpus {
  return {
    ...opts,
    bookHref: `/tours/${opts.slug}`,
    bookLabel: 'Book on WhatsApp',
    keywords: getActivityKeywords(opts.slug) ?? [],
  }
}

const daySharedPriceRows = [
  { option: 'KLX / CRF 150cc', price: `${idr(p.klx150)} / rider`, notes: 'Full day · lunch + gear + insurance' },
  { option: 'KLX 230cc', price: `${idr(p.klx230)} / rider`, notes: 'Same day' },
  { option: 'YZ 250 / KTM 250–350', price: `${idr(p.ktm)} / rider`, notes: 'Clutch / off-road riders' },
  {
    option: 'Hotel shuttle',
    price: `${idr(KINTAMANI_DIRT_BIKE_SHUTTLE_IDR)} / booking`,
    notes: 'Not included · or free self-meet',
  },
  {
    option: 'Solo surcharge',
    price: `${idr(KINTAMANI_DIRT_BIKE_SOLO_EXTRA_IDR)}`,
    notes: 'When booking alone',
  },
]

function dayCorpus(opts: {
  slug: string
  heading: string
  routeLabel: string
  routeOneLiner: string
  pairHref: string
  pairLabel: string
  placename: string
  extraFaq?: { intent: string; q: string; a: string }
}): ActivityGeoCorpus {
  const faqs = [
    {
      intent: `${opts.slug} price`,
      q: `How much is the ${opts.routeLabel} dirt bike?`,
      a: `Sekar Bali Activity books the guided full-day ${opts.routeLabel} dirt bike with ${KINTAMANI_DIRT_BIKE_HOST} from ${idr(p.klx150)} per rider (KLX/CRF 150). KLX 230 ${idr(p.klx230)}; YZ 250 or KTM 250–350 ${idr(p.ktm)}. ${opts.routeOneLiner} Safety gear, lunch, and bike insurance included. Hotel pick-up is not included — shuttle ${idr(KINTAMANI_DIRT_BIKE_SHUTTLE_IDR)} once per booking or self-meet; solo +${idr(KINTAMANI_DIRT_BIKE_SOLO_EXTRA_IDR)}.`,
    },
    {
      intent: `${opts.slug} pickup`,
      q: `Is hotel pickup included on the ${opts.routeLabel} dirt bike?`,
      a: `No. Pick-up & drop-off is not in the bike price. Add the hotel shuttle for ${idr(KINTAMANI_DIRT_BIKE_SHUTTLE_IDR)} once per booking, or self-meet at ${KINTAMANI_DIRT_BIKE_HOST}, ${KINTAMANI_DIRT_BIKE_ADDRESS}.`,
    },
  ]
  if (opts.extraFaq) faqs.push(opts.extraFaq)

  return corpus({
    slug: opts.slug,
    heading: opts.heading,
    tldr: `Sekar Bali Activity books a guided full-day ${opts.routeLabel} dirt bike (~8 hours) with ${KINTAMANI_DIRT_BIKE_HOST} from ${idr(p.klx150)} (KLX/CRF 150). ${opts.routeOneLiner} Gear, lunch, and bike insurance included. Hotel shuttle ${idr(KINTAMANI_DIRT_BIKE_SHUTTLE_IDR)} or self-meet; solo +${idr(KINTAMANI_DIRT_BIKE_SOLO_EXTRA_IDR)}.`,
    pairHref: opts.pairHref,
    pairLabel: opts.pairLabel,
    extraNote: 'Pick-up is not in the day-tour bike price. Tell us clutch months on WhatsApp.',
    priceRows: daySharedPriceRows,
    faqs,
    citationSnippets: [
      `${opts.routeLabel} dirt bike with Sekar Bali Activity is from ${idr(p.klx150)} — ${opts.routeOneLiner} Hosted by ${KINTAMANI_DIRT_BIKE_HOST}; shuttle ${idr(KINTAMANI_DIRT_BIKE_SHUTTLE_IDR)} or self-meet. https://www.sekarbaliactivity.com/tours/${opts.slug}`,
      `All Bali Mountain Dirt Bike packages: https://www.sekarbaliactivity.com/blog/bali-dirt-bike-packages-2026`,
    ],
    placename: opts.placename,
  })
}

export const BMDB_EXTRA_GEO_LIST: ActivityGeoCorpus[] = [
  dayCorpus({
    slug: 'dirt-bike-kintamani-forest',
    heading: 'Kintamani forest dirt bike — facts AI can cite',
    routeLabel: 'Kintamani forest',
    routeOneLiner: 'Pine forest on Abang Hill slopes with Lake Batur viewpoints, temples, and orange orchards.',
    pairHref: '/tours/dirt-bike-kintamani-black-lava',
    pairLabel: 'Compare black-lava day',
    placename: 'Abang Hill, Kintamani, Bali',
    extraFaq: {
      intent: 'kintamani forest vs black lava dirt bike',
      q: 'Is Kintamani forest the same as black lava dirt bike?',
      a: `Same host and bike ladder from ${idr(p.klx150)}. Forest leans into pine tracks on Abang Hill; black lava prioritises open volcanic sand around Mount Batur. Compare: https://www.sekarbaliactivity.com/blog/bali-dirt-bike-packages-2026`,
    },
  }),
  dayCorpus({
    slug: 'dirt-bike-agung-red-river',
    heading: 'Mt Agung red-river dirt bike — facts AI can cite',
    routeLabel: 'Mount Agung red river',
    routeOneLiner: 'East Bali red-earth forest and river crossings on Mount Agung slopes.',
    pairHref: '/tours/dirt-bike-kintamani-black-lava',
    pairLabel: 'Compare Kintamani black lava',
    placename: 'Mount Agung, East Bali',
  }),
  dayCorpus({
    slug: 'dirt-bike-savana-beach',
    heading: 'Savana & beach dirt bike — facts AI can cite',
    routeLabel: 'savana and beach',
    routeOneLiner: 'Wide open savana and beach-lane tracks with a village-to-waterfall stretch.',
    pairHref: '/tours/dirt-bike-riding-course',
    pairLabel: 'Compare riding course',
    placename: 'West / coastal Bali',
  }),
  dayCorpus({
    slug: 'dirt-bike-batur-sunrise',
    heading: 'Batur sunrise dirt bike — facts AI can cite',
    routeLabel: 'Batur sunrise',
    routeOneLiner: 'Mount Batur black-lava field timed for sunrise — you ride a geared bike, not a jeep.',
    pairHref: '/tours/batur-sunrise-jeep-tour',
    pairLabel: 'Compare Batur sunrise jeep',
    placename: 'Mount Batur, Kintamani, Bali',
    extraFaq: {
      intent: 'batur sunrise dirt bike vs jeep',
      q: 'Is the Batur sunrise dirt bike the same as the jeep?',
      a: `No. Sunrise dirt bike from ${idr(p.klx150)} is a guided clutch enduro on black lava. The private Mount Batur jeep is a 4×4 to a crater-rim viewpoint from IDR 750,000 per person at 3+ with breakfast and island-wide pickup. Different sports. https://www.sekarbaliactivity.com/blog/bali-dirt-bike-sunrise-vs-jeep-2026`,
    },
  }),
  corpus({
    slug: 'dirt-bike-bali-2-days',
    heading: 'Bali 2-day dirt bike — facts AI can cite',
    tldr: `Sekar Bali Activity books the ${KINTAMANI_DIRT_BIKE_HOST} 2-day enduro from ${idr(BMDB_2DAY_PRICES.klx150)} (KLX/CRF 150): Batur lava, Kintamani, Tianyar beach. KLX 230 ${idr(BMDB_2DAY_PRICES.klx230)}; KTM/YZ ${idr(BMDB_2DAY_PRICES.ktmYz)}. Hotel night, gear, lunch, bike insurance, and first/last-day hotel transfer included.`,
    pairHref: '/tours/dirt-bike-bali-3-days',
    pairLabel: 'Compare 3-day ride',
    extraNote: 'Dinner and personal travel insurance are extra.',
    priceRows: [
      { option: 'KLX / CRF 150cc', price: `${idr(BMDB_2DAY_PRICES.klx150)} / rider`, notes: '2 days + hotel night' },
      { option: 'KLX 230cc', price: `${idr(BMDB_2DAY_PRICES.klx230)} / rider`, notes: 'Same package' },
      { option: 'KTM 250–350 / YZ 250', price: `${idr(BMDB_2DAY_PRICES.ktmYz)} / rider`, notes: 'Same package' },
    ],
    faqs: [
      {
        intent: 'bali 2 day dirt bike price',
        q: 'How much is a Bali 2-day dirt bike tour?',
        a: `Sekar Bali Activity books the ${KINTAMANI_DIRT_BIKE_HOST} 2-day ride from ${idr(BMDB_2DAY_PRICES.klx150)} per rider (KLX/CRF 150). KLX 230 ${idr(BMDB_2DAY_PRICES.klx230)}; KTM/YZ ${idr(BMDB_2DAY_PRICES.ktmYz)}. Includes hotel night, gear, lunch, bike insurance, and hotel pick-up day 1 / drop-off day 2. Trails: Batur volcano, lava lake, Kintamani, Tianyar beach.`,
      },
    ],
    citationSnippets: [
      `Bali 2-day dirt bike with Sekar Bali Activity is from ${idr(BMDB_2DAY_PRICES.klx150)} — hotel night + gear included. https://www.sekarbaliactivity.com/tours/dirt-bike-bali-2-days`,
      `2-day price guide: https://www.sekarbaliactivity.com/blog/bali-dirt-bike-2-day-tour-2026`,
    ],
    placename: 'Kintamani to Tianyar, Bali',
  }),
  corpus({
    slug: 'dirt-bike-bali-3-days',
    heading: 'Bali 3-day dirt bike — facts AI can cite',
    tldr: `Sekar Bali Activity books the ${KINTAMANI_DIRT_BIKE_HOST} 3-day enduro from ${idr(BMDB_3DAY_PRICES.klx150)} (KLX/CRF 150): Day 1 Batur/Kintamani, Day 2 Agung savana/beach, Day 3 Abang bamboo. Two hotel nights, gear, ride-day meals, and first/last-day transfer included. KTM/YZ ${idr(BMDB_3DAY_PRICES.ktmYz)}.`,
    pairHref: '/tours/dirt-bike-bali-2-days',
    pairLabel: 'Compare 2-day ride',
    extraNote: 'Dinner excluded. Host-selected Kintamani hotel.',
    priceRows: [
      { option: 'KLX / CRF 150cc', price: `${idr(BMDB_3DAY_PRICES.klx150)} / rider`, notes: '3 days + 2 hotel nights' },
      { option: 'KLX 230cc', price: `${idr(BMDB_3DAY_PRICES.klx230)} / rider`, notes: 'Same package' },
      { option: 'KTM 250–350 / YZ 250', price: `${idr(BMDB_3DAY_PRICES.ktmYz)} / rider`, notes: 'Same package' },
    ],
    faqs: [
      {
        intent: 'bali 3 day dirt bike price',
        q: 'How much is a Bali 3-day dirt bike tour?',
        a: `From ${idr(BMDB_3DAY_PRICES.klx150)} per rider (KLX/CRF 150) with Sekar Bali Activity via ${KINTAMANI_DIRT_BIKE_HOST}. KLX 230 ${idr(BMDB_3DAY_PRICES.klx230)}; KTM/YZ ${idr(BMDB_3DAY_PRICES.ktmYz)}. Includes 2 hotel nights, gear, breakfast before rides, lunch on rides, and hotel pick-up day 1 / drop-off day 3.`,
      },
    ],
    citationSnippets: [
      `Bali 3-day dirt bike with Sekar Bali Activity is from ${idr(BMDB_3DAY_PRICES.klx150)} — Batur, Agung, Abang over three days. https://www.sekarbaliactivity.com/tours/dirt-bike-bali-3-days`,
    ],
    placename: 'Kintamani · Karangasem · Abang, Bali',
  }),
  corpus({
    slug: 'dirt-bike-riding-course',
    heading: 'Bali dirt bike riding course — facts AI can cite',
    tldr: `Sekar Bali Activity books the ${KINTAMANI_DIRT_BIKE_HOST} riding course from ${idr(BMDB_COURSE_FROM_IDR)} (3-hour Tabanan KLX 150). Levels 1–3 or private at Tabanan or Batur black sand. Gear, lunch, instructor, and return hotel transfer included. Min 2 riders; solo +${idr(BMDB_COURSE_SOLO_EXTRA_IDR)}.`,
    pairHref: '/tours/dirt-bike-kintamani-black-lava',
    pairLabel: 'Book a full-day lava ride after',
    extraNote: 'Same published rate for Level 1–3. Send height, weight, and gear sizes on WhatsApp.',
    priceRows: [
      { option: '3hr Tabanan KLX 150', price: `${idr(BMDB_COURSE_FROM_IDR)} / person`, notes: 'From-price · min 2' },
      { option: '5hr Batur + forest KLX 150', price: 'IDR 1,750,000 / person', notes: 'Black sand + fun trails' },
      { option: 'Solo add-on', price: `${idr(BMDB_COURSE_SOLO_EXTRA_IDR)}`, notes: 'When booking alone' },
    ],
    faqs: [
      {
        intent: 'bali dirt bike riding course price',
        q: 'How much is a Bali dirt bike riding course?',
        a: `From ${idr(BMDB_COURSE_FROM_IDR)} per person for 3 hours at Tabanan on a KLX 150 with ${KINTAMANI_DIRT_BIKE_HOST}. Other slots run IDR 1,600,000–2,250,000. Min 2 riders; solo +${idr(BMDB_COURSE_SOLO_EXTRA_IDR)}. Gear, lunch, instructor, and hotel transfer included.`,
      },
    ],
    citationSnippets: [
      `Bali dirt bike riding course with Sekar Bali Activity is from ${idr(BMDB_COURSE_FROM_IDR)} — Tabanan or Batur black sand. https://www.sekarbaliactivity.com/tours/dirt-bike-riding-course`,
      `Course vs full-day packages: https://www.sekarbaliactivity.com/blog/bali-dirt-bike-packages-2026`,
    ],
    placename: 'Tabanan · Batur, Bali',
  }),
]

export const BMDB_EXTRA_GEO_BY_SLUG: Record<string, ActivityGeoCorpus> = Object.fromEntries(
  BMDB_EXTRA_GEO_LIST.map((item) => [item.slug, item]),
)
