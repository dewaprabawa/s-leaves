import {
  getTourCategoryLabel,
  type Tour,
  type TourCategoryId,
} from "@/data/tours"
import {
  CARD_UI_JA,
  getTourJa,
  TOUR_CATEGORY_LABELS_JA,
} from "@/data/tourJa"

export function tourDisplayTitle(tour: Tour, isJa: boolean): string {
  if (!isJa) return tour.title
  return getTourJa(tour.slug)?.title ?? tour.title
}

export function tourDisplayDuration(tour: Tour, isJa: boolean): string {
  if (!isJa) return tour.duration
  return getTourJa(tour.slug)?.duration ?? tour.duration
}

export function tourDisplayShort(tour: Tour, isJa: boolean): string {
  if (!isJa) {
    return [tour.area, tour.duration].filter(Boolean).join(" · ")
  }
  const ja = getTourJa(tour.slug)
  const areaOrShort = ja?.short || tour.area || ""
  const duration = ja?.duration || tour.duration
  return [areaOrShort, duration].filter(Boolean).join(" · ")
}

export function tourCategoryLabel(category: TourCategoryId, isJa: boolean): string {
  if (!isJa) return getTourCategoryLabel(category)
  return TOUR_CATEGORY_LABELS_JA[category]
}

export function cardUi(isJa: boolean) {
  if (!isJa) {
    return {
      from: "From",
      perGuest: "/ guest",
      viewDetails: "View Details",
      bookWhatsApp: "Book on WhatsApp",
      askAbout: "Ask about this",
      promo: "Promo",
      private: "Private",
      mostPicked: "Most picked",
      seeAll: "See all",
      experiences: "Experiences",
      topPicks: "Top picks",
      searchPlaceholder: "Search activities…",
      noResults: "No tours found matching this category.",
    }
  }
  return {
    from: CARD_UI_JA.from,
    perGuest: CARD_UI_JA.perGuest,
    viewDetails: CARD_UI_JA.viewDetails,
    bookWhatsApp: CARD_UI_JA.bookWhatsApp,
    askAbout: CARD_UI_JA.askAbout,
    promo: CARD_UI_JA.promo,
    private: CARD_UI_JA.private,
    mostPicked: CARD_UI_JA.mostPicked,
    seeAll: CARD_UI_JA.seeAll,
    experiences: CARD_UI_JA.experiences,
    topPicks: CARD_UI_JA.topPicks,
    searchPlaceholder: CARD_UI_JA.searchPlaceholder,
    noResults: CARD_UI_JA.noResults,
  }
}
