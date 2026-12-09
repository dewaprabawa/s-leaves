import Link from 'next/link'
import { ACTIVITY_GEO_UPDATED, getActivityGeo } from '@/data/activityGeo'
import {
  COOKING_GEO_TLDR,
  COOKING_GEO_UPDATED,
} from '@/data/cookingGeo'
import { JEEP_GEO_TLDR, JEEP_GEO_UPDATED } from '@/data/jeepGeo'

type ArticleGeoSnippet = {
  tldr: string
  updated: string
  bookHref: string
  bookLabel: string
  pairHref?: string
  pairLabel?: string
}

const COOKING_ARTICLE_SLUGS = new Set([
  'ubud-local-market-visit-2026',
  'ubud-pasar-spices-cooking-class-2026',
  'ubud-market-visit-rice-field-walk-2026',
  'is-ubud-local-market-visit-worth-it-2026',
  'ubud-local-market-visit-itinerary-2026',
  'cooking-class-ubud-price-2026-worth-it',
  'vegetarian-vegan-cooking-class-ubud',
  'morning-vs-afternoon-ubud-cooking-class',
  'inside-balinese-cooking-class-pejeng',
  'what-is-lawar-balinese-dish',
  'how-traditional-balinese-kitchens-work',
  'pound-spices-by-hand-not-blender',
  '5-essential-balinese-spices',
  'what-is-base-genep-balinese-spice-paste-guide',
  'top-5-traditional-balinese-foods',
])

const JEEP_ARTICLE_SLUGS = new Set([
  'mount-batur-sunrise-jeep-tour-guide-2026',
  'mount-batur-jeep-vs-sunrise-trek',
  'mount-batur-jeep-pickup-times-canggu-ubud-2026',
  'mount-batur-sunrise-jeep-tour-price-guide-2026',
  'mount-batur-jeep-sunrise-vs-sunset',
  'mount-batur-sit-in-jeep-vs-tracking',
  'private-kintamani-day-jeep-itinerary',
  'mount-batur-jeep-new-year-sunrise-2026',
  'mount-batur-jeep-tour-whats-included-2026',
  'ubud-2-day-adventure-plan-jeep-atv-rafting-2026',
  'mount-batur-sunrise-jeep-hot-spring-2026',
  'mount-batur-jeep-tour-reviews-2026',
])

