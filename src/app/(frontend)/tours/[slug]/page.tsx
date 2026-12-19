import { notFound } from "next/navigation"
import type { Metadata } from "next"
import Link from "next/link"
import { Car, Check, Clock, MapPin } from "lucide-react"
import TravelerRecommendBadge from "@/components/TravelerRecommendBadge"
import InsuranceBadge, { isInsuredTour } from "@/components/InsuranceBadge"
import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import TourBookingCard from "@/components/TourBookingCard"
import AtvArenaMeetNote from "@/components/AtvArenaMeetNote"
import { isAtvArenaTour } from "@/lib/atvArena"
import PayOnSpotNote from "@/components/PayOnSpotNote"
import { isPayOnSpotTour } from "@/data/payOnSpot"
import PrivateShuttleNote from "@/components/PrivateShuttleNote"
import { getPrivateShuttleMode } from "@/data/privateShuttle"
import AtvPremiumShowcase from "@/components/AtvPremiumShowcase"
import GroupPurificationShowcase from "@/components/GroupPurificationShowcase"
import AtvWorthItSection from "@/components/AtvWorthItSection"
import CyclingWorthItSection from "@/components/CyclingWorthItSection"
import ActivityWorthItSection from "@/components/ActivityWorthItSection"
import ActivityPriceCompare, { type ActivityCompareId } from "@/components/ActivityPriceCompare"
import KecakVenueBlock from "@/components/KecakVenueBlock"
import SwingHeavenShuttleMustLabel from "@/components/SwingHeavenShuttleMustLabel"
import TourItinerary, { TourIncludedLists } from "@/components/TourItinerary"
import { TourPhotoMosaic } from "@/components/TourPhotoGrid"
import TourHeroVideos from "@/components/TourHeroVideos"
import CookingGeoBlock from "@/components/CookingGeoBlock"
import JeepGeoBlock from "@/components/JeepGeoBlock"
import ActivityGeoBlock from "@/components/ActivityGeoBlock"
import DirtBikePackageNav from "@/components/DirtBikePackageNav"
import UbudDayMixBlock from "@/components/UbudDayMixBlock"
import { UBUD_DAY_MIX_TOUR_SLUG } from "@/data/ubudDayMix"
import {
  getAllTourSlugs,
  getTourBySlug,
  getTourCategoryLabel,
  type Tour,
} from "@/data/tours"
import { SITE_NAME, SITE_URL } from "@/lib/seo"
import { formatIdr } from "@/lib/whatsapp"
import {
  COOKING_CLASS_PRICE_IDR,
  COOKING_CLASS_PRIVATE_SOLO_IDR,
  COOKING_CLASS_STANDARD_PRICE_IDR,
} from "@/data/cultureSales"
import {
  COOKING_GEO_ENTITY,
  COOKING_GEO_FAQS,
  COOKING_GEO_TLDR,
  COOKING_GEO_UPDATED,
} from "@/data/cookingGeo"
import {
  JEEP_GEO_ENTITY,
  JEEP_GEO_FAQS,
  JEEP_GEO_TLDR,
  JEEP_GEO_UPDATED,
} from "@/data/jeepGeo"
import { GEO_UPDATED } from "@/data/geoContent"
import { getGroupPricedTour } from "@/data/groupPricedTours"
import {
  GUIDE_EXTRA_HOUR_IDR,
  GUIDE_LANGUAGES,
  GUIDE_ONLY_HOURS,
  GUIDE_OUTSIDE_DRIVER_IDR,
  GUIDE_UBUD_WITH_DRIVER_IDR,
  GUIDE_WITH_DRIVER_LANGUAGES,
  guideWithDriverTotalIdr,
  JAPANESE_GUIDE_SLUG,
  LICENSED_GUIDE_PRICES_IDR,
  LICENSED_GUIDE_SLUG,
} from "@/data/licensedGuide"
import {
  ATV_PREMIUM_DISCOUNT_PERCENT,
  ALL_ATV_PREMIUM_PACKAGES,
  ATV_PREMIUM_PACKAGES,
  ATV_PREMIUM_SELF_MEET_PACKAGES,
  ATV_PREMIUM_SLUG,
  ATV_RAFTING_HIACE_PACKAGES,
  ATV_RAFTING_PREMIUM_PACKAGES,
} from "@/data/atvPremium"
import {
  GROUP_PURIFICATION_PACKAGES,
  GROUP_PURIFICATION_SLUG,
} from "@/data/groupPurification"
import { ACTIVITY_GEO_UPDATED, getActivityGeo } from "@/data/activityGeo"
import { getTourPageKeywords } from "@/data/activityKeywords"
import { CYCLING_LIST_IDR, CYCLING_PROMO_IDR, PICKUP_FEE_IDR, TIER_PRICES_IDR } from "@/lib/pricing"
import { getTourHostNote, getTourRelatedGuides } from "@/data/tourGuides"
import { GIRLS_TRIP_SLUG } from "@/data/girlsTrip"
import {
  MOTORBIKE_DESTINATIONS,
  MOTORBIKE_EAST_IDR,
  MOTORBIKE_EAST_LIST_IDR,
  MOTORBIKE_PRICE_ARTICLE_SLUG,
  MOTORBIKE_TRIP_SLUG,
  MOTORBIKE_UBUD_IDR,
  MOTORBIKE_UBUD_LIST_IDR,
} from "@/data/motorbikeTrip"
import { ORIGIN_MARKET_ARTICLE_SLUG, ORIGIN_TOURIST_TYPES } from "@/data/originMarkets"
import {
  GRIYA_BEJI_ADMISSION_INTL_IDR,
  GRIYA_BEJI_HEALING_IDR,
  GRIYA_BEJI_PALM_READING_IDR,
  GRIYA_BEJI_PURIFICATION_IDR,
} from "@/data/griyaBeji"

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  return getAllTourSlugs().map((slug) => ({ slug }))
}

function isCookingTour(tour: Tour) {
  return tour.slug === "balinese-cooking-class"
}

function isJeepTour(tour: Tour) {
  return tour.slug === "batur-sunrise-jeep-tour"
}

function isLuwakTour(tour: Tour) {
  return tour.slug === "luwak-coffee-plantation"
}

function isAtvTour(tour: Tour) {
  return tour.slug === "bali-atv-adventure"
}

function isSwingTour(tour: Tour) {
  return tour.slug === "swing-heaven-bali"
}

function isAlohaSwingTour(tour: Tour) {
  return tour.slug === "aloha-ubud-swing"
}

function isRequiredShuttleTour(tour: Tour) {
  return isSwingTour(tour) || isAlohaSwingTour(tour)
}

function isMotorbikeTour(tour: Tour) {
  return tour.slug === MOTORBIKE_TRIP_SLUG
}

function isCyclingTour(tour: Tour) {
  return tour.slug === "ubud-ricefield-cycling-tour"
}

function priceCompareId(tour: Tour): ActivityCompareId | null {
  switch (tour.slug) {
    case "bali-atv-adventure":
    case "atv-rafting-combo":
    case "atv-premium-package-bali":
      return "atv"
    case "whitewater-rafting":
      return "rafting"
    case "canyon-tubing":
      return "tubing"
    case "batur-sunrise-jeep-tour":
      return "jeep"
    case "luwak-coffee-plantation":
      return "luwak"
    case "full-day-ubud-tour":
      return "full-day"
    case "half-day-ubud-tanah-lot-tour":
      return "half-day"
    case "bali-motorbike-traveling-trip":
      return "motorbike"
    case "utv-buggy-bali-adventure":
      return "utv"
    case "ubud-kecak-dance":
      return "kecak"
    default:
      return null
  }
}

function isRaftingTour(tour: Tour) {
  return tour.slug === "whitewater-rafting"
}

function isGriyaTour(tour: Tour) {
  return tour.slug === "griya-beji-waterfall"
}

