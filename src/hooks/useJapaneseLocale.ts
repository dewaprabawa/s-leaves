"use client"

import { useCallback, useEffect, useState } from "react"

const STORAGE_KEY = "sba_lang"

export type UiLocale = "en" | "ja"

function readStored(): UiLocale | null {
  try {
    const v = localStorage.getItem(STORAGE_KEY)
    if (v === "ja" || v === "en") return v
  } catch {
    /* ignore */
  }
  return null
}

function detectBrowserJa(): boolean {
  if (typeof navigator === "undefined") return false
  const langs = navigator.languages?.length
    ? navigator.languages
    : navigator.language
      ? [navigator.language]
      : []
  return langs.some((l) => l.toLowerCase().startsWith("ja"))
}

function readUrlLang(): UiLocale | null {
  if (typeof window === "undefined") return null
  const q = new URLSearchParams(window.location.search).get("lang")
  if (q === "ja" || q === "en") return q
  return null
}

/**
 * Japanese UI for activity cards when:
 * - `?lang=ja` / `?lang=en`, or
 * - localStorage `sba_lang`, or
 * - browser language starts with `ja`
 */
export function useJapaneseLocale() {
  const [locale, setLocaleState] = useState<UiLocale>("en")
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const fromUrl = readUrlLang()
    const fromStore = readStored()
    const next: UiLocale =
      fromUrl ?? fromStore ?? (detectBrowserJa() ? "ja" : "en")
    setLocaleState(next)
    setReady(true)
  }, [])

  const setLocale = useCallback((next: UiLocale) => {
    if (typeof window === "undefined") return
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      /* ignore */
    }
    const url = new URL(window.location.href)
    url.searchParams.set("lang", next)
    // Full reload so every card / section picks up the new locale.
    window.location.assign(url.toString())
  }, [])

  return {
    locale,
    isJa: locale === "ja",
    ready,
    setLocale,
  }
}
