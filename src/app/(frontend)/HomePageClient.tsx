"use client"

import React, { useState, useEffect } from "react"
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
import PromoPrice from "@/components/PromoPrice"
import { notifyActivityClick } from "@/lib/web3forms"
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
import TravelerRecommendBadge from "@/components/TravelerRecommendBadge"
import InsuranceBadge, { isInsuredTour } from "@/components/InsuranceBadge"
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
import AskAboutActivityButton from "@/components/AskAboutActivityButton"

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

function ExperienceCard({
  tour,
  compact = false,
}: {
  tour: Tour
  compact?: boolean
}) {
  return (
    <article className="group flex h-full flex-col">
      <Link
        href={`/tours/${tour.slug}`}
        onClick={() => notifyActivityClick(tour.title, "experience-card")}
        className="block flex-1 rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-gold"
      >
        <div
          className={`relative overflow-hidden ${compact ? "mb-2 rounded-xl" : "mb-3 rounded-2xl"}`}
          style={{ aspectRatio: "4 / 3" }}
        >
          <Image
            src={tour.heroImage.url}
            alt={tour.heroImage.alt}
            fill
            sizes={
              compact
                ? "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 20vw"
                : "(max-width: 768px) 100vw, 33vw"
            }
            className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
          {tour.recommendedByTravelersPercent ? (
            <TravelerRecommendBadge
              percent={tour.recommendedByTravelersPercent}
              variant="card"
            />
          ) : tour.slug === "batur-sunrise-jeep-tour" ? (
            <span className="absolute top-3 left-3 bg-accent-gold text-white text-[10px] font-bold px-2.5 py-1 uppercase tracking-wider">
              Private
            </span>
          ) : tour.slug === "ubud-ricefield-cycling-tour" ? (
            <span className="absolute top-3 left-3 bg-brand-green text-sand text-[10px] font-bold px-2.5 py-1 uppercase tracking-wider">
              Promo
            </span>
          ) : tour.slug === "ubud-kecak-dance" ? (
            <span className="absolute top-3 left-3 bg-accent-gold text-white text-[10px] font-bold px-2.5 py-1 uppercase tracking-wider">
              Most picked
            </span>
          ) : null}
          {isInsuredTour(tour.slug) ? <InsuranceBadge slug={tour.slug} variant="card" /> : null}
        </div>
        <p className={`text-brand-green-light ${compact ? "mb-0.5 text-xs leading-snug" : "mb-1 text-sm"}`}>
          {getTourCategoryLabel(tour.category)}
          {tour.area ? ` · ${tour.area}` : ""}
        </p>
        <h3
          className={`font-semibold leading-snug text-brand-green group-hover:text-accent-gold-dark ${
            compact ? "mb-1.5 text-sm" : "mb-2 text-base"
          }`}
        >
          {tour.title}
        </h3>
        <div
          className={
            compact
              ? "flex flex-col gap-0.5 text-xs"
              : "flex items-center justify-between gap-3 text-sm"
          }
        >
          <span className="inline-flex items-center gap-1.5 text-brand-green-light">
            <Clock3 className={compact ? "h-3 w-3 shrink-0" : "h-3.5 w-3.5"} />
            <span className={compact ? "leading-snug" : undefined}>{tour.duration}</span>
          </span>
          {tour.slug === "ubud-ricefield-cycling-tour" ? (
            <span className={compact ? "" : "text-right"}>
              <span className="block text-[11px] text-brand-green-light line-through">
                IDR {CYCLING_LIST_IDR.toLocaleString("id-ID")}
              </span>
              <span className="font-bold text-brand-green">
                from IDR {CYCLING_PROMO_IDR.toLocaleString("id-ID")}
              </span>
            </span>
          ) : (
            <span className="font-bold text-brand-green">
              from IDR {tour.basePrice.toLocaleString("id-ID")}
            </span>
          )}
        </div>
      </Link>
      <div className={compact ? "mt-2" : "mt-3"}>
        <AskAboutActivityButton
          slug={tour.slug}
          title={tour.title}
          variant="chip"
          className={compact ? "h-9 w-full px-3 text-[10px]" : undefined}
        />
      </div>
    </article>
  )
}

