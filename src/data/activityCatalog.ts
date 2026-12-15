/**
 * Discovery catalog for the homepage — travel & activities across moods,
 * not sports-only. Curated for Sekar Bali (local operator), distinct from
 * marketplace-style aggregators.
 */

import { FEATURED_COMBOS, getComboListPrice } from "@/lib/combos"
import { ATV_RAFTING_COMBO_ID, getAtvRaftingComboOffer } from "@/data/atvRaftingCombo"
import {
  COOKING_CLASS_SALES,
  getCyclingCookingCombo,
  getSwingCookingCombo,
} from "@/data/cultureSales"
import {
  TOURS,
  TOUR_CATEGORY_LABELS,
  type Tour,
  type TourCategoryId,
  getTopPickTours,
  getTourBySlug,
  getToursByCategory,
} from "@/data/tours"

export type DiscoveryCategory = {
  id: TourCategoryId
  label: string
  blurb: string
  href: string
}

export const DISCOVERY_CATEGORIES: DiscoveryCategory[] = [
  {
    id: "village",
    label: TOUR_CATEGORY_LABELS.village,
    blurb: "Pejeng ricefield cycling promo 550K (was 650K) · bird park, safari & Taro tickets · free Ubud pickup + lunch",
    href: "/#village",
  },
  {
    id: "food",
    label: TOUR_CATEGORY_LABELS.food,
    blurb: "Tumang cooking class promo IDR 450K / person · market tour & max 8 guests",
    href: "/#food",
  },
  {
    id: "adventure",
    label: TOUR_CATEGORY_LABELS.adventure,
    blurb: "Flagship ATV + Ayung rafting from 1.25M · Sedang ATV · UTV · tubing · swings · canyoning · dirt bike · private Batur jeep",
    href: "/#adventure",
  },
  {
    id: "day-tour",
    label: TOUR_CATEGORY_LABELS["day-tour"],
    blurb: "Private Ubud & temple days · Bali motorbike tour from IDR 450K per scooter",
    href: "/#day-tours",
  },
  {
    id: "culture",
    label: TOUR_CATEGORY_LABELS.culture,
    blurb: "Tirta Empul 780K · Griya Beji waterfall melukat from 300K · palm & healing · batik and silver classes",
    href: "/#culture",
  },
]

export type PackageCard = {
  id: string
  name: string
  tagline: string
  description: string
  duration: string
  priceFrom: number
  priceWas?: number
  href: string
  kind: "combo" | "culture" | "tour"
  image: string
  imageAlt: string
  /** Soft place line under the title (Traveloka-style secondary). */
  area: string
}

function packageImageFromSlug(
  slug: string,
  fallback: { url: string; alt: string },
): { image: string; imageAlt: string } {
  const tour = getTourBySlug(slug)
  if (tour?.heroImage) {
    return { image: tour.heroImage.url, imageAlt: tour.heroImage.alt }
  }
  return { image: fallback.url, imageAlt: fallback.alt }
}

export function getCatalogTopPicks(): Tour[] {
  const picks = getTopPickTours()
  const priority = [
    'atv-rafting-combo',
    'bali-atv-adventure',
    'whitewater-rafting',
    'batur-sunrise-jeep-tour',
    'balinese-cooking-class',
    'tirta-empu-purification',
    'ubud-ricefield-cycling-tour',
    'ubud-kecak-dance',
  ]
  const ranked = [...picks].sort((a, b) => {
    const ai = priority.indexOf(a.slug)
    const bi = priority.indexOf(b.slug)
    const aRank = ai === -1 ? priority.length + 1 : ai
    const bRank = bi === -1 ? priority.length + 1 : bi
    return aRank - bRank
  })
  if (ranked.length > 0) return ranked
  return TOURS.slice(0, 6)
}

