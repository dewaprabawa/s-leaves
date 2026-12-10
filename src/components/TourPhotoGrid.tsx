"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react"
import { createPortal } from "react-dom"
import Image from "next/image"
import { ChevronLeft, ChevronRight, LayoutGrid, X } from "lucide-react"

type Photo = { url: string; alt: string }

type TourPhotoGridProps = {
  photos: Photo[]
  /** Always one sideways row. The default grid wraps once there are a few photos. */
  variant?: "grid" | "strip"
}

function uniquePhotos(photos: Photo[]): Photo[] {
  const seen = new Set<string>()
  return photos.filter((photo) => {
    if (seen.has(photo.url)) return false
    seen.add(photo.url)
    return true
  })
}

function PhotoLightbox({
  photos,
  openIndex,
  onClose,
  onStep,
}: {
  photos: Photo[]
  openIndex: number
  onClose: () => void
  onStep: (step: number) => void
}) {
  const touchStartX = useRef<number | null>(null)
  const active = photos[openIndex]
  const count = photos.length
  if (!active) return null

  return createPortal(
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black/90 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={active.alt}
      onClick={onClose}
      onTouchStart={(event) => {
        touchStartX.current = event.touches[0]?.clientX ?? null
      }}
      onTouchEnd={(event) => {
        const start = touchStartX.current
        const end = event.changedTouches[0]?.clientX
        touchStartX.current = null
        if (start === null || end === undefined || Math.abs(end - start) < 40) return
        onStep(end < start ? 1 : -1)
      }}
    >
      <button
        type="button"
        onClick={onClose}
        className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
        aria-label="Close photo"
      >
        <X className="h-6 w-6" />
      </button>
      {count > 1 ? (
        <>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation()
              onStep(-1)
            }}
            className="absolute left-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 sm:left-4"
            aria-label="Previous photo"
          >
            <ChevronLeft className="h-7 w-7" />
          </button>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation()
              onStep(1)
            }}
            className="absolute right-2 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 sm:right-4"
            aria-label="Next photo"
          >
            <ChevronRight className="h-7 w-7" />
          </button>
        </>
      ) : null}
      <figure className="flex w-full max-w-3xl flex-col gap-3" onClick={(event) => event.stopPropagation()}>
        <div className="relative h-[70vh] w-full">
          <Image
            key={active.url}
            src={active.url}
            alt={active.alt}
            fill
            sizes="(max-width: 768px) 100vw, 768px"
            className="object-contain"
          />
        </div>
        <figcaption className="text-center text-xs text-white/80">
          {active.alt} · {openIndex + 1}/{count}
        </figcaption>
      </figure>
    </div>,
    document.body,
  )
}

