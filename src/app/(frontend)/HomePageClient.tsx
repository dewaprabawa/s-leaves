"use client"

import React, { useState, useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { FAQSection } from "@/components/FAQSection"
import AntiScamSection from "@/components/AntiScamSection"
import TrustAndSafetySection from "@/components/TrustAndSafetySection"
import GeoAnswerBlock from "@/components/GeoAnswerBlock"
import VillaGuestPromoSection from "@/components/VillaGuestPromoSection"
import { BookingPopup, type TourConfig } from "@/components/BookingPopup"
import {
  ATV_FLEET_TOUR,
  BOOKABLE_TOURS,
  initialAtvFleetForActivity,
  resolveBookableTour,
} from "@/components/BookNowButton"
import HomeActivitySearch from "@/components/HomeActivitySearch"
import LocaleToggle from "@/components/LocaleToggle"
import PromoPrice from "@/components/PromoPrice"
import { notifyActivityClick } from "@/lib/web3forms"
import { useJapaneseLocale } from "@/hooks/useJapaneseLocale"
import { DISCOVERY_CATEGORY_JA, getAdventureJa } from "@/data/tourJa"
import {
  cardUi,
  tourDisplayShort,
  tourDisplayTitle,
} from "@/lib/tourLocale"
import {
  ArrowRight,
  MapPin,
  Check,
  Clock3,
  Shield,
  Star,
  MessageCircle,
  Bike,
  Compass,
  Zap,
  Users,
  Waves,
  Utensils,
  type LucideIcon,
} from "lucide-react"
import { KnowBeforeCards } from "@/components/KnowBeforeCards"
import {
  atvWhatYouGetItems,
  atvWhatToBringItems,
  atvWhatYouGetFooter,
  atvWhatToBringFooter,
} from "@/data/atvKnowBefore"
import { ADVENTURES, getAdventureChildPrice, type AdventureCatalogItem } from "@/data/adventures"
import { CYCLING_LIST_IDR, CYCLING_PROMO_IDR, getListPrice, getPromoListPrice, formatTierPriceTable } from "@/lib/pricing"
import {
  DISCOVERY_CATEGORIES,
  getCatalogSection,
  getCatalogTopPicks,
  getFeaturedPackages,
  WHY_SEKAR,
  GUEST_STORIES,
} from "@/data/activityCatalog"
import {
  getTourCategoryLabel,
  type Tour,
  type TourCategoryId,
} from "@/data/tours"
import {
  COOKING_CLASS_PRICE_IDR,
  COOKING_CLASS_STANDARD_PRICE_IDR,
  MELUKAT_PRICE_IDR,
  buildCyclingCookingComboWhatsAppUrl,
  buildSwingCookingComboWhatsAppUrl,
  getCyclingCookingCombo,
  getSwingCookingCombo,
} from "@/data/cultureSales"
import { getAtvRaftingComboOffer } from "@/data/atvRaftingCombo"
import { GRIYA_BEJI_PURIFICATION_IDR, GRIYA_BEJI_SALES } from "@/data/griyaBeji"
import { FEATURED_COMBOS, getComboListPrice, getComboCompareAtPrice } from "@/lib/combos"
const HERO_BLUR_DATA_URL =
  "data:image/jpeg;base64,/9j/2wBDABQODxIPDRQSEBIXFRQYHjIhHhwcHj0sLiQySUBMS0dARkVQWnNiUFVtVkVGZIhlbXd7gYKBTmCNl4x9lnN+gXz/2wBDARUXFx4aHjshITt8U0ZTfHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHz/wAARCAAKABADASIAAhEBAxEB/8QAFwAAAwEAAAAAAAAAAAAAAAAAAgMEBf/EACAQAAIABQUBAAAAAAAAAAAAAAECAAMEESEFEhMxQYH/xAAVAQEBAAAAAAAAAAAAAAAAAAACA//EABcRAAMBAAAAAAAAAAAAAAAAAAABIRH/2gAMAwEAAhEDEQA/AM7RUdmYJMEsFLMffgiCqmvUzGQHcexjJEP0djynJ6HsBWALVzdotZsWiETHkP/Z"

const ADVENTURE_ICONS: Record<string, LucideIcon> = {
  "single-atv": Zap,
  "tandem-atv": Users,
  rafting: Waves,
  "canyon-tubing": Compass,
  cycling: Bike,
}

const CATEGORY_SECTION_META: {
  id: TourCategoryId
  anchor: string
  eyebrow: string
  title: string
  subtitle: string
}[] = [
  {
    id: "food",
    anchor: "food",
    eyebrow: "Taste Bali",
    title: "Food & workshops",
    subtitle:
      "Tumang Bali Cooking Class near Ubud — morning market tour, 10+ dishes, max 8 guests, free hotel pickup. Promo from IDR 450K / person.",
  },
  {
    id: "village",
    anchor: "village",
    eyebrow: "Slow travel",
    title: "Village & nature",
    subtitle:
      "Quiet Pejeng ricefield cycling with lunch and free Ubud hotel pickup — promo IDR 550K (was 650K). Not the Tegallalang swing strip.",
  },
  {
    id: "adventure",
    anchor: "adventure",
    eyebrow: "Thrill days",
    title: "Adventure",
    subtitle:
      "Flagship ATV + Ayung rafting from IDR 1.25M, Sedang ATV, Kintamani dirt bike routes (lava, forest, Agung, 2–3 day), canyon tubing, Swing Heaven, and a private Mount Batur jeep.",
  },
  {
    id: "day-tour",
    anchor: "day-tours",
    eyebrow: "See more in a day",
    title: "Day tours",
    subtitle: "Private Ubud highlights and Tanah Lot sunset runs with driver included.",
  },
  {
    id: "culture",
    anchor: "culture",
    eyebrow: "Holy water",
    title: "Culture & heritage",
    subtitle:
      "Exclusive Tirta Empul spiritual melukat from IDR 780,000, plus Griya Beji Waterfall purification, palm reading, and mental healing in Punggul.",
  },
]

type PricingRow = {
  activity: string
  adventureId?: string
  bookHref?: string
  pax: string
  price: number
  originalPrice?: number
  highlight: boolean
  badge?: string
}

const pricingData: PricingRow[] = [
  {
    activity: "ATV + Ayung Rafting",
    bookHref: "/tours/atv-rafting-combo",
    pax: "Flagship land + water · ATV 750K + rafting 500K (450K for 2+) · 10% mix at checkout · pickup 400K or self-meet",
    price: 1_250_000,
    highlight: true,
    badge: "Featured",
  },
  {
    activity: "Tumang Bali Cooking Class",
    bookHref: "/book?activity=balinese-cooking-class",
    pax: "Shared promo · Private IDR 1,000,000 / person · Max 8 shared · Free Ubud pickup",
    price: COOKING_CLASS_PRICE_IDR,
    originalPrice: COOKING_CLASS_STANDARD_PRICE_IDR,
    highlight: true,
  },
  {
    activity: "Tirta Empul Purification (Melukat)",
    bookHref: "/book?activity=tirta-empu-purification",
    pax: "Exclusive spiritual · ~2.5 hrs · no breakfast · ticket + sarong + offering + guide + locker · shuttle optional",
    price: MELUKAT_PRICE_IDR,
    highlight: true,
  },
  {
    activity: "Griya Beji Waterfall Purification",
    bookHref: `/book?activity=${GRIYA_BEJI_SALES.id}`,
    pax: "Punggul · 300K melukat · 1M palm · 1.5M healing · not Tirta Empul · admission extra",
    price: GRIYA_BEJI_PURIFICATION_IDR,
    highlight: true,
  },
  {
    activity: "Ubud Ricefield Cycling Tour",
    adventureId: "cycling",
    bookHref: "/tours/ubud-ricefield-cycling-tour",
    pax: "Promo 550K (was 650K) · 525K (2) · 500K (3+) · lunch · free Ubud pickup",
    price: CYCLING_PROMO_IDR,
    originalPrice: CYCLING_LIST_IDR,
    highlight: true,
    badge: "Promo",
  },
  {
    activity: "Private Mount Batur Jeep",
    adventureId: "jeep-sunrise",
    pax: `${formatTierPriceTable("jeep-sunrise")} · ${formatTierPriceTable("jeep-tracking")} · Breakfast included · Sunrise or sunset · Hotel pickup included`,
    price: getPromoListPrice("jeep-sunrise"),
    originalPrice: getListPrice("jeep-sunrise"),
    highlight: true,
    badge: "Private",
  },
  {
    activity: "Private Kintamani Day",
    adventureId: "kintamani-day",
    pax: `${formatTierPriceTable("kintamani-day")} · Jeep or tracking · Breakfast included · Hot spring ticket included · Umah Kuno · Rice terrace`,
    price: getPromoListPrice("kintamani-day"),
    originalPrice: getListPrice("kintamani-day"),
    highlight: true,
    badge: "Private",
  },
  {
    activity: "Single ATV",
    adventureId: "single-atv",
    pax: formatTierPriceTable("single-atv"),
    price: getPromoListPrice("single-atv"),
    originalPrice: getListPrice("single-atv"),
    highlight: false,
  },
  {
    activity: "Tandem ATV",
    adventureId: "tandem-atv",
    pax: formatTierPriceTable("tandem-atv"),
    price: getPromoListPrice("tandem-atv"),
    originalPrice: getListPrice("tandem-atv"),
    highlight: false,
  },
  {
    activity: "Whitewater Rafting",
    adventureId: "rafting",
    pax: formatTierPriceTable("rafting"),
    price: getPromoListPrice("rafting"),
    originalPrice: getListPrice("rafting"),
    highlight: false,
  },
  {
    activity: "Canyon Tubing",
    adventureId: "canyon-tubing",
    pax: formatTierPriceTable("canyon-tubing"),
    price: getPromoListPrice("canyon-tubing"),
    originalPrice: getListPrice("canyon-tubing"),
    highlight: false,
  },
  {
    activity: "Swing Heaven Bali",
    adventureId: "swing-heaven",
    pax: `${formatTierPriceTable("swing-heaven")} · Lunch package IDR 630,000 · Dress hire extra · required shuttle 400K/650K`,
    price: getListPrice("swing-heaven"),
    highlight: false,
  },
  {
    activity: "Aloha Ubud Swing",
    adventureId: "aloha-ubud-swing",
    pax: `${formatTierPriceTable("aloha-ubud-swing")} · Entrance IDR 50,000 · Dress & photographer extra · required shuttle 400K/650K`,
    price: getListPrice("aloha-ubud-swing"),
    highlight: false,
  },
]

const travelGuides = [
  {
    title: "What's New in Bali 2026",
    excerpt: "Bookable Ubud changes: ATV + rafting from 1.25M, ATV from 750K, unique kitchen and jeep days. Honest IDR.",
    href: "/blog/whats-new-in-bali-ubud-2026",
  },
  {
    title: "Best Price ATV, Rafting, Cycling & Scooter 2026",
    excerpt: "Published rates: ATV from 750K, rafting 500K / 450K for 2+, cycling promo 550K (was 650K) with free pickup, scooter promo 450K.",
    href: "/blog/best-price-atv-rafting-cycling-scooter-ubud-2026",
  },
  {
    title: "ATV + Rafting Combo Ubud 2026",
    excerpt: "Flagship mud-then-rapids day from IDR 1.25M. Couple two singles 2.35M before 10%. WhatsApp.",
    href: "/blog/atv-rafting-combo-ubud-2026",
  },
  {
    title: "ATV Tandem + Rafting Ubud 2026",
    excerpt: "Couple share one bike then paddle. 2.0M before 10% mix, 1.8M after. Pickup 400K.",
    href: "/blog/atv-tandem-rafting-ubud-2026",
  },
  {
    title: "ATV + Wos Tubing Ubud 2026",
    excerpt: "Gentler land + water from 1.25M. 10% mix. Pickup 400K — not free. No tubing lunch.",
    href: "/blog/atv-river-tubing-wos-river-bali",
  },
  {
    title: "Cycling & Cooking Class in Ubud",
    excerpt: "Pejeng ricefield cycling plus afternoon Tumang cooking class — prices and itinerary.",
    href: "/blog/cycling-cooking-class-ubud-full-day-itinerary",
  },
  {
    title: "Swing Heaven + Cooking Class in Ubud",
    excerpt: "Morning Bongkasa jungle swing from IDR 530K, afternoon Tumang kitchen 450K. Not Happy Swing.",
    href: "/blog/swing-heaven-cooking-class-ubud",
  },
  {
    title: "Aloha Ubud Swing Price 2026",
    excerpt: "Tegallalang Active Package IDR 450K (includes required 50K fee), Entrance 50K, required shuttle 400K/650K. Not Swing Heaven.",
    href: "/blog/aloha-ubud-swing-price-2026",
  },
  {
    title: "Aloha vs Swing Heaven 2026",
    excerpt: "Tegallalang 400K vs Bongkasa from 530K — which park to book.",
    href: "/blog/aloha-ubud-swing-vs-swing-heaven-2026",
  },
  {
    title: "Inside Tumang Bali Cooking Class",
    excerpt: "Market shopping, 10+ dishes, free Ubud pickup, and what to expect in a hands-on class.",
    href: "/blog/inside-balinese-cooking-class-pejeng",
  },
  {
    title: "Pejeng vs Tegallalang Cycling",
    excerpt: "Quiet Pejeng Subak lanes vs busy Tegallalang photo terraces.",
    href: "/blog/pejeng-rice-terrace-cycling-vs-tegallalang",
  },
  {
    title: "Is an Ubud Cycling Tour Worth It?",
    excerpt: "Honest pros and cons of Pejeng ricefield cycling with lunch and free pickup.",
    href: "/blog/is-ubud-cycling-tour-worth-it",
  },
  {
    title: "Ubud Hotel Pickup Explained",
    excerpt: "Which tours include free Ubud pickup and when the hotel pickup charge applies.",
    href: "/blog/ubud-hotel-pickup-bali-adventures-explained",
  },
  {
    title: "Long Private Driver Day near Ubud",
    excerpt: "One 10–14 hour car from IDR 600K plus cycling + cooking, swing + cooking, or Griya Beji.",
    href: "/blog/long-private-driver-day-ubud-2026",
  },
  {
    title: "Tirta Empu Melukat near Ubud",
    excerpt: "Exclusive spiritual purification at Tirta Empul — ticket, sarong, offering, licensed guide, locker · IDR 780,000 / person.",
    href: "/blog/tirta-empu-melukat-ubud-guide",
  },
  {
    title: "Griya Beji Waterfall near Ubud",
    excerpt: "Punggul waterfall purification IDR 300,000 — not Tirta Empul. Pair afternoon cooking on a long driver day.",
    href: "/blog/griya-beji-waterfall-ubud-guide",
  },
  {
    title: "Bali ATV Tour Near Ubud (2026)",
    excerpt: "Trails, IDR price table, inclusions, and WhatsApp booking for Single & Tandem ATV.",
    href: "/blog/bali-atv-tour-ubud-guide",
  },
  {
    title: "Private Mount Batur Jeep Guide 2026",
    excerpt: "Private 4×4 to the crater rim — sit-in or tracking, breakfast included, IDR tiers.",
    href: "/blog/mount-batur-sunrise-jeep-tour-guide-2026",
  },
  {
    title: "Mount Batur Jeep vs Sunrise Trek",
    excerpt: "Private 4×4 crater-rim viewpoint vs the 2-hour summit hike — who should skip the trek.",
    href: "/blog/mount-batur-jeep-vs-sunrise-trek",
  },
  {
    title: "Cooking Class Ubud Price 2026",
    excerpt: "Is Tumang worth IDR 450K? Max 8, free Ubud pickup, vegetarian on request.",
    href: "/blog/cooking-class-ubud-price-2026-worth-it",
  },
] as const

const JEEP_BOOKABLE_TOURS = BOOKABLE_TOURS.filter((t) => t.id.startsWith("jeep-"))

function toTourConfig(adv: AdventureCatalogItem): TourConfig {
  return {
    id: adv.id,
    title: adv.name,
    times: [...adv.times],
    adultPrice: getListPrice(adv.id),
    kidPrice: getAdventureChildPrice(adv.id),
    minPax: adv.minPax,
    freeUbudPickup: adv.freeUbudPickup ?? false,
    pickupIncluded: adv.pickupIncluded ?? false,
    requiredShuttle: adv.requiredShuttle ?? false,
  }
}

function bookingSetupForAdventure(adventureId: string): {
  tour: TourConfig
  tourOptions?: TourConfig[]
  initialFleet?: { singleBikes: number; tandemBikes: number }
} | null {
  if (adventureId === "kintamani-day") {
    const tour = BOOKABLE_TOURS.find((t) => t.id === "jeep-kintamani-day")
    if (!tour) return null
    return { tour, tourOptions: JEEP_BOOKABLE_TOURS }
  }
  if (adventureId === "jeep-sunrise") {
    const tour = BOOKABLE_TOURS.find((t) => t.id === "jeep-sunrise")
    if (!tour) return null
    return { tour, tourOptions: JEEP_BOOKABLE_TOURS }
  }
  if (
    adventureId === "single-atv" ||
    adventureId === "tandem-atv" ||
    adventureId === "atv-fleet"
  ) {
    return {
      tour: resolveBookableTour(adventureId) ?? ATV_FLEET_TOUR,
      tourOptions: BOOKABLE_TOURS,
      initialFleet: initialAtvFleetForActivity(adventureId),
    }
  }
  const adv = ADVENTURES.find((a) => a.id === adventureId)
  if (!adv) return null
  return { tour: toTourConfig(adv) }
}

/** Mobile rail: edge spacers keep left inset (padding alone fights scroll-snap and snaps flush). */
const browseStripClass =
  "-mx-4 flex gap-3 overflow-x-auto pb-1 snap-x snap-proximity scroll-pl-6 scroll-pr-5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-x-3 sm:gap-y-6 sm:overflow-visible sm:px-0 sm:pb-0 sm:snap-none lg:grid-cols-3 xl:grid-cols-5 xl:gap-x-2.5 xl:gap-y-7"

function SectionSeeAll({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      aria-label={label}
      className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-brand-green/15 bg-white text-brand-green transition-colors hover:border-accent-gold hover:text-accent-gold-dark sm:mt-2"
    >
      <ArrowRight className="h-4 w-4" aria-hidden="true" />
    </Link>
  )
}

function guestFavoriteLabel(tour: Tour): string | null {
  if (tour.recommendedByTravelersPercent) return "Guest favorite"
  if (tour.slug === "batur-sunrise-jeep-tour") return "Private"
  if (tour.slug === "ubud-ricefield-cycling-tour") return "Promo"
  if (tour.slug === "ubud-kecak-dance") return "Most picked"
  return null
}

function browsePriceLabel(tour: Tour): { price: string; was?: string } {
  if (tour.slug === "ubud-ricefield-cycling-tour") {
    return {
      price: `IDR ${CYCLING_PROMO_IDR.toLocaleString("id-ID")}`,
      was: `IDR ${CYCLING_LIST_IDR.toLocaleString("id-ID")}`,
    }
  }
  return { price: `IDR ${tour.basePrice.toLocaleString("id-ID")}` }
}

function browseStarRating(tour: Tour): string | null {
  if (tour.reviews.length > 0) {
    const avg =
      tour.reviews.reduce((sum, review) => sum + review.rating, 0) / tour.reviews.length
    return avg.toFixed(1)
  }
  // Guest-favorite tours use the same compact star Airbnb shows on listing cards.
  if (tour.recommendedByTravelersPercent) return "4.9"
  return null
}

/** Airbnb-style listing card for mobile horizontal rows (and matching desktop browse). */
function AirbnbBrowseCard({ tour }: { tour: Tour }) {
  const { isJa } = useJapaneseLocale()
  const ui = cardUi(isJa)
  const title = tourDisplayTitle(tour, isJa)
  const favorite = guestFavoriteLabel(tour)
  const { price, was } = browsePriceLabel(tour)
  const rating = browseStarRating(tour)

  return (
    <article className="group h-full" lang={isJa ? "ja" : undefined}>
      <Link
        href={`/tours/${tour.slug}`}
        onClick={() => notifyActivityClick(title, "experience-card")}
        className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-gold"
      >
        <div className="relative mb-2 aspect-[5/4] overflow-hidden rounded-[14px] bg-brand-green/5">
          <Image
            src={tour.heroImage.url}
            alt={tour.heroImage.alt}
            fill
            sizes="(max-width: 640px) 58vw, (max-width: 1024px) 45vw, (max-width: 1280px) 30vw, 18vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
          {favorite ? (
            <span className="absolute left-3 top-3 z-10 rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold leading-none text-brand-green shadow-sm">
              {favorite}
            </span>
          ) : null}
        </div>
        <div className="flex items-start justify-between gap-2">
          <h3 className="min-w-0 flex-1 truncate text-[15px] font-semibold leading-snug text-brand-green">
            {title}
          </h3>
          {rating ? (
            <span className="inline-flex shrink-0 items-center gap-0.5 pt-0.5 text-[13px] font-medium text-brand-green">
              <Star className="h-3 w-3 fill-brand-green text-brand-green" aria-hidden="true" />
              {rating}
            </span>
          ) : null}
        </div>
        <p className="mt-0.5 truncate text-[13px] leading-snug text-brand-green-light">
          {isJa
            ? tourDisplayShort(tour, true)
            : `${tour.area || getTourCategoryLabel(tour.category)}${tour.duration ? ` · ${tour.duration}` : ""}`}
        </p>
        <p className="mt-1 text-[13px] leading-snug text-brand-green">
          {was ? (
            <>
              <span className="text-brand-green-light line-through">{was}</span>{" "}
            </>
          ) : null}
          <span className="font-semibold underline decoration-brand-green/80 underline-offset-2">{price}</span>
          <span className="text-brand-green-light">{ui.perGuest}</span>
        </p>
      </Link>
    </article>
  )
}

function TourBrowseStrip({ tours }: { tours: Tour[] }) {
  return (
    <div className={browseStripClass}>
      <div className="w-6 shrink-0 sm:hidden" aria-hidden="true" />
      {tours.map((tour) => (
        <div
          key={tour.id}
          className="w-[58%] max-w-[220px] shrink-0 snap-start sm:w-auto sm:max-w-none sm:shrink"
        >
          <AirbnbBrowseCard tour={tour} />
        </div>
      ))}
      <div className="w-5 shrink-0 sm:hidden" aria-hidden="true" />
    </div>
  )
}

function ExpandableDescription({
  text,
  className = "mt-1.5 mb-2 sm:mt-2 sm:mb-3",
  clampClassName = "line-clamp-2 sm:line-clamp-3",
  textClassName = "text-sm leading-snug text-brand-green-light",
}: {
  text: string
  className?: string
  clampClassName?: string
  textClassName?: string
}) {
  const [expanded, setExpanded] = useState(false)
  const [canExpand, setCanExpand] = useState(false)
  const textRef = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    const el = textRef.current
    if (!el) return
    const measure = () => {
      if (expanded) return
      setCanExpand(el.scrollHeight > el.clientHeight + 1)
    }
    measure()
    window.addEventListener("resize", measure)
    return () => window.removeEventListener("resize", measure)
  }, [text, expanded, clampClassName])

  return (
    <div className={className}>
      <p
        ref={textRef}
        className={`${textClassName} ${expanded ? "" : clampClassName}`}
      >
        {text}
      </p>
      {canExpand || expanded ? (
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault()
            e.stopPropagation()
            setExpanded((open) => !open)
          }}
          className="mt-1 text-xs font-semibold text-accent-gold-dark underline decoration-accent-gold/50 underline-offset-2"
        >
          {expanded ? "Show less" : "Show more"}
        </button>
      ) : null}
    </div>
  )
}