function isAtvQaTour(tour: Tour) {
  return isAtvTour(tour) || tour.slug === "atv-rafting-combo"
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const tour = getTourBySlug(slug)

  if (!tour) return { title: "Tour Not Found" }

  const title = tour.seoTitle ?? tour.title
  const description = tour.seoDescription ?? tour.shortDescription
  // seoTitle is already a complete SERP string (≤60). Absolute avoids
  // `| Sekar Bali Activity` from the root template truncating price/CTA.
  const keywords = getTourPageKeywords(tour.slug)

  const ogImage = {
    url: tour.heroImage.url,
    alt: tour.heroImage.alt,
    ...(tour.heroImage.width ? { width: tour.heroImage.width } : {}),
    ...(tour.heroImage.height ? { height: tour.heroImage.height } : {}),
  }

  return {
    title: tour.seoTitle ? { absolute: tour.seoTitle } : title,
    description,
    keywords,
    alternates: {
      canonical: `/tours/${tour.slug}`,
    },
    openGraph: {
      title,
      description,
      url: `${SITE_URL}/tours/${tour.slug}`,
      images: [ogImage],
      type: "website",
      siteName: SITE_NAME,
      locale: tour.slug === JAPANESE_GUIDE_SLUG ? "ja_JP" : "en_US",
    },
    twitter: {
      card: "summary_large_image",
      site: "@sekarbaliactivity",
      title,
      description,
      images: [tour.heroImage.url],
    },
    other: isCookingTour(tour)
      ? {
          "geo.region": "ID-BA",
          "geo.placename": "Ubud, Bali",
        }
      : isJeepTour(tour)
        ? {
            "geo.region": "ID-BA",
            "geo.placename": "Kintamani, Mount Batur, Bali",
          }
        : isLuwakTour(tour)
          ? {
              "geo.region": "ID-BA",
              "geo.placename": "Tampaksiring, Ubud, Bali",
            }
          : getActivityGeo(tour.slug)
            ? {
                "geo.region": "ID-BA",
                "geo.placename": getActivityGeo(tour.slug)!.placename,
              }
            : undefined,
  }
}

function hoursToIso(hours: number): string {
  const wholeHours = Math.floor(hours)
  const minutes = Math.round((hours - wholeHours) * 60)
  if (minutes === 0) return `PT${wholeHours}H`
  if (wholeHours === 0) return `PT${minutes}M`
  return `PT${wholeHours}H${minutes}M`
}

function durationToIso(duration: string): string | undefined {
  const range = duration.match(/(\d+(?:\.\d+)?)\s*[–-]\s*(\d+(?:\.\d+)?)\s*Hours?/i)
  if (range) return hoursToIso(parseFloat(range[2]))
  const single = duration.match(/(\d+(?:\.\d+)?)\s*Hours?/i)
  if (single) return hoursToIso(parseFloat(single[1]))
  const half = duration.match(/Half\s*Day/i)
  if (half) return "PT4H"
  const full = duration.match(/Full\s*Day/i)
  if (full) return "PT8H"
  return undefined
}