/** Blog slug → activity GEO corpus (non-cooking / non-jeep money pages). */
const ARTICLE_TO_ACTIVITY: Record<string, string> = {
  'ubud-kecak-dance-kutuh-kaja-2026': 'ubud-kecak-dance',
  'ubud-kecak-vs-uluwatu-2026': 'ubud-kecak-dance',
  'is-ubud-kecak-dance-worth-it-2026': 'ubud-kecak-dance',
  'is-ubud-cycling-tour-worth-it': 'ubud-ricefield-cycling-tour',
  'ubud-ricefield-cycling-tour-guide-2026': 'ubud-ricefield-cycling-tour',
  'pejeng-rice-terrace-cycling-vs-tegallalang': 'ubud-ricefield-cycling-tour',
  'ebike-vs-pedal-ubud-cycling-tour': 'ubud-ricefield-cycling-tour',
  'what-to-wear-ubud-ricefield-cycling': 'ubud-ricefield-cycling-tour',
  'ubud-cycling-tour-for-families': 'ubud-ricefield-cycling-tour',
  'what-is-the-subak-system-bali': 'ubud-ricefield-cycling-tour',
  'tandem-atv-ubud-price': 'bali-atv-adventure',
  'bali-atv-for-beginners-first-time-guide': 'bali-atv-adventure',
  'how-much-does-atv-cost-bali-ubud-2026': 'bali-atv-adventure',
  'ubud-quad-biking-price-2026': 'bali-atv-adventure',
  'book-atv-ubud-tickets-2026': 'bali-atv-adventure',
  'harga-atv-ubud-2026': 'bali-atv-adventure',
  'all-new-bali-adventure-price-2026': 'bali-atv-adventure',
  'ubud-muddy-quad-bike-atv-2026': 'bali-atv-adventure',
  'good-price-atv-quad-bike-ubud-2026': 'bali-atv-adventure',
  'private-atv-vs-mass-market-ubud': 'bali-atv-adventure',
  'bali-atv-tour-ubud-guide': 'bali-atv-adventure',
  'bali-atv-all-new-bali-adventure-location-guide': 'bali-atv-adventure',
  'ubud-atv-track-types-mud-jungle-vs-cave-tunnel': 'bali-atv-adventure',
  'atv-river-tubing-wos-river-bali': 'canyon-tubing',
  'atv-rafting-combo-ubud-2026': 'atv-rafting-combo',
  'atv-tandem-rafting-ubud-2026': 'atv-rafting-combo',
  'bali-whitewater-rafting-near-ubud-guide': 'whitewater-rafting',
  'rafting-ubud-price-2026': 'whitewater-rafting',
  'harga-rafting-ubud-2026': 'whitewater-rafting',
  'rafting-vs-tubing-vs-atv-near-ubud': 'whitewater-rafting',
  'bali-canyon-tubing-guide-ubud': 'canyon-tubing',
  'wos-river-tubing-price-2026': 'canyon-tubing',
  'luwak-coffee-plantation-umah-kuno-price-2026': 'luwak-coffee-plantation',
  'luwak-coffee-ethical-sourcing': 'luwak-coffee-plantation',
  'how-to-spot-ethical-luwak-coffee-in-bali': 'luwak-coffee-plantation',
  'full-day-ubud-tour-guide-2026': 'full-day-ubud-tour',
  'licensed-tour-guide-bali-2026': 'licensed-tour-guide-bali',
  'withlocals-bali-guide-alternative-2026': 'licensed-tour-guide-bali',
  'atv-premium-package-bali-2026': 'atv-premium-package-bali',
  'how-to-book-atv-premium-package-bali-2026': 'atv-premium-package-bali',
  'atv-premium-package-vs-kuber-premium-2026': 'atv-premium-package-bali',
  'atv-christmas-new-year-promo-ubud-2026': 'atv-premium-package-bali',
  'group-atv-package-ubud-2026': 'atv-premium-package-bali',
  'best-bali-atv-price-for-groups-2026': 'atv-premium-package-bali',
  'harga-atv-ubud-rombongan-2026': 'bali-atv-adventure',
  'atv-package-private-transfer-bali-2026': 'atv-premium-package-bali',
  'private-shuttle-vs-grab-bali-activities-2026': 'bali-atv-adventure',
  'atv-rafting-premium-package-2026': 'atv-premium-package-bali',
  'japanese-speaking-guide-bali-2026': 'licensed-tour-guide-bali',
  'french-speaking-guide-bali-2026': 'licensed-tour-guide-bali',
  'is-a-tour-guide-worth-it-bali-2026': 'licensed-tour-guide-bali',
  'bali-temples-with-a-guide-2026': 'licensed-tour-guide-bali',
  'first-time-in-bali-local-guide-2026': 'licensed-tour-guide-bali',
  'half-day-ubud-tanah-lot-sunset-tour-2026': 'half-day-ubud-tanah-lot-tour',
  'bali-motorbike-tour-price-2026': 'bali-motorbike-traveling-trip',
  'bali-tours-for-japanese-chinese-travelers-2026': 'bali-motorbike-traveling-trip',
  'bali-motorbike-tour-vs-private-driver-2026': 'bali-motorbike-traveling-trip',
  'bali-scooter-tour-vs-atv-2026': 'bali-motorbike-traveling-trip',
  'bali-motorbike-tour-vs-dirt-bike-2026': 'bali-motorbike-traveling-trip',
  'ubud-waterfall-scooter-tour-2026': 'bali-motorbike-traveling-trip',
  'bali-motorbike-tour-idp-license-2026': 'bali-motorbike-traveling-trip',
  'east-south-bali-motorbike-tour-2026': 'bali-motorbike-traveling-trip',
  'kintamani-scooter-vs-batur-jeep-2026': 'bali-motorbike-traveling-trip',
  'bali-atv-vs-kuber-cave-2026': 'bali-atv-adventure',
  'which-bali-wheels-2026': 'bali-motorbike-traveling-trip',
  'perfect-one-day-ubud-itinerary': 'full-day-ubud-tour',
  'tirta-empu-melukat-ubud-guide': 'tirta-empu-purification',
  'best-price-tirta-empul-tour-2026': 'tirta-empu-purification',
  'bali-temple-dress-code': 'tirta-empu-purification',
  'swing-heaven-bali-ubud-guide': 'swing-heaven-bali',
  'is-bali-swing-worth-it': 'swing-heaven-bali',
  'swing-heaven-vs-tegallalang-bali-swing': 'swing-heaven-bali',
  'swing-heaven-bongkasa-location': 'swing-heaven-bali',
  'flying-dress-hire-bali-swing': 'swing-heaven-bali',
  'bali-swing-with-lunch-ubud': 'swing-heaven-bali',
  'swing-heaven-atv-combo-ubud-2026': 'swing-heaven-bali',
  'swing-heaven-bird-nest-bali-2026': 'swing-heaven-bali',
  'swing-heaven-photo-spots-bali-2026': 'swing-heaven-bali',
  'swing-heaven-package-price-2026': 'swing-heaven-bali',
  'swing-heaven-cooking-class-ubud': 'swing-heaven-bali',
  'aloha-ubud-swing-price-2026': 'aloha-ubud-swing',
  'aloha-ubud-swing-tegallalang-guide-2026': 'aloha-ubud-swing',
  'aloha-ubud-swing-vs-swing-heaven-2026': 'aloha-ubud-swing',
  'griya-beji-waterfall-ubud-guide': 'griya-beji-waterfall',
  'griya-beji-vs-tirta-empul-melukat': 'griya-beji-waterfall',
  'palm-reading-bali-griya-beji': 'griya-beji-waterfall',
  'mental-healing-bali-griya-beji': 'griya-beji-waterfall',
  'bali-6-day-girls-trip-itinerary-2026': 'bali-private-itinerary',
  'bali-family-private-itinerary-2026': 'bali-private-itinerary',
  'bali-private-itinerary-what-we-book-vs-you-book': 'bali-private-itinerary',
  'what-to-skip-on-a-6-day-bali-itinerary': 'bali-private-itinerary',
  'long-private-driver-day-ubud-2026': 'bali-private-itinerary',
  'bali-canyoning-vs-tubing-vs-buggies': 'canyoning',
  'ubud-workshop-classes-2026': 'batik-class',
  'kintamani-dirt-bike-vs-batur-jeep': 'dirt-bike-kintamani-black-lava',
  'kintamani-dirt-bike-rainy-season-2026': 'dirt-bike-kintamani-black-lava',
  'kintamani-dirt-bike-price-2026': 'dirt-bike-kintamani-black-lava',
  'bali-atv-vs-dirt-bike-2026': 'dirt-bike-kintamani-black-lava',
  'beginner-dirt-bike-bali-kintamani-2026': 'dirt-bike-kintamani-black-lava',
  'bali-dirt-bike-packages-2026': 'dirt-bike-kintamani-black-lava',
  'bali-dirt-bike-2-day-tour-2026': 'dirt-bike-bali-2-days',
  'bali-dirt-bike-sunrise-vs-jeep-2026': 'dirt-bike-batur-sunrise',
  'bali-rafting-rainy-season-oct-dec-2026': 'whitewater-rafting',
  'atv-rafting-from-seminyak-canggu-kuta-2026': 'atv-rafting-combo',
  'bali-atv-rafting-jeep-with-kids-2026': 'whitewater-rafting',
  'best-atv-bali-ubud-2026': 'bali-atv-adventure',
  'bali-atv-ride-locations-2026': 'bali-atv-adventure',
}

