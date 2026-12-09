import Link from "next/link"
import { DIRT_BIKE_PACKAGE_SLUGS } from "@/data/dirtBikeBmdbPackages"
import { getTourBySlug } from "@/data/tours"
import { formatIdr } from "@/lib/whatsapp"

const HUB_HREF = "/blog/bali-dirt-bike-packages-2026"

export default function DirtBikePackageNav({ currentSlug }: { currentSlug: string }) {
  if (!(DIRT_BIKE_PACKAGE_SLUGS as readonly string[]).includes(currentSlug)) {
    return null
  }

  const packages = DIRT_BIKE_PACKAGE_SLUGS.map((slug) => getTourBySlug(slug)).filter(
    (tour): tour is NonNullable<typeof tour> => Boolean(tour),
  )

  return (
    <section
      id="dirt-bike-packages"
      className="rounded-3xl border border-brand-green/10 bg-white p-6 md:p-8 shadow-sm space-y-5"
    >
      <div className="space-y-2">
        <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-accent-gold-dark">
          Bali Mountain Dirt Bike
        </p>
        <h2 className="font-display text-2xl md:text-3xl font-bold text-brand-green uppercase">
          All dirt bike packages
        </h2>
        <p className="text-sm text-brand-green-light leading-relaxed max-w-2xl">
          Same host — pick the track or multi-day. Day routes keep hotel shuttle optional; 2–3 day
          and the riding course include host transfer.
        </p>
      </div>

      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {packages.map((tour) => {
          const active = tour.slug === currentSlug
          return (
            <li key={tour.slug}>
              <Link
                href={`/tours/${tour.slug}`}
                aria-current={active ? "page" : undefined}
                className={`block h-full rounded-2xl border p-4 transition-colors ${
                  active
                    ? "border-accent-gold bg-accent-gold/10"
                    : "border-brand-green/10 bg-sand/40 hover:border-accent-gold/40"
                }`}
              >
                <p className="font-bold text-brand-green leading-snug mb-1">{tour.title}</p>
                <p className="text-sm text-brand-green-light">
                  From {formatIdr(tour.basePrice)} · {tour.duration}
                </p>
              </Link>
            </li>
          )
        })}
      </ul>

      <p className="text-sm text-brand-green-light">
        Full comparison:{" "}
        <Link href={HUB_HREF} className="font-semibold text-brand-green underline-offset-2 hover:underline">
          Bali dirt bike packages 2026
        </Link>
      </p>
    </section>
  )
}