function buildTourSchema(tour: Tour) {
  const cooking = isCookingTour(tour)
  const jeep = isJeepTour(tour)
  const isoDuration = durationToIso(tour.duration)
  const base = {
    "@context": "https://schema.org",
    "@type": cooking || jeep || isMotorbikeTour(tour) || isRaftingTour(tour) || isGriyaTour(tour) ? (["TouristTrip", "Product"] as const) : "TouristTrip",
    "@id": `${SITE_URL}/tours/${tour.slug}#trip`,
    name: tour.title,
    description: cooking
      ? COOKING_GEO_TLDR
      : jeep
        ? JEEP_GEO_TLDR
        : (getActivityGeo(tour.slug)?.tldr ?? tour.seoDescription ?? tour.shortDescription),
    keywords: getTourPageKeywords(tour.slug)?.join(", "),
    image: {
      "@type": "ImageObject",
      url: tour.heroImage.url.startsWith("http")
        ? tour.heroImage.url
        : `${SITE_URL}${tour.heroImage.url}`,
      width: tour.heroImage.width ?? 1200,
      height: tour.heroImage.height ?? 630,
      caption: tour.heroImage.alt,
    },
    url: `${SITE_URL}/tours/${tour.slug}`,
    ...(isoDuration ? { duration: isoDuration } : {}),
    touristType: cooking
      ? ["Couples", "Families", "Food travelers", "Culture travelers"]
      : tour.slug === "batur-sunrise-jeep-tour"
        ? ["Couples", "Families", "Non-hikers", "Hikers", "Sunrise photographers", "Sunset photographers"]
        : tour.slug === "luwak-coffee-plantation"
          ? ["Couples", "Families", "Food travelers", "Culture travelers"]
          : tour.slug === "tirta-empu-purification"
            ? ["Couples", "Families", "Culture travelers", "Spiritual travelers"]
          : isMotorbikeTour(tour)
            ? ["Couples", "Friends", "Scooter riders", "Photographers", ...ORIGIN_TOURIST_TYPES]
          : isGriyaTour(tour)
            ? ["Couples", "Families", "Culture travelers", "Spiritual travelers"]
          : ["Couples", "Families", "Adventure seekers"],
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: {
      "@type": "Place",
      name: cooking
        ? COOKING_GEO_ENTITY.area
        : tour.slug === "bali-atv-adventure"
          ? "Sedang, Abiansemal, Badung, Bali"
          : tour.slug === "batur-sunrise-jeep-tour"
            ? "Kintamani, Mount Batur, Bali"
          : tour.slug === "tirta-empu-purification"
            ? "Pura Tirta Empul, Tampaksiring, Gianyar, Bali"
          : isMotorbikeTour(tour)
            ? "Ubud, Kintamani, North, South and East Bali"
          : isGriyaTour(tour)
            ? "Punggul, Abiansemal, Ubud, Bali"
          : tour.area ?? "Ubud, Bali",
    },
    ...(tour.venue
      ? {
          location: {
            "@type": "Place",
            name: tour.venue,
          },
        }
      : {}),
    itinerary: tour.itinerary.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.title,
      description: item.description,
    })),
  }

  if (jeep) {
    const perPerson = (price: number, minGuests: number) => ({
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price,
        priceCurrency: "IDR",
        unitText: "per person",
      },
      eligibleQuantity: {
        "@type": "QuantitativeValue",
        minValue: minGuests,
        unitText: "guests",
      },
    })
    return {
      ...base,
      category: "Sightseeing Tours",
      offers: {
        "@type": "AggregateOffer",
        lowPrice: JEEP_GEO_ENTITY.trackingGroupPerPersonIdr,
        highPrice: TIER_PRICES_IDR["kintamani-day"][1],
        priceCurrency: "IDR",
        offerCount: 5,
        availability: "https://schema.org/InStock",
        url: `${SITE_URL}/tours/${tour.slug}`,
        offers: [
          {
            "@type": "Offer",
            name: "Sit-in private jeep — 2 guests (minimum)",
            price: JEEP_GEO_ENTITY.pairPerPersonIdr,
            priceCurrency: "IDR",
            ...perPerson(JEEP_GEO_ENTITY.pairPerPersonIdr, 2),
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}/tours/${tour.slug}`,
          },
          {
            "@type": "Offer",
            name: "Tracking jeep — 2 guests (minimum)",
            price: JEEP_GEO_ENTITY.trackingPairPerPersonIdr,
            priceCurrency: "IDR",
            ...perPerson(JEEP_GEO_ENTITY.trackingPairPerPersonIdr, 2),
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}/tours/${tour.slug}`,
          },
          {
            "@type": "Offer",
            name: "Sit-in private jeep — 3+ guests sharing",
            price: JEEP_GEO_ENTITY.sitinGroupPerPersonIdr,
            priceCurrency: "IDR",
            ...perPerson(JEEP_GEO_ENTITY.sitinGroupPerPersonIdr, 3),
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}/tours/${tour.slug}`,
          },
          {
            "@type": "Offer",
            name: "Tracking jeep — 3+ guests sharing",
            price: JEEP_GEO_ENTITY.trackingGroupPerPersonIdr,
            priceCurrency: "IDR",
            ...perPerson(JEEP_GEO_ENTITY.trackingGroupPerPersonIdr, 3),
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}/tours/${tour.slug}`,
          },
          {
            "@type": "Offer",
            name: "Private Kintamani Day (jeep or tracking)",
            price: TIER_PRICES_IDR["kintamani-day"][1],
            priceCurrency: "IDR",
            ...perPerson(TIER_PRICES_IDR["kintamani-day"][1], 2),
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}/tours/${tour.slug}`,
          },
        ],
      },
    }
  }

  if (cooking) {
    return {
      ...base,
      instructor: { "@id": `${SITE_URL}/tours/balinese-cooking-class#chef` },
      brand: {
        "@type": "Brand",
        name: "Tumang Bali",
      },
      category: "Food & Workshops",
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: COOKING_GEO_ENTITY.ratingValue,
        reviewCount: COOKING_GEO_ENTITY.reviewCount,
        bestRating: 5,
        worstRating: 1,
      },
      offers: {
        "@type": "AggregateOffer",
        lowPrice: COOKING_GEO_ENTITY.sharedPriceIdr,
        highPrice: COOKING_GEO_ENTITY.privateCoupleIdr,
        priceCurrency: "IDR",
        offerCount: 4,
        availability: "https://schema.org/InStock",
        url: `${SITE_URL}/tours/${tour.slug}`,
        offers: [
          {
            "@type": "Offer",
            name: "Shared morning class (market tour)",
            price: COOKING_GEO_ENTITY.sharedPriceIdr,
            priceCurrency: "IDR",
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}/book?activity=balinese-cooking-class`,
          },
          {
            "@type": "Offer",
            name: "Shared afternoon class",
            price: COOKING_GEO_ENTITY.sharedPriceIdr,
            priceCurrency: "IDR",
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}/book?activity=balinese-cooking-class`,
          },
          {
            "@type": "Offer",
            name: "Private class (1 guest)",
            price: COOKING_GEO_ENTITY.privateSoloIdr,
            priceCurrency: "IDR",
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}/book?activity=balinese-cooking-class`,
          },
          {
            "@type": "Offer",
            name: "Private class (2 guests)",
            price: COOKING_GEO_ENTITY.privateCoupleIdr,
            priceCurrency: "IDR",
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}/book?activity=balinese-cooking-class`,
          },
        ],
      },
    }
  }

  if (isAtvTour(tour)) {
    return {
      ...base,
      location: {
        "@type": "Place",
        name: tour.venue ?? "All New Bali Adventure, Sedang",
      },
      offers: {
        "@type": "AggregateOffer",
        name: tour.title,
        lowPrice: String(tour.basePrice),
        highPrice: String(TIER_PRICES_IDR["tandem-atv"][0]),
        priceCurrency: "IDR",
        offerCount: 2,
        availability: "https://schema.org/InStock",
        url: `${SITE_URL}/tours/${tour.slug}`,
        description: tour.included.join(", "),
        offers: [
          {
            "@type": "Offer",
            name: "Single ATV Ride",
            price: String(tour.basePrice),
            priceCurrency: "IDR",
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}/tours/${tour.slug}`,
          },
          {
            "@type": "Offer",
            name: "Tandem ATV Ride",
            price: String(TIER_PRICES_IDR["tandem-atv"][0]),
            priceCurrency: "IDR",
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}/tours/${tour.slug}`,
          },
        ],
      },
    }
  }

  if (isGriyaTour(tour)) {
    return {
      ...base,
      touristType: ["Couples", "Families", "Culture travelers", "Spiritual travelers"],
      offers: {
        "@type": "AggregateOffer",
        name: tour.title,
        lowPrice: String(GRIYA_BEJI_PURIFICATION_IDR),
        highPrice: String(GRIYA_BEJI_HEALING_IDR),
        priceCurrency: "IDR",
        offerCount: 5,
        availability: "https://schema.org/InStock",
        url: `${SITE_URL}/tours/${tour.slug}`,
        description: tour.included.join(", "),
        offers: [
          {
            "@type": "Offer",
            name: "Waterfall purification (melukat)",
            price: String(GRIYA_BEJI_PURIFICATION_IDR),
            priceCurrency: "IDR",
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}/tours/${tour.slug}`,
            description: "Per person · offerings, prayer, spring-fed pool · gate admission extra",
          },
          {
            "@type": "Offer",
            name: "Palm reading",
            price: String(GRIYA_BEJI_PALM_READING_IDR),
            priceCurrency: "IDR",
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}/tours/${tour.slug}`,
            description: "Per person · hands + birth date · book ahead",
          },
          {
            "@type": "Offer",
            name: "Mental healing therapy",
            price: String(GRIYA_BEJI_HEALING_IDR),
            priceCurrency: "IDR",
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}/tours/${tour.slug}`,
            description: "Per person · guided relaxation · not a medical clinic",
          },
          {
            "@type": "Offer",
            name: "International admission",
            price: String(GRIYA_BEJI_ADMISSION_INTL_IDR),
            priceCurrency: "IDR",
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}/tours/${tour.slug}`,
            description: "Extra at the gate · domestic IDR 20,000",
          },
          {
            "@type": "Offer",
            name: "Hotel pickup (optional)",
            price: String(PICKUP_FEE_IDR),
            priceCurrency: "IDR",
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}/tours/${tour.slug}`,
            description: "Once per booking · or self-meet at Jl. Mawar, Desa Punggul",
          },
        ],
      },
    }
  }

  if (isRaftingTour(tour)) {
    const [raftList, raftTwoPlus] = TIER_PRICES_IDR.rafting
    return {
      ...base,
      touristType: ["Couples", "Families", "Friends", "Adventure seekers"],
      offers: {
        "@type": "AggregateOffer",
        name: tour.title,
        lowPrice: String(raftTwoPlus),
        highPrice: String(raftList),
        priceCurrency: "IDR",
        offerCount: 3,
        availability: "https://schema.org/InStock",
        url: `${SITE_URL}/tours/${tour.slug}`,
        description: tour.included.join(", "),
        offers: [
          {
            "@type": "Offer",
            name: "Ayung rafting — 2+ guests",
            price: String(raftTwoPlus),
            priceCurrency: "IDR",
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}/tours/${tour.slug}`,
            description: "Per person · minimum 2 · lunch, gear, crew, insurance",
          },
          {
            "@type": "Offer",
            name: "Ayung rafting — list",
            price: String(raftList),
            priceCurrency: "IDR",
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}/tours/${tour.slug}`,
            description: "Per person · same Class II–III run · lunch included",
          },
          {
            "@type": "Offer",
            name: "Hotel pickup (optional)",
            price: String(PICKUP_FEE_IDR),
            priceCurrency: "IDR",
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}/tours/${tour.slug}`,
            description: "Once per booking · or self-meet at the Ayung put-in",
          },
        ],
      },
    }
  }

  if (isMotorbikeTour(tour)) {
    return {
      ...base,
      touristType: ["Couples", "Friends", "Scooter riders", "Photographers", ...ORIGIN_TOURIST_TYPES],
      offers: {
        "@type": "AggregateOffer",
        name: tour.title,
        lowPrice: String(MOTORBIKE_UBUD_IDR),
        highPrice: String(MOTORBIKE_EAST_IDR),
        priceCurrency: "IDR",
        offerCount: MOTORBIKE_DESTINATIONS.length,
        availability: "https://schema.org/InStock",
        url: `${SITE_URL}/tours/${tour.slug}`,
        description: tour.included.join(", "),
        offers: MOTORBIKE_DESTINATIONS.map((dest) => ({
          "@type": "Offer",
          name: dest.name,
          price: String(dest.priceIdr),
          priceCurrency: "IDR",
          availability: "https://schema.org/InStock",
          url: `${SITE_URL}/tours/${tour.slug}`,
          description: `Per scooter · tickets not included · ${dest.stops}`,
        })),
      },
    }
  }

  if (isSwingTour(tour)) {
    return {
      ...base,
      touristType: ["Couples", "Families", "Photographers", "Adventure seekers"],
      location: {
        "@type": "Place",
        name: tour.venue ?? "Swing Heaven Bali, Bongkasa",
      },
      offers: {
        "@type": "AggregateOffer",
        name: tour.title,
        lowPrice: String(TIER_PRICES_IDR["swing-heaven"][0]),
        highPrice: String(TIER_PRICES_IDR["swing-heaven-lunch"][0]),
        priceCurrency: "IDR",
        offerCount: 2,
        availability: "https://schema.org/InStock",
        url: `${SITE_URL}/tours/${tour.slug}`,
        description: tour.included.join(", "),
        offers: [
          {
            "@type": "Offer",
            name: "Swing Heaven Package (no lunch)",
            price: String(TIER_PRICES_IDR["swing-heaven"][0]),
            priceCurrency: "IDR",
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}/tours/${tour.slug}`,
          },
          {
            "@type": "Offer",
            name: "Swing Heaven Package + lunch",
            price: String(TIER_PRICES_IDR["swing-heaven-lunch"][0]),
            priceCurrency: "IDR",
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}/tours/${tour.slug}`,
          },
        ],
      },
    }
  }

  if (isAlohaSwingTour(tour)) {
    return {
      ...base,
      touristType: ["Couples", "Families", "Photographers", "Adventure seekers"],
      location: {
        "@type": "Place",
        name: tour.venue ?? "Aloha Ubud Swing, Tegallalang",
      },
      offers: {
        "@type": "AggregateOffer",
        name: tour.title,
        lowPrice: String(TIER_PRICES_IDR["aloha-ubud-swing-entrance"][0]),
        highPrice: String(TIER_PRICES_IDR["aloha-ubud-swing"][0]),
        priceCurrency: "IDR",
        offerCount: 2,
        availability: "https://schema.org/InStock",
        url: `${SITE_URL}/tours/${tour.slug}`,
        description: tour.included.join(", "),
        offers: [
          {
            "@type": "Offer",
            name: "Aloha Active Package 1 (8 activities)",
            price: String(TIER_PRICES_IDR["aloha-ubud-swing"][0]),
            priceCurrency: "IDR",
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}/tours/${tour.slug}`,
          },
          {
            "@type": "Offer",
            name: "Aloha Entrance Package (chicken nest only)",
            price: String(TIER_PRICES_IDR["aloha-ubud-swing-entrance"][0]),
            priceCurrency: "IDR",
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}/tours/${tour.slug}`,
          },
        ],
      },
    }
  }

  const groupPricing = getGroupPricedTour(tour.slug)
  if (groupPricing) {
    const tiers = groupPricing.tiersIdr
    return {
      ...base,
      offers: {
        "@type": "AggregateOffer",
        name: tour.title,
        lowPrice: String(tiers[tiers.length - 1]),
        highPrice: String(tiers[0]),
        priceCurrency: "IDR",
        offerCount: tiers.length,
        availability: "https://schema.org/InStock",
        url: `${SITE_URL}/tours/${tour.slug}`,
        description: tour.included.join(", "),
        offers: tiers.map((price, i) => {
          const guests = i + 1
          const isLast = i === tiers.length - 1
          return {
            "@type": "Offer",
            name: `${isLast ? `${guests}+ guests` : `${guests} guest${guests === 1 ? "" : "s"}`} — per person`,
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              price,
              priceCurrency: "IDR",
              unitText: "per person",
            },
            eligibleQuantity: {
              "@type": "QuantitativeValue",
              minValue: guests,
              ...(isLast ? {} : { maxValue: guests }),
              unitText: "guests",
            },
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}/tours/${tour.slug}`,
          }
        }),
        addOn: groupPricing.guideAddons.map((guide) => ({
          "@type": "Offer",
          name: guide.label,
          description: "Once per booking — joins the whole tour",
          price: guide.perPerson,
          priceCurrency: "IDR",
        })),
      },
    }
  }

  if (tour.slug === ATV_PREMIUM_SLUG) {
    const prices = ALL_ATV_PREMIUM_PACKAGES.map((pkg) => pkg.priceIdr)
    return {
      ...base,
      offers: {
        "@type": "AggregateOffer",
        name: tour.title,
        lowPrice: String(Math.min(...prices)),
        highPrice: String(Math.max(...prices)),
        priceCurrency: "IDR",
        offerCount: ALL_ATV_PREMIUM_PACKAGES.length,
        availability: "https://schema.org/InStock",
        url: `${SITE_URL}/tours/${tour.slug}`,
        description: tour.included.join(", "),
        offers: ALL_ATV_PREMIUM_PACKAGES.map((pkg) => ({
          "@type": "Offer",
          name: `${pkg.name} — ${pkg.lineup}`,
          description: `${pkg.guests} guests · ${ATV_PREMIUM_DISCOUNT_PERCENT}% off booking the same parts separately`,
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: pkg.priceIdr,
            priceCurrency: "IDR",
            unitText: `per package, ${pkg.guests} guests`,
          },
          eligibleQuantity: {
            "@type": "QuantitativeValue",
            value: pkg.guests,
            unitText: "guests",
          },
          availability: "https://schema.org/InStock",
          url: `${SITE_URL}/tours/${tour.slug}`,
        })),
      },
    }
  }

  if (tour.slug === GROUP_PURIFICATION_SLUG) {
    const prices = GROUP_PURIFICATION_PACKAGES.map((pkg) => pkg.priceIdr)
    return {
      ...base,
      offers: {
        "@type": "AggregateOffer",
        name: tour.title,
        lowPrice: String(Math.min(...prices)),
        highPrice: String(Math.max(...prices)),
        priceCurrency: "IDR",
        offerCount: GROUP_PURIFICATION_PACKAGES.length,
        availability: "https://schema.org/InStock",
        url: `${SITE_URL}/tours/${tour.slug}`,
        description: tour.included.join(", "),
        offers: GROUP_PURIFICATION_PACKAGES.map((pkg) => ({
          "@type": "Offer",
          name: pkg.name,
          description: `${pkg.guests} guests · ${pkg.discountPercent}% off vs solo melukat rate`,
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: pkg.priceIdr,
            priceCurrency: "IDR",
            unitText: `per package, ${pkg.guests} guests`,
          },
          eligibleQuantity: {
            "@type": "QuantitativeValue",
            value: pkg.guests,
            unitText: "guests",
          },
          availability: "https://schema.org/InStock",
          url: `${SITE_URL}/tours/${tour.slug}`,
        })),
      },
    }
  }

  if (tour.slug === LICENSED_GUIDE_SLUG || tour.slug === JAPANESE_GUIDE_SLUG) {
    const languages =
      tour.slug === JAPANESE_GUIDE_SLUG
        ? GUIDE_LANGUAGES.filter((lang) => lang.key === "japanese")
        : GUIDE_LANGUAGES
    const withDriverKeys =
      tour.slug === JAPANESE_GUIDE_SLUG
        ? (["japanese"] as const)
        : GUIDE_WITH_DRIVER_LANGUAGES
    const guideOnlyOffers = languages.map((lang) => ({
      "@type": "Offer" as const,
      name: `${lang.name}-speaking licensed guide — ${GUIDE_ONLY_HOURS} hours (guide only)`,
      priceSpecification: {
        "@type": "UnitPriceSpecification" as const,
        price: LICENSED_GUIDE_PRICES_IDR[lang.key],
        priceCurrency: "IDR",
        unitText: `per booking, ${GUIDE_ONLY_HOURS} hours, guide only`,
      },
      availability: "https://schema.org/InStock",
      url: `${SITE_URL}/tours/${tour.slug}`,
    }))
    const withDriverOffers = withDriverKeys.map((key) => {
      const lang = GUIDE_LANGUAGES.find((l) => l.key === key)!
      return {
        "@type": "Offer" as const,
        name: `${lang.name}-speaking licensed guide + private driver — ${GUIDE_ONLY_HOURS} hours (Ubud area)`,
        priceSpecification: {
          "@type": "UnitPriceSpecification" as const,
          price: guideWithDriverTotalIdr(key, false),
          priceCurrency: "IDR",
          unitText: `per booking, ${GUIDE_ONLY_HOURS} hours, Ubud area with private driver`,
        },
        availability: "https://schema.org/InStock",
        url: `${SITE_URL}/tours/${tour.slug}`,
      }
    })
    const allOffers = [...guideOnlyOffers, ...withDriverOffers]
    const prices = allOffers.map((o) => o.priceSpecification.price)
    return {
      ...base,
      offers: {
        "@type": "AggregateOffer",
        name: tour.title,
        lowPrice: String(Math.min(...prices)),
        highPrice: String(Math.max(...prices)),
        priceCurrency: "IDR",
        offerCount: allOffers.length,
        availability: "https://schema.org/InStock",
        url: `${SITE_URL}/tours/${tour.slug}`,
        description: tour.included.join(", "),
        offers: allOffers,
        addOn: {
          "@type": "Offer",
          name: "Extra guide hour",
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: GUIDE_EXTRA_HOUR_IDR,
            priceCurrency: "IDR",
            unitText: "per hour",
          },
        },
      },
    }
  }

  return {
    ...base,
    offers: {
      "@type": "Offer",
      name: tour.title,
      price: tour.basePrice,
      priceCurrency: "IDR",
      availability: "https://schema.org/InStock",
      url: `${SITE_URL}/tours/${tour.slug}`,
      description: tour.included.join(", "),
    },
  }
}

function buildTourWebPageSchema(tour: Tour) {
  if (isCookingTour(tour)) return buildCookingWebPageSchema(tour)
  if (isJeepTour(tour)) return buildJeepWebPageSchema(tour)
  if (isMotorbikeTour(tour)) return buildMotorbikeWebPageSchema(tour)
  if (isRaftingTour(tour)) return buildRaftingWebPageSchema(tour)
  if (isGriyaTour(tour)) return buildGriyaWebPageSchema(tour)

  const significantLink = [
    tour.slug === GIRLS_TRIP_SLUG ? undefined : `${SITE_URL}/book?activity=${tour.slug}`,
    `${SITE_URL}/llms.txt`,
    `${SITE_URL}/pricing.md`,
    ...getTourRelatedGuides(tour.slug).map((guide) =>
      guide.href.startsWith("http") ? guide.href : `${SITE_URL}${guide.href}`,
    ),
  ].filter((href): href is string => Boolean(href))

  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}/tours/${tour.slug}#webpage`,
    url: `${SITE_URL}/tours/${tour.slug}`,
    name: tour.seoTitle ?? tour.title,
    description: tour.seoDescription ?? tour.shortDescription,
    keywords: getTourPageKeywords(tour.slug)?.join(", "),
    dateModified: GEO_UPDATED,
    inLanguage: "en-US",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/tours/${tour.slug}#trip` },
    significantLink,
  }
}

function buildCookingWebPageSchema(tour: Tour) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}/tours/${tour.slug}#webpage`,
    url: `${SITE_URL}/tours/${tour.slug}`,
    name: tour.seoTitle ?? tour.title,
    description: tour.seoDescription ?? tour.shortDescription,
    keywords: getTourPageKeywords(tour.slug)?.join(", "),
    dateModified: COOKING_GEO_UPDATED,
    inLanguage: "en-US",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: [
      { "@id": `${SITE_URL}/tours/${tour.slug}#trip` },
      { "@id": `${SITE_URL}/tours/balinese-cooking-class#chef` },
    ],
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: [".cooking-geo-tldr", ".cooking-geo-answer", ".geo-tldr"],
    },
    significantLink: [
      `${SITE_URL}/book?activity=balinese-cooking-class`,
      `${SITE_URL}/blog/cooking-class-ubud-price-2026-worth-it`,
      `${SITE_URL}/blog/vegetarian-vegan-cooking-class-ubud`,
      `${SITE_URL}/blog/morning-vs-afternoon-ubud-cooking-class`,
      `${SITE_URL}/blog/cycling-cooking-class-ubud-full-day-itinerary`,
      `${SITE_URL}/blog/inside-balinese-cooking-class-pejeng`,
      `${SITE_URL}/blog/ubud-hotel-pickup-bali-adventures-explained`,
      `${SITE_URL}/llms.txt`,
      `${SITE_URL}/pricing.md`,
      COOKING_GEO_ENTITY.moneyPage,
      COOKING_GEO_ENTITY.tripadvisorUrl,
    ],
  }
}

function buildCookingPersonSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE_URL}/tours/balinese-cooking-class#chef`,
    name: COOKING_GEO_ENTITY.chef,
    jobTitle: "Head Chef",
    description:
      "Head chef at Tumang Bali Cooking Class near Ubud. Teaches Base Genep, sate lilit, and 10+ dishes in English to a max of 8 guests.",
    url: COOKING_GEO_ENTITY.sekarUrl,
    worksFor: { "@id": `${SITE_URL}/#organization` },
    sameAs: [COOKING_GEO_ENTITY.tripadvisorUrl, COOKING_GEO_ENTITY.moneyPage],
  }
}

function buildCookingQaSchemas() {
  return COOKING_GEO_FAQS.map((item, index) => ({
    "@context": "https://schema.org",
    "@type": "Question",
    "@id": `${SITE_URL}/tours/balinese-cooking-class#qa-${index + 1}`,
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
      url: `${SITE_URL}/tours/balinese-cooking-class#cooking-geo`,
    },
  }))
}

function buildJeepWebPageSchema(tour: Tour) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}/tours/${tour.slug}#webpage`,
    url: `${SITE_URL}/tours/${tour.slug}`,
    name: tour.seoTitle ?? tour.title,
    description: tour.seoDescription ?? tour.shortDescription,
    keywords: getTourPageKeywords(tour.slug)?.join(", "),
    dateModified: JEEP_GEO_UPDATED,
    inLanguage: "en-US",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/tours/${tour.slug}#trip` },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: [".jeep-geo-tldr", ".jeep-geo-answer", ".geo-tldr"],
    },
    significantLink: [
      `${SITE_URL}/blog/mount-batur-sunrise-jeep-tour-guide-2026`,
      `${SITE_URL}/blog/mount-batur-sunrise-jeep-tour-price-guide-2026`,
      `${SITE_URL}/blog/mount-batur-jeep-vs-sunrise-trek`,
      `${SITE_URL}/blog/mount-batur-jeep-pickup-times-canggu-ubud-2026`,
      `${SITE_URL}/blog/mount-batur-jeep-tour-whats-included-2026`,
      `${SITE_URL}/blog/ubud-2-day-adventure-plan-jeep-atv-rafting-2026`,
      `${SITE_URL}/blog/mount-batur-sunrise-jeep-hot-spring-2026`,
      `${SITE_URL}/blog/mount-batur-jeep-tour-reviews-2026`,
      `${SITE_URL}/llms.txt`,
      `${SITE_URL}/pricing.md`,
      `${SITE_URL}/tours/balinese-cooking-class`,
      `${SITE_URL}/tours/ubud-ricefield-cycling-tour`,
    ],
  }
}