export function getFeaturedPackages(): PackageCard[] {
  const culture = getCyclingCookingCombo()
  const swingCooking = getSwingCookingCombo()
  const cyclingCookingImage = packageImageFromSlug('ubud-ricefield-cycling-tour', {
    url: COOKING_CLASS_SALES.image,
    alt: COOKING_CLASS_SALES.imageAlt,
  })
  const swingCookingImage = packageImageFromSlug('swing-heaven-bali', {
    url: COOKING_CLASS_SALES.image,
    alt: COOKING_CLASS_SALES.imageAlt,
  })
  const cultureCard: PackageCard = {
    id: culture.id,
    name: culture.name,
    tagline: culture.tagline,
    description: culture.description,
    duration: culture.duration,
    priceFrom: culture.totalFromIdr,
    priceWas: culture.totalCompareAtIdr,
    href: '/book?activity=combo-cycling-cooking',
    kind: 'culture',
    image: cyclingCookingImage.image,
    imageAlt: cyclingCookingImage.imageAlt,
    area: 'Pejeng · Ubud',
  }
  const swingCookingCard: PackageCard = {
    id: swingCooking.id,
    name: swingCooking.name,
    tagline: swingCooking.tagline,
    description: swingCooking.description,
    duration: swingCooking.duration,
    priceFrom: swingCooking.totalFromIdr,
    href: '/book?activity=combo-swing-cooking',
    kind: 'culture',
    image: swingCookingImage.image,
    imageAlt: swingCookingImage.imageAlt,
    area: 'Bongkasa · Tumang',
  }

  const comboCards: PackageCard[] = FEATURED_COMBOS.filter(
    (combo) => combo.id !== ATV_RAFTING_COMBO_ID,
  )
    .slice(0, 2)
    .map((combo) => ({
      id: combo.id,
      name: combo.name,
      tagline: combo.tagline,
      description: combo.description,
      duration: combo.duration,
      priceFrom: getComboListPrice(combo),
      href: `/book?combo=${combo.id}`,
      kind: 'combo' as const,
      image: combo.image,
      imageAlt: `${combo.name} package near Ubud`,
      area: 'Sedang · Ubud',
    }))

  const dayTours = getToursByCategory('day-tour').map((tour) => ({
    id: tour.id,
    name: tour.title,
    tagline: TOUR_CATEGORY_LABELS[tour.category],
    description: tour.shortDescription,
    duration: tour.duration,
    priceFrom: tour.basePrice,
    href: `/tours/${tour.slug}`,
    kind: 'tour' as const,
    image: tour.heroImage.url,
    imageAlt: tour.heroImage.alt,
    area: tour.area || TOUR_CATEGORY_LABELS[tour.category],
  }))

  const cultureTours = getToursByCategory('culture').map((tour) => ({
    id: tour.id,
    name: tour.title,
    tagline: TOUR_CATEGORY_LABELS[tour.category],
    description: tour.shortDescription,
    duration: tour.duration,
    priceFrom: tour.basePrice,
    href: `/tours/${tour.slug}`,
    kind: 'tour' as const,
    image: tour.heroImage.url,
    imageAlt: tour.heroImage.alt,
    area: tour.area || TOUR_CATEGORY_LABELS[tour.category],
  }))

  const atvRafting = getAtvRaftingComboOffer()
  const atvFeatured = FEATURED_COMBOS.find((c) => c.id === ATV_RAFTING_COMBO_ID)
  const atvRaftingImage = packageImageFromSlug('atv-rafting-combo', {
    url: atvFeatured?.image ?? '/images/adventures/rafting.jpg',
    alt: 'ATV and Ayung rafting combo day near Ubud',
  })
  const atvRaftingCard: PackageCard = {
    id: atvRafting.id,
    name: atvRafting.name,
    tagline: atvRafting.tagline,
    description: atvRafting.description,
    duration: atvRafting.duration,
    priceFrom: atvRafting.listFromIdr,
    href: atvRafting.tourHref,
    kind: 'combo',
    image: atvRaftingImage.image,
    imageAlt: atvRaftingImage.imageAlt,
    area: 'Sedang · Ayung',
  }

  // Lead with ATV + rafting, then culture-day combos
  return [atvRaftingCard, cultureCard, swingCookingCard, ...cultureTours, ...comboCards, ...dayTours]
}

export function getCatalogSection(category: TourCategoryId): Tour[] {
  return getToursByCategory(category)
}

export const WHY_SEKAR = [
  {
    title: "ATV + rafting is the adventure day to book first",
    desc: "Sedang mud then Ayung Class II–III from IDR 1,250,000 at ticket floors, 10% mix at checkout. Culture days (cooking + cycling) stay next to it — one WhatsApp inbox.",
  },
  {
    title: "Clear IDR before you message",
    desc: "Tier pricing, inclusions, and pickup rules are shown up front. Compare the real total before you open WhatsApp.",
  },
  {
    title: "Local Pejeng team on the details",
    desc: "We help with schedule changes, hotel pickup, and provider coordination from our Ubud-area base — not a faceless marketplace inbox.",
  },
] as const

export const GUEST_STORIES = [
  {
    quote:
      "Afternoon cooking class after cycling made the perfect culture day. Clear Tumang pricing and fast WhatsApp replies.",
    name: "Chloe M.",
    source: "Guest review · Cycling + Tumang Cooking",
  },
  {
    quote:
      "Pejeng ricefield cycling felt quiet and real — lunch included, free Ubud pickup, and none of the Tegallalang crowds.",
    name: "James & Priya",
    source: "WhatsApp guest · Cycling",
  },
  {
    quote:
      "The ATV ride through the jungle was the best thing we did in Bali. Absolutely incredible guides and views.",
    name: "Sarah M.",
    source: "GetYourGuide · ATV Adventure",
  },
] as const
