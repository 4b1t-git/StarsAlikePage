import type { ReactNode } from "react";
import { cx } from "./cx";

/**
 * Container: the page's single horizontal grid. Caps content at 1280px
 * (`max-w-7xl`) with 16/24/32px gutters, so every section shares the same
 * left edge. Wrap section content in it; never invent another max width for
 * page chrome (text blocks may still use `max-w-hero` or `max-w-prose`).
 *
 *   <Container className="flex items-center">…</Container>
 */
export default function Container({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cx("mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8", className)}>
      {children}
    </div>
  );
}