function buildMotorbikeWebPageSchema(tour: Tour) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}/tours/${tour.slug}#webpage`,
    url: `${SITE_URL}/tours/${tour.slug}`,
    name: tour.seoTitle ?? tour.title,
    description: tour.seoDescription ?? tour.shortDescription,
    keywords: getTourPageKeywords(tour.slug)?.join(", "),
    dateModified: ACTIVITY_GEO_UPDATED,
    inLanguage: "en-US",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/tours/${tour.slug}#trip` },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: [".motorbike-geo-tldr", ".motorbike-geo-answer", ".activity-geo-tldr", ".geo-tldr"],
    },
    significantLink: [
      `${SITE_URL}/book?activity=${tour.slug}`,
      `${SITE_URL}/planners/motorbike-tour-price`,
      `${SITE_URL}/blog/${MOTORBIKE_PRICE_ARTICLE_SLUG}`,
      `${SITE_URL}/blog/${ORIGIN_MARKET_ARTICLE_SLUG}`,
      `${SITE_URL}/blog/bali-motorbike-tour-vs-private-driver-2026`,
      `${SITE_URL}/blog/bali-scooter-tour-vs-atv-2026`,
      `${SITE_URL}/blog/bali-motorbike-tour-vs-dirt-bike-2026`,
      `${SITE_URL}/blog/ubud-waterfall-scooter-tour-2026`,
      `${SITE_URL}/blog/which-bali-wheels-2026`,
      `${SITE_URL}/tours/full-day-ubud-tour`,
      `${SITE_URL}/tours/bali-atv-adventure`,
      `${SITE_URL}/blog/things-to-do-near-ubud-2026`,
      `${SITE_URL}/llms.txt`,
      `${SITE_URL}/pricing.md`,
    ],
  }
}

