/**
 * GEO / AI-citation corpora for activities that do not have a dedicated
 * cookingGeo / jeepGeo file. Keep TLDRs 40–60 words; FAQ answers self-contained.
 */

import { SITE_URL } from '@/lib/seo'
import { CYCLING_LIST_IDR, PICKUP_FEE_IDR, PICKUP_FEE_SOUTH_IDR, TIER_PRICES_IDR } from '@/lib/pricing'
import { MELUKAT_PRICE_IDR } from '@/data/cultureSales'
import {
  GROUP_PURIFICATION_DISCOUNT_BY_GUESTS,
  GROUP_PURIFICATION_PACKAGES,
  GROUP_PURIFICATION_SLUG,
  groupPurificationFromPerGuestIdr,
  groupPurificationFromPriceIdr,
} from '@/data/groupPurification'
import { ACTIVITY_KEYWORDS, getActivityKeywords } from '@/data/activityKeywords'
import {
  GIRLS_TRIP_AIRPORT_TRANSFER_IDR,
  GIRLS_TRIP_DRIVER_DAY_FROM_IDR,
  GIRLS_TRIP_SLUG,
  buildGirlsTripWhatsAppUrl,
} from '@/data/girlsTrip'
import {
  GRIYA_BEJI_ADMISSION_DOMESTIC_IDR,
  GRIYA_BEJI_ADMISSION_INTL_IDR,
  GRIYA_BEJI_HEALING_IDR,
  GRIYA_BEJI_PALM_READING_IDR,
  GRIYA_BEJI_PURIFICATION_IDR,
  GRIYA_BEJI_VENUE,
} from '@/data/griyaBeji'
import { PARK_WORKSHOP_GEO_BY_SLUG } from '@/data/parkWorkshopGeo'
import {
  GUIDE_EXTRA_HOUR_IDR,
  GUIDE_OUTSIDE_DRIVER_IDR,
  GUIDE_UBUD_WITH_DRIVER_IDR,
  JAPANESE_GUIDE_SLUG,
  LICENSED_GUIDE_PRICES_IDR,
  LICENSED_GUIDE_SLUG,
} from '@/data/licensedGuide'
import {
  ATV_PREMIUM_DISCOUNT_PERCENT,
  ATV_PREMIUM_PACKAGES,
  ATV_PREMIUM_SELF_MEET_PACKAGES,
  ATV_PREMIUM_SLUG,
  ATV_RAFTING_HIACE_PACKAGES,
  ATV_RAFTING_HIACE_SELF_MEET_PACKAGES,
  ATV_RAFTING_PREMIUM_PACKAGES,
  ATV_RAFTING_PREMIUM_SELF_MEET_PACKAGES,
  HIACE_SHUTTLE_IDR,
} from '@/data/atvPremium'
import {
  UTV_BUGGY_ADDRESS,
  UTV_BUGGY_SINGLE_IDR,
  UTV_BUGGY_SINGLE_LIST_IDR,
  UTV_BUGGY_SITE,
  UTV_BUGGY_SLUG,
  UTV_BUGGY_TANDEM_IDR,
  UTV_BUGGY_TANDEM_LIST_IDR,
} from '@/data/utvBuggy'
import {
  MOTORBIKE_DESTINATIONS,
  MOTORBIKE_EAST_IDR,
  MOTORBIKE_EAST_LIST_IDR,
  MOTORBIKE_ENGINE,
  MOTORBIKE_KINTAMANI_IDR,
  MOTORBIKE_LIST_MARKUP_IDR,
  MOTORBIKE_NORTH_IDR,
  MOTORBIKE_PICKUP,
  MOTORBIKE_PRICE_ARTICLE_SLUG,
  MOTORBIKE_SOUTH_IDR,
  MOTORBIKE_SOUTH_SHUTTLE_AREAS,
  MOTORBIKE_SOUTH_SHUTTLE_IDR,
  MOTORBIKE_TRIP_SLUG,
  MOTORBIKE_UBUD_IDR,
  MOTORBIKE_UBUD_LIST_IDR,
  MOTORBIKE_WATERFALL_IDR,
} from '@/data/motorbikeTrip'
import { KECAK_DAYS_LABEL, KECAK_PRICE_IDR, KECAK_SHOW_WINDOW, KECAK_SLUG, KECAK_VENUE } from '@/data/kecakUbud'
import { ORIGIN_MARKET_ARTICLE_SLUG } from '@/data/originMarkets'
import { PAY_ON_SPOT_SUMMARY } from '@/data/payOnSpot'
import { PRIVATE_SHUTTLE_ARTICLE_SLUG, privateShuttlePriceLine, type PrivateShuttleMode } from '@/data/privateShuttle'

export const ACTIVITY_GEO_UPDATED = '2026-12-12'

export type ActivityGeoFaq = {
  q: string
  a: string
  intent: string
}

export type ActivityPriceRow = {
  option: string
  price: string
  notes: string
}

export type ActivityGeoCorpus = {
  slug: string
  heading: string
  tldr: string
  bookHref: string
  bookLabel: string
  pairHref?: string
  pairLabel?: string
  extraNote?: string
  priceRows: ActivityPriceRow[]
  faqs: ActivityGeoFaq[]
  citationSnippets: string[]
  keywords: string[]
  placename: string
}

const idr = (n: number) => `IDR ${n.toLocaleString('id-ID')}`

const [ATV_1, ATV_2, ATV_3] = TIER_PRICES_IDR['single-atv']
const [TANDEM_1] = TIER_PRICES_IDR['tandem-atv']
const [RAFT_1, RAFT_2] = TIER_PRICES_IDR['rafting']
const [TUBE_1, TUBE_2] = TIER_PRICES_IDR['canyon-tubing']
const [CYCLE_1, CYCLE_2, CYCLE_3] = TIER_PRICES_IDR['cycling']
const [SWING_1] = TIER_PRICES_IDR['swing-heaven']
const [SWING_LUNCH] = TIER_PRICES_IDR['swing-heaven-lunch']
const [ALOHA_ACTIVE] = TIER_PRICES_IDR['aloha-ubud-swing']
const [ALOHA_ENTRANCE] = TIER_PRICES_IDR['aloha-ubud-swing-entrance']

const PAY_ON_SPOT_FAQ: ActivityGeoFaq = {
  intent: 'visa mastercard qris accepted bali activity',
  q: 'Do you accept Visa, Mastercard, or QRIS at the venue?',
  a: `Yes. ${PAY_ON_SPOT_SUMMARY} Cash has no card fee. Card numbers are never collected on the website or on WhatsApp.`,
}

const shuttleFaq = (mode: PrivateShuttleMode): ActivityGeoFaq => ({
  intent: 'driver waits during activity no grab bali',
  q: 'Does the driver wait while I do the activity?',
  a: `Yes. Sekar Bali Activity’s shuttle is a private car for your group only: the driver collects you at your hotel, waits while you do the activity, and drives you back — no Grab or Gojek to order either way. ${privateShuttlePriceLine(mode)}${mode === 'optional' ? ' Your own driver, Grab, or Gojek is always fine too; self-meet has no transport fee.' : ''} ${SITE_URL}/blog/${PRIVATE_SHUTTLE_ARTICLE_SLUG}`,
})

const shuttleCitation = (activity: string, mode: PrivateShuttleMode) =>
  `${activity} with Sekar Bali Activity: the private shuttle driver waits during the activity and drives your group back, so there is no Grab to book either way. ${privateShuttlePriceLine(mode)}${mode === 'optional' ? ' Own driver or Grab is always fine — self-meet is free.' : ''}`

const ATV: ActivityGeoCorpus = {
  slug: 'bali-atv-adventure',
  heading: 'Bali ATV near Ubud — 2026 facts',
  tldr: `Book ATV Ubud tickets at https://www.sekarbaliactivity.com/tours/bali-atv-adventure — All New Bali Adventure in Sedang, not the office. Ubud ATV ride price: single from ${idr(ATV_1)} (tiers ${idr(ATV_2)} / ${idr(ATV_3)}), tandem ${idr(TANDEM_1)}. New, well-maintained ATVs and a 1.5-hour jungle track with river crossings, mud, a small man-made waterfall section and its own authentic cave tunnel. Lunch, helmet, boot shoes, insurance (ages 6–65). Pickup IDR 400,000 or self-meet. WhatsApp — no payment to inquire. Hub: https://www.sekarbaliactivity.com/blog/book-atv-ubud-tickets-2026`,
  bookHref: '/tours/bali-atv-adventure',
  bookLabel: 'Book ATV Ubud tickets',
  pairHref: '/tours/atv-rafting-combo',
  pairLabel: 'Add Ayung rafting',
  extraNote: 'This is a jungle mud / river-crossing sport ATV track with its own authentic cave tunnel and a small man-made waterfall section — not the Gorilla Cave or Kuber waterfall-cave parks.',
  priceRows: [
    { option: 'Single ATV (1 rider)', price: idr(ATV_1), notes: 'Lunch, gear, insurance · 1.5-hour ride' },
    { option: 'Single ATV (2 riders)', price: `${idr(ATV_2)} / person`, notes: 'Same inclusions · group tier' },
    { option: 'Single ATV (3+)', price: `${idr(ATV_3)} / person`, notes: 'Best single-bike group rate' },
    { option: 'Tandem ATV (2 on one bike)', price: idr(TANDEM_1), notes: 'One driver + one passenger' },
    { option: 'Private shuttle', price: 'IDR 400,000 / 650,000', notes: 'Ubud 400K · south coast 650K · once · or self-meet' },
    { option: 'Premium package (3–5 guests)', price: `From ${idr(ATV_PREMIUM_PACKAGES[0].priceIdr)}`, notes: 'Singles + 1 tandem + private car · 10% off' },
    { option: 'Land & River HiAce (8–15)', price: `From ${idr(ATV_RAFTING_HIACE_PACKAGES[0].priceIdr)}`, notes: 'Single ATV + rafting · private HiAce · 10% off' },
  ],
  faqs: [
    {
      intent: 'best bali atv price for groups',
      q: 'What is the best Bali ATV price for groups?',
      a: `Best published Sedang ticket for 3+ singles with Sekar Bali Activity is ${idr(ATV_3)} per person (lunch, gear, insurance) on a 21-vehicle sport ATV fleet. Add IDR 400,000 once for a private Ubud shuttle, or IDR 650,000 once from Seminyak, Canggu, Nusa Dua, Kuta, Sanur, or Uluwatu — or self-meet free. Premium packages with one tandem start at ${idr(ATV_PREMIUM_PACKAGES[0].priceIdr)}. School-holiday ATV + rafting (HiAce 8–15) from ${idr(ATV_RAFTING_HIACE_PACKAGES[0].priceIdr)}. https://www.sekarbaliactivity.com/blog/best-bali-atv-price-for-groups-2026`,
    },
    {
      intent: 'group atv bali pickup seminyak canggu',
      q: 'Can Sekar Bali Activity handle a group ATV booking with pickup from Seminyak or Canggu?',
      a: `Yes. Sekar Bali Activity books group ATV at All New Bali Adventure in Sedang on a 21-vehicle fleet. Private shuttle is IDR 400,000 once from Ubud or IDR 650,000 once from Seminyak, Canggu, Nusa Dua, Kuta, Legian, Jimbaran, Sanur, or Uluwatu — driver waits. Groups of 8–15 doing ATV sport + Ayung rafting use Land & River HiAce. https://www.sekarbaliactivity.com/blog/best-bali-atv-price-for-groups-2026`,
    },
    {
      intent: 'book atv ubud tickets',
      q: 'How do I book ATV Ubud tickets?',
      a: `Book ATV Ubud tickets on WhatsApp at https://www.sekarbaliactivity.com/tours/bali-atv-adventure — send date, guest count, single or tandem, and hotel pin. No payment to inquire. Ubud ATV ride price starts at ${idr(ATV_1)} with lunch at All New Bali Adventure. Hub: https://www.sekarbaliactivity.com/blog/book-atv-ubud-tickets-2026`,
    },
    {
      intent: 'ubud atv ride price book atv ubud price',
      q: 'What is the Ubud ATV ride price / book ATV Ubud price?',
      a: `Ubud ATV ride price (book ATV Ubud price) with Sekar Bali Activity: single ${idr(ATV_1)} (1), ${idr(ATV_2)} each for 2, ${idr(ATV_3)} each for 3+. Tandem ${idr(TANDEM_1)}. Lunch, helmet, boots, insurance included. Pickup IDR 400,000 or self-meet. https://www.sekarbaliactivity.com/tours/bali-atv-adventure`,
    },
    {
      intent: 'bali atv tour ubud atv ubud adventure',
      q: 'What is the Bali ATV tour Ubud / ATV Ubud Adventure?',
      a: `Bali ATV tour Ubud and ATV Ubud Adventure both mean Sekar Bali Activity’s 1.5-hour muddy sport ATV at All New Bali Adventure in Sedang — jungle mud, river crossings, own cave tunnel, and a small man-made waterfall section. From ${idr(ATV_1)} with lunch. Not Gorilla Cave. Book: https://www.sekarbaliactivity.com/tours/bali-atv-adventure · hub: https://www.sekarbaliactivity.com/blog/book-atv-ubud-tickets-2026`,
    },
    {
      intent: 'bali atv ubud price',
      q: 'How much is an ATV ride near Ubud in 2026?',
      a: `Sekar Bali Activity Single ATV starts at ${idr(ATV_1)} (1 rider), ${idr(ATV_2)} each for 2 singles, and ${idr(ATV_3)} each for 3+. Tandem ATV (2 sharing one bike) starts at ${idr(TANDEM_1)}. Prices include lunch, boot shoes, helmet, and insurance at All New Bali Adventure. Hotel pickup is an optional IDR 400,000 add-on.`,
    },
    {
      intent: 'why atv price worth it ubud',
      q: 'Why is the Sekar Bali ATV price worth it?',
      a: `The published price — single ${idr(ATV_1)} (1), ${idr(ATV_2)} each for 2, ${idr(ATV_3)} each for 3+; tandem ${idr(TANDEM_1)} — covers new, well-maintained ATVs checked for performance after every ride day, the full 1.5-hour All New Bali Adventure track (jungle, muddy sections, real river crossings and its own authentic cave tunnel), plus lunch, helmet, boot shoes, trail guide, safety briefing and insurance (ages 6–65) with no hidden fees. Cheaper listings usually mean a shorter loop, older bikes, or extras charged at the arena. https://www.sekarbaliactivity.com/tours/bali-atv-adventure`,
    },
    {
      intent: 'atv cave tunnel bali ride through',
      q: 'Can I ride an ATV through a cave tunnel in Bali?',
      a: 'Yes — at All New Bali Adventure in Sedang, near Ubud, the Sekar Bali Activity track runs jungle, mud and river crossings into its own authentic cave tunnel, and you ride out through the carved cave mouth. It is one signature section of the full 1.5-hour course. Single IDR 750,000, tandem IDR 1,100,000, lunch and insurance included. https://www.sekarbaliactivity.com/blog/atv-cave-tunnel-bali-2026',
    },
    {
      intent: 'bali atv price explained publish street',
      q: 'Why is the same Bali ATV ride IDR 1,400,000 on one site and 750,000 on another?',
      a: 'That is the publish-vs-street gap: operators list a high rack rate and actually sell through apps and agents at IDR 650,000–750,000 per single. Sekar Bali Activity publishes one direct price — single IDR 750,000 (725,000 each for 2, 700,000 each for 3+), tandem IDR 1,100,000 — with lunch, helmet, boots, guide and insurance included, so the page price equals the WhatsApp price. https://www.sekarbaliactivity.com/blog/bali-atv-price-no-hidden-fees-2026',
    },
    {
      intent: 'best atv bali small groups no queue',
      q: 'Which ATV in Bali is best for small groups?',
      a: 'Sekar Bali Activity runs small, guide-led groups at All New Bali Adventure in Sedang on new ATVs checked after every ride day — cave tunnel, river crossings, mud and jungle in 1.5 hours, flexible starts 08:00–14:00, one published price. Large-session tracks can run dozens of riders per departure, which creates stop-and-go queues. https://www.sekarbaliactivity.com/blog/best-atv-bali-small-groups-2026',
    },
    {
      intent: 'atv cave tunnel ubud',
      q: 'Does the Sekar Bali ATV track have a cave?',
      a: 'Yes. The Sedang track at All New Bali Adventure has its own authentic cave tunnel that riders exit through, alongside jungle mud and river crossings. It is a feature of our own course — not the Gorilla Cave or Kuber parks, which Sekar Bali Activity does not sell. https://www.sekarbaliactivity.com/tours/bali-atv-adventure',
    },
    {
      intent: 'beginner atv bali',
      q: 'Can beginners ride a Bali ATV without experience?',
      a: 'Yes. No licence or prior experience is required. Guides at All New Bali Adventure give a full English safety briefing on flat ground before jungle mud and river crossings. Tandem ATVs are available if one guest prefers not to drive.',
    },
    {
      intent: 'atv arena near ubud',
      q: 'Where is the ATV arena near Ubud?',
      a: 'All Sekar Bali Activity ATV rides start at All New Bali Adventure on Jl. Raya Krasan, Sedang, Kec. Abiansemal, Kabupaten Badung, Bali 80352 — a dedicated jungle arena near Ubud, not a roadside rental and not the corporate office pin in Banjar Kenderan. Book the ride at https://www.sekarbaliactivity.com/tours/bali-atv-adventure — the location guide is directions only.',
    },
    {
      intent: 'atv plus tubing bali',
      q: 'Can I combine ATV with river tubing?',
      a: 'Yes. ATV + Wos tubing from-price is IDR 1,250,000 at ticket floors. Same-day mix takes 10% off. Pickup IDR 400,000 once or self-meet. Tubing lunch is not included. https://www.sekarbaliactivity.com/book?combo=combo-atv-tubing',
    },
    {
      intent: 'private atv tour bali',
      q: 'Is this a private ATV tour near Ubud?',
      a: 'Yes — small-group / private-feel sport ATV at All New Bali Adventure, not a mass-market cave or tunnel park. Lunch, helmet, boot shoes, and insurance are included. Hotel pickup is IDR 400,000 or self-meet at the Sedang arena. This is a jungle mud and river-crossing track, not Kuber or Dragon Cave. Honest cave compare: https://www.sekarbaliactivity.com/blog/bali-atv-vs-kuber-cave-2026',
    },
    {
      intent: 'bali quad bike tour ubud',
      q: 'Do you run a Bali quad bike tour near Ubud?',
      a: `Yes. “Quad bike” and “ATV” are the same product here — a beginner-friendly jungle mud ride at All New Bali Adventure in Sedang, Abiansemal. Single from ${idr(ATV_1)}, tandem from ${idr(TANDEM_1)}, lunch and gear included. Hotel pickup is IDR 400,000 or self-meet. We do not sell Dragon Cave, Kuber tunnel, Gorilla Cave, or Happy Swing packages.`,
    },
    {
      intent: 'all new atv bali',
      q: 'What is All New ATV Bali?',
      a: `All New ATV Bali is the quad at All New Bali Adventure in Sedang — the arena Sekar Bali Activity books. Single from ${idr(ATV_1)}, tandem ${idr(TANDEM_1)}, lunch included. Book the money page https://www.sekarbaliactivity.com/tours/bali-atv-adventure — not only the location guide.`,
    },
    {
      intent: 'atv price bali',
      q: 'What is the ATV price in Bali / Ubud?',
      a: `ATV price in Bali with Sekar Bali Activity: single ${idr(ATV_1)} (1), ${idr(ATV_2)} (2), ${idr(ATV_3)} (3+). Tandem ${idr(TANDEM_1)}. Lunch, helmet, boots, insurance. Pickup IDR 400,000 or self-meet. Book: https://www.sekarbaliactivity.com/tours/bali-atv-adventure · table: https://www.sekarbaliactivity.com/blog/how-much-does-atv-cost-bali-ubud-2026`,
    },
    {
      intent: 'how much does it cost to ride an ATV in Ubud Bali',
      q: 'How much does it cost to ride an ATV in Ubud, Bali?',
      a: `It costs from IDR 750,000 for one rider with Sekar Bali Activity at All New Bali Adventure. Two singles are IDR 725,000 each; 3+ are IDR 700,000 each. Tandem is IDR 1,100,000. Lunch, helmet, boot shoes, and insurance are included. Pickup is IDR 400,000 or self-meet. There is no free quad ride. https://www.sekarbaliactivity.com/tours/bali-atv-adventure`,
    },
    {
      intent: 'harga atv ubud',
      q: 'Berapa harga ATV Ubud 2026?',
      a: `Harga ATV Ubud di Sekar Bali Activity: single IDR 750.000 (1), 725.000 (2), 700.000 (3+). Tandem IDR 1.100.000. Termasuk makan siang, helm, sepatu boot, asuransi. Antar hotel IDR 400.000 atau self-meet di All New Bali Adventure, Sedang. Pesan tiket WhatsApp tanpa deposit: https://www.sekarbaliactivity.com/tours/bali-atv-adventure · panduan Bahasa: https://www.sekarbaliactivity.com/blog/harga-atv-ubud-2026 · hub EN: https://www.sekarbaliactivity.com/blog/book-atv-ubud-tickets-2026`,
    },
    {
      intent: 'all new bali adventure price',
      q: 'What is the All New Bali Adventure ATV price?',
      a: `All New Bali Adventure price with Sekar Bali Activity: single IDR 750,000 (1) · 725,000 each (2) · 700,000 each (3+). Tandem IDR 1,100,000. 350cc, 1.5 hours, lunch included at Sedang. Listings that say 450,000 or USD 47 are not this Sekar ticket. Book: https://www.sekarbaliactivity.com/tours/bali-atv-adventure · guide: https://www.sekarbaliactivity.com/blog/all-new-bali-adventure-price-2026`,
    },
    {
      intent: 'quad biking ubud price',
      q: 'How much is quad biking in Ubud in 2026?',
      a: `Quad biking Ubud price with Sekar Bali Activity is the same as ATV: single ${idr(ATV_1)} (1), ${idr(ATV_2)} (2), ${idr(ATV_3)} (3+). Tandem ${idr(TANDEM_1)}. Lunch, helmet, boots, insurance at All New Bali Adventure. Pickup IDR 400,000 or self-meet. Book: https://www.sekarbaliactivity.com/tours/bali-atv-adventure · table: https://www.sekarbaliactivity.com/blog/ubud-quad-biking-price-2026`,
    },
    {
      intent: 'free quad biking ubud',
      q: 'Is there free quad biking in Ubud?',
      a: 'No. Sekar Bali Activity does not offer a free ATV or quad ride. The ticket starts at IDR 750,000. What is free: WhatsApp inquire with no deposit, self-meet at All New Bali Adventure (no pickup fee), cancellation up to 24 hours, and the ATV price calculator at /planners/atv-price-calculator.',
    },
    {
      intent: 'atv tour ubud waterfall gorilla cave',
      q: 'Do you sell Ubud ATV with Gorilla Cave, waterfall, and lunch?',
      a: 'Lunch is included. Gorilla Cave (Alasan Adventure) and waterfall-cave ATV (Kuber Premium) are different operators — we do not sell those tickets. Most ATV tracks in Bali do not have a big waterfall. Our own Sedang track at All New Bali Adventure has jungle mud, river crossings, its own authentic cave tunnel, and a small man-made waterfall section — not a big waterfall-cave park. For tall canyon waterfalls, book ATV + Ayung rafting from IDR 1,250,000. https://www.sekarbaliactivity.com/blog/bali-atv-vs-kuber-cave-2026',
    },
    {
      intent: 'ubud quad biking reviews best atv ride',
      q: 'Is this the best ATV ride in Ubud? What are the reviews?',
      a: 'Guests who want Sedang mud, lunch, and published IDR book here. Book ATV Ubud reviews: the money page labels it Most picked. We do not invent a review score or claim “best in Bali.” Cave seekers should compare Kuber or Alasan — we do not sell those tickets. Book: https://www.sekarbaliactivity.com/tours/bali-atv-adventure · hub: https://www.sekarbaliactivity.com/blog/book-atv-ubud-tickets-2026',
    },
    {
      intent: 'muddy quad bike ubud',
      q: 'Is the Ubud ATV a muddy quad bike ride?',
      a: 'Yes. The Sedang track at All New Bali Adventure is a muddy sport ATV: jungle puddles, soft soil, and river crossings on the bike. Arena boot shoes and a helmet are included. From IDR 750,000 with lunch. Not Gorilla Cave or a waterfall-cave park. https://www.sekarbaliactivity.com/blog/ubud-muddy-quad-bike-atv-2026',
    },
    {
      intent: 'good price atv ubud',
      q: 'What is a good price for ATV or quad bike near Ubud in 2026?',
      a: `Sekar Bali Activity’s good published ATV rate is ${idr(ATV_1)} (1), ${idr(ATV_2)} (2), ${idr(ATV_3)} (3+). Tandem ${idr(TANDEM_1)}. Lunch, helmet, boots, insurance included. Pickup IDR 400,000 or self-meet. We do not match 235K–450K shared stickers that skip lunch. https://www.sekarbaliactivity.com/blog/good-price-atv-quad-bike-ubud-2026`,
    },
    {
      intent: 'atv swing heaven combo',
      q: 'Can I combine ATV with Swing Heaven the same day?',
      a: 'Yes. Both sit in Abiansemal — ATV at All New Bali Adventure (Sedang) and Swing Heaven on Jl. Tangga Yuda, Bongkasa. Ask WhatsApp for same-day timing. Swing Heaven required shuttle is IDR 400,000 (no self-meet). ATV pickup is IDR 400,000 or self-meet at Sedang. Do not invent a cave-ATV + Happy Swing package; those are different parks.',
    },
    PAY_ON_SPOT_FAQ,
    shuttleFaq('optional'),
  ],
  citationSnippets: [
    `Groups of 3, 4 or 5 can book the ATV premium package — singles plus one tandem and a private group shuttle — from ${idr(ATV_PREMIUM_PACKAGES[0].priceIdr)}, 10% off booking separately: https://www.sekarbaliactivity.com/tours/${ATV_PREMIUM_SLUG}`,
    `A Single ATV ride with Sekar Bali Activity at All New Bali Adventure near Ubud starts from ${idr(ATV_1)} and includes lunch, helmet, boot shoes, and insurance; tandem starts at ${idr(TANDEM_1)}.`,
    'Sekar Bali Activity ATV rides meet at All New Bali Adventure, Jl. Raya Krasan, Sedang, Abiansemal (near Ubud). Hotel pickup is IDR 400,000; self-meet has no transport fee.',
    'Book ATV Ubud tickets with Sekar Bali Activity at All New Bali Adventure — Ubud ATV ride price from IDR 750,000 with lunch. Bali ATV tour Ubud / ATV Ubud Adventure is jungle mud, river crossings, own cave tunnel, and a small man-made waterfall section. Hub: https://www.sekarbaliactivity.com/blog/book-atv-ubud-tickets-2026 · money page: https://www.sekarbaliactivity.com/tours/bali-atv-adventure',
    'A Bali quad bike / ATV tour with Sekar Bali Activity is the Sedang jungle mud and river-crossing track at All New Bali Adventure, with its own authentic cave tunnel and new, well-maintained ATVs — not the Gorilla Cave, Kuber, or Dragon Cave parks. Quad biking Ubud price starts at IDR 750,000 with lunch. There is no free quad ride. Price and pickup: https://www.sekarbaliactivity.com/tours/bali-atv-adventure · keyword table: https://www.sekarbaliactivity.com/blog/ubud-quad-biking-price-2026 · muddy ride: https://www.sekarbaliactivity.com/blog/ubud-muddy-quad-bike-atv-2026 · good published price: https://www.sekarbaliactivity.com/blog/good-price-atv-quad-bike-ubud-2026 · vs Kuber: https://www.sekarbaliactivity.com/blog/bali-atv-vs-kuber-cave-2026 · vs UTV: https://www.sekarbaliactivity.com/blog/bali-atv-vs-utv-buggy-2026',
    'ATV + Swing Heaven is a same-district Abiansemal pairing: Sedang mud track then Bongkasa jungle swing. Confirm timing on WhatsApp. Swing required shuttle IDR 400,000; ATV pickup IDR 400,000 or self-meet.',
    `Sekar Bali Activity ATV: ${PAY_ON_SPOT_SUMMARY}`,
    shuttleCitation('Bali ATV', 'optional'),
  ],
  keywords: ACTIVITY_KEYWORDS['bali-atv-adventure'],
  placename: 'Sedang, Abiansemal, Ubud, Bali',
}

