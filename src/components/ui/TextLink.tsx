import Link from "next/link";
import type { ReactNode } from "react";
import { cx } from "./cx";

/**
 * TextLink: a link inside running copy, or the quiet action next to a
 * statement. White over secondary text, with an underline that takes the
 * accent on hover. The one filled button of the page stays PlayStoreButton.
 *
 *   <TextLink href="/privacidad">Política de privacidad</TextLink>
 *   <TextLink href="#premium">Premium</TextLink>
 *   <TextLink href="mailto:…">…</TextLink>
 *
 * Routes go through next/link, which adds the base path; anchors, mail and
 * external addresses are plain links. For a section of the home page from
 * another route, pass `asset("/#id")` with `plain`.
 */
export default function TextLink({
  href,
  children,
  className,
  plain = false,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  /** Render a plain anchor even for a `/…` address (cross page anchors). */
  plain?: boolean;
}) {
  const classes = cx(
    "rounded-sm text-fg underline decoration-fg-tertiary underline-offset-4",
    "transition-colors duration-300 ease-fluid hover:decoration-accent active:text-fg-secondary",
    className,
  );

  if (href.startsWith("/") && !plain) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <a href={href} className={classes}>
      {children}
    </a>
  );
}
