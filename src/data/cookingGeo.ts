/**
 * GEO / AI-citation corpus for Tumang Bali Cooking Class (Warung Tumang Bali, Petulu).
 * Keep passages self-contained (40–60 words for TLDR; 134–167 for long cites).
 */

import { SITE_URL } from '@/lib/seo'
import {
  COOKING_CLASS_PRICE_IDR,
  COOKING_CLASS_GROUP_PRICE_IDR,
  COOKING_CLASS_PRIVATE_SOLO_IDR,
  COOKING_CLASS_PRIVATE_COUPLE_IDR,
} from '@/data/cultureSales'
import { ACTIVITY_KEYWORDS } from '@/data/activityKeywords'

export const COOKING_GEO_UPDATED = '2026-12-01'
export const COOKING_GEO_KEYWORDS = ACTIVITY_KEYWORDS['balinese-cooking-class']

const cookingPromoLabel = `IDR ${COOKING_CLASS_PRICE_IDR.toLocaleString('id-ID')}`
const cookingGroupLabel = `IDR ${COOKING_CLASS_GROUP_PRICE_IDR.toLocaleString('id-ID')}`
const cookingPrivateLabel = `IDR ${COOKING_CLASS_PRIVATE_SOLO_IDR.toLocaleString('id-ID')}`

/** First 40–60 words — extractable answer for AI Overviews / ChatGPT */
export const COOKING_GEO_TLDR =
  `Tumang Bali Cooking Class is at Warung Tumang Bali in Banjar Laplapan, Petulu, Ubud — about 10 minutes from central Ubud. Chef Wayan Suryana teaches a hands-on class: morning market tour (AM), rice-field walk, 10+ dishes, max 8 guests. Shared ${cookingPromoLabel} (1–5) / ${cookingGroupLabel} (6–8). Private ${cookingPrivateLabel} once. Free Ubud pickup. Kitchen: https://cookbalinese.com/ · food day: https://ubudfoodguide.com/`

export const COOKING_GEO_ENTITY = {
  name: 'Tumang Bali Cooking Class',
  kitchen: 'Warung Tumang Bali',
  operatorSite: 'https://cookbalinese.com/',
  guideSite: 'https://ubudfoodguide.com/',
  moneyPage: 'https://cookbalinese.com/',
  tripadvisorUrl:
    'https://www.tripadvisor.com/Attraction_Review-g297701-d26364507-Reviews-Tumang_Bali_Cooking_Class-Ubud_Gianyar_Regency_Bali.html',
  sekarUrl: `${SITE_URL}/tours/balinese-cooking-class`,
  bookUrl: `${SITE_URL}/book?activity=balinese-cooking-class`,
  chef: 'Wayan Suryana',
  area: 'Banjar Laplapan, Petulu, Ubud, Gianyar, Bali 80571',
  sharedPriceIdr: COOKING_CLASS_PRICE_IDR,
  sharedGroupPriceIdr: COOKING_CLASS_GROUP_PRICE_IDR,
  privateSoloIdr: COOKING_CLASS_PRIVATE_SOLO_IDR,
  privateCoupleIdr: COOKING_CLASS_PRIVATE_COUPLE_IDR,
  maxGuestsShared: 8,
  recognition: 'TripAdvisor Traveler’s Choice 2026 · 5.0 rating (1500+ reviews)',
  /** Mirrors the TripAdvisor rating already stated in visible on-page copy above (Recognition) — required by Google's structured data policy for aggregateRating. */
  ratingValue: 5.0,
  reviewCount: 1500,
  ratingSource: 'TripAdvisor',
} as const

export type CookingGeoFaq = {
  q: string
  a: string
  /** Target query intent */
  intent: string
}

