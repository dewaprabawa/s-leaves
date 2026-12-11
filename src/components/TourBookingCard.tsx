"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { ArrowRight, Car, Clock, ExternalLink, MapPin, MessageCircle } from "lucide-react"
import { BookingPopup, type TourConfig } from "@/components/BookingPopup"
import { ATV_FLEET_TOUR, BOOKABLE_TOURS } from "@/components/BookNowButton"
import { NUSA_PENIDA_MEET, NUSA_PENIDA_SLUG } from "@/data/nusaPenida"
import PromoPrice from "@/components/PromoPrice"
import { CYCLING_LIST_IDR, CYCLING_PROMO_IDR, getCyclingPromoDisplay, getListPrice, getPromoListPrice } from "@/lib/pricing"
import {
  formatIdr,
  buildWhatsAppConsultationUrl,
  buildWhatsAppPriceSendUrl,
} from "@/lib/whatsapp"
import { SITE_URL } from "@/lib/seo"
import AskAboutActivityButton from "@/components/AskAboutActivityButton"
import AtvArenaMeetNote from "@/components/AtvArenaMeetNote"
import { isAtvArenaTour } from "@/lib/atvArena"
import PayOnSpotNote from "@/components/PayOnSpotNote"
import { isPayOnSpotTour } from "@/data/payOnSpot"
import { getPrivateShuttleMode } from "@/data/privateShuttle"
import { buildGirlsTripWhatsAppUrl, GIRLS_TRIP_SLUG } from "@/data/girlsTrip"
import { getGroupPricedTour } from "@/data/groupPricedTours"
import {
  GUIDE_EXTRA_HOUR_ADDON,
  GUIDE_EXTRA_HOUR_IDR,
  GUIDE_EXTRA_HOURS_INTRO,
  GUIDE_LANGUAGES,
  GUIDE_MEET_COPY,
  GUIDE_ONLY_HOURS,
  GUIDE_OUTSIDE_DRIVER_IDR,
  GUIDE_UBUD_WITH_DRIVER_IDR,
  GUIDE_WITH_DRIVER_MEET_COPY,
  GUIDE_WITH_DRIVER_LANGUAGES,
  buildGuideShuttleAddon,
  guideWithDriverFees,
  LICENSED_GUIDE_PRICES_IDR,
  LICENSED_GUIDE_SLUG,
} from "@/data/licensedGuide"
import {
  ATV_PREMIUM_DISCOUNT_PERCENT,
  ALL_ATV_PREMIUM_PACKAGES,
  ATV_PREMIUM_PACKAGES,
  ATV_PREMIUM_SELF_MEET_PACKAGES,
  ATV_RAFTING_HIACE_PACKAGES,
  ATV_RAFTING_HIACE_SELF_MEET_PACKAGES,
  ATV_RAFTING_PREMIUM_PACKAGES,
  ATV_RAFTING_PREMIUM_SELF_MEET_PACKAGES,
  ATV_PREMIUM_SLUG,
  meetCopyForPackage,
} from "@/data/atvPremium"
import {
  GROUP_PURIFICATION_PACKAGES,
  GROUP_PURIFICATION_SLUG,
  groupPurificationFromPerGuestIdr,
} from "@/data/groupPurification"
import {
  COOKING_CLASS_PRICE_IDR,
  COOKING_CLASS_PRIVATE_COUPLE_IDR,
  COOKING_CLASS_PRIVATE_SOLO_IDR,
  COOKING_CLASS_STANDARD_PRICE_IDR,
  MELUKAT_PRICE_IDR,
} from "@/data/cultureSales"
import {
  KINTAMANI_DIRT_BIKE_SHUTTLE_IDR,
} from "@/data/parkWorkshopTours"
import {
  BMDB_SELF_MEET,
  isDirtBikeDayRoute,
  isDirtBikeMultiDay,
  isDirtBikeRidingCourse,
} from "@/data/dirtBikeBmdbPackages"
import {
  MOTORBIKE_EAST_IDR,
  MOTORBIKE_EAST_LIST_IDR,
  MOTORBIKE_SOUTH_SHUTTLE_ADDON,
  MOTORBIKE_SOUTH_SHUTTLE_IDR,
  MOTORBIKE_TRIP_SLUG,
  MOTORBIKE_UBUD_IDR,
  MOTORBIKE_UBUD_LIST_IDR,
} from "@/data/motorbikeTrip"
import SwingHeavenShuttleMustLabel from "@/components/SwingHeavenShuttleMustLabel"

const DEFAULT_TIMES = ["08:00", "09:00", "10:00", "13:00", "14:00"]

export type TourBookingCardProps = {
  tourId: string
  tourSlug: string
  title: string
  duration: string
  pickup?: string
  venue?: string
  basePrice: number
  childPrice?: number
  getYourGuideUrl?: string
  activityOptions?: {
    name: string
    priceDiff: number
    description?: string
    childPrice?: number
    minPax?: number
  }[]
}

