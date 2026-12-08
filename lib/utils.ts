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
