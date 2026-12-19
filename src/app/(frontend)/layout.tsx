import type { Metadata, Viewport } from "next"
import { Barlow_Condensed, DM_Sans } from "next/font/google"
import "../globals.css"
import Link from "next/link"
import { Compass, Mail, Phone } from "lucide-react"
import { CurrencyProvider } from "@/context/CurrencyContext"
import GoogleAnalytics, { GoogleTagManagerHead } from "@/components/GoogleAnalytics"
import AhrefsAnalytics from "@/components/AhrefsAnalytics"
import HeaderNav from "@/components/HeaderNav"
import CardBrandLogos from "@/components/CardBrandLogos"
import ConsultationInterestTray from "@/components/ConsultationInterestTray"
import ScrollToTop from "@/components/ScrollToTop"
import { CONTACT_EMAIL, CONTACT_PHONE_DISPLAY } from "@/lib/contact"
import WhatsAppContactLink from "@/components/WhatsAppContactLink"
import { ACTIVITY_BASE } from "@/lib/locations"
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_TITLE,
  OG_DESCRIPTION,
  OG_IMAGE,
  OG_TITLE,
  SITE_NAME,
  SITE_URL,
  buildOrganizationSchema,
  buildSiteNavigationSchema,
  buildWebsiteSchema,
} from "@/lib/seo"
import { buildLlmsDiscoverySchema } from "@/lib/geo"
import { SEO_FOOTER_HEADING, SEO_FOOTER_LINKS } from "@/data/seoFooterLinks"
import { SITE_KEYWORDS } from "@/data/activityKeywords"

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
})

const barlow = Barlow_Condensed({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
})

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  interactiveWidget: "resizes-content",
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: 'travel',
  keywords: SITE_KEYWORDS,
  alternates: {
    canonical: '/',
  },
  robots: {
    index: true,
    follow: true,
    // Omit max-snippet:-1 — some auditors misread -1 as snippet blocking.
    // Default Google behavior already allows full snippets when unspecified.
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
    },
  },
  openGraph: {
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    images: [OG_IMAGE],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@sekarbaliactivity',
    creator: '@sekarbaliactivity',
    title: OG_TITLE,
    description: OG_DESCRIPTION,
    images: [OG_IMAGE.url],
  },
  other: {
    'geo.region': 'ID-BA',
    // Activity base geography for discovery; NAP / GBP uses corporate office
    'geo.placename': ACTIVITY_BASE.formatted,
    'geo.position': `${ACTIVITY_BASE.lat};${ACTIVITY_BASE.lng}`,
    ICBM: `${ACTIVITY_BASE.lat}, ${ACTIVITY_BASE.lng}`,
  },
}

// Sitewide JSON-LD only. Homepage WebPage / GEO Q&A / ItemList live in HomepageJsonLd
// so tour and blog URLs stay topically focused. TouristTrip blocks live on /tours/[slug].
const schemaData = [
  buildOrganizationSchema(),
  buildWebsiteSchema(),
  buildSiteNavigationSchema(),
  buildLlmsDiscoverySchema(),
]

const SETTINGS = { siteName: SITE_NAME }

