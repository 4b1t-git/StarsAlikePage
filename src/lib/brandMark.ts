/**
 * Geometry of the real Stars Alike mark, ported verbatim from the Android
 * app's MarkGeometry.kt (432 unit viewport): the open book, the rising four
 * point star, two sparkles and two dots. Pure data, shared by the inline logo
 * (ui/BrandMark.tsx), the closing illustration (sections/final) and the icon
 * generator (scripts/brand-icons.mjs), so every copy of the logo is the same
 * drawing.
 *
 * The star and sparkles are stroked with butt caps and mitred joins, the pages
 * with round caps and joins, exactly as StarsalikeSplash draws them.
 */

/** The square that frames the mark: x, y, width, height. */
export const MARK_BOX = { x: 79.5, y: 79, width: 272, height: 272 } as const;

export const STROKE = 6.9;
export const STROKE_SPARKLE_LEFT = 4.22;
export const STROKE_SPARKLE_RIGHT = 4.41;

export const STAR =
  "M215.5,88.75L233.24,149.76Q235.21,156.54 240.49,158.51L288,176.25L240.49,193.99Q235.21,195.96 233.24,201.96L215.5,256L197.76,201.96Q195.79,195.96 190.51,193.99L143,176.25L190.51,158.51Q195.79,156.54 197.76,149.76Z";

export const PAGE_LEFT = [
  "M210,341.6C206,340.6 202,340 198,339C176.66,329.61 153.93,323.34 128,325C126.22,324.28 127.29,322.38 127,321C127,301.65 127,282.35 127,263C132.21,260.75 137.5,262.5 142,262.2",
  "M207,338C207.5,327 205,315 198,308C199.5,304 201.5,297 202,289C201.6,286.5 200.5,284.5 200,283C198.01,267.72 180.2,257.15 168,251C159.08,248.06 149.65,246.27 142,247L142,308C143.84,308.29 144.69,309.59 147,309C170.37,308.3 188.76,319.47 207,338Z",
] as const;

export const PAGE_RIGHT = [
  "M221,341.6C225,340.6 229,340 233,339C254.34,329.61 277.07,323.34 303,325C304.78,324.28 303.71,322.38 304,321C304,301.65 304,282.35 304,263C298.79,260.75 293.5,262.5 289,262.2",
  "M224,338C223.5,327 226,315 233,308C231.5,304 229.5,297 229,289C229.4,286.5 230.5,284.5 231,283C232.99,267.72 250.8,257.15 263,251C271.92,248.06 281.35,246.27 289,247L289,308C287.16,308.29 286.31,309.59 284,309C260.63,308.3 242.24,319.47 224,338Z",
] as const;

export const SPARKLE_LEFT =
  "M142.4,113.73L143.56,117.72Q143.69,118.16 144.03,118.29L147.14,119.45L144.03,120.61Q143.69,120.74 143.56,121.13L142.4,124.66L141.24,121.13Q141.11,120.74 140.77,120.61L137.66,119.45L140.77,118.29Q141.11,118.16 141.24,117.72Z";

export const SPARKLE_RIGHT =
  "M293.6,132.62L294.55,135.88Q294.65,136.25 294.94,136.35L297.47,137.3L294.94,138.25Q294.65,138.35 294.55,138.67L293.6,141.56L292.65,138.67Q292.55,138.35 292.26,138.25L289.73,137.3L292.26,136.35Q292.55,136.25 292.65,135.88Z";

export const DOTS = [
  { cx: 118.5, cy: 215.5, r: 4.55 },
  { cx: 312.5, cy: 215.5, r: 4.55 },
] as const;

/**
 * Radius of a dot drawn at stroke `weight`. Dots thicken with the strokes up
 * to 1.6 times, then stop: past that they would read as eyes, not sparks.
 * Shared by BrandMark, scripts/brand-icons.mjs and scripts/og-image.mjs, so
 * every logo has the same dots at the same weight.
 */
export function dotRadius(dot: (typeof DOTS)[number], weight: number): number {
  return dot.r * Math.min(weight, 1.6);
}
