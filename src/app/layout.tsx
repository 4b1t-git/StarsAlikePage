import type { Metadata, Viewport } from "next";
import { Fraunces, Geist, Geist_Mono, Inter, VT323 } from "next/font/google";
import "./globals.css";
import { SITE_NAME, SITE_URL } from "@/lib/site";

/* Page chrome typeface (S4): Geist only, plus Geist Mono for numerals and key
   hints. Geist is preloaded because the hero headline is the LCP text. */
const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

/* The app's own typefaces, for device renders only. They are referenced
   exclusively inside `.device-render` (see globals.css, section 2), and are
   not preloaded, so they download only when a device render is on screen. */
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: "variable",
  style: ["normal", "italic"],
  axes: ["opsz"],
  preload: false,
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: "variable",
  preload: false,
});

const vt323 = VT323({
  variable: "--font-vt323",
  subsets: ["latin"],
  weight: ["400"],
  preload: false,
});

const DESCRIPTION =
  "Stars Alike es una app de notas para escribir, conectar ideas y hacerlas tuyas. Sin algoritmo ni feed. Disponible en Android.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Stars Alike — Una app de notas con personalidad",
    template: "%s · Stars Alike",
  },
  description: DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "app de notas",
    "diario",
    "journaling",
    "notas personales",
    "wikilinks",
    "constelación de notas",
    "Stars Alike",
  ],
  authors: [{ name: SITE_NAME }],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Stars Alike",
    description: DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "es_ES",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Stars Alike",
    description: DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es"
      className={`${geist.variable} ${geistMono.variable} ${fraunces.variable} ${inter.variable} ${vt323.variable}`}
    >
      <body className="min-h-dvh bg-canvas font-sans text-fg antialiased">{children}</body>
    </html>
  );
}
