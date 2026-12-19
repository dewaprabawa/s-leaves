/**
 * Related blog guides per tour slug — strengthens internal linking / reduces orphans.
 */
export type TourRelatedGuide = {
  title: string
  href: string
  blurb: string
}

export const TOUR_RELATED_GUIDES: Record<string, TourRelatedGuide[]> = {
  'atv-premium-package-bali': [
    {
      title: 'Premium ATV adventure near Ubud',
      href: '/blog/premium-atv-adventure-bali-2026',
      blurb: 'Private car, cave tunnel, mud and river — what the premium day actually is.',
    },
    {
      title: 'Premium ATV adventure itinerary',
      href: '/blog/premium-atv-adventure-itinerary-ubud-2026',
      blurb: 'Hotel pickup, 1.5-hour ride, lunch, and home — or Ayung rafting after.',
    },
    {
      title: 'Is the premium ATV adventure worth it?',
      href: '/blog/premium-atv-adventure-worth-it-2026',
      blurb: '10% off singles + tandem + shuttle, and when to book singles instead.',
    },
    {
      title: 'ATV premium package Bali 2026',
      href: '/blog/atv-premium-package-bali-2026',
      blurb: 'The three packages, the 10% math, and what the private shuttle covers.',
    },
    {
      title: 'Group ATV package for 3, 4 or 5',
      href: '/blog/group-atv-package-ubud-2026',
      blurb: 'Who rides single, who rides tandem — families, couples with a friend, birthday groups.',
    },
    {
      title: 'Best Bali ATV price for groups',
      href: '/blog/best-bali-atv-price-for-groups-2026',
      blurb: 'Published totals for 3–5 singles, Premium packages, and HiAce Land & River 8–15.',
    },
    {
      title: 'ATV with a private transfer',
      href: '/blog/atv-package-private-transfer-bali-2026',
      blurb: 'From Seminyak, Canggu, Kuta or Ubud — drive times and what the private car means.',
    },
    {
      title: 'ATV + rafting premium (Land & River)',
      href: '/blog/atv-rafting-premium-package-2026',
      blurb: 'Single ATV + Ayung rafting for 2, 3 or 4, with your own car all day.',
    },
    {
      title: 'Family ATV package near Ubud',
      href: '/blog/family-atv-package-ubud-2026',
      blurb: 'Tandem so a child rides behind a parent, private shuttle for your family, one price.',
    },
    {
      title: 'ATV promo: the premium deal (10% off)',
      href: '/blog/atv-premium-promo-deal-ubud-2026',
      blurb: 'The full promo math — save IDR 225,000–500,000 per package, shuttle included.',
    },
    {
      title: 'Single vs tandem ATV',
      href: '/blog/tandem-atv-ubud-price',
      blurb: 'How tandem riding works and who should share a bike.',
    },
  ],
  'japanese-tour-guide-bali': [
    {
      title: '日本語ガイド料金',
      href: '/blog/japanese-guide-bali-price-2026',
      blurb: '2026年料金表：ガイドのみ95万 · ウブド車付き110万。',
    },
    {
      title: 'ガイド＋専用車',
      href: '/blog/japanese-guide-with-private-driver-bali-2026',
      blurb: 'ウブド合計 IDR 1,100,000 — 車と公認日本語ガイド。',
    },
    {
      title: 'ウブド1日の行程例',
      href: '/blog/japanese-licensed-guide-ubud-day-2026',
      blurb: '王宮・棚田・ティルタ・エンプルのサンプル行程。',
    },
    {
      title: '全言語の公認ガイド',
      href: '/tours/licensed-tour-guide-bali',
      blurb: '英語・日本語・フランス語の料金比較。',
    },
  ],
  'licensed-tour-guide-bali': [
    {
      title: 'Licensed tour guide in Bali 2026',
      href: '/blog/licensed-tour-guide-bali-2026',
      blurb: 'Prices per booking, what the KTPP licence means, and guide-only vs driver-guide.',
    },
    {
      title: '日本語ガイド専用ページ',
      href: '/tours/japanese-tour-guide-bali',
      blurb: 'ガイドのみ 950K · ウブド車付き 1.1M · カスタムツアー可。',
    },
    {
      title: 'Japanese-speaking guide',
      href: '/blog/japanese-speaking-guide-bali-2026',
      blurb: 'Guide only 950K · optional + driver 1.1M in Ubud — Japanese summary.',
    },
    {
      title: 'Japanese guide Bali price',
      href: '/blog/japanese-guide-bali-price-2026',
      blurb: '2026 rate card: 950K guide only, 1.1M with driver in Ubud.',
    },
    {
      title: 'Japanese guide + private driver',
      href: '/blog/japanese-guide-with-private-driver-bali-2026',
      blurb: 'IDR 1,100,000 Ubud day total — car and licensed Japanese guide.',
    },
    {
      title: 'Japanese guide Ubud day',
      href: '/blog/japanese-licensed-guide-ubud-day-2026',
      blurb: 'Sample palace, rice terraces, and Tirta Empul day in Japanese.',
    },
    {
      title: 'Tirta Empul with Japanese guide',
      href: '/blog/tirta-empul-with-japanese-guide-2026',
      blurb: 'Melukat fountain order and etiquette explained in Japanese.',
    },
    {
      title: 'French-speaking guide',
      href: '/blog/french-speaking-guide-bali-2026',
      blurb: 'Guide only 750K · optional + driver 850K in Ubud — French summary.',
    },
    {
      title: 'Is a tour guide worth it in Bali?',
      href: '/blog/is-a-tour-guide-worth-it-bali-2026',
      blurb: '8 ways a guide makes the holiday better — and when you do not need one.',
    },
    {
      title: 'Temples with a guide vs without',
      href: '/blog/bali-temples-with-a-guide-2026',
      blurb: 'Tirta Empul fountain order, temple courtyards, odalan ceremonies, etiquette.',
    },
    {
      title: 'Full day Ubud tour guide',
      href: '/blog/full-day-ubud-tour-guide-2026',
      blurb: 'Need a car too? Private car and driver, add this guide for the whole day.',
    },
  ],
  'atv-rafting-combo': [
    {
      title: 'Premium Land & River package',
      href: '/blog/atv-rafting-premium-package-2026',
      blurb: 'Single ATV + rafting for 2, 3 or 4 with a private shuttle — 10% off all in.',
    },
    {
      title: '2-day plan: jeep + ATV + rafting',
      href: '/blog/ubud-2-day-adventure-plan-jeep-atv-rafting-2026',
      blurb: 'Batur sunrise on day 1, this combo on day 2 — from 4M for 2.',
    },
    {
      title: 'Best price ATV, rafting, cycling & scooter',
      href: '/blog/best-price-atv-rafting-cycling-scooter-ubud-2026',
      blurb: 'Published 2026 rates for all four — then stack this flagship mix.',
    },
    {
      title: 'ATV + rafting Ubud 2026',
      href: '/blog/atv-rafting-combo-ubud-2026',
      blurb: 'Single ATV + rafting · from 1.25M · couple two singles 2.35M before mix.',
    },
    {
      title: 'ATV tandem + rafting (couple)',
      href: '/blog/atv-tandem-rafting-ubud-2026',
      blurb: '1.1M bike + two rafts 900K = 2.0M before 10% · 1.8M after.',
    },
    {
      title: 'ATV cost near Ubud (2026)',
      href: '/blog/how-much-does-atv-cost-bali-ubud-2026',
      blurb: 'Single & tandem IDR tiers before you add the river.',
    },
    {
      title: 'Ayung rafting Ubud price 2026',
      href: '/blog/rafting-ubud-price-2026',
      blurb: '500K · 450K for 2+ · lunch in · pickup 400K / 650K.',
    },
    {
      title: 'Harga rafting Ubud 2026',
      href: '/blog/harga-rafting-ubud-2026',
      blurb: 'Bahasa: 450K untuk 2+ · antar Ubud 400K / selatan 650K.',
    },
    {
      title: 'Rafting vs tubing vs ATV',
      href: '/blog/rafting-vs-tubing-vs-atv-near-ubud',
      blurb: 'Pick splash, float, or mud — then stack the day.',
    },
    {
      title: 'ATV + Wos tubing (gentler)',
      href: '/blog/atv-river-tubing-wos-river-bali',
      blurb: 'From 1.25M · 10% mix · pickup 400K · no tubing lunch.',
    },
    {
      title: 'ATV vs UTV buggy',
      href: '/blog/bali-atv-vs-utv-buggy-2026',
      blurb: 'Sedang sit-on vs Pemogan sit-in — not this combo.',
    },
    {
      title: 'Sedang ATV only',
      href: '/tours/bali-atv-adventure',
      blurb: 'Book the quad without the river.',
    },
    {
      title: 'Ayung rafting only',
      href: '/tours/whitewater-rafting',
      blurb: 'Class II–III without the morning mud.',
    },
  ],
  'bali-atv-adventure': [
    {
      title: 'ATV vs dirt bike',
      href: '/blog/bali-atv-vs-dirt-bike-2026',
      blurb: 'Sedang quad 750K vs Kintamani enduro 1.85M — different machines.',
    },
    {
      title: 'ATV premium package for 3–5 guests',
      href: '/blog/atv-premium-package-bali-2026',
      blurb: 'Singles + 1 tandem + a private shuttle for your group — 10% off booking separately.',
    },
    {
      title: 'Best ATV package: how to choose',
      href: '/blog/best-atv-bali-ubud-2026',
      blurb: 'Match group size, shuttle, and terrain — not a slogan.',
    },
    {
      title: 'Fun ATV Bali vs All New',
      href: '/blog/fun-atv-bali-vs-all-new-bali-adventure-2026',
      blurb: 'Sukawati brand vs Sedang mud arena — published prices side by side.',
    },
    {
      title: 'ATV cave tunnel in Bali',
      href: '/blog/atv-cave-tunnel-bali-2026',
      blurb: 'Ride out through our own cave tunnel — inside a full jungle, river and mud course.',
    },
    {
      title: 'Bali ATV prices explained',
      href: '/blog/bali-atv-price-no-hidden-fees-2026',
      blurb: 'Publish vs street price, what drives cost, and how to compare without upsells.',
    },
    {
      title: 'Best ATV for small groups',
      href: '/blog/best-atv-bali-small-groups-2026',
      blurb: 'No big queues: maintained bikes, track variety, flexible starts, one price.',
    },
    {
      title: 'Bali ATV ride locations',
      href: '/blog/bali-atv-ride-locations-2026',
      blurb: 'Payangan, Sedang, Tabanan — which is closest to your hotel.',
    },
    {
      title: 'ATV from Seminyak, Canggu & Kuta',
      href: '/blog/atv-rafting-from-seminyak-canggu-kuta-2026',
      blurb: 'South-coast shuttle 650K once · Ubud 400K · totals for 1 rider, tandem, couple.',
    },
    {
      title: 'Bali ATV with kids (ages 6+)',
      href: '/blog/bali-atv-rafting-jeep-with-kids-2026',
      blurb: 'Child single 700K or tandem with a parent.',
    },
    {
      title: 'Muddy quad bike Ubud',
      href: '/blog/ubud-muddy-quad-bike-atv-2026',
      blurb: 'Jungle puddles, river crossings, arena boots — photos from the Sedang track.',
    },
    {
      title: 'Good price ATV / quad bike',
      href: '/blog/good-price-atv-quad-bike-ubud-2026',
      blurb: 'Published 750K / 725K / 700K with lunch — not a 235K sticker.',
    },
    {
      title: 'Best price ATV, rafting, cycling & scooter',
      href: '/blog/best-price-atv-rafting-cycling-scooter-ubud-2026',
      blurb: 'Published ATV 750/725/700K next to rafting, cycling, and scooter promo.',
    },
    {
      title: "What's new in Bali 2026",
      href: '/blog/whats-new-in-bali-ubud-2026',
      blurb: 'Bookable Ubud changes — ATV + rafting, ATV from 750K, unique days.',
    },
    {
      title: 'ATV + rafting combo (flagship)',
      href: '/blog/atv-rafting-combo-ubud-2026',
      blurb: 'Mud then Ayung Class II–III from 1.25M · 10% mix.',
    },
    {
      title: 'ATV tandem + rafting (couple)',
      href: '/blog/atv-tandem-rafting-ubud-2026',
      blurb: 'Share one bike then paddle · 2.0M before mix.',
    },
    {
      title: 'Things to do near Ubud 2026',
      href: '/blog/things-to-do-near-ubud-2026',
      blurb: 'ATV next to rafting, cooking, and jeep prices.',
    },
    {
      title: 'Ubud quad biking price 2026',
      href: '/blog/ubud-quad-biking-price-2026',
      blurb: 'Price, reviews, waterfall, and Gorilla Cave — honest answers.',
    },
    {
      title: 'ATV cost near Ubud (2026)',
      href: '/blog/how-much-does-atv-cost-bali-ubud-2026',
      blurb: 'Single & tandem IDR tiers, inclusions, and pickup fees.',
    },
    {
      title: 'Single vs tandem ATV price',
      href: '/blog/tandem-atv-ubud-price',
      blurb: 'Who should share one bike — 750K single vs 1.1M tandem.',
    },
    {
      title: 'All New Bali Adventure arena guide',
      href: '/blog/bali-atv-all-new-bali-adventure-location-guide',
      blurb: 'Self-meet directions to the Sedang activity base.',
    },
    {
      title: 'ATV + Wos River tubing combo',
      href: '/blog/atv-river-tubing-wos-river-bali',
      blurb: 'How the land-then-water day works.',
    },
    {
      title: 'Private ATV vs mass-market quads',
      href: '/blog/private-atv-vs-mass-market-ubud',
      blurb: 'What “private / small-group” actually means near Ubud.',
    },
    {
      title: 'Jungle mud vs cave/tunnel tracks',
      href: '/blog/ubud-atv-track-types-mud-jungle-vs-cave-tunnel',
      blurb: 'Why we are not the Kuber tunnel or Dragon Cave routes.',
    },
    {
      title: 'All New Bali Adventure vs Kuber',
      href: '/blog/bali-atv-vs-kuber-cave-2026',
      blurb: 'Sedang mud from 750K — we do not sell the Payangan cave.',
    },
    {
      title: 'Scooter tour vs ATV',
      href: '/blog/bali-scooter-tour-vs-atv-2026',
      blurb: 'Public-road day from 450K versus this jungle-mud morning.',
    },
    {
      title: 'ATV vs UTV buggy',
      href: '/blog/bali-atv-vs-utv-buggy-2026',
      blurb: 'Sedang sit-on quad from 750K versus Pemogan sit-in hour promo from 850K.',
    },
    {
      title: 'Which Bali wheels',
      href: '/blog/which-bali-wheels-2026',
      blurb: 'ATV next to scooter, UTV, dirt bike, and jeep.',
    },
    {
      title: 'Swing Heaven (same Abiansemal district)',
      href: '/tours/swing-heaven-bali',
      blurb: 'Bongkasa jungle swing after the Sedang mud track.',
    },
    {
      title: 'Private Mount Batur jeep',
      href: '/tours/batur-sunrise-jeep-tour',
      blurb: 'Pre-dawn 4×4, breakfast included, island-wide pickup — not the summit hike.',
    },
  ],
  'whitewater-rafting': [
    {
      title: 'Rafting in rainy season (Oct–Dec)',
      href: '/blog/bali-rafting-rainy-season-oct-dec-2026',
      blurb: 'Fuller Ayung water, morning slots, 450K each for 2+.',
    },
    {
      title: 'Rafting from Seminyak, Canggu & Kuta',
      href: '/blog/atv-rafting-from-seminyak-canggu-kuta-2026',
      blurb: 'Flat 400K pickup per booking — drive times and real totals.',
    },
    {
      title: 'Rafting with kids (typically 7+)',
      href: '/blog/bali-atv-rafting-jeep-with-kids-2026',
      blurb: 'Child price 450K, Class II–III, helmet and life jacket.',
    },
    {
      title: 'Hotel pickup checker',
      href: '/planners/hotel-pickup-checker',
      blurb: 'Rafting pickup is IDR 400K or self-meet — not free Ubud cycling pickup.',
    },
    {
      title: 'Best price ATV, rafting, cycling & scooter',
      href: '/blog/best-price-atv-rafting-cycling-scooter-ubud-2026',
      blurb: 'Published rafting 500K / 450K for 2+ next to ATV, cycling, and scooter.',
    },
    {
      title: 'ATV + rafting combo (flagship)',
      href: '/blog/atv-rafting-combo-ubud-2026',
      blurb: 'Sedang mud then this river from 1.25M · 10% mix.',
    },
    {
      title: 'ATV tandem + rafting (couple)',
      href: '/blog/atv-tandem-rafting-ubud-2026',
      blurb: '1.1M bike + two rafts · 2.0M before 10%.',
    },
    {
      title: 'Ayung rafting Ubud price 2026',
      href: '/blog/rafting-ubud-price-2026',
      blurb: '500K · 450K for 2+ · lunch in · pickup 400K / 650K.',
    },
    {
      title: 'Things to do near Ubud 2026',
      href: '/blog/things-to-do-near-ubud-2026',
      blurb: 'Compare rafting with tubing and ATV in one table.',
    },
    {
      title: 'Whitewater rafting near Ubud guide',
      href: '/blog/bali-whitewater-rafting-near-ubud-guide',
      blurb: 'Class II–III route, who it suits, and what’s included.',
    },
    {
      title: 'Rafting vs tubing vs ATV',
      href: '/blog/rafting-vs-tubing-vs-atv-near-ubud',
      blurb: 'Pick intensity and budget with a clear side-by-side.',
    },
    {
      title: 'Adventure package prices 2026',
      href: '/blog/bali-adventure-packages-prices-2026',
      blurb: 'IDR tables for rafting, ATV, and tubing.',
    },
    {
      title: 'Private Mount Batur jeep',
      href: '/tours/batur-sunrise-jeep-tour',
      blurb: 'Pre-dawn 4×4 with island-wide pickup — not the summit hike.',
    },
  ],
  'canyon-tubing': [
    {
      title: 'Wos River tubing price 2026',
      href: '/blog/wos-river-tubing-price-2026',
      blurb: '500K · 450K for 2+ · lunch not included.',
    },
    {
      title: 'Things to do near Ubud 2026',
      href: '/blog/things-to-do-near-ubud-2026',
      blurb: 'Tubing price next to ATV and rafting.',
    },
    {
      title: 'Canyon tubing near Ubud',
      href: '/blog/bali-canyon-tubing-guide-ubud',
      blurb: 'Wos River float — gentler than rafting.',
    },
    {
      title: 'ATV + tubing combo',
      href: '/blog/atv-river-tubing-wos-river-bali',
      blurb: 'From 1.25M · 10% mix · pickup 400K · no tubing lunch.',
    },
    {
      title: 'Rafting vs tubing vs ATV',
      href: '/blog/rafting-vs-tubing-vs-atv-near-ubud',
      blurb: 'Compare splash vs mud in one page.',
    },
    {
      title: 'Private Mount Batur jeep',
      href: '/tours/batur-sunrise-jeep-tour',
      blurb: 'Land-day 4×4 if you want sunrise without the river.',
    },
  ],
  'aloha-ubud-swing': [
    {
      title: 'Aloha Ubud Swing price 2026',
      href: '/blog/aloha-ubud-swing-price-2026',
      blurb: 'Active 450K · Entrance 50K · dress & photographer add-ons.',
    },
    {
      title: 'Tegallalang location guide',
      href: '/blog/aloha-ubud-swing-tegallalang-guide-2026',
      blurb: 'Jl. Raya Tegallalang pin, hours, required shuttle.',
    },
    {
      title: 'Aloha vs Swing Heaven',
      href: '/blog/aloha-ubud-swing-vs-swing-heaven-2026',
      blurb: 'Tegallalang 400K vs Bongkasa from 530K.',
    },
    {
      title: 'Swing Heaven Bongkasa',
      href: '/tours/swing-heaven-bali',
      blurb: 'Ayung jungle park — 14 spots from IDR 530,000.',
    },
  ],
  'swing-heaven-bali': [
    {
      title: 'Swing Heaven Bali near Ubud',
      href: '/blog/swing-heaven-bali-ubud-guide',
      blurb: 'IDR 530K / 630K with lunch, spots, pickup, weather voucher.',
    },
    {
      title: 'What is a Bali jungle swing?',
      href: '/blog/what-is-bali-jungle-swing-2026',
      blurb: 'How the harnessed photo park works — not a free terrace walk.',
    },
    {
      title: 'Why spend on a Bali swing?',
      href: '/blog/why-spend-on-bali-swing-2026',
      blurb: 'Real couple totals and when IDR 530K is worth it.',
    },
    {
      title: 'Bali swing Instagram moments',
      href: '/blog/bali-swing-instagram-moments-2026',
      blurb: 'Nests, Stairs, Titanic, Reels order — shoot for social.',
    },
    {
      title: 'Couples & honeymoon photos',
      href: '/blog/bali-swing-couples-honeymoon-photos-2026',
      blurb: 'Tandem, romantic bed, dress circuit for two.',
    },
    {
      title: 'Aloha Ubud Swing (Tegallalang)',
      href: '/tours/aloha-ubud-swing',
      blurb: 'Tegallalang Active Package IDR 450,000 — different park.',
    },
    {
      title: 'Swing Heaven vs Tegallalang',
      href: '/blog/swing-heaven-vs-tegallalang-bali-swing',
      blurb: 'Jungle Ayung park vs the rice-terrace swing strip.',
    },
    {
      title: 'Bongkasa location & pickup',
      href: '/blog/swing-heaven-bongkasa-location',
      blurb: 'Jl. Tangga Yuda pin, Grab vs IDR 400K hotel collect.',
    },
    {
      title: 'Is the Bali Swing worth it?',
      href: '/blog/is-bali-swing-worth-it',
      blurb: 'When the jungle-swing photo is worth IDR 530K.',
    },
    {
      title: 'Flying dress hire',
      href: '/blog/flying-dress-hire-bali-swing',
      blurb: 'Optional IDR 300K wardrobe — photos on your phone.',
    },
    {
      title: 'Swing with lunch',
      href: '/blog/bali-swing-with-lunch-ubud',
      blurb: 'IDR 630K package vs the 530K ticket.',
    },
    {
      title: 'Swing Heaven + Tumang cooking',
      href: '/blog/swing-heaven-cooking-class-ubud',
      blurb: 'Morning Bongkasa swing, afternoon village kitchen — 980K from-price.',
    },
    {
      title: 'Private Mount Batur jeep',
      href: '/tours/batur-sunrise-jeep-tour',
      blurb: 'Jungle-swing photos by day, private Batur sunrise the next morning.',
    },
  ],
  'ubud-ricefield-cycling-tour': [
    {
      title: 'Best price ATV, rafting, cycling & scooter',
      href: '/blog/best-price-atv-rafting-cycling-scooter-ubud-2026',
      blurb: 'Published cycling promo 550K (was 650K) with free Ubud pickup next to ATV, rafting, and scooter.',
    },
    {
      title: 'Things to do near Ubud 2026',
      href: '/blog/things-to-do-near-ubud-2026',
      blurb: 'Cycling next to cooking, ATV, and day tours.',
    },
    {
      title: 'Is an Ubud cycling tour worth it?',
      href: '/blog/is-ubud-cycling-tour-worth-it',
      blurb: 'Honest pros/cons of Pejeng ricefield cycling.',
    },
    {
      title: 'Pejeng vs Tegallalang cycling',
      href: '/blog/pejeng-rice-terrace-cycling-vs-tegallalang',
      blurb: 'Quiet village paths vs crowded photo stops.',
    },
    {
      title: 'Cycling + cooking class itinerary',
      href: '/blog/cycling-cooking-class-ubud-full-day-itinerary',
      blurb: 'Full culture day with Tumang afternoon class.',
    },
    {
      title: 'Swing Heaven + cooking (photo day)',
      href: '/blog/swing-heaven-cooking-class-ubud',
      blurb: 'If you want jungle-swing photos instead of paddies.',
    },
    {
      title: 'Private Tirta Empul / Beji',
      href: '/tours/tirta-empu-purification',
      blurb: 'Holy-spring morning, then keep the afternoon kitchen.',
    },
    {
      title: 'Ubud hotel pickup explained',
      href: '/blog/ubud-hotel-pickup-bali-adventures-explained',
      blurb: 'When free Ubud pickup applies.',
    },
    {
      title: 'E-bike vs pedal bike',
      href: '/blog/ebike-vs-pedal-ubud-cycling-tour',
      blurb: 'This ride is a standard pedal bike on flat Pejeng lanes.',
    },
    {
      title: 'What to wear on the ride',
      href: '/blog/what-to-wear-ubud-ricefield-cycling',
      blurb: 'Closed shoes, sun kit, and the 2-hour afternoon clock.',
    },
    {
      title: 'Family cycling in Pejeng',
      href: '/blog/ubud-cycling-tour-for-families',
      blurb: 'Kids who already ride, lunch included, insurance 6–65.',
    },
    {
      title: 'Private Mount Batur jeep',
      href: '/tours/batur-sunrise-jeep-tour',
      blurb: 'Pair a village pedal morning with a private sunrise 4×4.',
    },
  ],
  'balinese-cooking-class': [
    {
      title: 'Things to do near Ubud 2026',
      href: '/blog/things-to-do-near-ubud-2026',
      blurb: 'Cooking next to cycling, jeep, and day-tour prices.',
    },
    {
      title: 'Cooking class Ubud price 2026 — worth it?',
      href: '/blog/cooking-class-ubud-price-2026-worth-it',
      blurb: 'IDR 450K promo, pickup, duration, and an honest verdict.',
    },
    {
      title: 'Vegetarian / vegan Tumang menu',
      href: '/blog/vegetarian-vegan-cooking-class-ubud',
      blurb: 'Full plant-based menu if you request it at booking.',
    },
    {
      title: 'Morning vs afternoon class',
      href: '/blog/morning-vs-afternoon-ubud-cooking-class',
      blurb: 'Market tour AM vs kitchen PM — same promo IDR.',
    },
    {
      title: 'Cycling + Tumang cooking itinerary',
      href: '/blog/cycling-cooking-class-ubud-full-day-itinerary',
      blurb: 'Morning paddies, afternoon kitchen.',
    },
    {
      title: 'Swing Heaven + cooking itinerary',
      href: '/blog/swing-heaven-cooking-class-ubud',
      blurb: 'Morning Bongkasa jungle swing, afternoon Tumang kitchen.',
    },
    {
      title: 'Private Tirta Empul / Beji',
      href: '/tours/tirta-empu-purification',
      blurb: 'Holy-spring morning with shuttle, then this kitchen.',
    },
    {
      title: 'Inside a Balinese cooking class',
      href: '/blog/inside-balinese-cooking-class-pejeng',
      blurb: 'What the day feels like with a village chef.',
    },
    {
      title: 'Ubud hotel pickup explained',
      href: '/blog/ubud-hotel-pickup-bali-adventures-explained',
      blurb: 'Free Ubud pickup on Tumang cooking — when a surcharge applies.',
    },
    {
      title: 'Private Mount Batur jeep',
      href: '/tours/batur-sunrise-jeep-tour',
      blurb: 'Pair a cooking afternoon with a private sunrise 4×4.',
    },
    {
      title: 'Base Genep spice paste guide',
      href: '/blog/what-is-base-genep-balinese-spice-paste-guide',
      blurb: 'The bumbu foundation you’ll grind in class.',
    },
    {
      title: '5 essential Balinese spices',
      href: '/blog/5-essential-balinese-spices',
      blurb: 'Flavor building blocks before you book.',
    },
    {
      title: 'What is lawar?',
      href: '/blog/what-is-lawar-balinese-dish',
      blurb: 'Ceremonial salad vs the guest-friendly plate you cook.',
    },
    {
      title: 'How a Balinese kitchen works',
      href: '/blog/how-traditional-balinese-kitchens-work',
      blurb: 'Paon layout, mortar, and why you get your own station.',
    },
    {
      title: 'Why we pound spices by hand',
      href: '/blog/pound-spices-by-hand-not-blender',
      blurb: 'Mortar vs blender — when heat ruins Base Genep.',
    },
  ],
  'tirta-empu-purification': [
    {
      title: 'Group Tirta Empul purification',
      href: '/tours/group-tirta-empul-purification',
      blurb: '4–10 guests · 10–12% off the published 780K rate · one WhatsApp booking.',
    },
    {
      title: 'Best price Tirta Empul tour 2026',
      href: '/blog/best-price-tirta-empul-tour-2026',
      blurb: 'Published 780K spiritual package · pickup from every Bali zone as an extra.',
    },
    {
      title: 'Tirta Empul price calculator',
      href: '/planners/tirta-empul-price-calculator',
      blurb: 'Guests × 780K plus Ubud 400K / south 650K / self-meet free.',
    },
    {
      title: 'Tirta Empu melukat near Ubud',
      href: '/blog/tirta-empu-melukat-ubud-guide',
      blurb: 'Exclusive Tirta Empul spiritual melukat — IDR 780K · ticket, sarong, offering, licensed guide, locker.',
    },
    {
      title: 'Bali temple dress code',
      href: '/blog/bali-temple-dress-code',
      blurb: 'Sarong, sash, and pool etiquette before you enter.',
    },
    {
      title: 'Ubud hotel pickup explained',
      href: '/blog/ubud-hotel-pickup-bali-adventures-explained',
      blurb: 'Optional Tirta Empul shuttle vs free self-meet — same zones as ATV.',
    },
    {
      title: 'Griya Beji vs Tirta Empul',
      href: '/blog/griya-beji-vs-tirta-empul-melukat',
      blurb: 'Waterfall park in Punggul vs Tirta Empul spiritual melukat at 780K.',
    },
    {
      title: 'Tumang cooking class (afternoon)',
      href: '/tours/balinese-cooking-class',
      blurb: 'Kitchen meal after the temple morning — lunch is not on this ticket.',
    },
    {
      title: 'Pejeng ricefield cycling',
      href: '/tours/ubud-ricefield-cycling-tour',
      blurb: 'Quiet Subak ride if you want paddies instead of a second temple.',
    },
  ],
  'group-tirta-empul-purification': [
    {
      title: 'Standard Tirta Empul melukat (1–3)',
      href: '/tours/tirta-empu-purification',
      blurb: 'Solo and small groups at IDR 780,000 per person — same ritual, no group minimum.',
    },
    {
      title: 'Best price Tirta Empul tour 2026',
      href: '/blog/best-price-tirta-empul-tour-2026',
      blurb: 'How the published 780K rate is built — ticket, sarong, offering, guide, locker.',
    },
    {
      title: 'Tirta Empul price calculator',
      href: '/planners/tirta-empul-price-calculator',
      blurb: 'Guests × rate plus Ubud 400K / south 650K / self-meet free.',
    },
    {
      title: 'Bali temple dress code',
      href: '/blog/bali-temple-dress-code',
      blurb: 'Sarong, sash, and pool etiquette before your group enters.',
    },
    {
      title: 'Griya Beji vs Tirta Empul',
      href: '/blog/griya-beji-vs-tirta-empul-melukat',
      blurb: 'Waterfall park in Punggul vs Tirta Empul spiritual melukat.',
    },
    {
      title: 'Tumang cooking class (afternoon)',
      href: '/tours/balinese-cooking-class',
      blurb: 'Kitchen meal after the temple morning — lunch is not on this ticket.',
    },
  ],
  'griya-beji-waterfall': [
    {
      title: 'Hotel pickup checker',
      href: '/planners/hotel-pickup-checker',
      blurb: 'Griya Beji pickup is IDR 400K or self-meet — not free Ubud cycling pickup.',
    },
    {
      title: 'Griya Beji Waterfall near Ubud',
      href: '/blog/griya-beji-waterfall-ubud-guide',
      blurb: 'Melukat 300K, palm 1M, healing 1.5M — Punggul prices and pickup.',
    },
    {
      title: 'Griya Beji vs Tirta Empul',
      href: '/blog/griya-beji-vs-tirta-empul-melukat',
      blurb: 'Different springs, different tickets — do not mix the names.',
    },
    {
      title: 'Palm reading at Griya Beji',
      href: '/blog/palm-reading-bali-griya-beji',
      blurb: 'IDR 1,000,000 · hands + birth date · book ahead.',
    },
    {
      title: 'Mental healing at Griya Beji',
      href: '/blog/mental-healing-bali-griya-beji',
      blurb: 'IDR 1,500,000 · guided relaxation, not a clinic.',
    },
    {
      title: 'Ubud hotel pickup explained',
      href: '/blog/ubud-hotel-pickup-bali-adventures-explained',
      blurb: 'IDR 400K hotel collect or self-meet in Punggul.',
    },
    {
      title: 'Long driver day + kitchen',
      href: '/blog/long-private-driver-day-ubud-2026',
      blurb: 'Morning waterfall, afternoon Tumang — pickup rules stay separate.',
    },
    {
      title: 'Private Bali itinerary',
      href: '/tours/bali-private-itinerary',
      blurb: 'Family or girls week — consultation only on WhatsApp.',
    },
  ],
  'luwak-coffee-plantation': [
    {
      title: 'Licensed guide only (shuttle optional)',
      href: '/blog/licensed-tour-guide-bali-2026',
      blurb: 'Guide only from 600K · optional JP/FR + driver 850K in Ubud · +150K/hour.',
    },
    {
      title: 'Umah Kuno Luwak price 2026',
      href: '/blog/luwak-coffee-plantation-umah-kuno-price-2026',
      blurb: '850K solo, 550K each for 4+ · transport not included.',
    },
    {
      title: 'How to spot ethical luwak coffee',
      href: '/blog/how-to-spot-ethical-luwak-coffee-in-bali',
      blurb: 'Questions to ask before tasting.',
    },
    {
      title: 'Ethical luwak sourcing',
      href: '/blog/luwak-coffee-ethical-sourcing',
      blurb: 'What “ethical” should mean in practice.',
    },
    {
      title: 'Things to do near Ubud 2026',
      href: '/blog/things-to-do-near-ubud-2026',
      blurb: 'See coffee next to cooking, cycling, and day tours.',
    },
  ],
  'full-day-ubud-tour': [
    {
      title: 'Temples + terraces + one activity',
      href: '/blog/ubud-temples-terraces-plus-one-activity-2026',
      blurb: 'Batur jeep, ATV, or rafting in the morning, then Tegalalang, Tirta Empul, or Poh Gading.',
    },
    {
      title: 'Licensed guide only (shuttle optional)',
      href: '/blog/licensed-tour-guide-bali-2026',
      blurb: 'Guide only from 600K · optional JP/FR + driver 850K in Ubud · +150K/hour.',
    },
    {
      title: 'Motorbike trip vs private driver',
      href: '/blog/bali-motorbike-tour-vs-private-driver-2026',
      blurb: 'Scooter promo from IDR 450K vs this car at 350–600K per person.',
    },
    {
      title: 'Motorbike tour price 2026',
      href: '/blog/bali-motorbike-tour-price-2026',
      blurb: 'Promo table plus the IDR 650K Canggu / Jimbaran / Nusa Dua shuttle.',
    },
    {
      title: 'Full day Ubud tour guide 2026',
      href: '/blog/full-day-ubud-tour-guide-2026',
      blurb: '600K solo, 350K each for 4+ — what’s included vs paid on site.',
    },
    {
      title: 'Perfect one-day Ubud itinerary',
      href: '/blog/perfect-one-day-ubud-itinerary',
      blurb: 'Palace, market, and rice terraces pacing.',
    },
    {
      title: 'Ubud travel guide 2026',
      href: '/blog/ubud-travel-guide-escape-crowds-2026',
      blurb: 'How to skip the worst crowds.',
    },
    {
      title: 'Bali temple dress code',
      href: '/blog/bali-temple-dress-code',
      blurb: 'Sarong rules before temple stops.',
    },
  ],
  'batur-sunrise-jeep-tour': [
    {
      title: 'Christmas & New Year jeep',
      href: '/blog/mount-batur-jeep-new-year-sunrise-2026',
      blurb: 'Sunset on 31 Dec, sunrise on 2 Jan — holiday dates fill first.',
    },
    {
      title: 'Jeep + natural hot spring',
      href: '/blog/mount-batur-sunrise-jeep-hot-spring-2026',
      blurb: 'Batur +150K or Toya Devasya +300K pp, ticket included.',
    },
    {
      title: 'Batur jeep reviews: what to check',
      href: '/blog/mount-batur-jeep-tour-reviews-2026',
      blurb: 'What travelers praise and what goes wrong.',
    },
    {
      title: "What's included (vs cheap listings)",
      href: '/blog/mount-batur-jeep-tour-whats-included-2026',
      blurb: 'Pickup, breakfast, entrance — the all-in checklist.',
    },
    {
      title: '2-day plan: jeep + ATV + rafting',
      href: '/blog/ubud-2-day-adventure-plan-jeep-atv-rafting-2026',
      blurb: 'Jeep sunrise on day 1, ATV and rafting on day 2.',
    },
    {
      title: 'Things to do near Ubud 2026',
      href: '/blog/things-to-do-near-ubud-2026',
      blurb: 'Jeep next to cooking, cycling, and ATV in one table.',
    },
    {
      title: 'Private Mount Batur jeep price guide (2026)',
      href: '/blog/mount-batur-sunrise-jeep-tour-price-guide-2026',
      blurb: 'Private · min 2 guests · pair and group IDR tiers plus pickup — meal included.',
    },
    {
      title: 'Jeep vs sunrise trek',
      href: '/blog/mount-batur-jeep-vs-sunrise-trek',
      blurb: 'Crater-rim 4×4 vs the 2-hour summit walk — breakfast included on the jeep.',
    },
    {
      title: 'Kintamani scooter vs jeep',
      href: '/blog/kintamani-scooter-vs-batur-jeep-2026',
      blurb: 'Public-road scooter 600K is not this private 4×4 sunrise.',
    },
    {
      title: 'Pickup times from Canggu, Seminyak & Ubud',
      href: '/blog/mount-batur-jeep-pickup-times-canggu-ubud-2026',
      blurb: 'Island-wide 02:00–03:00 clock — south Bali earliest.',
    },
    {
      title: 'Private Mount Batur jeep guide 2026',
      href: '/blog/mount-batur-sunrise-jeep-tour-guide-2026',
      blurb: 'Hour-by-hour itinerary and what to bring — sit-down meal included.',
    },
    {
      title: 'Ubud hotel pickup explained',
      href: '/blog/ubud-hotel-pickup-bali-adventures-explained',
      blurb: 'How early-morning pickup timing works by area.',
    },
    {
      title: 'Sunrise vs sunset jeep',
      href: '/blog/mount-batur-jeep-sunrise-vs-sunset',
      blurb: 'Same private IDR — 02:00 dawn or a 14:30–15:30 sunset.',
    },
    {
      title: 'Sit-in jeep vs tracking jeep',
      href: '/blog/mount-batur-sit-in-jeep-vs-tracking',
      blurb: 'Stay seated or add a guided walk — still not the summit.',
    },
    {
      title: 'Private Kintamani Day itinerary',
      href: '/blog/private-kintamani-day-jeep-itinerary',
      blurb: 'Promo 1.3M: jeep, hot spring ticket, breakfast, coffee, terrace.',
    },
  ],
  'bali-private-itinerary': [
    {
      title: '6-day Bali girls trip itinerary',
      href: '/blog/bali-6-day-girls-trip-itinerary-2026',
      blurb: 'Seminyak + Swing Heaven + Uluwatu + Kintamani — consultation only on WhatsApp.',
    },
    {
      title: 'Family private itinerary',
      href: '/blog/bali-family-private-itinerary-2026',
      blurb: 'Slow days, cooking, cycling, no-hike jeep — consult on WhatsApp.',
    },
    {
      title: 'What we book vs you book',
      href: '/blog/bali-private-itinerary-what-we-book-vs-you-book',
      blurb: 'Driver, swing, jeep on our invoice. Clubs and spa on yours.',
    },
    {
      title: 'What to skip on a 6-day trip',
      href: '/blog/what-to-skip-on-a-6-day-bali-itinerary',
      blurb: 'No Penida, no Lovina, no extra temples or mall days.',
    },
    {
      title: 'Long private driver day',
      href: '/blog/long-private-driver-day-ubud-2026',
      blurb: 'One 10–14h car from IDR 600K plus cycling+cooking, swing+cooking, or Griya.',
    },
    {
      title: 'Swing Heaven Ubud guide',
      href: '/blog/swing-heaven-bali-ubud-guide',
      blurb: 'Bongkasa photo day from IDR 530,000 — not Tegallalang.',
    },
    {
      title: 'Private Mount Batur jeep',
      href: '/tours/batur-sunrise-jeep-tour',
      blurb: 'Crater-rim sunrise, breakfast included — not the summit hike.',
    },
    {
      title: 'Airport transfer DPS → Ubud',
      href: '/transfers',
      blurb: 'From IDR 700,000 per MPV. HiAce airport run quoted.',
    },
  ],
  canyoning: [
    { title: 'Canyoning vs tubing vs buggies', href: '/blog/bali-canyoning-vs-tubing-vs-buggies', blurb: 'Ropes vs sit-on-tube vs sit-in UTV.' },
    { title: 'Wos River canyon tubing', href: '/tours/canyon-tubing', blurb: 'Easy float at IDR 500K — not a gorge descent.' },
    { title: 'UTV at Bali Buggy Adventures', href: '/tours/utv-buggy-bali-adventure', blurb: 'Land sit-in UTV if you want engines, not ropes.' },
  ],
  'utv-buggy-bali-adventure': [
    { title: 'ATV vs UTV buggy', href: '/blog/bali-atv-vs-utv-buggy-2026', blurb: 'Sit-on Sedang quad vs this sit-in Pemogan hour.' },
    { title: 'Which Bali wheels', href: '/blog/which-bali-wheels-2026', blurb: 'UTV is the 1-hour Pemogan row — not Sedang ATV.' },
    { title: 'Canyoning vs tubing vs buggies', href: '/blog/bali-canyoning-vs-tubing-vs-buggies', blurb: 'UTV is a 1-hour sit-in buggy — not Sedang ATV.' },
    { title: 'Sedang ATV', href: '/tours/bali-atv-adventure', blurb: 'Quad-bike jungle mud from IDR 750K — a different machine.' },
  ],
  'dirt-bike-kintamani-black-lava': [
    { title: 'All BMDB packages', href: '/blog/bali-dirt-bike-packages-2026', blurb: 'Forest, Agung, savana, sunrise, 2–3 day, course.' },
    { title: 'Dirt bike price 2026', href: '/blog/kintamani-dirt-bike-price-2026', blurb: 'KLX 1.85M to KTM 3.6M — shuttle and solo math.' },
    { title: 'ATV vs dirt bike', href: '/blog/bali-atv-vs-dirt-bike-2026', blurb: 'Sedang quad 750K vs Kintamani enduro 1.85M.' },
    { title: 'Beginner dirt bike', href: '/blog/beginner-dirt-bike-bali-kintamani-2026', blurb: 'First dirt day on the 150cc — clutch basics required.' },
    { title: 'Riding in rainy season', href: '/blog/kintamani-dirt-bike-rainy-season-2026', blurb: 'Wet lava grips better — Oct–Dec tips and prices.' },
    { title: 'Dirt bike vs Batur jeep', href: '/blog/kintamani-dirt-bike-vs-batur-jeep', blurb: 'You ride vs you sit at a crater-rim viewpoint.' },
    { title: 'Motorbike vs dirt bike', href: '/blog/bali-motorbike-tour-vs-dirt-bike-2026', blurb: 'Public-road scooter from 450K is not this lava enduro.' },
    { title: '2-day dirt bike', href: '/tours/dirt-bike-bali-2-days', blurb: 'Overnight enduro from IDR 4M with hotel night.' },
    { title: 'Riding course', href: '/tours/dirt-bike-riding-course', blurb: 'Learn clutch first from IDR 1.5M.' },
  ],
  'dirt-bike-kintamani-forest': [
    { title: 'All BMDB packages', href: '/blog/bali-dirt-bike-packages-2026', blurb: 'Same host — pick forest vs lava vs Agung.' },
    { title: 'Black lava day', href: '/tours/dirt-bike-kintamani-black-lava', blurb: 'Open volcanic sand alternative from 1.85M.' },
    { title: 'Dirt bike price 2026', href: '/blog/kintamani-dirt-bike-price-2026', blurb: 'Day-tour bike ladder and shuttle math.' },
  ],
  'dirt-bike-agung-red-river': [
    { title: 'All BMDB packages', href: '/blog/bali-dirt-bike-packages-2026', blurb: 'East Bali red river vs Kintamani lava.' },
    { title: '3-day ride', href: '/tours/dirt-bike-bali-3-days', blurb: 'Agung day is also day 2 of the 3-day loop.' },
    { title: 'Black lava day', href: '/tours/dirt-bike-kintamani-black-lava', blurb: 'Classic Kintamani volcanic sand from 1.85M.' },
  ],
  'dirt-bike-savana-beach': [
    { title: 'All BMDB packages', href: '/blog/bali-dirt-bike-packages-2026', blurb: 'Wide savana lanes vs forest and lava.' },
    { title: 'Riding course', href: '/tours/dirt-bike-riding-course', blurb: 'Learn first if clutch is new.' },
    { title: 'Black lava day', href: '/tours/dirt-bike-kintamani-black-lava', blurb: 'Open volcanic sand from 1.85M.' },
  ],
  'dirt-bike-batur-sunrise': [
    { title: 'Sunrise dirt bike vs jeep', href: '/blog/bali-dirt-bike-sunrise-vs-jeep-2026', blurb: 'Ride lava at sunrise or sit in a 4×4.' },
    { title: 'Private Batur jeep', href: '/tours/batur-sunrise-jeep-tour', blurb: 'Crater-rim viewpoint — no clutch required.' },
    { title: 'Black lava full day', href: '/tours/dirt-bike-kintamani-black-lava', blurb: 'Same host without the sunrise timing.' },
  ],
  'dirt-bike-bali-2-days': [
    { title: '2-day price math', href: '/blog/bali-dirt-bike-2-day-tour-2026', blurb: 'From 4M — hotel night included.' },
    { title: '3-day ride', href: '/tours/dirt-bike-bali-3-days', blurb: 'Add Agung + Abang from 6M.' },
    { title: 'All BMDB packages', href: '/blog/bali-dirt-bike-packages-2026', blurb: 'Day routes if you only want one ride.' },
  ],
  'dirt-bike-bali-3-days': [
    { title: 'All BMDB packages', href: '/blog/bali-dirt-bike-packages-2026', blurb: 'Batur → Agung → Abang over three days.' },
    { title: '2-day ride', href: '/tours/dirt-bike-bali-2-days', blurb: 'Shorter overnight from 4M.' },
    { title: '2-day price math', href: '/blog/bali-dirt-bike-2-day-tour-2026', blurb: 'Compare overnight package pricing.' },
  ],
  'dirt-bike-riding-course': [
    { title: 'All BMDB packages', href: '/blog/bali-dirt-bike-packages-2026', blurb: 'Course first, then a full-day route.' },
    { title: 'Beginner dirt bike guide', href: '/blog/beginner-dirt-bike-bali-kintamani-2026', blurb: 'What first dirt day feels like on lava.' },
    { title: 'Black lava day', href: '/tours/dirt-bike-kintamani-black-lava', blurb: 'Book a full day after the course.' },
  ],
  'batik-class': [
    { title: 'Ubud workshop classes 2026', href: '/blog/ubud-workshop-classes-2026', blurb: 'Batik vs silver — the two Ubud workshops we book.' },
    { title: 'Silver making class', href: '/tours/silver-making-class', blurb: '3 hours · 5 g silver · same from-price band.' },
    { title: 'Tumang cooking class', href: '/tours/balinese-cooking-class', blurb: 'Kitchen instead of wax — free Ubud pickup.' },
  ],
  'silver-making-class': [
    { title: 'Ubud workshop classes 2026', href: '/blog/ubud-workshop-classes-2026', blurb: '5 g silver included; extra silver quoted.' },
    { title: 'Batik class', href: '/tours/batik-class', blurb: '3-hour cloth workshop if you wanted wax, not metal.' },
    { title: 'Tumang cooking class', href: '/tours/balinese-cooking-class', blurb: 'Kitchen instead of jewelry — free Ubud pickup.' },
  ],
  'bali-motorbike-traveling-trip': [
    { title: 'Motorbike tour calculator', href: '/planners/motorbike-tour-price', blurb: 'Add scooters and the Canggu / Jimbaran / Nusa Dua shuttle in IDR.' },
    { title: 'Best price ATV, rafting, cycling & scooter', href: '/blog/best-price-atv-rafting-cycling-scooter-ubud-2026', blurb: 'Published scooter promo 450K next to ATV, rafting, and cycling.' },
    { title: 'Motorbike tour price 2026', href: '/blog/bali-motorbike-tour-price-2026', blurb: 'Promo from IDR 450K (was 550K). Canggu / Jimbaran / Nusa Dua shuttle IDR 650K once per booking.' },
    { title: 'Japan, Korea, China & Middle East (English)', href: '/blog/bali-tours-for-japanese-chinese-travelers-2026', blurb: 'Same English WhatsApp and IDR prices. Includes Korea and the Middle East (UAE, Saudi, Qatar).' },
    { title: 'Motorbike tour vs private driver', href: '/blog/bali-motorbike-tour-vs-private-driver-2026', blurb: 'Scooter promo from IDR 450K vs private car at 350–600K per person — tickets extra on both.' },
    { title: 'Scooter tour vs ATV', href: '/blog/bali-scooter-tour-vs-atv-2026', blurb: 'Public-road day from 450K versus Sedang mud from 750K.' },
    { title: 'Motorbike vs dirt bike', href: '/blog/bali-motorbike-tour-vs-dirt-bike-2026', blurb: 'Automatic scooter versus the Kintamani enduro from 1.85M.' },
    { title: 'Ubud waterfall scooter', href: '/blog/ubud-waterfall-scooter-tour-2026', blurb: 'Five falls from IDR 550K — tickets extra.' },
    { title: 'IDP or pillion', href: '/blog/bali-motorbike-tour-idp-license-2026', blurb: 'Ride with an IDP or sit behind a driver.' },
    { title: 'East & South scooter days', href: '/blog/east-south-bali-motorbike-tour-2026', blurb: 'Uluwatu 750K or Besakih 800K per scooter.' },
    { title: 'Kintamani scooter vs jeep', href: '/blog/kintamani-scooter-vs-batur-jeep-2026', blurb: 'Public-road 650K versus private crater-rim 4×4.' },
    { title: 'Which Bali wheels', href: '/blog/which-bali-wheels-2026', blurb: 'Scooter, ATV, UTV, dirt bike, or jeep in one table.' },
    { title: 'Full day Ubud car', href: '/tours/full-day-ubud-tour', blurb: 'Air-con driver day if you do not want to ride.' },
    { title: 'Sedang ATV', href: '/tours/bali-atv-adventure', blurb: 'Jungle-mud quad — a different machine, lunch included.' },
    { title: 'Kintamani dirt bike', href: '/tours/dirt-bike-kintamani-black-lava', blurb: 'Dirt bike on lava from IDR 1.85M — not this scooter day.' },
    { title: 'Things to do near Ubud 2026', href: '/blog/things-to-do-near-ubud-2026', blurb: 'See the scooter next to cooking, jeep, and park tickets.' },
  ],
  'half-day-ubud-tanah-lot-tour': [
    {
      title: 'Licensed guide only (shuttle optional)',
      href: '/blog/licensed-tour-guide-bali-2026',
      blurb: 'Guide only from 600K · optional JP/FR + driver 850K in Ubud · +150K/hour.',
    },
    {
      title: 'Tanah Lot sunset half-day 2026',
      href: '/blog/half-day-ubud-tanah-lot-sunset-tour-2026',
      blurb: '850K solo, 550K each for 4+ · 6 hours · entrance fees not included.',
    },
    {
      title: 'Full day vs half day',
      href: '/blog/full-day-ubud-tour-guide-2026',
      blurb: 'When the 10-hour Ubud car is the better fit.',
    },
    {
      title: 'Morning vs afternoon tours',
      href: '/blog/morning-vs-afternoon-tours-bali',
      blurb: 'When sunset temple timing works best.',
    },
    {
      title: 'Bali temple dress code',
      href: '/blog/bali-temple-dress-code',
      blurb: 'What to wear at Tanah Lot.',
    },
    {
      title: 'Ubud travel guide 2026',
      href: '/blog/ubud-travel-guide-escape-crowds-2026',
      blurb: 'Pair a half-day with quieter Ubud time.',
    },
  ],
}

