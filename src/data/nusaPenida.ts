import type { Tour } from "@/data/tours"

/** Money page for the Sanur fast-boat day. Not an Ubud activity. */
export const NUSA_PENIDA_SLUG = "nusa-penida-day-trip"

export const NUSA_PENIDA_PICKUP_AREAS = [
  "Sanur",
  "Kuta",
  "Nusa Dua",
  "Jimbaran",
  "Seminyak",
  "Denpasar",
] as const

export const NUSA_PENIDA_MEET = {
  title: "South-coast hotel pickup included",
  body: "Pickup and drop-off are included from Sanur, Kuta, Nusa Dua, Jimbaran, Seminyak, and Denpasar. The boat is a Sanur–Nusa Penida–Sanur return. Ubud, Canggu, and Uluwatu are not on this ticket — ask on WhatsApp before you pay.",
  short: "Pickup included from Sanur, Kuta, Nusa Dua, Jimbaran, Seminyak, Denpasar",
}

type PenidaPackage = {
  key: string
  name: string
  adultIdr: number
  childIdr: number
  minPax: number
  stops: string
  includesLunch: boolean
}

/** Published day-trip sheet (Maha Penida / partner rates). Child rate is ages 4–9. Age 10+ pays the adult rate. */
export const NUSA_PENIDA_PACKAGES: PenidaPackage[] = [
  {
    key: "west",
    name: "Private west — Kelingking, Broken, Angel Billabong, Crystal Bay",
    adultIdr: 1_550_000,
    childIdr: 1_350_000,
    minPax: 2,
    stops: "Kelingking Beach, Broken Beach, Angel Billabong, Crystal Bay",
    includesLunch: true,
  },
  {
    key: "east",
    name: "Private east — Diamond Beach, Atuh, Tree House, Molenteng",
    adultIdr: 1_650_000,
    childIdr: 1_450_000,
    minPax: 2,
    stops: "Diamond Beach, Atuh Beach, Tree House Molenteng, Mollenteng View",
    includesLunch: true,
  },
  {
    key: "west-east",
    name: "Private west + east — Kelingking, Broken, Diamond & Atuh",
    adultIdr: 1_750_000,
    childIdr: 1_450_000,
    minPax: 2,
    stops:
      "Kelingking Beach, Broken Beach, Angel Billabong, Diamond Beach, Atuh Beach, Tree House Molenteng",
    includesLunch: true,
  },
  {
    key: "snorkel",
    name: "Snorkeling — Manta Bay, Gamat Bay, Crystal Bay / Wall Point",
    adultIdr: 1_700_000,
    childIdr: 1_300_000,
    minPax: 2,
    stops: "Manta Bay, Gamat Bay, and Crystal Bay or Wall Point",
    includesLunch: true,
  },
  {
    key: "west-snorkel",
    name: "Complete — west cliffs + 3–4 snorkel stops",
    adultIdr: 1_900_000,
    childIdr: 1_750_000,
    minPax: 2,
    stops:
      "Kelingking, Broken Beach, Angel Billabong, plus Manta Bay, Gamat Bay, Crystal Bay or Wall Point",
    includesLunch: true,
  },
]

const FROM_ADULT = Math.min(...NUSA_PENIDA_PACKAGES.map((p) => p.adultIdr))
const PKG = Object.fromEntries(NUSA_PENIDA_PACKAGES.map((p) => [p.key, p])) as Record<
  string,
  PenidaPackage
>
const WEST = PKG.west
const EAST = PKG.east
const WEST_EAST = PKG["west-east"]
const SNORKEL = PKG.snorkel
const WEST_SNORKEL = PKG["west-snorkel"]

/** Optional boat-only rates (not a full day package). */
export const NUSA_PENIDA_FASTBOAT = {
  oneWayIdr: 500_000,
  returnIdr: 700_000,
} as const

function idr(n: number) {
  return `IDR ${n.toLocaleString("id-ID")}`
}

