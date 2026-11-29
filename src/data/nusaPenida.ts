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

/** Published day-trip sheet. Child rate is ages 4–9. Age 10+ pays the adult rate. */
export const NUSA_PENIDA_PACKAGES: PenidaPackage[] = [
  {
    key: "west",
    name: "Private west — Kelingking, Broken, Angel Billabong, Crystal Bay",
    adultIdr: 1_100_000,
    childIdr: 900_000,
    minPax: 2,
    stops: "Kelingking Beach, Broken Beach, Angel Billabong, Crystal Bay",
    includesLunch: true,
  },
  {
    key: "east",
    name: "Private east — Diamond Beach, Atuh, Teletubbies, Molenteng",
    adultIdr: 1_100_000,
    childIdr: 900_000,
    minPax: 2,
    stops: "Tree House Molenteng, Diamond Beach, Atuh Beach, Teletubbies Hill",
    includesLunch: true,
  },
  {
    key: "west-east",
    name: "Private west + east — Kelingking and Diamond Beach",
    adultIdr: 1_300_000,
    childIdr: 1_000_000,
    minPax: 2,
    stops: "Kelingking Beach, Broken Beach, Angel Billabong, Diamond Beach",
    includesLunch: true,
  },
  {
    key: "snorkel",
    name: "Snorkeling — Manta Point, Wall Bay, Gamat or Crystal Bay",
    adultIdr: 1_200_000,
    childIdr: 800_000,
    minPax: 2,
    stops: "Manta Point, Wall Bay, and Gamat Bay or Crystal Bay",
    includesLunch: true,
  },
  {
    key: "west-snorkel",
    name: "Private west + snorkeling — cliffs and three snorkel stops",
    adultIdr: 1_500_000,
    childIdr: 1_350_000,
    minPax: 2,
    stops: "Manta Bay, Wall Bay, Gamat Bay or Crystal Bay, plus Kelingking, Broken Beach, and Angel Billabong",
    includesLunch: true,
  },
  {
    key: "sharing-west",
    name: "Sharing west — one car, up to 6 guests",
    adultIdr: 800_000,
    childIdr: 700_000,
    minPax: 1,
    stops: "Kelingking Beach, Broken Beach, and Angel Billabong",
    includesLunch: false,
  },
  {
    key: "sharing-west-snorkel",
    name: "Sharing west + snorkeling — one car, up to 6 guests",
    adultIdr: 1_100_000,
    childIdr: 800_000,
    minPax: 1,
    stops: "Manta Bay, Wall Bay, Crystal Bay, and GT Point, plus Kelingking, Broken Beach, and Angel Billabong",
    includesLunch: true,
  },
]

