/**
 * The app's seven accent palettes, in the app's order, with their Spanish
 * names and exact values (app repository: ui/theme/Palette.kt, and
 * `palette_*` in res/values/strings.xml). Turquesa is the free default; the
 * other six come with Premium. Device renders only: the page chrome accent is
 * always Turquesa (`--color-accent` in globals.css).
 */
export const ACCENT_PALETTES = [
  { id: "turquoise", name: "Turquesa", color: "#40E0D0" },
  { id: "rose", name: "Rosa", color: "#E38AA8" },
  { id: "aurora", name: "Aurora", color: "#4FD89B" },
  { id: "solar", name: "Solar", color: "#E6B24A" },
  { id: "lavender", name: "Lavanda", color: "#B392E6" },
  { id: "coral", name: "Coral", color: "#FF9E6B" },
  { id: "ice", name: "Hielo", color: "#6FA8FF" },
] as const;

export type AccentPaletteId = (typeof ACCENT_PALETTES)[number]["id"];