/** Short first-hand host notes for E-E-A-T on money pages */
export const TOUR_HOST_NOTES: Record<
  string,
  { title: string; body: string }
> = {
  'atv-rafting-combo': {
    title: 'From our Sedang + Ayung hosts',
    body: 'This is the day we sell first when guests want dirt photos and a paddle team. ATV briefing is at All New Bali Adventure in Sedang — not the office in Banjar Kenderan. The raft is Class II–III on the Ayung with English crew, lunch on both tickets, and one IDR 400,000 pickup if you want a hotel collect. Two singles plus two rafts is 2.35M before the 10% mix; tandem plus two rafts is 2.0M before mix. We will not invent a 999K bundle sticker — WhatsApp confirms single or tandem plus the 10% mix.',
  },
  'atv-premium-package-bali': {
    title: 'From our Sedang arena hosts',
    body: 'The premium package is for groups where a few riders want their own quad and one guest would rather sit behind. Your car and driver are yours alone for the day — no waiting for other hotels on the way. Same All New Bali Adventure track, same English briefing and lunch. Send every rider’s age on WhatsApp so we can confirm who rides the tandem.',
  },
  'bali-atv-adventure': {
    title: 'From our Sedang arena hosts',
    body: 'Our crew briefs every rider at All New Bali Adventure on Jl. Raya Krasan, Sedang (Abiansemal) — not the office pin on Jalan Tunjung Biru, Banjar Kenderan. Gear fit, trail rules, and English safety instructions before you hit the mud. We run beginner-friendly single and tandem sessions daily. The flagship same-day add-on is Ayung rafting; Wos River tubing is the gentler afternoon when water levels allow.',
  },
  'ubud-ricefield-cycling-tour': {
    title: 'From our Pejeng cycling hosts',
    body: 'Born-and-raised Pejeng guides lead the ricefield routes we ride every week — Subak channels, village lanes, and lunch stops away from Tegallalang bus crowds. Free Ubud hotel pickup is built into the day so you start on the bike, not hunting for parking.',
  },
  'balinese-cooking-class': {
    title: 'From Chef Wayan Suryana’s kitchen',
    body: 'Tumang Bali Cooking Class is taught hands-on by Chef Wayan Suryana in Tumang village — Base Genep on the stone mortar, market tour on morning sessions, and a capped group of 8 so every guest cooks. Sekar Bali Activity handles WhatsApp booking and Ubud-area pickup coordination.',
  },
  'whitewater-rafting': {
    title: 'From our rafting crew',
    body: 'English-speaking river guides run Class II–III sections near Ubud with a full safety briefing, helmets, and life jackets before launch. We pace the day for first-timers and families — splash without extreme drops — then lunch after you dry off.',
  },
  'tirta-empu-purification': {
    title: 'From our holy-spring hosts',
    body: 'We run exclusive spiritual melukat mornings at Tirta Empul most days — licensed guide, temple ticket, sarong, Balinese-style offering, and locker. Optional shuttle or free self-meet. The guide tells you which fountains to use and which to skip. The temple is public and sacred: we keep the ritual unhurried and respectful. Lunch is not included. Pay cash or card on the spot.',
  },
  'group-tirta-empul-purification': {
    title: 'From our holy-spring hosts',
    body: 'Groups of 4–10 book one WhatsApp thread and a published group promo (10–12% off the IDR 780,000 solo rate). Same Tirta Empul ritual — licensed guide, ticket, sarong, offering, locker for every guest. The temple stays a public holy site; you are not renting it privately. Shuttle optional. Pay cash or card on the spot.',
  },
  'batur-sunrise-jeep-tour': {
    title: 'From our Kintamani jeep drivers',
    body: 'We run the pre-dawn 4×4 tracks on Mount Batur’s eastern flank most mornings — hotel pickup, a hot drink on the way up, and breakfast after the crater-rim viewpoint (~1,350m). This is not the summit trek: you stay in the jeep (or walk with a tracking guide) and watch Lake Batur and Mount Agung light up without a 2-hour hike in the dark.',
  },
  'luwak-coffee-plantation': {
    title: 'From our Umah Kuno hosts',
    body: 'We only send guests to Umah Kuno because the civets stay free-roaming — you will not see a caged Luwak show. The 1.5-hour walk, wood-fire roast, and 10-drink flight are the product. Transport is not in the per-person rate; say your hotel area on WhatsApp and we will tell you how to arrive.',
  },
  'full-day-ubud-tour': {
    title: 'From our Ubud drivers',
    body: 'The published palace–market–Tegalalang order is a starting map, not a locked timetable. We wait while you eat lunch and can skip a stop if the parking lot is a circus. Entrance fees stay separate so the car rate stays honest.',
  },
  'bali-private-itinerary': {
    title: 'From our itinerary desk',
    body: 'This product is consultation only — paste the plan on WhatsApp, do not use the booking form. Families and groups of 6 usually need a HiAce, not a 4-seat car — we quote that first. We lock Swing Heaven, cooking, cycling, or the Batur jeep on our invoice. Beach-club and spa reservations stay on your cards; the driver still hits those pins.',
  },
  'half-day-ubud-tanah-lot-tour': {
    title: 'From our sunset-run drivers',
    body: 'The non-negotiable is arriving at Tanah Lot before the light goes. We shift the 1:00 PM-ish pickup with the season and keep Ubud stops short on purpose. Bring a sarong; the temple ticket is paid at the gate.',
  },
  'canyon-tubing': {
    title: 'From our Wos River crew',
    body: 'Tubing is the easy water half-day — sit on the tube, follow the guide, no paddle team. We often run it after an ATV session when the river level allows. Say if you want both on one WhatsApp thread.',
  },
  'swing-heaven-bali': {
    title: 'From our Bongkasa swing hosts',
    body: 'We book Swing Heaven on Jl. Tangga Yuda, Bongkasa — jungle swings and nests over the Ayung River, not the Tegallalang selfie strip. Tell us if you want the lunch package or a flying dress so the lobby has it ready. Photos are on your phone; rain days get a 7-day venue voucher, not a cash refund once the ticket is issued.',
  },
  'griya-beji-waterfall': {
    title: 'From our Punggul purification hosts',
    body: 'Taman Beji Griya Waterfall is a living shrine on Jl. Mawar, Desa Punggul — waterfall melukat, palm reading, and mental healing. It is not Tirta Empul (our exclusive spiritual melukat at IDR 780,000). We confirm the 2026 park board and practitioner availability on WhatsApp. Healing is guided relaxation, not a hospital clinic.',
  },
  canyoning: {
    title: 'From our booking desk',
    body: 'Canyoning only works if every guest sends age, height, weight, and shoe size. We will not confirm a line without those numbers. This is a gorge with ropes — not Wos River tubing and not a Penida boat.',
  },
  'utv-buggy-bali-adventure': {
    title: 'From our booking desk',
    body: 'Say single or tandem on WhatsApp — promo single is one rider at IDR 850,000 (was 1,200,000), tandem is two on one buggy at IDR 1,100,000 (was 1,500,000). The track is Bali Buggy Adventures in Pemogan, South Denpasar (Gg. Merta Shanti No.20 A). The driver must be 17+ and able to drive; a passenger can be 6+. About 1 hour on a 7 km automatic track, lunch included. Pickup is quoted.',
  },
  'bali-motorbike-traveling-trip': {
    title: 'From our scooter guides',
    body: 'Say the destination and whether you ride or go pillion. An International Driving Permit is recommended if you drive. 2026 promo is per 125–160cc automatic scooter — Ubud IDR 450,000 (was 550,000), the waterfall day IDR 550,000, East Bali IDR 800,000 (was 900,000). Temple and waterfall tickets stay on you. We meet at the area you choose. Shuttle from Canggu, Jimbaran, or Nusa Dua is IDR 650,000 once per booking — not the IDR 400,000 ATV pickup surcharge. This is not Sedang ATV and not a dirt-bike enduro.',
  },
}

export function getTourRelatedGuides(slug: string): TourRelatedGuide[] {
  return TOUR_RELATED_GUIDES[slug] ?? []
}

export function getTourHostNote(slug: string) {
  return TOUR_HOST_NOTES[slug]
}
