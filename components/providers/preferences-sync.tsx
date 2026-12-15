"use client";

import { useEffect } from "react";
import { getContent } from "@/content";
import { useI18n } from "@/lib/i18n/use-i18n";
import { LOCALE_PENDING_ATTR, THEME_COLORS, type Locale } from "@/lib/preferences";
import { useTheme } from "@/lib/use-theme";

/** Default page title (see `metadata` in app/layout.tsx) in each language. */
const defaultTitle = (locale: Locale) => {
  const { site } = getContent(locale);
  return `${site.name} — ${site.role}`;
};

/**
 * Keeps document-level details in step with the visitor's preferences:
 * - reveals the page once a stored language has actually been rendered,
 * - localizes the default tab title,
 * - matches the browser UI colour (theme-color meta) to the theme.
 */
export function PreferencesSync() {
  const { locale } = useI18n();
  const { theme } = useTheme();

  useEffect(() => {
    // React has now rendered the language the head script applied to <html>.
    if (document.documentElement.lang === locale) {
      document.documentElement.removeAttribute(LOCALE_PENDING_ATTR);
    }

    // Swap only the default title, never a page-specific one. Metadata can be
    // streamed in after hydration, so re-check whenever <head> changes.
    const wanted = defaultTitle(locale);
    const other = defaultTitle(locale === "ar" ? "en" : "ar");
    const syncTitle = () => {
      if (document.title === other) document.title = wanted;
    };
    syncTitle();
    const observer = new MutationObserver(syncTitle);
    observer.observe(document.head, { childList: true, subtree: true, characterData: true });
    return () => observer.disconnect();
  }, [locale]);

  useEffect(() => {
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLORS[theme]);
  }, [theme]);

  return null;
}