function buildRaftingWebPageSchema(tour: Tour) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}/tours/${tour.slug}#webpage`,
    url: `${SITE_URL}/tours/${tour.slug}`,
    name: tour.seoTitle ?? tour.title,
    description: tour.seoDescription ?? tour.shortDescription,
    keywords: getTourPageKeywords(tour.slug)?.join(", "),
    dateModified: ACTIVITY_GEO_UPDATED,
    inLanguage: "en-US",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/tours/${tour.slug}#trip` },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: [".rafting-geo-tldr", ".rafting-geo-answer", ".activity-geo-tldr", ".geo-tldr"],
    },
    significantLink: [
      `${SITE_URL}/book?activity=${tour.slug}`,
      `${SITE_URL}/tours/atv-rafting-combo`,
      `${SITE_URL}/tours/canyon-tubing`,
      `${SITE_URL}/tours/bali-atv-adventure`,
      `${SITE_URL}/planners/hotel-pickup-checker`,
      `${SITE_URL}/blog/rafting-ubud-price-2026`,
      `${SITE_URL}/blog/bali-whitewater-rafting-near-ubud-guide`,
      `${SITE_URL}/blog/rafting-vs-tubing-vs-atv-near-ubud`,
      `${SITE_URL}/blog/atv-rafting-from-seminyak-canggu-kuta-2026`,
      `${SITE_URL}/blog/bali-atv-rafting-jeep-with-kids-2026`,
      `${SITE_URL}/llms.txt`,
      `${SITE_URL}/pricing.md`,
    ],
  }
}

function buildGriyaWebPageSchema(tour: Tour) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${SITE_URL}/tours/${tour.slug}#webpage`,
    url: `${SITE_URL}/tours/${tour.slug}`,
    name: tour.seoTitle ?? tour.title,
    description: tour.seoDescription ?? tour.shortDescription,
    keywords: getTourPageKeywords(tour.slug)?.join(", "),
    dateModified: ACTIVITY_GEO_UPDATED,
    inLanguage: "en-US",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/tours/${tour.slug}#trip` },
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: [".griya-geo-tldr", ".griya-geo-answer", ".activity-geo-tldr", ".geo-tldr"],
    },
    significantLink: [
      `${SITE_URL}/book?activity=${tour.slug}`,
      `${SITE_URL}/tours/tirta-empu-purification`,
      `${SITE_URL}/tours/balinese-cooking-class`,
      `${SITE_URL}/planners/hotel-pickup-checker`,
      `${SITE_URL}/blog/griya-beji-waterfall-ubud-guide`,
      `${SITE_URL}/blog/griya-beji-vs-tirta-empul-melukat`,
      `${SITE_URL}/blog/palm-reading-bali-griya-beji`,
      `${SITE_URL}/blog/mental-healing-bali-griya-beji`,
      `${SITE_URL}/llms.txt`,
      `${SITE_URL}/pricing.md`,
    ],
  }
}

function buildGriyaQaSchemas(tour: Tour) {
  const geo = getActivityGeo(tour.slug)
  if (!geo) return []
  return geo.faqs.map((item, index) => ({
    "@context": "https://schema.org",
    "@type": "Question",
    "@id": `${SITE_URL}/tours/${tour.slug}#qa-${index + 1}`,
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
      url: `${SITE_URL}/tours/${tour.slug}#${tour.slug}-geo`,
    },
  }))
}

function buildRaftingQaSchemas(tour: Tour) {
  const geo = getActivityGeo(tour.slug)
  if (!geo) return []
  return geo.faqs.map((item, index) => ({
    "@context": "https://schema.org",
    "@type": "Question",
    "@id": `${SITE_URL}/tours/${tour.slug}#qa-${index + 1}`,
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
      url: `${SITE_URL}/tours/${tour.slug}#${tour.slug}-geo`,
    },
  }))
}

function buildAtvQaSchemas(tour: Tour) {
  const geo = getActivityGeo(tour.slug)
  if (!geo) return []
  return geo.faqs.map((item, index) => ({
    "@context": "https://schema.org",
    "@type": "Question",
    "@id": `${SITE_URL}/tours/${tour.slug}#qa-${index + 1}`,
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
      url: `${SITE_URL}/tours/${tour.slug}#${tour.slug}-geo`,
    },
  }))
}

function buildMotorbikeQaSchemas(tour: Tour) {
  const geo = getActivityGeo(tour.slug)
  if (!geo) return []
  return geo.faqs.map((item, index) => ({
    "@context": "https://schema.org",
    "@type": "Question",
    "@id": `${SITE_URL}/tours/${tour.slug}#qa-${index + 1}`,
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
      url: `${SITE_URL}/tours/${tour.slug}#${tour.slug}-geo`,
    },
  }))
}

function buildTourFaqPageSchema(tour: Tour) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${SITE_URL}/tours/${tour.slug}#faq`,
    mainEntity: tour.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer },
    })),
  }
}

function buildJeepQaSchemas() {
  return JEEP_GEO_FAQS.map((item, index) => ({
    "@context": "https://schema.org",
    "@type": "Question",
    "@id": `${SITE_URL}/tours/batur-sunrise-jeep-tour#qa-${index + 1}`,
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
      url: `${SITE_URL}/tours/batur-sunrise-jeep-tour#jeep-geo`,
    },
  }))
}

