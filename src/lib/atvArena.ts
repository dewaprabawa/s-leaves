export const ATV_ARENA_TOUR_SLUGS = new Set([
  "bali-atv-adventure",
  "atv-rafting-combo",
])

export function isAtvArenaTour(slug: string) {
  return ATV_ARENA_TOUR_SLUGS.has(slug)
}