const FROM_ADULT = Math.min(...NUSA_PENIDA_PACKAGES.map((p) => p.adultIdr))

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
  seoTitle: "Nusa Penida Tour from Sanur | From IDR 800K",
  seoDescription:
    "Nusa Penida west, east, or snorkeling from Sanur. South-coast hotel pickup, fast-boat return, lunch on private trips. Sharing from IDR 800,000. WhatsApp.",
  heroImage: {
    url: "/images/adventures/nusa-penida-diamond-beach.jpg",
    alt: "Diamond Beach on Nusa Penida, a pale cove under white cliffs on the east-coast tour",
    width: 1024,
    height: 682,
  },
  gallery: [
    {
      url: "/images/adventures/nusa-penida-diamond-beach.jpg",
      alt: "Diamond Beach on Nusa Penida, a pale cove under white cliffs on the east-coast tour",
    },
    {
      url: "/images/adventures/nusa-penida-kelingking.jpg",
      alt: "Kelingking Beach from above, the cliff headland and small cove on the west tour",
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
      url: "/images/adventures/nusa-penida-manta-snorkel.jpg",
      alt: "A snorkeler beside a manta ray at a Nusa Penida snorkel stop",
    },
    {
      url: "/images/adventures/nusa-penida-manta.jpg",
      alt: "A manta ray over the reef at a Nusa Penida snorkel stop",
    },
    {
      url: "/images/adventures/nusa-penida-fast-boat.jpg",
      alt: "A fast boat in clear water along a green Nusa Penida coast",
    },
  ],
  shortDescription:
    "A full-day Nusa Penida trip on the Sanur fast boat. Private west or east from IDR 1,100,000. Snorkeling from IDR 1,200,000. Sharing west from IDR 800,000. Hotel pickup is included on the south coast, not from Ubud.",
  fullDescription: `A Nusa Penida day trip with Sekar Bali Activity is a Sanur fast-boat day, not an Ubud activity. Private west or east is ${idr(1_100_000)} per adult. Snorkeling is ${idr(1_200_000)}. A shared west car starts at ${idr(800_000)}. Children ages 4–9 pay the child rate. Age 10 and older pay the adult rate. Minimum two guests on every private departure.

## How much is a Nusa Penida tour from Sanur?

A private Nusa Penida west or east tour is ${idr(1_100_000)} per adult and ${idr(900_000)} for a child ages 4–9, minimum two guests. West plus east is ${idr(1_300_000)} per adult. Snorkeling is ${idr(1_200_000)}. The west-and-snorkel private day is ${idr(1_500_000)}. Sharing west, one car for up to six people, is ${idr(800_000)} per adult. Those figures include the Sanur–Penida–Sanur fast boat and entrance tickets.

| Package | Adult | Child 4–9 | Minimum |
| --- | --- | --- | --- |
${NUSA_PENIDA_PACKAGES.map(
  (p) => `| ${p.name.split("—")[0].trim()} | ${idr(p.adultIdr)} | ${idr(p.childIdr)} | ${p.minPax} |`,
).join("\n")}

## What is included on the west and east trips?

Private west visits Kelingking Beach, Broken Beach, Angel Billabong, and Crystal Bay. Private east visits Tree House Molenteng, Diamond Beach, Atuh Beach, and Teletubbies Hill. The combined west-and-east day swaps Crystal Bay for Diamond Beach. Each private day includes south-coast hotel pickup, the return fast boat, destination entrance tickets, lunch, mineral water, and insurance. A private car is for your group. It is not a shared van.

## What does the Nusa Penida snorkeling day include?

The snorkeling day makes three stops: Manta Point, Wall Bay, and either Gamat Bay or Crystal Bay. The ticket includes a mask and fins, lunch, mineral water, insurance, entrance tickets, the Sanur return boat, and hotel pickup in Sanur, Kuta, Nusa Dua, Jimbaran, Seminyak, or Denpasar. This is snorkeling from the boat, not a scuba course and not a stay on the island.

## Is hotel pickup included from Ubud?

Hotel pickup is included only from Sanur, Kuta, Nusa Dua, Jimbaran, Seminyak, and Denpasar. Ubud, Canggu, and Uluwatu are outside that list. Do not assume the Ubud ATV shuttle covers this boat. If your hotel is outside the six areas, send the hotel name on WhatsApp before you book so we can say yes or no.

## What is the difference between private and sharing?

A private departure is your own car on Nusa Penida, minimum two guests, with lunch. Sharing west puts you in one car with other guests, maximum six, at ${idr(800_000)} per adult, and that ticket does not include lunch. Sharing west plus snorkeling is ${idr(1_100_000)} per adult, adds three snorkel stops plus GT Point, and does include lunch and gear. Pick private when you want the car to yourselves.

### How to book
Choose the package in the booking card, add the date and guest count, and send the invoice on WhatsApp. No payment to inquire. Say if anyone is ages 4–9 so the child rate applies.`,
  highlights: [
    "Sanur–Nusa Penida–Sanur fast boat included",
    "Hotel pickup on the south coast, not from Ubud",
    "Private west or east from IDR 1,100,000",
    "Snorkeling with gear, or a shared car from IDR 800,000",
  ],
  included: [
    "Return fast boat Sanur–Nusa Penida–Sanur",
    "Hotel pickup and drop-off in Sanur, Kuta, Nusa Dua, Jimbaran, Seminyak, or Denpasar",
    "Entrance tickets at the stops on your package",
    "Insurance",
    "Lunch and mineral water on private trips and on snorkeling trips",
    "Snorkel gear on snorkeling packages",
  ],
  notIncluded: [
    "Hotel pickup from Ubud, Canggu, or Uluwatu",
    "Lunch on the sharing-west car (cliffs only)",
    "Scuba diving",
    "An overnight stay on Nusa Penida",
  ],
  itinerary: [
    {
      id: "iti-penida-1",
      time: "Early morning",
      title: "Hotel pickup on the south coast",
      description:
        "We collect you in Sanur, Kuta, Nusa Dua, Jimbaran, Seminyak, or Denpasar and drive to the Sanur fast boat.",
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
        "Your package sets the stops: cliff beaches, the east-coast beaches, snorkeling, or a mix. Entrance tickets on that list are included.",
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
    description: `${p.stops}. ${p.includesLunch ? "Lunch included." : "Lunch is not included on this sharing car."} Minimum ${p.minPax}.`,
    childPrice: p.childIdr,
    minPax: p.minPax,
  })),
  addons: [],
  faqs: [
    {
      id: "faq-penida-price",
      question: "How much is a Nusa Penida tour from Sanur?",
      answer: `Private west or east is ${idr(1_100_000)} per adult and ${idr(900_000)} for ages 4–9, minimum two guests. West plus east is ${idr(1_300_000)}. Snorkeling is ${idr(1_200_000)}. Sharing west is ${idr(800_000)} per adult. The Sanur return boat and entrance tickets are included.`,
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
        "Three snorkel stops — Manta Point, Wall Bay, and Gamat Bay or Crystal Bay — plus mask and fins, lunch, mineral water, insurance, entrance tickets, the Sanur return boat, and south-coast hotel pickup. It is not a scuba course.",
    },
    {
      id: "faq-penida-child",
      question: "What is the child price for Nusa Penida?",
      answer:
        "The child rate is for ages 4–9 and depends on the package, from IDR 700,000 on sharing west to IDR 1,350,000 on private west plus snorkeling. Age 10 and older pays the adult rate. Under 4, ask on WhatsApp.",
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