function usePhotoViewer(count: number) {
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const close = useCallback(() => setOpenIndex(null), [])
  const show = useCallback(
    (step: number) =>
      setOpenIndex((current) => (current === null ? current : (current + step + count) % count)),
    [count],
  )

  useEffect(() => {
    if (openIndex === null) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [openIndex])

  useEffect(() => {
    if (openIndex === null) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") close()
      if (event.key === "ArrowRight") show(1)
      if (event.key === "ArrowLeft") show(-1)
    }
    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [openIndex, close, show])

  return { openIndex, setOpenIndex, close, show }
}

/** Airbnb-style mosaic: one large photo and up to four beside it, with Show all photos. */
export function TourPhotoMosaic({
  photos,
  children,
}: {
  photos: Photo[]
  children?: ReactNode
}) {
  const list = uniquePhotos(photos)
  const { openIndex, setOpenIndex, close, show } = usePhotoViewer(list.length)
  if (list.length === 0) return null

  const [hero, ...rest] = list
  const side = rest.slice(0, 4)
  const showAll = list.length > 1

  return (
    <>
      <div className="relative grid grid-cols-1 gap-2 md:grid-cols-2">
        <div className="relative h-72 overflow-hidden rounded-2xl md:h-[28rem]">
          <button
            type="button"
            onClick={() => setOpenIndex(0)}
            className="absolute inset-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold"
            aria-label={`View larger photo: ${hero.alt}`}
          >
            <Image
              src={hero.url}
              alt={hero.alt}
              fill
              preload
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </button>
          {children ? <div className="pointer-events-none absolute inset-0 z-10">{children}</div> : null}
          {/* Mobile: button on hero so it isn’t cramped on a tiny side tile */}
          {showAll ? (
            <button
              type="button"
              onClick={() => setOpenIndex(0)}
              className="absolute bottom-3 right-3 z-20 inline-flex h-10 items-center gap-1.5 rounded-full border border-black/10 bg-white px-3 text-xs font-semibold text-brand-green shadow-md md:hidden"
            >
              <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
              Show all photos
            </button>
          ) : null}
        </div>
        {side.length ? (
          <div className={`relative grid grid-cols-2 gap-2 ${side.length > 2 ? "h-72 grid-rows-2 md:h-[28rem]" : "h-36 md:h-[28rem]"}`}>
            {side.map((photo, index) => {
              const photoIndex = index + 1
              return (
                <div key={photo.url} className="relative h-full min-h-0 overflow-hidden rounded-2xl">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(photoIndex)}
                    className="absolute inset-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold"
                    aria-label={`View larger photo: ${photo.alt}`}
                  >
                    <Image
                      src={photo.url}
                      alt={photo.alt}
                      fill
                      quality={70}
                      sizes="(max-width: 767px) calc(50vw - 1.75rem), 220px"
                      className="object-cover"
                    />
                  </button>
                </div>
              )
            })}
            {/* Desktop: Airbnb-style control on the mosaic corner */}
            {showAll ? (
              <button
                type="button"
                onClick={() => setOpenIndex(0)}
                className="absolute bottom-3 right-3 z-20 hidden h-11 items-center gap-2 rounded-lg border border-black/10 bg-white px-3 text-sm font-semibold text-brand-green shadow-sm hover:bg-sand-dark md:inline-flex"
              >
                <LayoutGrid className="h-4 w-4" aria-hidden="true" />
                Show all photos
              </button>
            ) : null}
          </div>
        ) : null}
      </div>
      {openIndex !== null ? (
        <PhotoLightbox photos={list} openIndex={openIndex} onClose={close} onStep={show} />
      ) : null}
    </>
  )
}

/** Small tap-to-enlarge photo grid shown under a tour hero image. */
export default function TourPhotoGrid({ photos, variant = "grid" }: TourPhotoGridProps) {
  const { openIndex, setOpenIndex, close, show } = usePhotoViewer(photos.length)
  if (photos.length === 0) return null

  return (
    <>
      <div
        className={
          variant === "strip"
            ? "flex gap-3 overflow-x-auto pb-1 snap-x snap-mandatory"
            : "grid grid-cols-4 gap-2 sm:gap-2.5 lg:grid-cols-7"
        }
      >
        {photos.map((photo, idx) => (
          <button
            key={photo.url}
            type="button"
            onClick={() => setOpenIndex(idx)}
            className={
              variant === "strip"
                ? "group relative aspect-[4/3] w-40 shrink-0 snap-start overflow-hidden rounded-2xl border border-brand-green/10 shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold sm:w-48"
                : "group relative aspect-square w-full overflow-hidden rounded-xl border border-brand-green/10 shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-gold"
            }
            aria-label={`View larger photo: ${photo.alt}`}
          >
            <Image
              src={photo.url}
              alt={photo.alt}
              fill
              sizes={variant === "strip" ? "192px" : "(max-width: 1024px) 25vw, 140px"}
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </button>
        ))}
      </div>
      {openIndex !== null ? (
        <PhotoLightbox photos={photos} openIndex={openIndex} onClose={close} onStep={show} />
      ) : null}
    </>
  )
}