const SLUG_TO_ACTIVITY_ID: Record<string, string> = {
  "bali-atv-adventure": "single-atv",
  "whitewater-rafting": "rafting",
  "canyon-tubing": "canyon-tubing",
  "ubud-ricefield-cycling-tour": "cycling",
  "batur-sunrise-jeep-tour": "jeep-sunrise",
  "swing-heaven-bali": "swing-heaven",
}

function getPromoPricesForSlug(tourSlug: string, fallbackBase: number) {
  if (tourSlug === "balinese-cooking-class") {
    return {
      promoPrice: COOKING_CLASS_PRICE_IDR,
      standardPrice: COOKING_CLASS_STANDARD_PRICE_IDR,
      tierLabel: "Shared class promo / person",
    }
  }
  if (tourSlug === MOTORBIKE_TRIP_SLUG) {
    return {
      promoPrice: MOTORBIKE_UBUD_IDR,
      standardPrice: MOTORBIKE_UBUD_LIST_IDR,
      tierLabel: `Promo / scooter · East ${formatIdr(MOTORBIKE_EAST_IDR)} (was ${formatIdr(MOTORBIKE_EAST_LIST_IDR)})`,
    }
  }
  if (tourSlug === "ubud-ricefield-cycling-tour") {
    return getCyclingPromoDisplay()
  }
  // ATV SERP / FAQ lead with the 1-rider rate. Do not show the 3+ 700K
  // tier as a "from" promo — it reads as a discount vs IDR 750K.
  if (tourSlug === "bali-atv-adventure") {
    return {
      promoPrice: fallbackBase,
      standardPrice: fallbackBase,
      tierLabel: undefined,
    }
  }
  if (tourSlug === ATV_PREMIUM_SLUG) {
    const first = ATV_PREMIUM_PACKAGES[0]
    return {
      promoPrice: first.priceIdr,
      standardPrice: first.partsIdr,
      tierLabel: `${first.name} · ${first.guests} guests · ${ATV_PREMIUM_DISCOUNT_PERCENT}% off`,
    }
  }
  if (tourSlug === GROUP_PURIFICATION_SLUG) {
    const first = GROUP_PURIFICATION_PACKAGES[0]
    return {
      promoPrice: first.priceIdr,
      standardPrice: first.partsIdr,
      tierLabel: `${first.guests} guests · ${first.discountPercent}% off · ≈ ${formatIdr(first.perGuestIdr)} each`,
    }
  }
  if (tourSlug === "atv-rafting-combo") {
    return {
      promoPrice: fallbackBase,
      standardPrice: fallbackBase,
      tierLabel: "Ticket floors · 10% mix at checkout",
    }
  }
  const activityId = SLUG_TO_ACTIVITY_ID[tourSlug]
  if (tourSlug === GIRLS_TRIP_SLUG) {
    return {
      promoPrice: fallbackBase,
      standardPrice: fallbackBase,
      tierLabel: "Per private car-day · HiAce quoted for 6",
    }
  }
  if (!activityId) {
    return { promoPrice: fallbackBase, standardPrice: fallbackBase, tierLabel: undefined }
  }
  const twoPlusDiscount = activityId === "rafting" || activityId === "canyon-tubing"
  return {
    promoPrice: getPromoListPrice(activityId),
    standardPrice: getListPrice(activityId),
    tierLabel: twoPlusDiscount
      ? "2+ discount — IDR 450,000 per person"
      : activityId === "jeep-sunrise"
        ? "Sit-in 2.3M for 2 · 2.85M for 3 · tracking 1.8M for 2"
        : "3+ group rate — book more, save more",
  }
}

const SLUG_TO_BOOKABLE_IDS: Record<string, string[]> = {
  // Fleet mix is built in buildTourConfigs (singles and/or tandems in one order).
  "whitewater-rafting": ["rafting"],
  "canyon-tubing": ["canyon-tubing"],
  "ubud-ricefield-cycling-tour": ["cycling"],
  "batur-sunrise-jeep-tour": [
    "jeep-sunrise",
    "jeep-tracking-sunrise",
    "jeep-sunset",
    "jeep-tracking-sunset",
    "jeep-kintamani-day",
    "jeep-kintamani-day-tracking",
  ],
  "swing-heaven-bali": ["swing-heaven", "swing-heaven-lunch"],
  "aloha-ubud-swing": ["aloha-ubud-swing", "aloha-ubud-swing-entrance"],
  "griya-beji-waterfall": [
    "griya-beji-purification",
    "griya-beji-palm-reading",
    "griya-beji-mental-healing",
  ],
  "ubud-kecak-dance": ["ubud-kecak"],
}

