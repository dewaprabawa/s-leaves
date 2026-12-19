import { CONTACT_WHATSAPP_URL } from '@/lib/contact'
import { SITE_URL } from '@/lib/seo'
import { appendWhatsAppLeadFooter } from '@/lib/whatsapp'

export const UBUD_DAY_MIX_TOUR_SLUG = 'full-day-ubud-tour'
export const UBUD_DAY_MIX_ARTICLE_SLUG = 'ubud-temples-terraces-plus-one-activity-2026'
export const BALI_ACTIVITY_TOURS_URL = 'https://baliactivitytours.com'
export const BALI_ACTIVITY_TOURS_TERRACES_GUIDE_URL =
  'https://baliactivitytours.com/guides/ubud-rice-terraces-temples-day-tour'
export const POH_GADING_MAP_URL = 'https://maps.app.goo.gl/dFduPGY8KZtLQFuN7'

export const UBUD_DAY_PHOTOS = {
  tegalalang: {
    url: '/images/ubud-day/tegallalang-rice-terraces.jpg',
    alt: 'Tegalalang rice terraces near Ubud on a private day tour',
  },
  pohGadingWaterfall: {
    url: '/images/ubud-day/poh-gading-waterfall.jpg',
    alt: 'Poh Gading Waterfall near Ubud',
  },
  pohGadingBridge: {
    url: '/images/ubud-day/poh-gading-bridge.jpg',
    alt: 'Wooden footbridge under hanging plants at Poh Gading Waterfall',
  },
  pohGadingCafe: {
    url: '/images/ubud-day/poh-gading-cafe.jpg',
    alt: 'Café table facing the tiered falls at Poh Gading Waterfall',
  },
} as const

export type UbudDayStop = {
  stop: string
  href?: string
  why: string
  ticket: string
  ticketHref?: string
}

export const UBUD_DAY_STOPS: UbudDayStop[] = [
  {
    stop: 'Tegalalang rice terraces',
    why: 'The classic terrace walk north of Ubud',
    ticket: 'Gate ticket Rp 50.000–75.000, paid on site',
  },
  {
    stop: 'Tirta Empul (melukat)',
    href: '/tours/tirta-empu-purification',
    why: 'Water-temple purification with sarong and offering',
    ticket: 'Our melukat package IDR 780.000',
    ticketHref: '/tours/tirta-empu-purification',
  },
  {
    stop: 'Poh Gading Waterfall',
    href: POH_GADING_MAP_URL,
    why: 'Tiered jungle waterfall with a footbridge and a café facing the falls; a short drive south-east of central Ubud',
    ticket: 'Paid on site',
  },
  {
    stop: 'Griya Beji waterfall',
    href: '/tours/griya-beji-waterfall',
    why: 'Waterfall melukat south of Ubud',
    ticket: 'See the Griya Beji page',
    ticketHref: '/tours/griya-beji-waterfall',
  },
  {
    stop: 'Ubud Kecak dance',
    href: '/tours/ubud-kecak-dance',
    why: 'Evening finish',
    ticket: 'See the Kecak page',
    ticketHref: '/tours/ubud-kecak-dance',
  },
]

/** Four ready-made combos: one activity + cultural stops, same private car. */
export const UBUD_DAY_COMBOS: string[] = [
  'Batur sunrise jeep (pickup around 3–4 am) → nap stop → Tirta Empul → Tegalalang in the afternoon',
  'ATV or Ayung rafting in the morning → lunch → Tegalalang → Poh Gading',
  'Tegalalang early (before the crowds) → Aloha or Swing Heaven → Ubud Kecak at sunset',
  'Cooking class in the morning → Tirta Empul melukat → Ubud palace',
]

export const UBUD_DAY_TEMPLE_TIPS: string[] = [
  'Shoulders and knees covered; a sarong and sash are lent at Tirta Empul and most temples.',
  'Tegalalang is busiest from late morning; start before 9 am for quiet photos.',
  'Wear shoes with grip at waterfalls; expect crowds at Poh Gading at busy times, so go early.',
]

export const UBUD_DAY_WHATSAPP_LABEL = 'Plan my temple & terrace day'

export function buildUbudDayWhatsAppUrl(pagePath = `/tours/${UBUD_DAY_MIX_TOUR_SLUG}`) {
  const lines = [
    'Hi Sekar, we would like a private Ubud day.',
    'Date:',
    'Guests:',
    'Hotel / area:',
    'Places (terraces, temples, waterfall):',
    'Add an activity? (jeep, ATV, rafting, cooking, swing, other):',
    '',
  ]
  appendWhatsAppLeadFooter(lines, `${SITE_URL}${pagePath}`)
  return `${CONTACT_WHATSAPP_URL}?text=${encodeURIComponent(lines.join('\n'))}`
}