const HUB_SNIPPET: ArticleGeoSnippet = {
  tldr:
    'Sekar Bali Activity publishes 2026 Ubud-area IDR on every money page: Tumang cooking promo IDR 450,000 with free Ubud pickup, Pejeng cycling promo IDR 550,000 (was 650,000), ATV from IDR 750,000, rafting and tubing IDR 500,000 (IDR 450,000 for 2+), Swing Heaven from IDR 530,000, private Batur jeep from IDR 750,000 (3+), plus tickets we book (canyoning from IDR 1,850,000, batik and silver classes from IDR 650,000). WhatsApp booking — no deposit to inquire.',
  updated: ACTIVITY_GEO_UPDATED,
  bookHref: '/book',
  bookLabel: 'Book an activity',
  pairHref: '/experiences',
  pairLabel: 'Browse all activities',
}

const HUB_ARTICLE_SLUGS = new Set([
  'whats-new-in-bali-ubud-2026',
  'things-to-do-near-ubud-2026',
  'best-price-atv-rafting-cycling-scooter-ubud-2026',
  'bali-adventure-packages-prices-2026',
  'ubud-hotel-pickup-bali-adventures-explained',
  'how-to-book-bali-adventure-whatsapp',
  'ubud-travel-guide-escape-crowds-2026',
  'morning-vs-afternoon-tours-bali',
  'bali-october-november-december-2026-deals',
])

