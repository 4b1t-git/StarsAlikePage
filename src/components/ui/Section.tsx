import type { ReactNode } from "react";
import Container from "./Container";
import Reveal from "./Reveal";
import { cx } from "./cx";

/**
 * Section: the shared page-section shell. Renders a semantic <section> with
 * the anchor `id` the navigation and scrollspy use, the standard vertical
 * rhythm (80px top / 96px bottom, 96px each side from `md`), and a Container.
 * Label it with the heading id from <SectionHeader titleId=…>.
 *
 *   <Section id="funciones" labelledBy="funciones-titulo">
 *     <SectionHeader titleId="funciones-titulo" eyebrow="Funciones" title="…" />
 *     <div className="mt-16 md:mt-20">…content…</div>
 *   </Section>
 *
 * Header-to-content spacing is `mt-16 md:mt-20`; keep it identical in every
 * section so the page reads as one system.
 */
export function Section({
  id,
  labelledBy,
  ariaLabel,
  className,
  containerClassName,
  children,
}: {
  id?: string;
  labelledBy?: string;
  ariaLabel?: string;
  className?: string;
  containerClassName?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      aria-label={labelledBy ? undefined : ariaLabel}
      className={cx("relative pt-20 pb-24 md:py-24", className)}
    >
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}

/**
 * SectionHeader: eyebrow, h2 and optional description, revealed on scroll as
 * one staggered group. Left aligned by default (an asymmetric header over the
 * content reads less generic); pass `align="center"` only for closing moments
 * such as the final call to action.
 *
 * Type: eyebrow `text-sm` medium in the accent, title `text-4xl md:text-5xl`
 * semibold with tight tracking, description `text-lg` secondary capped at the
 * 65 character measure.
 */
export function SectionHeader({
  titleId,
  eyebrow,
  title,
  description,
  align = "start",
  className,
}: {
  titleId: string;
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  align?: "start" | "center";
  className?: string;
}) {
  const centered = align === "center";

  return (
    <header
      className={cx(
        "flex max-w-3xl flex-col",
        centered ? "mx-auto items-center text-center" : "items-start",
        className,
      )}
    >
      {eyebrow ? (
        <Reveal as="p" className="mb-4 text-sm font-medium text-accent">
          {eyebrow}
        </Reveal>
      ) : null}
      <Reveal
        as="h2"
        id={titleId}
        delay={eyebrow ? 80 : 0}
        className="text-4xl font-semibold tracking-tight text-fg md:text-5xl"
      >
        {title}
      </Reveal>
      {description ? (
        <Reveal
          as="p"
          delay={eyebrow ? 160 : 80}
          className="mt-6 max-w-prose text-lg text-fg-secondary"
        >
          {description}
        </Reveal>
      ) : null}
    </header>
  );
}
