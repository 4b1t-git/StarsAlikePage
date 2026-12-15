/** Canonical public URL of the site, used for metadata, sitemap and robots.
 * Defaults to the production domain so local builds emit real URLs.
 * Override per-environment with NEXT_PUBLIC_SITE_URL (e.g. a preview deploy). */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://starsalike.com"
).replace(/\/$/, "");

export const SITE_NAME = "Stars Alike";

/** Home page title and search description (S9). The description is the hero
 * sub plus the opening of the plans heading, 150 characters in total. */
export const SITE_TITLE = "Stars Alike: app de notas y cuadernos para Android";
export const SITE_DESCRIPTION =
  "Stars Alike es una app de notas para Android. Escribe en páginas limpias, enlaza tus ideas y míralas crecer como una constelación. Escribir es gratis.";

/** Day the copy of the home page last changed, for the sitemap. Move it when
 * the words change, not on every deploy. The policy page keeps its own date. */
export const HOME_UPDATED = "2026-12-15";

/** The share image (src/app/opengraph-image.png, from scripts/og-image.mjs)
 * and its description. The script writes this text to opengraph-image.alt.txt
 * for the pages that use the file directly; run it again after changing it. */
export const SHARE_IMAGE = {
  url: "/opengraph-image.png",
  width: 1200,
  height: 630,
  alt: "Stars Alike, app de notas para Android. El cuaderno que vas a querer abrir cada día, junto a una tablet con un cuaderno de viaje abierto.",
} as const;

/** Google Play listing for the production Android application. */
export const PLAY_STORE_URL =
  process.env.NEXT_PUBLIC_PLAY_STORE_URL ??
  "https://play.google.com/store/apps/details?id=com.starsalike";

/** Id of the site footer (SiteFooter). The scrollspy watches it to tell when a
 * reader has reached the end of a page. */
export const FOOTER_ID = "pie";

/** Support inbox, the same address the app shows in Ajustes, Contacto. */
export const SUPPORT_EMAIL = "starsalike.soporte@gmail.com";
export const SUPPORT_MAILTO = `mailto:${SUPPORT_EMAIL}`;