export function getArticleGeoSnippet(slug: string): ArticleGeoSnippet | null {
  if (slug === 'cycling-cooking-class-ubud-full-day-itinerary') {
    return {
      tldr:
        'Sekar Bali Activity books a same-day Ubud culture combo: Pejeng ricefield cycling (promo IDR 550,000, was 650,000, lunch, free Ubud pickup) then afternoon Tumang Bali Cooking Class (promo IDR 450,000, max 8, free Ubud pickup). Combo from IDR 1,000,000. One WhatsApp thread — no payment to inquire.',
      updated: COOKING_GEO_UPDATED,
      bookHref: '/book?activity=combo-cycling-cooking',
      bookLabel: 'Book the combo',
      pairHref: '/tours/balinese-cooking-class',
      pairLabel: 'Cooking class only',
    }
  }

  if (slug === 'long-private-driver-day-ubud-2026') {
    return {
      tldr:
        'A long private driver day with Sekar Bali Activity is one English-speaking car for 10–14 hours from IDR 600,000 (HiAce quoted for 6+), plus published tickets — cycling + cooking (IDR 1,000,000 — cycling promo 550K + cooking 450K, both free Ubud pickup), Swing Heaven + cooking (IDR 980,000), or Griya Beji waterfall purification (IDR 300,000). Consultation only on WhatsApp — no all-in luxury package, no payment to inquire.',
      updated: ACTIVITY_GEO_UPDATED,
      bookHref: '/tours/bali-private-itinerary',
      bookLabel: 'WhatsApp consultation',
      pairHref: '/book?activity=combo-cycling-cooking',
      pairLabel: 'Book cycling + cooking',
    }
  }

  if (slug === 'atv-rafting-combo-ubud-2026') {
    return {
      tldr:
        'Sekar Bali Activity’s flagship land-and-water day is Sedang ATV then Ayung Class II–III rafting. From-price IDR 1,250,000 (ATV 750,000 + rafting 500,000). A couple on two singles is IDR 2,350,000 before the 10% mix. Rafting min 2. Pickup IDR 400,000 once or self-meet. WhatsApp — no payment to inquire.',
      updated: ACTIVITY_GEO_UPDATED,
      bookHref: '/tours/atv-rafting-combo',
      bookLabel: 'Book ATV + rafting',
      pairHref: '/book?combo=combo-atv-rafting',
      pairLabel: 'Open mix checkout',
    }
  }

  if (slug === 'atv-tandem-rafting-ubud-2026') {
    return {
      tldr:
        'Tandem ATV + Ayung rafting for a couple is IDR 2,000,000 before the 10% mix (1.1M bike + two 450K rafting seats) and IDR 1,800,000 after. Pickup IDR 400,000 once or self-meet. Say tandem on WhatsApp. No payment to inquire.',
      updated: ACTIVITY_GEO_UPDATED,
      bookHref: '/tours/atv-rafting-combo',
      bookLabel: 'Book ATV + rafting',
      pairHref: '/book?combo=combo-atv-rafting',
      pairLabel: 'Open mix checkout',
    }
  }

  if (slug === 'atv-river-tubing-wos-river-bali') {
    return {
      tldr:
        'ATV + Wos River tubing is the gentler land-and-water add-on. From-price IDR 1,250,000 (ATV 750,000 + tubing 500,000). Same-day mix takes 10% off. Pickup IDR 400,000 once or self-meet — not free Ubud pickup. Tubing lunch is not included. WhatsApp — no payment to inquire.',
      updated: ACTIVITY_GEO_UPDATED,
      bookHref: '/book?combo=combo-atv-tubing',
      bookLabel: 'Book ATV + tubing',
      pairHref: '/tours/atv-rafting-combo',
      pairLabel: 'Flagship ATV + rafting',
    }
  }

  if (slug === 'best-price-atv-rafting-cycling-scooter-ubud-2026') {
    return {
      tldr:
        'Sekar Bali Activity published 2026 best rates near Ubud: ATV from IDR 750,000 (700,000 at 3+), Ayung rafting IDR 500,000 (450,000 for 2+, min 2), Pejeng cycling promo IDR 550,000 (was 650,000) with free Ubud pickup, scooter tour promo from IDR 450,000 per bike (tickets extra). ATV/rafting pickup IDR 400,000 or self-meet. WhatsApp — no payment to inquire.',
      updated: ACTIVITY_GEO_UPDATED,
      bookHref: '/tours/bali-atv-adventure',
      bookLabel: 'Book ATV',
      pairHref: '/tours/whitewater-rafting',
      pairLabel: 'Book rafting',
    }
  }

  if (slug === 'bali-atv-vs-utv-buggy-2026') {
    return {
      tldr:
        'Sedang ATV from IDR 750,000 is a sit-on quad at All New Bali Adventure (1.5-hour ride, pickup IDR 400,000 or self-meet). Pemogan UTV is a sit-in automatic at Bali Buggy Adventures: promo single IDR 850,000 / tandem 1,100,000, about 1 hour / 7 km, pickup quoted. WhatsApp — no payment to inquire.',
      updated: ACTIVITY_GEO_UPDATED,
      bookHref: '/tours/bali-atv-adventure',
      bookLabel: 'Book Sedang ATV',
      pairHref: '/tours/utv-buggy-bali-adventure',
      pairLabel: 'Book Pemogan UTV',
    }
  }

  if (slug === 'swing-heaven-cooking-class-ubud') {
    return {
      tldr:
        'Sekar Bali Activity books a jungle-swing + kitchen day: morning Swing Heaven in Bongkasa (from IDR 530,000 — required shuttle IDR 400,000, not Happy Swing or Tegallalang) then afternoon Tumang Bali Cooking Class (promo IDR 450,000, free Ubud pickup). From-price IDR 980,000 for the two published tickets plus shuttle. One WhatsApp thread — no payment to inquire.',
      updated: COOKING_GEO_UPDATED,
      bookHref: '/book?activity=combo-swing-cooking',
      bookLabel: 'Book swing + cooking',
      pairHref: '/tours/balinese-cooking-class',
      pairLabel: 'Cooking class only',
    }
  }

  if (COOKING_ARTICLE_SLUGS.has(slug)) {
    return {
      tldr: COOKING_GEO_TLDR,
      updated: COOKING_GEO_UPDATED,
      bookHref: '/book?activity=balinese-cooking-class',
      bookLabel: 'Book Tumang cooking',
      pairHref: '/tours/ubud-ricefield-cycling-tour',
      pairLabel: 'Pair with Pejeng cycling',
    }
  }

  if (JEEP_ARTICLE_SLUGS.has(slug)) {
    return {
      tldr: JEEP_GEO_TLDR,
      updated: JEEP_GEO_UPDATED,
      bookHref: '/tours/batur-sunrise-jeep-tour',
      bookLabel: 'Book Private Jeep',
      pairHref: '/tours/balinese-cooking-class',
      pairLabel: 'Pair with Tumang cooking',
    }
  }

  const activitySlug = ARTICLE_TO_ACTIVITY[slug]
  if (activitySlug) {
    const geo = getActivityGeo(activitySlug)
    if (!geo) return null
    return {
      tldr: geo.tldr,
      updated: ACTIVITY_GEO_UPDATED,
      bookHref: geo.bookHref,
      bookLabel: geo.bookLabel,
      pairHref: geo.pairHref,
      pairLabel: geo.pairLabel,
    }
  }

  if (HUB_ARTICLE_SLUGS.has(slug)) {
    return HUB_SNIPPET
  }

  return null
}

