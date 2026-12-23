/**
 * A CSS `cubic-bezier(x1, y1, x2, y2)` as a function of progress, for motion
 * driven frame by frame. The curve's x is solved by bisection.
 */
export function cubicBezier(x1: number, y1: number, x2: number, y2: number): (x: number) => number {
  const curve = (t: number, a: number, b: number) => 3 * (1 - t) * (1 - t) * t * a + 3 * (1 - t) * t * t * b + t * t * t;
  return (x) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let low = 0;
    let high = 1;
    for (let i = 0; i < 20; i++) {
      const middle = (low + high) / 2;
      if (curve(middle, x1, x2) < x) low = middle;
      else high = middle;
    }
    return curve((low + high) / 2, y1, y2);
  };
}

/** Compose's easings, as the app uses them. */
export const fastOutSlowIn = cubicBezier(0.4, 0, 0.2, 1);
export const fastOutLinearIn = cubicBezier(0.4, 0, 1, 1);
export const linearOutSlowIn = cubicBezier(0, 0, 0.2, 1);

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
