import Link from "next/link"
import {
  formatVillaGuestIdr,
  VILLA_GUEST_PROMOS,
  VILLA_GUEST_PROMO_UPDATED,
  VILLA_GUEST_PROMOS_URL,
  VILLA_STAYS_URL,
} from "@/data/villaGuestPromos"

export default function VillaGuestPromoSection() {
  return (
    <section
      id="villa-guest-promos"
      className="bg-sand py-16 md:py-20 px-6 lg:px-12 w-full"
      aria-labelledby="villa-guest-promos-title"
    >
      <div className="max-w-5xl mx-auto">
        <p className="text-sky font-semibold tracking-[0.16em] uppercase text-sm mb-3">
          Book the villa · unlock guest rates
        </p>
        <h2
          id="villa-guest-promos-title"
          className="font-display text-3xl md:text-4xl font-bold uppercase text-brand-green mb-4"
        >
          Stay at Ubud Villa Stays — guest activity promos
        </h2>
        <p className="text-brand-green-light text-base md:text-lg leading-relaxed max-w-3xl mb-8">
          Book accommodation at{" "}
          <a
            href={VILLA_STAYS_URL}
            className="font-semibold text-sky underline-offset-2 hover:underline"
            rel="noopener noreferrer"
          >
            Ubud Villa Stays
          </a>{" "}
          on Jl. Tirta Tawar and unlock guest-only rates on this desk: ATV single{" "}
          <strong>{formatVillaGuestIdr(500_000)}</strong>, tandem{" "}
          <strong>{formatVillaGuestIdr(850_000)}</strong>, Ayung rafting{" "}
          <strong>{formatVillaGuestIdr(400_000)}</strong>, and Tirta Empul
          melukat <strong>{formatVillaGuestIdr(700_000)}</strong> including hotel
          pickup — plus more packages on the same WhatsApp thread.
        </p>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
          {VILLA_GUEST_PROMOS.map((promo) => (
            <article
              key={promo.id}
              className="rounded-2xl border border-brand-green/10 bg-white p-5 shadow-sm"
            >
              <p className="text-xs font-bold uppercase tracking-wider text-sky mb-2">
                Villa guest
              </p>
              <h3 className="font-display text-lg font-bold text-brand-green mb-2">
                {promo.name}
              </h3>
              <p className="text-xl font-bold text-sky">
                {formatVillaGuestIdr(promo.guestPriceIdr)}
              </p>
              <p className="mt-1 text-sm text-brand-green-light">
                {promo.publicFloorLabel}
              </p>
              {promo.note ? (
                <p className="mt-2 text-sm font-medium text-brand-green">
                  {promo.note}
                </p>
              ) : null}
            </article>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:items-center">
          <a
            href={`${VILLA_STAYS_URL}/#booking`}
            className="inline-flex items-center justify-center h-12 px-6 rounded-full btn-gold-shimmer font-bold uppercase tracking-wider text-sm"
            rel="noopener noreferrer"
          >
            Book villa stay
          </a>
          <a
            href={VILLA_GUEST_PROMOS_URL}
            className="inline-flex items-center justify-center h-12 px-6 rounded-full border-2 border-brand-green/20 text-brand-green font-bold uppercase tracking-wider text-sm hover:bg-brand-green/5"
            rel="noopener noreferrer"
          >
            Full guest rate card
          </a>
          <Link
            href="/book"
            className="inline-flex items-center justify-center h-12 px-6 rounded-full border-2 border-sky/30 text-sky font-bold uppercase tracking-wider text-sm hover:bg-sky/5"
          >
            WhatsApp activities
          </Link>
        </div>
        <p className="mt-4 text-sm text-brand-green-light">
          Mention your villa dates when you WhatsApp so we apply the guest card.
          Updated {VILLA_GUEST_PROMO_UPDATED}.
        </p>
      </div>
    </section>
  )
}
