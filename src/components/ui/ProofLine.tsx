import { Check } from "@phosphor-icons/react/dist/ssr";
import { cx } from "./cx";

/** The three facts that sit under every Play button (S6, hero and final CTA). */
export const PROOF_POINTS = [
  "Gratis para escribir sin límite",
  "Android 8.0 o superior",
  "Teléfono y tablet",
] as const;

/**
 * ProofLine: the reassurance line placed directly under a PlayStoreButton.
 * Each fact carries its own check mark, so the line wraps cleanly on narrow
 * screens instead of leaving stray separators. Use `align="center"` when the
 * button above is centered. `points` swaps in another set of reassurance
 * facts with the same look (Plans uses it under the Premium note).
 *
 *   <PlayStoreButton />
 *   <ProofLine className="mt-6" />
 */
export default function ProofLine({
  align = "start",
  points = PROOF_POINTS,
  className,
}: {
  align?: "start" | "center";
  points?: readonly string[];
  className?: string;
}) {
  return (
    <ul
      className={cx(
        "flex flex-wrap gap-x-6 gap-y-2 text-sm text-fg-secondary",
        align === "center" && "justify-center",
        className,
      )}
    >
      {points.map((point) => (
        <li key={point} className="flex items-center gap-2">
          <Check aria-hidden="true" className="size-4 shrink-0 text-accent" />
          {point}
        </li>
      ))}
    </ul>
  );
}
