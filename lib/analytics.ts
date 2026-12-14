// Google Ads tag settings for Agents Diesel Services
export const GOOGLE_ADS_CONVERSION_ID = "AW-18607178229"

// Paste each label here (the part after the "/" in send_to).
// While a label is empty, no Ads conversion is sent for it.
export const CONVERSION_LABELS = {
  call: "",
  whatsapp: "",
  quote: "",
}

export function trackLead(type: keyof typeof CONVERSION_LABELS) {
  if (typeof window === "undefined") return
  const w = window as typeof window & { gtag?: (...args: unknown[]) => void }
  w.gtag?.("event", `${type}_click`, { page_path: window.location.pathname })
  const label = CONVERSION_LABELS[type]
  if (label) w.gtag?.("event", "conversion", { send_to: `${GOOGLE_ADS_CONVERSION_ID}/${label}` })
}
