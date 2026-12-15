/**
 * Joins class names, skipping falsy values. A dependency-free stand-in for
 * `clsx` so primitives can accept a `className` and toggle state classes:
 * `cx("base", active && "text-fg", className)`.
 */
export function cx(
  ...classes: Array<string | false | null | undefined>
): string {
  return classes.filter(Boolean).join(" ");
}
