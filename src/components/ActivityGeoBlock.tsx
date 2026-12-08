import Link from 'next/link'
import {
  ACTIVITY_GEO_UPDATED,
  getActivityGeo,
} from '@/data/activityGeo'
import { getQueryAliasLine } from '@/data/activityKeywords'
import { MOTORBIKE_TRIP_SLUG } from '@/data/motorbikeTrip'

type Props = {
  slug: string
}

/** Answer-first SSR block for activity GEO / AI citability + booking CTA */
export default function ActivityGeoBlock({ slug }: Props) {
  const geo = getActivityGeo(slug)
  if (!geo) return null
  const queryAliases = getQueryAliasLine(slug)
  const isMotorbike = slug === MOTORBIKE_TRIP_SLUG
  const isRafting = slug === 'whitewater-rafting'
  const isGriya = slug === 'griya-beji-waterfall'

  return (
    <section
      id={`${slug}-geo`}
      aria-labelledby={`${slug}-geo-heading`}
      className="rounded-3xl border border-brand-green/10 bg-white p-6 md:p-8 shadow-sm space-y-8"
    >
      <div>
        <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-accent-gold-dark mb-2">
          Quick answer · Updated {ACTIVITY_GEO_UPDATED}
        </p>
        <h2
          id={`${slug}-geo-heading`}
          className="font-display text-2xl md:text-3xl font-bold text-brand-green uppercase leading-tight mb-3"
        >
          {geo.heading}
        </h2>
        <p className={`geo-tldr activity-geo-tldr text-brand-green-light leading-relaxed${isMotorbike ? ' motorbike-geo-tldr' : ''}${isRafting ? ' rafting-geo-tldr' : ''}${isGriya ? ' griya-geo-tldr' : ''}`}>
          {geo.tldr}
        </p>
        {queryAliases ? (
          <p className="mt-3 text-xs text-brand-green-light/80 leading-relaxed">
            <span className="font-semibold text-brand-green">Travelers also search: </span>
            {queryAliases}
          </p>
        ) : null}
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
              {geo.priceRows.map((row) => (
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
        {geo.faqs.map((item) => (
          <article
            key={item.q}
            className={`geo-answer-block activity-geo-answer rounded-2xl border border-brand-green/10 bg-sand/40 p-5${isMotorbike ? ' motorbike-geo-answer' : ''}${isRafting ? ' rafting-geo-answer' : ''}${isGriya ? ' griya-geo-answer' : ''}`}
          >
            <h3 className="font-bold text-brand-green mb-2 text-base leading-snug">{item.q}</h3>
            <p className="text-sm text-brand-green-light leading-relaxed">{item.a}</p>
          </article>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <Link
          href={geo.bookHref}
          {...(/^https?:\/\//.test(geo.bookHref)
            ? { target: '_blank', rel: 'noopener noreferrer' }
            : {})}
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

      {geo.extraNote ? (
        <p className="text-sm text-brand-green-light">{geo.extraNote}</p>
      ) : null}
    </section>
  )
}