/** Compact answer-first GEO CTA for cluster / activity articles */
export default function ArticleGeoCta({ slug }: { slug: string }) {
  const geo = getArticleGeoSnippet(slug)
  if (!geo) return null

  return (
    <aside
      aria-label="Quick answer and booking"
      className="rounded-3xl border border-brand-green/10 bg-white p-6 md:p-7 shadow-sm space-y-4"
    >
      <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-accent-gold-dark">
        Quick answer · Updated {geo.updated}
      </p>
      <p className="geo-tldr article-geo-tldr text-brand-green-light leading-relaxed">
        {geo.tldr}
      </p>
      <div className="flex flex-col sm:flex-row gap-3 pt-1">
        <Link
          href={geo.bookHref}
          className="inline-flex items-center justify-center rounded-full bg-brand-green px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-green-light transition-colors"
        >
          {geo.bookLabel}
        </Link>
        {geo.pairHref && geo.pairLabel ? (
          <Link
            href={geo.pairHref}
            className="inline-flex items-center justify-center rounded-full border border-brand-green/20 px-5 py-2.5 text-sm font-semibold text-brand-green hover:bg-brand-green/5 transition-colors"
          >
            {geo.pairLabel}
          </Link>
        ) : null}
      </div>
    </aside>
  )
}
