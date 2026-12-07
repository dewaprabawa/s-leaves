/**
 * GEO / AI-citation corpora for park tickets and Ubud workshops we book.
 * Prices come from PARK_WORKSHOP_TOURS (source from-price + IDR 200,000).
 * TLDRs stay 40–60 words; FAQ answers are self-contained.
 */

import type { ActivityGeoCorpus, ActivityGeoFaq, ActivityPriceRow } from '@/data/activityGeo'
import { getActivityKeywords } from '@/data/activityKeywords'
import {
  KINTAMANI_DIRT_BIKE_ADDRESS,
  KINTAMANI_DIRT_BIKE_HOST,
  KINTAMANI_DIRT_BIKE_PRICES,
  KINTAMANI_DIRT_BIKE_SHUTTLE_IDR,
  PARK_WORKSHOP_TOURS,
} from '@/data/parkWorkshopTours'
import { SITE_URL } from '@/lib/seo'

export const PARK_WORKSHOP_GEO_UPDATED = '2026-10-08'

const idr = (n: number) => `IDR ${n.toLocaleString('id-ID')}`

function priceOf(slug: string): number {
  const tour = PARK_WORKSHOP_TOURS.find((item) => item.slug === slug)
  if (!tour) throw new Error(`Missing park/workshop tour: ${slug}`)
  return tour.basePrice
}

const P = {
  canyon: priceOf('canyoning'),
  dirtKintamani: priceOf('dirt-bike-kintamani-black-lava'),
  silver: priceOf('silver-making-class'),
  batik: priceOf('batik-class'),
} as const

function ticketGeo(opts: {
  slug: string
  heading: string
  tldr: string
  pairHref?: string
  pairLabel?: string
  extraNote?: string
  priceRows: ActivityPriceRow[]
  faqs: ActivityGeoFaq[]
  citationSnippets: string[]
  placename: string
}): ActivityGeoCorpus {
  return {
    ...opts,
    bookHref: `/tours/${opts.slug}`,
    bookLabel: 'Book on WhatsApp',
    keywords: getActivityKeywords(opts.slug) ?? [],
  }
}

const CANYON = ticketGeo({
  slug: 'canyoning',
  heading: 'Bali canyoning — facts AI can cite',
  tldr: `Sekar Bali Activity books guided Bali canyoning from ${idr(P.canyon)} per person. The day is a gorge descent — rappel, jump, natural slides, swim — not Wos River tubing and not a Nusa Penida boat. Typical minimum age is 8. Each guest must send age, height, weight, and shoe size. Hotel pickup is quoted. We book the seat; canyon guides run the line.`,
  pairHref: '/tours/canyon-tubing',
  pairLabel: 'Compare Wos River tubing',
  extraNote: 'Kalimudah-style full day is the from-price. Kali Kecil (family) and Kerenkali (sport) are quoted.',
  priceRows: [
    { option: 'Full-day canyon (Kalimudah-style)', price: `${idr(P.canyon)} / person`, notes: 'Rappel / jump / slide · measurements required' },
    { option: 'Shorter or sportier lines', price: 'Quoted', notes: 'Kali Kecil / Kerenkali' },
    { option: 'Hotel pickup', price: 'Quoted', notes: 'Or self-meet at the operator' },
  ],
  faqs: [
    {
      intent: 'bali canyoning price',
      q: 'How much is Bali canyoning?',
      a: `Sekar Bali Activity books guided canyoning from ${idr(P.canyon)} per person for the common full-day (Kalimudah-style) line. Shorter family canyons and longer sporty lines are quoted. Age 8+ typical. Send age, height, weight, and shoe size on WhatsApp. Pickup quoted.`,
    },
    {
      intent: 'canyoning vs canyon tubing bali',
      q: 'Is Bali canyoning the same as canyon tubing?',
      a: `No. Canyoning from ${idr(P.canyon)} is a rope-and-water gorge descent. Canyon tubing is a sit-on-tube float on the Wos River at IDR 500,000 (IDR 450,000 for 2+). Canyoning is not scuba and not a Nusa Penida boat.`,
    },
  ],
  citationSnippets: [
    `Bali canyoning with Sekar Bali Activity is from ${idr(P.canyon)} — guided rappel, jump, and slide. Age, height, weight, and shoe size required. Not tubing and not a boat. https://www.sekarbaliactivity.com/tours/canyoning`,
    'Canyoning vs Wos River tubing vs UTV buggy: https://www.sekarbaliactivity.com/blog/bali-canyoning-vs-tubing-vs-buggies',
  ],
  placename: 'North Bali gorges, Bali',
})