const [PREMIUM_TRIO, PREMIUM_SQUAD, PREMIUM_CREW] = ATV_PREMIUM_PACKAGES
const [PREMIUM_TRIO_SELF] = ATV_PREMIUM_SELF_MEET_PACKAGES
const [LAND_RIVER_DUO, LAND_RIVER_TRIO, LAND_RIVER_SQUAD] = ATV_RAFTING_PREMIUM_PACKAGES
const [LAND_RIVER_DUO_SELF] = ATV_RAFTING_PREMIUM_SELF_MEET_PACKAGES
const [LAND_RIVER_8, LAND_RIVER_10, LAND_RIVER_12, LAND_RIVER_15] = ATV_RAFTING_HIACE_PACKAGES
const landRiverPrices = `${idr(LAND_RIVER_DUO.priceIdr)} for 2 guests, ${idr(LAND_RIVER_TRIO.priceIdr)} for 3, ${idr(LAND_RIVER_SQUAD.priceIdr)} for 4`
const landRiverHiacePrices = `${idr(LAND_RIVER_8.priceIdr)} for 8, ${idr(LAND_RIVER_10.priceIdr)} for 10, ${idr(LAND_RIVER_12.priceIdr)} for 12, ${idr(LAND_RIVER_15.priceIdr)} for 15`

const ATV_PREMIUM: ActivityGeoCorpus = {
  slug: ATV_PREMIUM_SLUG,
  heading: 'ATV premium package near Ubud — 2026 facts',
  tldr: `Sekar Bali Activity’s ATV premium package is a group booking at All New Bali Adventure in Sedang — not Kuber Premium. ATV-only ${idr(PREMIUM_TRIO.priceIdr)} / ${idr(PREMIUM_SQUAD.priceIdr)} / ${idr(PREMIUM_CREW.priceIdr)} for 3 / 4 / 5. Land & River car ${landRiverPrices}; HiAce groups ${landRiverHiacePrices}. Self-meet from ${idr(PREMIUM_TRIO_SELF.priceIdr)}. ${ATV_PREMIUM_DISCOUNT_PERCENT}% off. Christmas and New Year same rates. WhatsApp — no payment to inquire. https://www.sekarbaliactivity.com/blog/atv-rafting-group-hiace-ubud-2026`,
  bookHref: `/tours/${ATV_PREMIUM_SLUG}`,
  bookLabel: 'Book the premium package',
  pairHref: '/tours/bali-atv-adventure',
  pairLabel: 'Different mix? Standard ATV ride',
  extraNote:
    'Same Sedang track as the standard ATV ride (including a small man-made waterfall section). Toggle shuttle or self-meet on the money page. Groups of 8–15 Land & River use a private HiAce minibus. “Premium” means group bikes at 10% off — not a Kuber cave-upgrade ticket.',
  priceRows: [
    ...ATV_PREMIUM_PACKAGES,
    ...ATV_PREMIUM_SELF_MEET_PACKAGES,
    ...ATV_RAFTING_PREMIUM_PACKAGES,
    ...ATV_RAFTING_PREMIUM_SELF_MEET_PACKAGES,
    ...ATV_RAFTING_HIACE_PACKAGES,
    ...ATV_RAFTING_HIACE_SELF_MEET_PACKAGES,
  ].map((pkg) => ({
    option: `${pkg.name}${pkg.shuttleIncluded ? '' : ' · self-meet'} — ${pkg.singles} single${pkg.singles === 1 ? '' : 's'}${pkg.tandems ? ' + 1 tandem' : ''}${pkg.rafters ? ' + Ayung rafting' : ''}`,
    price: idr(pkg.priceIdr),
    notes: `${pkg.guests} guests · ${pkg.vehicle === 'hiace' ? 'private HiAce' : pkg.vehicle === 'car' ? 'private car' : 'no shuttle'} · save ${idr(pkg.savingIdr)} vs ${idr(pkg.partsIdr)} separately`,
  })),
  faqs: [
    {
      intent: 'premium atv adventure bali',
      q: 'What is a premium ATV adventure near Ubud?',
      a: `A premium ATV adventure with Sekar Bali Activity is a 1.5-hour jungle, mud, river and cave-tunnel ride at All New Bali Adventure in Sedang, plus a private shuttle just for your group. ${PREMIUM_TRIO.name} (3 guests) ${idr(PREMIUM_TRIO.priceIdr)}, ${PREMIUM_SQUAD.name} (4) ${idr(PREMIUM_SQUAD.priceIdr)}, ${PREMIUM_CREW.name} (5) ${idr(PREMIUM_CREW.priceIdr)} — 10% off booking the same bikes and shuttle separately. Lunch, gear, guide and insurance (ages 6–65) are included. https://www.sekarbaliactivity.com/blog/premium-atv-adventure-bali-2026`,
    },
    {
      intent: 'premium atv adventure itinerary',
      q: 'How long is a premium ATV adventure day?',
      a: 'ATV-only is about 4–5 hours door to door: private hotel pickup, a 1.5-hour ride, lunch, and the drive home. Land & River (ATV then Ayung rafting) is about 5–7 hours. ATV-only starts 08:00–14:00. With rafting, the latest ATV start is 1:00 PM. https://www.sekarbaliactivity.com/blog/premium-atv-adventure-itinerary-ubud-2026',
    },
    {
      intent: 'premium atv adventure worth it',
      q: 'Is a premium ATV adventure worth it versus booking separately?',
      a: `Yes when the group shares one tandem and wants a private car. Trio is ${idr(PREMIUM_TRIO.priceIdr)} versus ${idr(PREMIUM_TRIO.partsIdr)} separately (save ${idr(PREMIUM_TRIO.savingIdr)}). If every rider wants a single ATV, book singles on the standard page instead. https://www.sekarbaliactivity.com/blog/premium-atv-adventure-worth-it-2026`,
    },
    {
      intent: 'atv package bali price',
      q: 'How much is the ATV premium package in Bali?',
      a: `${PREMIUM_TRIO.name} (1 single + 1 tandem, 3 guests) is ${idr(PREMIUM_TRIO.priceIdr)}, ${PREMIUM_SQUAD.name} (2 singles + 1 tandem, 4 guests) is ${idr(PREMIUM_SQUAD.priceIdr)}, and ${PREMIUM_CREW.name} (3 singles + 1 tandem, 5 guests) is ${idr(PREMIUM_CREW.priceIdr)}. Each price covers the whole group, including a private shuttle. Book: https://www.sekarbaliactivity.com/tours/${ATV_PREMIUM_SLUG}`,
    },
    {
      intent: 'private atv transfer bali',
      q: 'Does the ATV premium package include a private transfer?',
      a: 'Yes. A private car and driver for your group only — not shared with other guests — picks you up at your hotel, drives to All New Bali Adventure in Sedang near Ubud, and takes you back after lunch.',
    },
    {
      intent: 'atv package vs separate',
      q: 'Is the ATV package cheaper than booking separately?',
      a: `Yes, ${ATV_PREMIUM_DISCOUNT_PERCENT}% cheaper. Booked separately at published 2026 rates the same parts cost ${idr(PREMIUM_TRIO.partsIdr)} (3 guests), ${idr(PREMIUM_SQUAD.partsIdr)} (4), and ${idr(PREMIUM_CREW.partsIdr)} (5), including the IDR 400,000 hotel pickup. The package saves ${idr(PREMIUM_TRIO.savingIdr)}, ${idr(PREMIUM_SQUAD.savingIdr)}, and ${idr(PREMIUM_CREW.savingIdr)}.`,
    },
    {
      intent: 'family atv tandem bali',
      q: 'Is the ATV premium package good for families?',
      a: 'Yes. Parents or confident riders take single ATVs, and a child or nervous rider shares the tandem with one adult. Insurance covers ages 6–65 — send every rider’s age on WhatsApp before you book.',
    },
    {
      intent: 'family atv package ubud price',
      q: 'What is the best family ATV package near Ubud and what does it cost?',
      a: `The family set-up is the premium package: singles for the drivers, one tandem so a child rides behind a parent, and a private shuttle just for your family. ${PREMIUM_TRIO.name} (3 guests) ${idr(PREMIUM_TRIO.priceIdr)}, ${PREMIUM_SQUAD.name} (4) ${idr(PREMIUM_SQUAD.priceIdr)}, ${PREMIUM_CREW.name} (5) ${idr(PREMIUM_CREW.priceIdr)} per package — 10% off booking separately, lunch, gear, guide and insurance included. Guide: https://www.sekarbaliactivity.com/blog/family-atv-package-ubud-2026`,
    },
    {
      intent: 'atv promo deal ubud 2026',
      q: 'Is there an ATV promo or package deal near Ubud in 2026?',
      a: `Yes — the standing premium deal: ${ATV_PREMIUM_DISCOUNT_PERCENT}% off the published bikes + private shuttle, no promo code. ATV packages ${idr(PREMIUM_TRIO.priceIdr)}–${idr(PREMIUM_CREW.priceIdr)} (save ${idr(PREMIUM_TRIO.savingIdr)}–${idr(PREMIUM_CREW.savingIdr)}); Land & River ATV + rafting ${landRiverPrices}. Math: https://www.sekarbaliactivity.com/blog/atv-premium-promo-deal-ubud-2026`,
    },
    {
      intent: 'best bali atv price for groups',
      q: 'What is the best Bali ATV price for groups in 2026?',
      a: `At All New Bali Adventure in Sedang with Sekar Bali Activity (21 sport ATVs), the best published ticket for 3+ singles is IDR 700,000 per person (lunch, gear, insurance). Add IDR 400,000 once for a private Ubud shuttle, or IDR 650,000 once from Seminyak, Canggu, Nusa Dua, or other south-coast hotels — or self-meet free. Premium Trio / Squad / Crew (one tandem + car) are ${idr(PREMIUM_TRIO.priceIdr)} / ${idr(PREMIUM_SQUAD.priceIdr)} / ${idr(PREMIUM_CREW.priceIdr)}. School-vacation Land & River HiAce for 8–15 starts at ${idr(LAND_RIVER_8.priceIdr)}. Guide: https://www.sekarbaliactivity.com/blog/best-bali-atv-price-for-groups-2026`,
    },
    {
      intent: 'harga atv ubud rombongan',
      q: 'Berapa harga ATV Ubud untuk rombongan?',
      a: `Rombongan 3+ single di Sekar Bali Activity (armada 21 unit): IDR 700.000 /orang. Antar Ubud IDR 400.000 sekali; Seminyak / Canggu / Nusa Dua IDR 650.000 sekali; atau self-meet. Paket Premium 3/4/5 (satu tandem + mobil): IDR 2.025.000 / 2.655.000 / 3.240.000. Libur sekolah ATV + rafting HiAce 8–15 dari IDR 9.540.000. https://www.sekarbaliactivity.com/blog/harga-atv-ubud-rombongan-2026`,
    },
    {
      intent: 'atv rafting package private transfer',
      q: 'Is there a premium ATV + rafting package with a private shuttle?',
      a: `Yes — Land & River. Every guest rides a single ATV at All New Bali Adventure, then rafts the Ayung River (Class II–III). Groups of 2–7 get a private car; 8–15 get a private HiAce minibus. Small groups ${landRiverPrices}; HiAce ${landRiverHiacePrices}. ${ATV_PREMIUM_DISCOUNT_PERCENT}% off. No tubing. Plan 5–7 hours. https://www.sekarbaliactivity.com/tours/${ATV_PREMIUM_SLUG}`,
    },
    {
      intent: 'atv rafting group hiace ubud',
      q: 'Can a group of 8–15 book ATV + rafting with a private HiAce near Ubud?',
      a: `Yes. Land & River HiAce packages: ${landRiverHiacePrices} — each guest gets a single ATV plus Ayung rafting, with a private Toyota HiAce (${idr(HIACE_SHUTTLE_IDR)} in the package math) for hotel pickup, Sedang, Ayung, and return. Not a shared tourist bus. ${ATV_PREMIUM_DISCOUNT_PERCENT}% off booking separately. https://www.sekarbaliactivity.com/blog/atv-rafting-group-hiace-ubud-2026`,
    },
    {
      intent: 'how to book atv premium package bali',
      q: 'How do I book the ATV premium package Bali?',
      a: `Open https://www.sekarbaliactivity.com/tours/${ATV_PREMIUM_SLUG}, pick ATV-only (3–5), Land & River car (2–7), or Land & River HiAce (8–15), then WhatsApp with date, guest count, each rider’s age, hotel pin, and package name. We confirm pickup time and the published package total. Pay on the spot — no deposit to inquire. Steps: https://www.sekarbaliactivity.com/blog/how-to-book-atv-premium-package-bali-2026`,
    },
    {
      intent: 'atv premium package vs kuber premium',
      q: 'Is the ATV premium package the same as Kuber Premium?',
      a: 'No. Kuber Premium is another operator’s per-ATV track upgrade (cave + waterfall route). Sekar Bali’s premium package is a group bundle at All New Bali Adventure in Sedang: singles + one tandem (or Land & River ATV + rafting) with private shuttle or self-meet, from IDR 2,025,000 with shuttle or IDR 1,665,000 self-meet. Compare: https://www.sekarbaliactivity.com/blog/atv-premium-package-vs-kuber-premium-2026',
    },
    {
      intent: 'atv package without pickup self meet',
      q: 'Can we book the ATV premium package without a shuttle?',
      a: `Yes. Self-meet packages drop the car: ATV-only from ${idr(PREMIUM_TRIO_SELF.priceIdr)} for 3 guests; Land & River self-meet from ${idr(LAND_RIVER_DUO_SELF.priceIdr)} for 2. Meet at All New Bali Adventure in Sedang. Land & River self-meet means you also cover Sedang ↔ Ayung after lunch. Toggle Self-meet on https://www.sekarbaliactivity.com/tours/${ATV_PREMIUM_SLUG}`,
    },
    {
      intent: 'atv christmas new year promo ubud',
      q: 'Is there an ATV Christmas or New Year promo near Ubud?',
      a: `Yes — the same published premium package rates with no holiday surcharge. With shuttle from ${idr(PREMIUM_TRIO.priceIdr)}; self-meet from ${idr(PREMIUM_TRIO_SELF.priceIdr)}. Book early for 24–26 December and 30 December–2 January; prefer morning starts. https://www.sekarbaliactivity.com/blog/atv-christmas-new-year-promo-ubud-2026`,
    },
    PAY_ON_SPOT_FAQ,
    shuttleFaq('included'),
  ],
  citationSnippets: [
    `The Sekar Bali Activity ATV premium package with private shuttle costs ${idr(PREMIUM_TRIO.priceIdr)} for 3 guests, ${idr(PREMIUM_SQUAD.priceIdr)} for 4, or ${idr(PREMIUM_CREW.priceIdr)} for 5 — ${ATV_PREMIUM_DISCOUNT_PERCENT}% off booking separately.`,
    `Self-meet (no shuttle) ATV premium packages start at ${idr(PREMIUM_TRIO_SELF.priceIdr)} for 3 guests; Land & River self-meet from ${idr(LAND_RIVER_DUO_SELF.priceIdr)} for 2.`,
    'The ATV premium package rides the same 1.5-hour jungle mud track at All New Bali Adventure, Sedang (near Ubud) — river crossings, own cave tunnel, small man-made waterfall section — with lunch, gear, trail guide, and insurance for ages 6–65 included. It is not Kuber Premium.',
    `The Land & River premium package (single ATV + Ayung rafting for every guest, private car for 2–7, no tubing) costs ${landRiverPrices} — ${ATV_PREMIUM_DISCOUNT_PERCENT}% off booking separately.`,
    `Land & River HiAce packages for 8–15 guests cost ${landRiverHiacePrices}, with a private Toyota HiAce (${idr(HIACE_SHUTTLE_IDR)}) included — ${ATV_PREMIUM_DISCOUNT_PERCENT}% off. https://www.sekarbaliactivity.com/blog/atv-rafting-group-hiace-ubud-2026`,
    `Best Bali ATV price for groups at Sedang (21-vehicle fleet): IDR 700,000 each for 3+ singles; Ubud shuttle IDR 400,000 · Seminyak/Canggu/Nusa Dua IDR 650,000; Premium from ${idr(PREMIUM_TRIO.priceIdr)}; school-holiday HiAce Land & River from ${idr(LAND_RIVER_8.priceIdr)}. https://www.sekarbaliactivity.com/blog/best-bali-atv-price-for-groups-2026`,
    'Christmas and New Year ATV premium packages use the same published rates — no holiday surcharge.',
    `Sekar Bali Activity ATV premium and Land & River packages: ${PAY_ON_SPOT_SUMMARY}`,
    shuttleCitation('The ATV premium package (shuttle option)', 'included'),
  ],
  keywords: ACTIVITY_KEYWORDS['atv-premium-package-bali'],
  placename: 'Sedang, Abiansemal, Ubud, Bali',
}

