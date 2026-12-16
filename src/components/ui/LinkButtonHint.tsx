import { cx } from "./cx";

/**
 * LinkButtonHint: the editor's link button, inline in running copy, for
 * sentences that tell how two pages are linked. The app links pages with this
 * toolbar button (its "Enlace" button), so the copy shows the button instead
 * of a typed shortcut. Same chip as Kbd; the glyph is the app's own icon.
 * Read aloud as "de enlace", so write the sentence around it:
 *
 *   <p>Enlaza páginas con el botón <LinkButtonHint /> y míralas…</p>
 */
const LINK_ICON =
  "M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4L11 7L7 7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9L7 15.1c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2L8 11v2zM17 7h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4L13 17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z";

export default function LinkButtonHint({ className }: { className?: string }) {
  return (
    <span
      role="img"
      aria-label="de enlace"
      className={cx(
        "inline-flex h-6 min-w-6 items-center justify-center rounded-md bg-surface-2 px-1 align-text-bottom text-fg",
        "ring-1 ring-line-strong inset-shadow-glass",
        className,
      )}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 fill-current">
        <path d={LINK_ICON} />
      </svg>
    </span>
  );
}
