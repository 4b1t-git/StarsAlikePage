const round = (value: number) => Math.round(value * 100) / 100;

/**
 * SVG path of the four point star the app uses for its graph nodes and
 * sparkles (Kotlin `sparklePath`): tips at `radius`, sides curving in to a
 * waist at `radius * pinch`. Centered on (cx, cy).
 */
export function fourPointStar(cx: number, cy: number, radius: number, pinch = 0.22): string {
  const waist = radius * pinch;
  const side = (dx: number, dy: number, x: number, y: number) => {
    const control = `${round(cx + dx * waist)} ${round(cy + dy * waist)}`;
    return `C${control} ${control} ${round(x)} ${round(y)}`;
  };

  return [
    `M${round(cx)} ${round(cy - radius)}`,
    side(1, -1, cx + radius, cy),
    side(1, 1, cx, cy + radius),
    side(-1, 1, cx - radius, cy),
    side(-1, -1, cx, cy - radius),
    "Z",
  ].join("");
}
