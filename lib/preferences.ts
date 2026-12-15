/**
 * Visitor preferences — colour theme and language.
 *
 * The source of truth at runtime is the <html> element itself:
 *   data-theme="dark|light"   lang="en|ar"   dir="ltr|rtl"
 * An inline script (below) applies the stored values before first paint, so
 * there is never a flash of the wrong theme or text direction. React reads the
 * same attributes through `useSyncExternalStore`, which keeps hydration clean
 * (the server always renders the defaults) and makes switching instant.
 */

export type Theme = "dark" | "light";
export type Locale = "en" | "ar";

export const THEME_STORAGE_KEY = "theme";
export const LOCALE_STORAGE_KEY = "locale";

export const DEFAULT_THEME: Theme = "dark";
export const DEFAULT_LOCALE: Locale = "en";

/** Set on <html> while a stored non-default language is waiting for React to render it. */
export const LOCALE_PENDING_ATTR = "data-locale-pending";

/** Browser UI colour (mobile address bar) for each theme — matches --color-bg. */
export const THEME_COLORS: Record<Theme, string> = { dark: "#07080a", light: "#f4f7f5" };

export const localeDirection = (locale: Locale) => (locale === "ar" ? "rtl" : "ltr");

/**
 * Runs in <head> before paint. Kept tiny and defensive: storage can throw
 * (privacy modes), and any unexpected value falls back to the default.
 */
export const preferencesScript = `(function(){var d=document.documentElement;try{var t=localStorage.getItem("${THEME_STORAGE_KEY}");d.setAttribute("data-theme",t==="light"||t==="dark"?t:"${DEFAULT_THEME}");if(localStorage.getItem("${LOCALE_STORAGE_KEY}")==="ar"){d.lang="ar";d.dir="rtl";d.setAttribute("${LOCALE_PENDING_ATTR}","")}}catch(e){d.setAttribute("data-theme","${DEFAULT_THEME}")}})()`;

/* ────────────────────────────────────────────────────────────────
   Tiny external stores (client only)
   ──────────────────────────────────────────────────────────────── */

type Listener = () => void;

function createStore<T extends string>(options: {
  storageKey: string;
  values: readonly T[];
  fallback: T;
  read: () => T;
  apply: (value: T) => void;
}) {
  const listeners = new Set<Listener>();
  const isValid = (v: unknown): v is T => options.values.includes(v as T);

  const notify = () => listeners.forEach((l) => l());

  const onStorage = (e: StorageEvent) => {
    // Another tab changed the preference: mirror it here too.
    if (e.key !== options.storageKey) return;
    options.apply(isValid(e.newValue) ? e.newValue : options.fallback);
    notify();
  };

  return {
    get: options.read,
    set(value: T) {
      if (!isValid(value) || value === options.read()) return;
      options.apply(value);
      try {
        localStorage.setItem(options.storageKey, value);
      } catch {
        /* storage unavailable: the choice still applies for this page view */
      }
      notify();
    },
    subscribe(listener: Listener) {
      if (listeners.size === 0) window.addEventListener("storage", onStorage);
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
        if (listeners.size === 0) window.removeEventListener("storage", onStorage);
      };
    },
  };
}

export const themeStore = createStore<Theme>({
  storageKey: THEME_STORAGE_KEY,
  values: ["dark", "light"],
  fallback: DEFAULT_THEME,
  read: () => (document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark"),
  apply: (theme) => {
    document.documentElement.setAttribute("data-theme", theme);
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLORS[theme]);
  },
});

export const localeStore = createStore<Locale>({
  storageKey: LOCALE_STORAGE_KEY,
  values: ["en", "ar"],
  fallback: DEFAULT_LOCALE,
  read: () => (document.documentElement.lang === "ar" ? "ar" : "en"),
  apply: (locale) => {
    const root = document.documentElement;
    root.lang = locale;
    root.dir = localeDirection(locale);
  },
});
