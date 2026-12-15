"use client";

import { useMemo, useSyncExternalStore } from "react";
import { getContent } from "@/content";
import { DEFAULT_LOCALE, localeDirection, localeStore, type Locale } from "@/lib/preferences";
import { messages } from "./messages";

const getServerLocale = (): Locale => DEFAULT_LOCALE;

/**
 * Current language, its UI copy (`t`) and localized portfolio content.
 * The server always renders English; the stored choice is applied right
 * after hydration (and hidden until then — see LOCALE_PENDING_ATTR).
 */
export function useI18n() {
  const locale = useSyncExternalStore(localeStore.subscribe, localeStore.get, getServerLocale);

  return useMemo(
    () => ({
      locale,
      dir: localeDirection(locale),
      t: messages[locale],
      content: getContent(locale),
      setLocale: localeStore.set,
    }),
    [locale],
  );
}