function primaryBookLabel(tourSlug: string): string {
  switch (tourSlug) {
    case "batur-sunrise-jeep-tour":
      return "Book Private Jeep"
    case "balinese-cooking-class":
      return "Book Cooking Class"
    case "aloha-ubud-swing":
      return "Book Aloha Swing"
    case "bali-atv-adventure":
      return "Book ATV Ride"
    case "atv-rafting-combo":
      return "Book ATV + Rafting"
    case ATV_PREMIUM_SLUG:
      return "Book Premium ATV"
    case "ubud-ricefield-cycling-tour":
      return "Book Cycling Tour"
    case "whitewater-rafting":
      return "Book Rafting"
    case "canyon-tubing":
      return "Book Canyon Tubing"
    case "swing-heaven-bali":
      return "Book Swing Heaven"
    case "griya-beji-waterfall":
      return "Book Waterfall"
    case "ubud-kecak-dance":
      return "Book Kecak"
    case "tirta-empu-purification":
      return "Book Melukat"
    case GROUP_PURIFICATION_SLUG:
      return "Book Group Melukat"
    case "luwak-coffee-plantation":
      return "Book Coffee Tasting"
    case "full-day-ubud-tour":
      return "Book Full-Day Tour"
    case "half-day-ubud-tanah-lot-tour":
      return "Book Tanah Lot Tour"
    case LICENSED_GUIDE_SLUG:
      return "Book a Guide"
    default:
      return "Book This Experience"
  }
}

