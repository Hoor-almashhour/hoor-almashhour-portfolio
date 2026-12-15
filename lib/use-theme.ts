"use client";

import { useSyncExternalStore } from "react";
import { DEFAULT_THEME, themeStore, type Theme } from "@/lib/preferences";

const getServerTheme = (): Theme => DEFAULT_THEME;

/** Current colour theme. Prefer CSS (`light:` variant) for visuals — it is correct before hydration. */
export function useTheme() {
  const theme = useSyncExternalStore(themeStore.subscribe, themeStore.get, getServerTheme);
  return { theme, setTheme: themeStore.set };
}