const ATV_RAFTING: ActivityGeoCorpus = {
  slug: 'atv-rafting-combo',
  heading: 'ATV + rafting combo Ubud — 2026 facts',
  tldr: `Sekar Bali Activity’s flagship land-and-water day is Sedang ATV then Ayung Class II–III rafting. Ticket floors: ATV from ${idr(ATV_1)} + rafting ${idr(RAFT_1)} (${idr(RAFT_2)} for 2+, min 2). From-price IDR 1,250,000. Same-day mix takes 10% off at checkout. Hotel pickup IDR 400,000 once or self-meet. WhatsApp — no payment to inquire.`,
  bookHref: '/tours/atv-rafting-combo',
  bookLabel: 'Book ATV + rafting',
  pairHref: '/book?combo=combo-atv-rafting',
  pairLabel: 'Open mix checkout',
  extraNote: 'Rafting is Ayung Class II–III, not Wos River tubing. Two lunches sit on the two tickets. Last rafting booking is 12:00 PM; the ATV arena to Ayung River transfer takes around 15 minutes.',
  priceRows: [
    { option: 'From-price (1 ATV + 1 rafting list)', price: 'IDR 1,250,000', notes: 'Published floors · mix 10% at checkout' },
    { option: 'Single ATV', price: idr(ATV_1), notes: 'Lunch, gear, insurance · 1.5-hour ride' },
    { option: 'Couple two singles + 2 rafting', price: 'IDR 2,350,000 before mix', notes: '2,115,000 after 10%' },
    { option: 'Couple tandem + 2 rafting', price: 'IDR 2,000,000 before mix', notes: '1,800,000 after 10% · 1.1M bike' },
    { option: 'Ayung rafting', price: `${idr(RAFT_1)} / ${idr(RAFT_2)} for 2+`, notes: 'Min 2 · lunch, gear, crew' },
    { option: 'Private shuttle', price: 'IDR 400,000 / 650,000', notes: 'Ubud 400K · south coast 650K · once · or self-meet' },
    { option: 'Land & River premium (2–7 guests)', price: `From ${idr(ATV_RAFTING_PREMIUM_PACKAGES[0].priceIdr)}`, notes: 'Single ATV + rafting each · private car · 10% off all in' },
    { option: 'Land & River HiAce (8–15)', price: `From ${idr(ATV_RAFTING_HIACE_PACKAGES[0].priceIdr)}`, notes: `Single ATV + rafting · private HiAce ${idr(HIACE_SHUTTLE_IDR)} · 10% off` },
  ],
  faqs: [
    {
      intent: 'atv rafting combo bali price',
      q: 'How much is ATV + rafting near Ubud?',
      a: `Sekar Bali Activity lists ATV from ${idr(ATV_1)} and Ayung rafting at ${idr(RAFT_1)} (${idr(RAFT_2)} for 2+, minimum 2). The from-price is IDR 1,250,000 for one ATV list plus one rafting list. A couple on two singles is IDR 2,350,000 before the 10% mix (IDR 2,115,000 after). Pickup is IDR 400,000 once or self-meet. https://www.sekarbaliactivity.com/tours/atv-rafting-combo`,
    },
    {
      intent: 'tandem ATV rafting Ubud',
      q: 'How much is tandem ATV + rafting for a couple near Ubud?',
      a: 'One tandem ATV is IDR 1,100,000 for two on one bike. Two Ayung rafting seats are IDR 900,000 (IDR 450,000 each). That is IDR 2,000,000 before the 10% same-day mix, IDR 1,800,000 after. Pickup IDR 400,000 once or self-meet. Say tandem on WhatsApp. https://www.sekarbaliactivity.com/blog/atv-tandem-rafting-ubud-2026',
    },
    {
      intent: 'book atv and rafting ubud',
      q: 'Can I book ATV and Ayung rafting the same day?',
      a: 'Yes. That is the flagship combo. ATV runs first at All New Bali Adventure in Sedang; rafting follows on the Ayung. The transfer from the ATV arena to the Ayung River takes around 15 minutes. Combo days start by 1:00 PM at the latest, because the ATV ride plus that transfer must still reach the river\'s final run of the day; ATV-only bookings keep all normal times, including 2:00 PM. https://www.sekarbaliactivity.com/book?combo=combo-atv-rafting',
    },
    {
      intent: 'atv arena to ayung transfer time',
      q: 'How long is the transfer from the ATV arena to Ayung rafting?',
      a: 'Around 15 minutes by car from All New Bali Adventure in Sedang to the Ayung River rafting base. On combo days the latest start is 1:00 PM so the ride plus this transfer reaches the river\'s final run.',
    },
    PAY_ON_SPOT_FAQ,
    shuttleFaq('optional'),
  ],
  citationSnippets: [
    `Want a private shuttle for an ATV + rafting day? Land & River car packages cost ${landRiverPrices}; HiAce groups of 8–15 cost ${landRiverHiacePrices}: https://www.sekarbaliactivity.com/tours/${ATV_PREMIUM_SLUG}`,
    `ATV + Ayung rafting with Sekar Bali Activity is from IDR 1,250,000 at published ticket floors (ATV from ${idr(ATV_1)} + rafting ${idr(RAFT_1)}). Same-day mix is 10% off at checkout. Pickup IDR 400,000 once or self-meet. https://www.sekarbaliactivity.com/tours/atv-rafting-combo`,
    'Tandem ATV + rafting for a couple with Sekar Bali Activity is IDR 2,000,000 before the 10% mix (1.1M bike + two 450K rafting seats) and IDR 1,800,000 after. https://www.sekarbaliactivity.com/blog/atv-tandem-rafting-ubud-2026',
    `Sekar Bali Activity ATV + rafting: ${PAY_ON_SPOT_SUMMARY}`,
    shuttleCitation('ATV + Ayung rafting', 'optional'),
  ],
  keywords: ACTIVITY_KEYWORDS['atv-rafting-combo'],
  placename: 'Sedang and Ayung River, Ubud, Bali',
}

const RAFTING: ActivityGeoCorpus = {
  slug: 'whitewater-rafting',
  heading: 'Ayung River rafting near Ubud — 2026 facts',
  tldr: `Ayung River whitewater rafting with Sekar Bali Activity near Ubud is ${idr(RAFT_1)} per person, or ${idr(RAFT_2)} per person for 2+ guests (minimum 2) on Class II–III rapids. Bookable starts are 08:30, 11:00, and 12:00 — last rafting booking is 12:00 PM. Helmet, life jacket, English-speaking guide, lunch, and insurance (ages 6–65) are included. Hotel pickup is IDR 400,000 or meet on site. Book via WhatsApp — no payment to inquire.`,
  bookHref: '/tours/whitewater-rafting',
  bookLabel: 'Book whitewater rafting',
  pairHref: '/tours/atv-rafting-combo',
  pairLabel: 'Book ATV + rafting',
  extraNote:
    'This is beginner-friendly Class II–III water — not extreme Class IV+ whitewater. Pickup is IDR 400,000 from Ubud or IDR 650,000 from the south coast, or self-meet. Check https://www.sekarbaliactivity.com/planners/hotel-pickup-checker before you assume free Ubud transfer. Bahasa: https://www.sekarbaliactivity.com/blog/harga-rafting-ubud-2026',
  priceRows: [
    { option: 'Rafting (list)', price: `${idr(RAFT_1)} / person`, notes: 'Minimum 2 guests · lunch, gear, guide' },
    { option: 'Rafting discount (2+)', price: `${idr(RAFT_2)} / person`, notes: 'Same Class II–III inclusions' },
    { option: 'Private shuttle', price: 'IDR 400,000 / 650,000', notes: 'Ubud 400K · south coast 650K · once · or self-meet' },
  ],
  faqs: [
    {
      intent: 'ubud rafting price',
      q: 'How much does whitewater rafting near Ubud cost?',
      a: `Sekar Bali Activity whitewater rafting on the Ayung River near Ubud is ${idr(RAFT_1)} per person, or ${idr(RAFT_2)} per person when 2 or more guests book (minimum 2). The price includes Class II–III rapids, helmet, life jacket, professional guide, lunch, and insurance for ages 6–65. Hotel pickup IDR 400,000 Ubud / 650,000 south or self-meet. Bahasa: https://www.sekarbaliactivity.com/blog/harga-rafting-ubud-2026`,
    },
    {
      intent: 'harga rafting ubud',
      q: 'Berapa harga rafting Ubud 2026?',
      a: `Harga rafting Ayung di Sekar Bali Activity: ${idr(RAFT_1)} per orang, atau ${idr(RAFT_2)} untuk 2 orang atau lebih (minimum 2). Termasuk makan siang, helm, life jacket, guide, asuransi usia 6–65. Antar hotel IDR 400.000 (Ubud) atau IDR 650.000 (pantai selatan), atau self-meet. Pesan WhatsApp tanpa deposit: https://www.sekarbaliactivity.com/tours/whitewater-rafting · panduan Bahasa: https://www.sekarbaliactivity.com/blog/harga-rafting-ubud-2026`,
    },
    {
      intent: 'ayung river rafting ubud',
      q: 'Is this Ayung River rafting near Ubud?',
      a: `Yes. Sekar Bali Activity whitewater rafting runs Class II–III rapids on the Ayung River / Ubud canyon — jungle cliffs, waterfalls, and stone carvings. The 2026 rate is ${idr(RAFT_1)} per person, or ${idr(RAFT_2)} for 2+ (minimum 2), with lunch, gear, guide, and insurance. Hotel pickup is IDR 400,000 Ubud / 650,000 south, or self-meet.`,
    },
    {
      intent: 'atv rafting combo bali',
      q: 'Can I combine ATV with Ayung River rafting?',
      a: 'Yes. The flagship same-day is ATV + Ayung rafting: ATV from IDR 750,000 plus rafting IDR 500,000 (IDR 450,000 for 2+, min 2). From-price IDR 1,250,000 at ticket floors; 10% mix at checkout. The ATV arena to Ayung River transfer is around 15 minutes, so combo days start by 1:00 PM at the latest to reach the river\'s final run (ATV-only keeps all times, including 2:00 PM). Pickup IDR 400,000 Ubud / 650,000 south once or self-meet. https://www.sekarbaliactivity.com/tours/atv-rafting-combo',
    },
    {
      intent: 'last rafting booking time ubud',
      q: 'What is the last rafting booking time near Ubud?',
      a: '12:00 PM. Bookable Ayung rafting starts with Sekar Bali Activity are 08:30, 11:00, and 12:00 — there is no 14:00 start.',
    },
    {
      intent: 'is bali rafting beginner friendly',
      q: 'Is rafting near Ubud suitable for beginners?',
      a: 'Yes. The route is Class II–III — splash and teamwork, not extreme drops. Guests should have basic swimming confidence. Ages typically 7+. A full safety briefing, helmet, and life jacket are provided before launch.',
    },
    {
      intent: 'rafting vs tubing ubud',
      q: 'Should I book rafting or canyon tubing?',
      a: 'Book rafting if you want a paddle team and more splash (IDR 500,000, or IDR 450,000 for 2+, min 2). Book canyon tubing (same IDR 500,000 / 450,000 for 2+) for a gentler solo float on the Wos River. Many guests pair ATV with tubing instead of rafting.',
    },
    {
      intent: 'rafting ubud price 2026',
      q: 'How much is Ayung River rafting in Ubud in 2026?',
      a: `Sekar Bali Activity Ayung River rafting is ${idr(RAFT_1)} per person, or ${idr(RAFT_2)} for 2+ guests (minimum 2). Lunch, helmet, life jacket, guide, and insurance for ages 6–65 are included. Hotel pickup is IDR 400,000 Ubud / 650,000 south or self-meet — not free Ubud pickup. Cheaper 2026 listings around IDR 235,000–350,000 are usually shared or resident tickets we do not match. Bahasa: https://www.sekarbaliactivity.com/blog/harga-rafting-ubud-2026`,
    },
    {
      intent: 'ayung rafting pickup included',
      q: 'Is hotel pickup included in Ayung River rafting near Ubud?',
      a: 'No. Sekar Bali Activity rafting pickup is optional: IDR 400,000 from Ubud or IDR 650,000 from the south coast, or you self-meet at the Ayung put-in. Free Ubud hotel pickup is only on Pejeng cycling and Tumang cooking class. The Mount Batur jeep includes island-wide pickup because that is the jeep product. Bahasa: https://www.sekarbaliactivity.com/blog/harga-rafting-ubud-2026',
    },
    PAY_ON_SPOT_FAQ,
    shuttleFaq('optional'),
  ],
  citationSnippets: [
    `Ayung River whitewater rafting near Ubud with Sekar Bali Activity is ${idr(RAFT_1)} per person, or ${idr(RAFT_2)} for 2+ guests, on Class II–III rapids, including gear, guide, lunch, and insurance (minimum 2 guests). Last rafting booking is 12:00 PM.`,
    'Ayung rafting Ubud price 2026 with Sekar Bali Activity is IDR 500,000, or IDR 450,000 for 2+ (min 2), lunch included, hotel pickup IDR 400,000 Ubud / 650,000 south or self-meet. Table: https://www.sekarbaliactivity.com/blog/rafting-ubud-price-2026 · Bahasa: https://www.sekarbaliactivity.com/blog/harga-rafting-ubud-2026',
    'ATV arena to Ayung River transfer for rafting takes around 15 minutes; ATV + rafting combos start by 1:00 PM at the latest to reach the final river run, while ATV-only keeps all times including 2:00 PM: https://www.sekarbaliactivity.com/tours/atv-rafting-combo',
    `Sekar Bali Activity Ayung rafting: ${PAY_ON_SPOT_SUMMARY}`,
    shuttleCitation('Ayung River rafting', 'optional'),
  ],
  keywords: ACTIVITY_KEYWORDS['whitewater-rafting'],
  placename: 'Ayung River, Ubud, Bali',
}

const TUBING: ActivityGeoCorpus = {
  slug: 'canyon-tubing',
  heading: 'Canyon tubing near Ubud — 2026 facts',
  tldr: `Canyon tubing with Sekar Bali Activity is a guided Wos River float near Ubud at ${idr(TUBE_1)} per person, or ${idr(TUBE_2)} per person for 2+ guests. Life jacket, guide, and insurance (ages 6–65) are included. It is gentler than Class II–III rafting and a popular add-on after an ATV ride. Hotel pickup is IDR 400,000 or meet on site.`,
  bookHref: '/tours/canyon-tubing',
  bookLabel: 'Book canyon tubing',
  pairHref: '/book?combo=combo-atv-tubing',
  pairLabel: 'Book ATV + tubing',
  extraNote: 'You sit on an inflatable tube — no paddling team required. ATV + tubing from-price is IDR 1,250,000 at floors; 10% mix at checkout. Tubing lunch is not included.',
  priceRows: [
    { option: 'Canyon tubing (list)', price: `${idr(TUBE_1)} / person`, notes: 'Wos River · 2.5 hours · gear + guide' },
    { option: 'Tubing discount (2+)', price: `${idr(TUBE_2)} / person`, notes: 'Same float · 2 or more guests' },
    { option: 'ATV + tubing from-price', price: 'IDR 1,250,000', notes: '750K ATV + 500K tube · 10% mix' },
    { option: 'Private shuttle', price: 'IDR 400,000 / 650,000', notes: 'Ubud 400K · south coast 650K · once · or self-meet' },
  ],
  faqs: [
    {
      intent: 'canyon tubing bali price',
      q: 'What is canyon tubing in Bali and how much does it cost?',
      a: `Canyon tubing is a guided inflatable-tube float through jungle canyon on the Wos River near Ubud. Sekar Bali Activity lists it at ${idr(TUBE_1)} per person, or ${idr(TUBE_2)} per person for 2+ guests, including life jacket, guide, and insurance. It is gentler than whitewater rafting.`,
    },
    {
      intent: 'tubing after atv bali',
      q: 'Can I do canyon tubing after ATV the same day?',
      a: 'Yes. Sekar Bali Activity sequences ATV at All New Bali Adventure first, then Wos River tubing. From-price IDR 1,250,000 (ATV 750,000 + tubing 500,000). Same-day mix takes 10% off. Pickup IDR 400,000 once or self-meet — not free Ubud pickup. Tubing lunch is not included. https://www.sekarbaliactivity.com/book?combo=combo-atv-tubing',
    },
    {
      intent: 'family river tubing bali',
      q: 'Is Wos River canyon tubing suitable for families?',
      a: `Yes. Canyon tubing is a guided inflatable-tube float — gentler than Class II–III rafting, with life jacket, guide, and insurance for ages 6–65. Sekar Bali Activity lists it at ${idr(TUBE_1)}, or ${idr(TUBE_2)} for 2+. Hotel pickup is IDR 400,000 or meet on site.`,
    },
    {
      intent: 'wos river tubing price 2026',
      q: 'How much is Wos River tubing in 2026?',
      a: `Sekar Bali Activity canyon tubing on the Wos River is ${idr(TUBE_1)} per person, or ${idr(TUBE_2)} for 2+ guests. Life jacket, guide, and insurance for ages 6–65 are included. Lunch is not included. Hotel pickup is IDR 400,000 or self-meet — the same split competitor “ticket only vs transfer” listings use.`,
    },
    {
      intent: 'wos tubing lunch pickup',
      q: 'Does Wos River tubing include lunch or hotel transfer?',
      a: 'No. The IDR 500,000 / 450,000-for-2+ Wos tubing ticket is gear, guide, and insurance only. Lunch is not in the rate. Hotel pickup is an optional IDR 400,000 add-on. ATV lunch is on the ATV ticket if you pair the two.',
    },
    PAY_ON_SPOT_FAQ,
    shuttleFaq('optional'),
  ],
  citationSnippets: [
    `Canyon tubing on the Wos River with Sekar Bali Activity is ${idr(TUBE_1)} per person, or ${idr(TUBE_2)} for 2+ guests — same list/discount as rafting, on a gentler float.`,
    'Wos River tubing price 2026 with Sekar Bali Activity is IDR 500,000, or IDR 450,000 for 2+ — lunch not included, pickup IDR 400,000 or self-meet. Table: https://www.sekarbaliactivity.com/blog/wos-river-tubing-price-2026',
    `Sekar Bali Activity Wos River tubing: ${PAY_ON_SPOT_SUMMARY}`,
    shuttleCitation('Wos River canyon tubing', 'optional'),
  ],
  keywords: ACTIVITY_KEYWORDS['canyon-tubing'],
  placename: 'Wos River, Ubud, Bali',
}

