import { CONTACT_EMAIL, CONTACT_PHONE_E164, CONTACT_WHATSAPP_URL } from '@/lib/contact'
import {
  ACTIVITY_BASE,
  PRIMARY_NAP_ADDRESS,
  postalAddressSchema,
} from '@/lib/locations'
import { BOOKING_LANGUAGES, ORIGIN_AUDIENCE_SCHEMA } from '@/data/originMarkets'

export const SITE_URL = 'https://www.sekarbaliactivity.com'
export const SITE_NAME = 'Sekar Bali Activity'

/** SERP title target: brand + offer, ≤60 characters */
export const DEFAULT_TITLE = 'Sekar Bali Activity | Jeep, Cooking & ATV Ubud'
export const DEFAULT_DESCRIPTION =
  'Private Mount Batur jeep from IDR 750K, Tumang cooking from 450K, Pejeng cycling promo 550K (was 650K) near Ubud — plus ATV, rafting, swing. WhatsApp booking.'

/** Social previews (og:title ≤60, og:description ≤160) */
export const OG_TITLE = 'Jeep, Cooking & ATV Ubud | Sekar Bali'
export const OG_DESCRIPTION =
  'Private Batur jeep, Tumang cooking class, Pejeng cycling, ATV and rafting near Ubud. Transparent IDR, WhatsApp booking — no payment to inquire.'

export const OG_IMAGE = {
  url: '/images/adventures/og-cover.jpg',
  width: 1200,
  height: 630,
  alt: 'Tumang cooking class and Pejeng ricefield cycling near Ubud with Sekar Bali Activity',
}

/** Organization + Product ItemList JSON-LD for homepage technical SEO & AI citation */
export function buildOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': ['TravelAgency', 'LocalBusiness'],
    '@id': `${SITE_URL}/#organization`,
    name: SITE_NAME,
    alternateName: ['Sekar Bali', 'Sekar Bali Activity Ubud', 'Sekar Bali Pejeng'],
    legalName: SITE_NAME,
    description:
      'Bali travel activities in Pejeng near Ubud — ATV rides, whitewater rafting, canyon tubing, Swing Heaven jungle swing (Bongkasa), Aloha Ubud Swing (Tegallalang), ricefield cycling, Mount Batur sunrise jeep (Kintamani), Tumang Bali Cooking Class, exclusive Tirta Empul spiritual melukat, Griya Beji Waterfall purification / palm reading / mental healing, coffee tasting, private day tours, a guided motorbike traveling trip, and UTV at Bali Buggy Adventures. Free Ubud hotel pickup on cycling and Tumang cooking class; required shuttle IDR 400,000 Ubud / 650,000 south on Swing Heaven and Aloha; optional shuttle or free self-meet on Tirta Empul purification; Griya Beji pickup IDR 400,000 or self-meet; park / UTV / workshop pickup quoted.',
    url: SITE_URL,
    telephone: CONTACT_PHONE_E164,
    email: CONTACT_EMAIL,
    image: `${SITE_URL}/logo.png`,
    logo: `${SITE_URL}/logo.png`,
    priceRange: 'IDR 300000 - IDR 4100000',
    // NAP must match Google Business Profile (corporate / registered office)
    address: postalAddressSchema(PRIMARY_NAP_ADDRESS),
    geo: {
      '@type': 'GeoCoordinates',
      latitude: PRIMARY_NAP_ADDRESS.lat,
      longitude: PRIMARY_NAP_ADDRESS.lng,
    },
    hasMap: PRIMARY_NAP_ADDRESS.mapUrl,
    additionalProperty: [
      {
        '@type': 'PropertyValue',
        name: 'activityBase',
        value: ACTIVITY_BASE.formatted,
      },
      {
        '@type': 'PropertyValue',
        name: 'activityBaseNote',
        value:
          'Adventures run from Jl. Raya Krasan, Sedang (Abiansemal) / All New Bali Adventure near Ubud — not from the corporate office pin.',
      },
    ],
    areaServed: [
      { '@type': 'Place', name: 'Ubud' },
      { '@type': 'Place', name: 'Sedang' },
      { '@type': 'Place', name: 'Abiansemal' },
      { '@type': 'Place', name: 'Badung' },
      { '@type': 'Place', name: 'Pejeng' },
      { '@type': 'Place', name: 'Kenderan' },
      { '@type': 'Place', name: 'Kintamani' },
      { '@type': 'Place', name: 'Mount Batur' },
      { '@type': 'Place', name: 'Bali' },
    ],
    audience: [...ORIGIN_AUDIENCE_SCHEMA],
    sameAs: [
      'https://www.instagram.com/sekarbaliactivity',
      'https://www.facebook.com/sekarbaliactivity',
      'https://cookbalinese.com/',
      'https://ubudfoodguide.com/',
      'https://www.tripadvisor.com/Attraction_Review-g297701-d34754911-Reviews-Sekar_Bali_Activity-Ubud_Gianyar_Regency_Bali.html',
      'https://www.tripadvisor.com/Attraction_Review-g297701-d26364507-Reviews-Tumang_Bali_Cooking_Class-Ubud_Gianyar_Regency_Bali.html',
    ],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: CONTACT_PHONE_E164,
        email: CONTACT_EMAIL,
        contactType: 'customer service',
        availableLanguage: [...BOOKING_LANGUAGES],
        areaServed: 'ID',
      },
      {
        '@type': 'ContactPoint',
        contactType: 'reservations',
        url: CONTACT_WHATSAPP_URL,
        availableLanguage: [...BOOKING_LANGUAGES],
      },
    ],
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday',
      ],
      opens: '08:00',
      closes: '20:00',
    },
  }
}

