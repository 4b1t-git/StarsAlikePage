import Reveal from "@/components/ui/Reveal";
import { Section, SectionHeader } from "@/components/ui/Section";
import ShowcaseStage from "./showcase/ShowcaseStage";

/**
 * Personalization showcase (S6 item 5, S8): the app's real screens on a
 * tablet and a phone, recolored live by the dock under them. Only the
 * device renders change; the page keeps its own Turquesa accent. Typeface
 * and paper are not offered as controls (their renders would not be
 * faithful), so the sub invites trying themes and colors.
 */
export default function Showcase() {
  return (
    <Section id="personalizacion" labelledBy="personalizacion-titulo">
      <SectionHeader
        titleId="personalizacion-titulo"
        eyebrow="Personalización"
        title="Hazlo tuyo"
        description="Dos temas, siete colores de acento, cinco tipografías y seis texturas de papel. Prueba aquí los temas y los colores."
      />

      <Reveal className="mt-16 md:mt-20">
        <ShowcaseStage
          note={
            <p className="showcase-note mt-6 max-w-md text-center text-sm text-balance text-fg-tertiary lg:max-w-none">
              Cosmos, Turquesa, la tipografía Editorial y dos papeles vienen gratis. El resto llega con{" "}
              <a
                href="#premium"
                className="text-fg-secondary underline decoration-line-strong underline-offset-4 transition-colors duration-300 ease-fluid hover:text-fg"
              >
                Premium
              </a>
              .
            </p>
          }
        />
      </Reveal>

      {/* Without JavaScript the dock and the arrows cannot act, so they are
          not offered, and the note closes up under the devices. */}
      <noscript>
        <style>
          {"#personalizacion .showcase-dock,#personalizacion .showcase-step{display:none}#personalizacion .showcase-note{margin-top:0}"}
        </style>
      </noscript>
    </Section>
  );
}
