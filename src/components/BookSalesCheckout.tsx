"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowRight, Check, Clock, MapPin, MessageCircle } from "lucide-react"
import BookActivityButton from "@/components/BookActivityButton"
import PromoPrice from "@/components/PromoPrice"
import {
  ADVENTURES,
  getAdventureChildPrice,
  getAdventureListPrice,
  getAdventurePromoPrice,
} from "@/data/adventures"
import {
  COOKING_CLASS_SALES,
  MELUKAT_SALES,
  buildCookingClassWhatsAppUrl,
  buildCyclingCookingComboWhatsAppUrl,
  buildMelukatWhatsAppUrl,
  getCyclingCookingCombo,
  getSwingCookingCombo,
  buildSwingCookingComboWhatsAppUrl,
} from "@/data/cultureSales"
import { GRIYA_BEJI_SALES, GRIYA_BEJI_VENUE, buildGriyaBejiWhatsAppUrl } from "@/data/griyaBeji"
import { FEATURED_COMBOS, getComboListPrice, getComboCompareAtPrice } from "@/lib/combos"
import { getCyclingPromoDisplay, formatTierPriceTable } from "@/lib/pricing"
import { formatIdr, buildWhatsAppPriceSendUrl } from "@/lib/whatsapp"
import { SITE_URL } from "@/lib/seo"
import { notifyActivityClick } from "@/lib/web3forms"

type Props = {
  /** Pre-select / highlight an activity from ?activity= */
  initialActivityId?: string
  highlightCooking?: boolean
  highlightCultureCombo?: boolean
  highlightSwingCookingCombo?: boolean
  highlightMelukat?: boolean
  highlightGriya?: boolean
  highlightComboId?: string
}

