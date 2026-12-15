/** Join class names, skipping falsy values. */
export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

/** Zero-padded index label, e.g. 1 → "01". */
export function pad(n: number, width = 2) {
  return String(n).padStart(width, "0");
}

/** Build a WhatsApp click-to-chat URL from a digits-only phone number. */
export function whatsappUrl(phone: string) {
  const digits = phone.replace(/\D/g, "");
  return digits ? `https://wa.me/${digits}` : "";
}

/**
 * Format an ISO date ("2025-01-20") or month ("2025-10") for display.
 * Always UTC (so a date never shifts by a day) and Latin digits in Arabic,
 * matching the rest of the interface.
 */
export function formatDate(iso: string, locale: "en" | "ar", withDay = true) {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y) return iso;
  const date = new Date(Date.UTC(y, (m ?? 1) - 1, d ?? 1));
  return new Intl.DateTimeFormat(locale === "ar" ? "ar-u-nu-latn" : "en-GB", {
    year: "numeric",
    month: m ? "short" : undefined,
    day: withDay && d ? "numeric" : undefined,
    timeZone: "UTC",
  }).format(date);
}