function buildTourConfigs(props: TourBookingCardProps): TourConfig[] {
  if (props.tourSlug === "bali-atv-adventure") {
    return [ATV_FLEET_TOUR]
  }

  const mapped = SLUG_TO_BOOKABLE_IDS[props.tourSlug]
  if (mapped) {
    const configs = BOOKABLE_TOURS.filter((t) => mapped.includes(t.id))
    if (configs.length) return configs
  }

  if (props.tourSlug === ATV_PREMIUM_SLUG) {
    return ALL_ATV_PREMIUM_PACKAGES.map((pkg) => {
      const transport =
        pkg.vehicle === "hiace"
          ? " + private HiAce"
          : pkg.vehicle === "car"
            ? " + private shuttle"
            : " · self-meet (no shuttle)"
      return {
        id: `${props.tourId}-${pkg.key}`,
        title: `${pkg.name} — ${pkg.singles} single${pkg.singles === 1 ? "" : "s"}${pkg.tandems ? " + 1 tandem" : ""}${pkg.rafters ? " + rafting" : ""}${transport} · ${pkg.guests} guests`,
        times: DEFAULT_TIMES,
        adultPrice: pkg.priceIdr,
        kidPrice: null,
        minPax: pkg.guests,
        fixedPax: pkg.guests,
        compareAtPrice: pkg.partsIdr,
        perBooking: true,
        pickupIncluded: pkg.shuttleIncluded,
        meetsAtArena: !pkg.shuttleIncluded,
        includedMeetCopy: meetCopyForPackage(pkg),
      }
    })
  }

  if (props.tourSlug === GROUP_PURIFICATION_SLUG) {
    return GROUP_PURIFICATION_PACKAGES.map((pkg) => ({
      id: `${props.tourId}-${pkg.key}`,
      title: `${pkg.name} — ${pkg.guests} guests · ${pkg.discountPercent}% off`,
      times: ["08:00", "09:00"],
      adultPrice: pkg.priceIdr,
      kidPrice: null,
      minPax: pkg.guests,
      fixedPax: pkg.guests,
      compareAtPrice: pkg.partsIdr,
      perBooking: true,
      privateShuttle: true,
    }))
  }

  if (props.tourSlug === LICENSED_GUIDE_SLUG) {
    const guideOnly = GUIDE_LANGUAGES.map((lang) => ({
      id: `${props.tourId}-${lang.key}`,
      title: `Licensed guide — ${lang.name} (guide only, ${GUIDE_ONLY_HOURS} hours)`,
      times: DEFAULT_TIMES,
      adultPrice: LICENSED_GUIDE_PRICES_IDR[lang.key],
      kidPrice: null,
      minPax: 1,
      perBooking: true,
      pickupIncluded: true,
      includedMeetCopy: GUIDE_MEET_COPY,
      optionalAddons: [buildGuideShuttleAddon(lang.key), GUIDE_EXTRA_HOUR_ADDON],
      optionalAddonsIntro: GUIDE_EXTRA_HOURS_INTRO,
    }))
    const withDriver = GUIDE_WITH_DRIVER_LANGUAGES.map((key) => {
      const lang = GUIDE_LANGUAGES.find((l) => l.key === key)!
      const driverFees = guideWithDriverFees(key)!
      return {
        id: `${props.tourId}-${key}-with-driver`,
        title: `Licensed guide — ${lang.name} + private driver (${GUIDE_ONLY_HOURS} hours)`,
        times: DEFAULT_TIMES,
        adultPrice: LICENSED_GUIDE_PRICES_IDR[key],
        kidPrice: null,
        minPax: 1,
        perBooking: true,
        pickupIncluded: false,
        requiredShuttle: true,
        requiredDriverFeesIdr: driverFees,
        includedMeetCopy: GUIDE_WITH_DRIVER_MEET_COPY,
        optionalAddons: [GUIDE_EXTRA_HOUR_ADDON],
        optionalAddonsIntro: GUIDE_EXTRA_HOURS_INTRO,
      }
    })
    return [...guideOnly, ...withDriver]
  }

  const isPrivateDayTour =
    props.tourSlug === "full-day-ubud-tour" ||
    props.tourSlug === "half-day-ubud-tanah-lot-tour" ||
    props.tourSlug === GIRLS_TRIP_SLUG
  const isMelukat = props.tourSlug === "tirta-empu-purification"
  const groupPricing = getGroupPricedTour(props.tourSlug)
  const isLuwak = props.tourSlug === "luwak-coffee-plantation"
  const isMotorbike = props.tourSlug === MOTORBIKE_TRIP_SLUG
  const isSwingHeaven = props.tourSlug === "swing-heaven-bali"
  const dirtBikeDay = isDirtBikeDayRoute(props.tourSlug)
  const dirtBikeAllInTransfer =
    isDirtBikeMultiDay(props.tourSlug) || isDirtBikeRidingCourse(props.tourSlug)

  if (props.activityOptions?.length) {
    return props.activityOptions.map((opt, index) => {
      const isMorning = /morning/i.test(opt.name)
      const isPrivate = /private/i.test(opt.name)
      const isNight = /night/i.test(opt.name)
      return {
        id: `${props.tourId}-opt-${index}`,
        title: opt.name,
        times: props.tourSlug === NUSA_PENIDA_SLUG
          ? ["06:30", "07:00"]
          : isMelukat
          ? ["08:00", "09:00"]
          : isNight
            ? ["17:00", "18:00"]
            : isMorning
              ? ["08:30"]
              : isPrivate
                ? ["08:30", "13:30"]
                : dirtBikeDay || dirtBikeAllInTransfer
                  ? ["07:30", "08:00"]
                : ["13:30"],
        adultPrice: props.basePrice + opt.priceDiff,
        kidPrice: opt.childPrice ?? props.childPrice ?? null,
        minPax: opt.minPax ?? (/tandem|2 guests/i.test(opt.name) ? 2 : 1),
        getYourGuideUrl: props.getYourGuideUrl,
        freeUbudPickup: props.tourSlug === "balinese-cooking-class",
        pickupIncluded:
          props.tourSlug === NUSA_PENIDA_SLUG || isMotorbike || dirtBikeAllInTransfer,
        requiredShuttle: isSwingHeaven,
        pickupNotOffered: isLuwak,
        privateShuttle: getPrivateShuttleMode(props.tourSlug) === "optional",
        ...(props.tourSlug === NUSA_PENIDA_SLUG
          ? { includedMeetCopy: NUSA_PENIDA_MEET }
          : {}),
        ...(dirtBikeDay
          ? {
              pickupFlatFeeIdr: KINTAMANI_DIRT_BIKE_SHUTTLE_IDR,
              selfMeet: BMDB_SELF_MEET,
            }
          : {}),
        ...(isMotorbike
          ? {
              optionalAddons: [MOTORBIKE_SOUTH_SHUTTLE_ADDON],
              optionalAddonsIntro:
                "Tick this if we collect you from Canggu, Jimbaran, or Nusa Dua. IDR 650,000 once per booking — not the IDR 400,000 ATV/rafting surcharge. Skip it when your pin is already in the ride area.",
            }
          : {}),
      }
    })
  }

  return [
    {
      id: props.tourId,
      title: props.title,
      times:
        props.tourSlug === "balinese-cooking-class"
          ? ["08:30", "13:30"]
          : isLuwak
            ? ["10:00", "14:00"]
            : isMelukat
              ? ["08:00", "09:00"]
              : DEFAULT_TIMES,
      adultPrice: props.basePrice,
      kidPrice: props.childPrice ?? null,
      minPax: 1,
      getYourGuideUrl: props.getYourGuideUrl,
      freeUbudPickup: props.tourSlug === "balinese-cooking-class",
      pickupIncluded: isPrivateDayTour,
      requiredShuttle: isSwingHeaven,
      pickupNotOffered: isLuwak,
      privateShuttle: getPrivateShuttleMode(props.tourSlug) === "optional",
      ...(groupPricing
        ? {
            groupTierPricesIdr: groupPricing.tiersIdr,
            optionalAddons: groupPricing.guideAddons,
            optionalAddonsIntro: groupPricing.guideIntro,
          }
        : {}),
    },
  ]
}