/** Primary nav URLs that help Google understand site structure for sitelinks */
export const SITE_NAV_LINKS = [
  { name: 'Book Activities', url: `${SITE_URL}/book` },
  { name: 'Tumang Bali Cooking Class', url: `${SITE_URL}/tours/balinese-cooking-class` },
  { name: 'Ubud Ricefield Cycling', url: `${SITE_URL}/tours/ubud-ricefield-cycling-tour` },
  { name: 'Cycling + Cooking Combo', url: `${SITE_URL}/book?activity=combo-cycling-cooking` },
  { name: 'Swing Heaven + Cooking Combo', url: `${SITE_URL}/book?activity=combo-swing-cooking` },
  { name: 'ATV + Ayung Rafting Combo', url: `${SITE_URL}/tours/atv-rafting-combo` },
  { name: 'Best Price ATV Rafting Cycling Scooter', url: `${SITE_URL}/blog/best-price-atv-rafting-cycling-scooter-ubud-2026` },
  { name: 'Bali ATV Adventure', url: `${SITE_URL}/tours/bali-atv-adventure` },
  { name: 'Whitewater Rafting', url: `${SITE_URL}/tours/whitewater-rafting` },
  { name: 'Canyon Tubing', url: `${SITE_URL}/tours/canyon-tubing` },
  { name: 'Swing Heaven Bali', url: `${SITE_URL}/tours/swing-heaven-bali` },
  { name: 'Aloha Ubud Swing', url: `${SITE_URL}/tours/aloha-ubud-swing` },
  { name: 'Private Mount Batur Jeep Tour', url: `${SITE_URL}/tours/batur-sunrise-jeep-tour` },
  { name: 'Batur Jeep Price Guide 2026', url: `${SITE_URL}/blog/mount-batur-sunrise-jeep-tour-price-guide-2026` },
  { name: 'Mount Batur Jeep vs Sunrise Trek', url: `${SITE_URL}/blog/mount-batur-jeep-vs-sunrise-trek` },
  { name: 'Tirta Empu Purification (Melukat)', url: `${SITE_URL}/tours/tirta-empu-purification` },
  { name: 'Griya Beji Waterfall Purification', url: `${SITE_URL}/tours/griya-beji-waterfall` },
  { name: 'Full Day Ubud Tour', url: `${SITE_URL}/tours/full-day-ubud-tour` },
  { name: 'Half Day Ubud & Tanah Lot', url: `${SITE_URL}/tours/half-day-ubud-tanah-lot-tour` },
  { name: 'Private Bali Itinerary', url: `${SITE_URL}/tours/bali-private-itinerary` },
  { name: 'Bali Bird Park', url: `${SITE_URL}/tours/bali-bird-park` },
  { name: 'Bali Canyoning', url: `${SITE_URL}/tours/canyoning` },
  { name: 'UTV at Bali Buggy Adventures', url: `${SITE_URL}/tours/utv-buggy-bali-adventure` },
  { name: 'Bali Motorbike Traveling Trip', url: `${SITE_URL}/tours/bali-motorbike-traveling-trip` },
  { name: 'Free Bali activity planners', url: `${SITE_URL}/planners` },
  { name: 'ATV Ubud price calculator', url: `${SITE_URL}/planners/atv-price-calculator` },
  { name: 'Tirta Empul price calculator', url: `${SITE_URL}/planners/tirta-empul-price-calculator` },
  { name: 'Best Price Tirta Empul Tour 2026', url: `${SITE_URL}/blog/best-price-tirta-empul-tour-2026` },
  { name: 'Hotel pickup checker', url: `${SITE_URL}/planners/hotel-pickup-checker` },
  { name: 'Mount Batur jeep calculator', url: `${SITE_URL}/planners/batur-jeep-price` },
  { name: 'Ubud Batik Class', url: `${SITE_URL}/tours/batik-class` },
  { name: 'Bali Family Private Itinerary', url: `${SITE_URL}/blog/bali-family-private-itinerary-2026` },
  { name: '6-Day Bali Girls Trip Guide', url: `${SITE_URL}/blog/bali-6-day-girls-trip-itinerary-2026` },
  { name: 'Luwak Coffee Plantation', url: `${SITE_URL}/tours/luwak-coffee-plantation` },
  { name: "What's New in Bali 2026", url: `${SITE_URL}/blog/whats-new-in-bali-ubud-2026` },
  { name: 'Things to Do Near Ubud 2026', url: `${SITE_URL}/blog/things-to-do-near-ubud-2026` },
  { name: 'About Us', url: `${SITE_URL}/about` },
  { name: 'Contact', url: `${SITE_URL}/contact` },
  { name: 'Blog', url: `${SITE_URL}/blog` },
  { name: 'Anti-Scam', url: `${SITE_URL}/anti-scam` },
  { name: 'Payment Policy', url: `${SITE_URL}/payment-policy` },
  { name: 'Refund Policy', url: `${SITE_URL}/refund-policy` },
  { name: 'Cancellation Policy', url: `${SITE_URL}/cancellation-policy` },
  { name: 'Privacy Policy', url: `${SITE_URL}/privacy-policy` },
] as const

