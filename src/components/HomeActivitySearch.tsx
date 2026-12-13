"use client"

import React, { useState, useRef, useEffect } from "react"
import { createPortal } from "react-dom"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { Search, ArrowRight, X } from "lucide-react"
import { searchTours, type Tour } from "@/data/tours"
import { useJapaneseLocale } from "@/hooks/useJapaneseLocale"
import {
  cardUi,
  tourCategoryLabel,
  tourDisplayTitle,
} from "@/lib/tourLocale"

type Props = {
  className?: string
}

const QUICK_SEARCHES = [
  { label: "ATV", query: "ATV" },
  { label: "Jeep", query: "jeep" },
  { label: "Cooking", query: "cooking" },
  { label: "Dirt bike", query: "dirt bike" },
  { label: "Melukat", query: "melukat" },
  { label: "Cycling", query: "cycling" },
] as const

function useIsMobileSearch() {
  const [isMobile, setIsMobile] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)")
    const apply = () => setIsMobile(mq.matches)
    apply()
    mq.addEventListener("change", apply)
    return () => mq.removeEventListener("change", apply)
  }, [])
  return isMobile
}

function SearchResultsList({
  query,
  results,
  activeIndex,
  onSelect,
  onBrowse,
  onQuickChip,
  onHover,
  isJa,
}: {
  query: string
  results: Tour[]
  activeIndex: number
  onSelect: (tour: Tour) => void
  onBrowse: () => void
  onQuickChip?: (chipQuery: string) => void
  onHover?: (index: number) => void
  isJa: boolean
}) {
  const ui = cardUi(isJa)
  if (query.trim().length < 2) {
    return (
      <div className="p-4">
        <p className="mb-3 text-[11px] font-bold uppercase tracking-wider text-brand-green-light">
          {isJa ? "人気の検索" : "Popular searches"}
        </p>
        <div className="flex flex-wrap gap-2">
          {QUICK_SEARCHES.map((chip) => (
            <button
              key={chip.label}
              type="button"
              onClick={() => onQuickChip?.(chip.query)}
              className="min-h-11 rounded-full border border-brand-green/12 bg-sand px-4 py-2.5 text-sm font-semibold text-brand-green"
            >
              {chip.label}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={onBrowse}
          className="mt-4 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-accent-gold-dark"
        >
          {isJa ? "すべての体験を見る" : "Browse all experiences"}
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    )
  }

  if (results.length === 0) {
    return (
      <div className="px-4 py-5">
        <p className="text-sm text-brand-green-light">
          {isJa
            ? `「${query.trim()}」に一致する結果がありません。`
            : `No exact match for “${query.trim()}”.`}
        </p>
        <button
          type="button"
          onClick={onBrowse}
          className="mt-3 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-accent-gold-dark"
        >
          {isJa ? "すべての体験を見る" : "Browse all experiences"}
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    )
  }

  return (
    <>
      <ul className="py-1" lang={isJa ? "ja" : undefined}>
        {results.map((tour, index) => (
          <li key={tour.id}>
            <button
              type="button"
              onClick={() => onSelect(tour)}
              onMouseEnter={() => onHover?.(index)}
              className={`flex w-full items-center gap-3 px-4 py-3.5 text-left transition-colors ${
                activeIndex === index ? "bg-sand" : "hover:bg-sand"
              }`}
            >
              <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-brand-green/5">
                <Image
                  src={tour.heroImage.url}
                  alt=""
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[15px] font-semibold text-brand-green">
                  {tourDisplayTitle(tour, isJa)}
                </span>
                <span className="mt-0.5 block truncate text-xs text-brand-green-light">
                  {tourCategoryLabel(tour.category, isJa)}
                  {tour.area ? ` · ${tour.area}` : ""} · {ui.from} IDR{" "}
                  {tour.basePrice.toLocaleString("id-ID")}
                </span>
              </span>
              <ArrowRight className="h-4 w-4 shrink-0 text-brand-green-light" aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>
      <div className="border-t border-brand-green/8 px-4 py-3">
        <button
          type="button"
          onClick={onBrowse}
          className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 text-sm font-semibold text-accent-gold-dark"
        >
          {isJa ? "すべての一致を見る" : "See all matches"}
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </>
  )
}

export default function HomeActivitySearch({ className = "" }: Props) {
  const router = useRouter()
  const { isJa } = useJapaneseLocale()
  const isMobile = useIsMobileSearch()
  const [query, setQuery] = useState("")
  const [results, setResults] = useState<Tour[]>([])
  const [open, setOpen] = useState(false)
  const [sheetOpen, setSheetOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)
  const [mounted, setMounted] = useState(false)
  const wrapRef = useRef<HTMLFormElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const sheetInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!sheetOpen) return
    const previous = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const t = window.setTimeout(() => sheetInputRef.current?.focus(), 50)
    return () => {
      document.body.style.overflow = previous
      window.clearTimeout(t)
    }
  }, [sheetOpen])

  useEffect(() => {
    function onOutside(e: MouseEvent | TouchEvent) {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false)
        setActiveIndex(-1)
      }
    }
    if (!isMobile) {
      document.addEventListener("mousedown", onOutside)
      document.addEventListener("touchstart", onOutside)
      return () => {
        document.removeEventListener("mousedown", onOutside)
        document.removeEventListener("touchstart", onOutside)
      }
    }
  }, [isMobile])

  const runSearch = (value: string) => {
    setQuery(value)
    setResults(searchTours(value, 8))
    setActiveIndex(-1)
    if (!isMobile) setOpen(true)
  }

  const closeSheet = () => {
    setSheetOpen(false)
    setActiveIndex(-1)
  }

  const goTo = (tour: Tour) => {
    setOpen(false)
    closeSheet()
    setQuery(tour.title)
    router.push(`/tours/${tour.slug}`)
  }

  const browseAll = (q?: string) => {
    const term = (q ?? query).trim()
    setOpen(false)
    closeSheet()
    router.push(term ? `/experiences?q=${encodeURIComponent(term)}` : "/experiences")
  }

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (activeIndex >= 0 && results[activeIndex]) {
      goTo(results[activeIndex])
      return
    }
    if (results[0]) {
      goTo(results[0])
      return
    }
    browseAll()
  }

  const openMobileSheet = () => {
    setResults(query.trim().length >= 2 ? searchTours(query, 8) : [])
    setSheetOpen(true)
  }

  const handleQuickChip = (chipQuery: string) => {
    runSearch(chipQuery)
    sheetInputRef.current?.focus()
  }

  const desktopPanel =
    open && !isMobile ? (
      <div className="absolute left-0 right-0 top-[calc(100%+0.5rem)] z-[90] overflow-hidden rounded-2xl border border-brand-green/10 bg-white shadow-xl">
        <SearchResultsList
          query={query}
          results={results}
          activeIndex={activeIndex}
          onSelect={goTo}
          onBrowse={() => browseAll()}
          onQuickChip={(chipQuery) => {
            runSearch(chipQuery)
            inputRef.current?.focus()
          }}
          onHover={setActiveIndex}
          isJa={isJa}
        />
      </div>
    ) : null

  const mobileSheet =
    mounted && sheetOpen && isMobile
      ? createPortal(
          <div
            className="fixed inset-0 z-[200] flex flex-col bg-sand"
            role="dialog"
            aria-modal="true"
            aria-label="Search activities"
          >
            <div className="border-b border-brand-green/10 bg-white px-3 pb-3 pt-[max(0.75rem,env(safe-area-inset-top))] shadow-sm">
              <form onSubmit={onSubmit} className="flex items-center gap-2" role="search">
                <button
                  type="button"
                  onClick={closeSheet}
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-brand-green hover:bg-sand"
                  aria-label="Close search"
                >
                  <X className="h-5 w-5" />
                </button>
                <div className="relative min-w-0 flex-1">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-green-light" />
                  <input
                    ref={sheetInputRef}
                    type="search"
                    enterKeyHint="search"
                    value={query}
                    onChange={(e) => runSearch(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Escape") closeSheet()
                    }}
                    placeholder="Try ATV, jeep, cooking…"
                    autoComplete="off"
                    autoCorrect="off"
                    spellCheck={false}
                    className="h-12 w-full rounded-full border border-brand-green/12 bg-sand pl-10 pr-4 text-base text-brand-green outline-none placeholder:text-brand-green-light/70 [&::-webkit-search-cancel-button]:appearance-none"
                  />
                </div>
                <button
                  type="submit"
                  className="btn-gold-shimmer flex h-11 shrink-0 items-center justify-center rounded-full px-4 text-sm font-bold uppercase tracking-wider"
                >
                  Go
                </button>
              </form>
            </div>

            <div className="flex-1 overflow-y-auto overscroll-contain bg-white [padding-bottom:max(1rem,env(safe-area-inset-bottom))]">
              {query.trim().length < 2 ? (
                <div className="p-4">
                  <p className="mb-3 text-[11px] font-bold uppercase tracking-wider text-brand-green-light">
                    Popular searches
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {QUICK_SEARCHES.map((chip) => (
                      <button
                        key={chip.label}
                        type="button"
                        onClick={() => handleQuickChip(chip.query)}
                        className="min-h-11 rounded-full border border-brand-green/12 bg-sand px-4 py-2.5 text-sm font-semibold text-brand-green"
                      >
                        {chip.label}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => browseAll("")}
                    className="mt-5 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-accent-gold-dark"
                  >
                    Browse all experiences
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              ) : (
                <SearchResultsList
                  query={query}
                  results={results}
                  activeIndex={activeIndex}
                  onSelect={goTo}
                  onBrowse={() => browseAll()}
                  isJa={isJa}
                />
              )}
            </div>
          </div>,
          document.body,
        )
      : null

  return (
    <>
      <form
        ref={wrapRef}
        onSubmit={onSubmit}
        className={`relative w-full max-w-xl ${className}`}
        role="search"
      >
        <label htmlFor="home-activity-search" className="sr-only">
          Search Bali activities and tours
        </label>
        <div className="flex items-stretch overflow-hidden rounded-full border border-white/40 bg-white/95 shadow-[0_12px_40px_rgba(10,22,40,0.28)]">
          <div className="relative min-w-0 flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 z-[1] h-4 w-4 -translate-y-1/2 text-brand-green-light md:left-4" />
            {/* Mobile trigger — opens full-screen search sheet */}
            <button
              type="button"
              onClick={openMobileSheet}
              className="flex h-12 w-full items-center truncate pl-10 pr-3 text-left text-base text-brand-green-light/80 md:hidden"
            >
              {query.trim() || "Try ATV, jeep, cooking, dirt bike…"}
            </button>
            {/* Desktop inline search */}
            <input
              ref={inputRef}
              id="home-activity-search"
              type="search"
              enterKeyHint="search"
              value={query}
              onChange={(e) => runSearch(e.target.value)}
              onFocus={() => {
                if (!isMobile) setOpen(true)
              }}
              onKeyDown={(e) => {
                if (e.key === "Escape") {
                  setOpen(false)
                  setActiveIndex(-1)
                  inputRef.current?.blur()
                  return
                }
                if (query.trim().length < 2 || results.length === 0) return
                if (e.key === "ArrowDown") {
                  e.preventDefault()
                  setActiveIndex((i) => (i + 1) % results.length)
                } else if (e.key === "ArrowUp") {
                  e.preventDefault()
                  setActiveIndex((i) => (i <= 0 ? results.length - 1 : i - 1))
                }
              }}
              placeholder="Try ATV, jeep, cooking, dirt bike…"
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              className="hidden h-14 w-full bg-transparent py-3 pl-11 pr-3 text-base text-brand-green outline-none placeholder:text-brand-green-light/70 md:block [&::-webkit-search-cancel-button]:appearance-none"
            />
          </div>
          <button
            type="button"
            onClick={() => {
              if (window.matchMedia("(max-width: 767px)").matches) {
                openMobileSheet()
              } else {
                wrapRef.current?.requestSubmit()
              }
            }}
            className="btn-gold-shimmer m-1.5 flex h-9 w-9 shrink-0 items-center justify-center self-center rounded-full md:h-11 md:w-auto md:min-w-[5.75rem] md:px-6 md:px-7"
            aria-label="Search"
          >
            <Search className="h-4 w-4 md:hidden" aria-hidden="true" />
            <span className="hidden text-sm font-bold uppercase tracking-wider md:inline">
              Search
            </span>
          </button>
        </div>

        {desktopPanel}
      </form>
      {mobileSheet}
    </>
  )
}
