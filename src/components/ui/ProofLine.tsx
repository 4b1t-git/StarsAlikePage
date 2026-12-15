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
 * Each fact carries its own check mark. On phones the facts stack, one per
 * line with their checks in one column, so the list never breaks into a
 * ragged one-then-two; from `sm` they sit in a row. Use `align="center"` when
 * the button above is centered: the stacked list then centers as a block.
 * `points` swaps in another set of reassurance facts with the same look (Plans
 * uses it under each plan).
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
        "flex flex-col gap-2 text-sm text-fg-secondary sm:flex-row sm:flex-wrap sm:gap-x-6",
        align === "center" && "mx-auto w-fit sm:w-auto sm:justify-center",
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