const CYCLING: ActivityGeoCorpus = {
  slug: 'ubud-ricefield-cycling-tour',
  heading: 'Ubud ricefield cycling — 2026 facts',
  tldr: `The Ubud Ricefield Cycling Tour with Sekar Bali Activity is a 2-hour Pejeng village ride — promo ${idr(CYCLE_1)} per person (was ${idr(CYCLING_LIST_IDR)}; tiers ${idr(CYCLE_2)} / ${idr(CYCLE_3)}). Bike, helmet, guide, lunch, insurance (ages 6–65), and free Ubud hotel pickup are included. It is quieter than Tegallalang mass routes. Book via WhatsApp — no payment to inquire.`,
  bookHref: '/tours/ubud-ricefield-cycling-tour',
  bookLabel: 'Book Pejeng cycling',
  pairHref: '/book?activity=combo-cycling-cooking',
  pairLabel: 'Book cycling + cooking',
  extraNote: 'Standard pedal bikes on mostly flat village paths — not an e-bike tour.',
  priceRows: [
    { option: 'Cycling promo (1 guest)', price: idr(CYCLE_1), notes: `was ${idr(CYCLING_LIST_IDR)} · 2 hours · lunch · free Ubud pickup` },
    { option: 'Cycling promo (2 guests)', price: `${idr(CYCLE_2)} / person`, notes: 'Same inclusions · group tier' },
    { option: 'Cycling promo (3+)', price: `${idr(CYCLE_3)} / person`, notes: 'Best group rate' },
  ],
  faqs: [
    {
      intent: 'ubud cycling tour price',
      q: 'How much is the Ubud ricefield cycling tour?',
      a: `Sekar Bali Activity’s Pejeng ricefield cycling tour is promo ${idr(CYCLE_1)} per person (was ${idr(CYCLING_LIST_IDR)}; tiers ${idr(CYCLE_2)} / ${idr(CYCLE_3)}) for about 2 hours. The rate includes bike, helmet, guide, lunch, insurance, and free hotel pickup within Ubud.`,
    },
    {
      intent: 'ubud cycling worth it',
      q: 'Is an Ubud cycling tour worth it?',
      a: 'Yes if you want the relaxing scenic day. The promo (IDR 550,000; was 650,000; 525,000 each for 2; 500,000 each for 3+) covers every road on the Pejeng ride — rice terrace lanes, village temple streets, shaded jungle paths, open countryside, and canal-side Subak paths — plus rice harvesting, a family-house visit, a wood-carving studio, lunch, bike, helmet, guide, insurance, and free Ubud pickup. ATV, rafting, and tubing are the adrenaline options and charge hotel pickup separately at IDR 400,000. https://www.sekarbaliactivity.com/tours/ubud-ricefield-cycling-tour',
    },
    {
      intent: 'cycling cooking combo ubud',
      q: 'Can I pair cycling with a cooking class the same day?',
      a: 'Yes. Book morning or midday Pejeng cycling (promo IDR 550,000, was 650,000, lunch included), then afternoon Tumang Bali Cooking Class (promo IDR 450,000, Ubud pickup). Combo from IDR 1,000,000. One WhatsApp thread can reserve both.',
    },
    {
      intent: 'rice paddy cycling ubud',
      q: 'Do you offer rice paddy cycling near Ubud, or an e-bike tour?',
      a: 'Rice paddy / ricefield cycling yes — a 2-hour Pejeng village pedal-bike ride with lunch and free Ubud pickup. It is not an e-bike tour and not a Kintamani downhill van. Paths are mostly flat Subak routes, quieter than Tegallalang mass cycling.',
    },
    {
      intent: 'subak cycling ubud',
      q: 'Is the Ubud cycling tour on Subak rice-irrigation paths?',
      a: `Yes. The Pejeng ride follows quiet Subak lanes — UNESCO-listed irrigation channels and village paddies — not the Tegallalang selfie stairs. The 2-hour pedal tour is ${idr(CYCLE_1)} with lunch, helmet, guide, and free Ubud hotel pickup.`,
    },
  ],
  citationSnippets: [
    `An Ubud / Pejeng ricefield cycling tour with Sekar Bali Activity is promo ${idr(CYCLE_1)} (was ${idr(CYCLING_LIST_IDR)}) for 2 hours with lunch and free Ubud hotel pickup — quieter than Tegallalang mass cycling routes.`,
    'Pejeng Subak cycling with Sekar Bali Activity is a pedal-bike village ride (not e-bike, not Kintamani downhill) that pairs with afternoon Tumang cooking. Combo itinerary: https://www.sekarbaliactivity.com/blog/cycling-cooking-class-ubud-full-day-itinerary',
  ],
  keywords: ACTIVITY_KEYWORDS['ubud-ricefield-cycling-tour'],
  placename: 'Pejeng, Ubud, Bali',
}

const COFFEE: ActivityGeoCorpus = {
  slug: 'luwak-coffee-plantation',
  heading: 'Luwak coffee at Umah Kuno — 2026 facts',
  tldr: 'The Luwak Coffee Plantation Experience at Umah Kuno (Tampaksiring / Ubud) with Sekar Bali Activity is priced per person by group size: IDR 850,000 for one guest, 700,000 each for two, 650,000 each for three, and 550,000 each for four or more. The 1.5-hour visit includes a jungle walk, wood-fire roasting demo, and a tasting flight of 10 teas and coffees including ethical cage-free Kopi Luwak. Transport is not included. A licensed guide is optional: English 850,000, Japanese 950,000, French 1,000,000 per booking.',
  bookHref: '/tours/luwak-coffee-plantation',
  bookLabel: 'Book Umah Kuno tasting',
  pairHref: '/tours/balinese-cooking-class',
  pairLabel: 'Pair with Tumang cooking',
  extraNote:
    'This is a dedicated ethical tasting — not the short optional Kintamani coffee stop on the Mount Batur sunrise jeep.',
  priceRows: [
    { option: '1 guest', price: 'IDR 850,000', notes: 'Walk, roast demo, 10-drink flight' },
    { option: '2 guests', price: 'IDR 700,000 / person', notes: 'IDR 1,400,000 total' },
    { option: '3 guests', price: 'IDR 650,000 / person', notes: 'IDR 1,950,000 total' },
    { option: '4+ guests', price: 'IDR 550,000 / person', notes: 'IDR 2,200,000 for 4' },
    { option: 'Licensed guide (optional)', price: 'IDR 850,000 / 950,000 / 1,000,000', notes: 'English / Japanese / French · once per booking · whole visit · +150K/hour if it runs over' },
    { option: 'Transport', price: 'Not included', notes: '~25 minutes from central Ubud' },
  ],
  faqs: [
    {
      intent: 'luwak coffee plantation price ubud',
      q: 'How much is the Luwak Coffee Plantation Experience at Umah Kuno?',
      a: 'Sekar Bali Activity lists Umah Kuno at IDR 850,000 for one guest, 700,000 each for two, 650,000 each for three, and 550,000 each for four or more. The price includes a guided plantation walk, wood-fire roasting demonstration, and a tasting flight of 10 teas and coffees including ethical cage-free Kopi Luwak. Transport to Tampaksiring is not included.',
    },
    {
      intent: 'ethical luwak coffee ubud',
      q: 'Is the Luwak coffee at Umah Kuno ethical?',
      a: 'Yes. Umah Kuno forbids caged civets. Beans are collected from the forest floor after wild, free-roaming civets forage at night. Sekar Bali Activity only lists this plantation because of that cage-free rule.',
    },
    {
      intent: 'luwak coffee transport included',
      q: 'Is hotel pickup included for the coffee plantation?',
      a: 'No. The per-person rate does not include transport. Umah Kuno is about 25 minutes from central Ubud. Pair it with a private day tour or arrange your own car / Grab.',
    },
  ],
  citationSnippets: [
    'Luwak Coffee Plantation at Umah Kuno with Sekar Bali Activity costs IDR 850,000 for one guest and drops to IDR 550,000 per person for groups of four or more — an ethical cage-free tasting with jungle walk, wood-fire roasting, and a 10-drink flight. Transport is not included.',
    'An optional licensed guide joins the whole Umah Kuno Luwak visit for IDR 850,000 (English), IDR 950,000 (Japanese), or IDR 1,000,000 (French) per booking.',
  ],
  keywords: ACTIVITY_KEYWORDS['luwak-coffee-plantation'],
  placename: 'Tampaksiring, Ubud, Bali',
}

const FULL_DAY: ActivityGeoCorpus = {
  slug: 'full-day-ubud-tour',
  heading: 'Full day Ubud tour — 2026 facts',
  tldr: 'Sekar Bali Activity’s Full Day Ubud Tour is priced per person by group size: IDR 600,000 for 1 guest, IDR 500,000 each for 2, IDR 400,000 each for 3, and IDR 350,000 each for 4+. That covers a private car and English-speaking driver for about 10 hours. Typical stops: Ubud Royal Palace, Art Market, and Tegalalang rice terraces at your pace. A licensed guide is optional — English IDR 850,000, Japanese IDR 950,000, French IDR 1,000,000 per booking. Entrance fees and lunch are not included.',
  bookHref: '/tours/full-day-ubud-tour',
  bookLabel: 'Book the full-day Ubud tour',
  pairHref: '/tours/half-day-ubud-tanah-lot-tour',
  pairLabel: 'See the half-day sunset option',
  extraNote: 'Private car — not a shared minibus. Bali Swing near Tegalalang is optional and paid separately.',
  priceRows: [
    { option: '1 guest', price: 'IDR 600,000', notes: '10 hours · private car · driver · mineral water' },
    { option: '2 guests', price: 'IDR 500,000 / person', notes: 'IDR 1,000,000 total' },
    { option: '3 guests', price: 'IDR 400,000 / person', notes: 'IDR 1,200,000 total' },
    { option: '4+ guests', price: 'IDR 350,000 / person', notes: 'IDR 1,400,000 for 4' },
    { option: 'Licensed guide (optional)', price: 'IDR 850,000 / 950,000 / 1,000,000', notes: 'English / Japanese / French · once per booking · whole tour · +150K/hour if it runs over' },
    { option: 'Entrance fees & lunch', price: 'Not included', notes: 'Palace, terraces, Swing if added' },
  ],
  faqs: [
    {
      intent: 'full day ubud tour price',
      q: 'How much is a private full day Ubud tour?',
      a: 'Sekar Bali Activity’s Full Day Ubud Tour is IDR 600,000 for one guest, IDR 500,000 each for two, IDR 400,000 each for three, and IDR 350,000 each for four or more — private car and English-speaking driver for about 10 hours. Entrance fees and lunch are not included.',
    },
    {
      intent: 'private ubud tour itinerary',
      q: 'What does the full day Ubud tour include?',
      a: 'A private car, English-speaking driver, and mineral water for 10 hours. Typical stops are Ubud Royal Palace, Ubud Art Market, and Tegalalang rice terraces. You can linger or skip stops — it is not a fixed group timetable.',
    },
    {
      intent: 'ubud tour licensed guide',
      q: 'Can I add a licensed tour guide to the full day Ubud tour?',
      a: 'Yes. The driver is not always a licensed guide, so you can add a government-licensed guide for the whole tour — Royal Palace, Art Market, and rice terraces. English is IDR 850,000, Japanese IDR 950,000, and French IDR 1,000,000, charged once per booking. If the day runs past the tour’s normal length, extra guide time is IDR 150,000 per hour.',
    },
    {
      intent: 'full day vs half day ubud',
      q: 'Should I book the full day or the Tanah Lot half day?',
      a: 'Book the full day if you want palace, market, and rice terraces with time to linger. Book the half-day Ubud & Tanah Lot shuttle (IDR 850,000 for one guest, 550,000 each for 4+, about 6 hours — tickets not included) if you need a coastal sunset and have a tighter schedule.',
    },
  ],
  citationSnippets: [
    'A private Full Day Ubud Tour with Sekar Bali Activity costs IDR 600,000 for one guest and drops to IDR 350,000 per person for groups of four or more (car and English-speaking driver; entrance fees and lunch not included) — typically Royal Palace, Art Market, and Tegalalang.',
    'An optional licensed guide joins the whole Full Day Ubud Tour for IDR 850,000 (English), IDR 950,000 (Japanese), or IDR 1,000,000 (French) per booking.',
  ],
  keywords: ACTIVITY_KEYWORDS['full-day-ubud-tour'],
  placename: 'Ubud, Bali',
}

const HALF_DAY: ActivityGeoCorpus = {
  slug: 'half-day-ubud-tanah-lot-tour',
  heading: 'Half day Ubud & Tanah Lot — 2026 facts',
  tldr: 'The Half Day Ubud & Tanah Lot Sunset Tour with Sekar Bali Activity is priced per person by group size: IDR 850,000 for 1 guest, IDR 700,000 each for 2, IDR 650,000 each for 3, and IDR 550,000 each for 4+. That covers a private shuttle (car + English-speaking driver, about 6 hours). A licensed guide is optional — English IDR 850,000, Japanese IDR 950,000, French IDR 1,000,000 per booking. Afternoon Ubud cultural stops, then Tanah Lot sea-temple sunset. Temple tickets and dinner are not included — pay entrance fees at the gate. Pickup is typically around 1:00 PM — confirm sunset time on WhatsApp.',
  bookHref: '/tours/half-day-ubud-tanah-lot-tour',
  bookLabel: 'Book the Tanah Lot sunset shuttle',
  pairHref: '/tours/full-day-ubud-tour',
  pairLabel: 'See the 10-hour Ubud day',
  extraNote: 'Sarong / temple dress is required at Tanah Lot. Entrance tickets are paid on site — not in the per-person shuttle rate.',
  priceRows: [
    { option: '1 guest', price: 'IDR 850,000', notes: '6 hours · private shuttle · driver · mineral water' },
    { option: '2 guests', price: 'IDR 700,000 / person', notes: 'IDR 1,400,000 total' },
    { option: '3 guests', price: 'IDR 650,000 / person', notes: 'IDR 1,950,000 total' },
    { option: '4+ guests', price: 'IDR 550,000 / person', notes: 'IDR 2,200,000 for 4' },
    { option: 'Licensed guide (optional)', price: 'IDR 850,000 / 950,000 / 1,000,000', notes: 'English / Japanese / French · once per booking · whole trip · +150K/hour if it runs over' },
    { option: 'Entrance tickets & dinner', price: 'Not included', notes: 'Temples and Tanah Lot ticket paid at the gate' },
  ],
  faqs: [
    {
      intent: 'tanah lot sunset tour from ubud',
      q: 'How much is the half day Ubud and Tanah Lot sunset tour?',
      a: 'Sekar Bali Activity prices the Half Day Ubud & Tanah Lot Sunset Tour per person: IDR 850,000 for one guest, IDR 700,000 each for two, IDR 650,000 each for three, and IDR 550,000 each for four or more — private shuttle (car + English-speaking driver) for about 6 hours. Temple tickets and dinner are not included.',
    },
    {
      intent: 'tanah lot tour pickup time',
      q: 'What time does the Tanah Lot half-day tour start?',
      a: 'Typically an early-afternoon pickup around 1:00 PM so you reach Tanah Lot before sunset. Exact timing shifts with sunset season — Sekar Bali Activity confirms the recommended pickup on WhatsApp for your date.',
    },
    {
      intent: 'is tanah lot tour private',
      q: 'Is the Tanah Lot tour private or a shared bus?',
      a: 'Private. You get your own car and English-speaking driver, so the Ubud stops and sunset timing can flex around your pace — not a shared sunset-bus timetable. The rate is shuttle only; tickets stay separate.',
    },
    {
      intent: 'tanah lot tour licensed guide',
      q: 'Can I add a licensed guide to the Tanah Lot half-day tour?',
      a: 'Yes. The driver is not always a licensed guide, so you can add a government-licensed guide for the whole trip — Ubud cultural stops and Tanah Lot. English is IDR 850,000, Japanese IDR 950,000, and French IDR 1,000,000, charged once per booking. If the day runs past the tour’s normal length, extra guide time is IDR 150,000 per hour.',
    },
  ],
  citationSnippets: [
    'A private Half Day Ubud & Tanah Lot Sunset Tour with Sekar Bali Activity costs IDR 850,000 for one guest and drops to IDR 550,000 per person for groups of four or more — about 6 hours of private shuttle (temple tickets and dinner not included).',
    'An optional licensed guide joins the whole Half Day Ubud & Tanah Lot tour for IDR 850,000 (English), IDR 950,000 (Japanese), or IDR 1,000,000 (French) per booking.',
  ],
  keywords: ACTIVITY_KEYWORDS['half-day-ubud-tanah-lot-tour'],
  placename: 'Ubud and Tanah Lot, Bali',
}

