"use client"

import React, { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { useCurrency, type Currency } from "@/context/CurrencyContext"
import { Search, Globe, Heart, Menu, X, Compass } from "lucide-react"
import { searchTours, type Tour } from "@/data/tours"
import LocaleToggle from "@/components/LocaleToggle"
import { useJapaneseLocale } from "@/hooks/useJapaneseLocale"
import { tourDisplayDuration, tourDisplayTitle } from "@/lib/tourLocale"

type Props = {
  siteName: string
  logoUrl?: string
}

export default function HeaderClient({ siteName, logoUrl }: Props) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { isJa } = useJapaneseLocale()
  const { currency, setCurrency, currencySymbol } = useCurrency()
  
  const [isCurrencyOpen, setIsCurrencyOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState(
    searchParams.get("q") || searchParams.get("search") || "",
  )
  const [wishlistCount, setWishlistCount] = useState(0)
  
  const [suggestions, setSuggestions] = useState<Tour[]>([])
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [showMobileSuggestions, setShowMobileSuggestions] = useState(false)
  const desktopDropdownRef = useRef<HTMLFormElement>(null)
  const mobileDropdownRef = useRef<HTMLFormElement>(null)

  // Sync search input with URL search parameters
  useEffect(() => {
    setSearchQuery(searchParams.get("q") || searchParams.get("search") || "")
  }, [searchParams])

  // Fetch wishlist count from localStorage
  useEffect(() => {
    const updateCount = () => {
      try {
        const list = JSON.parse(localStorage.getItem("s_leaves_wishlist") || "[]")
        setWishlistCount(list.length)
      } catch (e) {
        setWishlistCount(0)
      }
    }
    
    updateCount()
    window.addEventListener("wishlist_updated", updateCount)
    window.addEventListener("storage", updateCount)
    return () => {
      window.removeEventListener("wishlist_updated", updateCount)
      window.removeEventListener("storage", updateCount)
    }
  }, [])

  // Close suggestions if clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (desktopDropdownRef.current && !desktopDropdownRef.current.contains(event.target as Node)) {
        setShowSuggestions(false)
      }
      if (mobileDropdownRef.current && !mobileDropdownRef.current.contains(event.target as Node)) {
        setShowMobileSuggestions(false)
      }
    }
    document.addEventListener("mousedown", handleClickOutside)
    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [])

  const handleSearchChange = (val: string, isMobile: boolean) => {
    setSearchQuery(val)
    if (val.trim().length >= 2) {
      const next = searchTours(val, 6)
      setSuggestions(next)
      if (isMobile) {
        setShowMobileSuggestions(true)
        setShowSuggestions(false)
      } else {
        setShowSuggestions(true)
        setShowMobileSuggestions(false)
      }
    } else {
      setSuggestions([])
      setShowSuggestions(false)
      setShowMobileSuggestions(false)
    }
  }

  const selectSuggestion = (tour: Tour) => {
    setSearchQuery(tour.title)
    setShowSuggestions(false)
    setShowMobileSuggestions(false)
    setIsMobileMenuOpen(false)
    router.push(`/tours/${tour.slug}`)
  }

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setShowSuggestions(false)
    setShowMobileSuggestions(false)
    setIsMobileMenuOpen(false)
    if (suggestions[0]) {
      router.push(`/tours/${suggestions[0].slug}`)
      return
    }
    const q = searchQuery.trim()
    router.push(q ? `/experiences?q=${encodeURIComponent(q)}` : "/experiences")
  }

  const selectCurrency = (c: Currency) => {
    setCurrency(c)
    setIsCurrencyOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-white/90 dark:bg-gray-950/90 border-b border-gray-200/80 dark:border-gray-800/80 shadow-sm transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        
        {/* Left Side: Brand Logo */}
        <div className="flex items-center gap-6 shrink-0">
          <Link href="/" className="font-bold text-xl tracking-tight flex items-center gap-2 group">
            <img 
              src={logoUrl || "/logo.png"} 
              alt={`${siteName} Logo`} 
              width={40}
              height={40}
              className="h-10 w-10 rounded-full object-cover shrink-0 transition-transform duration-200 group-hover:scale-105"
            />
            <span className="bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-200 bg-clip-text text-transparent font-extrabold group-hover:text-accent-gold-dark transition-colors">
              {siteName}
            </span>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-semibold text-brand-green-light dark:text-gray-300">
            <Link href="/tours/bali-atv-adventure" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors font-bold">ATV Tours</Link>
            <Link href="/tours" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">All Tours</Link>
            <Link href="/transfers" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Transfers</Link>
            <Link href="/about" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">About Us</Link>
            <Link href="/contact" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">Contact</Link>
          </nav>
        </div>

        {/* Center: Search Bar */}
        <form 
          ref={desktopDropdownRef}
          onSubmit={handleSearchSubmit} 
          className="relative z-40 hidden max-w-md flex-1 md:flex"
          role="search"
        >
          <div className="relative w-full">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-green-light" />
            <input
              type="search"
              enterKeyHint="search"
              placeholder="Search ATV, jeep, cooking…"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value, false)}
              onFocus={() => {
                if (searchQuery.trim().length >= 2 && suggestions.length > 0) {
                  setShowSuggestions(true)
                }
              }}
              autoComplete="off"
              className="w-full rounded-full border border-transparent bg-sand py-2.5 pl-10 pr-4 text-sm text-brand-green outline-none transition-all placeholder:text-brand-green-light/70 focus:border-accent-gold focus:bg-white focus:ring-2 focus:ring-accent-gold/20"
            />
          </div>

          {showSuggestions && suggestions.length > 0 && (
            <div className="absolute left-0 right-0 top-full z-50 mt-2 max-h-[min(70vh,24rem)] overflow-y-auto rounded-2xl border border-brand-green/10 bg-white shadow-xl">
              {suggestions.map((tour) => (
                <button
                  key={tour.id}
                  type="button"
                  onClick={() => selectSuggestion(tour)}
                  className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-accent-gold/8"
                >
                  <Compass className="h-4 w-4 shrink-0 text-accent-gold" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-bold text-brand-green">
                      {tourDisplayTitle(tour, isJa)}
                    </span>
                    <span className="mt-0.5 block text-xs text-brand-green-light">
                      {tourDisplayDuration(tour, isJa)} · {isJa ? "〜" : "from"} IDR{" "}
                      {tour.basePrice.toLocaleString("id-ID")}
                    </span>
                  </span>
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  setShowSuggestions(false)
                  router.push(
                    searchQuery.trim()
                      ? `/experiences?q=${encodeURIComponent(searchQuery.trim())}`
                      : "/experiences",
                  )
                }}
                className="w-full border-t border-brand-green/8 px-4 py-3 text-left text-sm font-semibold text-accent-gold-dark hover:bg-sand"
              >
                See all matches
              </button>
            </div>
          )}
        </form>

        {/* Right Side: Utils & Actions */}
        <div className="flex items-center gap-3 shrink-0 sm:gap-4">
          <LocaleToggle compact className="hidden sm:inline-flex" />

          {/* Wishlist Link */}
          <Link 
            href="/tours?wishlist=true" 
            className="p-2 text-brand-green-light dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors relative"
            aria-label="View Wishlist"
          >
            <Heart className="w-5 h-5" />
            {wishlistCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4.5 h-4.5 bg-accent-gold text-white rounded-full text-[10px] font-bold flex items-center justify-center animate-pulse">
                {wishlistCount}
              </span>
            )}
          </Link>

          {/* Currency Switcher */}
          <div className="relative">
            <button
              onClick={() => setIsCurrencyOpen(!isCurrencyOpen)}
              className="flex items-center gap-1.5 px-3 py-2 text-sm font-semibold text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg border border-brand-green/15 transition-all cursor-pointer"
            >
              <Globe className="w-4 h-4 text-brand-green-light" />
              <span>{currency} ({currencySymbol})</span>
            </button>

            {isCurrencyOpen && (
              <>
                <div 
                  className="fixed inset-0 z-10" 
                  onClick={() => setIsCurrencyOpen(false)}
                />
                <div className="absolute right-0 mt-2 w-40 bg-white border border-gray-250 dark:border-gray-850 rounded-xl shadow-xl z-20 py-1.5 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="px-3 py-1 text-[10px] font-black uppercase text-brand-green-light tracking-wider">
                    Select Currency
                  </div>
                  {(["USD", "EUR", "IDR"] as Currency[]).map((c) => (
                    <button
                      key={c}
                      onClick={() => selectCurrency(c)}
                      className={`w-full text-left px-4 py-2 text-sm font-semibold flex items-center justify-between ${
                        currency === c 
                          ? "bg-accent-gold/10 text-accent-gold-dark" 
                          : "text-gray-700 dark:text-gray-200 hover:bg-sand dark:hover:bg-gray-800"
                      } transition-colors cursor-pointer`}
                    >
                      <span>{c === "USD" ? "US Dollar" : c === "EUR" ? "Euro" : "Indonesian Rupiah"}</span>
                      <span className="text-xs text-gray-450 font-bold">{c}</span>
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Admin Panel Button */}
          <Link
            href="/admin"
            className="hidden md:inline-flex items-center justify-center rounded-xl bg-gray-900 dark:bg-gray-100 hover:bg-gray-850 dark:hover:bg-white text-white dark:text-gray-950 px-4 py-2 text-sm font-semibold transition-all shadow-sm shadow-gray-950/10"
          >
            Admin Panel
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 text-gray-650 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg lg:hidden transition-colors"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-t border-gray-250/50 dark:border-gray-800 bg-sand px-6 py-6 space-y-6 animate-in slide-in-from-top duration-200">
          
          {/* Mobile Search */}
          <form 
            ref={mobileDropdownRef}
            onSubmit={handleSearchSubmit} 
            className="relative z-45 w-full"
            role="search"
          >
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brand-green-light" />
            <input
              type="search"
              enterKeyHint="search"
              placeholder="Search ATV, jeep, cooking…"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value, true)}
              onFocus={() => {
                if (searchQuery.trim().length >= 2 && suggestions.length > 0) {
                  setShowMobileSuggestions(true)
                }
              }}
              autoComplete="off"
              className="h-12 w-full rounded-full border border-brand-green/10 bg-white pl-10 pr-4 text-base text-brand-green outline-none"
            />

            {showMobileSuggestions && suggestions.length > 0 && (
              <div className="absolute left-0 right-0 top-full z-50 mt-2 max-h-[min(50vh,20rem)] overflow-y-auto rounded-2xl border border-brand-green/10 bg-white shadow-xl">
                {suggestions.map((tour) => (
                  <button
                    key={tour.id}
                    type="button"
                    onClick={() => selectSuggestion(tour)}
                    className="flex w-full items-center gap-3 px-4 py-3.5 text-left transition-colors hover:bg-accent-gold/8"
                  >
                    <Compass className="h-4 w-4 shrink-0 text-accent-gold" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-bold text-brand-green">
                        {tourDisplayTitle(tour, isJa)}
                      </span>
                      <span className="mt-0.5 block text-xs text-brand-green-light">
                        {tourDisplayDuration(tour, isJa)} · {isJa ? "〜" : "from"} IDR{" "}
                        {tour.basePrice.toLocaleString("id-ID")}
                      </span>
                    </span>
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setShowMobileSuggestions(false)
                    setIsMobileMenuOpen(false)
                    router.push(
                      searchQuery.trim()
                        ? `/experiences?q=${encodeURIComponent(searchQuery.trim())}`
                        : "/experiences",
                    )
                  }}
                  className="w-full border-t border-brand-green/8 px-4 py-3.5 text-left text-sm font-semibold text-accent-gold-dark"
                >
                  See all matches
                </button>
              </div>
            )}
          </form>

          {/* Mobile Nav Links */}
          <div className="flex flex-col gap-4 text-base font-semibold text-gray-700 dark:text-gray-200">
            <Link 
              href="/tours/bali-atv-adventure" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="hover:text-amber-600 dark:hover:text-amber-400 py-1 font-bold"
            >
              🏍️ ATV Tours
            </Link>
            <Link 
              href="/tours" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="hover:text-amber-600 dark:hover:text-amber-400 py-1"
            >
              All Tours
            </Link>
            <Link 
              href="/transfers" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="hover:text-amber-600 dark:hover:text-amber-400 py-1"
            >
              Transfers
            </Link>
            <Link 
              href="/about" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="hover:text-amber-600 dark:hover:text-amber-400 py-1"
            >
              About Us
            </Link>
            <Link 
              href="/contact" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="hover:text-amber-600 dark:hover:text-amber-400 py-1"
            >
              Contact
            </Link>
            <Link 
              href="/admin" 
              onClick={() => setIsMobileMenuOpen(false)}
              className="hover:text-amber-600 dark:hover:text-amber-400 py-1 border-t border-gray-100 dark:border-gray-900 pt-4"
            >
              Admin Panel
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