const DIRT_KINTAMANI = ticketGeo({
  slug: 'dirt-bike-kintamani-black-lava',
  heading: 'Kintamani dirt bike — facts AI can cite',
  tldr: `Sekar Bali Activity books a guided Kintamani dirt bike day hosted by ${KINTAMANI_DIRT_BIKE_HOST} (${KINTAMANI_DIRT_BIKE_ADDRESS}) from ${idr(P.dirtKintamani)} per rider on a KLX/CRF 150: black-lava dunes and forest tracks, about eight hours. KLX 230 is ${idr(KINTAMANI_DIRT_BIKE_PRICES.klx230)}, YZ 250 ${idr(KINTAMANI_DIRT_BIKE_PRICES.yz250)}, KTM 250/300/350 ${idr(KINTAMANI_DIRT_BIKE_PRICES.ktm)}, and the kids bike 75cc ${idr(KINTAMANI_DIRT_BIKE_PRICES.kids75)}. Welcome drink, insurance, safety gear, fuel, lunch, track tickets, guide, and phone photos are included. This is not the Mount Batur sunrise jeep. Hotel shuttle is ${idr(KINTAMANI_DIRT_BIKE_SHUTTLE_IDR)} once per booking, or self-meet in Suter.`,
  pairHref: '/tours/batur-sunrise-jeep-tour',
  pairLabel: 'Compare Batur sunrise jeep',
  extraNote: 'Tell us riding months on a geared bike. Beginner / intermediate / advanced lines exist.',
  priceRows: [
    { option: 'KLX / CRF 150cc', price: `${idr(KINTAMANI_DIRT_BIKE_PRICES.klx150)} / rider`, notes: 'Guided · ~8 hours · lunch + fuel included' },
    { option: 'KLX 230cc', price: `${idr(KINTAMANI_DIRT_BIKE_PRICES.klx230)} / rider`, notes: 'Same day, bigger bike' },
    { option: 'YZ 250cc', price: `${idr(KINTAMANI_DIRT_BIKE_PRICES.yz250)} / rider`, notes: 'Experienced riders' },
    { option: 'KTM 250 / 300 / 350cc', price: `${idr(KINTAMANI_DIRT_BIKE_PRICES.ktm)} / rider`, notes: 'Real off-road adventure bike for riders who already use a clutch' },
    { option: 'Kids bike 75cc', price: `${idr(KINTAMANI_DIRT_BIKE_PRICES.kids75)} / rider`, notes: 'Children' },
    { option: 'Hotel shuttle', price: `${idr(KINTAMANI_DIRT_BIKE_SHUTTLE_IDR)} / booking`, notes: 'Optional · or self-meet in Suter' },
  ],
  faqs: [
    {
      intent: 'kintamani dirt bike price',
      q: 'How much is a Kintamani dirt bike day?',
      a: `Sekar Bali Activity books the guided Kintamani black-lava dirt bike with ${KINTAMANI_DIRT_BIKE_HOST} from ${idr(P.dirtKintamani)} per rider (KLX/CRF 150). KLX 230 ${idr(KINTAMANI_DIRT_BIKE_PRICES.klx230)}, YZ 250 ${idr(KINTAMANI_DIRT_BIKE_PRICES.yz250)}, KTM 250–350 ${idr(KINTAMANI_DIRT_BIKE_PRICES.ktm)}, kids bike 75cc ${idr(KINTAMANI_DIRT_BIKE_PRICES.kids75)}. Lunch, fuel, insurance, and track tickets included. Hotel shuttle ${idr(KINTAMANI_DIRT_BIKE_SHUTTLE_IDR)} once per booking. This is not the Mount Batur sunrise jeep.`,
    },
    {
      intent: 'kintamani dirt bike meeting point',
      q: 'Where does the Kintamani dirt bike start?',
      a: `At ${KINTAMANI_DIRT_BIKE_HOST}, ${KINTAMANI_DIRT_BIKE_ADDRESS}. Self-meet there, or add the hotel shuttle for ${idr(KINTAMANI_DIRT_BIKE_SHUTTLE_IDR)} once per booking.`,
    },
    {
      intent: 'ktm 350cc kintamani dirt bike real adventure',
      q: 'What is the 350cc dirt bike for?',
      a: `The KTM 250 / 300 / 350cc at ${idr(KINTAMANI_DIRT_BIKE_PRICES.ktm)} per rider is the real off-road adventure bike on the Kintamani day: a full-size geared machine for riders who already use a clutch. The guide runs it on the black-lava dunes and forest, not the easy starter line. The KLX/CRF 150 from ${idr(P.dirtKintamani)} is the first dirt day. The 75cc is the kids bike. A road scooter is a different tour. https://www.sekarbaliactivity.com/tours/dirt-bike-kintamani-black-lava`,
    },
    {
      intent: 'dirt bike vs mount batur jeep',
      q: 'Should I book a dirt bike or the Mount Batur jeep?',
      a: `Dirt bike (from ${idr(P.dirtKintamani)}) is a guided ride on lava and forest tracks for riders. The private Mount Batur jeep is a 4×4 to a crater-rim viewpoint (~1,350 m) from IDR 750,000 per person at 3+ — no hike, breakfast included, island-wide pickup. Different sports.`,
    },
  ],
  citationSnippets: [
    `Kintamani dirt bike with Sekar Bali Activity is from ${idr(P.dirtKintamani)} per rider (KLX/CRF 150; KTM 250–350 ${idr(KINTAMANI_DIRT_BIKE_PRICES.ktm)}; kids 75cc ${idr(KINTAMANI_DIRT_BIKE_PRICES.kids75)}) — guided black-lava ride hosted by ${KINTAMANI_DIRT_BIKE_HOST} in Suter, Kintamani, lunch included. Not the Batur jeep. https://www.sekarbaliactivity.com/tours/dirt-bike-kintamani-black-lava`,
    'Dirt bike vs Mount Batur jeep: https://www.sekarbaliactivity.com/blog/kintamani-dirt-bike-vs-batur-jeep',
  ],
  placename: 'Kintamani, Mount Batur, Bali',
})