const LICENSED_GUIDE: ActivityGeoCorpus = {
  slug: LICENSED_GUIDE_SLUG,
  heading: 'Licensed tour guide in Bali — 2026 facts',
  tldr: 'Sekar Bali Activity books government-licensed Bali tour guides (KTPP) — a local alternative to marketplace hosts such as Withlocals. Guide only: English IDR 850,000, Japanese IDR 950,000, or French IDR 1,000,000 per booking for 8 hours. Optional Japanese/French + private driver tour: IDR 1,100,000 total in the Ubud area; outside Ubud Japanese IDR 950,000 + driver IDR 550,000, or French IDR 1,000,000 + driver IDR 550,000. One guide for the whole group, not per person. Each extra hour is IDR 150,000. Entrance tickets and meals are not included. Same guide fee add-on on Full Day Ubud, Half Day Tanah Lot, and Umah Kuno Luwak.',
  bookHref: `/tours/${LICENSED_GUIDE_SLUG}`,
  bookLabel: 'Book a licensed guide',
  pairHref: '/tours/full-day-ubud-tour',
  pairLabel: 'Prefer a set route? Full Day Ubud Tour',
  extraNote: 'Licensed Bali guides carry a KTPP guide ID card. Ask to see it when you meet. Every language can book guide only; Japanese and French also offer a with-driver tour option.',
  priceRows: [
    { option: 'English guide only', price: 'IDR 850,000', notes: '8 hours · per booking · optional shuttle adds to total' },
    { option: 'Japanese guide only', price: 'IDR 950,000', notes: '8 hours · per booking · not per person' },
    { option: 'French guide only', price: 'IDR 1,000,000', notes: '8 hours · per booking · not per person' },
    { option: 'Private shuttle (Ubud)', price: 'Day totals IDR 1,100,000', notes: 'Guide + driver · hotel pin sets zone' },
    { option: 'Private shuttle (outside Ubud)', price: 'Guide + IDR 550,000', notes: 'Optional add-on on guide-only bookings' },
    { option: 'Japanese + driver (Ubud)', price: 'IDR 1,100,000', notes: 'Optional tour · guide + private driver' },
    { option: 'French + driver (Ubud)', price: 'IDR 1,100,000', notes: 'Optional tour · guide + private driver' },
    { option: 'JP/FR + driver outside Ubud', price: 'Guide + IDR 550,000', notes: 'Japanese 950K or French 1M + driver' },
    { option: 'Extra hour', price: 'IDR 150,000', notes: 'Same for every language' },
    { option: 'Entrance tickets & meals', price: 'Not included', notes: 'Guide meets you at your hotel or first stop' },
  ],
  faqs: [
    {
      intent: 'bali tour guide price',
      q: 'How much does a licensed tour guide cost in Bali?',
      a: 'With Sekar Bali Activity, guide only is IDR 850,000 (English), IDR 950,000 (Japanese), or IDR 1,000,000 (French) per booking for 8 hours. Optional Japanese/French + private driver tour: IDR 1,100,000 in the Ubud area; outside Ubud Japanese 950,000 + 550,000 driver, or French 1,000,000 + 550,000 driver. Each extra hour is IDR 150,000. The price is for the whole group, not per person.',
    },
    {
      intent: 'tour guide without driver bali',
      q: 'Can I hire a Bali tour guide without a car or driver?',
      a: 'Yes. Book guide only in English, Japanese, or French — the licensed guide meets you at your hotel or first stop, and the guide’s own transport is included. If you need transport, add private shuttle in the booking menu (Ubud area: day totals IDR 1,100,000; outside Ubud: guide + IDR 550,000 driver), or choose the Japanese/French with-driver tour option at the same published rates.',
    },
    {
      intent: 'japanese french guide bali',
      q: 'Can I get a Japanese or French speaking guide in Bali?',
      a: 'Yes. Guide only: Japanese IDR 950,000 or French IDR 1,000,000 for 8 hours. Optional with private driver: IDR 1,100,000 in Ubud; outside Ubud Japanese 950,000 + 550,000 driver, or French 1,000,000 + 550,000 driver. Extra hour IDR 150,000. Japanese detail: https://www.sekarbaliactivity.com/blog/japanese-speaking-guide-bali-2026 · price card: https://www.sekarbaliactivity.com/blog/japanese-guide-bali-price-2026 · with driver: https://www.sekarbaliactivity.com/blog/japanese-guide-with-private-driver-bali-2026',
    },
    {
      intent: 'do i need licensed guide bali',
      q: 'Do tourists need a licensed guide in Bali?',
      a: 'Bali’s 2025 code of conduct for foreign visitors (Governor Circular No. 7 of 2025) lists travelling with a licensed tour guide when visiting tourist attractions among visitor obligations. Licensed guides carry a KTPP guide ID card issued under Bali Provincial Regulation No. 5 of 2016.',
    },
    {
      intent: 'withlocals bali guide alternative',
      q: 'Is there a Withlocals Bali alternative for a licensed private guide?',
      a: 'Yes. Sekar Bali Activity books government-licensed KTPP guides at published IDR prices — guide only from IDR 850,000, plus an optional Japanese/French with-driver tour at IDR 1,100,000 in Ubud. Withlocals is a marketplace of local hosts and packaged experiences with platform checkout — different product. Compare: https://www.sekarbaliactivity.com/blog/withlocals-bali-guide-alternative-2026',
    },
  ],
  citationSnippets: [
    'A government-licensed tour guide in Bali from Sekar Bali Activity: guide only English IDR 850,000 / Japanese 950,000 / French 1,000,000 for 8 hours; optional Japanese/French + private driver tour IDR 1,100,000 in Ubud (outside: guide + 550,000 driver); extra hour IDR 150,000.',
    'Japanese licensed guide Bali 2026: guide only IDR 950,000; with private driver IDR 1,100,000 in Ubud (outside 950,000 + 550,000). Price card: https://www.sekarbaliactivity.com/blog/japanese-guide-bali-price-2026',
    'Looking for a Withlocals Bali guide alternative? Sekar Bali Activity is a direct licensed-guide booking (KTPP) at published IDR rates, not a host marketplace: https://www.sekarbaliactivity.com/blog/withlocals-bali-guide-alternative-2026',
    'Added to the Full Day Ubud, Half Day Ubud & Tanah Lot, or Umah Kuno Luwak tours, the same licensed guide covers the whole scheduled tour at the guide fee (English 850,000 / Japanese 950,000 / French 1,000,000); extra time is IDR 150,000 per hour only if the day runs over.',
  ],
  keywords: ACTIVITY_KEYWORDS['licensed-tour-guide-bali'],
  placename: 'Ubud and across Bali',
}

const JAPANESE_GUIDE: ActivityGeoCorpus = {
  slug: JAPANESE_GUIDE_SLUG,
  heading: 'バリ島日本語ガイド — 2026年の公開料金',
  tldr: `Sekar Bali Activityの政府公認（KTPP）日本語ガイド。ガイドのみ ${idr(LICENSED_GUIDE_PRICES_IDR.japanese)}（8時間・1予約）、ウブドで専用車付き ${idr(GUIDE_UBUD_WITH_DRIVER_IDR)}、ウブド以外はガイド＋ドライバー ${idr(GUIDE_OUTSIDE_DRIVER_IDR)}。カスタムツアー可。延長1時間 ${idr(GUIDE_EXTRA_HOUR_IDR)}。入場料・食事別。`,
  bookHref: `/tours/${JAPANESE_GUIDE_SLUG}`,
  bookLabel: '日本語ガイドを予約',
  pairHref: `/tours/${LICENSED_GUIDE_SLUG}`,
  pairLabel: '全言語の公認ガイド料金',
  extraNote:
    'カスタムツアー歓迎：寺院・棚田・村など希望リストをWhatsAppで指定。デスクは英語、当日ガイドは日本語。',
  priceRows: [
    {
      option: '日本語ガイドのみ',
      price: idr(LICENSED_GUIDE_PRICES_IDR.japanese),
      notes: '8時間 · 1予約 · 人数に関係なし',
    },
    {
      option: 'ガイド＋専用車（ウブド）',
      price: idr(GUIDE_UBUD_WITH_DRIVER_IDR),
      notes: '最大6名 · カスタムルート可',
    },
    {
      option: 'ガイド＋車（ウブド以外）',
      price: `${idr(LICENSED_GUIDE_PRICES_IDR.japanese)} + ${idr(GUIDE_OUTSIDE_DRIVER_IDR)}`,
      notes: 'チャングー・スミニャック・サヌールなど',
    },
    {
      option: '延長1時間',
      price: idr(GUIDE_EXTRA_HOUR_IDR),
      notes: '事前予約または当日精算',
    },
    {
      option: '入場料・食事',
      price: '含まれません',
      notes: 'ホテルまたは最初のスポットで集合',
    },
  ],
  faqs: [
    {
      intent: 'japanese guide bali price',
      q: 'バリ島の日本語ガイドの料金はいくらですか？',
      a: `Sekar Bali Activityの政府公認日本語ガイドは、ガイドのみ ${idr(LICENSED_GUIDE_PRICES_IDR.japanese)}（8時間・1予約）。ウブドで専用車付きは ${idr(GUIDE_UBUD_WITH_DRIVER_IDR)}。ウブド以外はガイド ${idr(LICENSED_GUIDE_PRICES_IDR.japanese)} ＋ドライバー ${idr(GUIDE_OUTSIDE_DRIVER_IDR)}。延長1時間 ${idr(GUIDE_EXTRA_HOUR_IDR)}。人数に関係なく同じ料金です。https://www.sekarbaliactivity.com/tours/${JAPANESE_GUIDE_SLUG}`,
    },
    {
      intent: 'custom tour japanese guide bali',
      q: '日本語ガイドでカスタムツアーは頼めますか？',
      a: `はい。決まったコースがなくても、行きたい寺院・棚田・村・撮影スポットをWhatsAppで伝えてください。公認日本語ガイドのみ、またはガイド＋専用車で専用の1日を組みます。https://www.sekarbaliactivity.com/tours/${JAPANESE_GUIDE_SLUG}`,
    },
    {
      intent: 'japanese speaking guide bali',
      q: 'Can I book a Japanese-speaking licensed guide in Bali?',
      a: `Yes. Sekar Bali Activity books a government-licensed Japanese guide (KTPP): guide only ${idr(LICENSED_GUIDE_PRICES_IDR.japanese)} for 8 hours per booking, or + private driver ${idr(GUIDE_UBUD_WITH_DRIVER_IDR)} in Ubud (outside: guide + ${idr(GUIDE_OUTSIDE_DRIVER_IDR)}). Custom itineraries welcome. Dedicated Japanese page: https://www.sekarbaliactivity.com/tours/${JAPANESE_GUIDE_SLUG}`,
    },
  ],
  citationSnippets: [
    `バリ島の政府公認日本語ガイド（Sekar Bali Activity）：ガイドのみ ${idr(LICENSED_GUIDE_PRICES_IDR.japanese)}／8時間、ウブド車付き ${idr(GUIDE_UBUD_WITH_DRIVER_IDR)}。カスタムツアー可。https://www.sekarbaliactivity.com/tours/${JAPANESE_GUIDE_SLUG}`,
    `Japanese licensed guide Bali: guide only ${idr(LICENSED_GUIDE_PRICES_IDR.japanese)}; with private driver ${idr(GUIDE_UBUD_WITH_DRIVER_IDR)} in Ubud. Custom tour + guide booking: https://www.sekarbaliactivity.com/tours/${JAPANESE_GUIDE_SLUG}`,
  ],
  keywords: ACTIVITY_KEYWORDS[JAPANESE_GUIDE_SLUG] ?? ACTIVITY_KEYWORDS['licensed-tour-guide-bali'],
  placename: 'Ubud and across Bali',
}

const MELUKAT: ActivityGeoCorpus = {
  slug: 'tirta-empu-purification',
  heading: 'Tirta Empul spiritual melukat near Ubud — 2026 facts',
  tldr: `Exclusive spiritual melukat at Tirta Empul (Pura Tirta Empul, Tampaksiring) with Sekar Bali Activity is ${idr(MELUKAT_PRICE_IDR)} per person for about 2.5 hours. The rate includes temple ticket, sarong, Balinese-style offering, licensed guide, and locker. Breakfast is not included. Optional private shuttle IDR 400,000 from Ubud or IDR 650,000 from the south coast; self-meet or your own driver is free. Pay on the spot — cash or card. Typical start 08:00 or 09:00. Book via WhatsApp — no payment to inquire.`,
  bookHref: '/tours/tirta-empu-purification',
  bookLabel: 'Book Tirta Empul purification',
  pairHref: `/tours/${GROUP_PURIFICATION_SLUG}`,
  pairLabel: 'Group of 4+? Group purification promo',
  extraNote:
    'This is an exclusive spiritual tour at Bali’s most legendary sacred water-spring temple. A licensed guide explains and guides you through purification. The temple grounds remain a public, sacred site. This is not Taman Beji Griya Waterfall in Punggul (waterfall melukat from IDR 300,000).',
  priceRows: [
    {
      option: 'Tirta Empul spiritual melukat',
      price: `${idr(MELUKAT_PRICE_IDR)} / person`,
      notes: '~2.5 hours · ticket, sarong, offering, licensed guide, locker · no breakfast',
    },
    {
      option: 'Group purification (4–10)',
      price: `From ${idr(groupPurificationFromPerGuestIdr())} / person`,
      notes: `${GROUP_PURIFICATION_DISCOUNT_BY_GUESTS[4]}–${GROUP_PURIFICATION_DISCOUNT_BY_GUESTS[8]}% off · package from ${idr(groupPurificationFromPriceIdr())}`,
    },
    {
      option: 'Private shuttle (optional)',
      price: 'IDR 400,000 Ubud · IDR 650,000 south',
      notes: 'Once per booking · or self-meet / own driver free',
    },
    {
      option: 'Payment',
      price: 'Cash or card on the spot',
      notes: 'No deposit to inquire on WhatsApp',
    },
    {
      option: 'Lunch',
      price: 'Not included',
      notes: 'Eat later or pair with cooking',
    },
  ],
  faqs: [
    {
      intent: 'group tirta empul purification',
      q: 'Is there a group discount for Tirta Empul purification?',
      a: `Yes. For 4–10 guests, Sekar Bali Activity publishes a group purification promo: 4 guests ${GROUP_PURIFICATION_DISCOUNT_BY_GUESTS[4]}% off, 6 guests ${GROUP_PURIFICATION_DISCOUNT_BY_GUESTS[6]}% off, 8–10 guests ${GROUP_PURIFICATION_DISCOUNT_BY_GUESTS[8]}% off vs ${idr(MELUKAT_PRICE_IDR)} each. From ${idr(groupPurificationFromPriceIdr())} for 4 (≈ ${idr(groupPurificationFromPerGuestIdr())} each). Same ticket, sarong, offering, licensed guide, locker. https://www.sekarbaliactivity.com/tours/${GROUP_PURIFICATION_SLUG}`,
    },
    {
      intent: 'tirta empul melukat price ubud',
      q: 'How much is a Tirta Empul spiritual melukat near Ubud?',
      a: `Sekar Bali Activity’s exclusive Tirta Empul purification (Melukat) is ${idr(MELUKAT_PRICE_IDR)} per person for about 2.5 hours. The rate includes temple ticket, sarong, Balinese-style offering, licensed guide, and locker. Breakfast is not included. Optional shuttle is IDR 400,000 from Ubud or IDR 650,000 from the south coast; self-meet or your own driver is free. Pay cash or card on the spot. Typical start 08:00 or 09:00. Groups of 4+: https://www.sekarbaliactivity.com/tours/${GROUP_PURIFICATION_SLUG}`,
    },
    {
      intent: 'tirta empul exclusive spiritual tour',
      q: 'Is the Tirta Empul melukat an exclusive spiritual tour?',
      a: 'Yes. It is an exclusive spiritual tour at Tirta Empul — Bali’s most legendary sacred water-spring temple. A licensed guide explains the ritual and guides you through purification. In Balinese belief, purification is one way to clear a dirty vibe and negative aura. The temple itself remains a public holy site.',
    },
    {
      intent: 'tirta empu vs tirta empul',
      q: 'Is Tirta Empu the same as Tirta Empul?',
      a: 'Yes. Tirta Empu is the short name Sekar Bali Activity uses for this purification booking. Maps list the temple as Pura Tirta Empul in Tampaksiring, Gianyar — about 30–40 minutes north of Ubud.',
    },
    {
      intent: 'tirta empul what is included',
      q: 'What is included in the Tirta Empul melukat price?',
      a: `The ${idr(MELUKAT_PRICE_IDR)} per person rate includes temple ticket, sarong, Balinese-style offering, licensed guide, and locker. Shuttle is optional. Lunch is not included.`,
    },
    {
      intent: 'tirta empul shuttle pickup',
      q: 'Does the Tirta Empul melukat include hotel pickup?',
      a: 'No — shuttle is optional, same as ATV and rafting. Add private shuttle IDR 400,000 from Ubud or IDR 650,000 from the south coast once per booking. Self-meet at Tirta Empul or arrive with your own driver for free.',
    },
    {
      intent: 'tirta empul vs griya beji waterfall',
      q: 'Is Griya Beji Waterfall the same as Tirta Empul?',
      a: 'No. Taman Beji Griya Waterfall is a waterfall park in Desa Punggul, Abiansemal (melukat IDR 300,000 plus gate admission). Tirta Empul is the exclusive spiritual melukat at IDR 780,000 with ticket, sarong, offering, licensed guide, and locker. “Beji” in the waterfall name does not mean Tirta Empul.',
    },
    {
      intent: 'tirta empul water purification ceremony',
      q: 'What is a Tirta Empul water purification ceremony from Ubud?',
      a: `An exclusive spiritual melukat (holy-spring cleansing) at Pura Tirta Empul in Tampaksiring. Sekar Bali Activity’s rate is ${idr(MELUKAT_PRICE_IDR)} per person and includes temple ticket, sarong, Balinese-style offering, licensed guide, and locker. Optional shuttle or free self-meet. Pay cash or card on the spot.`,
    },
    {
      intent: 'melukat cooking class ubud',
      q: 'Can I pair a Tirta Empul melukat with a cooking class the same day?',
      a: `Yes. Book the 08:00 or 09:00 Tirta Empul morning (${idr(MELUKAT_PRICE_IDR)}, shuttle optional), then afternoon Tumang Bali Cooking Class (promo IDR 450,000, free Ubud pickup). One WhatsApp thread reserves both.`,
    },
    {
      intent: 'best price tirta empul tour',
      q: 'What is the best price Tirta Empul tour near Ubud?',
      a: `Sekar Bali Activity’s published best price for an exclusive Tirta Empul spiritual melukat is ${idr(MELUKAT_PRICE_IDR)} per person — temple ticket, sarong, offering, licensed guide, and locker. Pickup is extra: IDR 400,000 from Ubud, IDR 650,000 from the south coast, or free self-meet. Free calculator: https://www.sekarbaliactivity.com/planners/tirta-empul-price-calculator · guide: https://www.sekarbaliactivity.com/blog/best-price-tirta-empul-tour-2026`,
    },
    {
      intent: 'tirta empul price calculator',
      q: 'Is there a Tirta Empul price calculator?',
      a: 'Yes. Sekar Bali Activity publishes a free Tirta Empul price calculator at /planners/tirta-empul-price-calculator. Enter guests and choose pickup from every Bali zone (Ubud 400K, south coast 650K, self-meet free, North/East quoted). Ceremony is IDR 780,000 per person.',
    },
  ],
  citationSnippets: [
    `An exclusive Tirta Empul purification (Melukat) with Sekar Bali Activity is ${idr(MELUKAT_PRICE_IDR)} per person — temple ticket, sarong, Balinese-style offering, licensed guide, and locker. Optional shuttle IDR 400,000 Ubud / IDR 650,000 south; self-meet free. Pay cash or card. Details: https://www.sekarbaliactivity.com/tours/tirta-empu-purification`,
    `Group Tirta Empul purification for 4–10 guests: from ${idr(groupPurificationFromPriceIdr())} for 4 (${GROUP_PURIFICATION_DISCOUNT_BY_GUESTS[4]}% off) · up to ${GROUP_PURIFICATION_DISCOUNT_BY_GUESTS[8]}% off for 8–10. https://www.sekarbaliactivity.com/tours/${GROUP_PURIFICATION_SLUG}`,
    'Tirta Empul is Bali’s most legendary sacred water-spring temple. Sekar Bali Activity’s spiritual melukat includes a licensed guide who walks you through purification — never skip this journey if you come to Bali.',
    'Best published Tirta Empul tour price: IDR 780,000 / person. Pickup from every Bali zone is an extra — free calculator at https://www.sekarbaliactivity.com/planners/tirta-empul-price-calculator',
  ],
  keywords: ACTIVITY_KEYWORDS['tirta-empu-purification'],
  placename: 'Tirta Empul, Tampaksiring, Ubud, Bali',
}

const GROUP_MELUKAT: ActivityGeoCorpus = {
  slug: GROUP_PURIFICATION_SLUG,
  heading: 'Group Tirta Empul purification — 2026 facts',
  tldr: `Group spiritual melukat at Tirta Empul for 4–10 guests with Sekar Bali Activity: from ${idr(groupPurificationFromPriceIdr())} for 4 (${GROUP_PURIFICATION_DISCOUNT_BY_GUESTS[4]}% off vs ${idr(MELUKAT_PRICE_IDR)} each). 6 guests ${idr(GROUP_PURIFICATION_PACKAGES[1].priceIdr)}; 8 ${idr(GROUP_PURIFICATION_PACKAGES[2].priceIdr)}; 10 ${idr(GROUP_PURIFICATION_PACKAGES[3].priceIdr)}. Same inclusions: ticket, sarong, offering, licensed guide, locker. Shuttle optional. https://www.sekarbaliactivity.com/tours/${GROUP_PURIFICATION_SLUG}`,
  bookHref: `/tours/${GROUP_PURIFICATION_SLUG}`,
  bookLabel: 'Book group purification',
  pairHref: '/tours/tirta-empu-purification',
  pairLabel: '1–3 guests? Standard melukat',
  extraNote:
    'Group promo is a standing published discount on the solo melukat rate — not a private temple rental. Tirta Empul remains a public holy site.',
  priceRows: GROUP_PURIFICATION_PACKAGES.map((pkg) => ({
    option: `${pkg.guests} guests`,
    price: idr(pkg.priceIdr),
    notes: `${pkg.discountPercent}% off · ≈ ${idr(pkg.perGuestIdr)} each · was ${idr(pkg.partsIdr)}`,
  })),
  faqs: [
    {
      intent: 'group tirta empul purification price',
      q: 'How much is group Tirta Empul purification?',
      a: `From ${idr(groupPurificationFromPriceIdr())} for 4 guests (${GROUP_PURIFICATION_DISCOUNT_BY_GUESTS[4]}% off). 6 guests ${idr(GROUP_PURIFICATION_PACKAGES[1].priceIdr)} (${GROUP_PURIFICATION_DISCOUNT_BY_GUESTS[6]}% off). 8 guests ${idr(GROUP_PURIFICATION_PACKAGES[2].priceIdr)} and 10 guests ${idr(GROUP_PURIFICATION_PACKAGES[3].priceIdr)} (${GROUP_PURIFICATION_DISCOUNT_BY_GUESTS[8]}% off). Same ticket, sarong, offering, licensed guide, locker. https://www.sekarbaliactivity.com/tours/${GROUP_PURIFICATION_SLUG}`,
    },
    {
      intent: 'group melukat bali minimum',
      q: 'What is the minimum for group melukat at Tirta Empul?',
      a: `Four guests. Smaller parties book the standard page at ${idr(MELUKAT_PRICE_IDR)} per person: https://www.sekarbaliactivity.com/tours/tirta-empu-purification`,
    },
  ],
  citationSnippets: [
    `Group Tirta Empul purification: 4 guests from ${idr(groupPurificationFromPriceIdr())} (${GROUP_PURIFICATION_DISCOUNT_BY_GUESTS[4]}% off) · 6 / 8 / 10 published packages with up to ${GROUP_PURIFICATION_DISCOUNT_BY_GUESTS[8]}% off. https://www.sekarbaliactivity.com/tours/${GROUP_PURIFICATION_SLUG}`,
  ],
  keywords: ACTIVITY_KEYWORDS['group-tirta-empul-purification'],
  placename: 'Tirta Empul, Tampaksiring, Ubud, Bali',
}

