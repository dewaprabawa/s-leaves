"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { createPortal } from 'react-dom';
import dynamic from 'next/dynamic';
import { X, ExternalLink, Info, MapPin, CheckCircle2, Bike, Waves, Users } from 'lucide-react';
import { formatIdr } from '@/lib/whatsapp';
import {
  createInvoiceNumber,
  type InvoiceDraft,
} from '@/lib/invoice';
import InvoicePaymentPanel from '@/components/InvoicePaymentPanel';
import { getTourSlugForActivity } from '@/lib/bookingTourDetails';
import { getAllTourSlugs, getTourBySlug } from '@/data/tours';
import { MEETING_POINT } from '@/lib/meetingPoint';
import { privateShuttleBookingLabel } from '@/data/privateShuttle';
import {
  PICKUP_FEE_IDR,
  PICKUP_FEE_SOUTH_IDR,
  getHotelPickupFeeIdr,
  getCompareAtSubtotal,
  getListPrice,
  hasTierPromo,
  JEEP_SITIN_GROUP_IDR,
  JEEP_SITIN_PAIR_TOTAL_IDR,
  JEEP_TRACKING_GROUP_IDR,
  JEEP_TRACKING_PAIR_TOTAL_IDR,
  quoteActivity,
  quotePickup,
} from '@/lib/pricing';
import {
  ACTIVITY_SHORT_LABEL,
  MIX_ADDON_OPTIONS,
  atvFleetGuestCount,
  quoteAtvFleet,
  quoteMixedActivities,
  type MixableActivityId,
} from '@/lib/combos';
import BookingTourDetailPanel from '@/components/BookingTourDetailPanel';
import PromoPrice from '@/components/PromoPrice';
import { notifyActivityClick, notifyBookingSubmitted } from '@/lib/web3forms';
import {
  isSwingHeavenBookingId,
  SWING_HEAVEN_SHUTTLE_MUST_LABEL,
  SWING_HEAVEN_SHUTTLE_MUST_SUBLINE,
  SWING_HEAVEN_SHUTTLE_NOTICE,
  SWING_HEAVEN_SHUTTLE_NOTICE_SHORT,
  swingHeavenShuttleLabel,
} from '@/data/swingHeaven';
import {
  alohaShuttleLabel,
  ALOHA_SHUTTLE_MUST_LABEL,
  ALOHA_SHUTTLE_MUST_SUBLINE,
  ALOHA_SHUTTLE_NOTICE,
  isAlohaUbudSwingBookingId,
} from '@/data/alohaUbudSwing';

const MapPicker = dynamic(() => import('./MapPicker'), { ssr: false, loading: () => <div className="w-full h-full bg-sand-dark animate-pulse flex items-center justify-center text-brand-green">Loading map...</div> });

const UBUD_CENTER = { lat: -8.5069, lng: 115.2625 };

/** Midday slots offered for ATV (single/tandem) and ATV combos. */
function withMiddaySlots(times: string[]): string[] {
  const merged = [...times];
  for (const extra of ['11:00', '12:00']) {
    if (!merged.includes(extra)) merged.push(extra);
  }
  return merged.sort();
}

/**
 * Start times for ATV + rafting/tubing combos: includes 11:00 and 12:00,
 * capped at 13:00 (1:00 PM) so the day still reaches the river's final run.
 */
function comboAvailableTimes(times: string[]): string[] {
  return withMiddaySlots(times.filter((t) => t <= '13:00'));
}

export type TourOptionalAddon = {
  id: string
  label: string
  blurb: string
  perPerson: number
  /** Charge once per booking instead of × guest count (e.g. a south-area shuttle). */
  flat?: boolean
  /** Add-ons sharing a group are mutually exclusive (e.g. one licensed-guide language). */
  group?: string
  /** Quantity cap independent of guest count (e.g. extra guide hours). */
  maxQty?: number
  /** Price suffix before selection; defaults to "per booking" / "per guest". */
  unitLabel?: string
  /** Requested on the booking but priced on WhatsApp — adds nothing to the estimate. Use with flat. */
  quoteOnly?: boolean
  /** Flat add-on priced by hotel pin (e.g. licensed-guide private shuttle). */
  zonedFeesIdr?: { ubud: number; outside: number }
}

function addonMaxQty(addon: TourOptionalAddon, guestCount: number) {
  if (addon.flat) return 1
  if (addon.maxQty) return addon.maxQty
  return Math.max(1, guestCount)
}

function addonUnitPrice(addon: TourOptionalAddon, isOutUbud = false) {
  if (addon.zonedFeesIdr) {
    return isOutUbud ? addon.zonedFeesIdr.outside : addon.zonedFeesIdr.ubud
  }
  return addon.perPerson
}

function addonAmount(addon: TourOptionalAddon, qty: number, isOutUbud = false) {
  if (qty <= 0 || addon.quoteOnly) return 0
  const unit = addonUnitPrice(addon, isOutUbud)
  return addon.flat ? unit : unit * qty
}

function addonSummary(addon: TourOptionalAddon, qty: number, isOutUbud = false) {
  if (addon.quoteOnly) return `${addon.label} · price quoted on WhatsApp`
  const unit = addonUnitPrice(addon, isOutUbud)
  if (addon.zonedFeesIdr) {
    return `${addon.label} · ${formatIdr(unit)} (${isOutUbud ? "outside Ubud" : "Ubud area"})`
  }
  if (addon.flat) {
    return `${addon.label} · ${formatIdr(unit)} (once per booking)`
  }
  return `${addon.label} · ${formatIdr(unit)} × ${qty}`
}

export interface TourConfig {
  id: string
  title: string
  times: string[]
  adultPrice: number
  kidPrice?: number | null
  minPax: number
  getYourGuideUrl?: string
  /** Free pickup within Ubud only (surcharge applies outside Ubud) — cycling, cooking class */
  freeUbudPickup?: boolean
  /** Pickup is bundled into the tour price island-wide, no arena self-meet — jeep tour, private day tours */
  pickupIncluded?: boolean
  /**
   * Shuttle is mandatory (no self-meet). Fee comes from quotePickup
   * (Swing Heaven: flat IDR 400,000 — not free within Ubud).
   */
  requiredShuttle?: boolean
  /** True only for activities that actually depart from the All New Bali Adventure arena (ATV, rafting, canyon tubing) */
  meetsAtArena?: boolean
  /** Optional pickup is our private shuttle: the driver waits during the activity, no Grab needed. */
  privateShuttle?: boolean
  /** Self-meet only — do not offer hotel pickup (Luwak coffee plantation) */
  pickupNotOffered?: boolean
  /**
   * Quote against this catalog ActivityId when the dropdown id is a product
   * variant (jeep tracking / sunset). Keeps private 2 / 3+ jeep tiers.
   */
  pricingActivityId?: string
  /** Per-person price by adult count for tours without a catalog tier table (index 0 = 1 guest; last applies to larger groups). */
  groupTierPricesIdr?: readonly number[]
  /** adultPrice is charged once per booking, not per guest (licensed guide only). */
  perBooking?: boolean
  /** Package seats exactly this many guests — the people counter is locked (ATV premium packages). */
  fixedPax?: number
  /** Same parts booked separately; shows the package saving as a strike-through. */
  compareAtPrice?: number
  /** Replaces the "Hotel pickup included" copy when pickupIncluded is set (e.g. a guide who meets you). */
  includedMeetCopy?: { title: string; body: string; short: string }
  /** Optional per-person add-ons (jeep hot spring, swing dress hire). Not mix-combo activities. */
  optionalAddons?: TourOptionalAddon[]
  /** Intro copy above optional add-ons. Defaults to jeep hot-spring text if omitted. */
  optionalAddonsIntro?: string
  /** Optional hotel shuttle at one flat price per booking, island-wide (Kintamani dirt bike). Replaces the per-area pickup fee. */
  pickupFlatFeeIdr?: number
  /**
   * Required private driver with published Ubud / outside fees
   * (Japanese & French licensed guide standalone). Overrides quotePickup when set.
   */
  requiredDriverFeesIdr?: { ubud: number; outside: number }
  /** Self-meet venue when hotel pickup is not selected (e.g. Swing Heaven Bongkasa). */
  selfMeet?: {
    name: string
    address: string
    mapUrl: string
  }
  /** JS weekday numbers the date must match. Kecak is Sunday (0) and Tuesday (2). */
  allowedWeekdays?: readonly number[]
  /**
   * ATV adventure: guest picks how many single bikes and how many tandem bikes
   * in one order (not either/or).
   */
  atvFleetMix?: boolean
}

function catalogTourForBooking(activityId: string, mappedSlug?: string) {
  if (mappedSlug) {
    const mapped = getTourBySlug(mappedSlug)
    if (mapped) return mapped
  }
  const direct = getTourBySlug(activityId)
  if (direct) return direct
  const slug = getAllTourSlugs()
    .slice()
    .sort((a, b) => b.length - a.length)
    .find((item) => activityId === item || activityId.startsWith(`${item}-`))
  return slug ? getTourBySlug(slug) : undefined
}

function localIsoDate(date: Date): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

function weekdayOfIso(iso: string): number {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, (m || 1) - 1, d || 1).getDay()
}

function nextAllowedDate(weekdays: readonly number[]): string {
  const start = new Date()
  for (let i = 0; i < 21; i++) {
    const d = new Date(start)
    d.setDate(start.getDate() + i)
    if (weekdays.includes(d.getDay())) return localIsoDate(d)
  }
  return localIsoDate(start)
}

