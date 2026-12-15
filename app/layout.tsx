import type { Metadata, Viewport } from "next";
import { Cairo, Chakra_Petch, IBM_Plex_Sans_Arabic, Inter, JetBrains_Mono } from "next/font/google";
import { BinaryRain } from "@/components/background/binary-rain";
import { IntroScreen } from "@/components/intro/intro-screen";
import { introScript } from "@/components/intro/intro-session";
import { SkipLink } from "@/components/layout/skip-link";
import { MotionProvider } from "@/components/providers/motion-provider";
import { PreferencesSync } from "@/components/providers/preferences-sync";
import { site } from "@/content/site";
import { DEFAULT_THEME, preferencesScript, THEME_COLORS } from "@/lib/preferences";
import "./globals.css";

const display = Chakra_Petch({
  variable: "--font-chakra",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const sans = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
  // No metric-matched fallback face: that fallback (Arial) contains Arabic
  // glyphs and would win over the Arabic font in the RTL mono font stack.
  adjustFontFallback: false,
});

// Arabic faces. Not preloaded, so English visitors never download them; the
// browser fetches them only once Arabic text is actually on screen.
const arabicDisplay = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic"],
  weight: ["500", "600", "700"],
  display: "swap",
  preload: false,
});

const arabicSans = IBM_Plex_Sans_Arabic({
  variable: "--font-plex-arabic",
  subsets: ["arabic"],
  weight: ["400", "500", "600"],
  display: "swap",
  preload: false,
});

const title = `${site.name} — ${site.role}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s · ${site.name}` },
  description: site.description,
  keywords: site.keywords,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title,
    description: site.description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  // Updated on the client when the visitor switches theme.
  themeColor: THEME_COLORS[DEFAULT_THEME],
  colorScheme: "dark light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme={DEFAULT_THEME}
      data-scroll-behavior="smooth"
      // The head script below adjusts lang/dir/data-theme before hydration.
      suppressHydrationWarning
      className={`${display.variable} ${sans.variable} ${mono.variable} ${arabicDisplay.variable} ${arabicSans.variable} antialiased`}
    >
      <head>
        {/* Theme + language first, so the very first paint is already correct. */}
        <script dangerouslySetInnerHTML={{ __html: preferencesScript }} />
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
      </head>
      <body className="grain min-h-dvh overflow-x-hidden">
        <SkipLink />
        {/* Site-wide animated background: fixed behind all content, never interactive. */}
        <BinaryRain masked yieldToIntro className="fixed inset-x-0 top-0 -z-10 h-lvh w-full" />
        <MotionProvider>
          <PreferencesSync />
          <IntroScreen />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