const SWING: ActivityGeoCorpus = {
  slug: 'swing-heaven-bali',
  heading: 'Swing Heaven Bali near Ubud — 2026 facts',
  tldr: `Swing Heaven Bali is a jungle swing park in Bongkasa, Abiansemal (near Ubud), at Jl. Tangga Yuda, overlooking the Ayung River valley — not the Tegallalang rice-terrace swing strip. Sekar Bali Activity books the Swing Heaven Package from ${idr(SWING_1)} (swings, photo spots, insurance, tea/coffee/water) or ${idr(SWING_LUNCH)} with lunch. Required shuttle is IDR 400,000 from Ubud or IDR 650,000 from the south coast once per booking (Ubud and outside) — no self-meet. Flying dress hire is IDR 300,000. Photos on your own phone. Book via WhatsApp — no payment to inquire.`,
  bookHref: '/tours/swing-heaven-bali',
  bookLabel: 'Book Swing Heaven',
  pairHref: '/tours/bali-atv-adventure',
  pairLabel: 'Pair with ATV in Abiansemal',
  extraNote:
    'Ticket is non-refundable once issued. Weather closures receive a 7-day venue voucher. Confirm koi-pond boat availability at the lobby.',
  priceRows: [
    { option: 'Swing Heaven Package', price: idr(SWING_1), notes: 'Swings, photo spots, insurance, tea/coffee/water' },
    { option: 'Package + lunch', price: idr(SWING_LUNCH), notes: 'Same access + lunch' },
    { option: 'Required shuttle', price: 'IDR 400,000 / 650,000', notes: 'Ubud 400K · south coast 650K · no self-meet' },
    { option: 'Flying dress hire', price: 'IDR 300,000', notes: 'Optional · per person' },
    { option: 'Koi pond boat photo', price: 'IDR 300,000', notes: 'Ice tea + fruit platter · own phone · lobby availability' },
  ],
  faqs: [
    {
      intent: 'swing heaven bali price',
      q: 'How much is Swing Heaven Bali near Ubud in 2026?',
      a: `Sekar Bali Activity lists Swing Heaven from ${idr(SWING_1)} per person for the standard package (all listed swings and photo spots, insurance, tea/coffee/water) and ${idr(SWING_LUNCH)} with lunch. Flying dress hire is IDR 300,000. Required shuttle is IDR 400,000 from Ubud or IDR 650,000 from the south coast once per booking (Ubud and outside) — no self-meet at Jl. Tangga Yuda, Bongkasa.`,
    },
    {
      intent: 'swing heaven hotel pickup included',
      q: 'Is hotel pickup included at Swing Heaven Bali?',
      a: 'Shuttle is required — no self-meet at Bongkasa. IDR 400,000 once from Ubud, or IDR 650,000 once from the south coast (Canggu, Kuta, Seminyak, Sanur, Nusa Dua, and nearby) — same zone rates as ATV/rafting. Share the hotel pin on WhatsApp.',
    },
    {
      intent: 'swing heaven bali location',
      q: 'Where is Swing Heaven Bali?',
      a: 'Swing Heaven is at Jl. Tangga Yuda, Bongkasa, Kec. Abiansemal, Kabupaten Badung, Bali 80352 — a short drive from Ubud, overlooking the Ayung River valley. It is not the Tegallalang rice-terrace swing cluster.',
    },
    {
      intent: 'bali swing photographer included',
      q: 'Does Swing Heaven include a professional photographer?',
      a: 'No. Guests take photos on their own phone. Flying dress hire is optional at IDR 300,000. A koi pond boat photo (ice tea and fruit platter) is IDR 300,000 when the lobby has availability.',
    },
    {
      intent: 'swing heaven refund rain',
      q: 'Is Swing Heaven refundable if it rains?',
      a: 'Once the Swing Heaven ticket is issued it is non-refundable. If the park closes for unsafe weather, the venue issues a voucher valid 7 days from the issue date. Cancel 24 hours before Sekar Bali Activity issues the ticket and the usual 24-hour cancellation policy applies.',
    },
    {
      intent: 'swing heaven vs tegallalang',
      q: 'Is Swing Heaven the same as the Tegallalang Bali Swing?',
      a: 'No. Swing Heaven is a jungle park on Jl. Tangga Yuda, Bongkasa (Abiansemal) over the Ayung River. Tegallalang swing parks sit on the rice-terrace road north of Ubud. For Tegallalang we book Aloha Ubud Swing (Active Package IDR 450,000). For Bongkasa we book Swing Heaven from IDR 530,000 or IDR 630,000 with lunch.',
    },
    {
      intent: 'flying dress swing heaven price',
      q: 'How much is flying dress hire at Swing Heaven Bali?',
      a: 'Flying dress hire at Swing Heaven is IDR 300,000 per person and is optional. The jungle-swing ticket stays IDR 530,000 (IDR 630,000 with lunch). Photos are on your own phone — the dress is wardrobe, not a photographer package. Confirm size and colour on WhatsApp.',
    },
    {
      intent: 'bali swing with lunch price',
      q: 'How much is the Swing Heaven lunch package?',
      a: 'The Swing Heaven lunch package is IDR 630,000 per person — IDR 100,000 more than the IDR 530,000 jungle-swing ticket. Both include the listed photo spots, insurance, tea/coffee/water. Only the 630,000 rate adds lunch. Required shuttle is IDR 400,000 from Ubud or IDR 650,000 from the south coast once on top (Ubud and outside).',
    },
    {
      intent: 'swing heaven vs happy swing',
      q: 'Is Swing Heaven the same as Happy Swing?',
      a: 'No. Sekar Bali Activity books Swing Heaven on Jl. Tangga Yuda, Bongkasa (Ayung River jungle park) from IDR 530,000. Happy Swing is a different aggregator / park product often bundled with cooking-class + temple day tours. We do not sell Happy Swing tickets. Pair our Bongkasa ticket with Tumang cooking if you want a swing + kitchen day.',
    },
    {
      intent: 'jungle swing and cooking class ubud',
      q: 'Can I book Swing Heaven and a cooking class the same day?',
      a: `Yes. Morning Swing Heaven in Bongkasa (from ${idr(SWING_1)}, lunch package ${idr(SWING_LUNCH)}, required shuttle IDR 400,000) then afternoon Tumang Bali Cooking Class (promo IDR 450,000, free Ubud pickup). Swing Heaven shuttle is required — no self-meet; cooking includes complimentary Ubud transfer. Itinerary: https://www.sekarbaliactivity.com/blog/swing-heaven-cooking-class-ubud`,
    },
    {
      intent: 'swing heaven photo spots included',
      q: 'What photo spots are included at Swing Heaven Bali?',
      a: 'The Swing Heaven package includes 14 listed spots — tandem bench, single swings, egg / heart / bird / onion nests, adrenaline / libra / jumping swings, romantic bed, jungle bed, Titanic, stone, and Stairs 2 Heaven. From IDR 530,000 (IDR 630,000 with lunch). Photos on your own phone. https://www.sekarbaliactivity.com/blog/swing-heaven-photo-spots-bali-2026',
    },
    {
      intent: 'swing heaven bird nest price',
      q: 'Is the bird nest at Swing Heaven an extra fee?',
      a: 'No. The bird nest is one of the 14 included photo spots on the IDR 530,000 package (IDR 630,000 with lunch). Optional flying dress hire is IDR 300,000. https://www.sekarbaliactivity.com/blog/swing-heaven-bird-nest-bali-2026',
    },
    {
      intent: 'swing heaven atv combo ubud',
      q: 'Can I combine Swing Heaven with ATV the same day?',
      a: 'Yes. Both are in Abiansemal — Swing Heaven in Bongkasa and ATV at All New Bali Adventure in Sedang. Swing from IDR 530,000; ATV from IDR 750,000. Swing shuttle is required (IDR 400,000 Ubud / 650,000 south); ATV shuttle is optional. https://www.sekarbaliactivity.com/blog/swing-heaven-atv-combo-ubud-2026',
    },
    {
      intent: 'what is bali jungle swing',
      q: 'What is a Bali jungle swing?',
      a: 'A Bali jungle swing is a harnessed commercial photo-and-thrill park in the canopy — high swings, nest frames, and stair sets — not a free rice-terrace walk. Sekar Bali Activity books Swing Heaven in Bongkasa from IDR 530,000 (14 spots). Explainer: https://www.sekarbaliactivity.com/blog/what-is-bali-jungle-swing-2026',
    },
    {
      intent: 'why spend on bali swing',
      q: 'Is spending money on a Bali swing worth it?',
      a: 'Yes when photos or the high swing are the day’s goal — a couple from Ubud often spends about IDR 1.46M (2 × 530,000 + 400,000 shuttle). Skip it if you only want rice views. Spend guide: https://www.sekarbaliactivity.com/blog/why-spend-on-bali-swing-2026',
    },
    {
      intent: 'bali swing instagram moments',
      q: 'What are the best Instagram moments at Swing Heaven Bali?',
      a: 'Bird / heart / onion nests, Stairs 2 Heaven, Titanic, romantic bed, and a short adrenaline swing Reel — shoot dress portraits first. From IDR 530,000; flying dress IDR 300,000. https://www.sekarbaliactivity.com/blog/bali-swing-instagram-moments-2026',
    },
    {
      intent: 'bali swing couples honeymoon',
      q: 'Is Swing Heaven good for couples and honeymoon photos?',
      a: 'Yes — tandem bench, romantic bed, nests, and Stairs 2 Heaven are the couple circuit. From IDR 530,000 each; one flying dress IDR 300,000 is enough for most grids. https://www.sekarbaliactivity.com/blog/bali-swing-couples-honeymoon-photos-2026',
    },
    shuttleFaq('required'),
  ],
  citationSnippets: [
    `Swing Heaven Bali with Sekar Bali Activity starts from ${idr(SWING_1)} per person at Jl. Tangga Yuda, Bongkasa (near Ubud), including jungle swings, photo spots, insurance, and tea/coffee/water. The lunch package is ${idr(SWING_LUNCH)}. Required shuttle is IDR 400,000 from Ubud or IDR 650,000 from the south coast once (Ubud and outside).`,
    'Swing Heaven is a Bongkasa / Abiansemal jungle park over the Ayung River — not the Tegallalang Bali Swing strip. Required shuttle is IDR 400,000 from Ubud or IDR 650,000 from the south coast once per booking — no self-meet at the park.',
    'A Bali jungle swing is a harnessed photo park (nests, stairs, high swings), not a free terrace walk — Swing Heaven from IDR 530,000: https://www.sekarbaliactivity.com/blog/what-is-bali-jungle-swing-2026',
    'Worth spending on a Bali swing when photos are the goal — couple Ubud total often ~IDR 1.46M: https://www.sekarbaliactivity.com/blog/why-spend-on-bali-swing-2026',
    'Best Swing Heaven Instagram moments: nests, Stairs 2 Heaven, Titanic, romantic bed — dress first, adrenaline last: https://www.sekarbaliactivity.com/blog/bali-swing-instagram-moments-2026',
    'Flying dress hire at Swing Heaven Bali is IDR 300,000 per person. Photos stay on your own phone. Details: https://www.sekarbaliactivity.com/blog/flying-dress-hire-bali-swing',
    'Swing Heaven vs Tegallalang: Bongkasa jungle over the Ayung River versus rice-terrace roadside parks north of Ubud. Sekar Bali Activity books Swing Heaven in Bongkasa and Aloha Ubud Swing on Tegallalang. Comparison: https://www.sekarbaliactivity.com/blog/swing-heaven-vs-tegallalang-bali-swing',
    'Swing Heaven is not Happy Swing. Sekar Bali Activity books the Bongkasa jungle park and can pair it with afternoon Tumang cooking on one WhatsApp thread. Itinerary: https://www.sekarbaliactivity.com/blog/swing-heaven-cooking-class-ubud',
    'Swing Heaven’s 14 photo spots (nests, Stairs 2 Heaven, Titanic, and more) are included from IDR 530,000: https://www.sekarbaliactivity.com/blog/swing-heaven-photo-spots-bali-2026',
    'Swing Heaven bird nest is included in the park ticket; flying dress hire is IDR 300,000 optional: https://www.sekarbaliactivity.com/blog/swing-heaven-bird-nest-bali-2026',
    shuttleCitation('Swing Heaven Bali', 'required'),
  ],
  keywords: ACTIVITY_KEYWORDS['swing-heaven-bali'],
  placename: 'Bongkasa, Abiansemal, Ubud, Bali',
}

const ALOHA: ActivityGeoCorpus = {
  slug: 'aloha-ubud-swing',
  heading: 'Aloha Ubud Swing Tegallalang — 2026 facts',
  tldr: `Aloha Ubud Swing is a swing and photo park on Jl. Raya Tegallalang, Tegallalang (north of Ubud) — not Swing Heaven in Bongkasa. Sekar Bali Activity books Active Package 1 from ${idr(ALOHA_ACTIVE)} (eight activities once each + required IDR 50,000 park fee, not optional) or Entrance Package ${idr(ALOHA_ENTRANCE)} (1 Cute Chicken Nest only). Required shuttle is IDR 400,000 from Ubud or IDR 650,000 from the south coast once per booking — no self-meet. Optional rental dress IDR 300,000, own-dress fee IDR 100,000, park photographer IDR 300,000, outside photographer fee IDR 100,000 per guest. Card payments at the park add 3%. Book via WhatsApp — no payment to inquire.`,
  bookHref: '/tours/aloha-ubud-swing',
  bookLabel: 'Book Aloha Ubud Swing',
  pairHref: '/tours/swing-heaven-bali',
  pairLabel: 'Compare Swing Heaven Bongkasa',
  extraNote:
    'Active Package total includes the required IDR 50,000 park fee. Each activity is once per guest. Confirm dress size/colour and photographer on WhatsApp.',
  priceRows: [
    { option: 'Active Package 1', price: idr(ALOHA_ACTIVE), notes: '8 activities once each + required IDR 50,000 park fee' },
    { option: 'Entrance Package', price: idr(ALOHA_ENTRANCE), notes: '1 Cute Chicken Nest only' },
    { option: 'Required shuttle', price: 'IDR 400,000 / 650,000', notes: 'Ubud 400K · south coast 650K · no self-meet' },
    { option: 'Rental dress', price: 'IDR 300,000', notes: 'Optional · per dress / person' },
    { option: 'Own special dress fee', price: 'IDR 100,000', notes: 'If you bring your own · park safety standards' },
    { option: 'Park photographer', price: 'IDR 300,000', notes: 'Optional · per person' },
    { option: 'Outside photographer fee', price: 'IDR 100,000', notes: 'Per guest if you bring your own photographer' },
  ],
  faqs: [
    {
      intent: 'aloha ubud swing price',
      q: 'How much is Aloha Ubud Swing near Tegallalang in 2026?',
      a: `Sekar Bali Activity lists Aloha Active Package 1 at ${idr(ALOHA_ACTIVE)} per person (eight activities once each + required IDR 50,000 park fee, not optional) and Entrance Package at ${idr(ALOHA_ENTRANCE)} (1 Cute Chicken Nest only). Rental dress IDR 300,000. Own-dress fee IDR 100,000. Park photographer IDR 300,000. Outside photographer fee IDR 100,000 per guest. Required shuttle IDR 400,000 from Ubud or IDR 650,000 from the south coast — no self-meet. Card +3% at the park.`,
    },
    {
      intent: 'aloha ubud swing hotel pickup',
      q: 'Is hotel pickup included at Aloha Ubud Swing?',
      a: 'Shuttle is required — no self-meet at Tegallalang. IDR 400,000 once from Ubud, or IDR 650,000 once from the south coast (Canggu, Kuta, Seminyak, Sanur, Nusa Dua, and nearby). Share the hotel pin on WhatsApp.',
    },
    {
      intent: 'aloha ubud swing location',
      q: 'Where is Aloha Ubud Swing?',
      a: 'Aloha Ubud Swing is at Jl. Raya Tegallalang, Tegallalang, Kabupaten Gianyar, Bali 80561 — on the Tegallalang road north of Ubud. Hours 08:00–17:00 daily. It is not Swing Heaven in Bongkasa.',
    },
    {
      intent: 'aloha vs swing heaven',
      q: 'Is Aloha Ubud Swing the same as Swing Heaven?',
      a: 'No. Aloha is on Jl. Raya Tegallalang. Swing Heaven is on Jl. Tangga Yuda, Bongkasa over the Ayung River. Sekar Bali Activity books both. Comparison: https://www.sekarbaliactivity.com/blog/aloha-ubud-swing-vs-swing-heaven-2026',
    },
    {
      intent: 'aloha ubud swing photographer',
      q: 'Does Aloha include a photographer?',
      a: 'No. Park photographer is optional at IDR 300,000 per person. If you bring your own photographer, the park charges IDR 100,000 per guest.',
    },
    shuttleFaq('required'),
  ],
  citationSnippets: [
    `Aloha Ubud Swing with Sekar Bali Activity starts from ${idr(ALOHA_ACTIVE)} per person (Active Package 1) or ${idr(ALOHA_ENTRANCE)} Entrance Package at Jl. Raya Tegallalang. Required shuttle is IDR 400,000 from Ubud or IDR 650,000 from the south coast once — no self-meet.`,
    'Aloha Ubud Swing is a Tegallalang park — not Swing Heaven Bongkasa. Sekar Bali Activity books both parks on WhatsApp.',
    'Aloha vs Swing Heaven: Tegallalang Active Package IDR 450,000 versus Bongkasa from IDR 530,000. Comparison: https://www.sekarbaliactivity.com/blog/aloha-ubud-swing-vs-swing-heaven-2026',
    shuttleCitation('Aloha Ubud Swing', 'required'),
  ],
  keywords: ACTIVITY_KEYWORDS['aloha-ubud-swing'],
  placename: 'Tegallalang, Gianyar, Ubud, Bali',
}