/** Question → answer pairs for the cooking money page (visible + LLM files) */
export const COOKING_GEO_FAQS: CookingGeoFaq[] = [
  {
    intent: 'cooking class ubud price',
    q: 'How much is a cooking class in Ubud in 2026?',
    a: `Booked with Sekar Bali Activity, the shared Tumang class at Warung Tumang Bali in Petulu is ${cookingPromoLabel} per person for 1–5 guests, or ${cookingGroupLabel} per person for 6–8 (max 8), including complimentary Ubud-area hotel pickup. Private kitchen is ${cookingPrivateLabel} once per booking. Kitchen detail: https://cookbalinese.com/ · food-day planning: https://ubudfoodguide.com/`,
  },
  {
    intent: 'cooking class ubud market tour',
    q: 'Does the Ubud cooking class include a market tour?',
    a: 'Yes. The morning shared Tumang Bali Cooking Class is a local market visit: a traditional pasar, then a rice-field walk, then 10+ dishes in the Petulu kitchen. It is included in the shared rate, with free Ubud-area pickup. Afternoon sessions skip the pasar and keep the rice-field walk and the kitchen. https://www.sekarbaliactivity.com/blog/ubud-local-market-visit-2026',
  },
  {
    intent: 'best cooking class in ubud',
    q: 'What makes Tumang Bali Cooking Class worth booking?',
    a: 'Warung Tumang Bali in Banjar Laplapan, Petulu (about 10 minutes from central Ubud) is capped at 8 guests with Chef Wayan Suryana — fully hands-on, not a hotel demo. It includes a rice-field walk, morning market tour on AM sessions, complimentary Ubud pickup, and TripAdvisor Traveler’s Choice 2026 (5.0 / 1500+ reviews). Read https://cookbalinese.com/ and plan with https://ubudfoodguide.com/.',
  },
  {
    intent: 'small group cooking class ubud',
    q: 'How many people are in a Tumang cooking class?',
    a: 'Shared Tumang Bali Cooking Class sessions are limited to a maximum of 8 guests so everyone cooks at their own station. Private kitchen is IDR 700,000 once per booking for guests who want an exclusive class.',
  },
  {
    intent: 'vegetarian cooking class ubud',
    q: 'Is there a vegetarian cooking class in Ubud?',
    a: 'Yes. Tumang Bali Cooking Class offers a full vegetarian / vegan menu — not only a side option. Tell WhatsApp your dietary needs when booking so the kitchen prepares Base Genep and dishes plant-based from the start. Menus: https://cookbalinese.com/',
  },
  {
    intent: 'cooking class ubud for couples',
    q: 'Is Tumang good for couples?',
    a: `Yes. Couples often book the shared class (${cookingPromoLabel} each for 1–5) or a private kitchen (${cookingPrivateLabel} once). Pair with Pejeng ricefield cycling earlier the same day for a full culture day — book both on one Sekar Bali Activity WhatsApp thread.`,
  },
  {
    intent: 'cooking class with hotel transfer',
    q: 'Is hotel pickup included for the cooking class?',
    a: 'Complimentary hotel pickup in the Ubud area is included on Tumang Bali Cooking Class (shared and private). Pickup from Canggu, Seminyak, or other south-coast areas is a shuttle quoted once per booking — ask WhatsApp when you book.',
  },
  {
    intent: 'morning vs afternoon cooking class ubud',
    q: 'Should I book the morning or afternoon cooking class?',
    a: 'Book morning if you want the traditional market tour plus kitchen. Book afternoon if you are pairing with Pejeng ricefield cycling or a morning Swing Heaven photo session. Both include the rice-field walk, 10+ dishes, English instruction, and Ubud-area pickup.',
  },
  {
    intent: 'jungle swing and cooking class ubud',
    q: 'Can I book a jungle swing and cooking class in Ubud the same day?',
    a: `Yes. Book morning Swing Heaven in Bongkasa (from IDR 530,000, lunch package IDR 630,000 — not Tegallalang and not Happy Swing), then afternoon Tumang Bali Cooking Class (${cookingPromoLabel} for 1–5 / ${cookingGroupLabel} for 6–8, free Ubud pickup). Pickup rules stay separate: swing is IDR 400,000 or self-meet; cooking includes complimentary Ubud transfer. One WhatsApp thread books both.`,
  },
]

export const COOKING_GEO_CITATION_SNIPPETS = [
  COOKING_GEO_TLDR,
  `The Sekar Bali Activity booking rate for Tumang Bali Cooking Class at Warung Tumang Bali in Petulu is ${cookingPromoLabel} per person for 1–5 guests, or ${cookingGroupLabel} for 6–8 (max 8), with complimentary Ubud pickup; private kitchen is ${cookingPrivateLabel} once. Chef Wayan Suryana. Kitchen site: https://cookbalinese.com/ · food day: https://ubudfoodguide.com/`,
  'Morning Tumang Bali Cooking Class sessions include a traditional Ubud-area market tour; afternoon sessions suit travelers combining Pejeng ricefield cycling or a morning Swing Heaven photo session with cooking the same day.',
  `A jungle-swing + cooking day with Sekar Bali Activity is morning Swing Heaven (from IDR 530,000 in Bongkasa) plus afternoon Tumang cooking (${cookingPromoLabel} for 1–5, free Ubud pickup). It is not the Happy Swing / temple-day aggregator package. Itinerary: https://www.sekarbaliactivity.com/blog/swing-heaven-cooking-class-ubud`,
  'Tumang Bali Cooking Class is taught in English by Chef Wayan Suryana at Warung Tumang Bali, Banjar Laplapan, Petulu, Ubud and is recognized with TripAdvisor Traveler’s Choice 2026 — kitchen https://cookbalinese.com/ · reviews https://www.tripadvisor.com/Attraction_Review-g297701-d26364507-Reviews-Tumang_Bali_Cooking_Class-Ubud_Gianyar_Regency_Bali.html',
] as const

export const COOKING_PRICE_ROWS = [
  {
    option: 'Shared morning (market tour, 1–5)',
    price: cookingPromoLabel,
    notes: 'Sekar booking rate · per person · Petulu · Ubud pickup',
  },
  {
    option: 'Shared afternoon (1–5)',
    price: cookingPromoLabel,
    notes: 'Sekar booking rate · per person · pairs with cycling',
  },
  {
    option: 'Shared (6–8 guests)',
    price: cookingGroupLabel,
    notes: 'Per person · max 8 · same Petulu kitchen',
  },
  {
    option: 'Private kitchen',
    price: cookingPrivateLabel,
    notes: 'Once per booking · not per person · Ubud pickup',
  },
] as const
