import type { ReactNode } from "react";
import { cx } from "./cx";

/**
 * Kbd: an inline key hint inside running copy, such as the `/` that opens
 * the block menu or the `[[` that starts a link (S6). Geist Mono, because a
 * monospace is functionally required for typed characters (skill B1). It sits
 * on the text baseline and keeps the surrounding line height.
 *
 *   <p>Escribe <Kbd>/</Kbd> para insertar un bloque…</p>
 *
 * For a large, physical key used as imagery inside a scene, see Keycap in
 * src/components/sections/benefits/Keycap.tsx.
 */
export default function Kbd({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <kbd
      className={cx(
        "inline-block min-w-6 rounded-md bg-surface-2 px-1 py-1 text-center font-mono text-sm leading-none font-medium text-fg",
        "ring-1 ring-line-strong inset-shadow-glass",
        className,
      )}
    >
      {children}
    </kbd>
  );
}