const footerLinks = {
  adventures: [
    { label: "Tumang Bali Cooking Class", href: "/tours/balinese-cooking-class" },
    { label: "Ubud Ricefield Cycling", href: "/tours/ubud-ricefield-cycling-tour" },
    { label: "Cycling + Cooking Combo", href: "/book?activity=combo-cycling-cooking" },
    { label: "Swing Heaven + Cooking", href: "/book?activity=combo-swing-cooking" },
    { label: "ATV + Ayung Rafting", href: "/tours/atv-rafting-combo" },
    { label: "ATV Rides", href: "/tours/bali-atv-adventure" },
    { label: "UTV at Bali Buggy Adventures", href: "/tours/utv-buggy-bali-adventure" },
    { label: "Bali Motorbike Tour", href: "/tours/bali-motorbike-traveling-trip" },
    { label: "Whitewater Rafting", href: "/tours/whitewater-rafting" },
    { label: "Canyon Tubing", href: "/tours/canyon-tubing" },
    { label: "Swing Heaven Bali", href: "/tours/swing-heaven-bali" },
    { label: "Aloha Ubud Swing", href: "/tours/aloha-ubud-swing" },
    { label: "Private Mount Batur Jeep", href: "/tours/batur-sunrise-jeep-tour" },
    { label: "Tirta Empul Purification", href: "/tours/tirta-empu-purification" },
    { label: "Griya Beji Waterfall", href: "/tours/griya-beji-waterfall" },
    { label: "Luwak Coffee Plantation", href: "/tours/luwak-coffee-plantation" },
    { label: "Book All Activities", href: "/book" },
    { label: "All Pricing", href: "/#pricing" },
  ],
  explore: [
    { label: "All Experiences", href: "/experiences" },
    { label: "Free planners", href: "/planners" },
    { label: "Book Adventures", href: "/book" },
    { label: "Batur jeep price guide", href: "/blog/mount-batur-sunrise-jeep-tour-price-guide-2026" },
    { label: "What's new in Bali 2026", href: "/blog/whats-new-in-bali-ubud-2026" },
    { label: "Things to do near Ubud", href: "/blog/things-to-do-near-ubud-2026" },
    { label: "Blog", href: "/blog" },
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Transfers", href: "/transfers" },
    { label: "Anti-Scam", href: "/anti-scam" },
    { label: "Payment Policy", href: "/payment-policy" },
    { label: "Refund Policy", href: "/refund-policy" },
    { label: "Cancellation Policy", href: "/cancellation-policy" },
    { label: "Privacy Policy", href: "/privacy-policy" },
  ],
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const siteName = SETTINGS.siteName

  return (
    <html lang="en">
      <head>
        <GoogleTagManagerHead />
        <AhrefsAnalytics />
        <link rel="sitemap" type="application/xml" title="Sitemap" href="/sitemap.xml" />
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLM content summary" />
        <link rel="alternate" type="text/plain" href="/llms-full.txt" title="LLM full context" />
        <link rel="alternate" type="text/plain" href="/.well-known/llms.txt" title="LLM well-known summary" />
        <link rel="alternate" type="text/markdown" href="/pricing.md" title="Agent-readable pricing" />
        {schemaData.map((schema, index) => (
          <script key={index} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        ))}
      </head>
      <body className={`${dmSans.variable} ${barlow.variable} font-sans antialiased min-h-screen flex flex-col bg-sand text-foreground`}>
        <GoogleAnalytics />
        <ConsultationInterestTray />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[100] focus:rounded-lg focus:bg-sand focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-brand-green focus:shadow-lg"
        >
          Skip to content
        </a>
        <HeaderNav siteName={siteName} />
        <ScrollToTop />
        <div id="main-content" className="flex-1 flex flex-col w-full">
          <CurrencyProvider>{children}</CurrencyProvider>
        </div>

        {/* Footer */}
        <footer className="border-t border-[#ececec] bg-white pt-16 pb-8 text-brand-green">
          <div className="max-w-7xl mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-12">
              {/* Brand */}
              <div className="lg:col-span-1">
                <Link href="/#top" className="flex items-center gap-3 mb-5">
                  <img
                    src="/logo.png"
                    alt={`${siteName} logo`}
                    width={56}
                    height={56}
                    className="h-14 w-14 rounded-full object-cover shrink-0"
                  />
                  <span className="font-display text-2xl font-bold tracking-tight text-brand-green">
                    Sekar Bali
                  </span>
                </Link>
                <p className="text-sm opacity-70 leading-relaxed mb-6">
                  Tumang cooking class and Pejeng ricefield cycling near Ubud — plus ATV, rafting, coffee, and private day tours with local crews.
                </p>
                <div className="flex items-center gap-3">
                  <a href="https://www.instagram.com/sekarbaliactivity" target="_blank" rel="noopener noreferrer" className="flex h-11 w-11 items-center justify-center rounded-full bg-sand-dark transition-colors hover:bg-accent-gold hover:text-white">
                    <span className="sr-only">Sekar Bali Activity on Instagram</span>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                  </a>
                  <a href="https://www.facebook.com/sekarbaliactivity" target="_blank" rel="noopener noreferrer" className="flex h-11 w-11 items-center justify-center rounded-full bg-sand-dark transition-colors hover:bg-accent-gold hover:text-white">
                    <span className="sr-only">Sekar Bali Activity on Facebook</span>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                  </a>
                </div>
              </div>
              {/* Adventures — use styled p (not h4) to avoid h2→h4 skips after page content */}
              <div>
                <p className="font-display text-sm font-bold uppercase tracking-wider mb-5 text-accent-amber">Experiences</p>
                <ul className="space-y-3">
                  {footerLinks.adventures.map((link) => (
                    <li key={link.label}><Link href={link.href} className="text-sm opacity-70 hover:opacity-100 transition-opacity">{link.label}</Link></li>
                  ))}
                </ul>
              </div>
              {/* Explore */}
              <div>
                <p className="font-display text-sm font-bold uppercase tracking-wider mb-5 text-accent-amber">Explore</p>
                <ul className="space-y-3">
                  {footerLinks.explore.map((link) => (
                    <li key={link.label}><Link href={link.href} className="text-sm opacity-70 hover:opacity-100 transition-opacity">{link.label}</Link></li>
                  ))}
                </ul>
              </div>
              {/* Contact */}
              <div>
                <p className="font-display text-sm font-bold uppercase tracking-wider mb-5 text-accent-amber">Get in Touch</p>
                <ul className="space-y-4">
                  <li><WhatsAppContactLink className="flex items-center gap-3 text-sm opacity-70 hover:opacity-100 transition-opacity"><Phone className="w-4 h-4 shrink-0" />{CONTACT_PHONE_DISPLAY}</WhatsAppContactLink></li>
                  <li><a href={`mailto:${CONTACT_EMAIL}`} className="flex items-center gap-3 text-sm opacity-70 hover:opacity-100 transition-opacity"><Mail className="w-4 h-4 shrink-0" />{CONTACT_EMAIL}</a></li>
                  <li className="flex items-start gap-3 text-sm opacity-70">
                    <Compass className="w-4 h-4 shrink-0 mt-0.5 text-accent-amber" />
                    <span>
                      <span className="block font-medium opacity-90">Activity base</span>
                      {ACTIVITY_BASE.lines[0]}
                      <br />
                      {ACTIVITY_BASE.lines[1]}
                      <br />
                      {ACTIVITY_BASE.lines[2]}
                      <Link href="/contact" className="block mt-1.5 text-xs underline underline-offset-2 opacity-80 hover:opacity-100">
                        Corporate office &amp; meeting point
                      </Link>
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Curated internal links */}
            <div className="mb-2 border-t border-black/10 pb-8 pt-10">
              <p className="font-display text-sm font-bold uppercase tracking-wider text-center text-accent-amber mb-6">
                {SEO_FOOTER_HEADING}
              </p>
              <nav aria-label="Popular adventure searches" className="max-w-4xl mx-auto">
                <ul className="flex flex-wrap justify-center gap-x-4 gap-y-2.5 text-center">
                  {SEO_FOOTER_LINKS.map((link) => (
                    <li key={link.href + link.label}>
                      <Link
                        href={link.href}
                        className="text-xs sm:text-sm text-brand-green-light hover:text-brand-green transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            <div className="flex flex-col items-center justify-between gap-4 border-t border-black/10 pt-6 md:flex-row">
              <div className="text-center md:text-left">
                <p className="text-xs opacity-50">© {new Date().getFullYear()} {siteName}. All rights reserved.</p>
                <p className="mt-1 text-xs opacity-50">Managed by PT Sekar Prana Ventura</p>
                <p className="mt-1 text-xs opacity-50">
                  Also operating as{" "}
                  <a
                    href="https://baliactivitytours.com"
                    target="_blank"
                    rel="noopener"
                    className="underline underline-offset-2 hover:opacity-100"
                  >
                    Bali Activity Tours
                  </a>
                </p>
              </div>
              <p className="flex items-center gap-2.5">
                <span className="text-xs opacity-60">We accept</span>
                <CardBrandLogos logoClassName="h-7" />
              </p>
              <nav aria-label="Legal" className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs opacity-50">
                <Link href="/anti-scam" className="hover:opacity-100 transition-opacity underline underline-offset-4">Anti-Scam</Link>
                <Link href="/privacy-policy" className="hover:opacity-100 transition-opacity underline underline-offset-4">Privacy Policy</Link>
                <Link href="/refund-policy" className="hover:opacity-100 transition-opacity underline underline-offset-4">Refund Policy</Link>
                <Link href="/payment-policy" className="hover:opacity-100 transition-opacity underline underline-offset-4">Payment Policy</Link>
                <Link href="/cancellation-policy" className="hover:opacity-100 transition-opacity underline underline-offset-4">Booking Terms &amp; Cancellation</Link>
                <Link href="/about" className="hover:opacity-100 transition-opacity underline underline-offset-4">Our Team</Link>
                <span className="opacity-60">Kitchen: <a href="https://cookbalinese.com/" target="_blank" rel="noopener noreferrer" className="hover:opacity-100 transition-opacity underline underline-offset-4">Cook Balinese</a> · <a href="https://ubudfoodguide.com/" target="_blank" rel="noopener noreferrer" className="hover:opacity-100 transition-opacity underline underline-offset-4">Ubud Food Guide</a></span>
              </nav>
            </div>
          </div>
        </footer>
      </body>
    </html>
  )
}
