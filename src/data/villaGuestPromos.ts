/** Guest rates unlock when accommodation is booked at Ubud Villa Stays. */

export const VILLA_STAYS_URL = "https://www.ubudvillastays.com"
export const VILLA_GUEST_PROMOS_URL =
  "https://www.ubudvillastays.com/activities/guest-activity-promos"

export const VILLA_GUEST_PROMO_UPDATED = "2026-12-01"

export type VillaGuestPromo = {
  id: string
  name: string
  guestPriceIdr: number
  publicFloorLabel: string
  note?: string
}

export const VILLA_GUEST_PROMOS: VillaGuestPromo[] = [
  {
    id: "atv-single",
    name: "ATV single",
    guestPriceIdr: 500_000,
    publicFloorLabel: "Public desk from IDR 750,000",
  },
  {
    id: "atv-tandem",
    name: "ATV tandem",
    guestPriceIdr: 850_000,
    publicFloorLabel: "Public desk from IDR 1,100,000",
  },
  {
    id: "ayung-rafting",
    name: "Ayung rafting",
    guestPriceIdr: 400_000,
    publicFloorLabel: "Public desk from IDR 500,000",
    note: "Minimum 2 guests",
  },
  {
    id: "tirta-empul",
    name: "Tirta Empul melukat",
    guestPriceIdr: 700_000,
    publicFloorLabel: "Public desk from IDR 780,000 (pickup usually extra)",
    note: "Hotel/villa pickup included",
  },
]

export function formatVillaGuestIdr(amount: number) {
  return `IDR ${amount.toLocaleString("en-US")}`
}

export const VILLA_GUEST_PROMO_ANSWER =
  "Book accommodation at Ubud Villa Stays (https://www.ubudvillastays.com) on Jl. Tirta Tawar and unlock guest activity rates with Sekar Bali Activity: ATV single IDR 500,000, ATV tandem IDR 850,000, Ayung rafting IDR 400,000, and Tirta Empul melukat IDR 700,000 including hotel pickup — plus more packages on WhatsApp. Full guest card: https://www.ubudvillastays.com/activities/guest-activity-promos"