export function BookingPopup({
  isOpen,
  onClose,
  tour,
  tourOptions,
  initialMixIds,
  initialFleet,
}: {
  isOpen: boolean
  onClose: () => void
  tour: TourConfig | null
  tourOptions?: TourConfig[]
  /** Pre-selected mix-in activities for combo packages */
  initialMixIds?: string[]
  /** Prefill single/tandem bike counts when opening an ATV fleet booking */
  initialFleet?: { singleBikes: number; tandemBikes: number }
}) {
  const [mounted, setMounted] = useState(false);
  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [guestType, setGuestType] = useState<"Adult" | "Child">("Adult");
  const [adults, setAdults] = useState(2);
  const [kids, setKids] = useState(0);
  const [childrenAges, setChildrenAges] = useState("");
  const [time, setTime] = useState("");
  const [date, setDate] = useState("");
  const [location, setLocation] = useState<{lat: number, lng: number} | null>(UBUD_CENTER);
  const [isOutUbud, setIsOutUbud] = useState(false);
  /** True once the guest has tapped / searched / located — pin starts at Ubud centre by default. */
  const [pinSet, setPinSet] = useState(false);
  const [locationDetails, setLocationDetails] = useState("");
  const [notes, setNotes] = useState("");
  const [selectedTourId, setSelectedTourId] = useState(tour?.id || "");
  const [showDetails, setShowDetails] = useState(false);
  const [showPinMap, setShowPinMap] = useState(false);
  /** Safari’s location prompt must sit above the booking sheet to be tappable. */
  const [locationPromptOpen, setLocationPromptOpen] = useState(false);
  const [wantsPickup, setWantsPickup] = useState(false);
  /** Return to the same hotel is always included with hotel pickup — no extra tick. */
  const sameDropOff = true;
  const [step, setStep] = useState<'form' | 'invoice'>('form');
  const [invoice, setInvoice] = useState<InvoiceDraft | null>(null);
  const [mixIds, setMixIds] = useState<string[]>([]);
  /** Optional add-on quantities by id (0 = not selected). */
  const [addonQty, setAddonQty] = useState<Record<string, number>>({});
  /** ATV fleet mix: single bikes (1 rider) + tandem bikes (2 riders). */
  const [singleBikes, setSingleBikes] = useState(1);
  const [tandemBikes, setTandemBikes] = useState(0);

  const activeTour =
    (tourOptions && tourOptions.find((t) => t.id === selectedTourId)) ||
    tour
  const isAtvFleetMix = activeTour?.atvFleetMix === true
  const fleetGuestAdults = isAtvFleetMix
    ? atvFleetGuestCount(singleBikes, tandemBikes)
    : 0

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (isOpen && tour) {
      setSelectedTourId(tour.id);
      setGuestName("");
      setGuestEmail("");
      setGuestType("Adult");
      setAdults(Math.max(tour.minPax, 1));
      setKids(0);
      setChildrenAges("");
      setTime(tour.times[0] || "");
      setDate(
        tour.allowedWeekdays?.length
          ? nextAllowedDate(tour.allowedWeekdays)
          : localIsoDate(new Date())
      );
      setLocation(UBUD_CENTER);
      setIsOutUbud(false);
      setPinSet(false);
      setLocationDetails("");
      setNotes("");
      setShowDetails(false);
      setShowPinMap(false);
      setLocationPromptOpen(false);
      setWantsPickup(
        tour.pickupNotOffered !== true &&
          (tour.requiredShuttle === true ||
            tour.pickupIncluded === true ||
            tour.freeUbudPickup === true),
      );
      setStep('form');
      setInvoice(null);
      setMixIds(initialMixIds ?? []);
      setAddonQty({});
      if (tour.atvFleetMix) {
        setKids(0)
        setChildrenAges('')
        setSingleBikes(Math.max(0, initialFleet?.singleBikes ?? 1))
        setTandemBikes(Math.max(0, initialFleet?.tandemBikes ?? 0))
        if ((initialFleet?.singleBikes ?? 1) + (initialFleet?.tandemBikes ?? 0) < 1) {
          setSingleBikes(1)
          setTandemBikes(0)
        }
      } else {
        setSingleBikes(1)
        setTandemBikes(0)
      }
    }
  }, [isOpen, tour, initialMixIds, initialFleet]);

  useEffect(() => {
    if (!isOpen || !activeTour?.title) return
    notifyActivityClick(activeTour.title, 'booking-popup')
  }, [isOpen, activeTour?.id, activeTour?.title]);

  useEffect(() => {
    if (!activeTour) return
    setAdults((prev) => Math.max(activeTour.minPax, prev || activeTour.minPax))
    setTime(activeTour.times[0] || "")
    setShowDetails(false)
    setWantsPickup(
      activeTour.pickupNotOffered !== true &&
        (activeTour.requiredShuttle === true ||
          activeTour.pickupIncluded === true ||
          activeTour.freeUbudPickup === true),
    )
    const mixKey = (activeTour.pricingActivityId ?? activeTour.id) as MixableActivityId
    const allowed = new Set((MIX_ADDON_OPTIONS[mixKey] ?? []).map((o) => o.id))
    setMixIds((prev) =>
      prev.filter(
        (id) =>
          allowed.has(id as MixableActivityId) &&
          id !== activeTour.id &&
          id !== activeTour.pricingActivityId,
      ),
    )
    const allowedAddons = new Set((activeTour.optionalAddons ?? []).map((a) => a.id))
    setAddonQty((prev) => {
      const next: Record<string, number> = {}
      for (const [id, qty] of Object.entries(prev)) {
        if (allowedAddons.has(id) && qty > 0) next[id] = qty
      }
      return next
    })
  }, [activeTour?.id])

  // Keep dialog above the fixed navbar and lock page scroll while open.
  // iOS Safari’s toolbar and keyboard sit on top of `bottom: 0`. Track the
  // visual viewport so the invoice button and “use this pin” stay tappable.
  useEffect(() => {
    if (!isOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const root = document.documentElement
    const syncViewport = () => {
      const vv = window.visualViewport
      const inset = vv
        ? Math.max(0, window.innerHeight - vv.offsetTop - vv.height)
        : 0
      root.style.setProperty('--booking-vv-bottom', `${Math.round(inset)}px`)
    }
    syncViewport()
    window.visualViewport?.addEventListener('resize', syncViewport)
    window.visualViewport?.addEventListener('scroll', syncViewport)
    window.addEventListener('resize', syncViewport)
    return () => {
      document.body.style.overflow = previousOverflow
      window.visualViewport?.removeEventListener('resize', syncViewport)
      window.visualViewport?.removeEventListener('scroll', syncViewport)
      window.removeEventListener('resize', syncViewport)
      root.style.removeProperty('--booking-vv-bottom')
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose()
    }
    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [isOpen, onClose])

  // ATV (single/tandem) + rafting/tubing combo: latest start 1:00 PM (13:00),
  // because the ATV ride + ~15 min transfer must still reach the river's final run.
  // ATV-only bookings keep every normal time, including 2:00 PM.
  // If a later time (14:00) was picked first, clamp to the latest allowed slot.
  useEffect(() => {
    if (!isOpen || !activeTour) return
    const ids = [activeTour.pricingActivityId ?? activeTour.id, ...mixIds]
    const hasAtv =
      activeTour.atvFleetMix === true ||
      ids.includes('single-atv') ||
      ids.includes('tandem-atv')
    const hasWater = ids.includes('rafting') || ids.includes('canyon-tubing')
    if (!hasAtv || !hasWater) return
    const allowed = comboAvailableTimes(activeTour.times)
    if (!allowed.length) return
    setTime((prev) => (allowed.includes(prev) ? prev : allowed[allowed.length - 1]))
  }, [isOpen, activeTour?.id, activeTour?.pricingActivityId, activeTour?.atvFleetMix, activeTour?.times, mixIds])

  // When switching into ATV fleet via the activity dropdown, seed at least one bike.
  useEffect(() => {
    if (!isOpen || !activeTour?.atvFleetMix) return
    if (singleBikes + tandemBikes >= 1) return
    setSingleBikes(1)
    setTandemBikes(0)
  }, [isOpen, activeTour?.id, activeTour?.atvFleetMix, singleBikes, tandemBikes])

  // Keep adult count in sync with activity minimums (rafting / tandem need 2+)
  useEffect(() => {
    if (!isOpen || !activeTour) return
    if (activeTour.atvFleetMix) {
      const fleetAdults = atvFleetGuestCount(singleBikes, tandemBikes)
      setAdults(Math.max(1, fleetAdults))
      return
    }
    const rafting = activeTour.id === 'rafting' || mixIds.includes('rafting')
    const tandem = activeTour.id === 'tandem-atv'
    const min = tandem || rafting ? 2 : Math.max(activeTour.minPax, 1)
    if (activeTour.fixedPax) {
      setAdults(activeTour.fixedPax)
      return
    }
    setAdults((prev) => {
      const next = Math.max(min, prev || min)
      if (tandem && next % 2 !== 0) return next + 1
      return next
    })
  }, [isOpen, activeTour?.id, activeTour?.fixedPax, activeTour?.atvFleetMix, mixIds, singleBikes, tandemBikes])

  // Cap add-on qty when guest count drops (hooks must run before any early return).
  useEffect(() => {
    if (!isOpen || !activeTour?.optionalAddons?.length) return
    const guestCount = Math.max(1, adults) + kids
    setAddonQty((prev) => {
      let changed = false
      const next = { ...prev }
      for (const addon of activeTour.optionalAddons ?? []) {
        const current = next[addon.id] ?? 0
        if (current <= 0) continue
        const max = addonMaxQty(addon, guestCount)
        if (current > max) {
          next[addon.id] = max
          changed = true
        }
      }
      return changed ? next : prev
    })
  }, [isOpen, adults, kids, activeTour?.id, activeTour?.optionalAddons])

  if (!mounted || !isOpen || !activeTour) return null;

  const hasKidPricing = activeTour.kidPrice !== null && activeTour.kidPrice !== undefined;
  const totalPax = adults + kids;
  const isTandem = activeTour.id === 'tandem-atv';
  /** ATV uses bike counts / child seats — hide the Adult/Child “You are” toggle. */
  const isAtvBooking =
    isAtvFleetMix ||
    activeTour.id === 'atv-fleet' ||
    activeTour.id === 'single-atv' ||
    activeTour.id === 'tandem-atv' ||
    activeTour.pricingActivityId === 'single-atv' ||
    activeTour.pricingActivityId === 'tandem-atv' ||
    Boolean(activeTour.id?.startsWith('atv-premium'))
  const invoiceGuestType = isAtvBooking ? 'Adult' : guestType

  const mixOptions =
    MIX_ADDON_OPTIONS[
      (activeTour.pricingActivityId ?? activeTour.id) as MixableActivityId
    ] ?? [];
  const isCombo = mixIds.length > 0;
  const includesRafting =
    activeTour.id === 'rafting' || mixIds.includes('rafting');
  // Single/tandem ATV + tubing or rafting combo: latest start 1:00 PM.
  // The ATV ride plus the ~15-minute transfer to the river must still reach
  // the final rafting/tubing run of the day — a 2:00 PM start arrives too late.
  // ATV on its own is not capped and keeps all normal times.
  const comboActivityIds = [
    activeTour.pricingActivityId ?? activeTour.id,
    ...(isAtvFleetMix && tandemBikes > 0 ? (['tandem-atv'] as const) : []),
    ...mixIds,
  ]
  const capsAtOnePm =
    isCombo &&
    (comboActivityIds.includes('single-atv') ||
      comboActivityIds.includes('tandem-atv') ||
      isAtvFleetMix) &&
    (comboActivityIds.includes('rafting') ||
      comboActivityIds.includes('canyon-tubing'))
  // Single/tandem ATV also offers 11:00 and 12:00 starts (not just combos),
  // even if an entry point's time list does not include them yet.
  const isAtvPrimary =
    isAtvFleetMix ||
    ['single-atv', 'tandem-atv'].includes(
      activeTour.pricingActivityId ?? activeTour.id,
    )
  const availableTimes = capsAtOnePm
    ? comboAvailableTimes(activeTour.times)
    : isAtvPrimary
      ? withMiddaySlots(activeTour.times)
      : activeTour.times
  /** Adults used for pricing — must match steppers; rafting requires 2+ */
  const minAdults = isTandem || includesRafting ? 2 : Math.max(activeTour.minPax, 1);
  const fleetNeedsBike = isAtvFleetMix && singleBikes + tandemBikes < 1
  const fleetKidsNeedSingle = isAtvFleetMix && kids > 0 && singleBikes < 1
  const isInvalidPax =
    adults < minAdults ||
    totalPax < activeTour.minPax ||
    (isTandem && adults % 2 !== 0) ||
    fleetNeedsBike ||
    fleetKidsNeedSingle;

  const fleetQuote = isAtvFleetMix
    ? quoteAtvFleet({
        singleBikes,
        tandemBikes,
        children: kids,
        mixIds,
      })
    : null
  const mixedQuote = isAtvFleetMix
    ? fleetQuote
    : isCombo
      ? quoteMixedActivities({
          primaryId: activeTour.pricingActivityId ?? activeTour.id,
          mixIds,
          adults,
          children: kids,
        })
      : null
  const activityQuote = isAtvFleetMix
    ? null
    : quoteActivity({
        activityId: activeTour.pricingActivityId ?? activeTour.id,
        adults,
        children: kids,
        // Keeps the price visible for tours without a tiered pricing table
        // (cooking class, coffee plantation, private day tours, etc.)
        fallbackAdultPrice: activeTour.adultPrice,
        fallbackChildPrice: activeTour.kidPrice,
        fallbackTierPrices: activeTour.groupTierPricesIdr,
        fallbackPerBooking: activeTour.perBooking,
      })
  const addonGuestCount = Math.max(1, adults) + kids
  const selectedAddons = (activeTour.optionalAddons ?? [])
    .map((addon) => ({
      addon,
      qty: Math.min(
        addonQty[addon.id] ?? 0,
        addonMaxQty(addon, addonGuestCount),
      ),
    }))
    .filter((row) => row.qty > 0)
  const addonTotal = selectedAddons.reduce(
    (sum, { addon, qty }) => sum + addonAmount(addon, qty, isOutUbud),
    0,
  )
  const hasFreeUbudPickup = activeTour.freeUbudPickup === true;
  const pickupIncluded = activeTour.pickupIncluded === true;
  const requiredShuttle = activeTour.requiredShuttle === true;
  const requiredDriverFees = activeTour.requiredDriverFeesIdr
  const isRequiredGuideDriver = Boolean(requiredDriverFees)
  const isSwingHeaven =
    isSwingHeavenBookingId(activeTour.id) ||
    isSwingHeavenBookingId(activeTour.pricingActivityId);
  const isAlohaSwing =
    isAlohaUbudSwingBookingId(activeTour.id) ||
    isAlohaUbudSwingBookingId(activeTour.pricingActivityId);
  const isZonedRequiredShuttle = isSwingHeaven || isAlohaSwing;
  const pickupNotOffered = activeTour.pickupNotOffered === true;
  // ATV / rafting / tubing always self-meet at All New Bali Adventure when no
  // shuttle is booked — even when the entry point did not flag meetsAtArena
  // (e.g. tour detail pages), so the invoice can send the arena location.
  const arenaActivityIds = ['single-atv', 'tandem-atv', 'rafting', 'canyon-tubing'];
  const involvesArenaActivity =
    arenaActivityIds.includes(activeTour.pricingActivityId ?? activeTour.id) ||
    mixIds.some((id) => arenaActivityIds.includes(id));
  const meetsAtArena = activeTour.meetsAtArena === true || involvesArenaActivity;
  const selfMeet = activeTour.selfMeet
  const meetLabel = meetsAtArena
    ? MEETING_POINT.label
    : selfMeet
      ? selfMeet.name
      : null
  const meetAddress = meetsAtArena
    ? MEETING_POINT.address
    : selfMeet
      ? selfMeet.address
      : null
  const meetMapUrl = meetsAtArena
    ? MEETING_POINT.mapUrl
    : selfMeet
      ? selfMeet.mapUrl
      : undefined
  const hasFixedMeet = Boolean(meetLabel)
  // Required shuttle always quotes as wantsPickup. Zoned parks (Swing Heaven / Aloha) are never free-Ubud.
  const effectiveWantsPickup = requiredShuttle || wantsPickup
  const pickupQuote = quotePickup({
    wantsPickup: effectiveWantsPickup && !isRequiredGuideDriver,
    freeUbudPickup: isZonedRequiredShuttle
      ? false
      : hasFreeUbudPickup || pickupIncluded,
    isOutUbud: pickupIncluded ? false : isOutUbud,
    sameDropOff,
  });
  const guideDriverFee = requiredDriverFees
    ? isOutUbud
      ? requiredDriverFees.outside
      : requiredDriverFees.ubud
    : 0
  const requiredShuttleLabel = isRequiredGuideDriver
    ? isOutUbud
      ? 'Required private driver (outside Ubud)'
      : 'Required private driver (Ubud area)'
    : isSwingHeaven
    ? swingHeavenShuttleLabel(isOutUbud, pickupQuote.total)
    : isAlohaSwing
      ? alohaShuttleLabel(isOutUbud, pickupQuote.total)
    : requiredShuttle
      ? pickupQuote.total > 0
        ? 'Required shuttle'
        : 'Required shuttle · free within Ubud'
      : null

  const activityTotal = mixedQuote
    ? mixedQuote.discountedSubtotal
    : (activityQuote?.activitySubtotal ?? 0) + (activityQuote?.childSubtotal ?? 0);
  const pickupFlatFee = activeTour.pickupFlatFeeIdr ?? null
  const hotelPickupFeeIdr = pickupFlatFee ?? getHotelPickupFeeIdr(isOutUbud)
  const pickupFee = isRequiredGuideDriver
    ? guideDriverFee
    : pickupFlatFee !== null
    ? (effectiveWantsPickup ? pickupFlatFee : 0)
    : pickupQuote.total;
  const totalCost = activityTotal + addonTotal + pickupFee;
  const packageCompareAt =
    !mixedQuote && activityQuote && activeTour.compareAtPrice && activeTour.compareAtPrice > activityQuote.activitySubtotal
      ? activeTour.compareAtPrice
      : null;
  const compareAtActivityTotal = mixedQuote
    ? mixedQuote.compareAtSubtotal
    : packageCompareAt
      ? packageCompareAt
    : activityQuote
      ? getCompareAtSubtotal(activityQuote)
      : 0;
  const compareAtTotal =
    compareAtActivityTotal +
    (mixedQuote ? 0 : activityQuote?.childSubtotal ?? 0) +
    addonTotal +
    pickupFee;
  const tierPromoActive = mixedQuote
    ? mixedQuote.discountAmount > 0 || mixedQuote.discountedSubtotal < mixedQuote.compareAtSubtotal
    : packageCompareAt
      ? true
    : activityQuote
      ? hasTierPromo(activityQuote)
      : false;
  const totalSavings = Math.max(0, compareAtTotal - totalCost)
  /** Never show “Combo · 0% off” — prefer real combo %, else group/package rate. */
  const promoBadgeLabel = mixedQuote
    ? mixedQuote.discountPercent > 0
      ? `Combo · ${mixedQuote.discountPercent}% off`
      : totalSavings > 0
        ? mixedQuote.quotes.find((q) => hasTierPromo(q))?.tierLabel ?? 'Group rate'
        : undefined
    : packageCompareAt
      ? 'Package promo'
      : activityQuote?.tierLabel

  const toggleMixId = (id: string) => {
    setMixIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    )
  };
  const setAddonCount = (id: string, nextQty: number) => {
    const addon = (activeTour?.optionalAddons ?? []).find((a) => a.id === id)
    if (!addon) return
    const max = addonMaxQty(addon, addonGuestCount)
    const qty = Math.max(0, Math.min(max, nextQty))
    setAddonQty((prev) => {
      if (qty <= 0) {
        if (!(id in prev)) return prev
        const { [id]: _, ...rest } = prev
        return rest
      }
      if (prev[id] === qty && !addon.group) return prev
      const next = { ...prev, [id]: qty }
      if (addon.group) {
        for (const other of activeTour?.optionalAddons ?? []) {
          if (other.id !== id && other.group === addon.group) delete next[other.id]
        }
      }
      return next
    })
  }
  const handlePinSelect = (lat: number, lng: number, isOut: boolean, placeName?: string) => {
    setLocation({ lat, lng });
    setIsOutUbud(isOut);
    setPinSet(true);
    if (placeName) {
      setLocationDetails((prev) => (prev.trim().length >= 2 ? prev : placeName));
    }
  };

  const nameOk = guestName.trim().length >= 2;
  const needsHotelAddress = effectiveWantsPickup
  const locationOk = needsHotelAddress
    ? pinSet && Boolean(location) && locationDetails.trim().length >= 2
    : true;
  const dateAllowed =
    !activeTour.allowedWeekdays?.length ||
    (date.length === 10 && activeTour.allowedWeekdays.includes(weekdayOfIso(date)))
  const canSubmit = nameOk && locationOk && !isInvalidPax && dateAllowed;
  const submitHint = !nameOk
    ? 'Enter your name to continue'
    : !dateAllowed
      ? 'Pick a Sunday or Tuesday'
      : fleetNeedsBike
        ? 'Add at least one ATV'
        : fleetKidsNeedSingle
          ? 'Add a single ATV for child seats'
          : isInvalidPax
            ? includesRafting && adults < minAdults
              ? 'Rafting needs 2 riders — add a bike'
              : `Need ${minAdults} riders to continue`
            : needsHotelAddress && (!pinSet || !location)
              ? 'Set your hotel pin to continue'
              : needsHotelAddress && locationDetails.trim().length < 2
                ? 'Add your hotel address to continue'
                : null
  const detailTourSlug = getTourSlugForActivity(
    activeTour.pricingActivityId ?? activeTour.id,
  );
  const selectedCatalogTour = catalogTourForBooking(
    activeTour.pricingActivityId ?? activeTour.id,
    detailTourSlug,
  );

  const handleBook = () => {
    if (!nameOk) return alert("Please enter your name.");
    if (activeTour.allowedWeekdays?.length && !activeTour.allowedWeekdays.includes(weekdayOfIso(date))) {
      return alert('This Kecak runs only on Sunday and Tuesday. Please pick one of those dates.');
    }
    if (capsAtOnePm && time > '13:00') {
      return alert('ATV + rafting/tubing combo must start by 1:00 PM at the latest — the ATV ride plus the ~15-minute transfer to the river must still reach the final rafting run of the day. Please pick 1:00 PM or earlier. (ATV-only bookings can still start at 2:00 PM.)');
    }
    if (isTandem && (adults < 2 || adults % 2 !== 0)) {
      return alert('Tandem ATV requires an even number of riders (2, 4, 6…).');
    }
    if (!effectiveWantsPickup) {
      // meet at arena / self-arranged — no address needed
    } else if (!pinSet || !location) {
      return alert(
        requiredShuttle
          ? "Required shuttle: please set your hotel pin."
          : "Please set your hotel pin.",
      );
    } else if (locationDetails.trim().length < 2) {
      return alert(
        requiredShuttle
          ? "Required shuttle: please enter your hotel / pickup address."
          : "Please enter your hotel / pickup address.",
      );
    }

    const bookingLocation = effectiveWantsPickup
      ? locationDetails.trim()
      : meetLabel
        ? `Meet at ${meetLabel}${meetAddress ? ` — ${meetAddress}` : ""}`
        : "Self-arranged — no operator pickup";
    const bookingMapUrl = effectiveWantsPickup
      ? location
        ? `https://www.google.com/maps/search/?api=1&query=${location.lat},${location.lng}`
        : undefined
      : meetMapUrl;

    if (isInvalidPax) return alert(`Minimum ${minAdults} adult(s) required${includesRafting ? ' when rafting is included' : ''}.`);

    const pickupNoteParts: string[] = [];
    if (requiredShuttle) {
      pickupNoteParts.push(
        `${requiredShuttleLabel ?? SWING_HEAVEN_SHUTTLE_NOTICE_SHORT}: ${
          pickupFee > 0 ? formatIdr(pickupFee) : 'IDR 0'
        }`,
      );
      if (isSwingHeaven) pickupNoteParts.push(SWING_HEAVEN_SHUTTLE_NOTICE);
      if (isAlohaSwing) pickupNoteParts.push(ALOHA_SHUTTLE_NOTICE);
    } else if (!effectiveWantsPickup) {
      pickupNoteParts.push(
        meetLabel
          ? `Self meet at ${meetLabel} — no pickup fee`
          : 'Self-arranged — no operator pickup',
      );
    } else if (pickupIncluded) {
      pickupNoteParts.push(activeTour.includedMeetCopy?.short ?? 'Hotel pickup & drop-off included in tour price');
    } else if (pickupFlatFee !== null) {
      pickupNoteParts.push(`Hotel shuttle +${formatIdr(pickupFlatFee)} (once per booking)`);
    } else if (hasFreeUbudPickup && !isOutUbud) {
      pickupNoteParts.push('Free Ubud pickup (cycling tour)');
    } else {
      if (pickupQuote.pickupFee) pickupNoteParts.push(`Pickup +IDR ${pickupQuote.pickupFee.toLocaleString('id-ID')}`);
      if (pickupQuote.dropFee) pickupNoteParts.push(`Return drop same hotel +IDR ${pickupQuote.dropFee.toLocaleString('id-ID')}`);
      if (pickupQuote.outOfUbudFee) pickupNoteParts.push(`Out of Ubud +IDR ${pickupQuote.outOfUbudFee.toLocaleString('id-ID')}`);
    }
    const appendQuoteNotes = (q: NonNullable<typeof activityQuote>, labelOverride?: string) => {
      const label = labelOverride ?? ACTIVITY_SHORT_LABEL[q.activityId] ?? q.activityId
      if (q.activityId === 'tandem-atv') {
        pickupNoteParts.unshift(
          `${label} · ${adults} riders (${q.tierLabel}): ${formatIdr(q.unitPrice)} × ${q.units} ${q.unitLabel}`,
        )
      } else if (q.unitLabel === 'booking') {
        pickupNoteParts.unshift(`${label} · ${formatIdr(q.unitPrice)} per booking · ${adults} guest(s)`)
      } else {
        pickupNoteParts.unshift(
          `${label} · ${q.tierLabel}: ${formatIdr(q.unitPrice)} × ${q.units} adult(s)`,
        )
      }
      if (q.childCount > 0 && q.childSubtotal > 0) {
        pickupNoteParts.unshift(
          `${label} · children: ${formatIdr(q.childUnitPrice)} × ${q.childCount}`,
        )
      }
    }
    if (mixedQuote) {
      for (const q of mixedQuote.quotes) appendQuoteNotes(q)
    } else if (activityQuote) {
      appendQuoteNotes(activityQuote, activeTour.title)
    }
    if (activeTour.pricingActivityId === 'kintamani-day') {
      pickupNoteParts.push(
        'Itinerary: jeep or tracking · natural hot spring (ticket included) · breakfast included · Umah Kuno coffee · rice terrace',
      )
    } else if (
      activeTour.pricingActivityId === 'jeep-sunrise' ||
      activeTour.pricingActivityId === 'jeep-tracking'
    ) {
      pickupNoteParts.push(
        activeTour.pricingActivityId === 'jeep-tracking'
          ? `Tracking jeep · breakfast included after the viewpoint · lunch optional · ${formatIdr(JEEP_TRACKING_PAIR_TOTAL_IDR)} for 2 guests`
          : `Sit-in jeep · breakfast included after the viewpoint · lunch optional · ${formatIdr(JEEP_SITIN_PAIR_TOTAL_IDR)} for 2 guests`,
      )
    }
    for (const { addon, qty } of selectedAddons) {
      pickupNoteParts.push(addonSummary(addon, qty, isOutUbud))
    }

    const lineItems: { label: string; amount: number }[] = []
    const pushQuoteLines = (
      q: NonNullable<typeof activityQuote>,
      title: string,
    ) => {
      if (q.activityId === 'tandem-atv') {
        lineItems.push({
          label: `${title} — ${adults} riders · ${q.units} ${q.unitLabel} × ${formatIdr(q.unitPrice)} (${q.tierLabel})`,
          amount: q.activitySubtotal,
        })
      } else if (q.unitLabel === 'booking') {
        lineItems.push({
          label: `${title} — once per booking (${adults} guest${adults === 1 ? '' : 's'})`,
          amount: q.activitySubtotal,
        })
      } else {
        lineItems.push({
          label: `${title} — ${q.units} adult(s) × ${formatIdr(q.unitPrice)} (${q.tierLabel})`,
          amount: q.activitySubtotal,
        })
      }
      if (q.childCount > 0 && q.childSubtotal > 0) {
        lineItems.push({
          label: `${title} — ${q.childCount} child(ren) × ${formatIdr(q.childUnitPrice)}`,
          amount: q.childSubtotal,
        })
      }
    }
    if (mixedQuote) {
      for (const q of mixedQuote.quotes) {
        pushQuoteLines(q, ACTIVITY_SHORT_LABEL[q.activityId] ?? q.activityId)
      }
      if (mixedQuote.discountAmount > 0) {
        lineItems.push({
          label: `Combo discount (${mixedQuote.discountPercent}%)`,
          amount: -mixedQuote.discountAmount,
        })
      }
    } else if (activityQuote) {
      pushQuoteLines(activityQuote, activeTour.title)
    }
    for (const { addon, qty } of selectedAddons) {
      if (addon.quoteOnly) continue
      const unit = addonUnitPrice(addon, isOutUbud)
      lineItems.push({
        label: addon.zonedFeesIdr
          ? `${addon.label} — ${formatIdr(unit)} (${isOutUbud ? "outside Ubud" : "Ubud area"})`
          : addon.flat
            ? `${addon.label} — ${formatIdr(unit)} (once per booking)`
            : `${addon.label} — ${qty} × ${formatIdr(unit)}`,
        amount: addonAmount(addon, qty, isOutUbud),
      })
    }
    if (requiredShuttle || pickupFee > 0) {
      lineItems.push({
        label: requiredShuttle
          ? requiredShuttleLabel ?? 'Required shuttle'
          : pickupFlatFee !== null
            ? 'Hotel shuttle (once per booking)'
          : sameDropOff
            ? 'Hotel pickup & return transfer'
            : 'Hotel pickup transfer',
        amount: pickupFee,
      });
    }

    const draft: InvoiceDraft = {
      invoiceNumber: createInvoiceNumber(),
      issuedAt: new Date().toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
      guestName: guestName.trim(),
      guestType: invoiceGuestType,
      adults,
      children: kids,
      childrenAges: kids > 0 ? childrenAges.trim() || undefined : undefined,
      activity: isAtvFleetMix
        ? [
            `ATV · ${singleBikes} single bike${singleBikes === 1 ? '' : 's'}`,
            tandemBikes > 0
              ? `${tandemBikes} tandem bike${tandemBikes === 1 ? '' : 's'}`
              : null,
            mixIds.length
              ? mixIds.map((id) => ACTIVITY_SHORT_LABEL[id] ?? id).join(' + ')
              : null,
          ]
            .filter(Boolean)
            .join(' · ')
        : mixedQuote
          ? `${activeTour.title} + ${mixedQuote.labels.slice(1).join(' + ')}`
          : selectedAddons.length
            ? `${activeTour.title} + ${selectedAddons.map(({ addon, qty }) =>
                addon.flat ? addon.label : `${addon.label} ×${qty}`,
              ).join(' + ')}`
            : activeTour.title,
      activityOption: isAtvFleetMix
        ? `Fleet mix · ${fleetGuestAdults} adult rider${fleetGuestAdults === 1 ? '' : 's'}${
            mixIds.length && mixedQuote?.discountPercent
              ? ` · ${mixedQuote.discountPercent}% combo`
              : ''
          }`
        : mixedQuote
          ? `Combo (${mixedQuote.discountPercent}% mix discount)`
          : undefined,
      date,
      time,
      location: bookingLocation,
      // No shuttle: send the self-meet pin (All New Bali Adventure for
      // ATV / rafting / tubing) in the WhatsApp invoice + PDF.
      mapUrl: !effectiveWantsPickup ? bookingMapUrl : undefined,
      hasPickup: effectiveWantsPickup,
      venueName: !effectiveWantsPickup
        ? involvesArenaActivity
          ? MEETING_POINT.name
          : selfMeet?.name
        : undefined,
      notes: [
        notes.trim() || null,
        isAtvFleetMix
          ? `ATV fleet: ${singleBikes} single · ${tandemBikes} tandem · ${fleetGuestAdults} adult riders${
              mixedQuote && mixedQuote.discountAmount > 0
                ? ` · combo save ${formatIdr(mixedQuote.discountAmount)}`
                : ''
            }`
          : mixedQuote
            ? `Mixed activities: ${mixedQuote.labels.join(' + ')} · save ${formatIdr(mixedQuote.discountAmount)}`
            : null,
        pickupNoteParts.join(' · '),
      ].filter(Boolean).join(' · ') || undefined,
      lineItems,
      total: totalCost,
      pageUrl:
        typeof window !== 'undefined'
          ? `${window.location.origin}${window.location.pathname}${window.location.search}`
          : undefined,
    };

    void notifyBookingSubmitted({
      guestName: draft.guestName,
      email: guestEmail.trim() || undefined,
      activity: draft.activity,
      date: draft.date,
      time: draft.time,
      guests: `${adults} adult(s)${kids > 0 ? `, ${kids} child(ren)` : ''}`,
      location: draft.location,
      price: formatIdr(draft.total),
      notes: draft.notes,
      source: 'booking-popup',
    })

    setInvoice(draft);
    setStep('invoice');
  };

  return createPortal(
    <>
    <div
      className={`fixed inset-x-0 top-0 z-[200] flex justify-center bg-black/60 p-3 sm:p-6 ${locationPromptOpen ? 'pointer-events-none' : ''}`}
      style={{ bottom: 'var(--booking-vv-bottom, 0px)' }}
      role="dialog"
      aria-modal="true"
      aria-label="Book experience"
      onClick={onClose}
    >
      <div
        className="relative flex h-full min-h-0 w-full max-w-4xl flex-col"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="hidden md:inline-flex absolute top-4 right-4 z-[250] p-2.5 bg-white hover:bg-gray-100 rounded-full text-brand-green transition-colors shadow-xl border border-brand-green/10"
          aria-label="Close booking"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="relative flex min-h-0 w-full flex-1 flex-col overflow-y-auto overscroll-contain rounded-3xl bg-sand shadow-2xl md:flex-row">
        {showDetails && detailTourSlug ? (
          <BookingTourDetailPanel
            tourSlug={detailTourSlug}
            onClose={() => setShowDetails(false)}
          />
        ) : null}
        <div className="md:hidden sticky top-0 z-[300] flex items-center justify-between gap-3 px-4 py-3 bg-sand border-b border-brand-green/10 rounded-t-3xl">
          <h2 className="text-xl font-serif text-brand-green font-bold truncate">Book Experience</h2>
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 p-2.5 bg-white hover:bg-gray-100 rounded-full text-brand-green transition-colors shadow-lg border border-brand-green/10"
            aria-label="Close booking"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Desktop side panel (meeting point / big map). Hidden on mobile:
            the form starts immediately, meeting info sits in the form, and
            the pickup map appears inline when shuttle is toggled. */}
        <div className="hidden md:block w-full md:w-1/2 h-64 md:h-auto min-h-[350px] relative md:rounded-l-3xl md:rounded-tr-none overflow-hidden border-r border-brand-green/10">
          {!effectiveWantsPickup ? (
            hasFixedMeet && meetLabel ? (
              <div className="flex h-full min-h-[350px] flex-col justify-center bg-brand-green/5 p-6 md:p-8">
                <p className="text-xs font-bold uppercase tracking-wider text-brand-green-light mb-2">
                  Meeting point
                </p>
                <h3 className="font-display text-2xl font-bold text-brand-green uppercase leading-tight mb-3">
                  {meetLabel}
                </h3>
                <p className="text-sm text-brand-green-light leading-relaxed mb-4">
                  No hotel pickup — meet at the venue. Arrive at your selected time; no pickup surcharge applies.
                </p>
                {meetAddress ? (
                  <p className="text-sm text-brand-green-light mb-6">{meetAddress}</p>
                ) : null}
                {meetMapUrl ? (
                <a
                  href={meetMapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand-green px-4 py-3 text-sm font-bold text-sand hover:bg-brand-green-light transition-colors"
                >
                  Open in Google Maps <ExternalLink className="w-4 h-4" />
                </a>
                ) : null}
              </div>
            ) : (
              <div className="flex h-full min-h-[350px] flex-col justify-center bg-brand-green/5 p-6 md:p-8">
                <p className="text-xs font-bold uppercase tracking-wider text-brand-green-light mb-2">
                  Meeting point
                </p>
                <h3 className="font-display text-2xl font-bold text-brand-green uppercase leading-tight mb-3">
                  Self-arranged
                </h3>
                <p className="text-sm text-brand-green-light leading-relaxed mb-4">
                  This tour doesn&apos;t use the All New Bali Adventure arena. Check &quot;I need hotel pickup &amp; drop&quot; to add your address, or tell us your plan in Special Notes.
                </p>
              </div>
            )
          ) : (
            <MapPicker
              initialPosition={UBUD_CENTER}
              onLocationSelect={handlePinSelect}
              onLocatingChange={setLocationPromptOpen}
            />
          )}
          <div className="hidden md:block absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur text-brand-green p-3.5 rounded-xl text-sm font-medium shadow-lg z-[1000] border border-brand-green/10">
            <strong className="block mb-1">{effectiveWantsPickup ? "Pickup Location" : "Meeting Point"}</strong>
            {!effectiveWantsPickup ? (
              meetLabel ? (
                <span className="text-brand-green font-bold flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-brand-green"></span>
                  {meetLabel} — no pickup fee
                </span>
              ) : (
                <span className="opacity-70">Self-arranged — no operator pickup</span>
              )
            ) : location ? (
               requiredShuttle ? (
                 <span className={`font-bold block ${pickupFee > 0 ? 'text-red-600' : 'text-brand-green'}`}>
                   {requiredShuttleLabel}: {pickupFee > 0 ? formatIdr(pickupFee) : 'IDR 0'}
                 </span>
               ) : pickupIncluded ? (
                 <span className="text-brand-green font-bold flex items-center gap-1">
                   <span className="w-2 h-2 rounded-full bg-brand-green"></span>
                   {activeTour.includedMeetCopy?.short ?? 'Pickup included in tour price'}
                 </span>
               ) : pickupFlatFee !== null ? (
                 <span className="text-red-600 font-bold block">Hotel shuttle {formatIdr(pickupFlatFee)} per booking</span>
               ) : hasFreeUbudPickup ? (
                 isOutUbud ? (
                   <span className="text-red-600 font-bold block">Out of Ubud: hotel pickup IDR {(PICKUP_FEE_SOUTH_IDR / 1000)}k</span>
                 ) : (
                   <span className="text-brand-green font-bold flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-brand-green"></span> Within Ubud: Free pickup</span>
                 )
               ) : activeTour.privateShuttle ? (
                 <span className="text-red-600 font-bold block">{privateShuttleBookingLabel(isOutUbud)}</span>
               ) : (
                 <span className="text-red-600 font-bold block">
                   Hotel pickup IDR {(getHotelPickupFeeIdr(isOutUbud) / 1000)}k
                   {isOutUbud ? ' (south coast)' : ' (Ubud)'}
                 </span>
               )
            ) : <span className="opacity-70">Tap on the map to set your pickup pin.</span>}
          </div>
        </div>

        <div className="w-full md:w-1/2 flex flex-col min-h-0">
          {step === 'invoice' && invoice ? (
            <InvoicePaymentPanel
              invoice={invoice}
              onBack={() => setStep('form')}
              onClose={onClose}
            />
          ) : (
          <div className="p-6 md:p-8 flex flex-col">
          <h2 className="hidden md:block text-3xl font-serif text-brand-green font-bold mb-4">Book Experience</h2>
          <div className="mb-6 overflow-hidden rounded-2xl border border-brand-green/10 bg-white shadow-sm">
            <div className="flex gap-3 p-3">
              {selectedCatalogTour ? (
                <div className="relative h-[4.75rem] w-[6.75rem] shrink-0 overflow-hidden rounded-xl bg-sand-dark">
                  <Image
                    src={selectedCatalogTour.heroImage.url}
                    alt={selectedCatalogTour.heroImage.alt}
                    fill
                    sizes="108px"
                    className="object-cover"
                  />
                </div>
              ) : null}
              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-2">
                  <p className="text-sm font-bold leading-snug text-brand-green">{activeTour.title}</p>
                  {detailTourSlug ? (
                    <button
                      type="button"
                      onClick={() => setShowDetails(true)}
                      className="shrink-0 inline-flex h-8 items-center gap-1 rounded-full border border-brand-green/15 px-2.5 text-[11px] font-bold text-brand-green hover:bg-sand"
                    >
                      <Info className="h-3.5 w-3.5" />
                      Details
                    </button>
                  ) : null}
                </div>
                {selectedCatalogTour ? (
                  <p className="mt-1 line-clamp-3 text-xs leading-relaxed text-brand-green-light">
                    {selectedCatalogTour.shortDescription}
                  </p>
                ) : null}
              </div>
            </div>
          </div>
          {tourOptions && tourOptions.length > 1 ? (
            <div className="mb-6 pb-4 border-b border-brand-green/10">
              <label className="mb-2 block text-sm font-bold text-brand-green">Activity *</label>
              <select
                value={activeTour.id}
                onChange={(e) => setSelectedTourId(e.target.value)}
                className="w-full bg-white border border-brand-green/20 rounded-xl px-4 py-3 text-brand-green font-bold focus:outline-none focus:ring-2 focus:ring-brand-green shadow-sm"
              >
                {tourOptions.map((t) => (
                  <option key={t.id} value={t.id}>{t.title}</option>
                ))}
              </select>
              {activeTour.pricingActivityId === 'kintamani-day' ? (
                <p className="mt-2 text-xs text-brand-green-light leading-relaxed">
                  Private full-day · min 2 · promo IDR 1,300,000 (was 1,450,000): jeep or tracking,
                  natural hot spring (ticket included), breakfast included, Umah Kuno coffee, rice terrace.
                </p>
              ) : activeTour.pricingActivityId === 'jeep-sunrise' ? (
                <p className="mt-2 text-xs text-brand-green-light leading-relaxed">
                  Sit-in private jeep · min 2 · {formatIdr(JEEP_SITIN_PAIR_TOTAL_IDR)} for 2 guests
                  ({formatIdr(JEEP_SITIN_PAIR_TOTAL_IDR / 2)} each) · 3 guests{' '}
                  {formatIdr(JEEP_SITIN_GROUP_IDR * 3)} · 3+ {formatIdr(JEEP_SITIN_GROUP_IDR)} each ·
                  breakfast included · lunch optional. Optional Batur hot spring +IDR 150,000 or Toya
                  Devasya +IDR 300,000 (ticket included).
                </p>
              ) : activeTour.pricingActivityId === 'jeep-tracking' ? (
                <p className="mt-2 text-xs text-brand-green-light leading-relaxed">
                  Tracking jeep (4×4 + guided trek) · min 2 · {formatIdr(JEEP_TRACKING_PAIR_TOTAL_IDR)}{' '}
                  for 2 guests ({formatIdr(JEEP_TRACKING_PAIR_TOTAL_IDR / 2)} each) · 3+{' '}
                  {formatIdr(JEEP_TRACKING_GROUP_IDR)} each · breakfast included · lunch optional. Optional
                  Batur hot spring +IDR 150,000 or Toya Devasya +IDR 300,000 (ticket included).
                </p>
              ) : null}
            </div>
          ) : null}
          
          {/* Non-ATV mix (e.g. rafting → add ATV): keep early. ATV fleet mixes sit with bike steppers below. */}
          {mixOptions.length > 0 && !isAtvFleetMix ? (
            <div className="mb-6 pb-4 border-b border-brand-green/10">
              <p className="text-brand-green font-bold text-sm mb-1">Same-day combo (optional)</p>
              <p className="text-brand-green-light text-xs mb-3 leading-relaxed">
                Pair another activity for one day. Combos save 10% (2 activities) or 12% (3+).
                {capsAtOnePm ? (
                  <span className="block mt-1 font-semibold text-brand-green">
                    With ATV + river: latest start is 1:00 PM ({availableTimes.join(', ')}). Solo bookings keep all normal times.
                  </span>
                ) : null}
              </p>
              <div className="space-y-2" role="group" aria-label="Same-day combo options">
                {mixOptions.map((opt) => {
                  const checked = mixIds.includes(opt.id)
                  const addOnList = getListPrice(opt.id)
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={checked}
                      onClick={() => toggleMixId(opt.id)}
                      className={`w-full text-left flex items-start gap-3 rounded-xl border px-3 py-3 min-h-[44px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/40 ${
                        checked
                          ? 'border-brand-green bg-brand-green/5'
                          : 'border-brand-green/15 bg-white hover:border-brand-green/30'
                      }`}
                    >
                      <span
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border ${
                          checked
                            ? 'border-brand-green bg-brand-green text-white'
                            : 'border-brand-green/30 bg-white'
                        }`}
                        aria-hidden
                      >
                        {checked ? <CheckCircle2 className="h-3.5 w-3.5" /> : null}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                          <span className="text-sm font-bold text-brand-green">{opt.label}</span>
                          {addOnList > 0 ? (
                            <span className="text-xs font-semibold text-brand-green-light">
                              from {formatIdr(addOnList)}/person
                            </span>
                          ) : null}
                        </span>
                        <span className="block text-xs text-brand-green-light mt-0.5">{opt.blurb}</span>
                      </span>
                    </button>
                  )
                })}
              </div>
            </div>
          ) : null}

          {activeTour.optionalAddons && activeTour.optionalAddons.length > 0 ? (
            <div className="mb-6 pb-4 border-b border-brand-green/10">
              <p className="text-brand-green font-bold text-sm mb-1">Optional add-on</p>
              <p className="text-brand-green-light text-xs mb-3 leading-relaxed">
                {activeTour.optionalAddonsIntro ??
                  "Optional soak after sunrise or sunset: Batur natural hot spring +IDR 150,000, or Toya Devasya +IDR 300,000. Entrance ticket is included in each option — pick a count per guest."}
              </p>
              <div className="space-y-2">
                {activeTour.optionalAddons.map((opt) => {
                  const qty = Math.min(
                    addonQty[opt.id] ?? 0,
                    addonMaxQty(opt, addonGuestCount),
                  )
                  const max = addonMaxQty(opt, addonGuestCount)
                  const active = qty > 0
                  const unit = addonUnitPrice(opt, isOutUbud)
                  const lineTotal = addonAmount(opt, qty, isOutUbud)
                  return (
                    <div
                      key={opt.id}
                      className={`rounded-xl border px-3 py-3 transition-colors ${
                        active
                          ? 'border-brand-green bg-brand-green/5'
                          : 'border-brand-green/15 bg-white'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <span className="block text-sm font-bold text-brand-green">{opt.label}</span>
                          <span className="block text-xs text-brand-green-light mt-0.5">{opt.blurb}</span>
                          {active ? (
                            <span className="block text-xs font-semibold text-brand-green mt-1.5">
                              {opt.quoteOnly
                                ? 'Requested — price quoted on WhatsApp'
                                : opt.zonedFeesIdr
                                ? `${formatIdr(unit)} (${isOutUbud ? 'outside Ubud' : 'Ubud area'})`
                                : opt.flat
                                ? formatIdr(unit)
                                : `${formatIdr(unit)} × ${qty} = ${formatIdr(lineTotal)}`}
                            </span>
                          ) : (
                            <span className="block text-xs font-semibold text-brand-green-light mt-1.5">
                              {opt.quoteOnly
                                ? 'Price quoted on WhatsApp'
                                : opt.zonedFeesIdr
                                ? `${formatIdr(opt.zonedFeesIdr.ubud)} Ubud · ${formatIdr(opt.zonedFeesIdr.outside)} outside`
                                : `${formatIdr(unit)} ${opt.unitLabel ?? (opt.flat ? "per booking" : "per guest")}`}
                            </span>
                          )}
                        </div>
                        <div className="flex items-center rounded-xl border border-brand-green/20 overflow-hidden bg-white shrink-0">
                          <button
                            type="button"
                            aria-label={`Decrease ${opt.label}`}
                            disabled={qty <= 0}
                            onClick={() => setAddonCount(opt.id, qty - 1)}
                            className="px-3.5 py-2.5 hover:bg-sand text-brand-green font-bold text-lg leading-none disabled:opacity-40 disabled:hover:bg-white active:bg-sand-dark transition-colors"
                          >
                            −
                          </button>
                          <span className="min-w-[2rem] text-center font-bold text-brand-green text-base tabular-nums">
                            {qty}
                          </span>
                          <button
                            type="button"
                            aria-label={`Increase ${opt.label}`}
                            disabled={qty >= max}
                            onClick={() => setAddonCount(opt.id, qty + 1)}
                            className="px-3.5 py-2.5 hover:bg-sand text-brand-green font-bold text-lg leading-none disabled:opacity-40 disabled:hover:bg-white active:bg-sand-dark transition-colors"
                          >
                            +
                          </button>
                        </div>
                      </div>
                      {opt.maxQty ? (
                        <p className="mt-2 text-[11px] text-brand-green-light">
                          Up to {max} online — longer days on WhatsApp
                        </p>
                      ) : !opt.flat ? (
                        <p className="mt-2 text-[11px] text-brand-green-light">
                          Count up to {max} guest{max === 1 ? '' : 's'} on this booking
                        </p>
                      ) : null}
                    </div>
                  )
                })}
              </div>
            </div>
          ) : null}

          {activeTour.getYourGuideUrl && (
            <div className="mb-6">
              <a 
                href={activeTour.getYourGuideUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-full py-3 px-4 bg-accent-gold hover:bg-accent-gold-dark text-white rounded-xl font-bold transition-colors flex items-center justify-center gap-2 shadow-sm shadow-accent-gold/20"
              >
                Book via GetYourGuide <ExternalLink className="w-4 h-4" />
              </a>
              <div className="mt-5 flex items-center gap-4">
                <div className="h-px flex-1 bg-brand-green/10"></div>
                <span className="text-[10px] text-brand-green/60 font-bold uppercase tracking-wider">or book directly via whatsapp</span>
                <div className="h-px flex-1 bg-brand-green/10"></div>
              </div>
            </div>
          )}

          <div className="space-y-5 flex-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-brand-green font-bold text-sm mb-2">Your Name *</label>
                <input 
                  type="text" 
                  value={guestName} 
                  onChange={e => setGuestName(e.target.value)} 
                  placeholder="Full name"
                  className="w-full bg-white border border-brand-green/20 rounded-xl px-4 py-3 text-brand-green font-medium focus:outline-none focus:ring-2 focus:ring-brand-green shadow-sm"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-brand-green font-bold text-sm mb-2">Email</label>
                <input
                  type="email"
                  value={guestEmail}
                  onChange={(e) => setGuestEmail(e.target.value)}
                  placeholder="you@email.com (optional — for booking copy)"
                  className="w-full bg-white border border-brand-green/20 rounded-xl px-4 py-3 text-brand-green font-medium focus:outline-none focus:ring-2 focus:ring-brand-green shadow-sm"
                />
              </div>
              {!isAtvBooking ? (
              <div className="sm:col-span-2">
                <label className="block text-brand-green font-bold text-sm mb-2">You are *</label>
                <div className="flex gap-2">
                  {(["Adult", "Child"] as const).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setGuestType(type)}
                      className={`flex-1 py-3 rounded-xl font-bold text-sm border transition-colors ${
                        guestType === type
                          ? "bg-brand-green text-sand border-brand-green"
                          : "bg-white text-brand-green border-brand-green/20 hover:bg-sand"
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>
              ) : null}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <label className="block text-brand-green font-bold text-sm mb-2">Date</label>
                <input 
                  type="date" 
                  value={date} 
                  onChange={e => setDate(e.target.value)} 
                  min={new Date().toISOString().split('T')[0]} 
                  className="w-full bg-white border border-brand-green/20 rounded-xl px-4 py-3.5 text-brand-green font-medium focus:outline-none focus:ring-2 focus:ring-brand-green shadow-sm cursor-pointer"
                />
                {activeTour.allowedWeekdays?.length ? (
                  <p className="text-[11px] text-brand-green-light mt-1.5 leading-relaxed">
                    Sunday and Tuesday only. The show is 19:00–20:00.
                  </p>
                ) : null}
              </div>
              <div className="flex-1">
                <label className="block text-brand-green font-bold text-sm mb-2">{effectiveWantsPickup ? "Pickup Time" : "Meeting Time"}{capsAtOnePm ? " (latest 1:00 PM)" : ""}</label>
                <select value={time} onChange={e => setTime(e.target.value)} className="w-full bg-white border border-brand-green/20 rounded-xl px-4 py-3.5 text-brand-green font-medium focus:outline-none focus:ring-2 focus:ring-brand-green shadow-sm appearance-none cursor-pointer">
                  {availableTimes.map((t, idx) => (
                    <option key={idx} value={t}>{t}</option>
                  ))}
                </select>
                {capsAtOnePm ? (
                  <p className="text-[11px] text-brand-green-light mt-1.5 leading-relaxed">
                    ATV + rafting/tubing combo — latest start 1:00 PM, because the ride plus the ~15-minute transfer to the river must reach the final rafting run. ATV-only keeps the 2:00 PM slot.
                  </p>
                ) : null}
              </div>
            </div>

            {isAtvFleetMix ? (
              <div className="space-y-5 rounded-2xl border border-brand-green/15 bg-sand/40 p-3 sm:p-4">
                <div>
                  <p className="text-brand-green font-bold text-sm mb-0.5">
                    <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-brand-green text-white text-[10px] font-bold mr-1.5 align-middle">
                      1
                    </span>
                    Your ATV bikes
                  </p>
                  <p className="text-xs text-brand-green-light leading-relaxed mb-3 pl-7">
                    Mix single and tandem in one order. Example:{" "}
                    <span className="font-semibold text-brand-green">1 single</span> +{" "}
                    <span className="font-semibold text-brand-green">2 tandems</span> = 5 riders.
                  </p>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div
                      className={`rounded-xl border bg-white p-3 transition-colors ${
                        singleBikes > 0
                          ? 'border-brand-green shadow-sm'
                          : 'border-brand-green/15'
                      }`}
                    >
                      <div className="flex items-start gap-2 mb-2">
                        <Bike className="w-5 h-5 text-brand-green shrink-0 mt-0.5" aria-hidden />
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-brand-green">Single</p>
                          <p className="text-xs text-brand-green-light">
                            1 rider · from {formatIdr(getListPrice('single-atv'))}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center bg-sand/60 border border-brand-green/15 rounded-xl overflow-hidden">
                        <button
                          type="button"
                          onClick={() =>
                            setSingleBikes((n) =>
                              Math.max(tandemBikes === 0 ? 1 : 0, n - 1),
                            )
                          }
                          className="min-h-[44px] min-w-[44px] hover:bg-sand text-brand-green font-bold text-lg active:bg-sand-dark transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-green/40"
                          aria-label="Remove one single ATV"
                        >
                          −
                        </button>
                        <span
                          className="flex-1 text-center font-bold text-brand-green text-lg tabular-nums"
                          aria-live="polite"
                        >
                          {singleBikes}
                        </span>
                        <button
                          type="button"
                          onClick={() => setSingleBikes((n) => Math.min(12, n + 1))}
                          className="min-h-[44px] min-w-[44px] hover:bg-sand text-brand-green font-bold text-lg active:bg-sand-dark transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-green/40"
                          aria-label="Add one single ATV"
                        >
                          +
                        </button>
                      </div>
                    </div>
                    <div
                      className={`rounded-xl border bg-white p-3 transition-colors ${
                        tandemBikes > 0
                          ? 'border-brand-green shadow-sm'
                          : 'border-brand-green/15'
                      }`}
                    >
                      <div className="flex items-start gap-2 mb-2">
                        <Users className="w-5 h-5 text-brand-green shrink-0 mt-0.5" aria-hidden />
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-brand-green">Tandem</p>
                          <p className="text-xs text-brand-green-light">
                            2 share · from {formatIdr(getListPrice('tandem-atv'))}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center bg-sand/60 border border-brand-green/15 rounded-xl overflow-hidden">
                        <button
                          type="button"
                          onClick={() => setTandemBikes((n) => Math.max(0, n - 1))}
                          className="min-h-[44px] min-w-[44px] hover:bg-sand text-brand-green font-bold text-lg active:bg-sand-dark transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-green/40"
                          aria-label="Remove one tandem ATV"
                        >
                          −
                        </button>
                        <span
                          className="flex-1 text-center font-bold text-brand-green text-lg tabular-nums"
                          aria-live="polite"
                        >
                          {tandemBikes}
                        </span>
                        <button
                          type="button"
                          onClick={() => setTandemBikes((n) => Math.min(8, n + 1))}
                          className="min-h-[44px] min-w-[44px] hover:bg-sand text-brand-green font-bold text-lg active:bg-sand-dark transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-green/40"
                          aria-label="Add one tandem ATV"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                  {singleBikes + tandemBikes < 1 ? (
                    <p className="mt-2 text-xs font-semibold text-red-700" role="alert">
                      Add at least one bike to continue.
                    </p>
                  ) : (
                    <p className="mt-2 text-xs font-semibold text-brand-green" aria-live="polite">
                      {[
                        singleBikes > 0
                          ? `${singleBikes} single`
                          : null,
                        tandemBikes > 0
                          ? `${tandemBikes} tandem`
                          : null,
                      ]
                        .filter(Boolean)
                        .join(' · ')}
                      {' · '}
                      {fleetGuestAdults} rider{fleetGuestAdults === 1 ? '' : 's'}
                    </p>
                  )}
                </div>

                {mixOptions.length > 0 ? (
                  <div className="border-t border-brand-green/10 pt-4">
                    <p className="text-brand-green font-bold text-sm mb-0.5">
                      <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-brand-green text-white text-[10px] font-bold mr-1.5 align-middle">
                        2
                      </span>
                      Same-day river (optional)
                    </p>
                    <p className="text-xs text-brand-green-light leading-relaxed mb-3 pl-7">
                      Add rafting and/or tubing after ATV — same guest count. Combos save 10% (one river) or 12% (both).
                      {capsAtOnePm ? (
                        <span className="block mt-1 font-semibold text-brand-green">
                          With a river add-on, latest ATV start is 1:00 PM. ATV-only keeps 2:00 PM.
                        </span>
                      ) : null}
                    </p>
                    <div className="space-y-2" role="group" aria-label="Same-day river add-ons">
                      {mixOptions.map((opt) => {
                        const checked = mixIds.includes(opt.id)
                        const addOnList = getListPrice(opt.id)
                        const isRaft = opt.id === 'rafting'
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            aria-pressed={checked}
                            onClick={() => toggleMixId(opt.id)}
                            className={`w-full text-left flex items-start gap-3 rounded-xl border px-3 py-3 min-h-[44px] bg-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/40 ${
                              checked
                                ? 'border-brand-green shadow-sm'
                                : 'border-brand-green/15 hover:border-brand-green/30'
                            }`}
                          >
                            <span
                              className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
                                checked
                                  ? 'bg-brand-green text-white'
                                  : 'bg-sand text-brand-green'
                              }`}
                              aria-hidden
                            >
                              <Waves className="h-5 w-5" />
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                                <span className="text-sm font-bold text-brand-green">
                                  {opt.label}
                                </span>
                                {addOnList > 0 ? (
                                  <span className="text-xs font-semibold text-brand-green-light">
                                    from {formatIdr(addOnList)}/person
                                  </span>
                                ) : null}
                              </span>
                              <span className="block text-xs text-brand-green-light mt-0.5">
                                {opt.blurb}
                              </span>
                              {checked && fleetGuestAdults > 0 ? (
                                <span className="mt-1 inline-block text-[11px] font-bold uppercase tracking-wide text-brand-green">
                                  {isRaft ? 'Rafting' : 'Tubing'} for {fleetGuestAdults}
                                  {' · '}combo discount in total
                                </span>
                              ) : null}
                            </span>
                            <span
                              className={`mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 transition-colors ${
                                checked
                                  ? 'border-brand-green bg-brand-green text-white'
                                  : 'border-brand-green/30 bg-white'
                              }`}
                              aria-hidden
                            >
                              {checked ? <CheckCircle2 className="h-4 w-4" /> : null}
                            </span>
                          </button>
                        )
                      })}
                    </div>
                    <p className="mt-2 text-xs text-brand-green-light">
                      {mixIds.length > 0
                        ? 'Tip: one river or both — or clear both for ATV-only.'
                        : 'Skip for ATV-only. You keep every normal start time, including 2:00 PM.'}
                    </p>
                  </div>
                ) : null}
              </div>
            ) : (
            <div className="flex gap-4">
              <div className="flex-1">
                <label className="block text-brand-green font-bold text-sm mb-2">
                  {hasKidPricing ? 'Adults' : isTandem ? 'Riders' : 'People'}
                  {activityQuote
                    ? activeTour.fixedPax
                      ? ' (price is per package)'
                    : activityQuote.unitLabel === 'booking'
                      ? ' (price is per booking)'
                      : ` (${activityQuote.unitPrice / 1000}k · ${activityQuote.tierLabel})`
                    : ''}
                </label>
                {activeTour.fixedPax ? (
                  <div className="flex items-center justify-between bg-white border border-brand-green/20 rounded-xl px-4 py-3.5 shadow-sm">
                    <span className="font-bold text-brand-green text-lg">{activeTour.fixedPax} guests</span>
                    <span className="text-xs font-semibold text-brand-green-light">Set by the package</span>
                  </div>
                ) : (
                <div className="flex items-center bg-white border border-brand-green/20 rounded-xl overflow-hidden shadow-sm">
                  <button type="button" onClick={() => setAdults(Math.max(minAdults, adults - 1))} className="px-4 py-3.5 hover:bg-sand text-brand-green font-bold text-lg active:bg-sand-dark transition-colors">-</button>
                  <span className="flex-1 text-center font-bold text-brand-green text-lg">{adults}</span>
                  <button type="button" onClick={() => setAdults(adults + 1)} className="px-4 py-3.5 hover:bg-sand text-brand-green font-bold text-lg active:bg-sand-dark transition-colors">+</button>
                </div>
                )}
              </div>
              {hasKidPricing && (
                <div className="flex-1">
                  <label className="block text-brand-green font-bold text-sm mb-2">Children ({(activeTour.kidPrice || 0) / 1000}k)</label>
                  <div className="flex items-center bg-white border border-brand-green/20 rounded-xl overflow-hidden shadow-sm">
                    <button type="button" onClick={() => setKids(Math.max(0, kids - 1))} className="px-4 py-3.5 hover:bg-sand text-brand-green font-bold text-lg active:bg-sand-dark transition-colors">-</button>
                    <span className="flex-1 text-center font-bold text-brand-green text-lg">{kids}</span>
                    <button type="button" onClick={() => setKids(kids + 1)} className="px-4 py-3.5 hover:bg-sand text-brand-green font-bold text-lg active:bg-sand-dark transition-colors">+</button>
                  </div>
                </div>
              )}
            </div>
            )}

            {hasKidPricing && kids > 0 && (
              <div>
                <label className="block text-brand-green font-bold text-sm mb-2">Children ages</label>
                <input 
                  type="text" 
                  value={childrenAges} 
                  onChange={(e) => setChildrenAges(e.target.value)}
                  placeholder="e.g. 8, 10" 
                  className="w-full bg-white border border-brand-green/20 rounded-xl px-4 py-3 text-sm text-brand-green focus:outline-none focus:ring-2 focus:ring-brand-green shadow-sm"
                />
              </div>
            )}

            {isTandem && adults % 2 !== 0 && adults >= 2 && (
              <p className="text-amber-700 text-sm font-bold bg-amber-50 p-2 rounded-lg border border-amber-100">Tandem ATV needs an even number of riders (2, 4, 6…).</p>
            )}
            {fleetKidsNeedSingle ? (
              <p className="text-amber-700 text-sm font-bold bg-amber-50 p-2 rounded-lg border border-amber-100">
                Child seats need at least one single ATV bike.
              </p>
            ) : null}
            {isInvalidPax && (
              <p className="text-red-500 text-sm font-bold bg-red-50 p-2 rounded-lg border border-red-100">
                {fleetNeedsBike
                  ? 'Add at least one single or tandem ATV bike.'
                  : fleetKidsNeedSingle
                    ? 'Add a single ATV bike for child seats.'
                    : `Minimum ${minAdults} adult${minAdults > 1 ? 's' : ''} required${includesRafting ? ' for rafting' : ''}${isTandem ? ' (even count for tandem)' : ''}${totalPax < activeTour.minPax ? ` · ${activeTour.minPax} persons total` : ''}.`}
              </p>
            )}

            {requiredShuttle ? (
              <div className="rounded-xl border-2 border-accent-gold bg-accent-gold/15 px-4 py-4 text-sm">
                <span className="text-[10px] font-black uppercase tracking-[0.16em] text-accent-gold-dark block">
                  Must include
                </span>
                <span className="font-black uppercase tracking-wide text-brand-green text-xl block mt-1">
                  {isSwingHeaven
                    ? SWING_HEAVEN_SHUTTLE_MUST_LABEL
                    : isAlohaSwing
                      ? ALOHA_SHUTTLE_MUST_LABEL
                      : SWING_HEAVEN_SHUTTLE_NOTICE_SHORT}
                </span>
                <span className="text-brand-green font-semibold block mt-1">
                  {isSwingHeaven
                    ? SWING_HEAVEN_SHUTTLE_MUST_SUBLINE
                    : isAlohaSwing
                      ? ALOHA_SHUTTLE_MUST_SUBLINE
                      : SWING_HEAVEN_SHUTTLE_NOTICE}
                </span>
                <span className="text-brand-green-light block mt-1 mb-2">
                  {isAlohaSwing ? ALOHA_SHUTTLE_NOTICE : SWING_HEAVEN_SHUTTLE_NOTICE} Tap{" "}
                  <span className="font-semibold text-brand-green">Set your hotel pin</span> — the
                  shuttle line updates automatically.
                </span>
                <span className={`font-bold block ${pickupFee > 0 ? 'text-red-600' : 'text-brand-green'}`}>
                  {requiredShuttleLabel}: {pickupFee > 0 ? formatIdr(pickupFee) : 'IDR 0'}
                </span>
              </div>
            ) : pickupIncluded ? (
              <div className="rounded-xl border border-brand-green/15 bg-brand-green/5 px-4 py-3.5 text-sm">
                <span className="font-bold text-brand-green block mb-0.5">
                  {activeTour.includedMeetCopy?.title ?? 'Hotel pickup included'}
                </span>
                <span className="text-brand-green-light">
                  {activeTour.includedMeetCopy?.body ??
                    "Pickup & drop-off is included in this tour's price — no arena self-meet and no extra fee. Add your hotel address below."}
                </span>
              </div>
            ) : pickupNotOffered ? (
              <div className="rounded-xl border border-brand-green/15 bg-white px-4 py-3.5 text-sm">
                <span className="font-bold text-brand-green block mb-0.5">Transport not included</span>
                <span className="text-brand-green-light">
                  Arrange your own transport to the venue. This experience does not include hotel pickup.
                </span>
              </div>
            ) : (
              <label className="flex items-start gap-3 cursor-pointer rounded-xl border border-brand-green/15 bg-white px-4 py-3.5 shadow-sm">
                <input
                  type="checkbox"
                  checked={wantsPickup}
                  onChange={(e) => {
                    const on = e.target.checked
                    setWantsPickup(on)
                    setShowPinMap(on)
                  }}
                  className="mt-0.5 h-4 w-4 shrink-0 rounded border-brand-green/30 text-brand-green focus:ring-brand-green"
                />
                <span className="text-sm leading-relaxed">
                  <span className="font-bold text-brand-green block mb-0.5">I need hotel pickup &amp; drop</span>
                  <span className="text-brand-green-light">
                    {pickupFlatFee !== null && meetLabel
                      ? `Optional hotel shuttle, ${formatIdr(pickupFlatFee)} once per booking. If unchecked, meet at ${meetLabel}.`
                      : meetLabel
                      ? `Optional. If unchecked, meet at ${meetLabel}. Then set your hotel pin.`
                      : hasFreeUbudPickup
                        ? "Free within Ubud (surcharge applies outside Ubud). Then set your hotel pin."
                        : "Optional — a hotel pickup fee may apply. Then set your hotel pin."}
                  </span>
                  {activeTour.privateShuttle ? (
                    <span className="mt-1.5 block space-y-1.5 text-xs text-brand-green-light">
                      <span className="block font-semibold text-brand-green">
                        Private car for your group — your driver waits during the activity and drives
                        you back. No Grab needed.
                      </span>
                      <span className="block">
                        <span className="font-bold text-brand-green">From Ubud · IDR {(PICKUP_FEE_IDR).toLocaleString('id-ID')} once</span>
                        {' — '}hotel pickup and drop-off in Ubud.
                      </span>
                      <span className="block">
                        <span className="font-bold text-brand-green">From the south coast · IDR {(PICKUP_FEE_SOUTH_IDR).toLocaleString('id-ID')} once</span>
                        {' — '}Canggu, Kuta, Legian, Seminyak, Jimbaran, Sanur, Nusa Dua, or Uluwatu.
                      </span>
                      <span className="block font-semibold text-brand-green">
                        Your pin sets the rate: {privateShuttleBookingLabel(isOutUbud)}.
                      </span>
                    </span>
                  ) : null}
                </span>
              </label>
            )}

            {effectiveWantsPickup ? (
            <>
            <button
              type="button"
              onClick={() => setShowPinMap(true)}
              className={`w-full text-left rounded-2xl border-2 px-4 py-3.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-green/40 ${
                pinSet
                  ? 'border-brand-green bg-brand-green/5'
                  : 'border-amber-300/80 bg-amber-50 hover:border-brand-green/40'
              }`}
            >
              <span className="flex items-start gap-3">
                <span
                  className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${
                    pinSet ? 'bg-brand-green text-sand' : 'bg-white text-brand-green'
                  }`}
                  aria-hidden
                >
                  <MapPin className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-bold text-brand-green">
                    {pinSet ? 'Hotel pin set' : 'Set your hotel pin'}
                  </span>
                  {pinSet ? (
                    <span className="mt-0.5 block text-xs font-semibold text-brand-green leading-relaxed">
                      {isOutUbud ? 'Outside Ubud' : 'Ubud area'}
                      {pickupFee > 0 ? ` · Pickup ${formatIdr(pickupFee)}` : ' · No extra pickup fee'}
                      <span className="block font-medium text-brand-green-light">
                        Tap to change the pin
                      </span>
                    </span>
                  ) : (
                    <span className="mt-0.5 block text-xs font-semibold text-amber-800 leading-relaxed">
                      Opens a map popup — no scrolling needed. Search, use your location, or tap the map.
                    </span>
                  )}
                </span>
                {pinSet ? (
                  <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-brand-green" aria-hidden />
                ) : null}
              </span>
            </button>

            <div>
              <label htmlFor="hotel-pickup-address" className="block text-brand-green font-bold text-sm mb-2">Hotel / Pickup Address *</label>
              <textarea
                id="hotel-pickup-address"
                value={locationDetails}
                onChange={(e) => setLocationDetails(e.target.value)}
                placeholder="e.g. Maya Ubud, Room 102"
                rows={2}
                className="w-full resize-none bg-white border border-brand-green/20 rounded-xl px-4 py-3 text-sm text-brand-green focus:outline-none focus:ring-2 focus:ring-brand-green shadow-sm"
              />
              <p className="mt-1.5 text-xs text-brand-green-light">
                Use <span className="font-semibold text-brand-green">Set your hotel pin</span> above{' '}
                {pickupIncluded
                  ? 'so the driver finds your hotel. This pin does not add a pickup fee.'
                  : 'so the driver finds your hotel and the right shuttle price applies.'}
              </p>
            </div>
            {pickupIncluded || requiredShuttle || !meetLabel ? null : meetMapUrl ? (
              <p className="text-xs text-brand-green-light opacity-80">
                Prefer to self-meet? Uncheck hotel pickup &amp; drop —{' '}
                <a
                  href={meetMapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline font-semibold text-brand-green"
                >
                  open {meetLabel} map
                </a>
                .
              </p>
            ) : null}
            </>
            ) : hasFixedMeet && meetLabel ? (
            <>
            <div className="rounded-xl border border-brand-green/15 bg-white px-4 py-3 text-sm text-brand-green-light">
              <span className="font-bold text-brand-green">Meeting at:</span> {meetLabel}
              {meetAddress ? `, ${meetAddress}` : ''}
              {meetMapUrl ? (
                <>
                  {' · '}
                  <a
                    href={meetMapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline font-semibold text-brand-green"
                  >
                    open map
                  </a>
                </>
              ) : null}
            </div>
            <p className="text-xs text-brand-green-light opacity-80 px-1">
              No pickup surcharge when you self-meet. Need a transfer? Check &quot;I need hotel pickup &amp; drop&quot; above — IDR{' '}
              {hotelPickupFeeIdr.toLocaleString('id-ID')}{pickupFlatFee !== null ? ' once per booking' : ''}.
            </p>
            </>
            ) : (
            <div className="rounded-xl border border-brand-green/15 bg-white px-4 py-3 text-sm text-brand-green-light">
              <span className="font-bold text-brand-green">Meeting:</span>{" "}
              {pickupNotOffered
                ? "Self-arranged — transport is not included. Add venue notes under Special Notes if needed."
                : 'Self-arranged — no fixed arena for this tour. Check "I need hotel pickup & drop" above, or add details in Special Notes.'}
            </div>
            )}

            <div>
              <label className="block text-brand-green font-bold text-sm mb-2">Special Notes (Optional)</label>
              <textarea 
                value={notes} 
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Dietary requirements, special requests..." 
                rows={2}
                className="w-full bg-white border border-brand-green/20 rounded-xl px-4 py-3 text-sm text-brand-green focus:outline-none focus:ring-2 focus:ring-brand-green shadow-sm resize-none"
              />
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-brand-green/10">
            <div className="rounded-2xl border border-brand-green/15 bg-sand/50 p-4 mb-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-brand-green-light">
                  Your estimate
                </p>
                {totalSavings > 0 && promoBadgeLabel ? (
                  <span className="inline-flex max-w-full items-center rounded-full bg-brand-green px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-sand">
                    {promoBadgeLabel}
                    <span className="mx-1.5 opacity-50" aria-hidden>
                      ·
                    </span>
                    Save {formatIdr(totalSavings)}
                  </span>
                ) : null}
              </div>

              {mixedQuote ? (
                <ul className="space-y-3">
                  {mixedQuote.quotes.map((q) => {
                    const lineCompare = getCompareAtSubtotal(q)
                    const linePromo = hasTierPromo(q)
                    const isTandemLine = q.activityId === 'tandem-atv'
                    const isSingleAtv = q.activityId === 'single-atv'
                    const lineDetail = isTandemLine
                      ? `${q.units} bike${q.units === 1 ? '' : 's'} · ${q.units * 2} riders · ${formatIdr(q.unitPrice)} each`
                      : isSingleAtv
                        ? `${q.units} bike${q.units === 1 ? '' : 's'} · ${formatIdr(q.unitPrice)} each`
                        : q.unitLabel === 'booking'
                          ? `Once per booking · ${formatIdr(q.unitPrice)}`
                          : `${formatIdr(q.unitPrice)} × ${q.units} guest${q.units === 1 ? '' : 's'}`
                    return (
                      <li key={q.activityId} className="space-y-1">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <p className="text-sm font-bold text-brand-green">
                              {ACTIVITY_SHORT_LABEL[q.activityId] ?? q.activityId}
                            </p>
                            <p className="text-xs text-brand-green-light mt-0.5 leading-relaxed">
                              {lineDetail}
                            </p>
                            {linePromo ? (
                              <span className="mt-1 inline-flex rounded-full bg-brand-green/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-brand-green">
                                {q.tierLabel}
                              </span>
                            ) : null}
                          </div>
                          <div className="text-right shrink-0">
                            {linePromo ? (
                              <span className="block text-[11px] text-brand-green-light line-through opacity-70">
                                {formatIdr(lineCompare)}
                              </span>
                            ) : null}
                            <span className="text-sm font-bold text-brand-green tabular-nums">
                              {formatIdr(q.activitySubtotal)}
                            </span>
                          </div>
                        </div>
                        {q.childCount > 0 && q.childSubtotal > 0 ? (
                          <div className="flex justify-between gap-3 text-xs text-brand-green-light pl-0.5">
                            <span>
                              Children · {formatIdr(q.childUnitPrice)} × {q.childCount}
                            </span>
                            <span className="font-semibold text-brand-green tabular-nums">
                              {formatIdr(q.childSubtotal)}
                            </span>
                          </div>
                        ) : null}
                      </li>
                    )
                  })}
                </ul>
              ) : activityQuote ? (
                <div className="space-y-1">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-brand-green">{activeTour.title}</p>
                      <p className="text-xs text-brand-green-light mt-0.5 leading-relaxed">
                        {activityQuote.activityId === 'tandem-atv'
                          ? `${adults} riders · ${formatIdr(activityQuote.unitPrice)} × ${activityQuote.units} ${activityQuote.unitLabel}`
                          : activeTour.fixedPax
                            ? `Package for ${adults} guests`
                            : activityQuote.unitLabel === 'booking'
                              ? `Once per booking · ${adults} guest${adults === 1 ? '' : 's'}`
                              : `${formatIdr(activityQuote.unitPrice)} × ${activityQuote.units} adult(s)`}
                      </p>
                      {tierPromoActive && activityQuote.tierLabel ? (
                        <span className="mt-1 inline-flex rounded-full bg-brand-green/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-brand-green">
                          {activityQuote.tierLabel}
                        </span>
                      ) : null}
                    </div>
                    <div className="text-right shrink-0">
                      {tierPromoActive ? (
                        <span className="block text-[11px] text-brand-green-light line-through opacity-70">
                          {formatIdr(compareAtActivityTotal)}
                        </span>
                      ) : null}
                      <span className="text-sm font-bold text-brand-green tabular-nums">
                        {formatIdr(activityQuote.activitySubtotal)}
                      </span>
                    </div>
                  </div>
                  {activityQuote.childCount > 0 && activityQuote.childSubtotal > 0 ? (
                    <div className="flex justify-between gap-3 text-xs text-brand-green-light">
                      <span>
                        Children · {formatIdr(activityQuote.childUnitPrice)} × {activityQuote.childCount}
                      </span>
                      <span className="font-semibold text-brand-green tabular-nums">
                        {formatIdr(activityQuote.childSubtotal)}
                      </span>
                    </div>
                  ) : null}
                </div>
              ) : null}

              {mixedQuote && mixedQuote.discountAmount > 0 ? (
                <div className="flex justify-between items-center gap-3 rounded-xl bg-brand-green/10 px-3 py-2.5">
                  <span className="text-sm font-bold text-brand-green">
                    Combo discount · {mixedQuote.discountPercent}% off
                  </span>
                  <span className="text-sm font-bold text-brand-green tabular-nums">
                    −{formatIdr(mixedQuote.discountAmount)}
                  </span>
                </div>
              ) : null}

              {selectedAddons.map(({ addon, qty }) => (
                <div
                  key={addon.id}
                  className="flex justify-between items-center gap-3 text-sm text-brand-green-light"
                >
                  <span>{addonSummary(addon, qty, isOutUbud)}</span>
                  <span className="font-semibold text-brand-green tabular-nums">
                    {addon.quoteOnly ? 'Quoted' : formatIdr(addonAmount(addon, qty, isOutUbud))}
                  </span>
                </div>
              ))}

              {(requiredShuttle || pickupFee > 0) && (
                <div className="flex justify-between items-center gap-3 text-sm text-brand-green-light">
                  <span>
                    {requiredShuttle
                      ? requiredShuttleLabel
                      : pickupFlatFee !== null
                        ? 'Hotel shuttle (once per booking)'
                        : `Pickup & transfer${sameDropOff ? ' (round trip)' : ''}`}
                  </span>
                  <span
                    className={`font-semibold tabular-nums ${
                      pickupFee > 0 ? 'text-red-600' : 'text-brand-green'
                    }`}
                  >
                    {formatIdr(pickupFee)}
                  </span>
                </div>
              )}

              <div className="border-t border-brand-green/10 pt-3 flex justify-between items-end gap-3">
                <div>
                  <p className="text-sm font-bold text-brand-green">Total estimate</p>
                  {totalSavings > 0 ? (
                    <p className="text-xs text-brand-green-light mt-0.5">
                      List {formatIdr(compareAtTotal)} · you save {formatIdr(totalSavings)}
                    </p>
                  ) : null}
                </div>
                {totalSavings > 0 ? (
                  <PromoPrice
                    price={totalCost}
                    originalPrice={compareAtTotal}
                    variant="total"
                  />
                ) : (
                  <span className="text-3xl font-bold text-brand-green tabular-nums">
                    {formatIdr(totalCost)}
                  </span>
                )}
              </div>
            </div>

            <div className="sticky bottom-0 z-20 -mx-6 mt-4 border-t border-brand-green/10 bg-sand px-6 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] md:-mx-8 md:px-8">
            <button 
              type="button"
              onClick={handleBook}
              disabled={!canSubmit}
              className={`w-full min-h-[52px] touch-manipulation py-4 rounded-xl font-bold text-lg transition-all ${!canSubmit ? 'bg-gray-200 text-brand-green-light cursor-not-allowed' : 'bg-brand-green text-sand hover:bg-brand-green-light shadow-lg hover:shadow-xl hover:-translate-y-0.5'}`}
            >
              {submitHint ?? 'Agree & get invoice'}
            </button>
            <p className="text-xs text-brand-green-light text-center mt-3">
              Next: download PDF invoice with our logo, send it on WhatsApp, then pay using the instructions we send on that thread.
            </p>
            </div>
          </div>
          </div>
          )}
        </div>
        </div>
      </div>
    </div>

    {showPinMap && effectiveWantsPickup ? (
      <div
        className={`fixed inset-x-0 top-0 z-[400] flex items-end sm:items-center justify-center bg-black/70 p-0 sm:p-6 ${locationPromptOpen ? 'pointer-events-none' : ''}`}
        style={{ bottom: 'var(--booking-vv-bottom, 0px)' }}
        role="dialog"
        aria-modal="true"
        aria-label="Set your hotel pin"
        onClick={() => setShowPinMap(false)}
      >
        <div
          className="relative flex h-[min(100%,40rem)] max-h-full min-h-0 w-full max-w-lg flex-col overflow-hidden rounded-t-3xl sm:rounded-3xl bg-sand shadow-2xl"
          onClick={(event) => event.stopPropagation()}
        >
          <div className="flex items-start justify-between gap-3 bg-brand-green px-4 py-3.5 text-sand">
            <div className="min-w-0">
              <p className="flex items-center gap-2 text-sm font-black uppercase tracking-wide">
                <MapPin className="h-4 w-4 shrink-0" aria-hidden />
                Set your hotel pin
              </p>
              <ol className="mt-1.5 list-decimal space-y-0.5 pl-5 text-xs leading-relaxed text-sand/90">
                <li>Search your hotel name, or tap <strong>Use my location</strong></li>
                <li>Or tap anywhere on the map to drop the pin</li>
                <li>Confirm below — your pin sets the shuttle price</li>
              </ol>
            </div>
            <button
              type="button"
              onClick={() => setShowPinMap(false)}
              className="shrink-0 rounded-full bg-white/15 p-2.5 text-sand hover:bg-white/25 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sand/60"
              aria-label="Close map"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="relative min-h-0 w-full flex-1 bg-sand-dark">
            <MapPicker
              initialPosition={location ?? UBUD_CENTER}
              onLocationSelect={handlePinSelect}
              onLocatingChange={setLocationPromptOpen}
            />
          </div>

          {pinSet ? (
            <p className="flex items-start gap-2 bg-green-50 px-4 py-3 text-sm font-bold text-brand-green">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
              <span>
                Pin set — {isOutUbud ? 'Outside Ubud' : 'Ubud area'}
                {pickupFee > 0 ? ` · Pickup ${formatIdr(pickupFee)}` : ' · No extra pickup fee'}
                <span className="block text-xs font-semibold text-brand-green-light">
                  Wrong spot? Move the pin on the map, then tap Use this pin.
                </span>
              </span>
            </p>
          ) : (
            <p className="bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-800">
              Pin not set yet — it starts at Ubud centre. Search, use your location, or tap the map.
            </p>
          )}

          <div className="relative z-[500] shrink-0 border-t border-brand-green/10 bg-sand p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
            <button
              type="button"
              onClick={() => setShowPinMap(false)}
              disabled={!pinSet}
              className={`w-full min-h-[48px] touch-manipulation rounded-xl py-3.5 text-base font-bold transition-colors ${
                pinSet
                  ? 'bg-brand-green text-sand hover:bg-brand-green-light'
                  : 'bg-gray-200 text-brand-green-light cursor-not-allowed'
              }`}
            >
              {pinSet ? 'Use this pin' : 'Set a pin to continue'}
            </button>
          </div>
        </div>
      </div>
    ) : null}
    </>,
    document.body
  )
}
