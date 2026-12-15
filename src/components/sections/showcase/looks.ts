import { ACCENT_PALETTES, type AccentPaletteId } from "@/lib/accentPalettes";

/**
 * What the personalization showcase can show. Every name is the app's own
 * (res/values/strings.xml): screens are the navigation sections that exist
 * today, `nav_home`, `diaries_title` and `gallery` (Tu historia exists too
 * but has no faithful render yet, so it is not offered); themes are
 * `theme_cosmos` and `theme_cream` (SurfaceTheme.kt).
 */

export const SCREENS = [
  { id: "inicio", label: "Inicio" },
  { id: "cuadernos", label: "Cuadernos" },
  { id: "constelacion", label: "Constelación" },
] as const;

export type ScreenId = (typeof SCREENS)[number]["id"];

export const THEMES = [
  { id: "cosmos", label: "Cosmos", swatch: "#050505" },
  { id: "cream", label: "Crema", swatch: "#F0EAD6" },
] as const;

export type ThemeId = (typeof THEMES)[number]["id"];

export const ACCENTS = ACCENT_PALETTES;
export type AccentId = AccentPaletteId;

/** One complete state of the device renders. */
export type Look = { screen: ScreenId; theme: ThemeId; accent: AccentId };

export const DEFAULT_LOOK: Look = { screen: "inicio", theme: "cosmos", accent: "turquoise" };

export const screenIndex = (id: ScreenId) => SCREENS.findIndex((screen) => screen.id === id);
export const accentOf = (id: AccentId) => ACCENTS.find((accent) => accent.id === id) ?? ACCENTS[0];
export const themeOf = (id: ThemeId) => THEMES.find((theme) => theme.id === id) ?? THEMES[0];
