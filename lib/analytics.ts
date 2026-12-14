// Google Ads tag settings for Agents Diesel Services
export const GOOGLE_ADS_CONVERSION_ID = "AW-18607178229"

// Conversion labels: the part after the "/" in each send_to line
export const CONVERSION_LABELS = {
  call: "jhIcCIOvmMwdEPWDzKhF",
  whatsapp: "0hmVCPHqmcwdEPWDzKhF",
  quote: "2rl-CJnymcwdEPWDzKhF",
}

export function trackLead(type: keyof typeof CONVERSION_LABELS) {
  if (typeof window === "undefined") return
  const w = window as typeof window & { gtag?: (...args: unknown[]) => void }
  w.gtag?.("event", `${type}_click`, { page_path: window.location.pathname })
  const label = CONVERSION_LABELS[type]
  if (label) w.gtag?.("event", "conversion", { send_to: `${GOOGLE_ADS_CONVERSION_ID}/${label}`, value: 1.0, currency: "ZAR" })
}
