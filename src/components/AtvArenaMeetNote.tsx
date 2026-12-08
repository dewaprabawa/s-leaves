"use client"

import { useCallback, useEffect, useState } from "react"
import { createPortal } from "react-dom"
import Image from "next/image"
import { MapPin, X, ZoomIn } from "lucide-react"
import { ACTIVITY_BASE, CORPORATE_OFFICE } from "@/lib/locations"

const ARENA_ENTRANCE = {
  src: "/images/adventures/atv-arena-entrance-sedang.jpg",
  alt: "Road entrance to the All New Bali Adventure ATV arena on Jl. Raya Krasan, Sedang",
  width: 765,
  height: 1020,
}

type AtvArenaMeetNoteProps = {
  compact?: boolean
  className?: string
}

/**
 * Guest-facing warning: ATV starts at All New Bali Adventure, not the office.
 */
export default function AtvArenaMeetNote({
  compact = false,
  className = "",
}: AtvArenaMeetNoteProps) {
  const [open, setOpen] = useState(false)
  const close = useCallback(() => setOpen(false), [])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close()
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", onKey)
    }
  }, [open, close])

  return (
    <aside
      className={`rounded-2xl border-2 border-accent-gold bg-accent-gold/10 ${compact ? "p-3" : "p-4 md:p-5"} ${className}`}
      role="note"
      aria-label="ATV meet point is All New Bali Adventure, not the office"
    >
      <figure className={compact ? "mb-2" : "mb-3"}>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="group relative block w-full overflow-hidden rounded-xl text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-gold"
          aria-label={`View larger photo: ${ARENA_ENTRANCE.alt}`}
        >
          <Image
            src={ARENA_ENTRANCE.src}
            alt={ARENA_ENTRANCE.alt}
            width={ARENA_ENTRANCE.width}
            height={ARENA_ENTRANCE.height}
            className={`w-full object-cover transition-transform duration-300 group-hover:scale-[1.02] ${
              compact
                ? "h-36 object-[center_40%] sm:h-40"
                : "mx-auto h-48 max-w-sm object-center sm:h-56"
            }`}
            sizes={compact ? "(max-width: 1023px) 100vw, 320px" : "(min-width: 768px) 384px, 100vw"}
          />
          <span className="pointer-events-none absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full bg-black/55 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white backdrop-blur-sm">
            <ZoomIn className="h-3 w-3" />
            Tap to enlarge
          </span>
        </button>
        <figcaption className={`text-brand-green-light ${compact ? "mt-1 text-[10px]" : "mt-1.5 text-xs"}`}>
          The ATV arena entrance on Jl. Raya Krasan, Sedang.
        </figcaption>
      </figure>
      <p className="text-[10px] font-black uppercase tracking-[0.14em] text-accent-gold-dark">
        Meet here — not the office
      </p>
      <p className={`font-bold text-brand-green leading-snug ${compact ? "mt-1 text-sm" : "mt-1.5 text-base"}`}>
        The ATV arena is All New Bali Adventure in Sedang.
      </p>
      <p className={`text-brand-green-light leading-relaxed ${compact ? "mt-1 text-xs" : "mt-2 text-sm"}`}>
        Self-meet at <strong className="text-brand-green">{ACTIVITY_BASE.formatted}</strong>. Do{" "}
        <strong className="text-brand-green">not</strong> go to the office at{" "}
        {CORPORATE_OFFICE.formatted} — that pin is Google Business / admin only. There is no ATV
        track there. Hotel pickup is IDR 400,000, or open the arena map.
      </p>
      <a
        href={ACTIVITY_BASE.mapUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={`inline-flex items-center gap-1.5 font-bold text-brand-green underline-offset-2 hover:underline ${compact ? "mt-2 text-xs" : "mt-3 text-sm"}`}
      >
        <MapPin className={compact ? "h-3.5 w-3.5" : "h-4 w-4"} />
        Open All New Bali Adventure pin
      </a>

      {open
        ? createPortal(
            <div
              className="fixed inset-0 z-[200] flex items-center justify-center bg-black/90 p-4"
              role="dialog"
              aria-modal="true"
              aria-label={ARENA_ENTRANCE.alt}
              onClick={close}
            >
              <button
                type="button"
                onClick={close}
                className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
                aria-label="Close photo"
              >
                <X className="h-6 w-6" />
              </button>
              <figure
                className="flex w-full max-w-3xl flex-col gap-3"
                onClick={(event) => event.stopPropagation()}
              >
                <div className="relative h-[75vh] w-full">
                  <Image
                    src={ARENA_ENTRANCE.src}
                    alt={ARENA_ENTRANCE.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 768px"
                    className="object-contain"
                    priority
                  />
                </div>
                <figcaption className="text-center text-xs text-white/80">
                  {ARENA_ENTRANCE.alt}
                </figcaption>
              </figure>
            </div>,
            document.body,
          )
        : null}
    </aside>
  )
}
