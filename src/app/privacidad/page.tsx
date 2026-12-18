import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import Link from "next/link";
import PolicyIndex from "@/components/site/PolicyIndex";
import SiteFooter from "@/components/site/SiteFooter";
import SiteHeader from "@/components/site/SiteHeader";
import Container from "@/components/ui/Container";
import Disclosure from "@/components/ui/Disclosure";
import RichText from "@/components/ui/RichText";
import TextLink from "@/components/ui/TextLink";
import { cx } from "@/components/ui/cx";
import { pageMetadata } from "@/lib/metadata";
import {
  PRIVACY_SECTIONS,
  PRIVACY_TITLE,
  PRIVACY_UPDATED,
  type PolicyBlock,
} from "@/lib/privacy";
import { PLAY_STORE_URL } from "@/lib/site";

export const metadata = pageMetadata({
  title: PRIVACY_TITLE,
  description:
    "Qué datos trata Stars Alike, para qué los usa, quién puede ver tu contenido y cómo eliminar tu cuenta.",
  path: "/privacidad/",
});

const INDEX = PRIVACY_SECTIONS.map(({ id, heading }) => ({ id, heading }));

/**
 * Privacy policy (S9, S11). Navigation on the left (way back and index, in
 * view from `md`), the document on the right at a reading measure. The text
 * comes from src/lib/privacy.ts and is rendered as it is; nothing in it waits
 * for a scroll reveal, so a direct visit to an anchor lands on finished text.
 */
export default function PrivacidadPage() {
  return (
    <>
      <SiteHeader />
      <main id="contenido" tabIndex={-1} className="focus:outline-none">
        <Container className="pt-24 pb-20 md:pb-24">
          <div className="mt-8 md:mt-16 md:grid md:grid-cols-[12rem_minmax(0,1fr)] md:gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <div className="md:sticky md:top-24">
                <Link
                  href="/"
                  className="group/back inline-flex items-center gap-2 rounded-lg py-2 text-sm font-medium text-fg-secondary transition-colors duration-300 ease-fluid hover:text-fg md:-mt-2"
                >
                  <ArrowLeft
                    aria-hidden="true"
                    className="size-4 transition-transform duration-300 ease-fluid group-hover/back:-translate-x-0.5"
                  />
                  Volver a Stars Alike
                </Link>
                <PolicyIndex entries={INDEX} className="mt-8 hidden md:block" />
              </div>
            </div>

            <div className="max-w-prose lg:col-span-7 lg:col-start-6">
              <header>
                <h1 className="mt-6 text-4xl font-semibold tracking-tight text-fg md:mt-0 md:text-5xl">
                  {PRIVACY_TITLE}
                </h1>
                <p className="mt-4 text-base text-fg-secondary">
                  Última actualización:{" "}
                  <time dateTime={PRIVACY_UPDATED.iso}>{PRIVACY_UPDATED.label}</time>
                </p>
              </header>

              <Disclosure
                className="mt-6 border-y border-line md:hidden"
                summary={<span className="text-lg font-medium text-fg">En esta página</span>}
              >
                <ul>
                  {INDEX.map(({ id, heading }) => (
                    <li key={id}>
                      <a
                        href={`#${id}`}
                        className="block py-2 text-base text-fg-secondary transition-colors duration-300 ease-fluid hover:text-fg"
                      >
                        {heading}
                      </a>
                    </li>
                  ))}
                </ul>
              </Disclosure>

              <article id="politica" className="mt-10 md:mt-12">
                {PRIVACY_SECTIONS.map((section, index) => (
                  <section
                    key={section.id}
                    id={section.id}
                    aria-labelledby={`${section.id}-titulo`}
                    className={cx(
                      "scroll-mt-8",
                      // The summary opens the document and carries its own surface.
                      index === 0
                        ? "rounded-3xl bg-surface-1 p-6 ring-1 ring-line inset-shadow-glass md:p-8"
                        : "mt-16",
                    )}
                  >
                    <h2
                      id={`${section.id}-titulo`}
                      className="text-2xl font-semibold tracking-tight text-fg"
                    >
                      {section.heading}
                    </h2>
                    {section.blocks.map((block, position) => (
                      <Block key={position} block={block} />
                    ))}
                  </section>
                ))}
              </article>

              {/* From `md` the way back is always in view, on the left. */}
              <p className="mt-16 flex flex-wrap gap-x-6 gap-y-3 border-t border-line pt-8 text-sm">
                <TextLink href="/" className="md:hidden">
                  Volver a Stars Alike
                </TextLink>
                <TextLink href={PLAY_STORE_URL}>Ver la app en Google Play</TextLink>
              </p>
            </div>
          </div>
        </Container>
      </main>
      <SiteFooter current="privacidad" />
    </>
  );
}

/** A paragraph, or a list. Lists whose items open with a bold lead need no
 *  bullets: the lead already marks where each one starts. */
function Block({ block }: { block: PolicyBlock }) {
  if (block.kind === "paragraph") {
    return (
      <p className="mt-4 text-base leading-7 text-fg-secondary">
        <RichText content={block.text} />
      </p>
    );
  }

  const led = block.items.every(
    (item) => typeof item !== "string" && typeof item[0] === "object" && "strong" in item[0],
  );

  return (
    <ul
      className={cx(
        "mt-4 text-base leading-7 text-fg-secondary",
        led ? "space-y-4" : "list-disc space-y-2 pl-4 marker:text-fg-tertiary",
      )}
    >
      {block.items.map((item, index) => (
        <li key={index}>
          <RichText content={item} />
        </li>
      ))}
    </ul>
  );
}