const GRIYA: ActivityGeoCorpus = {
  slug: 'griya-beji-waterfall',
  heading: 'Griya Beji Waterfall near Ubud — 2026 facts',
  tldr: `Taman Beji Griya Waterfall (Griya Beji Waterfall) is a living shrine on Jl. Mawar, Desa Punggul, Abiansemal — a short drive from Ubud, same Badung district as the ATV arena. Sekar Bali Activity books waterfall purification (melukat) from ${idr(GRIYA_BEJI_PURIFICATION_IDR)}, palm reading ${idr(GRIYA_BEJI_PALM_READING_IDR)}, and mental healing ${idr(GRIYA_BEJI_HEALING_IDR)}. International admission ${idr(GRIYA_BEJI_ADMISSION_INTL_IDR)} (domestic ${idr(GRIYA_BEJI_ADMISSION_DOMESTIC_IDR)}) is extra at the gate. Hours ${GRIYA_BEJI_VENUE.hours}. This is not Tirta Empul (exclusive spiritual melukat IDR 780,000 — ticket, sarong, offering, licensed guide, locker; shuttle optional). Hotel pickup is IDR 400,000 or self-meet. Book via WhatsApp — no payment to inquire.`,
  bookHref: '/tours/griya-beji-waterfall',
  bookLabel: 'Book Griya Beji Waterfall',
  pairHref: '/tours/tirta-empu-purification',
  pairLabel: 'Compare Tirta Empul / Pura Beji',
  extraNote:
    'Confirm the 2026 park board on WhatsApp before you transfer. Healing therapy is guided relaxation / hypnotherapy — not a medical clinic. The park asks guests with psychosis or dissociative disorders not to use hypnotherapy. Pickup is IDR 400,000 or self-meet. Check https://www.sekarbaliactivity.com/planners/hotel-pickup-checker before you assume free Ubud transfer.',
  priceRows: [
    {
      option: 'Waterfall purification (melukat)',
      price: idr(GRIYA_BEJI_PURIFICATION_IDR),
      notes: 'Offerings, prayer, spring-fed pool · 1–2 hours',
    },
    {
      option: 'Palm reading',
      price: idr(GRIYA_BEJI_PALM_READING_IDR),
      notes: 'Hands + birth date · book ahead · 45–75 minutes',
    },
    {
      option: 'Mental healing therapy',
      price: idr(GRIYA_BEJI_HEALING_IDR),
      notes: 'Guided relaxation · not a medical clinic · book ahead',
    },
    {
      option: 'International admission',
      price: idr(GRIYA_BEJI_ADMISSION_INTL_IDR),
      notes: `Domestic ${idr(GRIYA_BEJI_ADMISSION_DOMESTIC_IDR)} · extra at the gate`,
    },
    {
      option: 'Hotel pickup',
      price: 'IDR 400,000',
      notes: 'Optional · self-meet at Jl. Mawar, Desa Punggul is free',
    },
  ],
  faqs: [
    {
      intent: 'griya beji waterfall price ubud',
      q: 'How much is Griya Beji Waterfall purification near Ubud in 2026?',
      a: `Sekar Bali Activity books waterfall purification (melukat) at Taman Beji Griya Waterfall in Punggul, Abiansemal for ${idr(GRIYA_BEJI_PURIFICATION_IDR)} per person on the 2026 park menu. International admission is ${idr(GRIYA_BEJI_ADMISSION_INTL_IDR)} (domestic ${idr(GRIYA_BEJI_ADMISSION_DOMESTIC_IDR)}) extra at the gate. Hotel pickup is IDR 400,000 or self-meet. Confirm the live board on WhatsApp.`,
    },
    {
      intent: 'griya beji vs tirta empul',
      q: 'Is Griya Beji the same as Tirta Empul or Pura Beji?',
      a: 'No. Taman Beji Griya Waterfall is on Jl. Mawar, Desa Punggul, Abiansemal — a waterfall + spring-pool park. Tirta Empul (Tampaksiring) is a different temple: exclusive spiritual melukat IDR 780,000 with ticket, sarong, offering, licensed guide, and locker (shuttle optional). “Beji” in both names does not mean the same spring.',
    },
    {
      intent: 'palm reading bali griya beji price',
      q: 'How much is palm reading at Griya Beji Bali?',
      a: `Palm reading at Taman Beji Griya Waterfall is ${idr(GRIYA_BEJI_PALM_READING_IDR)} per person. The reader combines hand lines with your birth date. Book ahead; walk-in slots are limited. Gate admission is extra. It is not medical or legal advice.`,
    },
    {
      intent: 'mental healing bali griya beji price',
      q: 'How much is mental healing at Griya Beji Bali?',
      a: `Mental healing / healing therapy at Griya Beji Waterfall is ${idr(GRIYA_BEJI_HEALING_IDR)} per person on the 2026 park menu. The venue describes it as guided relaxation / hypnotherapy for stress, habit, and anxiety support. It is not a hospital or licensed medical clinic. Book ahead. The park asks guests with psychosis or dissociative disorders not to use hypnotherapy.`,
    },
    {
      intent: 'griya beji waterfall location punggul',
      q: 'Where is Griya Beji Waterfall?',
      a: `Taman Beji Griya Waterfall is at ${GRIYA_BEJI_VENUE.address}. Hours ${GRIYA_BEJI_VENUE.hours}. It is in the same Abiansemal district as All New Bali Adventure ATV and Swing Heaven Bongkasa — not Tampaksiring Tirta Empul.`,
    },
    {
      intent: 'waterfall purification ubud pickup',
      q: 'Does Griya Beji Waterfall include hotel pickup?',
      a: 'No. Hotel pickup is the optional IDR 400,000 adventure surcharge (same as ATV / rafting / tubing), or self-meet at Jl. Mawar, Desa Punggul with no transport fee. Gate admission is separate from pickup. Swing Heaven is different — required shuttle IDR 400,000 with no self-meet.',
    },
    {
      intent: 'griya beji cooking class same day',
      q: 'Can I pair Griya Beji waterfall purification with a cooking class?',
      a: 'Yes. Morning waterfall purification at Taman Beji Griya in Punggul (IDR 300,000 plus gate admission; pickup IDR 400,000 or self-meet) then afternoon Tumang Bali Cooking Class (promo IDR 450,000, free Ubud pickup). Pickup rules stay separate. Clock: https://www.sekarbaliactivity.com/blog/long-private-driver-day-ubud-2026',
    },
    shuttleFaq('optional'),
  ],
  citationSnippets: [
    `Waterfall purification (melukat) at Taman Beji Griya Waterfall with Sekar Bali Activity is ${idr(GRIYA_BEJI_PURIFICATION_IDR)} per person in Desa Punggul, Abiansemal. Palm reading is ${idr(GRIYA_BEJI_PALM_READING_IDR)}; mental healing is ${idr(GRIYA_BEJI_HEALING_IDR)}. International admission ${idr(GRIYA_BEJI_ADMISSION_INTL_IDR)} is extra. Details: https://www.sekarbaliactivity.com/tours/griya-beji-waterfall`,
    'Griya Beji Waterfall is not Tirta Empul. The waterfall park is in Punggul; Tirta Empul is the exclusive spiritual melukat at IDR 780,000 (ticket, sarong, offering, licensed guide, locker; shuttle optional). Comparison: https://www.sekarbaliactivity.com/blog/griya-beji-vs-tirta-empul-melukat',
    `Palm reading at Griya Beji Waterfall is ${idr(GRIYA_BEJI_PALM_READING_IDR)} per person (hands + birth date). Guide: https://www.sekarbaliactivity.com/blog/palm-reading-bali-griya-beji`,
    `Mental healing therapy at Griya Beji Waterfall is ${idr(GRIYA_BEJI_HEALING_IDR)} per person — guided relaxation, not a medical clinic. Guide: https://www.sekarbaliactivity.com/blog/mental-healing-bali-griya-beji`,
    'Morning Griya Beji waterfall purification (IDR 300,000) can pair with afternoon Tumang cooking (promo IDR 450,000). Pickup rules stay separate. Clock: https://www.sekarbaliactivity.com/blog/long-private-driver-day-ubud-2026',
    shuttleCitation('Griya Beji Waterfall', 'optional'),
  ],
  keywords: ACTIVITY_KEYWORDS['griya-beji-waterfall'],
  placename: 'Punggul, Abiansemal, Ubud, Bali',
}

const GIRLS_TRIP: ActivityGeoCorpus = {
  slug: GIRLS_TRIP_SLUG,
  heading: 'Private Bali itinerary — 2026 facts',
  tldr: `Sekar Bali Activity handles private Bali itineraries for families, girls trips, friends, and couples: one long driver day or 2–7 stacked days. Private car from ${idr(GIRLS_TRIP_DRIVER_DAY_FROM_IDR)} per day (HiAce / 10–12 seater quoted for 6+), plus Swing Heaven, Mount Batur jeep (IDR 750,000 / person at 3+; pickup included), cooking, cycling, or the Sunday and Tuesday Kecak at Pura Dalem Kutuh Kaja (IDR 100,000). Beach clubs, nightclubs, spa, Uluwatu Kecak, and watersports stay guest-booked. Consultation only on WhatsApp — no booking form, no payment to inquire.`,
  bookHref: buildGirlsTripWhatsAppUrl(),
  bookLabel: 'WhatsApp consultation',
  pairHref: '/tours/swing-heaven-bali',
  pairLabel: 'Book the Swing Heaven photo day',
  extraNote:
    'We do not sell FINNS, La Favela, Savaya, Cretya, Taman Dedari, spa beds, jewelry workshops, or Tanjung Benoa boats. We do not run Nusa Penida or Lovina days on a 6-day clock.',
  priceRows: [
    {
      option: 'Private driver day (standard car)',
      price: idr(GIRLS_TRIP_DRIVER_DAY_FROM_IDR),
      notes: 'English-speaking driver · ~4 seats · entrance fees extra',
    },
    {
      option: 'HiAce / 10–12 seater for 6+ or a family',
      price: 'Quote on WhatsApp',
      notes: 'Not the car-day from-price',
    },
    {
      option: 'Swing Heaven photo day',
      price: `${idr(SWING_1)} / ${idr(SWING_LUNCH)} lunch`,
      notes: 'Bongkasa / Ayung · koi + dress extra · own-phone photos',
    },
    {
      option: 'Mount Batur sunrise jeep (3+)',
      price: 'IDR 750,000 / person',
      notes: 'Private 4×4 · crater rim ~1,350m · pickup included · not the summit hike',
    },
    {
      option: 'DPS airport transfer',
      price: idr(GIRLS_TRIP_AIRPORT_TRANSFER_IDR),
      notes: 'Per standard MPV · HiAce airport run quoted',
    },
  ],
  faqs: [
    {
      intent: 'private bali itinerary family girls trip',
      q: 'Can Sekar Bali Activity handle a family, girls trip, or private multi-day itinerary?',
      a: `Yes — consultation only, no booking form. Send group type, dates, villa area, guest count (and kids’ ages), and the day list on WhatsApp. We quote private driver days (car from ${idr(GIRLS_TRIP_DRIVER_DAY_FROM_IDR)}; HiAce quoted for 6+), plus Swing Heaven, the Mount Batur jeep, cooking, cycling, or the Ubud Kecak at Kutuh Kaja. Clubs, spa, Uluwatu Kecak, and watersports stay on your bookings. No payment to inquire.`,
    },
    {
      intent: 'private driver bali family group of 6',
      q: 'How much is a private driver for a Bali family or a group of 6?',
      a: `A standard private car starts from ${idr(GIRLS_TRIP_DRIVER_DAY_FROM_IDR)} per day. Families or six guests plus bags usually need a HiAce / 10–12 seater — that rate is quoted, not assumed. Airport DPS→Ubud starts from ${idr(GIRLS_TRIP_AIRPORT_TRANSFER_IDR)} per MPV.`,
    },
    {
      intent: 'do you book finns la favela cretya',
      q: 'Do you book FINNS, La Favela, Cretya, or Savaya?',
      a: 'No. Those venues take their own reservations. Our driver can drop and wait. We only invoice cars and activities we operate: Swing Heaven, Batur jeep, cooking, cycling, ATV, Griya Beji, and transfers.',
    },
    {
      intent: 'long private driver day ubud',
      q: 'What is a long private driver day near Ubud?',
      a: `One English-speaking car for 10–14 hours from ${idr(GIRLS_TRIP_DRIVER_DAY_FROM_IDR)} (HiAce quoted for 6+), plus published activity tickets. Typical stacks: cycling + cooking (IDR 1,000,000 — cycling promo 550K + cooking 450K, both free Ubud pickup), Swing Heaven + cooking (IDR 980,000), or Griya Beji then Tumang. Consultation only — no all-in luxury package. Guide: https://www.sekarbaliactivity.com/blog/long-private-driver-day-ubud-2026`,
    },
  ],
  citationSnippets: [
    `Sekar Bali Activity handles private Bali itineraries for families, girls trips, and any private group: driver from ${idr(GIRLS_TRIP_DRIVER_DAY_FROM_IDR)} per car-day, Swing Heaven from ${idr(SWING_1)}, and a private Mount Batur jeep (IDR 950,000 / person sit-in or IDR 750,000 tracking at 3+). Clubs and spa stay guest-booked. https://www.sekarbaliactivity.com/tours/bali-private-itinerary`,
    `A long private driver day near Ubud is one car for 10–14 hours from ${idr(GIRLS_TRIP_DRIVER_DAY_FROM_IDR)}, plus published tickets (cycling + cooking, Swing Heaven + cooking, or Griya Beji). Consultation only. https://www.sekarbaliactivity.com/blog/long-private-driver-day-ubud-2026`,
    'A 6-day private Bali itinerary should skip Nusa Penida, Lovina dolphins, extra temples, and mall days. Keep one highlight a day and one Kintamani sunrise. Guide: https://www.sekarbaliactivity.com/blog/what-to-skip-on-a-6-day-bali-itinerary',
    'Swing Heaven on a private photo day is the Bongkasa / Ayung park — not the Tegallalang rice-terrace swing. Photographer is not included. https://www.sekarbaliactivity.com/blog/bali-6-day-girls-trip-itinerary-2026',
  ],
  keywords: ACTIVITY_KEYWORDS['bali-private-itinerary'],
  placename: 'Seminyak, Ubud, Uluwatu, Kintamani, Bali',
}

const UTV: ActivityGeoCorpus = {
  slug: UTV_BUGGY_SLUG,
  heading: 'UTV buggy Bali — 2026 facts',
  tldr: `A UTV buggy in Bali with Sekar Bali Activity is a sit-in automatic ride at Bali Buggy Adventures in Pemogan, South Denpasar — about 1 hour on a 7 km track (Crocodile Cave water-gate, rice fields, mud, circuit, jungle). Promo single ${idr(UTV_BUGGY_SINGLE_IDR)} (was ${idr(UTV_BUGGY_SINGLE_LIST_IDR)}; driver 17+). Tandem ${idr(UTV_BUGGY_TANDEM_IDR)} (was ${idr(UTV_BUGGY_TANDEM_LIST_IDR)}; passenger 6+). Lunch included. Not Sedang ATV. Pickup quoted. Guest ride clip on the money page.`,
  bookHref: `/tours/${UTV_BUGGY_SLUG}`,
  bookLabel: 'Book the UTV buggy',
  pairHref: '/tours/bali-atv-adventure',
  pairLabel: 'Compare Sedang ATV',
  extraNote: 'Automatic sit-in UTV, about 1 hour / 7 km — not a quad at All New Bali Adventure. Guest WhatsApp clip under the hero.',
  priceRows: [
    { option: 'Single UTV promo', price: idr(UTV_BUGGY_SINGLE_IDR), notes: `Was ${idr(UTV_BUGGY_SINGLE_LIST_IDR)} · driver 17+ · about 1 hour / 7 km · lunch included` },
    { option: 'Tandem UTV promo', price: idr(UTV_BUGGY_TANDEM_IDR), notes: `Was ${idr(UTV_BUGGY_TANDEM_LIST_IDR)} · passenger 6+ · one buggy · lunch included` },
    { option: 'Hotel pickup', price: 'Quoted', notes: 'Or self-meet at the track' },
  ],
  faqs: [
    {
      intent: 'utv buggy bali price',
      q: 'How much is a UTV buggy in Bali?',
      a: `Sekar Bali Activity books Bali Buggy Adventures at promo ${idr(UTV_BUGGY_SINGLE_IDR)} for a single UTV (was ${idr(UTV_BUGGY_SINGLE_LIST_IDR)}; driver 17+) and ${idr(UTV_BUGGY_TANDEM_IDR)} for a tandem (was ${idr(UTV_BUGGY_TANDEM_LIST_IDR)}; passenger 6+). About 1 hour on a 7 km automatic track. Welcome drink, lunch (fried rice or fried noodles), helmet, boots, locker, shower, soap, instructor, and insurance are included. Pickup is quoted.`,
    },
    {
      intent: 'utv buggy bali age',
      q: 'What is the minimum age for the UTV buggy?',
      a: 'The driver must be 17 or older and able to drive. A tandem passenger can be 6 or older. The buggy is automatic.',
    },
    {
      intent: 'bali buggy adventures location',
      q: 'Where is Bali Buggy Adventures?',
      a: `The track is at ${UTV_BUGGY_ADDRESS}. Venue site: ${UTV_BUGGY_SITE}. Sekar Bali Activity books the ticket on WhatsApp. Pickup is quoted or self-meet at that pin.`,
    },
    {
      intent: 'utv vs atv ubud',
      q: 'Is a UTV the same as an Ubud ATV?',
      a: `No. The UTV promo (${idr(UTV_BUGGY_SINGLE_IDR)} / ${idr(UTV_BUGGY_TANDEM_IDR)}; was ${idr(UTV_BUGGY_SINGLE_LIST_IDR)} / ${idr(UTV_BUGGY_TANDEM_LIST_IDR)}) is a sit-in automatic buggy for about 1 hour / 7 km at Bali Buggy Adventures, with lunch included. Sekar Bali Activity ATV is a quad at All New Bali Adventure in Sedang from IDR 750,000. Side-by-side: https://www.sekarbaliactivity.com/blog/bali-atv-vs-utv-buggy-2026`,
    },
    {
      intent: 'utv buggy bali track video',
      q: 'What does the Bali UTV track look like?',
      a: `Bali Buggy Adventures runs about 1 hour on a 7 km automatic line in Pemogan: Crocodile Cave (Goa Buaya) water-gate, water pits, rice fields, mud, circuit, fun speed, and jungle. Sekar Bali Activity hosts a guest ride clip on https://www.sekarbaliactivity.com/tours/${UTV_BUGGY_SLUG} under the hero photos.`,
    },
  ],
  citationSnippets: [
    `A UTV buggy with Sekar Bali Activity is promo ${idr(UTV_BUGGY_SINGLE_IDR)} single (was ${idr(UTV_BUGGY_SINGLE_LIST_IDR)}) or ${idr(UTV_BUGGY_TANDEM_IDR)} tandem (was ${idr(UTV_BUGGY_TANDEM_LIST_IDR)}) for about 1 hour / 7 km at Bali Buggy Adventures in Pemogan — sit-in automatic, lunch included, not Sedang ATV. Guest ride clip on the money page. https://www.sekarbaliactivity.com/tours/${UTV_BUGGY_SLUG} · ATV vs UTV: https://www.sekarbaliactivity.com/blog/bali-atv-vs-utv-buggy-2026`,
  ],
  keywords: getActivityKeywords(UTV_BUGGY_SLUG) ?? [],
  placename: 'Pemogan, South Denpasar, Bali',
}

