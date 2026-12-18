import PlayStoreButton from "@/components/ui/PlayStoreButton";
import ProofLine from "@/components/ui/ProofLine";
import Reveal from "@/components/ui/Reveal";
import { Section, SectionHeader } from "@/components/ui/Section";
import Starfield from "@/components/ui/Starfield";
import ClosingMark from "./final/ClosingMark";

/**
 * Final call to action (S6 item 9): the last screen before the footer, built on
 * its own sentence, `Una línea basta.` One line draws itself across the page, a
 * notebook opens on it and the star rises over that horizon, the way the app
 * opens. The sky stays above the line; below it there is only one promise, one
 * button and the facts already given in the hero.
 *
 * The drawing sits on `bg-canvas`, the page's own black, so no star of the sky
 * shows through it.
 */
export default function FinalCta() {
  return (
    <Section labelledBy="empieza-titulo">
      {/* Section top padding plus the drawing: the sky ends at the line. */}
      <Starfield seed={2026} className="absolute inset-x-0 top-0 h-76 md:h-84" />

      <Reveal className="relative">
        <ClosingMark className="mx-auto h-56 w-auto overflow-visible bg-canvas md:h-60" />
        <div data-horizon="" aria-hidden="true" className="h-px w-full bg-line-strong" />
      </Reveal>

      <SectionHeader
        titleId="empieza-titulo"
        title="Empieza tu primer cuaderno hoy"
        description="Una línea basta."
        align="center"
        className="mt-12"
      />
      <Reveal delay={160} className="mt-10 flex flex-col items-center gap-6">
        <PlayStoreButton />
        <ProofLine align="center" />
      </Reveal>
    </Section>
  );
}
