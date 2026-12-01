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
    subtitle: "Flagship ATV + Ayung rafting from IDR 1.25M, Sedang ATV, canyon tubing, Swing Heaven, and a private Mount Batur jeep.",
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

function ExperienceCard({ tour }: { tour: Tour }) {
  return (
    <article className="group border-b border-brand-green/12 pb-6 hover:border-accent-gold transition-colors">
      <Link
        href={`/tours/${tour.slug}`}
        onClick={() => notifyActivityClick(tour.title, "experience-card")}
        className="block"
      >
        <div className="relative mb-4 aspect-[16/10] overflow-hidden">
          <Image
            src={tour.heroImage.url}
            alt={tour.heroImage.alt}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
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
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-accent-gold-dark mb-2">
          {getTourCategoryLabel(tour.category)}
          {tour.area ? ` · ${tour.area}` : ""}
        </p>
        <h3 className="font-display text-xl md:text-2xl font-bold uppercase text-brand-green leading-tight mb-2 group-hover:text-accent-gold-dark transition-colors">
          {tour.title}
        </h3>
        <p className="text-sm text-brand-green-light leading-relaxed mb-3 line-clamp-2">
          {tour.shortDescription}
        </p>
        <div className="flex items-center justify-between gap-3 text-sm">
          <span className="inline-flex items-center gap-1.5 text-brand-green-light">
            <Clock3 className="w-3.5 h-3.5" />
            {tour.duration}
          </span>
          {tour.slug === "ubud-ricefield-cycling-tour" ? (
            <span className="text-right">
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
      <div className="mt-3">
        <AskAboutActivityButton slug={tour.slug} title={tour.title} variant="chip" />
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
      <section id="top" className="relative w-full min-h-[100svh] flex flex-col justify-end overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/images/adventures/hero-banner.jpg"
            alt="ATV jungle trail near Ubud — Bali adventure with Sekar Bali Activity"
            fill
            preload
            fetchPriority="high"
            sizes="100vw"
            quality={75}
            placeholder="blur"
            blurDataURL={HERO_BLUR_DATA_URL}
            className="object-cover object-[center_42%] hero-kenburns"
          />
          <div className="hero-overlay absolute inset-0" />
        </div>
        <div className="relative z-20 w-full px-6 md:px-12 lg:px-16 pt-32 pb-28 sm:pb-16">
          <div className="max-w-3xl flex flex-col items-start text-left">
            <p className="hero-brand text-4xl sm:text-5xl md:text-6xl font-bold uppercase mb-4 animate-fade-in-up">
              Sekar Bali
            </p>
            <h1 className="hero-headline font-display text-5xl sm:text-6xl md:text-7xl lg:text-[5.25rem] font-bold uppercase leading-[0.9] tracking-tight mb-4 animate-fade-in-up-delay-1">
              Your Bali day,<br />
              <span className="hero-headline-accent">booked clear</span>
            </h1>
            <p className="hero-subcopy text-base md:text-lg max-w-md mb-8 animate-fade-in-up-delay-2">
              Flagship ATV + Ayung rafting from IDR 1.25M. Also private Batur jeep, Tumang cooking, Pejeng cycling — clear IDR, WhatsApp.
            </p>
            <div className="w-full max-w-xl space-y-3 animate-fade-in-up-delay-3">
              <HomeActivitySearch />
              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href="/tours/atv-rafting-combo"
                  className="inline-flex w-full sm:flex-1 items-center justify-center min-h-14 h-14 sm:h-12 px-6 rounded-full btn-gold-shimmer font-bold text-base sm:text-sm uppercase tracking-wider"
                >
                  Book ATV + rafting
                </Link>
                <Link
                  href="#experiences"
                  className="inline-flex w-full sm:flex-1 items-center justify-center min-h-14 h-14 sm:h-12 px-6 rounded-full bg-white/15 border-2 border-white/70 text-white font-bold text-base sm:text-sm uppercase tracking-wider hover:bg-white/25 hover:border-white transition-colors backdrop-blur-sm"
                >
                  Browse experiences
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ CATEGORY DISCOVERY ═══ */}
      <section id="experiences" data-animate className="bg-ink-soft text-sand py-12 md:py-16 px-6 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <div className={`mb-8 md:mb-10 ${isVisible("experiences") ? "animate-fade-in-up" : ""}`}>
            <p className="text-accent-amber font-semibold tracking-[0.15em] uppercase text-sm mb-3">
              Travel & activities
            </p>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold uppercase leading-tight !text-sand">
              Pick a mood for your Ubud day
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
            {DISCOVERY_CATEGORIES.map((cat, i) => (
              <Link
                key={cat.id}
                href={cat.href}
                className={`group border border-sand/15 px-5 py-6 hover:border-accent-amber/60 hover:bg-white/5 transition-all ${isVisible("experiences") ? "animate-fade-in-up" : ""}`}
                style={{ animationDelay: `${i * 0.08}s` }}
              >
                <p className="font-display text-xl uppercase font-bold mb-2 group-hover:text-accent-amber transition-colors">
                  {cat.label}
                </p>
                <p className="text-sm text-sand/70 leading-relaxed mb-4">{cat.blurb}</p>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-accent-amber">
                  Explore <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ TOP PICKS ═══ */}
      <section id="top-picks" data-animate className="section-atmosphere py-20 md:py-28 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className={`mb-12 md:mb-14 max-w-2xl ${isVisible("top-picks") ? "animate-fade-in-up" : ""}`}>
            <p className="text-accent-gold-dark font-semibold tracking-[0.15em] uppercase text-sm mb-4">
              Handpicked
            </p>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-brand-green uppercase leading-tight mb-4">
              Top picks near Ubud
            </h2>
            <p className="text-lg text-brand-green-light">
              Start with ATV + Ayung rafting — then Sedang ATV solo, private Batur jeep, Tumang cooking, and Pejeng cycling.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 md:gap-10">
            {topPicks.map((tour) => (
              <ExperienceCard key={tour.id} tour={tour} />
            ))}
          </div>
        </div>
      </section>

      {/* ═══ DAY PACKAGES ═══ */}
      <section id="packages" data-animate className="bg-sand py-20 md:py-28 px-6 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <div className={`mb-12 ${isVisible("packages") ? "animate-fade-in-up" : ""}`}>
            <p className="text-accent-gold-dark font-semibold tracking-[0.15em] uppercase text-sm mb-4">
              Stack your day
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-brand-green uppercase leading-tight mb-4">
              Tour packages
            </h2>
            <p className="text-brand-green-light max-w-2xl">
              Same-day combos and private circuits with inclusions spelled out before WhatsApp.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {packages.map((pkg, i) => (
              <article
                key={pkg.id}
                className={`border border-brand-green/10 p-6 md:p-8 flex flex-col ${isVisible("packages") ? "animate-fade-in-up" : ""}`}
                style={{ animationDelay: `${i * 0.06}s` }}
              >
                <p className="text-xs font-bold uppercase tracking-wider text-accent-gold-dark mb-2">
                  {pkg.tagline}
                </p>
                <h3 className="font-display text-2xl font-bold uppercase text-brand-green mb-2">
                  {pkg.name}
                </h3>
                <p className="text-sm text-brand-green-light leading-relaxed mb-4 flex-1">
                  {pkg.description}
                </p>
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-brand-green-light mb-1">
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
                      <p className="text-2xl font-bold text-brand-green">
                        IDR {pkg.priceFrom.toLocaleString("id-ID")}
                      </p>
                    )}
                  </div>
                  {pkg.kind === "combo" ? (
                    <button
                      type="button"
                      onClick={() => openComboBooking(pkg.id)}
                      className="shrink-0 h-11 px-5 bg-brand-green text-sand text-sm font-bold uppercase tracking-wider hover:bg-ink-soft transition-colors"
                    >
                      Book package
                    </button>
                  ) : (
                    <Link
                      href={pkg.href}
                      className="shrink-0 inline-flex items-center h-11 px-5 bg-brand-green text-sand text-sm font-bold uppercase tracking-wider hover:bg-ink-soft transition-colors"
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
            className="py-16 md:py-24 px-6 lg:px-12 border-t border-brand-green/8"
          >
            <div className="max-w-7xl mx-auto">
              <div className={`mb-10 max-w-2xl ${isVisible(section.anchor) ? "animate-fade-in-up" : ""}`}>
                <p className="text-accent-gold-dark font-semibold tracking-[0.15em] uppercase text-sm mb-3">
                  {section.eyebrow}
                </p>
                <h2 className="font-display text-3xl md:text-5xl font-bold text-brand-green uppercase leading-tight mb-3">
                  {section.title}
                </h2>
                <p className="text-brand-green-light">{section.subtitle}</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                {items.map((tour) => (
                  <ExperienceCard key={tour.id} tour={tour} />
                ))}
              </div>
            </div>
          </section>
        )
      })}

      {/* ═══ QUICK BOOK ADVENTURES (WhatsApp-ready SKUs) ═══ */}
      <section id="adventures" data-animate className="section-atmosphere py-20 md:py-28 px-6 lg:px-12 w-full">
        <div className="max-w-7xl mx-auto">
          <div className={`text-center mb-14 ${isVisible("adventures") ? "animate-fade-in-up" : ""}`}>
            <p className="text-accent-gold-dark font-semibold tracking-[0.15em] uppercase text-sm mb-4">
              Instant WhatsApp booking
            </p>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-brand-green uppercase leading-tight mb-4">
              Core activity packages
            </h2>
            <p className="text-lg text-brand-green-light max-w-2xl mx-auto">
              Ricefield cycling with free Ubud pickup, a private Mount Batur jeep, plus ATV and river days — book in minutes on WhatsApp.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {ADVENTURES.map((adv, i) => {
              const IconComponent = ADVENTURE_ICONS[adv.id] ?? Compass
              const isCycling = adv.id === "cycling"
              const price = isCycling ? CYCLING_PROMO_IDR : getPromoListPrice(adv.id)
              const original = isCycling ? CYCLING_LIST_IDR : getListPrice(adv.id)
              return (
                <article
                  key={adv.id}
                  className={`adventure-card bg-white overflow-hidden relative group border border-brand-green/8 ${isVisible("adventures") ? "animate-fade-in-up" : ""}`}
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  <div className="relative h-56 md:h-64 overflow-hidden">
                    <Image
                      src={adv.image}
                      alt={adv.imageAlt}
                      width={800}
                      height={512}
                      sizes="(max-width: 768px) 100vw, 50vw"
                      loading="lazy"
                      className="adventure-card-image w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-green/50 to-transparent" />
                    <div className="absolute top-4 right-4">
                      <PromoPrice price={price} originalPrice={original} variant="badge" from />
                    </div>
                    {(adv.id === "jeep-sunrise" || adv.id === "kintamani-day") ? (
                      <div className="absolute top-4 left-4 bg-accent-gold text-white text-xs font-bold px-3 py-1 uppercase tracking-wider">
                        Private
                      </div>
                    ) : isCycling ? (
                      <div className="absolute top-4 left-4 bg-brand-green text-sand text-xs font-bold px-3 py-1 uppercase tracking-wider">
                        Promo
                      </div>
                    ) : null}
                    <div className="absolute bottom-4 left-4 flex items-center gap-2 text-sand text-sm font-medium">
                      <Clock3 className="w-4 h-4" />
                      <span>{adv.duration}</span>
                    </div>
                    <div className="absolute bottom-4 right-4 w-12 h-12 rounded-full bg-accent-gold text-white flex items-center justify-center shadow-lg">
                      <IconComponent className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="p-6 md:p-8">
                    <h3 className="text-2xl font-bold text-brand-green font-display uppercase mb-1">
                      {adv.name}
                    </h3>
                    <span className="text-sm text-brand-green-light font-medium">
                      {adv.tagline} · {adv.paxLabel}
                    </span>
                    <p className="text-brand-green-light text-sm leading-relaxed mt-4 mb-6">
                      {adv.description}
                    </p>
                    <div className="flex flex-wrap gap-x-4 gap-y-2 mb-6">
                      {adv.highlights.map((h) => (
                        <span key={h} className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-green">
                          <Check className="w-3.5 h-3.5 text-accent-gold" />
                          {h}
                        </span>
                      ))}
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <Link
                        href={`/tours/${adv.tourSlug}`}
                        onClick={() => notifyActivityClick(adv.name, "view-details")}
                        className="w-full flex items-center justify-center gap-2 h-12 border-2 border-brand-green/15 text-brand-green font-bold text-sm uppercase tracking-wider hover:border-brand-green/30 hover:bg-sand transition-colors"
                      >
                        View Details
                      </Link>
                      <button
                        type="button"
                        onClick={() => openBooking(adv.id)}
                        className="w-full flex items-center justify-center gap-2 h-12 bg-brand-green text-sand font-bold text-sm uppercase tracking-wider hover:bg-ink-soft transition-colors"
                      >
                        {(adv.id === "jeep-sunrise" || adv.id === "kintamani-day")
                          ? "Book private"
                          : "Book now"}{" "}
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>

          <article className="mt-8 border-2 border-accent-gold/50 bg-white p-6 md:p-8 flex flex-col md:flex-row md:items-end gap-6">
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
