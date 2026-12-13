"use client"

import { CARD_UI_JA } from "@/data/tourJa"
import { useJapaneseLocale, type UiLocale } from "@/hooks/useJapaneseLocale"

type Props = {
  className?: string
  /** Compact pill for card grids / header. */
  compact?: boolean
}

export default function LocaleToggle({ className = "", compact = false }: Props) {
  const { locale, setLocale } = useJapaneseLocale()

  const btn = (code: UiLocale, label: string) => {
    const active = locale === code
    return (
      <button
        type="button"
        onClick={() => {
          if (active) return
          setLocale(code)
        }}
        className={
          compact
            ? `rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider transition-colors ${
                active
                  ? "bg-brand-green text-sand"
                  : "bg-white text-brand-green-light hover:text-brand-green"
              }`
            : `rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                active
                  ? "bg-brand-green text-sand"
                  : "bg-sand text-brand-green-light hover:text-brand-green"
              }`
        }
        aria-pressed={active}
        disabled={active}
      >
        {label}
      </button>
    )
  }

  return (
    <div
      className={`inline-flex items-center gap-1 rounded-full border border-brand-green/15 bg-white/90 p-0.5 shadow-sm ${className}`}
      role="group"
      aria-label="Language"
    >
      {btn("en", CARD_UI_JA.languageEn)}
      {btn("ja", CARD_UI_JA.languageJa)}
    </div>
  )
}
