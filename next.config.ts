import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: '/tours',
        destination: '/experiences',
        permanent: true,
      },
      {
        source: '/tours/pejeng-cycling-tour',
        destination: '/tours/ubud-ricefield-cycling-tour',
        permanent: true,
      },
      {
        source: '/tours/bali-dirt-bike-adventure',
        destination: '/tours/bali-atv-adventure',
        permanent: true,
      },
      {
        source: '/tours/dirt-bike-tabanan-day-night',
        destination: '/tours/dirt-bike-kintamani-black-lava',
        permanent: true,
      },
      {
        source: '/tours/dirt-bike-tabanan-jungle-sunset-beach',
        destination: '/tours/dirt-bike-kintamani-black-lava',
        permanent: true,
      },
      {
        source: '/tours/jungle-hopper-bali-safari-and-marine-park',
        destination: '/tours/bali-safari-and-marine-park',
        permanent: true,
      },
      {
        source: '/tours/dragon-package-bali-safari-and-marine-park',
        destination: '/tours/bali-safari-and-marine-park',
        permanent: true,
      },
      {
        source: '/tours/leopard-package-bali-safari-and-marine-park',
        destination: '/tours/bali-safari-and-marine-park',
        permanent: true,
      },
      {
        source: '/tours/rhino-package-bali-safari-and-marine-park',
        destination: '/tours/bali-safari-and-marine-park',
        permanent: true,
      },
      {
        source: '/tours/elephant-back-safari-package-bali-safari-and-marine-park',
        destination: '/tours/bali-safari-and-marine-park',
        permanent: true,
      },
      {
        source: '/tours/night-safari-package-bali-safari-and-marine-park',
        destination: '/tours/bali-safari-and-marine-park',
        permanent: true,
      },
      {
        source: '/tours/jungle-buggies-complete-3-laps-tour',
        destination: '/tours/utv-buggy-bali-adventure',
        permanent: true,
      },
      {
        source: '/tours/lontar-weaving-class',
        destination: '/blog/ubud-workshop-classes-2026',
        permanent: true,
      },
      {
        source: '/tours/balinese-dance-class',
        destination: '/blog/ubud-workshop-classes-2026',
        permanent: true,
      },
      {
        source: '/tours/bamboo-carving-class',
        destination: '/blog/ubud-workshop-classes-2026',
        permanent: true,
      },
      {
        source: '/tours/balinese-offering-class',
        destination: '/blog/ubud-workshop-classes-2026',
        permanent: true,
      },
      {
        source: '/blog/mount-batur-jeep-vs-trekking',
        destination: '/blog/mount-batur-jeep-vs-sunrise-trek',
        permanent: true,
      },
    ]
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    qualities: [70, 75],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384, 480],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
  async headers() {
    return [
      {
        source: '/images/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
      {
        source: '/sitemap.xml',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=3600, s-maxage=3600',
          },
        ],
      },
      {
        source: '/llms.txt',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=86400, s-maxage=86400',
          },
          {
            key: 'Content-Type',
            value: 'text/plain; charset=utf-8',
          },
        ],
      },
      {
        source: '/llms-full.txt',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=86400, s-maxage=86400',
          },
          {
            key: 'Content-Type',
            value: 'text/plain; charset=utf-8',
          },
        ],
      },
      {
        source: '/.well-known/llms.txt',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=86400, s-maxage=86400',
          },
          {
            key: 'Content-Type',
            value: 'text/plain; charset=utf-8',
          },
        ],
      },
      {
        source: '/pricing.md',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=86400, s-maxage=86400',
          },
          {
            key: 'Content-Type',
            value: 'text/markdown; charset=utf-8',
          },
        ],
      },
      {
        source: '/:path*',
        headers: [
          {
            key: 'Link',
            value:
              '</sitemap.xml>; rel="sitemap"; type="application/xml", </llms.txt>; rel="alternate"; type="text/plain"; title="LLM summary", </llms-full.txt>; rel="alternate"; type="text/plain"; title="LLM full context", </pricing.md>; rel="alternate"; type="text/markdown"; title="Agent pricing"',
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(self)',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
          {
            key: 'Cross-Origin-Opener-Policy',
            value: 'same-origin',
          },
          {
            key: 'Content-Security-Policy',
            value:
              "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https:; style-src 'self' 'unsafe-inline' https:; img-src 'self' data: blob: https:; media-src 'self' https: blob:; font-src 'self' data: https:; connect-src 'self' https: wss:; frame-src 'self' https:; child-src 'self' https: blob:; worker-src 'self' blob:; frame-ancestors 'none';",
          },
        ],
      },
    ]
  },
}

export default nextConfig
