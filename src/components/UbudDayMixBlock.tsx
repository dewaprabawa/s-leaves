import Image from "next/image"
import Link from "next/link"
import { MessageCircle } from "lucide-react"
import {
  UBUD_DAY_COMBOS,
  UBUD_DAY_PHOTOS,
  UBUD_DAY_STOPS,
  UBUD_DAY_TEMPLE_TIPS,
  UBUD_DAY_WHATSAPP_LABEL,
  buildUbudDayWhatsAppUrl,
} from "@/data/ubudDayMix"

function StopLink({ href, children }: { href?: string; children: React.ReactNode }) {
  if (!href) return <>{children}</>
  if (href.startsWith("http")) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
        {children}
      </a>
    )
  }
  return (
    <Link href={href} className="underline underline-offset-2">
      {children}
    </Link>
  )
}

/** Temples, terraces, waterfalls and one activity on the full-day Ubud tour page. */
export default function UbudDayMixBlock() {
  const photos = [
    UBUD_DAY_PHOTOS.tegalalang,
    UBUD_DAY_PHOTOS.pohGadingWaterfall,
    UBUD_DAY_PHOTOS.pohGadingBridge,
    UBUD_DAY_PHOTOS.pohGadingCafe,
  ]

  return (
    <section
      id="ubud-day-mix"
      className="rounded-3xl border border-brand-green/10 bg-white p-6 md:p-8 shadow-sm space-y-8"
    >
      <div className="space-y-4">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-brand-green uppercase">
          Swap or add stops (temples, water temple, waterfall)
        </h2>
        <p className="text-brand-green-light leading-relaxed">
          The standard day is Ubud Royal Palace, Ubud Art Market, and Tegalalang. Most European guests ask us to
          trade the market for a temple or a waterfall. Same car, same 10 hours, same price for the car; only
          entrance tickets change.
        </p>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead>
              <tr className="border-b border-brand-green/15 text-brand-green">
                <th className="py-2 pr-4 font-bold">Stop</th>
                <th className="py-2 pr-4 font-bold">Why guests pick it</th>
                <th className="py-2 font-bold">Ticket</th>
              </tr>
            </thead>
            <tbody className="text-brand-green-light">
              {UBUD_DAY_STOPS.map((row) => (
                <tr key={row.stop} className="border-b border-brand-green/8 align-top">
                  <td className="py-2.5 pr-4 font-semibold text-brand-green">
                    <StopLink href={row.href}>{row.stop}</StopLink>
                  </td>
                  <td className="py-2.5 pr-4">{row.why}</td>
                  <td className="py-2.5">
                    <StopLink href={row.ticketHref}>{row.ticket}</StopLink>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {photos.map((photo) => (
            <div key={photo.url} className="relative aspect-[3/4] overflow-hidden rounded-xl bg-brand-green/5">
              <Image
                src={photo.url}
                alt={photo.alt}
                fill
                sizes="(max-width: 640px) 50vw, 200px"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-brand-green uppercase">
          Mix in one of our activities
        </h2>
        <p className="text-brand-green-light leading-relaxed">
          Pick one activity and the driver builds the rest of the day around it. Morning activities leave the
          afternoon for terraces and temples.
        </p>
        <ul className="list-disc space-y-1.5 pl-5 text-brand-green-light">
          {UBUD_DAY_COMBOS.map((combo) => (
            <li key={combo}>{combo}</li>
          ))}
        </ul>
        <p className="text-sm text-brand-green-light">
          Activity prices stay as published on their own pages; we send one IDR total for the car plus activities
          on WhatsApp. No online deposit.
        </p>
      </div>

      <div className="space-y-3">
        <h2 className="font-display text-2xl md:text-3xl font-bold text-brand-green uppercase">
          Temple dress and timing
        </h2>
        <ul className="list-disc space-y-1.5 pl-5 text-brand-green-light">
          {UBUD_DAY_TEMPLE_TIPS.map((tip) => (
            <li key={tip}>{tip}</li>
          ))}
        </ul>
      </div>

      <a
        href={buildUbudDayWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 rounded-full bg-brand-green px-6 py-3 text-sm font-bold uppercase tracking-wider text-sand transition-colors hover:bg-ink-soft"
      >
        <MessageCircle className="h-4 w-4" />
        {UBUD_DAY_WHATSAPP_LABEL}
      </a>
    </section>
  )
}