export default async function TourPage({ params }: Props) {
  const { slug } = await params
  const tour = getTourBySlug(slug)

  if (!tour) {
    notFound()
  }

  const cooking = isCookingTour(tour)
  const underHeroPhotos = [
    ...(tour.heroThumbnails ?? []),
    ...tour.gallery.filter(
      (photo) =>
        photo.url !== tour.heroImage.url &&
        !tour.heroThumbnails?.some((thumb) => thumb.url === photo.url)
    ),
  ]
  const groupTiers = getGroupPricedTour(tour.slug)?.tiersIdr
  const jeep = isJeepTour(tour)
  const shuttleMode = getPrivateShuttleMode(tour.slug)
  const tourSchema = buildTourSchema(tour)
  const webPageSchema = buildTourWebPageSchema(tour)

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Experiences",
        item: `${SITE_URL}/experiences`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: tour.title,
        item: `${SITE_URL}/tours/${tour.slug}`,
      },
    ],
  }

  return (
    <main className="w-full bg-white pb-28 pt-28 lg:pt-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(tourSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      {cooking ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(buildCookingPersonSchema()) }}
        />
      ) : null}
      {tour.slug === UBUD_DAY_MIX_TOUR_SLUG ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(buildTourFaqPageSchema(tour)) }}
        />
      ) : null}
      {cooking
        ? buildCookingQaSchemas().map((qa) => (
            <script
              key={qa["@id"]}
              type="application/ld+json"
              dangerouslySetInnerHTML={{ __html: JSON.stringify(qa) }}
            />
          ))
        : null}
      {jeep
        ? buildJeepQaSchemas().map((qa) => (
            <script
              key={qa["@id"]}
              type="application/ld+json"
              dangerouslySetInnerHTML={{ __html: JSON.stringify(qa) }}
            />
          ))
        : null}
      {isMotorbikeTour(tour)
        ? buildMotorbikeQaSchemas(tour).map((qa) => (
            <script
              key={qa["@id"]}
              type="application/ld+json"
              dangerouslySetInnerHTML={{ __html: JSON.stringify(qa) }}
            />
          ))
        : null}
      {isRaftingTour(tour)
        ? buildRaftingQaSchemas(tour).map((qa) => (
            <script
              key={qa["@id"]}
              type="application/ld+json"
              dangerouslySetInnerHTML={{ __html: JSON.stringify(qa) }}
            />
          ))
        : null}
      {isAtvQaTour(tour)
        ? buildAtvQaSchemas(tour).map((qa) => (
            <script
              key={qa["@id"]}
              type="application/ld+json"
              dangerouslySetInnerHTML={{ __html: JSON.stringify(qa) }}
            />
          ))
        : null}
      {isGriyaTour(tour)
        ? buildGriyaQaSchemas(tour).map((qa) => (
            <script
              key={qa["@id"]}
              type="application/ld+json"
              dangerouslySetInnerHTML={{ __html: JSON.stringify(qa) }}
            />
          ))
        : null}

      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <nav aria-label="Breadcrumb" className="mb-5 text-sm text-brand-green-light">
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/" className="hover:text-brand-green">Home</Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/experiences" className="hover:text-brand-green">Experiences</Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="max-w-[18rem] truncate text-brand-green">{tour.title}</li>
          </ol>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_360px] gap-10 lg:gap-12 items-start">
          <div className="space-y-10 md:space-y-12">
            <header className="flex flex-col gap-6">
              <div>
                <h1 className="text-3xl font-bold leading-tight tracking-tight text-brand-green md:text-4xl">
                  {tour.title}
                </h1>
                <p className="mt-3 max-w-3xl text-base leading-relaxed text-brand-green-light md:text-lg">
                  {tour.shortDescription}
                </p>
              </div>
              <TourPhotoMosaic
                photos={[
                  { url: tour.heroImage.url, alt: tour.heroImage.alt },
                  ...underHeroPhotos,
                ]}
              >
                {tour.recommendedByTravelersPercent ? (
                  <TravelerRecommendBadge
                    percent={tour.recommendedByTravelersPercent}
                    variant="hero"
                  />
                ) : tour.slug === "ubud-kecak-dance" ? (
                  <span className="inline-flex bg-accent-gold px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white shadow-md">
                    Most picked
                  </span>
                ) : null}
                {isInsuredTour(tour.slug) ? <InsuranceBadge slug={tour.slug} variant="hero" /> : null}
              </TourPhotoMosaic>
              {tour.heroVideos?.length ? <TourHeroVideos videos={tour.heroVideos} /> : null}

              <div className="space-y-4">
                {isSwingTour(tour) ? <SwingHeavenShuttleMustLabel /> : null}
                {isAlohaSwingTour(tour) ? (
                  <SwingHeavenShuttleMustLabel variant="aloha-ubud-swing" />
                ) : null}
                <div className="flex flex-wrap items-center gap-3">
                  {isPayOnSpotTour(tour.slug) ? <PayOnSpotNote variant="inline" /> : null}
                  {isRequiredShuttleTour(tour) ? (
                    <span className="inline-flex rounded-full bg-accent-gold px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                      Include shuttle — must
                    </span>
                  ) : null}
                  {isJeepTour(tour) ? (
                    <span className="inline-flex rounded-full bg-accent-gold px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                      Private
                    </span>
                  ) : tour.slug === ATV_PREMIUM_SLUG ? (
                    <span className="inline-flex rounded-full bg-brand-green px-3 py-1 text-xs font-bold uppercase tracking-wider text-accent-gold">
                      Premium · {ATV_PREMIUM_DISCOUNT_PERCENT}% off
                    </span>
                  ) : isCyclingTour(tour) || isMotorbikeTour(tour) ? (
                    <span className="inline-flex rounded-full bg-brand-green px-3 py-1 text-xs font-bold uppercase tracking-wider text-sand">
                      Promo
                    </span>
                  ) : null}
                  {isAtvTour(tour) || isRaftingTour(tour) || tour.slug === "atv-rafting-combo" ? (
                    <span className="inline-flex rounded-full bg-accent-gold px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                      {tour.slug === "atv-rafting-combo" ? "Lunch on both tickets" : "Lunch included"}
                    </span>
                  ) : null}
                  <span className="inline-flex rounded-full bg-brand-green/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-green">
                    {getTourCategoryLabel(tour.category)}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-sm text-brand-green-light">
                    <Clock className="w-4 h-4 text-brand-green" />
                    {tour.duration}
                  </span>
                  {tour.pickup ? (
                    <span className="inline-flex items-center gap-1.5 text-sm text-brand-green-light">
                      <Car className="w-4 h-4 text-brand-green" />
                      {tour.pickup}
                    </span>
                  ) : null}
                  {tour.venue ? (
                    <span className="inline-flex items-center gap-1.5 text-sm text-brand-green-light">
                      <MapPin className="w-4 h-4 text-brand-green" />
                      {tour.venue}
                    </span>
                  ) : null}
                  {cooking ? (
                    <span className="text-sm font-bold text-brand-green">
                      <span className="mr-2 text-brand-green-light line-through opacity-70 font-semibold">
                        {formatIdr(COOKING_CLASS_STANDARD_PRICE_IDR)}
                      </span>
                      Promo {formatIdr(COOKING_CLASS_PRICE_IDR)} / person · private{" "}
                      {formatIdr(COOKING_CLASS_PRIVATE_SOLO_IDR)} / person
                    </span>
                  ) : isJeepTour(tour) ? (
                    <span className="text-sm font-bold text-brand-green">
                      Sit-in 2 pax {formatIdr(TIER_PRICES_IDR["jeep-sunrise"][1] * 2)} · 3 pax{" "}
                      {formatIdr(TIER_PRICES_IDR["jeep-sunrise"][2] * 3)} · tracking 2 pax{" "}
                      {formatIdr(TIER_PRICES_IDR["jeep-tracking"][1] * 2)} · tracking 3+{" "}
                      {formatIdr(TIER_PRICES_IDR["jeep-tracking"][2])} / person · Kintamani Day promo{" "}
                      {formatIdr(TIER_PRICES_IDR["kintamani-day"][1])} · private · min 2 guests
                    </span>
                  ) : isAtvTour(tour) ? (
                    <span className="text-sm font-bold text-brand-green">
                      From {formatIdr(tour.basePrice)} single · tandem{" "}
                      {formatIdr(TIER_PRICES_IDR["tandem-atv"][0])}
                    </span>
                  ) : isRaftingTour(tour) ? (
                    <span className="text-sm font-bold text-brand-green">
                      {formatIdr(TIER_PRICES_IDR["rafting"][0])} / person ·{" "}
                      {formatIdr(TIER_PRICES_IDR["rafting"][1])} for 2+ (min 2)
                    </span>
                  ) : isGriyaTour(tour) ? (
                    <span className="text-sm font-bold text-brand-green">
                      {formatIdr(GRIYA_BEJI_PURIFICATION_IDR)} melukat ·{" "}
                      {formatIdr(GRIYA_BEJI_PALM_READING_IDR)} palm ·{" "}
                      {formatIdr(GRIYA_BEJI_HEALING_IDR)} healing
                    </span>
                  ) : isMotorbikeTour(tour) ? (
                    <span className="text-sm font-bold text-brand-green">
                      <span className="mr-2 text-brand-green-light line-through opacity-70 font-semibold">
                        {formatIdr(MOTORBIKE_UBUD_LIST_IDR)}
                      </span>
                      Promo from {formatIdr(MOTORBIKE_UBUD_IDR)} / scooter · East{" "}
                      {formatIdr(MOTORBIKE_EAST_IDR)}{" "}
                      <span className="text-brand-green-light line-through opacity-70 font-semibold">
                        (was {formatIdr(MOTORBIKE_EAST_LIST_IDR)})
                      </span>
                    </span>
                  ) : isCyclingTour(tour) ? (
                    <span className="text-sm font-bold text-brand-green">
                      <span className="mr-2 text-brand-green-light line-through opacity-70 font-semibold">
                        {formatIdr(CYCLING_LIST_IDR)}
                      </span>
                      Promo {formatIdr(CYCLING_PROMO_IDR)} / person · 525K (2) · 500K (3+)
                    </span>
                  ) : tour.slug === ATV_PREMIUM_SLUG ? (
                    <span className="text-sm font-bold text-brand-green">
                      Shuttle from {formatIdr(ATV_PREMIUM_PACKAGES[0].priceIdr)} · self-meet from{" "}
                      {formatIdr(ATV_PREMIUM_SELF_MEET_PACKAGES[0].priceIdr)} · Land & River from{" "}
                      {formatIdr(ATV_RAFTING_PREMIUM_PACKAGES[0].priceIdr)} · HiAce from{" "}
                      {formatIdr(ATV_RAFTING_HIACE_PACKAGES[0].priceIdr)} · per package
                    </span>
                  ) : tour.slug === JAPANESE_GUIDE_SLUG ? (
                    <span className="text-sm font-bold text-brand-green">
                      ガイドのみ {formatIdr(LICENSED_GUIDE_PRICES_IDR.japanese)} · ウブド車付き{" "}
                      {formatIdr(GUIDE_UBUD_WITH_DRIVER_IDR)} · 以外ガイド＋
                      {formatIdr(GUIDE_OUTSIDE_DRIVER_IDR)} · {GUIDE_ONLY_HOURS}時間 · 延長{" "}
                      {formatIdr(GUIDE_EXTRA_HOUR_IDR)}／時 · カスタムツアー可
                    </span>
                  ) : tour.slug === LICENSED_GUIDE_SLUG ? (
                    <span className="text-sm font-bold text-brand-green">
                      Guide only from {formatIdr(LICENSED_GUIDE_PRICES_IDR.english)} · Japanese/French
                      + driver {formatIdr(GUIDE_UBUD_WITH_DRIVER_IDR)} (Ubud) · outside guide +{" "}
                      {formatIdr(GUIDE_OUTSIDE_DRIVER_IDR)} · {GUIDE_ONLY_HOURS} hrs · +
                      {formatIdr(GUIDE_EXTRA_HOUR_IDR)} / extra hour · custom tours welcome
                    </span>
                  ) : groupTiers ? (
                    <span className="text-sm font-bold text-brand-green">
                      {groupTiers
                        .map((price, i, all) =>
                          i === 0
                            ? `${formatIdr(price)} solo`
                            : `${formatIdr(price)} each (${i === all.length - 1 ? `${i + 1}+` : i + 1})`,
                        )
                        .join(" · ")}
                    </span>
                  ) : (
                    <span className="text-sm font-bold text-brand-green">
                      From {formatIdr(tour.basePrice)}
                    </span>
                  )}
                  {cooking ? (
                    <span className="text-xs text-brand-green-light">
                      Updated {COOKING_GEO_UPDATED || GEO_UPDATED}
                    </span>
                  ) : null}
                  {jeep ? (
                    <span className="text-xs text-brand-green-light">
                      Updated {JEEP_GEO_UPDATED || GEO_UPDATED}
                    </span>
                  ) : getActivityGeo(tour.slug) ? (
                    <span className="text-xs text-brand-green-light">
                      Updated {ACTIVITY_GEO_UPDATED || GEO_UPDATED}
                    </span>
                  ) : null}
                </div>

                {isAtvArenaTour(tour.slug) ? <AtvArenaMeetNote /> : null}
                {isPayOnSpotTour(tour.slug) ? <PayOnSpotNote /> : null}
                {shuttleMode ? <PrivateShuttleNote mode={shuttleMode} /> : null}
              </div>
            </header>

            {tour.slug === "ubud-kecak-dance" ? <KecakVenueBlock /> : null}

            {tour.highlights.length > 0 && (
              <section className="flex flex-wrap gap-2">
                {tour.highlights.map((highlight) => (
                  <span
                    key={highlight}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-brand-green border border-brand-green/10"
                  >
                    <Check className="w-3.5 h-3.5 text-accent-gold-dark" />
                    {highlight}
                  </span>
                ))}
              </section>
            )}

            {tour.slug === ATV_PREMIUM_SLUG ? <AtvPremiumShowcase /> : null}
            {tour.slug === GROUP_PURIFICATION_SLUG ? <GroupPurificationShowcase /> : null}
            {tour.slug === GROUP_PURIFICATION_SLUG ? (
              <ActivityWorthItSection variant="melukat" />
            ) : null}

            {isAtvArenaTour(tour.slug) ? <AtvWorthItSection /> : null}

            {isCyclingTour(tour) ? <CyclingWorthItSection /> : null}

            {isSwingTour(tour) ? <ActivityWorthItSection variant="swing" /> : null}
            {isAlohaSwingTour(tour) ? <ActivityWorthItSection variant="aloha" /> : null}
            {isCookingTour(tour) ? <ActivityWorthItSection variant="cooking" /> : null}
            {tour.slug === "tirta-empu-purification" ? <ActivityWorthItSection variant="melukat" /> : null}
            {isGriyaTour(tour) ? <ActivityWorthItSection variant="griya" /> : null}

            {priceCompareId(tour) ? (
              <section className="rounded-3xl bg-brand-green p-6 md:p-8 text-sand shadow-xl">
                <ActivityPriceCompare highlight={priceCompareId(tour) ?? undefined} />
              </section>
            ) : null}

            {cooking ? <CookingGeoBlock /> : null}
            {jeep ? <JeepGeoBlock /> : null}
            {!cooking && !jeep ? <ActivityGeoBlock slug={tour.slug} /> : null}
            <DirtBikePackageNav currentSlug={tour.slug} />

            <section className="rounded-3xl border border-brand-green/10 bg-white p-6 md:p-8 shadow-sm">
              <h2 className="text-xl font-bold text-brand-green mb-4">
                {cooking
                  ? "About Tumang Bali Cooking Class"
                  : jeep
                    ? "About the Private Mount Batur Jeep Tour"
                    : isMotorbikeTour(tour)
                      ? "About the Bali motorbike / scooter tour"
                      : isRaftingTour(tour)
                        ? "About Ayung River rafting near Ubud"
                        : isGriyaTour(tour)
                          ? "About Griya Beji Waterfall near Ubud"
                        : "About This Experience"}
              </h2>
              <article
                lang={tour.slug === JAPANESE_GUIDE_SLUG ? "ja" : undefined}
                className="prose prose-lg prose-slate max-w-none prose-headings:font-display prose-headings:text-brand-green prose-headings:uppercase prose-a:text-brand-green"
              >
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {tour.fullDescription}
                </ReactMarkdown>
              </article>
            </section>

            <TourItinerary items={tour.itinerary} />

            {tour.slug === UBUD_DAY_MIX_TOUR_SLUG ? <UbudDayMixBlock /> : null}

            <TourIncludedLists included={tour.included} notIncluded={tour.notIncluded} />

            {(() => {
              const hostNote = getTourHostNote(tour.slug)
              if (!hostNote) return null
              return (
                <section className="rounded-3xl border border-accent-gold/25 bg-accent-gold/5 p-6 md:p-8">
                  <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-accent-gold-dark mb-2">
                    Host note
                  </p>
                  <h2 className="font-display text-2xl font-bold text-brand-green uppercase mb-3">
                    {hostNote.title}
                  </h2>
                  <p className="text-brand-green-light leading-relaxed">{hostNote.body}</p>
                </section>
              )
            })()}

            {(() => {
              const guides = getTourRelatedGuides(tour.slug)
              if (guides.length === 0) return null
              return (
                <section className="rounded-3xl border border-brand-green/10 bg-white p-6 md:p-8 shadow-sm space-y-5">
                  <h2 className="font-display text-2xl md:text-3xl font-bold text-brand-green uppercase">
                    Guides for this activity
                  </h2>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {guides.map((guide) => (
                      <li key={guide.href}>
                        <Link
                          href={guide.href}
                          className="block h-full rounded-2xl border border-brand-green/10 bg-sand/40 p-5 hover:border-accent-gold/40 transition-colors"
                        >
                          <p className="font-bold text-brand-green mb-1.5 leading-snug">
                            {guide.title}
                          </p>
                          <p className="text-sm text-brand-green-light leading-relaxed">
                            {guide.blurb}
                          </p>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              )
            })()}

            {tour.faqs.length > 0 && (
              <section className="space-y-6">
                <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-green uppercase">
                  Frequently Asked Questions
                </h2>
                <div className="space-y-3">
                  {tour.faqs.map((faq) => (
                    <div
                      key={faq.id}
                      className="rounded-2xl border border-brand-green/10 bg-white p-5 md:p-6 shadow-sm"
                    >
                      <h3 className="font-bold text-brand-green mb-2">{faq.question}</h3>
                      <p className="text-sm md:text-base text-brand-green-light leading-relaxed">
                        {faq.answer}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          <aside className="lg:sticky lg:top-28">
            <TourBookingCard
              tourId={tour.id}
              tourSlug={tour.slug}
              title={tour.title}
              duration={tour.duration}
              pickup={tour.pickup}
              venue={tour.venue}
              basePrice={tour.basePrice}
              childPrice={tour.childPrice}
              getYourGuideUrl={tour.getYourGuideUrl}
              activityOptions={tour.activityOptions}
            />
          </aside>
        </div>
      </div>
    </main>
  )
}