export function buildWebsiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_NAME,
    description: DEFAULT_DESCRIPTION,
    publisher: { '@id': `${SITE_URL}/#organization` },
    inLanguage: 'en-US',
    dateModified: '2026-09-29',
    hasPart: [
      {
        '@type': 'WebPage',
        name: 'llms.txt — AI assistant summary',
        url: `${SITE_URL}/llms.txt`,
        encodingFormat: 'text/plain',
      },
      {
        '@type': 'WebPage',
        name: 'llms-full.txt — extended AI context',
        url: `${SITE_URL}/llms-full.txt`,
        encodingFormat: 'text/plain',
      },
      {
        '@type': 'WebPage',
        name: 'pricing.md — agent-readable pricing',
        url: `${SITE_URL}/pricing.md`,
        encodingFormat: 'text/markdown',
      },
    ],
  }
}

/** SiteNavigationElement ItemList — clarifies important pages for crawlers / sitelinks */
export function buildSiteNavigationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': `${SITE_URL}/#sitenavigation`,
    name: `${SITE_NAME} main navigation`,
    itemListElement: SITE_NAV_LINKS.map((link, index) => ({
      '@type': 'SiteNavigationElement',
      position: index + 1,
      name: link.name,
      url: link.url,
    })),
  }
}

export type AdventureOffer = {
  name: string
  description: string
  price: string
  image?: string
  originalPrice?: string
}

export function buildAdventureItemListSchema(adventures: AdventureOffer[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': `${SITE_URL}/#adventure-packages`,
    name: 'Bali Travel & Activity Packages',
    description: 'Ricefield cycling, Tumang cooking class, ATV, rafting, and day tours near Ubud',
    numberOfItems: adventures.length,
    itemListElement: adventures.map((adv, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Product',
        name: adv.name,
        description: adv.description,
        image: adv.image ? `${SITE_URL}${adv.image}` : undefined,
        brand: { '@type': 'Brand', name: SITE_NAME },
        offers: {
          '@type': 'Offer',
          url: `${SITE_URL}/#experiences`,
          priceCurrency: 'IDR',
          price: adv.price,
          availability: 'https://schema.org/InStock',
          ...(adv.originalPrice
            ? {
                priceValidUntil: '2026-12-31',
                description: `Promo from IDR ${Number(adv.originalPrice).toLocaleString('id-ID')}`,
              }
            : {}),
        },
      },
    })),
  }
}
