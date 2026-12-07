"use client"

import { useEffect, useState } from "react"
import { ArrowUp } from "lucide-react"

const SHOW_AFTER_PX = 320

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > SHOW_AFTER_PX)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  if (!visible) return null

  return (
    <button
      type="button"
      className="scroll-to-top fixed right-4 z-40 inline-flex h-11 items-center gap-1.5 rounded-full border border-black/10 bg-brand-green px-4 text-sm font-semibold text-white shadow-lg hover:bg-black"
      onClick={() => {
        const root = document.documentElement
        const previous = root.style.scrollBehavior
        root.style.scrollBehavior = "auto"
        window.scrollTo(0, 0)
        root.style.scrollBehavior = previous
      }}
    >
      <ArrowUp className="h-4 w-4" aria-hidden="true" />
      Scroll up
    </button>
  )
}