export default function Home() {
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
        <div className="relative mx-auto flex min-h-[440px] max-w-7xl flex-col justify-end overflow-hidden rounded-3xl md:min-h-[520px]">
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
          <div className="relative z-10 flex flex-col items-start p-6 md:p-12">
            <h1 className="mb-4 max-w-xl text-4xl font-bold leading-tight text-white drop-shadow-md md:text-6xl">
              Your Bali day,<br />
              booked clear
            </h1>
            <p className="mb-6 max-w-md text-base text-white/90 md:text-lg">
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
          <div className={`mb-3 ${isVisible("experiences") ? "animate-fade-in-up" : ""}`}>
            <p className="mb-1.5 text-sm font-semibold uppercase tracking-[0.15em] text-accent-amber">
              Travel & activities
            </p>
            <h2 className="text-2xl font-bold leading-tight text-brand-green sm:text-3xl md:text-4xl">
              Pick a mood for your Ubud day
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-x-3 gap-y-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {DISCOVERY_CATEGORIES.map((cat, i) => (
              <Link
                key={cat.id}
                href={cat.href}
                className={`group flex h-full flex-col rounded-xl border border-black/10 bg-white px-4 py-4 transition-colors hover:border-accent-gold ${isVisible("experiences") ? "animate-fade-in-up" : ""}`}
                style={{ animationDelay: `${i * 0.06}s` }}
              >
                <p className="mb-1.5 font-display text-lg font-bold uppercase transition-colors group-hover:text-accent-amber sm:text-xl">
                  {cat.label}
                </p>
                <p className="mb-3 flex-1 text-sm leading-snug text-brand-green-light">{cat.blurb}</p>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-accent-amber">
                  Explore <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ TOP PICKS ═══ */}
      <section id="top-picks" data-animate className="section-atmosphere px-4 py-5 sm:px-6 md:py-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className={`mb-3 max-w-2xl ${isVisible("top-picks") ? "animate-fade-in-up" : ""}`}>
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
          <div className="grid grid-cols-1 gap-x-3 gap-y-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 xl:gap-x-2.5 xl:gap-y-7">
            {topPicks.map((tour) => (
              <ExperienceCard key={tour.id} tour={tour} compact />
            ))}
          </div>
        </div>
      </section>

      {/* ═══ DAY PACKAGES ═══ */}
      <section id="packages" data-animate className="bg-sand px-4 py-5 sm:px-6 md:py-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className={`mb-3 ${isVisible("packages") ? "animate-fade-in-up" : ""}`}>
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
          <div className="grid grid-cols-1 gap-x-3 gap-y-6 sm:grid-cols-2 xl:grid-cols-4 xl:gap-x-3 xl:gap-y-7">
            {packages.map((pkg, i) => (
              <article
                key={pkg.id}
                className={`flex flex-col border border-brand-green/10 bg-white/40 p-4 sm:p-5 ${isVisible("packages") ? "animate-fade-in-up" : ""}`}
                style={{ animationDelay: `${i * 0.06}s` }}
              >
                <p className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-accent-gold-dark">
                  {pkg.tagline}
                </p>
                <h3 className="mb-1.5 font-display text-lg font-bold uppercase leading-snug text-brand-green sm:text-xl">
                  {pkg.name}
                </h3>
                <p className="mb-4 flex-1 text-sm leading-snug text-brand-green-light">
                  {pkg.description}
                </p>
                <div className="mt-auto flex flex-col gap-3">
                  <div>
                    <p className="mb-0.5 text-[11px] uppercase tracking-wider text-brand-green-light">
                      {pkg.duration} · from
                    </p>
                    {pkg.priceWas && pkg.priceWas > pkg.priceFrom ? (
                      <PromoPrice
                        price={pkg.priceFrom}
                        originalPrice={pkg.priceWas}
                        variant="inline"
                        from
                      />
                    ) : (
                      <p className="text-xl font-bold text-brand-green">
                        IDR {pkg.priceFrom.toLocaleString("id-ID")}
                      </p>
                    )}
                  </div>
                  {pkg.kind === "combo" ? (
                    <button
                      type="button"
                      onClick={() => openComboBooking(pkg.id)}
                      className="inline-flex h-10 w-full items-center justify-center bg-brand-green px-4 text-xs font-bold uppercase tracking-wider text-sand transition-colors hover:bg-ink-soft"
                    >
                      Book package
                    </button>
                  ) : (
                    <Link
                      href={pkg.href}
                      className="inline-flex h-10 w-full items-center justify-center bg-brand-green px-4 text-xs font-bold uppercase tracking-wider text-sand transition-colors hover:bg-ink-soft"
                    >
                      View details
                    </Link>
                  )}
                </div>
              </article>
            ))}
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
                className={`mb-3 max-w-2xl ${
                  isVisible(section.anchor) ? "animate-fade-in-up" : ""
                }`}
              >
                <p className="mb-1 text-sm font-semibold uppercase tracking-[0.15em] text-accent-gold-dark">
                  {section.eyebrow}
                </p>
                <h2 className="mb-1 font-display text-3xl font-bold uppercase leading-tight text-brand-green sm:text-4xl md:text-5xl">
                  {section.title}
                </h2>
                <p className="text-sm text-brand-green-light md:text-base">{section.subtitle}</p>
              </div>
              <div className="grid grid-cols-1 gap-x-3 gap-y-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 xl:gap-x-2.5 xl:gap-y-7">
                {items.map((tour) => (
                  <ExperienceCard key={tour.id} tour={tour} compact />
                ))}
              </div>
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

          <div className="grid grid-cols-1 gap-x-3 gap-y-6 sm:grid-cols-2 xl:grid-cols-3 xl:gap-x-2.5 xl:gap-y-7">
            {ADVENTURES.map((adv, i) => {
              const IconComponent = ADVENTURE_ICONS[adv.id] ?? Compass
              const isCycling = adv.id === "cycling"
              const price = isCycling ? CYCLING_PROMO_IDR : getPromoListPrice(adv.id)
              const original = isCycling ? CYCLING_LIST_IDR : getListPrice(adv.id)
              return (
                <article
                  key={adv.id}
                  className={`adventure-card group relative flex flex-col overflow-hidden border border-brand-green/8 bg-white ${isVisible("adventures") ? "animate-fade-in-up" : ""}`}
                  style={{ animationDelay: `${i * 0.08}s` }}
                >
                  <div className="relative h-44 overflow-hidden sm:h-48">
                    <Image
                      src={adv.image}
                      alt={adv.imageAlt}
                      width={800}
                      height={512}
                      sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
                      loading="lazy"
                      className="adventure-card-image h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-green/50 to-transparent" />
                    <div className="absolute top-3 right-3">
                      <PromoPrice price={price} originalPrice={original} variant="badge" from />
                    </div>
                    {adv.id === "jeep-sunrise" || adv.id === "kintamani-day" ? (
                      <div className="absolute top-3 left-3 bg-accent-gold px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                        Private
                      </div>
                    ) : isCycling ? (
                      <div className="absolute top-3 left-3 bg-brand-green px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-sand">
                        Promo
                      </div>
                    ) : null}
                    <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-sm font-medium text-sand">
                      <Clock3 className="h-3.5 w-3.5" />
                      <span>{adv.duration}</span>
                    </div>
                    <div className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-accent-gold text-white shadow-lg">
                      <IconComponent className="h-4 w-4" />
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-4 sm:p-5">
                    <h3 className="mb-0.5 font-display text-lg font-bold uppercase leading-snug text-brand-green sm:text-xl">
                      {adv.name}
                    </h3>
                    <span className="text-xs font-medium text-brand-green-light sm:text-sm">
                      {adv.tagline} · {adv.paxLabel}
                    </span>
                    <p className="mt-2 mb-3 flex-1 text-sm leading-snug text-brand-green-light">
                      {adv.description}
                    </p>
                    <div className="mb-3 flex flex-wrap gap-x-3 gap-y-1.5">
                      {adv.highlights.map((h) => (
                        <span key={h} className="inline-flex items-center gap-1 text-[11px] font-semibold text-brand-green">
                          <Check className="h-3 w-3 text-accent-gold" />
                          {h}
                        </span>
                      ))}
                    </div>
                    <div className="mt-auto flex flex-col gap-2">
                      <Link
                        href={`/tours/${adv.tourSlug}`}
                        onClick={() => notifyActivityClick(adv.name, "view-details")}
                        className="flex h-10 w-full items-center justify-center gap-2 border-2 border-brand-green/15 text-xs font-bold uppercase tracking-wider text-brand-green transition-colors hover:border-brand-green/30 hover:bg-sand"
                      >
                        View Details
                      </Link>
                      <button
                        type="button"
                        onClick={() => openBooking(adv.id)}
                        className="flex h-10 w-full items-center justify-center gap-2 bg-brand-green text-xs font-bold uppercase tracking-wider text-sand transition-colors hover:bg-ink-soft"
                      >
                        {adv.id === "jeep-sunrise" || adv.id === "kintamani-day"
                          ? "Book private"
                          : "Book now"}{" "}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              )
            })}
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
      <section id="pricing" data-animate className="py-20 md:py-28 px-6 lg:px-12 bg-sand w-full">
        <div className="max-w-4xl mx-auto">
          <div className={`text-center mb-16 ${isVisible("pricing") ? "animate-fade-in-up" : ""}`}>
            <p className="text-accent-gold-dark font-semibold tracking-[0.15em] uppercase text-sm mb-4">
              Transparent pricing
            </p>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-brand-green uppercase leading-tight mb-4">
              Activity pricing
            </h2>
            <p className="text-lg text-brand-green-light max-w-xl mx-auto">
              Cooking class and ricefield cycling lead the list — both include free Ubud hotel pickup. ATV and river days use tier pricing; optional pickup IDR 400K.
            </p>
          </div>
          <div className={`space-y-3 ${isVisible("pricing") ? "animate-fade-in-up-delay-1" : ""}`}>
            {pricingData.map((item) => (
              <div
                key={item.adventureId ?? item.bookHref ?? item.activity}
                className={`pricing-row relative flex flex-col sm:flex-row items-center justify-between gap-4 p-6 md:p-8 border ${item.highlight ? "border-accent-gold bg-accent-gold/5" : "border-brand-green/10 bg-sand/40"}`}
              >
                {item.highlight && (
                  <span className="absolute -top-3 left-6 bg-accent-gold text-white text-xs font-bold px-3 py-1 uppercase tracking-wider">
                    {item.badge ?? "Culture pick"}
                  </span>
                )}
                <div className="flex flex-col sm:flex-row items-center gap-4 flex-1">
                  <div className="w-12 h-12 rounded-full bg-sky/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-sky" />
                  </div>
                  <div className="text-center sm:text-left">
                    <h3 className="text-lg md:text-xl font-bold text-brand-green font-display uppercase">
                      {item.activity}
                    </h3>
                    <span className="text-sm text-brand-green-light block mt-1">{item.pax}</span>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <PromoPrice
                    price={item.price}
                    originalPrice={item.originalPrice ?? item.price}
                    variant="inline"
                    from
                  />
                  {item.bookHref ? (
                    <Link
                      href={item.bookHref}
                      className="hidden sm:inline-flex items-center h-10 px-6 bg-brand-green text-sand text-sm font-bold uppercase tracking-wider hover:bg-ink-soft transition-colors"
                    >
                      {item.badge === "Private" ? "Book private" : "Book"}
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() => item.adventureId && openBooking(item.adventureId)}
                      className="hidden sm:inline-flex items-center h-10 px-6 bg-brand-green text-sand text-sm font-bold uppercase tracking-wider hover:bg-ink-soft transition-colors"
                    >
                      {item.badge === "Private" ? "Book private" : "Book"}
                    </button>
                  )}
                </div>
                {item.bookHref ? (
                  <Link
                    href={item.bookHref}
                    className="sm:hidden w-full flex items-center justify-center h-11 bg-brand-green text-sand text-sm font-bold uppercase tracking-wider"
                  >
                    {item.badge === "Private" ? "Book private" : "Book"}
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={() => item.adventureId && openBooking(item.adventureId)}
                    className="sm:hidden w-full flex items-center justify-center h-11 bg-brand-green text-sand text-sm font-bold uppercase tracking-wider"
                  >
                    {item.badge === "Private" ? "Book private" : "Book"}
                  </button>
                )}
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              href="/book"
              className="inline-flex items-center gap-2 h-12 px-8 border-2 border-brand-green/20 text-brand-green font-bold text-sm uppercase tracking-wider hover:bg-brand-green hover:text-sand transition-colors"
            >
              Open full sales &amp; checkout page <ArrowRight className="w-4 h-4" />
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