export default function TourBookingCard(props: TourBookingCardProps) {
  const [open, setOpen] = useState(false)
  const [primaryId, setPrimaryId] = useState<string | null>(null)
  const configs = buildTourConfigs(props)
  const primary = configs.find((c) => c.id === primaryId) ?? configs[0]
  const { promoPrice, standardPrice, tierLabel } = getPromoPricesForSlug(props.tourSlug, props.basePrice)
  const hasPromo = standardPrice > promoPrice
  const groupPricing = getGroupPricedTour(props.tourSlug)
  const isGuideOnly = props.tourSlug === LICENSED_GUIDE_SLUG
  const isAtvPremium = props.tourSlug === ATV_PREMIUM_SLUG
  const isGroupMelukat = props.tourSlug === GROUP_PURIFICATION_SLUG
  const consultationActivity =
    props.tourSlug === "balinese-cooking-class"
      ? `${props.title} — promo ${formatIdr(COOKING_CLASS_PRICE_IDR)} / person`
      : props.tourSlug === "ubud-ricefield-cycling-tour"
        ? `${props.title} — promo ${formatIdr(CYCLING_PROMO_IDR)} / person (was ${formatIdr(CYCLING_LIST_IDR)})`
      : props.tourSlug === "bali-atv-adventure"
        ? `${props.title} — single from ${formatIdr(props.basePrice)} · tandem ${formatIdr(getListPrice("tandem-atv"))} · mix OK`
        : props.tourSlug === ATV_PREMIUM_SLUG
          ? `${props.title} — ${ALL_ATV_PREMIUM_PACKAGES.map((pkg) => `${pkg.name} ${formatIdr(pkg.priceIdr)}`).join(" · ")}`
        : isGroupMelukat
          ? `${props.title} — from ${formatIdr(GROUP_PURIFICATION_PACKAGES[0].priceIdr)} for 4 (≈ ${formatIdr(groupPurificationFromPerGuestIdr())} each · was ${formatIdr(MELUKAT_PRICE_IDR)})`
        : props.tourSlug === "atv-rafting-combo"
          ? `${props.title} — from ${formatIdr(props.basePrice)} (ATV 750K + rafting 500K · 10% mix)`
          : props.title
  const pageUrl = `${SITE_URL}/tours/${props.tourSlug}`
  const consultationUrl =
    props.tourSlug === GIRLS_TRIP_SLUG
      ? buildGirlsTripWhatsAppUrl()
      : buildWhatsAppConsultationUrl(consultationActivity, pageUrl)
  const priceSendUrl =
    props.tourSlug === GIRLS_TRIP_SLUG
      ? consultationUrl
      : buildWhatsAppPriceSendUrl({
          activity: consultationActivity,
          priceLabel: formatIdr(
            groupPricing
              ? groupPricing.tiersIdr[groupPricing.tiersIdr.length - 1]
              : promoPrice,
          ),
          pickupRule:
            props.tourSlug === "balinese-cooking-class" ||
            props.tourSlug === "ubud-ricefield-cycling-tour"
              ? "Free Ubud hotel pickup"
              : props.tourSlug === "batur-sunrise-jeep-tour"
                ? "Island-wide pickup included"
                : props.tourSlug === "bali-atv-adventure" ||
                    props.tourSlug === "atv-rafting-combo" ||
                    props.tourSlug === "whitewater-rafting"
                  ? "Pickup IDR 400,000 Ubud / 650,000 south — or self-meet"
                  : props.pickup,
          pageUrl,
        })
  const isPrivateItinerary = props.tourSlug === GIRLS_TRIP_SLUG

  // Lift the consultation tray above this mobile sticky CTA so they don't overlap
  useEffect(() => {
    document.documentElement.classList.add("has-mobile-book-bar")
    return () => {
      document.documentElement.classList.remove("has-mobile-book-bar")
    }
  }, [])

  return (
    <>
      {/* Sticky WhatsApp CTA — visible on mobile and desktop so guests never lose the send button */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-brand-green/10 bg-white/95 backdrop-blur px-4 py-3 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] [padding-bottom:max(0.75rem,env(safe-area-inset-bottom))]">
        <div className="mx-auto flex max-w-7xl items-center gap-2">
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-medium text-brand-green-light leading-none">
              {isPrivateItinerary
                ? "Consult from"
                : groupPricing
                  ? "From · 4+ guests"
                  : isGuideOnly
                    ? "From · per booking"
                    : isAtvPremium
                      ? `From · ${ATV_PREMIUM_PACKAGES[0].guests} guests`
                      : isGroupMelukat
                        ? `From · ${GROUP_PURIFICATION_PACKAGES[0].guests} guests`
                      : "From"}
            </p>
            <div className="flex items-baseline gap-2">
              <span className="font-display text-lg font-bold text-brand-green leading-tight truncate">
                {formatIdr(
                  groupPricing
                    ? groupPricing.tiersIdr[groupPricing.tiersIdr.length - 1]
                    : promoPrice,
                )}
              </span>
              {hasPromo ? (
                <span className="text-xs text-brand-green-light line-through opacity-70 shrink-0">
                  {formatIdr(standardPrice)}
                </span>
              ) : null}
            </div>
          </div>
          {isPrivateItinerary ? (
            <a
              href={consultationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex shrink-0 items-center justify-center gap-1.5 h-11 rounded-full btn-gold-shimmer px-5 font-bold text-xs uppercase tracking-wider"
              aria-label={`WhatsApp consultation about ${props.title}`}
            >
              <MessageCircle className="w-4 h-4" />
              Consultation <ArrowRight className="w-3.5 h-3.5" />
            </a>
          ) : (
            <>
              <a
                href={consultationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex shrink-0 items-center justify-center gap-1.5 h-11 rounded-full border-2 border-brand-green bg-white px-3 font-bold text-xs uppercase tracking-wider text-brand-green"
                aria-label={`WhatsApp consultation about ${props.title}`}
              >
                Consult
              </a>
              <a
                href={priceSendUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex shrink-0 items-center justify-center gap-1.5 h-11 rounded-full btn-gold-shimmer px-3.5 font-bold text-[11px] uppercase tracking-wider max-w-[58%]"
                aria-label={`WhatsApp this price for ${props.title} — no payment to inquire`}
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span className="truncate">WhatsApp this price</span>
              </a>
            </>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-6 rounded-2xl border border-[#ececec] bg-white p-6 shadow-sm md:p-7">
        {props.getYourGuideUrl && (
          <a
            href={props.getYourGuideUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full py-3 px-4 bg-accent-gold hover:bg-accent-gold-dark text-white rounded-xl font-bold transition-colors flex items-center justify-center gap-2 shadow-sm"
          >
            Book via GetYourGuide <ExternalLink className="w-4 h-4" />
          </a>
        )}

        <div>
          <p className="text-sm text-brand-green-light font-medium mb-1">
            {groupPricing ? "1 guest" : "From"}
          </p>
          <PromoPrice
            price={promoPrice}
            originalPrice={standardPrice}
            variant="card"
            from={!groupPricing}
            tierLabel={tierLabel}
          />
          {groupPricing ? (
            <p className="text-sm text-brand-green-light mt-1">
              {groupPricing.tiersIdr
                .slice(1)
                .map((price, i, rest) => {
                  const guests = i + 2
                  const label = i === rest.length - 1 ? `${guests}+ guests` : `${guests} guests`
                  return `${label} ${formatIdr(price)} each`
                })
                .join(" · ")}
              . Licensed guide optional.
            </p>
          ) : null}
          {isGuideOnly ? (
            <p className="text-sm text-brand-green-light mt-1">
              Guide only: English {formatIdr(LICENSED_GUIDE_PRICES_IDR.english)} · Japanese{" "}
              {formatIdr(LICENSED_GUIDE_PRICES_IDR.japanese)} · French{" "}
              {formatIdr(LICENSED_GUIDE_PRICES_IDR.french)}. Optional Japanese/French + driver tour:{" "}
              {formatIdr(GUIDE_UBUD_WITH_DRIVER_IDR)} in Ubud (outside: guide +{" "}
              {formatIdr(GUIDE_OUTSIDE_DRIVER_IDR)}). Per booking for {GUIDE_ONLY_HOURS} hours — not per
              person. Extra hour {formatIdr(GUIDE_EXTRA_HOUR_IDR)}.
            </p>
          ) : null}
          {props.tourSlug === "bali-atv-adventure" ? (
            <p className="mt-2 text-sm font-semibold text-brand-green">Lunch included</p>
          ) : null}
          {props.tourSlug === "whitewater-rafting" ? (
            <p className="mt-2 text-sm font-semibold text-brand-green">Lunch included</p>
          ) : null}
          {props.tourSlug === "atv-rafting-combo" ? (
            <p className="mt-2 text-sm font-semibold text-brand-green">Lunch included on the ATV ticket and the rafting ticket</p>
          ) : null}
          {props.tourSlug === "bali-atv-adventure" ? (
            <p className="text-sm text-brand-green-light mt-1">
              Order <span className="font-semibold text-brand-green">single bikes, tandem bikes, or both</span> in one booking ·
              tandem {formatIdr(getListPrice("tandem-atv"))} for two sharing ·{" "}
              <Link href={`/tours/${ATV_PREMIUM_SLUG}`} className="font-semibold text-brand-green underline-offset-2 hover:underline">
                Group of 3–5 with one tandem? Premium {ATV_PREMIUM_DISCOUNT_PERCENT}% off
              </Link>
            </p>
          ) : null}
          {isGroupMelukat ? (
            <p className="text-sm text-brand-green-light mt-1">
              4 / 6 / 8 / 10 guests · 10–12% off vs {formatIdr(MELUKAT_PRICE_IDR)} each ·{" "}
              <Link
                href="/tours/tirta-empu-purification"
                className="font-semibold text-brand-green underline-offset-2 hover:underline"
              >
                1–3 guests? Standard melukat
              </Link>
            </p>
          ) : null}
          {props.tourSlug === "tirta-empu-purification" ? (
            <p className="text-sm text-brand-green-light mt-1">
              <Link
                href={`/tours/${GROUP_PURIFICATION_SLUG}`}
                className="font-semibold text-brand-green underline-offset-2 hover:underline"
              >
                Group of 4+? Group purification 10–12% off
              </Link>
            </p>
          ) : null}
          {isAtvPremium ? (
            <div className="mt-2 space-y-2 text-sm text-brand-green-light">
              {[
                { label: "ATV + car (3–5)", packages: ATV_PREMIUM_PACKAGES },
                { label: "ATV self-meet (3–5)", packages: ATV_PREMIUM_SELF_MEET_PACKAGES },
                { label: "Land & River + car (2–7)", packages: ATV_RAFTING_PREMIUM_PACKAGES },
                { label: "Land & River self-meet (2–7)", packages: ATV_RAFTING_PREMIUM_SELF_MEET_PACKAGES },
                { label: "Land & River + HiAce (8–15)", packages: ATV_RAFTING_HIACE_PACKAGES },
                { label: "Land & River self-meet (8–15)", packages: ATV_RAFTING_HIACE_SELF_MEET_PACKAGES },
              ].map((set) => (
                <div key={set.label}>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-brand-green">{set.label}</p>
                  <ul className="space-y-0.5">
                    {set.packages.map((pkg) => (
                      <li key={pkg.key}>
                        {pkg.guests} guests ·{" "}
                        <span className="font-semibold text-brand-green">{formatIdr(pkg.priceIdr)}</span>{" "}
                        <span className="line-through opacity-70">{formatIdr(pkg.partsIdr)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <p>Per package, not per person · toggle shuttle or self-meet in the cards below.</p>
            </div>
          ) : null}
          {props.tourSlug === "atv-rafting-combo" ? (
            <p className="text-sm text-brand-green-light mt-1">
              <Link href={`/tours/${ATV_PREMIUM_SLUG}`} className="font-semibold text-brand-green underline-offset-2 hover:underline">
                Want a private shuttle or HiAce? Land & River from {formatIdr(ATV_RAFTING_PREMIUM_PACKAGES[0].priceIdr)}{" "}
                (2 guests) · HiAce from {formatIdr(ATV_RAFTING_HIACE_PACKAGES[0].priceIdr)} (8 guests)
              </Link>
            </p>
          ) : null}
          {props.tourSlug === "swing-heaven-bali" ? (
            <>
              <p className="text-sm text-brand-green-light mt-1">
                Lunch package {formatIdr(getListPrice("swing-heaven-lunch"))} · dress hire extra
              </p>
              <SwingHeavenShuttleMustLabel compact className="mt-3" />
            </>
          ) : null}
          {props.tourSlug === "aloha-ubud-swing" ? (
            <>
              <p className="text-sm text-brand-green-light mt-1">
                Entrance package {formatIdr(getListPrice("aloha-ubud-swing-entrance"))} · dress &
                photographer extra
              </p>
              <SwingHeavenShuttleMustLabel
                compact
                className="mt-3"
                variant="aloha-ubud-swing"
              />
            </>
          ) : null}
          {props.tourSlug === "griya-beji-waterfall" ? (
            <p className="text-sm text-brand-green-light mt-1">
              Palm reading IDR 1,000,000 · mental healing IDR 1,500,000 · admission extra
            </p>
          ) : null}
          {props.tourSlug === "balinese-cooking-class" ? (
            <p className="text-sm text-brand-green-light mt-1">
              Shared {formatIdr(COOKING_CLASS_PRICE_IDR)} (1–5) /{" "}
              {formatIdr(350_000)} (6–8) · private{" "}
              {formatIdr(COOKING_CLASS_PRIVATE_SOLO_IDR)} once · Petulu kitchen
            </p>
          ) : null}
          {isDirtBikeDayRoute(props.tourSlug) ? (
            <p className="text-sm text-brand-green-light mt-1">
              Safety gear, lunch & bike insurance in the price · hotel shuttle{" "}
              {formatIdr(KINTAMANI_DIRT_BIKE_SHUTTLE_IDR)} once · or self-meet in Suter
            </p>
          ) : null}
          {isDirtBikeMultiDay(props.tourSlug) ? (
            <p className="text-sm text-brand-green-light mt-1">
              Hotel night(s) · gear · lunch · first/last-day hotel transfer in the package
            </p>
          ) : null}
          {isDirtBikeRidingCourse(props.tourSlug) ? (
            <p className="text-sm text-brand-green-light mt-1">
              Gear, lunch, instructor & return hotel transfer included · min 2 riders
            </p>
          ) : null}
          {props.tourSlug === MOTORBIKE_TRIP_SLUG ? (
            <p className="text-sm text-brand-green-light mt-1">
              Canggu / Jimbaran / Nusa Dua shuttle {formatIdr(MOTORBIKE_SOUTH_SHUTTLE_IDR)} once
              per booking
            </p>
          ) : null}
          {isPrivateItinerary ? (
            <p className="text-sm text-brand-green-light mt-1">
              Consultation only · activities extra · clubs and spa stay yours
            </p>
          ) : null}
          {props.childPrice &&
          props.tourSlug !== "whitewater-rafting" &&
          props.tourSlug !== "canyon-tubing" ? (
            <p className="text-sm text-brand-green-light mt-1">
              Child from {formatIdr(props.childPrice)}
            </p>
          ) : null}
        </div>

        <div className="space-y-1.5 text-sm text-brand-green-light">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-brand-green shrink-0" />
            <span>{props.duration}</span>
          </div>
          {props.pickup ? (
            <div className="flex items-center gap-2">
              <Car className="w-4 h-4 text-brand-green shrink-0" />
              <span>{props.pickup}</span>
            </div>
          ) : null}
          {props.venue ? (
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-brand-green shrink-0" />
              <span>{props.venue}</span>
            </div>
          ) : null}
          {isAtvArenaTour(props.tourSlug) ? <AtvArenaMeetNote compact className="mt-2" /> : null}
          {isPayOnSpotTour(props.tourSlug) ? <PayOnSpotNote compact className="mt-2" /> : null}
        </div>

        {!isPrivateItinerary && configs.length > 1 ? (
          <div className="space-y-2 rounded-2xl border border-brand-green/10 bg-sand/40 p-3">
            <p className="text-[11px] font-bold uppercase tracking-wider text-brand-green-light">
              Tap to book your option
            </p>
            <div className="max-h-52 space-y-1.5 overflow-y-auto pr-0.5">
              {configs.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => {
                    setPrimaryId(option.id)
                    setOpen(true)
                  }}
                  className="flex w-full items-center justify-between gap-2 rounded-xl border border-brand-green/15 bg-white px-3 py-2.5 text-left transition-colors hover:border-brand-green/40 hover:bg-brand-green/5"
                >
                  <span className="text-sm font-semibold leading-snug text-brand-green">{option.title}</span>
                  <span className="shrink-0 whitespace-nowrap text-xs font-bold text-brand-green-light">
                    {formatIdr(
                      option.requiredDriverFeesIdr
                        ? option.adultPrice + option.requiredDriverFeesIdr.ubud
                        : option.adultPrice,
                    )}
                  </span>
                </button>
              ))}
            </div>
          </div>
        ) : null}

        <div className="space-y-3 lg:order-first">
        <p className="text-xs text-brand-green-light leading-relaxed">
          {isPrivateItinerary
            ? "Consultation only — there is no booking form or checkout for this itinerary. WhatsApp group type, dates, villa area, guest count, and your day list. We reply with a driver + activity quote. No payment to inquire."
            : "Tap below to enter your name, adult/child, location, and activity — then send everything to WhatsApp with the price included. Or start a free WhatsApp consultation. Use Ask about this to collect several activities into one chat."}
        </p>

        <div className="space-y-3">
          {isPrivateItinerary ? (
            <>
            <a
              href={consultationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 h-12 rounded-full btn-gold-shimmer font-bold text-sm uppercase tracking-wider"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Consultation <ArrowRight className="w-4 h-4" />
            </a>
            <AskAboutActivityButton
              slug={props.tourSlug}
              title={props.title}
              variant="row"
            />
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => {
                  setPrimaryId(null)
                  setOpen(true)
                }}
                className="w-full flex items-center justify-center gap-2 h-12 rounded-full btn-gold-shimmer font-bold text-sm uppercase tracking-wider"
              >
                {primaryBookLabel(props.tourSlug)}{" "}
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={consultationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 h-12 rounded-full border-2 border-brand-green bg-white font-bold text-sm uppercase tracking-wider text-brand-green hover:bg-brand-green/5 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp Consultation
              </a>
              <AskAboutActivityButton
                slug={props.tourSlug}
                title={props.title}
                variant="row"
              />
            </>
          )}
        </div>
        </div>
      </div>

      {isPrivateItinerary ? null : (
        <BookingPopup
          isOpen={open}
          onClose={() => setOpen(false)}
          tour={primary}
          tourOptions={configs.length > 1 ? configs : undefined}
          initialFleet={
            primary.atvFleetMix ? { singleBikes: 1, tandemBikes: 0 } : undefined
          }
        />
      )}
    </>
  )
}