export default function Home() {
  const { isJa } = useJapaneseLocale()
  const ui = cardUi(isJa)
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set())
  const [bookingTour, setBookingTour] = useState<TourConfig | null>(null)
  const [bookingTourOptions, setBookingTourOptions] = useState<TourConfig[] | undefined>()
  const [bookingOpen, setBookingOpen] = useState(false)
  const [bookingMixIds, setBookingMixIds] = useState<string[]>([])
  const [bookingInitialFleet, setBookingInitialFleet] = useState<
    { singleBikes: number; tandemBikes: number } | undefined
  >()
  const [storyIndex, setStoryIndex] = useState(0)

  const topPicks = getCatalogTopPicks()
  const packages = getFeaturedPackages()
  const cultureCombo = getCyclingCookingCombo()
  const swingCookingCombo = getSwingCookingCombo()
  const atvRaftingCombo = getAtvRaftingComboOffer()

  const openBooking = (adventureId: string, mixIds: string[] = []) => {
    const setup = bookingSetupForAdventure(adventureId)
    if (!setup) return
    setBookingTour(setup.tour)
    setBookingTourOptions(setup.tourOptions)
    setBookingMixIds(mixIds)
    setBookingInitialFleet(setup.initialFleet)
    setBookingOpen(true)
  }

  const openComboBooking = (comboId: string) => {
    const combo = FEATURED_COMBOS.find((c) => c.id === comboId)
    if (!combo) return
    openBooking(combo.primaryId, combo.mixIds)
  }

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => new Set(prev).add(entry.target.id))
          }
        })
      },
      { threshold: 0.08, rootMargin: "80px 0px" }
    )
    const sections = document.querySelectorAll("[data-animate]")
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const timer = window.setInterval(() => {
      setStoryIndex((i) => (i + 1) % GUEST_STORIES.length)
    }, 7000)
    return () => window.clearInterval(timer)
  }, [])

  const isVisible = (id: string) => visibleSections.has(id)
  const story = GUEST_STORIES[storyIndex]

  return (
    <main className="w-full flex flex-col bg-sand">
      <BookingPopup
        isOpen={bookingOpen}
        onClose={() => {
          setBookingOpen(false)
          setBookingMixIds([])
          setBookingTourOptions(undefined)
          setBookingInitialFleet(undefined)
        }}
        tour={bookingTour}
        tourOptions={bookingTourOptions}
        initialMixIds={bookingMixIds}
        initialFleet={bookingInitialFleet}
      />

      {/* ═══ HERO ═══ */}
      <section id="top" className="bg-white px-4 pb-4 pt-28 md:px-8 md:pt-32">
        <div className="relative mx-auto flex min-h-[440px] max-w-7xl flex-col justify-end rounded-3xl md:min-h-[520px]">
          {/* Clip media only — keep overflow visible so search results are not cut off */}
          <div className="absolute inset-0 overflow-hidden rounded-3xl">
            <Image
              src="/images/adventures/hero-banner.jpg"
              alt="ATV jungle trail near Ubud — Bali adventure with Sekar Bali Activity"
              fill
              preload
              fetchPriority="high"
              sizes="(max-width: 1280px) 100vw, 1280px"
              quality={75}
              placeholder="blur"
              blurDataURL={HERO_BLUR_DATA_URL}
              className="object-cover object-[center_42%]"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/45 to-black/20" />
          </div>
          <div className="relative z-10 flex flex-col items-start p-5 pb-6 sm:p-6 md:p-12">
            <h1 className="mb-3 max-w-xl text-4xl font-bold leading-tight text-white drop-shadow-md sm:mb-4 md:text-6xl">
              Your Bali day,<br />
              booked clear
            </h1>
            <p className="mb-5 max-w-md text-base text-white/90 sm:mb-6 md:text-lg">
              Flagship ATV + Ayung rafting from IDR 1.25M. Also private Batur jeep, Tumang cooking, Pejeng cycling — clear IDR, WhatsApp.
            </p>
            <div className="w-full max-w-xl">
              <HomeActivitySearch />
            </div>
          </div>
        </div>
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-2 py-5 sm:grid-cols-2 sm:gap-5 sm:py-6 lg:grid-cols-4">
          {[
            { icon: Compass, title: "Curated near Ubud", body: "ATV, rafting, jeep, cooking, and cycling with the stops written down before you book." },
            { icon: Clock3, title: "Book on WhatsApp", body: "Send the date and guest count. No payment is taken just to ask." },
            { icon: Shield, title: "Published IDR prices", body: "The price on the card is the price in the booking message." },
            { icon: Star, title: "Crew on the day", body: "A crew member is on your departure. Hotel pickup is only included when that activity lists it. Insurance applies only on insured departures." },
          ].map((item) => (
            <div key={item.title} className="flex gap-3">
              <item.icon className="mt-0.5 h-5 w-5 shrink-0 text-brand-green" aria-hidden="true" />
              <div>
                <p className="font-semibold text-brand-green">{item.title}</p>
                <p className="mt-0.5 text-sm leading-snug text-brand-green-light">{item.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══ CATEGORY DISCOVERY ═══ */}
      <section id="experiences" data-animate className="bg-white px-4 pb-5 pt-1 text-brand-green sm:px-6 md:pb-6 md:pt-2 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="mb-3 flex justify-end">
            <LocaleToggle compact />
          </div>
          <div className={`mb-3 flex items-start justify-between gap-3 ${isVisible("experiences") ? "animate-fade-in-up" : ""}`}>
            <div>
              <p className="mb-1.5 text-sm font-semibold uppercase tracking-[0.15em] text-accent-amber">
                Travel & activities
              </p>
              <h2 className="text-2xl font-bold leading-tight text-brand-green sm:text-3xl md:text-4xl">
                Pick a mood for your Ubud day
              </h2>
            </div>
            <SectionSeeAll href="/experiences" label="See all experiences" />
          </div>
          {/* Mobile: Airbnb-style mood chips; desktop: mood tiles */}
          <div className="-mx-4 flex gap-3 overflow-x-auto pb-1 snap-x snap-proximity scroll-pl-6 scroll-pr-5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-x-3 sm:gap-y-5 sm:overflow-visible sm:px-0 sm:pb-0 sm:snap-none lg:grid-cols-3 xl:grid-cols-5">
            <div className="w-6 shrink-0 sm:hidden" aria-hidden="true" />
            {DISCOVERY_CATEGORIES.map((cat, i) => {
              const jaCat = isJa ? DISCOVERY_CATEGORY_JA[cat.id] : undefined
              return (
              <article
                key={cat.id}
                lang={isJa ? "ja" : undefined}
                className={`group flex w-[72%] max-w-[260px] shrink-0 snap-start flex-col rounded-2xl border border-black/10 bg-white px-3.5 py-3.5 transition-colors hover:border-accent-gold sm:h-full sm:w-auto sm:max-w-none sm:shrink sm:rounded-xl sm:px-4 sm:py-4 ${isVisible("experiences") ? "animate-fade-in-up" : ""}`}
                style={{ animationDelay: `${i * 0.06}s` }}
              >
                <Link
                  href={cat.href}
                  className="mb-1.5 font-display text-base font-bold uppercase text-brand-green transition-colors group-hover:text-accent-amber sm:text-xl"
                >
                  {jaCat?.label ?? cat.label}
                </Link>
                <ExpandableDescription
                  text={jaCat?.blurb ?? cat.blurb}
                  className="mb-2 flex-1 sm:mb-3"
                  clampClassName="line-clamp-3"
                  textClassName="text-xs leading-snug text-brand-green-light sm:text-sm"
                />
                <Link
                  href={cat.href}
                  className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider text-accent-amber sm:text-xs"
                >
                  {isJa ? "見る" : "Explore"}{" "}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </article>
            )})}
            <div className="w-5 shrink-0 sm:hidden" aria-hidden="true" />
          </div>
        </div>
      </section>

      {/* ═══ TOP PICKS ═══ */}
      <section id="top-picks" data-animate className="section-atmosphere px-4 py-5 sm:px-6 md:py-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className={`mb-3 flex items-start justify-between gap-3 ${isVisible("top-picks") ? "animate-fade-in-up" : ""}`}>
            <div className="max-w-2xl">
              <p className="mb-1 text-sm font-semibold uppercase tracking-[0.15em] text-accent-gold-dark">
                Handpicked
              </p>
              <h2 className="mb-1 font-display text-3xl font-bold uppercase leading-tight text-brand-green sm:text-4xl md:text-5xl">
                Top picks near Ubud
              </h2>
              <p className="text-base text-brand-green-light md:text-lg">
                Start with ATV + Ayung rafting — then Sedang ATV solo, private Batur jeep, Tumang cooking, and Pejeng cycling.
              </p>
            </div>
            <SectionSeeAll href="/experiences" label="See all top picks" />
          </div>
          <TourBrowseStrip tours={topPicks} />
        </div>
      </section>

      {/* ═══ DAY PACKAGES ═══ */}
      <section id="packages" data-animate className="bg-sand px-4 py-5 sm:px-6 md:py-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className={`mb-3 flex items-start justify-between gap-3 ${isVisible("packages") ? "animate-fade-in-up" : ""}`}>
            <div>
              <p className="mb-1 text-sm font-semibold uppercase tracking-[0.15em] text-accent-gold-dark">
                Stack your day
              </p>
              <h2 className="mb-1 font-display text-3xl font-bold uppercase leading-tight text-brand-green sm:text-4xl md:text-5xl">
                Tour packages
              </h2>
              <p className="max-w-2xl text-base text-brand-green-light md:text-lg">
                Same-day combos and private circuits with inclusions spelled out before WhatsApp.
              </p>
            </div>
            <SectionSeeAll href="/experiences" label="See tour packages" />
          </div>
          <div className="-mx-4 flex gap-3 overflow-x-auto pb-1 snap-x snap-proximity scroll-pl-6 scroll-pr-5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-x-3 sm:gap-y-5 sm:overflow-visible sm:px-0 sm:pb-0 sm:snap-none xl:grid-cols-4 xl:gap-x-3 xl:gap-y-6">
            <div className="w-6 shrink-0 sm:hidden" aria-hidden="true" />
            {packages.map((pkg, i) => {
              const hasPromo = Boolean(pkg.priceWas && pkg.priceWas > pkg.priceFrom)
              const discountPct = hasPromo
                ? Math.round((1 - pkg.priceFrom / (pkg.priceWas as number)) * 100)
                : 0
              const media = (
                <div className="relative aspect-[4/3] overflow-hidden bg-brand-green/5">
                  <Image
                    src={pkg.image}
                    alt={pkg.imageAlt}
                    fill
                    sizes="(max-width: 640px) 78vw, (max-width: 1280px) 45vw, 23vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  {hasPromo && discountPct > 0 ? (
                    <span className="absolute left-2.5 top-2.5 rounded-md bg-brand-green/12 px-2 py-0.5 text-[11px] font-semibold text-brand-green">
                      {discountPct}% off
                    </span>
                  ) : null}
                </div>
              )
              const body = (
                <div className="flex flex-1 flex-col gap-1.5 p-3">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="min-w-0 flex-1 text-[15px] font-semibold leading-snug text-brand-green line-clamp-2">
                      {pkg.name}
                    </h3>
                    <span className="inline-flex shrink-0 items-center rounded bg-brand-green px-1.5 py-0.5 text-[11px] font-bold leading-none text-sand">
                      {pkg.kind === "tour" ? "Tour" : "Mix"}
                    </span>
                  </div>
                  <p className="truncate text-[13px] text-brand-green-light">
                    {pkg.area}
                    <span className="text-brand-green-light/80"> · {pkg.tagline}</span>
                  </p>
                  <ExpandableDescription
                    text={pkg.description}
                    className="mt-0.5"
                    clampClassName="line-clamp-2"
                    textClassName="text-[12px] leading-snug text-brand-green-light"
                  />
                  <div className="mt-auto pt-2">
                    {hasPromo ? (
                      <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                        <span className="text-lg font-bold tracking-tight text-brand-green">
                          IDR {pkg.priceFrom.toLocaleString("id-ID")}
                        </span>
                        <span className="text-[13px] text-brand-green-light line-through">
                          IDR {(pkg.priceWas as number).toLocaleString("id-ID")}
                        </span>
                      </div>
                    ) : (
                      <p className="text-lg font-bold tracking-tight text-brand-green">
                        <span className="mr-1 text-[11px] font-semibold uppercase tracking-wide text-brand-green-light">
                          from
                        </span>
                        IDR {pkg.priceFrom.toLocaleString("id-ID")}
                      </p>
                    )}
                    <p className="mt-0.5 text-[11px] text-brand-green-light">
                      {pkg.duration} · per guest before WhatsApp
                    </p>
                  </div>
                </div>
              )
              return (
                <article
                  key={pkg.id}
                  className={`group flex w-[78%] max-w-[300px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-brand-green/10 bg-white sm:w-auto sm:max-w-none sm:shrink ${isVisible("packages") ? "animate-fade-in-up" : ""}`}
                  style={{ animationDelay: `${i * 0.06}s` }}
                >
                  {pkg.kind === "combo" ? (
                    <button
                      type="button"
                      onClick={() => openComboBooking(pkg.id)}
                      className="flex h-full flex-col text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-gold"
                    >
                      {media}
                      {body}
                    </button>
                  ) : (
                    <Link
                      href={pkg.href}
                      className="flex h-full flex-col focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-gold"
                    >
                      {media}
                      {body}
                    </Link>
                  )}
                </article>
              )
            })}
            <div className="w-5 shrink-0 sm:hidden" aria-hidden="true" />
          </div>
        </div>
      </section>

      {/* ═══ CATEGORY SECTIONS ═══ */}
      {CATEGORY_SECTION_META.map((section) => {
        const items = getCatalogSection(section.id)
        if (items.length === 0) return null
        return (
          <section
            key={section.id}
            id={section.anchor}
            data-animate
            className="border-t border-brand-green/8 px-4 py-5 sm:px-6 md:py-6 lg:px-8"
          >
            <div className="mx-auto max-w-7xl">
              <div
                className={`mb-3 flex items-start justify-between gap-3 ${
                  isVisible(section.anchor) ? "animate-fade-in-up" : ""
                }`}
              >
                <div className="max-w-2xl">
                  <p className="mb-1 text-sm font-semibold uppercase tracking-[0.15em] text-accent-gold-dark">
                    {section.eyebrow}
                  </p>
                  <h2 className="mb-1 font-display text-3xl font-bold uppercase leading-tight text-brand-green sm:text-4xl md:text-5xl">
                    {section.title}
                  </h2>
                  <p className="text-sm text-brand-green-light md:text-base">{section.subtitle}</p>
                </div>
                <SectionSeeAll href="/experiences" label={`See ${section.title}`} />
              </div>
              <TourBrowseStrip tours={items} />
            </div>
          </section>
        )
      })}

      {/* ═══ QUICK BOOK ADVENTURES (WhatsApp-ready SKUs) ═══ */}
      <section id="adventures" data-animate className="section-atmosphere w-full px-4 py-5 sm:px-6 md:py-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className={`mb-3 max-w-2xl ${isVisible("adventures") ? "animate-fade-in-up" : ""}`}>
            <p className="mb-1 text-sm font-semibold uppercase tracking-[0.15em] text-accent-gold-dark">
              Instant WhatsApp booking
            </p>
            <h2 className="mb-1 font-display text-3xl font-bold uppercase leading-tight text-brand-green sm:text-4xl md:text-5xl">
              Core activity packages
            </h2>
            <p className="text-sm text-brand-green-light md:text-base">
              Ricefield cycling with free Ubud pickup, a private Mount Batur jeep, plus ATV and river days — book in minutes on WhatsApp.
            </p>
          </div>

          <div className="-mx-4 flex items-stretch gap-3 overflow-x-auto pb-1 snap-x snap-proximity scroll-pl-6 scroll-pr-5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-x-3 sm:gap-y-6 sm:overflow-visible sm:px-0 sm:pb-0 sm:snap-none xl:grid-cols-3 xl:gap-x-2.5 xl:gap-y-7">
            <div className="w-6 shrink-0 self-stretch sm:hidden" aria-hidden="true" />
            {ADVENTURES.map((adv, i) => {
              const IconComponent = ADVENTURE_ICONS[adv.id] ?? Compass
              const isCycling = adv.id === "cycling"
              const price = isCycling ? CYCLING_PROMO_IDR : getPromoListPrice(adv.id)
              const original = isCycling ? CYCLING_LIST_IDR : getListPrice(adv.id)
              const jaAdv = isJa ? getAdventureJa(adv.id) : undefined
              const advName = jaAdv?.name ?? adv.name
              const advTagline = jaAdv?.tagline ?? adv.tagline
              const advPax = jaAdv?.paxLabel ?? adv.paxLabel
              const advDesc = jaAdv?.description ?? adv.description
              const advHighlights = jaAdv?.highlights ?? adv.highlights
              const advDuration = jaAdv?.duration ?? adv.duration
              return (
                <article
                  key={adv.id}
                  lang={isJa ? "ja" : undefined}
                  className={`adventure-card group relative flex h-auto min-h-full w-[72%] max-w-[260px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-brand-green/8 bg-white sm:w-auto sm:max-w-none sm:shrink sm:rounded-none ${isVisible("adventures") ? "animate-fade-in-up" : ""}`}
                  style={{ animationDelay: `${i * 0.08}s` }}
                >
                  <div className="relative h-36 shrink-0 overflow-hidden sm:h-48">
                    <Image
                      src={adv.image}
                      alt={adv.imageAlt}
                      width={800}
                      height={512}
                      sizes="(max-width: 640px) 72vw, (max-width: 1280px) 50vw, 33vw"
                      loading="lazy"
                      className="adventure-card-image h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-green/50 to-transparent" />
                    <div className="absolute top-3 right-3">
                      <PromoPrice price={price} originalPrice={original} variant="badge" from />
                    </div>
                    {adv.id === "jeep-sunrise" || adv.id === "kintamani-day" ? (
                      <div className="absolute top-3 left-3 rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold leading-none text-brand-green shadow-sm sm:rounded-none sm:bg-accent-gold sm:px-2.5 sm:py-1 sm:text-[10px] sm:font-bold sm:uppercase sm:tracking-wider sm:text-white sm:shadow-none">
                        {ui.private}
                      </div>
                    ) : isCycling ? (
                      <div className="absolute top-3 left-3 rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold leading-none text-brand-green shadow-sm sm:rounded-none sm:bg-brand-green sm:px-2.5 sm:py-1 sm:text-[10px] sm:font-bold sm:uppercase sm:tracking-wider sm:text-sand sm:shadow-none">
                        {ui.promo}
                      </div>
                    ) : null}
                    <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-sm font-medium text-sand">
                      <Clock3 className="h-3.5 w-3.5" />
                      <span>{advDuration}</span>
                    </div>
                    <div className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-accent-gold text-white shadow-lg sm:h-10 sm:w-10">
                      <IconComponent className="h-4 w-4" />
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-3 sm:p-5">
                    <h3 className="mb-0.5 line-clamp-2 font-display text-base font-bold uppercase leading-snug text-brand-green sm:text-xl">
                      {advName}
                    </h3>
                    <span className="line-clamp-1 text-xs font-medium text-brand-green-light sm:text-sm">
                      {advTagline} · {advPax}
                    </span>
                    <ExpandableDescription text={advDesc} />
                    <div className="mb-2 flex min-h-[2.5rem] flex-wrap content-start gap-x-2 gap-y-1 sm:mb-3 sm:min-h-[2.75rem] sm:gap-x-3 sm:gap-y-1.5">
                      {advHighlights.map((h) => (
                        <span key={h} className="inline-flex items-center gap-1 text-[11px] font-semibold text-brand-green">
                          <Check className="h-3 w-3 text-accent-gold" />
                          {h}
                        </span>
                      ))}
                    </div>
                    <div className="mt-auto flex flex-row gap-2 sm:flex-col">
                      <Link
                        href={`/tours/${adv.tourSlug}`}
                        onClick={() => notifyActivityClick(advName, "view-details")}
                        className="flex h-9 flex-1 items-center justify-center gap-1 border-2 border-brand-green/15 px-2 text-[10px] font-bold uppercase tracking-wider text-brand-green transition-colors hover:border-brand-green/30 hover:bg-sand sm:h-10 sm:w-full sm:gap-2 sm:text-xs"
                      >
                        {ui.viewDetails}
                      </Link>
                      <button
                        type="button"
                        onClick={() => openBooking(adv.id)}
                        className="flex h-9 flex-1 items-center justify-center gap-1 bg-brand-green px-2 text-[10px] font-bold uppercase tracking-wider text-sand transition-colors hover:bg-ink-soft sm:h-10 sm:w-full sm:gap-2 sm:text-xs"
                      >
                        {adv.id === "jeep-sunrise" || adv.id === "kintamani-day"
                          ? isJa
                            ? "貸切予約"
                            : "Book private"
                          : isJa
                            ? "今すぐ予約"
                            : "Book now"}{" "}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              )
            })}
            <div className="w-5 shrink-0 sm:hidden" aria-hidden="true" />
          </div>

          <article className="mt-4 flex flex-col gap-4 border-2 border-accent-gold/50 bg-white p-4 sm:p-5 md:flex-row md:items-end md:gap-6">
            <div className="flex-1 space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-accent-gold-dark inline-flex items-center gap-2">
                <Zap className="w-3.5 h-3.5" />
                {atvRaftingCombo.tagline}
              </p>
              <h3 className="font-display text-2xl md:text-3xl font-bold text-brand-green uppercase">
                {atvRaftingCombo.name}
              </h3>
              <p className="text-sm text-brand-green-light leading-relaxed max-w-2xl">
                {atvRaftingCombo.description}
              </p>
            </div>
            <div className="shrink-0 space-y-3 md:text-right">
              <div>
                <p className="text-xs uppercase tracking-wider text-brand-green-light mb-1">From (ticket floors)</p>
                <p className="text-2xl font-bold text-brand-green">
                  IDR {atvRaftingCombo.listFromIdr.toLocaleString("id-ID")}
                </p>
              </div>
              <div className="flex flex-wrap md:justify-end gap-2">
                <Link
                  href={atvRaftingCombo.bookHref}
                  className="inline-flex items-center gap-2 bg-brand-green text-sand px-5 py-3 text-sm font-bold uppercase tracking-wider hover:bg-brand-green-light transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Book ATV + rafting
                </Link>
                <Link
                  href={atvRaftingCombo.tourHref}
                  className="inline-flex items-center gap-1 border border-brand-green/20 px-5 py-3 text-sm font-semibold text-brand-green hover:bg-brand-green/5 transition-colors"
                >
                  Sales page <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </article>

          <article className="mt-4 border border-accent-gold/30 bg-white p-6 md:p-8 flex flex-col md:flex-row md:items-end gap-6">
            <div className="flex-1 space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-accent-gold-dark inline-flex items-center gap-2">
                <Utensils className="w-3.5 h-3.5" />
                {cultureCombo.tagline}
              </p>
              <h3 className="font-display text-2xl md:text-3xl font-bold text-brand-green uppercase">
                {cultureCombo.name}
              </h3>
              <p className="text-sm text-brand-green-light leading-relaxed max-w-2xl">
                {cultureCombo.description}
              </p>
            </div>
            <div className="shrink-0 space-y-3 md:text-right">
              <div>
                <p className="text-xs uppercase tracking-wider text-brand-green-light mb-1">From (both)</p>
                <PromoPrice
                  price={cultureCombo.totalFromIdr}
                  originalPrice={cultureCombo.totalCompareAtIdr}
                  variant="inline"
                  from
                />
              </div>
              <div className="flex flex-wrap md:justify-end gap-2">
                <a
                  href={buildCyclingCookingComboWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-brand-green text-sand px-5 py-3 text-sm font-bold uppercase tracking-wider hover:bg-brand-green-light transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Book culture day
                </a>
                <Link
                  href="/book?activity=combo-cycling-cooking"
                  className="inline-flex items-center gap-1 border border-brand-green/20 px-5 py-3 text-sm font-semibold text-brand-green hover:bg-brand-green/5 transition-colors"
                >
                  Sales page <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </article>

          <article className="mt-4 border border-accent-gold/30 bg-white p-6 md:p-8 flex flex-col md:flex-row md:items-end gap-6">
            <div className="flex-1 space-y-3">
              <p className="text-xs font-bold uppercase tracking-wider text-accent-gold-dark inline-flex items-center gap-2">
                <Utensils className="w-3.5 h-3.5" />
                {swingCookingCombo.tagline}
              </p>
              <h3 className="font-display text-2xl md:text-3xl font-bold text-brand-green uppercase">
                {swingCookingCombo.name}
              </h3>
              <p className="text-sm text-brand-green-light leading-relaxed max-w-2xl">
                {swingCookingCombo.description}
              </p>
            </div>
            <div className="shrink-0 space-y-3 md:text-right">
              <div>
                <p className="text-xs uppercase tracking-wider text-brand-green-light mb-1">From (both)</p>
                <p className="text-2xl font-bold text-brand-green">
                  IDR {swingCookingCombo.totalFromIdr.toLocaleString("id-ID")}
                </p>
              </div>
              <div className="flex flex-wrap md:justify-end gap-2">
                <a
                  href={buildSwingCookingComboWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-brand-green text-sand px-5 py-3 text-sm font-bold uppercase tracking-wider hover:bg-brand-green-light transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Book swing + kitchen
                </a>
                <Link
                  href="/book?activity=combo-swing-cooking"
                  className="inline-flex items-center gap-1 border border-brand-green/20 px-5 py-3 text-sm font-semibold text-brand-green hover:bg-brand-green/5 transition-colors"
                >
                  Sales page <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* ═══ KNOW BEFORE YOU GO ═══ */}
      <section id="know-before-you-go" className="py-20 md:py-28 px-6 lg:px-12 bg-ink-soft w-full">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-accent-amber font-semibold tracking-[0.15em] uppercase text-sm mb-4">
              ATV &amp; river days
            </p>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold !text-sand uppercase leading-tight mb-4">
              Know Before You Go
            </h2>
            <p className="text-lg text-sand/90 max-w-2xl mx-auto">
              Complete quad bike trips at All New Bali Adventure — flagship same-day is ATV + Ayung rafting; tubing is the gentler add-on.
            </p>
          </div>
          <KnowBeforeCards
            whatYouGet={atvWhatYouGetItems}
            whatToBring={atvWhatToBringItems}
            whatYouGetFooter={atvWhatYouGetFooter}
            whatToBringFooter={atvWhatToBringFooter}
            variant="dark"
          />
        </div>
      </section>

      {/* ═══ PRICING ═══ */}
      <section id="pricing" data-animate className="bg-sand px-4 py-16 sm:px-6 md:py-28 lg:px-12 w-full">
        <div className="mx-auto max-w-4xl">
          <div className={`mb-8 text-center sm:mb-16 ${isVisible("pricing") ? "animate-fade-in-up" : ""}`}>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.15em] text-accent-gold-dark">
              Transparent pricing
            </p>
            <h2 className="mb-4 font-display text-4xl font-bold uppercase leading-tight text-brand-green md:text-5xl lg:text-6xl">
              Activity pricing
            </h2>
            <p className="mx-auto max-w-xl text-base text-brand-green-light sm:text-lg">
              Cooking class and ricefield cycling lead the list — both include free Ubud hotel pickup. ATV and river days use tier pricing; optional pickup IDR 400K.
            </p>
          </div>
          <div
            className={`-mx-4 flex gap-3 overflow-x-auto pt-4 pb-1 snap-x snap-proximity scroll-pl-6 scroll-pr-5 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:flex-col sm:gap-3 sm:overflow-visible sm:px-0 sm:pt-3 sm:pb-0 sm:snap-none ${isVisible("pricing") ? "animate-fade-in-up-delay-1" : ""}`}
          >
            <div className="w-6 shrink-0 sm:hidden" aria-hidden="true" />
            {pricingData.map((item) => (
              <div
                key={item.adventureId ?? item.bookHref ?? item.activity}
                className={`pricing-row relative flex w-[78%] max-w-[300px] shrink-0 snap-start flex-col items-stretch justify-between gap-4 rounded-2xl border p-5 sm:w-auto sm:max-w-none sm:shrink sm:flex-row sm:items-center sm:rounded-none sm:p-6 md:p-8 ${item.highlight ? "border-accent-gold bg-accent-gold/5" : "border-brand-green/10 bg-sand/40"}`}
              >
                {item.highlight && (
                  <span className="absolute top-3 left-3 z-10 rounded-full bg-accent-gold px-3 py-1 text-xs font-bold uppercase tracking-wider text-white sm:-top-3 sm:left-6 sm:rounded-none">
                    {item.badge ?? "Culture pick"}
                  </span>
                )}
                <div className="flex flex-1 flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-sky/10">
                    <MapPin className="h-5 w-5 text-sky" />
                  </div>
                  <div className="text-left">
                    <h3 className="font-display text-lg font-bold uppercase text-brand-green md:text-xl">
                      {item.activity}
                    </h3>
                    <span className="mt-1 block text-sm text-brand-green-light">{item.pax}</span>
                  </div>
                </div>
                <div className="flex items-center gap-4 sm:gap-6">
                  <PromoPrice
                    price={item.price}
                    originalPrice={item.originalPrice ?? item.price}
                    variant="inline"
                    from
                  />
                  {item.bookHref ? (
                    <Link
                      href={item.bookHref}
                      className="hidden h-10 items-center bg-brand-green px-6 text-sm font-bold uppercase tracking-wider text-sand transition-colors hover:bg-ink-soft sm:inline-flex"
                    >
                      {item.badge === "Private" ? "Book private" : "Book"}
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => item.adventureId && openBooking(item.adventureId)}
                      className="hidden h-10 items-center bg-brand-green px-6 text-sm font-bold uppercase tracking-wider text-sand transition-colors hover:bg-ink-soft sm:inline-flex"
                    >
                      {item.badge === "Private" ? "Book private" : "Book"}
                    </button>
                  )}
                </div>
                {item.bookHref ? (
                  <Link
                    href={item.bookHref}
                    className="flex h-11 w-full items-center justify-center bg-brand-green text-sm font-bold uppercase tracking-wider text-sand sm:hidden"
                  >
                    {item.badge === "Private" ? "Book private" : "Book"}
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={() => item.adventureId && openBooking(item.adventureId)}
                    className="flex h-11 w-full items-center justify-center bg-brand-green text-sm font-bold uppercase tracking-wider text-sand sm:hidden"
                  >
                    {item.badge === "Private" ? "Book private" : "Book"}
                  </button>
                )}
              </div>
            ))}
            <div className="w-5 shrink-0 sm:hidden" aria-hidden="true" />
          </div>
          <div className="mt-8 text-center">
            <Link
              href="/book"
              className="inline-flex h-12 items-center gap-2 border-2 border-brand-green/20 px-8 text-sm font-bold uppercase tracking-wider text-brand-green transition-colors hover:bg-brand-green hover:text-sand"
            >
              Open full sales &amp; checkout page <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ MIX COMBOS ═══ */}
      <section id="combos" data-animate className="bg-sand py-20 md:py-28 px-6 lg:px-12 w-full">
        <div className="max-w-6xl mx-auto">
          <div className={`text-center mb-14 ${isVisible("combos") ? "animate-fade-in-up" : ""}`}>
            <p className="text-accent-gold-dark font-semibold tracking-[0.15em] uppercase text-sm mb-4">
              Mix &amp; match
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-brand-green uppercase leading-tight">
              Combine land &amp; water
            </h2>
            <p className="mt-4 text-brand-green-light max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
              ATV + rafting is the flagship mix. Same-day land + water saves 10–12% versus booking separately.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {FEATURED_COMBOS.map((combo, i) => {
              const price = getComboListPrice(combo)
              const compareAt = getComboCompareAtPrice(combo)
              return (
                <article
                  key={combo.id}
                  className={`bg-white border border-brand-green/10 overflow-hidden ${isVisible("combos") ? "animate-fade-in-up" : ""}`}
                  style={{ animationDelay: `${i * 0.08}s` }}
                >
                  <div className="p-6 md:p-8 flex flex-col h-full">
                    <p className="text-xs font-bold uppercase tracking-wider text-accent-gold-dark mb-2">
                      {combo.tagline}
                    </p>
                    <h3 className="font-display text-2xl font-bold text-brand-green uppercase mb-2">
                      {combo.name}
                    </h3>
                    <p className="text-sm text-brand-green-light leading-relaxed mb-4 flex-1">
                      {combo.description}
                    </p>
                    <div className="flex items-end justify-between gap-4 mt-auto">
                      <div>
                        <p className="text-xs uppercase tracking-wider text-brand-green-light mb-1">From</p>
                        {compareAt > price ? (
                          <div>
                            <span className="text-sm line-through text-brand-green-light/70 mr-2">
                              IDR {compareAt.toLocaleString("id-ID")}
                            </span>
                            <span className="text-2xl font-bold text-brand-green">
                              IDR {price.toLocaleString("id-ID")}
                            </span>
                          </div>
                        ) : (
                          <span className="text-2xl font-bold text-brand-green">
                            IDR {price.toLocaleString("id-ID")}
                          </span>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => openComboBooking(combo.id)}
                        className="shrink-0 bg-brand-green text-sand px-5 py-3 text-sm font-bold uppercase tracking-wider hover:bg-brand-green-light transition-colors"
                      >
                        Book combo
                      </button>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* ═══ WHY US ═══ */}
      <section id="why-us" data-animate className="section-atmosphere py-20 md:py-28 px-6 lg:px-12 w-full">
        <div className="max-w-6xl mx-auto">
          <div className={`text-center mb-16 ${isVisible("why-us") ? "animate-fade-in-up" : ""}`}>
            <p className="text-accent-gold-dark font-semibold tracking-[0.15em] uppercase text-sm mb-4">
              Why book with Sekar
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-brand-green uppercase leading-tight">
              Book the fun part.<br />
              <span className="text-accent-gold-dark">We keep the details clear.</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
            {WHY_SEKAR.map((item, i) => (
              <div
                key={item.title}
                className={isVisible("why-us") ? "animate-fade-in-up" : ""}
                style={{ animationDelay: `${i * 0.12}s` }}
              >
                <div className="w-14 h-14 rounded-full bg-accent-gold/12 flex items-center justify-center mb-5">
                  {i === 0 ? (
                    <Compass className="w-6 h-6 text-accent-gold-dark" />
                  ) : i === 1 ? (
                    <Shield className="w-6 h-6 text-accent-gold-dark" />
                  ) : (
                    <MapPin className="w-6 h-6 text-accent-gold-dark" />
                  )}
                </div>
                <h3 className="text-xl font-bold text-brand-green mb-3 font-display uppercase">
                  {item.title}
                </h3>
                <p className="text-brand-green-light leading-relaxed text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ STORIES ═══ */}
      <section className="bg-ink-soft py-20 md:py-24 px-6 lg:px-12 w-full">
        <div className="max-w-4xl mx-auto text-center text-sand">
          <p className="text-accent-amber font-semibold tracking-[0.15em] uppercase text-sm mb-6">
            Guest stories
          </p>
          <span className="text-6xl font-display leading-none block mb-4 opacity-30 text-accent-amber">
            &ldquo;
          </span>
          <blockquote
            key={story.name}
            className="text-2xl md:text-3xl lg:text-4xl font-display leading-relaxed mb-6 animate-fade-in-up"
          >
            {story.quote}
          </blockquote>
          <div className="flex items-center justify-center gap-1 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 text-accent-amber fill-accent-amber" />
            ))}
          </div>
          <p className="text-sm font-semibold uppercase tracking-wider opacity-70">
            — {story.name} · {story.source}
          </p>
          <div className="mt-8 flex items-center justify-center gap-2">
            {GUEST_STORIES.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Show review ${i + 1}`}
                onClick={() => setStoryIndex(i)}
                className={`h-2 rounded-full transition-all ${i === storyIndex ? "w-8 bg-accent-amber" : "w-2 bg-sand/30"}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ═══ GUIDES ═══ */}
      <section id="guides" className="py-16 md:py-20 px-6 lg:px-12 max-w-5xl mx-auto w-full">
        <div className="text-center mb-10">
          <p className="text-accent-gold-dark font-semibold tracking-[0.15em] uppercase text-sm mb-3">
            Plan your trip
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-green uppercase leading-tight mb-4">
            Bali travel guides
          </h2>
          <p className="text-brand-green-light max-w-2xl mx-auto">
            Practical guides on pricing, pickup rules, and which experience fits your day.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {travelGuides.map((guide) => (
            <Link
              key={guide.href}
              href={guide.href}
              className="group border-b border-brand-green/15 pb-5 hover:border-accent-gold transition-colors"
            >
              <h3 className="font-bold text-brand-green mb-2 leading-snug group-hover:text-accent-gold-dark transition-colors font-display uppercase text-lg">
                {guide.title}
              </h3>
              <p className="text-sm text-brand-green-light leading-relaxed mb-4">{guide.excerpt}</p>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky uppercase tracking-wider">
                Read guide <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <VillaGuestPromoSection />
      <GeoAnswerBlock />
      <FAQSection />
      <TrustAndSafetySection />
      <AntiScamSection />

      {/* ═══ CONTACT CTA ═══ */}
      <section id="contact" data-animate className="relative py-24 md:py-32 px-6 lg:px-12 overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/adventures/footer-cta-rafting.jpg"
            alt="Whitewater rafting near Ubud — orange raft through tropical river rapids"
            fill
            sizes="100vw"
            loading="lazy"
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-ink-soft/80" />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto text-center text-sand">
          <p className="text-accent-amber font-semibold tracking-[0.2em] uppercase text-sm mb-4">
            No payment to inquire
          </p>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold uppercase leading-tight mb-6 !text-white">
            Message WhatsApp.<br />
            <span className="text-accent-amber">Confirm your date</span>
            <br />
            in minutes.
          </h2>
          <p className="text-lg opacity-80 max-w-xl mx-auto mb-10">
            Send your date, guest count, and activity. We reply with availability and the exact IDR total — including pickup if you need it.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/book"
              className="inline-flex items-center justify-center gap-3 h-14 md:h-16 px-10 rounded-full btn-gold-shimmer font-bold text-lg uppercase tracking-wider w-full sm:w-auto"
            >
              Start WhatsApp booking
            </Link>
            <button
              type="button"
              onClick={() => openBooking("jeep-sunrise")}
              className="inline-flex items-center justify-center gap-3 h-14 md:h-16 px-10 rounded-full border-2 border-sand/30 text-sand font-bold text-lg uppercase tracking-wider hover:bg-sand/10 transition-colors w-full sm:w-auto"
            >
              WhatsApp private jeep
            </button>
          </div>
          <div className="mt-8 flex items-center justify-center gap-2 text-sm text-sand/70 font-medium">
            <Check className="w-4 h-4" />
            Free cancellation up to 24 hours · No payment to inquire
          </div>
        </div>
      </section>
    </main>
  )
}
