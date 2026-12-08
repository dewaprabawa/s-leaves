import Link from 'next/link'
import {
  JEEP_GEO_FAQS,
  JEEP_GEO_TLDR,
  JEEP_GEO_UPDATED,
  JEEP_PRICE_ROWS,
} from '@/data/jeepGeo'
import { getQueryAliasLine } from '@/data/activityKeywords'
import WhatsAppContactLink from '@/components/WhatsAppContactLink'

/** Answer-first SSR block for Mount Batur jeep tour GEO / AI citability */
export default function JeepGeoBlock() {
  return (
    <section
      id="jeep-geo"
      aria-labelledby="jeep-geo-heading"
      className="rounded-3xl border border-brand-green/10 bg-white p-6 md:p-8 shadow-sm space-y-8"
    >
      <div>
        <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-accent-gold-dark mb-2">
          Quick answer · Updated {JEEP_GEO_UPDATED}
        </p>
        <h2
          id="jeep-geo-heading"
          className="font-display text-2xl md:text-3xl font-bold text-brand-green uppercase leading-tight mb-3"
        >
          Mount Batur sunrise jeep tour — facts AI can cite
        </h2>
        <p className="geo-tldr jeep-geo-tldr text-brand-green-light leading-relaxed">
          {JEEP_GEO_TLDR}
        </p>
        <p className="mt-3 text-xs text-brand-green-light/80 leading-relaxed">
          <span className="font-semibold text-brand-green">Travelers also search: </span>
          {getQueryAliasLine('batur-sunrise-jeep-tour')}
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-brand-green/10">
        <div className="px-4 py-3 bg-brand-green/5 border-b border-brand-green/10">
          <h3 className="font-display text-sm font-bold text-brand-green uppercase tracking-wider">
            2026 prices (IDR)
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full table-fixed text-sm text-left">
            <thead>
              <tr className="border-b border-brand-green/10 text-brand-green-light">
                <th className="w-1/2 px-3 py-2.5 font-semibold sm:w-[38%] sm:px-4">Option</th>
                <th className="w-1/2 px-3 py-2.5 font-semibold sm:w-[32%] sm:px-4">Price</th>
                <th className="hidden px-4 py-2.5 font-semibold sm:table-cell sm:w-[30%]">Notes</th>
              </tr>
            </thead>
            <tbody>
              {JEEP_PRICE_ROWS.map((row) => (
                <tr key={row.option} className="border-b border-brand-green/5 last:border-0">
                  <td className="break-words px-3 py-2.5 font-semibold text-brand-green sm:px-4">
                    {row.option}
                  </td>
                  <td className="break-words px-3 py-2.5 text-brand-green sm:px-4 sm:whitespace-nowrap">
                    {row.price}
                  </td>
                  <td className="hidden px-4 py-2.5 text-brand-green-light sm:table-cell">
                    {row.notes}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {JEEP_GEO_FAQS.map((item) => (
          <article
            key={item.q}
            className="geo-answer-block jeep-geo-answer rounded-2xl border border-brand-green/10 bg-sand/40 p-5"
          >
            <h3 className="font-bold text-brand-green mb-2 text-base leading-snug">{item.q}</h3>
            <p className="text-sm text-brand-green-light leading-relaxed">{item.a}</p>
          </article>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <Link
          href="/tours/batur-sunrise-jeep-tour"
          className="inline-flex items-center justify-center rounded-full bg-brand-green px-5 py-2.5 text-sm font-bold text-white hover:bg-brand-green-light transition-colors"
        >
          Book Private Jeep
        </Link>
        <Link
          href="/tours/balinese-cooking-class"
          className="inline-flex items-center justify-center rounded-full border border-brand-green/20 px-5 py-2.5 text-sm font-semibold text-brand-green hover:bg-brand-green/5 transition-colors"
        >
          Pair with Tumang cooking
        </Link>
      </div>

      <p className="text-sm text-brand-green-light">
        Later the same trip:{' '}
        <Link
          href="/tours/ubud-ricefield-cycling-tour"
          className="font-semibold text-brand-green underline underline-offset-2 hover:text-brand-green-light"
        >
          Pejeng ricefield cycling
        </Link>
        . Message{' '}
        <WhatsAppContactLink
          pageUrl="/tours/batur-sunrise-jeep-tour"
          className="font-semibold text-brand-green underline underline-offset-2 hover:text-brand-green-light"
        >
          WhatsApp
        </WhatsAppContactLink>{' '}
        with your guest count for the exact per-person quote.
      </p>
    </section>
  )
}