export const NUSA_PENIDA_TOUR: Tour = {
  id: NUSA_PENIDA_SLUG,
  title: "Nusa Penida Day Trip from Sanur",
  slug: NUSA_PENIDA_SLUG,
  category: "day-tour",
  area: "Sanur fast boat · Nusa Penida",
  venue: "Sanur harbour fast boat",
  pickup: "Included: Sanur, Kuta, Nusa Dua, Jimbaran, Seminyak, Denpasar",
  duration: "Full day",
  recommendedByTravelersPercent: 96,
  basePrice: FROM_ADULT,
  childPrice: Math.min(...NUSA_PENIDA_PACKAGES.map((p) => p.childIdr)),
  seoTitle: "Nusa Penida Snorkeling & Day Trip from Sanur",
  seoDescription:
    "Nusa Penida day trip from Sanur. Snorkel Manta Bay — mantas not guaranteed; the boat team hunts the best spot. GoPro on snorkel days. From IDR 1,550,000.",
  heroImage: {
    url: "/images/adventures/nusa-penida-diamond-beach.jpg",
    alt: "Diamond Beach on Nusa Penida, a pale cove under white cliffs on the east-coast tour",
    width: 1024,
    height: 682,
  },
  gallery: [
    {
      url: "/images/adventures/nusa-penida-manta.jpg",
      alt: "Two manta rays under clear turquoise water at a Nusa Penida snorkel stop, with snorkelers nearby for scale",
    },
    {
      url: "/images/adventures/nusa-penida-manta-snorkel.jpg",
      alt: "Snorkeler with yellow fins swimming above a Nusa Penida coral reef crowded with butterflyfish",
    },
    {
      url: "/images/adventures/nusa-penida-reef-fish.jpg",
      alt: "School of yellow butterflyfish over hard coral on a Nusa Penida snorkeling stop",
    },
    {
      url: "/images/adventures/nusa-penida-diamond-beach.jpg",
      alt: "Diamond Beach on Nusa Penida, a pale cove under white cliffs on the east-coast tour",
    },
    {
      url: "/images/adventures/nusa-penida-sanur-harbour.jpg",
      alt: "Covered snorkel boat at the Sanur harbour pier before the Nusa Penida fast-boat day",
    },
    {
      url: "/images/adventures/nusa-penida-kelingking.jpg",
      alt: "Kelingking Beach from above, the cliff headland and small cove on the west tour",
    },
    {
      url: "/images/adventures/nusa-penida-kelingking-viewpoint.jpg",
      alt: "Two guests on the path above Kelingking Beach, the cliff cove on the west tour",
    },
    {
      url: "/images/adventures/nusa-penida-broken-beach.jpg",
      alt: "Broken Beach on Nusa Penida, the natural rock arch over turquoise water on the west tour",
    },
    {
      url: "/images/adventures/nusa-penida-cliff-seat.jpg",
      alt: "Guest sitting on a Nusa Penida cliff above a turquoise cove and sea stack",
    },
    {
      url: "/images/adventures/nusa-penida-sunset-cliff.jpg",
      alt: "Guest on a Nusa Penida cliff path at sunset, looking out at the sea stacks",
    },
    {
      url: "/images/adventures/nusa-penida-couple-viewpoint.jpg",
      alt: "Two guests at a Nusa Penida cliff viewpoint above the ocean",
    },
    {
      url: "/images/adventures/nusa-penida-fast-boat.jpg",
      alt: "Guests on a Nusa Penida snorkel boat scanning the green coastline for the next stop",
    },
  ],
  shortDescription:
    `A full-day Nusa Penida trip on the Sanur fast boat. Private west from ${idr(WEST.adultIdr)}. East ${idr(EAST.adultIdr)}. Mix west + east ${idr(WEST_EAST.adultIdr)}. Snorkeling from ${idr(SNORKEL.adultIdr)}. Complete west + snorkel ${idr(WEST_SNORKEL.adultIdr)}. Mantas are wild and not guaranteed. Hotel pickup is included on the south coast, not from Ubud.`,
  fullDescription: `A Nusa Penida day trip with Sekar Bali Activity is a Sanur fast-boat day, not an Ubud activity. Private west is ${idr(WEST.adultIdr)} per adult. Private east is ${idr(EAST.adultIdr)}. Mix west + east is ${idr(WEST_EAST.adultIdr)}. Snorkeling is ${idr(SNORKEL.adultIdr)}. The complete west + snorkel day is ${idr(WEST_SNORKEL.adultIdr)}. Children ages 4–9 pay the child rate. Age 10 and older pay the adult rate. Minimum two guests on every private departure.

## Why is a Nusa Penida snorkeling day unique?

Nusa Penida is one of the few places near Bali where reef manta rays gather year-round at cleaning and feeding sites along the south-west coast. On a snorkel ticket you float above wild open water — not a tank, not a show — with a chance to watch a manta glide under you at Manta Bay or Manta Point, then continue to Gamat Bay and a coral garden or turtle stop at Crystal Bay / Wall Point. The same day can pair cliffs like Kelingking or Broken Beach on the complete west-plus-snorkel package. That mix of wild marine life and limestone coast is what sets this Sanur boat day apart from an Ubud jungle ride.

What makes the experience feel different in practice is the boat desk’s morning judgment. The crew reads swell, visibility, and where other boats are already floating, then steers toward the safest stop with the best chance that day. You still get coral, reef fish, and GoPro footage even when a manta stays out of view.

## Are manta rays guaranteed on Nusa Penida snorkeling?

No. Manta rays are wild animals. There are mornings when they are not showing at the first stop, and no honest ticket promises a sighting. Our team and the boat crew still try to find the best spot for it — shifting between Manta Bay and Manta Point when conditions allow, or giving more time at a calmer reef stop when swell or plankton make the open sites quiet. A turtle at Crystal Bay is also not guaranteed. The day is still a real snorkel over living reef; the manta is the bonus when the sea cooperates.

## How much is a Nusa Penida tour from Sanur?

Published 2026 adult rates (min 2 guests): private west ${idr(WEST.adultIdr)}, private east ${idr(EAST.adultIdr)}, mix west + east ${idr(WEST_EAST.adultIdr)}, snorkeling ${idr(SNORKEL.adultIdr)}, complete west + snorkel ${idr(WEST_SNORKEL.adultIdr)}. Child ages 4–9: west ${idr(WEST.childIdr)}, east ${idr(EAST.childIdr)}, mix ${idr(WEST_EAST.childIdr)}, snorkel ${idr(SNORKEL.childIdr)}, complete ${idr(WEST_SNORKEL.childIdr)}. Those figures include south-coast hotel pickup, the Sanur–Penida–Sanur fast boat, private car + driver, lunch, parking, mineral water, and insurance. Fast-boat-only tickets (no island tour) are ${idr(NUSA_PENIDA_FASTBOAT.oneWayIdr)} one way or ${idr(NUSA_PENIDA_FASTBOAT.returnIdr)} return — ask on WhatsApp if you only need the boat.

| Package | Adult | Child 4–9 | Minimum |
| --- | --- | --- | --- |
${NUSA_PENIDA_PACKAGES.map(
  (p) => `| ${p.name.split("—")[0].trim()} | ${idr(p.adultIdr)} | ${idr(p.childIdr)} | ${p.minPax} |`,
).join("\n")}

## What is included on the west and east trips?

Private west visits Kelingking Beach, Broken Beach, Angel Billabong, and Crystal Bay. Private east visits Diamond Beach, Atuh Beach, Tree House Molenteng, and Mollenteng View. The mix west + east day covers Kelingking, Broken Beach, Angel Billabong, Diamond Beach, Atuh Beach, and Tree House Molenteng. Each private day includes south-coast hotel pickup and drop-off, the return fast boat, a private car with driver as guide, lunch, parking, mineral water, and insurance. A private car is for your group — not a shared van. **Tree House entrance ticket and photo session are not included** on east or mix packages (pay at the site if you want them).

## Can you see the coral reef at Manta Bay or turtles at Crystal Bay?

Yes, on a snorkeling ticket. Manta Bay and Manta Point are the coral-reef stops where you look for manta rays. Crystal Bay is the turtle stop. A turtle or a manta is not guaranteed. When mantas are not showing, the crew still works the reef for fish and coral and will try a better nearby spot if the sea is safe.

The snorkeling day, ${idr(SNORKEL.adultIdr)} per adult, stops at Manta Bay, Gamat Bay, and either Crystal Bay or Wall Point. Ask for Crystal Bay when turtles are the reason you are going. The complete west + snorkel day also includes the west cliffs. Private west visits Crystal Bay from the cliff, not as a snorkel. This is mask and fins, not scuba.

## What does the Nusa Penida snorkeling day include?

The snorkeling day makes 3–4 stops: Manta Bay for the coral reef and manta look, Gamat Bay, and Crystal Bay or Wall Point for the turtle / wall stop. The ticket includes a mask and fins, snorkeling boat and guide, towel, lunch, mineral water, insurance, the Sanur return boat, and hotel pickup in Sanur, Kuta, Nusa Dua, Jimbaran, Seminyak, or Denpasar. Typical return toward Sanur is around **1:30 PM**. This is snorkeling from the boat, not a scuba course and not a stay on the island.

## Are GoPro underwater photos included?

Yes, on a snorkeling ticket. Underwater GoPro photos and videos are included and shared with you after the trip. That covers the snorkeling day and private west plus snorkeling. Cliff-only west and east days do not include underwater footage. A manta or a turtle in the photos is not guaranteed — the reel still covers the reef and your time in the water.

## What if the sea is unsafe?

If the sea is unsafe, the Nusa Penida day trip from Sanur is postponed. We message you on the day with the latest weather and sea conditions. A postponed day is a free new date or a full refund of what you paid, under the [cancellation policy](/cancellation-policy). Light rain by itself does not always stop the boat. Rough swell can also force the boat to skip an exposed manta stop and use a calmer bay instead.

## Is hotel pickup included from Ubud?

Hotel pickup is included only from Sanur, Kuta, Nusa Dua, Jimbaran, Seminyak, and Denpasar. Ubud, Canggu, and Uluwatu are outside that list. Do not assume the Ubud ATV shuttle covers this boat. If your hotel is outside the six areas, send the hotel name on WhatsApp before you book so we can say yes or no.

### How to book
Choose the package in the booking card, add the date and guest count, and send the invoice on WhatsApp. No payment to inquire. Say if anyone is ages 4–9 so the child rate applies.`,
  highlights: [
    "Sanur–Nusa Penida–Sanur fast boat included",
    "Hotel pickup on the south coast, not from Ubud",
    `Private west from ${idr(WEST.adultIdr)} · east ${idr(EAST.adultIdr)} · mix ${idr(WEST_EAST.adultIdr)}`,
    `Snorkel from ${idr(SNORKEL.adultIdr)} · complete west + snorkel ${idr(WEST_SNORKEL.adultIdr)}`,
    "Snorkel Manta Bay / Manta Point reef — mantas wild, not guaranteed; crew hunts the best safe spot",
    "Coral gardens and turtles at Crystal Bay on snorkel tickets when that stop is listed",
    "GoPro underwater photos and videos on snorkeling tickets, shared after the trip",
    "Unsafe seas postpone the boat; we update you on the day",
  ],
  included: [
    "Return fast boat Sanur–Nusa Penida–Sanur",
    "Hotel pickup and drop-off in Sanur, Kuta, Nusa Dua, Jimbaran, Seminyak, or Denpasar",
    "Private car + driver as guide on island land packages",
    "Parking, lunch, mineral water, and insurance",
    "Snorkel gear, boat, guide, and towel on snorkeling packages",
    "GoPro underwater photos and videos on snorkeling packages, shared after the trip",
  ],
  notIncluded: [
    "Hotel pickup from Ubud, Canggu, or Uluwatu",
    "Tree House entrance ticket and photo session (east / mix packages)",
    "Underwater GoPro on cliff-only days with no snorkeling",
    "Scuba diving",
    "An overnight stay on Nusa Penida",
  ],
  itinerary: [
    {
      id: "iti-penida-1",
      time: "Early morning",
      title: "Hotel pickup on the south coast",
      description:
        "We collect you in Sanur, Kuta, Nusa Dua, Jimbaran, Seminyak, or Denpasar and drive to Pelabuhan Sanur for the fast boat.",
    },
    {
      id: "iti-penida-2",
      time: "Morning",
      title: "Sanur to Nusa Penida",
      description: "Return ticket is included. The boat lands on Nusa Penida and the car for your package is waiting.",
    },
    {
      id: "iti-penida-3",
      time: "Day",
      title: "West, east, or snorkel stops",
      description:
        "Your package sets the stops: cliff beaches, the east-coast beaches, snorkeling, or a mix. On snorkel tickets the boat crew checks conditions and works toward the best safe manta or reef spot that morning — a sighting is still not guaranteed. Entrance tickets on that list are included.",
    },
    {
      id: "iti-penida-4",
      time: "Afternoon",
      title: "Boat back to Sanur and hotel drop-off",
      description: "The same fast-boat ticket brings you back to Sanur, then the driver returns you to the hotel area on the pickup list.",
    },
  ],
  activityOptions: NUSA_PENIDA_PACKAGES.map((p) => ({
    name: p.name,
    priceDiff: p.adultIdr - FROM_ADULT,
    description: `${p.stops}. ${
      p.key === "snorkel" || p.key === "west-snorkel"
        ? "Coral reef at Manta Point / Manta Bay — mantas are wild and not guaranteed; the boat team tries for the best safe spot. Ask for Crystal Bay if you want the turtle stop. "
        : ""
    }${
      p.key === "snorkel" || p.key === "west-snorkel"
        ? "GoPro underwater photos and videos included, shared after the trip. "
        : ""
    }Lunch included. Minimum ${p.minPax}.`,
    childPrice: p.childIdr,
    minPax: p.minPax,
  })),
  addons: [],
  faqs: [
    {
      id: "faq-penida-price",
      question: "How much is a Nusa Penida tour from Sanur?",
      answer: `Private west is ${idr(WEST.adultIdr)} per adult (${idr(WEST.childIdr)} ages 4–9). Private east is ${idr(EAST.adultIdr)}. Mix west + east is ${idr(WEST_EAST.adultIdr)}. Snorkeling is ${idr(SNORKEL.adultIdr)}. Complete west + snorkel is ${idr(WEST_SNORKEL.adultIdr)}. Minimum two guests. Pickup, return fast boat, private car, lunch, parking, mineral water, and insurance are included. Tree House entrance/photo is extra on east and mix.`,
    },
    {
      id: "faq-penida-unique",
      question: "Why is Nusa Penida snorkeling a unique experience?",
      answer:
        "It is one of the few Sanur day trips where you can snorkel wild reef manta habitat at Manta Point or Manta Bay, then continue to Wall Bay and a coral garden or Crystal Bay turtles — and on west-plus-snorkel packages, pair that with Kelingking-style cliffs the same day. You are in open ocean with mask and fins, not a staged show. The boat team’s job is to read the morning sea and aim for the best safe spot.",
    },
    {
      id: "faq-penida-manta-guarantee",
      question: "Are manta rays guaranteed on the Nusa Penida snorkeling trip?",
      answer:
        "No. Mantas are wild. There are mornings when they are not showing at the first stop. Our team and the boat crew still try to find the best spot — shifting between Manta Point and Manta Bay when conditions allow, or giving more time on a calmer reef if swell makes the open sites quiet. You still snorkel living coral and reef fish; a sighting is the bonus when the sea cooperates.",
    },
    {
      id: "faq-penida-pickup",
      question: "Is hotel pickup included from Ubud?",
      answer:
        "No. Pickup is included from Sanur, Kuta, Nusa Dua, Jimbaran, Seminyak, and Denpasar only. Ubud, Canggu, and Uluwatu are not on this ticket. Ask on WhatsApp if your hotel is outside that list.",
    },
    {
      id: "faq-penida-snorkel",
      question: "What is included on the Nusa Penida snorkeling trip?",
      answer:
        "Three snorkel stops — Manta Point for the coral reef and manta look, Wall Bay, and Gamat Bay or Crystal Bay — plus mask and fins, lunch, mineral water, insurance, entrance tickets, the Sanur return boat, south-coast hotel pickup, and underwater GoPro photos and videos shared after the trip. Ask for Crystal Bay if you want the turtle stop. It is not a scuba course, and a turtle or a manta is not guaranteed.",
    },
    {
      id: "faq-penida-reef",
      question: "Can I see the coral reef at Manta Bay or turtles at Crystal Bay?",
      answer:
        "Yes, on a snorkeling ticket. Manta Bay and Manta Point are the coral-reef stop. Crystal Bay is the turtle stop. The snorkeling day can use Gamat Bay instead of Crystal Bay, so ask for Crystal Bay if turtles are the plan. Private west sees Crystal Bay from the cliff, not in the water. Sightings are not guaranteed — when mantas are quiet, the crew still works the reef and will try a better nearby spot if the sea is safe.",
    },
    {
      id: "faq-penida-gopro",
      question: "Are GoPro underwater photos included on the Nusa Penida trip?",
      answer:
        "Yes, on a snorkeling ticket. Underwater GoPro photos and videos are included and shared after the trip. That is the snorkeling day and private west plus snorkeling. Cliff-only west and east days do not include underwater footage. A manta or a turtle in the photos is not guaranteed.",
    },
    {
      id: "faq-penida-weather",
      question: "What if the sea is unsafe for the Nusa Penida day trip from Sanur?",
      answer:
        "The day is postponed. We message you on the day with the latest weather and sea conditions. You can take a free new date or a full refund of what you paid. Light rain by itself does not always stop the boat. Rough swell can also force the boat to skip an exposed manta stop and use a calmer bay instead.",
    },
    {
      id: "faq-penida-child",
      question: "What is the child price for Nusa Penida?",
      answer: `The child rate is for ages 4–9 and depends on the package: west ${idr(WEST.childIdr)}, east ${idr(EAST.childIdr)}, mix ${idr(WEST_EAST.childIdr)}, snorkel ${idr(SNORKEL.childIdr)}, complete west + snorkel ${idr(WEST_SNORKEL.childIdr)}. Age 10 and older pays the adult rate. Under 4, ask on WhatsApp.`,
    },
    {
      id: "faq-penida-operator",
      question: "Do you run the Nusa Penida boat yourselves?",
      answer:
        "No. Sekar Bali Activity books and confirms the day on WhatsApp. The fast boat and the island car are operated by the boat desk, the same way we book a park ticket we do not own. We do not run scuba or an overnight stay.",
    },
  ],
  reviews: [],
}