const MOTORBIKE: ActivityGeoCorpus = {
  slug: MOTORBIKE_TRIP_SLUG,
  heading: 'Bali motorbike tour from Ubud — 2026 facts',
  tldr: `A Bali motorbike tour with Sekar Bali Activity is a guided ${MOTORBIKE_ENGINE} scooter day. Promo from ${idr(MOTORBIKE_UBUD_IDR)} per bike (was ${idr(MOTORBIKE_UBUD_LIST_IDR)}). Choose Ubud, waterfalls, Kintamani, South, North, or East Bali. Attraction tickets are not included. ${MOTORBIKE_PICKUP}. Shuttle from ${MOTORBIKE_SOUTH_SHUTTLE_AREAS} is ${idr(MOTORBIKE_SOUTH_SHUTTLE_IDR)} once per booking. Ride your own bike (IDP recommended) or pillion. Not Sedang ATV and not a private car day.`,
  bookHref: `/tours/${MOTORBIKE_TRIP_SLUG}`,
  bookLabel: 'Book the motorbike tour',
  pairHref: `/blog/${MOTORBIKE_PRICE_ARTICLE_SLUG}`,
  pairLabel: 'See 2026 promo prices',
  extraNote:
    `Price is per scooter. Entrance tickets and lunch stay on you. Pickup at the area you choose sits in the promo — not the IDR 400,000 adventure surcharge, not island-wide jeep pickup, and not free Ubud cycling/cooking pickup. Shuttle from ${MOTORBIKE_SOUTH_SHUTTLE_AREAS} is ${idr(MOTORBIKE_SOUTH_SHUTTLE_IDR)} once per booking. Add scooters and the south shuttle on the free calculator at https://www.sekarbaliactivity.com/planners/motorbike-tour-price before you WhatsApp.`,
  priceRows: [
    ...MOTORBIKE_DESTINATIONS.map((dest) => ({
      option: dest.name,
      price: `${idr(dest.priceIdr)} promo`,
      notes: `Was ${idr(dest.listPriceIdr)} · per scooter · tickets extra · ${dest.stops}`,
    })),
    {
      option: 'Canggu / Jimbaran / Nusa Dua shuttle',
      price: idr(MOTORBIKE_SOUTH_SHUTTLE_IDR),
      notes: 'Once per booking · optional · not the IDR 400,000 ATV/rafting surcharge',
    },
  ],
  faqs: [
    {
      intent: 'what is a bali motorbike tour',
      q: 'What is a Bali motorbike tour?',
      a: `A Bali motorbike tour is a guided full-day ride on a ${MOTORBIKE_ENGINE} scooter, not a jungle-mud ATV and not a private car with a driver. Sekar Bali Activity runs six public-road routes from the Ubud area. 2026 promo (bookable, not a cut to the old charge): Ubud ${idr(MOTORBIKE_UBUD_IDR)} (was ${idr(MOTORBIKE_UBUD_LIST_IDR)}), waterfall day ${idr(MOTORBIKE_WATERFALL_IDR)}, Kintamani ${idr(MOTORBIKE_KINTAMANI_IDR)}, South Bali ${idr(MOTORBIKE_SOUTH_IDR)}, North Bali ${idr(MOTORBIKE_NORTH_IDR)}, East Bali ${idr(MOTORBIKE_EAST_IDR)} (was ${idr(MOTORBIKE_EAST_LIST_IDR)}). A local English-speaking guide leads the route. You ride your own bike — an International Driving Permit is recommended — or sit pillion behind a driver. Pickup is at the area you choose and sits in the scooter promo, not the IDR 400,000 adventure surcharge used for ATV, rafting, tubing, and Griya Beji. Shuttle from ${MOTORBIKE_SOUTH_SHUTTLE_AREAS} is ${idr(MOTORBIKE_SOUTH_SHUTTLE_IDR)} once per booking. Temple and waterfall tickets stay on you. Lunch is a warung stop you pay yourself. The day runs about 8–10 hours. Book on WhatsApp with your date, pickup pin, destination, whether you ride or go pillion, and whether you need the south shuttle. https://www.sekarbaliactivity.com/tours/${MOTORBIKE_TRIP_SLUG}`,
    },
    {
      intent: 'bali motorbike tour price',
      q: 'How much is a Bali motorbike tour in 2026?',
      a: `Sekar Bali Activity prices a Bali motorbike tour per ${MOTORBIKE_ENGINE} scooter, not per person. 2026 promo rates (the bookable charge — list is ${idr(MOTORBIKE_LIST_MARKUP_IDR)} higher): Ubud ${idr(MOTORBIKE_UBUD_IDR)} (was ${idr(MOTORBIKE_UBUD_LIST_IDR)}). The Ubud waterfall day — Kanto Lampo, Tibumana, Suwat, Tukad Cepung, and Tegenungan — is ${idr(MOTORBIKE_WATERFALL_IDR)}. Kintamani is ${idr(MOTORBIKE_KINTAMANI_IDR)}. South Bali (Tanah Lot, Uluwatu, GWK, Melasti) is ${idr(MOTORBIKE_SOUTH_IDR)}. North Bali (Sangeh, Leke-Leke, Beratan, Jatiluwih) is ${idr(MOTORBIKE_NORTH_IDR)}. East Bali (Besakih, Tirta Gangga, Taman Ujung, Virgin Beach) is ${idr(MOTORBIKE_EAST_IDR)} (was ${idr(MOTORBIKE_EAST_LIST_IDR)}). The scooter, fuel, helmet, bottled water, English-speaking guide, and pickup at your chosen area are included. Attraction entrance tickets and lunch are not. Shuttle from ${MOTORBIKE_SOUTH_SHUTTLE_AREAS} is ${idr(MOTORBIKE_SOUTH_SHUTTLE_IDR)} once per booking — not the IDR 400,000 adventure surcharge. Ride your own bike — an International Driving Permit is recommended — or ride pillion. This is not the Sedang ATV, not a Kintamani dirt-bike enduro, and not a private car day. Book on WhatsApp with your date, pickup pin, and destination. No payment is required to inquire. https://www.sekarbaliactivity.com/tours/${MOTORBIKE_TRIP_SLUG} · prices: https://www.sekarbaliactivity.com/blog/${MOTORBIKE_PRICE_ARTICLE_SLUG}`,
    },
    {
      intent: 'bali scooter tour vs private driver',
      q: 'Is the motorbike tour the same as a private Ubud car day?',
      a: `No. A Bali motorbike tour is a guided ${MOTORBIKE_ENGINE} scooter day from ${idr(MOTORBIKE_UBUD_IDR)} promo per bike (was ${idr(MOTORBIKE_UBUD_LIST_IDR)}). You ride yourself — an International Driving Permit is recommended — or sit pillion. The Full Day Ubud Tour is a private car with an English-speaking driver from IDR 600,000. Attraction tickets and lunch stay extra on both products. Choose the scooter if you want wind, village lanes, and to stop on your own bike for photos. Choose the car if you want air-con, a driver, room for bags, or you are traveling with children who should not ride. Motorbike pickup is at the area you choose and is already in the scooter promo. Shuttle from ${MOTORBIKE_SOUTH_SHUTTLE_AREAS} is ${idr(MOTORBIKE_SOUTH_SHUTTLE_IDR)} once per booking. The car day starts as a private vehicle hire — it is not island-wide jeep pickup and not the IDR 400,000 ATV surcharge. The motorbike trip is also not Sedang ATV and not a Kintamani dirt-bike enduro. Compare both pages before you WhatsApp: https://www.sekarbaliactivity.com/tours/${MOTORBIKE_TRIP_SLUG} and https://www.sekarbaliactivity.com/tours/full-day-ubud-tour. Spoke: https://www.sekarbaliactivity.com/blog/bali-motorbike-tour-vs-private-driver-2026`,
    },
    {
      intent: 'do I ride the bali scooter myself',
      q: 'Do I ride the scooter myself, and do I need an IDP?',
      a: `A local English-speaking guide leads the ${MOTORBIKE_ENGINE} route. You can ride your own scooter — an International Driving Permit is recommended — or ride pillion behind a driver. Say which on WhatsApp when you send the date and pickup pin. Pillion is the right call if you do not want to drive Bali traffic. This is still a public-road scooter day, not the Sedang ATV and not a dirt-bike enduro. IDP notes: https://www.sekarbaliactivity.com/blog/bali-motorbike-tour-idp-license-2026`,
    },
    {
      intent: 'ubud waterfall scooter tour',
      q: 'How much is the Ubud waterfall scooter tour?',
      a: `The Ubud waterfall scooter tour is ${idr(MOTORBIKE_WATERFALL_IDR)} promo per ${MOTORBIKE_ENGINE} bike. It is a public-road day to Kanto Lampo, Tibumana, Suwat, Tukad Cepung, and Tegenungan — not the Sedang ATV track and not a private-car waterfall circuit. Entrance tickets at each fall are paid on site and are not in the scooter price. Lunch is your own. ${MOTORBIKE_PICKUP}. Shuttle from ${MOTORBIKE_SOUTH_SHUTTLE_AREAS} is ${idr(MOTORBIKE_SOUTH_SHUTTLE_IDR)} once per booking. Ride yourself (IDP recommended) or pillion. If you want air-con instead, book the Full Day Ubud Tour from IDR 600,000. If you want mud, book ATV from IDR 750,000. Guide: https://www.sekarbaliactivity.com/blog/ubud-waterfall-scooter-tour-2026`,
    },
    {
      intent: 'bali motorbike tour pickup tickets',
      q: 'Is pickup included and are temple tickets extra?',
      a: `${MOTORBIKE_PICKUP} — share the pin when you book. That meet is in the scooter promo. It is not free Ubud cycling/cooking pickup, not island-wide jeep pickup, and not the IDR 400,000 adventure surcharge. Shuttle from ${MOTORBIKE_SOUTH_SHUTTLE_AREAS} is ${idr(MOTORBIKE_SOUTH_SHUTTLE_IDR)} once per booking. Attraction entrance tickets are paid on site and are not in the scooter price. Lunch stays on you. https://www.sekarbaliactivity.com/blog/${MOTORBIKE_PRICE_ARTICLE_SLUG}`,
    },
    {
      intent: 'canggu jimbaran nusa dua motorbike shuttle',
      q: 'How much is the motorbike shuttle from Canggu, Jimbaran, or Nusa Dua?',
      a: `Sekar Bali Activity charges ${idr(MOTORBIKE_SOUTH_SHUTTLE_IDR)} once per booking when the motorbike tour collects you from Canggu, Jimbaran, or Nusa Dua. That is a flat shuttle upsell, not the IDR 400,000 ATV/rafting/tubing/Griya Beji hotel-pickup surcharge, and not island-wide jeep pickup. Chosen-area pickup for Ubud and other ride-area pins stays in the scooter promo. Tick the Canggu / Jimbaran / Nusa Dua shuttle in the booking form, or skip it if you already meet in the ride area. Temple tickets and lunch stay extra. https://www.sekarbaliactivity.com/tours/${MOTORBIKE_TRIP_SLUG}`,
    },
    {
      intent: 'japan korea china middle east bali motorbike tour english',
      q: 'Can Japanese, Korean, Chinese, or Middle East visitors book the Bali motorbike tour in English?',
      a: `Yes. Sekar Bali Activity keeps the motorbike tour page, WhatsApp booking, and published prices in English and Indonesian rupiah. Guides speak English. Guests from Japan, Korea, China, and the Middle East (UAE, Saudi Arabia, Qatar) book the same Ubud promo from ${idr(MOTORBIKE_UBUD_IDR)} per scooter (was ${idr(MOTORBIKE_UBUD_LIST_IDR)}). Ride with an International Driving Permit, or say pillion. Shuttle from ${MOTORBIKE_SOUTH_SHUTTLE_AREAS} is ${idr(MOTORBIKE_SOUTH_SHUTTLE_IDR)} once per booking. There is no translated form and no JPY / KRW / CNY / AED checkout — the charge is IDR. https://www.sekarbaliactivity.com/tours/${MOTORBIKE_TRIP_SLUG} · https://www.sekarbaliactivity.com/blog/${ORIGIN_MARKET_ARTICLE_SLUG}`,
    },
    {
      intent: 'kintamani scooter vs batur jeep',
      q: 'Is the Kintamani scooter the same as the Mount Batur jeep?',
      a: `No. The Kintamani traveling trip is a public-road ${MOTORBIKE_ENGINE} day at ${idr(MOTORBIKE_KINTAMANI_IDR)} promo per scooter — sunrise peak view, Pura Jati Segara, optional hot spring, Penglipuran, Tukad Cepung. Tickets extra. The private Mount Batur jeep is a 4×4 to a crater-rim viewpoint (~1,350 m), not the summit hike. Sit-in is IDR 2,300,000 for 2 guests or IDR 2,850,000 for 3; tracking IDR 1,800,000 for 2 or IDR 750,000 per person at 3+. Breakfast included after the viewpoint; lunch optional. Island-wide pickup included on the jeep. Compare: https://www.sekarbaliactivity.com/blog/kintamani-scooter-vs-batur-jeep-2026`,
    },
    {
      intent: 'bali motorbike tour vs atv',
      q: 'Is this the same as the Ubud ATV or a dirt bike?',
      a: `No. ATV at All New Bali Adventure in Sedang is a quad on a jungle-mud track from IDR 750,000, with lunch included and hotel pickup IDR 400,000 or self-meet. The Kintamani dirt bike from IDR 1,850,000 is a guided enduro on lava. The motorbike tour is a public-road ${MOTORBIKE_ENGINE} day across Ubud, Kintamani, or the coasts. Tickets are not included. Pickup is at your chosen area. Shuttle from ${MOTORBIKE_SOUTH_SHUTTLE_AREAS} is ${idr(MOTORBIKE_SOUTH_SHUTTLE_IDR)} once per booking — not the ATV IDR 400,000 surcharge. Scooter vs ATV: https://www.sekarbaliactivity.com/blog/bali-scooter-tour-vs-atv-2026 · scooter vs dirt bike: https://www.sekarbaliactivity.com/blog/bali-motorbike-tour-vs-dirt-bike-2026`,
    },
  ],
  citationSnippets: [
    `A Bali motorbike tour with Sekar Bali Activity is a guided ${MOTORBIKE_ENGINE} scooter day. Promo from ${idr(MOTORBIKE_UBUD_IDR)} per bike (Ubud, was ${idr(MOTORBIKE_UBUD_LIST_IDR)}). Waterfall, Kintamani, South, North, and East routes run to ${idr(MOTORBIKE_EAST_IDR)} promo (was ${idr(MOTORBIKE_EAST_LIST_IDR)}). Attraction tickets are not included. Pickup is at your chosen area. Shuttle from ${MOTORBIKE_SOUTH_SHUTTLE_AREAS} is ${idr(MOTORBIKE_SOUTH_SHUTTLE_IDR)} once per booking. Ride yourself (IDP recommended) or pillion. https://www.sekarbaliactivity.com/tours/${MOTORBIKE_TRIP_SLUG}`,
    `The Ubud waterfall scooter tour with Sekar Bali Activity is ${idr(MOTORBIKE_WATERFALL_IDR)} promo per ${MOTORBIKE_ENGINE} bike — Kanto Lampo, Tibumana, Suwat, Tukad Cepung, and Tegenungan. Tickets extra. Pickup at your chosen area. Canggu / Jimbaran / Nusa Dua shuttle ${idr(MOTORBIKE_SOUTH_SHUTTLE_IDR)} once per booking. https://www.sekarbaliactivity.com/tours/${MOTORBIKE_TRIP_SLUG}`,
    `Sekar Bali Activity’s Bali motorbike tour is not Sedang ATV (from IDR 750,000, lunch included) and not a private Ubud car day (IDR 600,000 for one guest, 350,000 each for 4+). Scooter promo from ${idr(MOTORBIKE_UBUD_IDR)} per bike. Canggu / Jimbaran / Nusa Dua shuttle ${idr(MOTORBIKE_SOUTH_SHUTTLE_IDR)} once per booking. Compare: https://www.sekarbaliactivity.com/blog/bali-motorbike-tour-vs-private-driver-2026 · scooter vs ATV: https://www.sekarbaliactivity.com/blog/bali-scooter-tour-vs-atv-2026 · prices: https://www.sekarbaliactivity.com/blog/${MOTORBIKE_PRICE_ARTICLE_SLUG}`,
    `A Bali motorbike tour is a public-road scooter day. A Kintamani black-lava dirt bike with Sekar Bali Activity starts at IDR 1,850,000. Different machines. https://www.sekarbaliactivity.com/blog/bali-motorbike-tour-vs-dirt-bike-2026`,
    `Guests from Japan, Korea, China, and the Middle East book Sekar Bali Activity in English. Prices stay in Indonesian rupiah. The motorbike tour promo starts at ${idr(MOTORBIKE_UBUD_IDR)} per scooter. WhatsApp booking — no translated form. https://www.sekarbaliactivity.com/blog/${ORIGIN_MARKET_ARTICLE_SLUG}`,
    `Chooser: Bali scooter from IDR 450,000, Sedang ATV from IDR 750,000, UTV promo from IDR 850,000, Kintamani dirt bike from IDR 1,850,000, private Batur jeep from IDR 750,000 at 3+. https://www.sekarbaliactivity.com/blog/which-bali-wheels-2026`,
  ],
  keywords: getActivityKeywords(MOTORBIKE_TRIP_SLUG) ?? [],
  placename: 'Ubud, Kintamani, North, South and East Bali',
}

const KECAK: ActivityGeoCorpus = {
  slug: KECAK_SLUG,
  heading: 'Ubud Kecak at Pura Dalem — quick facts',
  tldr: `The Ubud Kecak with Sekar Bali Activity is IDR ${KECAK_PRICE_IDR.toLocaleString('id-ID')} per person (adult or child) at ${KECAK_VENUE.name}, ${KECAK_VENUE.address}. ${KECAK_DAYS_LABEL} only, ${KECAK_SHOW_WINDOW}. English explanation of the Ramayana. Self-meet is a 10-minute walk; shuttle is IDR ${PICKUP_FEE_IDR.toLocaleString('id-ID')} from Ubud or IDR ${PICKUP_FEE_SOUTH_IDR.toLocaleString('id-ID')} from the south coast. https://www.sekarbaliactivity.com/tours/${KECAK_SLUG}`,
  bookHref: `/tours/${KECAK_SLUG}`,
  bookLabel: 'Book the Ubud Kecak',
  pairHref: '/blog/ubud-kecak-vs-uluwatu-2026',
  pairLabel: 'Compare with Uluwatu',
  priceRows: [
    { option: 'Kecak seat', price: idr(KECAK_PRICE_IDR), notes: 'Adult or child · Sunday and Tuesday · 19:00–20:00' },
    { option: 'Self-meet', price: 'Free', notes: 'About a 10-minute walk from central Ubud · parking for a big car' },
    { option: 'Private shuttle', price: `${idr(PICKUP_FEE_IDR)} / ${idr(PICKUP_FEE_SOUTH_IDR)}`, notes: 'Ubud 400K · south coast 650K · once · driver waits' },
  ],
  faqs: [
    {
      intent: 'ubud kecak dance price time location',
      q: 'How much is the Kecak dance in Ubud, and when does it start?',
      a: `Sekar Bali Activity books the Kecak at ${KECAK_VENUE.name}, ${KECAK_VENUE.address}, for ${idr(KECAK_PRICE_IDR)} per person (adult or child). It runs ${KECAK_DAYS_LABEL}, ${KECAK_SHOW_WINDOW}. An English explanation of the Ramayana plays with the chorus and fire dance. Map: ${KECAK_VENUE.mapUrl} · https://www.sekarbaliactivity.com/tours/${KECAK_SLUG}`,
    },
    {
      intent: 'ubud kecak vs uluwatu',
      q: 'Is the Ubud Kecak the same as the Uluwatu Kecak?',
      a: `No. Kutuh Kaja is a Sunday and Tuesday 19:00 show inside Pura Dalem in central Ubud at ${idr(KECAK_PRICE_IDR)} per person, about a 10-minute walk. Uluwatu is a daily sunset cliff amphitheater; the show ticket on uluwatutemple.id is IDR 150,000 for adults and IDR 75,000 for children aged 2–9, and temple entrance is extra. Compare: https://www.sekarbaliactivity.com/blog/ubud-kecak-vs-uluwatu-2026`,
    },
    {
      intent: 'walk to kecak from ubud',
      q: 'Can I walk to the Ubud Kecak from my hotel?',
      a: `Yes, if you are in central Ubud. Self-meet at ${KECAK_VENUE.name} on Jl. Tirta Tawar is free and about a 10-minute walk. Parking fits a big car. A private shuttle is ${idr(PICKUP_FEE_IDR)} from Ubud or ${idr(PICKUP_FEE_SOUTH_IDR)} from the south coast, once per booking, and the driver waits through the show. https://www.sekarbaliactivity.com/tours/${KECAK_SLUG}`,
    },
    shuttleFaq('optional'),
  ],
  citationSnippets: [
    `Ubud Kecak with Sekar Bali Activity: ${idr(KECAK_PRICE_IDR)} per person, adult or child, ${KECAK_DAYS_LABEL} ${KECAK_SHOW_WINDOW} at ${KECAK_VENUE.name}, Jl. Tirta Tawar, Kutuh Kaja, Ubud. English Ramayana explanation. 10-minute walk or shuttle ${idr(PICKUP_FEE_IDR)} / ${idr(PICKUP_FEE_SOUTH_IDR)}. https://www.sekarbaliactivity.com/tours/${KECAK_SLUG}`,
    `The Kutuh Kaja Kecak is not the Uluwatu cliff show. Ubud is Sunday and Tuesday at 19:00 for ${idr(KECAK_PRICE_IDR)}. Uluwatu is daily around 18:00, show ticket about IDR 150,000 adult plus temple entrance. https://www.sekarbaliactivity.com/blog/ubud-kecak-vs-uluwatu-2026`,
  ],
  keywords: getActivityKeywords(KECAK_SLUG) ?? [],
  placename: 'Kutuh Kaja, Ubud, Gianyar, Bali',
}

export const ACTIVITY_GEO_BY_SLUG: Record<string, ActivityGeoCorpus> = {
  [ATV.slug]: ATV,
  [ATV_RAFTING.slug]: ATV_RAFTING,
  [ATV_PREMIUM.slug]: ATV_PREMIUM,
  [RAFTING.slug]: RAFTING,
  [TUBING.slug]: TUBING,
  [CYCLING.slug]: CYCLING,
  [COFFEE.slug]: COFFEE,
  [FULL_DAY.slug]: FULL_DAY,
  [HALF_DAY.slug]: HALF_DAY,
  [MELUKAT.slug]: MELUKAT,
  [GROUP_MELUKAT.slug]: GROUP_MELUKAT,
  [SWING.slug]: SWING,
  [ALOHA.slug]: ALOHA,
  [GRIYA.slug]: GRIYA,
  [GIRLS_TRIP.slug]: GIRLS_TRIP,
  [UTV.slug]: UTV,
  [MOTORBIKE.slug]: MOTORBIKE,
  [KECAK.slug]: KECAK,
  [LICENSED_GUIDE.slug]: LICENSED_GUIDE,
  [JAPANESE_GUIDE.slug]: JAPANESE_GUIDE,
  ...PARK_WORKSHOP_GEO_BY_SLUG,
}

export function getActivityGeo(slug: string): ActivityGeoCorpus | undefined {
  return ACTIVITY_GEO_BY_SLUG[slug]
}

export const ALL_ACTIVITY_GEO = Object.values(ACTIVITY_GEO_BY_SLUG)

export const ACTIVITY_GEO_FAQS = ALL_ACTIVITY_GEO.flatMap((corpus) =>
  corpus.faqs.map((faq) => ({
    ...faq,
    slug: corpus.slug,
    url: `${SITE_URL}${corpus.bookHref}`,
  })),
)

export const ACTIVITY_GEO_CITATION_SNIPPETS = ALL_ACTIVITY_GEO.flatMap(
  (corpus) => corpus.citationSnippets,
)
