"use client"

import { useEffect } from "react"
import { trackLead } from "@/lib/analytics"

// One listener for every Call and WhatsApp link on the site
export function TrackClicks() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const href = (event.target as Element | null)?.closest?.("a[href]")?.getAttribute("href") ?? ""
      if (href.startsWith("tel:")) trackLead("call")
      else if (href.startsWith("https://wa.me/")) trackLead("whatsapp")
    }
    document.addEventListener("click", onClick, true)
    return () => document.removeEventListener("click", onClick, true)
  }, [])
  return null
}