export default function BookSalesCheckout({
  initialActivityId,
  highlightCooking = false,
  highlightCultureCombo = false,
  highlightSwingCookingCombo = false,
  highlightMelukat = false,
  highlightGriya = false,
  highlightComboId,
}: Props) {
  const highlighted = initialActivityId
    ? ADVENTURES.find((a) => a.id === initialActivityId)?.id
    : undefined

  const sorted = [...ADVENTURES].sort((a, b) => {
    if (a.id === highlighted) return -1
    if (b.id === highlighted) return 1
    return 0
  })

  const cultureCombo = getCyclingCookingCombo()
  const swingCookingCombo = getSwingCookingCombo()
  const cookingWhatsApp = buildCookingClassWhatsAppUrl()
  const cultureWhatsApp = buildCyclingCookingComboWhatsAppUrl()
  const swingCookingWhatsApp = buildSwingCookingComboWhatsAppUrl()
  const melukatWhatsApp = buildMelukatWhatsAppUrl()
  const griyaWhatsApp = buildGriyaBejiWhatsAppUrl()

  const isFocused = Boolean(
    highlighted ||
      highlightCooking ||
      highlightCultureCombo ||
      highlightSwingCookingCombo ||
      highlightMelukat ||
      highlightGriya ||
      highlightComboId,
  )

  const showCombos = !isFocused || Boolean(highlightComboId)
  const showCultureCombo = !isFocused || highlightCultureCombo
  const showSwingCookingCombo = !isFocused || highlightSwingCookingCombo
  const showAdventures = !isFocused || Boolean(highlighted)
  const showCooking = !isFocused || highlightCooking
  const showMelukat = !isFocused || highlightMelukat
  const showGriya = !isFocused || highlightGriya

  const visibleCombos = isFocused
    ? FEATURED_COMBOS.filter((c) => c.id === highlightComboId)
    : FEATURED_COMBOS
  const visibleAdventures = isFocused && highlighted
    ? sorted.filter((a) => a.id === highlighted)
    : isFocused
      ? []
      : sorted

  const focusedSticky = (() => {
    if (highlightComboId) {
      const combo = FEATURED_COMBOS.find((c) => c.id === highlightComboId)
      if (!combo) return null
      const price = getComboListPrice(combo)
      return {
        title: combo.name,
        priceLabel: formatIdr(price),
        pickupRule: "Pickup quoted on WhatsApp or self-meet — see combo notes",
        pageUrl: `${SITE_URL}/book?combo=${combo.id}`,
        bookActivityId: combo.primaryId,
        mixIds: combo.mixIds,
      }
    }
    if (highlightCultureCombo) {
      return {
        title: cultureCombo.name,
        priceLabel: formatIdr(cultureCombo.totalFromIdr),
        pickupRule: "Free Ubud pickup on both activities",
        pageUrl: `${SITE_URL}/book?activity=${cultureCombo.id}`,
        whatsappHref: cultureWhatsApp,
      }
    }
    if (highlightSwingCookingCombo) {
      return {
        title: swingCookingCombo.name,
        priceLabel: formatIdr(swingCookingCombo.totalFromIdr),
        pickupRule: "Swing shuttle required · cooking free Ubud pickup",
        pageUrl: `${SITE_URL}/book?activity=${swingCookingCombo.id}`,
        whatsappHref: swingCookingWhatsApp,
      }
    }
    if (highlightCooking) {
      return {
        title: COOKING_CLASS_SALES.name,
        priceLabel: formatIdr(COOKING_CLASS_SALES.priceIdr),
        pickupRule: "Free Ubud hotel pickup",
        pageUrl: `${SITE_URL}/book?activity=${COOKING_CLASS_SALES.id}`,
        whatsappHref: cookingWhatsApp,
      }
    }
    if (highlightMelukat) {
      return {
        title: MELUKAT_SALES.name,
        priceLabel: formatIdr(MELUKAT_SALES.priceIdr),
        pickupRule: "Pickup quoted on WhatsApp or self-meet",
        pageUrl: `${SITE_URL}/book?activity=${MELUKAT_SALES.id}`,
        whatsappHref: melukatWhatsApp,
      }
    }
    if (highlightGriya) {
      return {
        title: GRIYA_BEJI_SALES.name,
        priceLabel: formatIdr(GRIYA_BEJI_SALES.priceIdr),
        pickupRule: `Pickup IDR 400,000 or self-meet · ${GRIYA_BEJI_VENUE.area}`,
        pageUrl: `${SITE_URL}/book?activity=${GRIYA_BEJI_SALES.id}`,
        whatsappHref: griyaWhatsApp,
      }
    }
    if (highlighted) {
      const adv = ADVENTURES.find((a) => a.id === highlighted)
      if (!adv) return null
      const cyclingPromo = adv.id === "cycling" ? getCyclingPromoDisplay() : null
      const price = cyclingPromo ? cyclingPromo.promoPrice : getAdventurePromoPrice(adv.id)
      return {
        title: adv.name,
        priceLabel: formatIdr(price),
        pickupRule: adv.freeUbudPickup
          ? "Free Ubud hotel pickup"
          : adv.pickupIncluded
            ? "Hotel driver included"
            : "Pickup IDR 400,000 Ubud / 650,000 south — or self-meet",
        pageUrl: `${SITE_URL}/book?activity=${adv.id}`,
        bookActivityId: adv.id,
      }
    }
    return null
  })()

  const stickyWhatsAppHref =
    focusedSticky?.whatsappHref ??
    (focusedSticky
      ? buildWhatsAppPriceSendUrl({
          activity: focusedSticky.title,
          priceLabel: focusedSticky.priceLabel,
          pickupRule: focusedSticky.pickupRule,
          pageUrl: focusedSticky.pageUrl,
        })
      : null)

  return (
    <div className={`space-y-8 md:space-y-10${isFocused ? " pb-28" : ""}`}>
      {isFocused && focusedSticky ? (
        <div className="rounded-2xl border border-accent-gold/40 bg-white p-4 md:p-5 shadow-sm flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-bold uppercase tracking-wider text-accent-gold-dark">
              Selected for WhatsApp
            </p>
            <p className="font-display text-lg font-bold text-brand-green truncate">
              {focusedSticky.title}
            </p>
            <p className="text-sm text-brand-green-light">
              From {focusedSticky.priceLabel} · no payment to inquire
            </p>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            {stickyWhatsAppHref ? (
              <a
                href={stickyWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  notifyActivityClick(focusedSticky.title, "book-page-focused-whatsapp")
                }
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-green text-sand px-4 py-3 text-xs font-bold uppercase tracking-wider hover:bg-brand-green-light transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Send this on WhatsApp
              </a>
            ) : null}
            <Link
              href="/book"
              className="inline-flex items-center justify-center rounded-xl border border-brand-green/20 px-4 py-3 text-xs font-semibold text-brand-green hover:bg-brand-green/5 transition-colors"
            >
              Browse all activities
            </Link>
          </div>
        </div>
      ) : null}

      {showCombos ? (
      <section id="combos" className="space-y-6 pt-4">
        {!isFocused ? (
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-accent-gold-dark mb-1">
            Mix & match
          </p>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-brand-green">
            Popular activity combos
          </h2>
          <p className="text-sm text-brand-green-light mt-2 max-w-2xl">
            Flagship mix: ATV + Ayung rafting. Combos save 10% for two activities or 12% for three+.
            Gentler water is ATV + Wos tubing. Prefer culture? See cycling + cooking or swing + cooking
            below.
          </p>
        </div>
        ) : null}
        <div className={`grid grid-cols-1 gap-4 md:gap-6 ${isFocused ? "" : "md:grid-cols-2"}`}>
          {visibleCombos.map((combo) => {
            const price = getComboListPrice(combo)
            const compareAt = getComboCompareAtPrice(combo)
            const isHighlighted = highlightComboId === combo.id
            return (
              <article
                id={combo.id}
                key={combo.id}
                className={`scroll-mt-36 rounded-2xl border border-brand-green/10 bg-white p-5 md:p-6 flex flex-col gap-4 shadow-sm ${
                  isHighlighted ? "ring-2 ring-accent-gold/60" : ""
                }`}
              >
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-accent-gold-dark mb-1">
                    {combo.tagline}
                  </p>
                  <h3 className="font-display text-xl font-bold text-brand-green">{combo.name}</h3>
                  <p className="text-sm text-brand-green-light mt-2 leading-relaxed">
                    {combo.description}
                  </p>
                  <p className="text-xs text-brand-green-light mt-2">{combo.duration}</p>
                  {combo.id === "combo-atv-rafting" ? (
                    <Link
                      href="/tours/atv-rafting-combo"
                      className="inline-flex items-center gap-1 text-sm font-semibold text-brand-green hover:text-brand-green-light transition-colors mt-3"
                    >
                      Flagship sales page <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  ) : null}
                </div>
                <div className="mt-auto flex items-end justify-between gap-3">
                  <div>
                    <p className="text-[11px] uppercase tracking-wider text-brand-green-light mb-0.5">
                      From
                    </p>
                    {compareAt > price ? (
                      <div>
                        <span className="text-xs line-through text-brand-green-light/70 mr-1.5">
                          IDR {compareAt.toLocaleString("id-ID")}
                        </span>
                        <span className="text-lg font-bold text-brand-green">
                          IDR {price.toLocaleString("id-ID")}
                        </span>
                      </div>
                    ) : (
                      <span className="text-lg font-bold text-brand-green">
                        IDR {price.toLocaleString("id-ID")}
                      </span>
                    )}
                  </div>
                  <BookActivityButton
                    activityId={combo.primaryId}
                    initialMixIds={combo.mixIds}
                    label="Book Combo"
                    className="shrink-0 rounded-xl bg-brand-green text-sand px-4 py-2.5 text-xs font-bold uppercase tracking-wider hover:bg-brand-green-light transition-colors"
                  />
                </div>
              </article>
            )
          })}
        </div>
      </section>
      ) : null}

      {showCultureCombo ? (
      <section
        id={cultureCombo.id}
        className={`scroll-mt-36 space-y-4 rounded-3xl border border-brand-green/10 bg-white p-5 md:p-8 shadow-sm ${
          highlightCultureCombo ? "ring-2 ring-accent-gold/60" : ""
        }`}
      >
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-accent-gold-dark mb-1">
            {cultureCombo.tagline}
          </p>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-brand-green">
            {cultureCombo.name}
          </h2>
          <p className="text-sm md:text-base text-brand-green-light mt-2 leading-relaxed max-w-3xl">
            {cultureCombo.description}
          </p>
        </div>
        <ul className="space-y-2">
          {cultureCombo.timeline.map((line) => (
            <li key={line} className="flex items-start gap-2 text-sm text-brand-green">
              <Check className="w-4 h-4 text-accent-gold-dark shrink-0 mt-0.5" />
              <span>{line}</span>
            </li>
          ))}
        </ul>
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 pt-2">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-brand-green-light mb-0.5">
              From (both, per person)
            </p>
            <PromoPrice
              price={cultureCombo.totalFromIdr}
              originalPrice={cultureCombo.totalCompareAtIdr}
              variant="card"
              from
              tierLabel={`${formatIdr(cultureCombo.cyclingPriceIdr)} cycling promo (was ${formatIdr(cultureCombo.cyclingListPriceIdr)}) + ${formatIdr(cultureCombo.cookingPriceIdr)} cooking`}
            />
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href={cultureWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => notifyActivityClick(cultureCombo.name, "book-page-whatsapp")}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-green text-sand px-5 py-3 text-xs font-bold uppercase tracking-wider hover:bg-brand-green-light transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Book culture day
            </a>
            <Link
              href={cultureCombo.itineraryHref}
              className="inline-flex items-center gap-1 rounded-xl border border-brand-green/15 px-4 py-3 text-xs font-semibold text-brand-green hover:bg-brand-green/5 transition-colors"
            >
              Full-day itinerary <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>
      ) : null}

      {showSwingCookingCombo ? (
      <section
        id={swingCookingCombo.id}
        className={`scroll-mt-36 space-y-4 rounded-3xl border border-brand-green/10 bg-white p-5 md:p-8 shadow-sm ${
          highlightSwingCookingCombo ? "ring-2 ring-accent-gold/60" : ""
        }`}
      >
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-accent-gold-dark mb-1">
            {swingCookingCombo.tagline}
          </p>
          <h2 className="font-display text-2xl md:text-3xl font-bold text-brand-green">
            {swingCookingCombo.name}
          </h2>
          <p className="text-sm md:text-base text-brand-green-light mt-2 leading-relaxed max-w-3xl">
            {swingCookingCombo.description}
          </p>
        </div>
        <ul className="space-y-2">
          {swingCookingCombo.timeline.map((line) => (
            <li key={line} className="flex items-start gap-2 text-sm text-brand-green">
              <Check className="w-4 h-4 text-accent-gold-dark shrink-0 mt-0.5" />
              <span>{line}</span>
            </li>
          ))}
        </ul>
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 pt-2">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-brand-green-light mb-0.5">
              From (both, per person)
            </p>
            <p className="text-2xl font-bold text-brand-green">
              {formatIdr(swingCookingCombo.totalFromIdr)}
            </p>
            <p className="text-xs text-brand-green-light mt-1">
              {formatIdr(swingCookingCombo.swingPriceIdr)} swing +{" "}
              {formatIdr(swingCookingCombo.cookingPriceIdr)} cooking · {swingCookingCombo.duration}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href={swingCookingWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => notifyActivityClick(swingCookingCombo.name, "book-page-whatsapp")}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-green text-sand px-5 py-3 text-xs font-bold uppercase tracking-wider hover:bg-brand-green-light transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Book swing + kitchen
            </a>
            <Link
              href={swingCookingCombo.itineraryHref}
              className="inline-flex items-center gap-1 rounded-xl border border-brand-green/15 px-4 py-3 text-xs font-semibold text-brand-green hover:bg-brand-green/5 transition-colors"
            >
              Full-day itinerary <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>
      ) : null}

      {showAdventures
        ? visibleAdventures.map((adv) => {
        const cyclingPromo = adv.id === "cycling" ? getCyclingPromoDisplay() : null
        const price = cyclingPromo ? cyclingPromo.promoPrice : getAdventurePromoPrice(adv.id)
        const originalPrice = cyclingPromo ? cyclingPromo.standardPrice : getAdventureListPrice(adv.id)
        const childPrice = getAdventureChildPrice(adv.id)
        const isHighlight = adv.id === highlighted

        return (
          <article
            key={adv.id}
            id={adv.id}
            className={`scroll-mt-36 grid grid-cols-1 md:grid-cols-[240px_minmax(0,1fr)] lg:grid-cols-[280px_minmax(0,1fr)_220px] gap-6 lg:gap-8 items-stretch ${
              isHighlight ? "ring-2 ring-accent-gold/60 rounded-3xl p-3 md:p-4 bg-white/60" : ""
            }`}
          >
            <Link
              href={`/tours/${adv.tourSlug}`}
              onClick={() => notifyActivityClick(adv.name, "book-page")}
              className="relative aspect-[4/3] md:aspect-auto md:min-h-[200px] overflow-hidden rounded-2xl lg:rounded-3xl bg-brand-green/5"
            >
              <Image
                src={adv.image}
                alt={adv.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 280px"
                className="object-cover hover:scale-105 transition-transform duration-500"
              />
            </Link>

            <div className="flex flex-col justify-center space-y-3 min-w-0">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-accent-gold-dark mb-1">
                  {adv.tagline}
                </p>
                <h2 className="font-display text-2xl md:text-3xl font-bold text-brand-green">
                  {adv.name}
                </h2>
              </div>
              <p className="text-sm md:text-base text-brand-green-light leading-relaxed">
                {adv.description}
              </p>
              <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-brand-green-light">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-brand-green shrink-0" />
                  {adv.duration}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-brand-green shrink-0" />
                  {adv.paxLabel}
                </span>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1">
                {adv.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2 text-sm text-brand-green">
                    <Check className="w-4 h-4 text-accent-gold-dark shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              {adv.freeUbudPickup ? (
                <p className="text-xs font-semibold text-brand-green bg-brand-green/8 rounded-lg px-3 py-2 w-fit">
                  Free Ubud hotel pickup included
                </p>
              ) : adv.id === "swing-heaven" ||
                adv.id === "aloha-ubud-swing" ||
                adv.requiredShuttle ? (
                <p className="text-sm font-black uppercase tracking-wide text-brand-green rounded-xl px-3 py-2.5 w-fit bg-accent-gold/20 border-2 border-accent-gold">
                  Include shuttle — must · IDR 400,000
                </p>
              ) : adv.pickupIncluded ? (
                <p className="text-xs font-semibold text-brand-green bg-brand-green/8 rounded-lg px-3 py-2 w-fit">
                  Hotel driver included — required, no self-meet
                </p>
              ) : null}
              <p className="text-xs text-brand-green-light opacity-80">
                {formatTierPriceTable(adv.id)}
              </p>
              <Link
                href={`/tours/${adv.tourSlug}`}
                onClick={() => notifyActivityClick(adv.name, "book-page")}
                className="inline-flex items-center gap-1 text-sm font-semibold text-brand-green hover:text-brand-green-light transition-colors w-fit"
              >
                Full itinerary & details <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="flex flex-col justify-center gap-4 md:col-span-2 lg:col-span-1 bg-white rounded-2xl border border-brand-green/10 p-5 shadow-sm">
              <div>
                <p className="text-xs font-medium text-brand-green-light uppercase tracking-wider mb-1">
                  From
                </p>
                <PromoPrice
                  price={price}
                  originalPrice={originalPrice}
                  variant="card"
                  from
                  tierLabel={
                    cyclingPromo
                      ? cyclingPromo.tierLabel
                      : adv.id === "rafting" || adv.id === "canyon-tubing"
                      ? "2+ discount — IDR 450,000 per person"
                      : adv.id === "jeep-sunrise"
                        ? "Sit-in 2.3M for 2 · 2.85M for 3 · tracking 1.8M for 2"
                        : adv.id === "kintamani-day"
                          ? "Private · min 2 guests · promo"
                          : "3+ group rate — book more, save more"
                  }
                />
                {childPrice ? (
                  <p className="text-xs text-brand-green-light mt-1">
                    Child from {formatIdr(childPrice)}
                  </p>
                ) : null}
              </div>
              <BookActivityButton
                activityId={adv.id}
                label="Book This Activity"
                className="w-full flex items-center justify-center gap-2 h-12 rounded-xl bg-brand-green text-sand font-bold text-sm uppercase tracking-wider hover:bg-brand-green-light transition-colors"
              />
              <p className="text-[11px] text-center text-brand-green-light leading-relaxed">
                Enter guests &amp; date, then send to WhatsApp with the price included. Switch
                activities inside the form.
              </p>
            </div>
          </article>
        )
      })
        : null}

      {showCooking ? (
      <article
        id={COOKING_CLASS_SALES.id}
        className={`scroll-mt-36 grid grid-cols-1 md:grid-cols-[240px_minmax(0,1fr)] lg:grid-cols-[280px_minmax(0,1fr)_220px] gap-6 lg:gap-8 items-stretch ${
          highlightCooking ? "ring-2 ring-accent-gold/60 rounded-3xl p-3 md:p-4 bg-white/60" : ""
        }`}
      >
        <Link
          href={`/tours/${COOKING_CLASS_SALES.tourSlug}`}
          onClick={() => notifyActivityClick(COOKING_CLASS_SALES.name, "book-page")}
          className="relative aspect-[4/3] md:aspect-auto md:min-h-[200px] overflow-hidden rounded-2xl lg:rounded-3xl bg-brand-green/5"
        >
          <Image
            src={COOKING_CLASS_SALES.image}
            alt={COOKING_CLASS_SALES.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, 280px"
            className="object-cover hover:scale-105 transition-transform duration-500"
          />
        </Link>

        <div className="flex flex-col justify-center space-y-3 min-w-0">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-accent-gold-dark mb-1">
              {COOKING_CLASS_SALES.tagline}
            </p>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-brand-green">
              {COOKING_CLASS_SALES.name}
            </h2>
          </div>
          <p className="text-sm md:text-base text-brand-green-light leading-relaxed">
            {COOKING_CLASS_SALES.description}
          </p>
          <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-brand-green-light">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-brand-green shrink-0" />
              {COOKING_CLASS_SALES.duration}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-brand-green shrink-0" />
              Shared · Tumang village near Ubud
            </span>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1">
            {COOKING_CLASS_SALES.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2 text-sm text-brand-green">
                <Check className="w-4 h-4 text-accent-gold-dark shrink-0 mt-0.5" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-x-4 gap-y-2 pt-1">
            <Link
              href={`/tours/${COOKING_CLASS_SALES.tourSlug}`}
              onClick={() => notifyActivityClick(COOKING_CLASS_SALES.name, "book-page")}
              className="inline-flex items-center gap-1 text-sm font-semibold text-brand-green hover:text-brand-green-light transition-colors w-fit"
            >
              Full class details <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <a
              href={COOKING_CLASS_SALES.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm font-semibold text-brand-green hover:text-brand-green-light transition-colors w-fit"
            >
              tumangbaliclass.com <ArrowRight className="w-3.5 h-3.5" />
            </a>
            <Link
              href="/book?activity=combo-cycling-cooking"
              className="inline-flex items-center gap-1 text-sm font-semibold text-brand-green hover:text-brand-green-light transition-colors w-fit"
            >
              Pair with cycling <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        <div className="flex flex-col justify-center gap-4 md:col-span-2 lg:col-span-1 bg-white rounded-2xl border border-brand-green/10 p-5 shadow-sm">
          <div>
            <p className="text-xs font-medium text-brand-green-light uppercase tracking-wider mb-1">
              Shared promo / person
            </p>
            <PromoPrice
              price={COOKING_CLASS_SALES.priceIdr}
              originalPrice={COOKING_CLASS_SALES.standardPriceIdr}
              variant="card"
              from
            />
            <p className="text-xs text-brand-green-light mt-1">
              Private {formatIdr(COOKING_CLASS_SALES.privateSoloIdr)} / person ·{" "}
              {formatIdr(COOKING_CLASS_SALES.privateSoloIdr)} once · Ubud pickup included
            </p>
          </div>
          <a
            href={cookingWhatsApp}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => notifyActivityClick(COOKING_CLASS_SALES.name, "book-page-whatsapp")}
            className="w-full flex items-center justify-center gap-2 h-12 rounded-xl bg-brand-green text-sand font-bold text-sm uppercase tracking-wider hover:bg-brand-green-light transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            Book on WhatsApp
          </a>
          <p className="text-[11px] text-center text-brand-green-light leading-relaxed">
            Morning (market tour) or afternoon — free to inquire. Ask to add ricefield cycling the same day.
          </p>
        </div>
      </article>
      ) : null}

      {showMelukat ? (
      <article
        id={MELUKAT_SALES.id}
        className={`scroll-mt-36 grid grid-cols-1 md:grid-cols-[240px_minmax(0,1fr)] lg:grid-cols-[280px_minmax(0,1fr)_220px] gap-6 lg:gap-8 items-stretch ${
          highlightMelukat ? "ring-2 ring-accent-gold/60 rounded-3xl p-3 md:p-4 bg-white/60" : ""
        }`}
      >
        <Link
          href={`/tours/${MELUKAT_SALES.tourSlug}`}
          onClick={() => notifyActivityClick(MELUKAT_SALES.name, "book-page")}
          className="relative aspect-[4/3] md:aspect-auto md:min-h-[200px] overflow-hidden rounded-2xl lg:rounded-3xl bg-brand-green/5"
        >
          <Image
            src={MELUKAT_SALES.image}
            alt={MELUKAT_SALES.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, 280px"
            className="object-cover hover:scale-105 transition-transform duration-500"
          />
        </Link>

        <div className="flex flex-col justify-center space-y-3 min-w-0">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-accent-gold-dark mb-1">
              {MELUKAT_SALES.tagline}
            </p>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-brand-green">
              {MELUKAT_SALES.name}
            </h2>
          </div>
          <p className="text-sm md:text-base text-brand-green-light leading-relaxed">
            {MELUKAT_SALES.description}
          </p>
          <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-brand-green-light">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-brand-green shrink-0" />
              {MELUKAT_SALES.duration}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-brand-green shrink-0" />
              Tirta Empul or Pura Beji
            </span>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1">
            {MELUKAT_SALES.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2 text-sm text-brand-green">
                <Check className="w-4 h-4 text-accent-gold-dark shrink-0 mt-0.5" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
          <p className="text-xs font-semibold text-brand-green bg-brand-green/8 rounded-lg px-3 py-2 w-fit">
            Private shuttle included (Ubud area)
          </p>
          <Link
            href={`/tours/${MELUKAT_SALES.tourSlug}`}
            onClick={() => notifyActivityClick(MELUKAT_SALES.name, "book-page")}
            className="inline-flex items-center gap-1 text-sm font-semibold text-brand-green hover:text-brand-green-light transition-colors w-fit"
          >
            Full itinerary &amp; details <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="flex flex-col justify-center gap-4 md:col-span-2 lg:col-span-1 bg-white rounded-2xl border border-brand-green/10 p-5 shadow-sm">
          <div>
            <p className="text-xs font-medium text-brand-green-light uppercase tracking-wider mb-1">
              Private / person
            </p>
            <PromoPrice
              price={MELUKAT_SALES.priceIdr}
              originalPrice={MELUKAT_SALES.priceIdr}
              variant="card"
              from
            />
            <p className="text-xs text-brand-green-light mt-1">
              Shuttle + guide + breakfast included
            </p>
          </div>
          <a
            href={melukatWhatsApp}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => notifyActivityClick(MELUKAT_SALES.name, "book-page-whatsapp")}
            className="w-full flex items-center justify-center gap-2 h-12 rounded-xl bg-brand-green text-sand font-bold text-sm uppercase tracking-wider hover:bg-brand-green-light transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            Book on WhatsApp
          </a>
          <p className="text-[11px] text-center text-brand-green-light leading-relaxed">
            Typical 08:00 or 09:00 start. Share hotel name and guest count — free to inquire.
          </p>
        </div>
      </article>
      ) : null}

      {showGriya ? (
      <article
        id={GRIYA_BEJI_SALES.id}
        className={`scroll-mt-36 grid grid-cols-1 md:grid-cols-[240px_minmax(0,1fr)] lg:grid-cols-[280px_minmax(0,1fr)_220px] gap-6 lg:gap-8 items-stretch ${
          highlightGriya ? "ring-2 ring-accent-gold/60 rounded-3xl p-3 md:p-4 bg-white/60" : ""
        }`}
      >
        <Link
          href={`/tours/${GRIYA_BEJI_SALES.tourSlug}`}
          onClick={() => notifyActivityClick(GRIYA_BEJI_SALES.name, "book-page")}
          className="relative aspect-[4/3] md:aspect-auto md:min-h-[200px] overflow-hidden rounded-2xl lg:rounded-3xl bg-brand-green/5"
        >
          <Image
            src={GRIYA_BEJI_SALES.image}
            alt={GRIYA_BEJI_SALES.imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, 280px"
            className="object-cover hover:scale-105 transition-transform duration-500"
          />
        </Link>

        <div className="flex flex-col justify-center space-y-3 min-w-0">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-accent-gold-dark mb-1">
              {GRIYA_BEJI_SALES.tagline}
            </p>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-brand-green">
              {GRIYA_BEJI_SALES.name}
            </h2>
          </div>
          <p className="text-sm md:text-base text-brand-green-light leading-relaxed">
            {GRIYA_BEJI_SALES.description}
          </p>
          <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-brand-green-light">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-brand-green shrink-0" />
              {GRIYA_BEJI_SALES.duration}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-brand-green shrink-0" />
              {GRIYA_BEJI_VENUE.area}
            </span>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1">
            {GRIYA_BEJI_SALES.highlights.map((h) => (
              <li key={h} className="flex items-start gap-2 text-sm text-brand-green">
                <Check className="w-4 h-4 text-accent-gold-dark shrink-0 mt-0.5" />
                <span>{h}</span>
              </li>
            ))}
          </ul>
          <p className="text-xs font-semibold text-brand-green bg-brand-green/8 rounded-lg px-3 py-2 w-fit">
            Pickup IDR 400,000 or self-meet · admission extra
          </p>
          <Link
            href={`/tours/${GRIYA_BEJI_SALES.tourSlug}`}
            onClick={() => notifyActivityClick(GRIYA_BEJI_SALES.name, "book-page")}
            className="inline-flex items-center gap-1 text-sm font-semibold text-brand-green hover:text-brand-green-light transition-colors w-fit"
          >
            Full itinerary &amp; details <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="flex flex-col justify-center gap-4 md:col-span-2 lg:col-span-1 bg-white rounded-2xl border border-brand-green/10 p-5 shadow-sm">
          <div>
            <p className="text-xs font-medium text-brand-green-light uppercase tracking-wider mb-1">
              Purification from
            </p>
            <PromoPrice
              price={GRIYA_BEJI_SALES.priceIdr}
              originalPrice={GRIYA_BEJI_SALES.priceIdr}
              variant="card"
              from
            />
            <p className="text-xs text-brand-green-light mt-1">
              Palm 1M · healing 1.5M · not Tirta Empul
            </p>
          </div>
          <a
            href={griyaWhatsApp}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => notifyActivityClick(GRIYA_BEJI_SALES.name, "book-page-whatsapp")}
            className="w-full flex items-center justify-center gap-2 h-12 rounded-xl bg-brand-green text-sand font-bold text-sm uppercase tracking-wider hover:bg-brand-green-light transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            Book on WhatsApp
          </a>
          <p className="text-[11px] text-center text-brand-green-light leading-relaxed">
            Say purification, palm reading, or mental healing. Gate admission extra. Free to inquire.
          </p>
        </div>
      </article>
      ) : null}

      {isFocused && stickyWhatsAppHref && focusedSticky ? (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-brand-green/10 bg-white/95 backdrop-blur px-4 py-3 shadow-[0_-4px_20px_rgba(0,0,0,0.08)] [padding-bottom:max(0.75rem,env(safe-area-inset-bottom))]">
          <div className="mx-auto flex max-w-7xl items-center gap-3">
            <div className="min-w-0 flex-1">
              <p className="text-[11px] font-medium text-brand-green-light leading-none">From</p>
              <p className="font-display text-lg font-bold text-brand-green leading-tight truncate">
                {focusedSticky.priceLabel}
              </p>
            </div>
            <a
              href={stickyWhatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                notifyActivityClick(focusedSticky.title, "book-page-sticky-whatsapp")
              }
              className="flex shrink-0 items-center justify-center gap-1.5 h-11 rounded-full btn-gold-shimmer px-4 font-bold text-xs uppercase tracking-wider"
            >
              <MessageCircle className="w-4 h-4" />
              Send this on WhatsApp
            </a>
          </div>
        </div>
      ) : null}
    </div>
  )
}