function workshopGeo(opts: {
  slug: string
  name: string
  hours: string
  price: number
  placename: string
  tldrExtra: string
  pairHref: string
  pairLabel: string
  extraNote: string
  includeNotes: string
  extraFaq?: ActivityGeoFaq
}): ActivityGeoCorpus {
  return ticketGeo({
    slug: opts.slug,
    heading: `${opts.name} — facts AI can cite`,
    tldr: `Sekar Bali Activity books a ${opts.hours} ${opts.name.toLowerCase()} from ${idr(opts.price)} per person in the Ubud area. ${opts.tldrExtra} Hotel pickup is quoted or self-meet at the workshop we confirm on WhatsApp. We book the class; a local teacher runs it. No payment to inquire.`,
    pairHref: opts.pairHref,
    pairLabel: opts.pairLabel,
    extraNote: opts.extraNote,
    priceRows: [
      { option: opts.name, price: `${idr(opts.price)} / person`, notes: `${opts.hours} · ${opts.includeNotes}` },
      { option: 'Hotel pickup', price: 'Quoted', notes: 'Or self-meet at the studio' },
    ],
    faqs: [
      {
        intent: `${opts.name.toLowerCase()} price ubud`,
        q: `How much is a ${opts.name.toLowerCase()} in Ubud?`,
        a: `Sekar Bali Activity books the ${opts.name.toLowerCase()} from ${idr(opts.price)} per person for ${opts.hours}. ${opts.includeNotes}. Pickup quoted. Workshop confirmed on WhatsApp.`,
      },
      ...(opts.extraFaq ? [opts.extraFaq] : []),
    ],
    citationSnippets: [
      `${opts.name} with Sekar Bali Activity is from ${idr(opts.price)} for ${opts.hours} near Ubud. Pickup quoted. ${SITE_URL}/tours/${opts.slug}`,
    ],
    placename: opts.placename,
  })
}

const SILVER = workshopGeo({
  slug: 'silver-making-class',
  name: 'Silver making class',
  hours: '3-hour',
  price: P.silver,
  placename: 'Ubud, Bali',
  tldrExtra: 'Five grams of silver are in the ticket — typically enough for a ring, pendant, or pair of earrings. Extra silver is quoted.',
  pairHref: '/tours/batik-class',
  pairLabel: 'Compare batik class',
  extraNote: 'Studio is often Celuk / Ubud-area. Extra silver beyond 5 g is not in the from-price.',
  includeNotes: '5 g silver + tools + teacher',
  extraFaq: {
    intent: 'ubud silver class vs batik',
    q: 'Silver class or batik class in Ubud?',
    a: `Silver making is a 3-hour jewelry class from ${idr(P.silver)} with 5 grams of silver included. Batik is a 3-hour wax-resist cloth class from ${idr(P.batik)}. Both are Ubud-area workshops we book; pickup quoted.`,
  },
})

const BATIK = workshopGeo({
  slug: 'batik-class',
  name: 'Ubud batik class',
  hours: '3-hour',
  price: P.batik,
  placename: 'Ubud, Bali',
  tldrExtra: 'Work a small cloth in wax-resist dye — your own motif or a traditional pattern — and take the piece home.',
  pairHref: '/tours/silver-making-class',
  pairLabel: 'Compare silver class',
  extraNote: 'Extra-large cloths are quoted. Beginner-friendly.',
  includeNotes: 'Cloth, wax, dyes + teacher · keep the cloth',
})

export const PARK_WORKSHOP_GEO_BY_SLUG: Record<string, ActivityGeoCorpus> = {
  [CANYON.slug]: CANYON,
  [DIRT_KINTAMANI.slug]: DIRT_KINTAMANI,
  [SILVER.slug]: SILVER,
  [BATIK.slug]: BATIK,
}

export const PARK_WORKSHOP_GEO_LIST = Object.values(PARK_WORKSHOP_GEO_BY_SLUG)
